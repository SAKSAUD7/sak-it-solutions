import { useState } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { ArrowLeft, ArrowRight } from 'lucide-react';

import { estimator as cfg, industries } from '../../data/growth';
import { sendLead, track, inr } from '../../lib/leads';
import { Panel, Option, Field, ContactForm, ToolHeader } from './ui';

const TOOL = 'Project Estimator';

const steps = [
  { key: 'industry', title: 'Your industry', options: [...industries.map((i) => ({ id: i.id, label: i.label, icon: i.icon })), { id: 'other', label: 'Other industry', icon: '✨' }] },
  { key: 'type', title: 'What are we building?', options: cfg.projectTypes },
  { key: 'pages', title: 'How many pages / screens?', options: cfg.pages },
  { key: 'design', title: 'Design level', options: cfg.design },
  { key: 'features', title: 'Features you need', options: cfg.features, multi: true },
  { key: 'integrations', title: 'Integrations', options: cfg.integrations, multi: true },
  { key: 'backend', title: 'Backend', options: cfg.backend },
  { key: 'admin', title: 'Admin dashboard', options: cfg.admin },
  { key: 'budget', title: 'Budget & launch date', options: cfg.budgets.map((b) => ({ id: b, label: b })), date: true },
];

// Points add up per answer; tier and timeline come from the config, never hardcoded here.
const estimate = (a) => {
  const pick = (key) => [].concat(a[key] || []).map((id) => steps.find((s) => s.key === key).options.find((o) => o.id === id)).filter(Boolean);
  const type = pick('type')[0] || cfg.projectTypes[0];
  const extra = ['pages', 'design', 'features', 'integrations', 'backend', 'admin'].flatMap(pick).reduce((sum, o) => sum + (o.points || 0), 0);
  const points = type.points + extra;
  const tier = cfg.tiers.find((t) => points <= t.max);
  const add = extra * cfg.weeksPerPoint;
  const low = Math.round(type.weeks[0] + add * 0.5);
  const weeks = [low, Math.max(low + 1, Math.round(type.weeks[1] + add))];
  const scale = 1 + extra * 0.08;
  const price = cfg.showPrices && type.priceINR[1] ? [type.priceINR[0] * scale, type.priceINR[1] * scale] : null;
  // Honest checks: is the launch date realistic, and does the budget fit the scope?
  const weeksToLaunch = a.date ? Math.floor((new Date(`${a.date}T00:00:00`) - new Date()) / (7 * 86400000)) : null;
  const tightDate = weeksToLaunch !== null && weeksToLaunch < weeks[0] ? weeksToLaunch : null;
  const budgetIdx = cfg.budgets.indexOf(a.budget);
  const lowBudget = budgetIdx >= 0 && budgetIdx < cfg.budgets.length - 1 && budgetIdx < (cfg.tierMinBudget[tier.label] || 0);
  return { type, points, tier, weeks, price, pick, tightDate, lowBudget };
};

export const ProjectEstimator = () => {
  const [step, setStep] = useState(0);
  const [a, setA] = useState({ features: [], integrations: [] });
  const [date, setDate] = useState('');
  const done = step >= steps.length;
  const s = steps[step];

  const choose = (o) => {
    if (step === 0 && !a.industry) track(TOOL, 'Start');
    if (s.multi) {
      const list = a[s.key];
      setA({ ...a, [s.key]: list.includes(o.id) ? list.filter((x) => x !== o.id) : [...list, o.id] });
    } else {
      setA({ ...a, [s.key]: o.id });
      if (!s.date) go(1);
    }
  };
  const go = (d) => {
    if (d > 0) track(TOOL, `Step ${step + 1} complete`);
    if (step + d >= steps.length) track(TOOL, 'Complete');
    setStep((x) => x + d);
  };

  const e = done ? estimate({ ...a, date }) : null;
  const names = (key) => (e ? e.pick(key).map((o) => o.label).join(', ') : '');
  const requirements = e && [
    ['Industry', a.industry === 'other' ? 'Other' : industries.find((i) => i.id === a.industry)?.label],
    ['Project', e.type.label], ['Pages', names('pages')], ['Design', names('design')],
    ['Features', names('features') || 'None'], ['Integrations', names('integrations') || 'None'],
    ['Backend', names('backend')], ['Admin', names('admin')], ['Budget', a.budget], ['Launch by', date],
  ];

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <ToolHeader eyebrow="Free estimate" title="Project" accent="estimator">
          Describe your project in a few clicks and get a complexity rating, timeline and recommended next steps.
        </ToolHeader>

        <div className="mb-8 h-1.5 overflow-hidden rounded-full bg-white/10">
          <motion.div className="h-full bg-gradient-to-r from-primary to-accent" animate={{ width: `${(Math.min(step, steps.length) / steps.length) * 100}%` }} />
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
              <Panel>
                <div className="mb-2 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">Step {step + 1} of {steps.length}</div>
                <h3 className="mb-6 font-heading text-2xl font-bold text-white sm:text-3xl">{s.title}</h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {s.options.map((o) => <Option key={o.id} icon={o.icon} active={[].concat(a[s.key] || []).includes(o.id)} onClick={() => choose(o)}>{o.label}</Option>)}
                </div>
                {s.date && <div className="mt-6 max-w-xs"><Field label="Preferred launch date (optional)" type="date" min={new Date().toISOString().slice(0, 10)} value={date} onChange={(ev) => setDate(ev.target.value)} /></div>}
                <div className="mt-8 flex items-center justify-between">
                  <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)} className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white disabled:opacity-30"><ArrowLeft size={16} /> Back</button>
                  {(s.multi || s.date) && (
                    <button type="button" disabled={s.date && !a.budget} onClick={() => go(1)} className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold uppercase tracking-widest text-black disabled:opacity-30">
                      {s.date ? 'See estimate' : s.multi && !a[s.key].length ? 'Skip' : 'Next'} <ArrowRight size={16} />
                    </button>
                  )}
                </div>
              </Panel>
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6 lg:grid-cols-[1fr_380px]">
              <Panel>
                <div className="flex flex-wrap items-end gap-6">
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">Complexity</div>
                    <div className="font-heading text-4xl font-bold" style={{ color: e.tier.color }}>{e.tier.label}</div>
                  </div>
                  <div>
                    <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">Estimated timeline</div>
                    <div className="font-heading text-4xl font-bold text-white">{e.weeks[0]}–{e.weeks[1]} <span className="text-2xl text-gray-400">weeks</span></div>
                  </div>
                  {e.price && (
                    <div>
                      <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">Estimated range</div>
                      <div className="font-heading text-3xl font-bold text-white">{inr(e.price[0])}–{inr(e.price[1])}</div>
                    </div>
                  )}
                </div>
                <p className="mt-3 text-sm text-gray-400">{e.tier.note}</p>
                {(e.tightDate !== null || e.lowBudget) && (
                  <div className="mt-5 space-y-2 rounded-2xl border border-yellow-400/30 bg-yellow-400/10 p-4 text-sm text-gray-300">
                    {e.tightDate !== null && <p><strong className="text-white">Tight launch date:</strong> your date is about {Math.max(e.tightDate, 0)} week{e.tightDate === 1 ? '' : 's'} away, and this scope usually needs at least {e.weeks[0]}. We can plan a phased launch with the essentials first.</p>}
                    {e.lowBudget && <p><strong className="text-white">Budget check:</strong> projects at this complexity usually need a larger budget than the one selected. We can suggest a smaller first version (MVP) that fits it.</p>}
                  </div>
                )}
                <h4 className="mb-3 mt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">Requirement summary</h4>
                <dl className="grid gap-x-6 gap-y-2 text-sm sm:grid-cols-2">
                  {requirements.filter(([, v]) => v).map(([k, v]) => (
                    <div key={k} className="flex justify-between gap-3 border-b border-white/5 py-1.5"><dt className="text-gray-500">{k}</dt><dd className="text-right font-semibold text-white">{v}</dd></div>
                  ))}
                </dl>
                <h4 className="mb-3 mt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">Recommended next steps</h4>
                <ol className="list-decimal space-y-1.5 pl-5 text-sm text-gray-300">
                  <li>30-minute discovery call to confirm scope and priorities.</li>
                  <li>Written proposal with fixed quote, milestones and timeline.</li>
                  <li>Design prototype for your approval before development starts.</li>
                </ol>
                <p className="mt-6 text-xs text-gray-500">Preliminary estimate, subject to technical discovery. Final pricing is confirmed in a written proposal.</p>
              </Panel>
              <Panel className="h-fit border-primary/30 bg-gradient-to-br from-primary/15 to-card">
                <h3 className="mb-2 font-heading text-xl font-bold text-white">Get your detailed proposal</h3>
                <p className="mb-5 text-sm text-gray-400">We'll send a fixed quote and plan on WhatsApp.</p>
                <ContactForm extra={['email', 'company', 'message']} onSubmit={(c) => sendLead({ source: TOOL, title: 'Project Estimate Request', rows: [
                  ['Name', c.name], ['Phone', c.phone], ['Email', c.email], ['Company', c.company], ...requirements, ['Message', c.message],
                  ['Complexity', e.tier.label], ['Timeline', `${e.weeks[0]}–${e.weeks[1]} weeks`],
                ] })} />
                <button type="button" onClick={() => { setStep(0); setA({ features: [], integrations: [] }); setDate(''); }} className="mt-5 w-full font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500 hover:text-white">Start again</button>
              </Panel>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
