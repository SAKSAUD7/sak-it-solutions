import { useState } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowLeft, ArrowRight, ArrowUpRight, RotateCcw } from 'lucide-react';

import { finderSteps } from '../../data/growth';
import { services } from '../../data/services.jsx';
import { projects } from '../../data/projects';
import { sendLead, track } from '../../lib/leads';
import { solutionsForService } from '../../data/relatedLinks';
import { Panel, Option, ContactForm, ToolHeader } from './ui';

const TOOL = 'Service Finder';

// Scores services by how many answers point to them, and explains why.
const recommend = (answers) => {
  const scores = {};
  finderSteps.forEach((step) => {
    const picked = [].concat(answers[step.key] || []);
    step.options.filter((o) => picked.includes(o.id)).forEach((o) =>
      (o.services || []).forEach((id) => {
        scores[id] = scores[id] || { score: 0, reasons: [] };
        scores[id].score += step.key === 'need' ? 3 : 2;
        scores[id].reasons.push(o.label);
      }),
    );
  });
  const ranked = Object.entries(scores).sort((a, b) => b[1].score - a[1].score).slice(0, 3);
  const industry = finderSteps[1].options.find((o) => o.id === answers.industry);
  return {
    services: ranked.map(([id, s]) => ({ ...services.find((x) => x.id === id), reasons: [...new Set(s.reasons)] })).filter((s) => s.id),
    projects: (industry?.projects || []).map((id) => projects.find((p) => p.id === id)).filter(Boolean),
  };
};

export const ServiceFinder = () => {
  const [step, setStep] = useState(0);
  const [answers, setAnswers] = useState({});
  const done = step >= finderSteps.length;
  const current = finderSteps[step];

  const choose = (option) => {
    if (step === 0 && !Object.keys(answers).length) track(TOOL, 'Start');
    if (current.multi) {
      const list = answers[current.key] || [];
      setAnswers({ ...answers, [current.key]: list.includes(option.id) ? list.filter((x) => x !== option.id) : [...list, option.id] });
      return;
    }
    setAnswers({ ...answers, [current.key]: option.id });
    next();
  };
  const next = () => {
    track(TOOL, `Step ${step + 1} complete`);
    if (step + 1 >= finderSteps.length) track(TOOL, 'Complete');
    setStep((s) => s + 1);
  };
  const restart = () => { setStep(0); setAnswers({}); };

  const result = done ? recommend(answers) : null;
  const labelOf = (key) => {
    const s = finderSteps.find((x) => x.key === key);
    return [].concat(answers[key] || []).map((id) => (key === 'need' && id === 'other' && answers.otherNeed ? `Other: ${answers.otherNeed.trim()}` : s.options.find((o) => o.id === id)?.label)).join(', ');
  };

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-5xl">
        <ToolHeader eyebrow="2-minute quiz" title="Find your" accent="perfect service">
          Answer five quick questions and get a personalised recommendation, with real projects like yours.
        </ToolHeader>

        {/* Progress */}
        <div className="mb-8 flex gap-2">
          {finderSteps.map((s, i) => (
            <div key={s.key} className="h-1.5 flex-1 overflow-hidden rounded-full bg-white/10">
              <motion.div className="h-full bg-gradient-to-r from-primary to-accent" animate={{ width: i < step ? '100%' : '0%' }} transition={{ duration: 0.4 }} />
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {!done ? (
            <motion.div key={step} initial={{ opacity: 0, x: 40 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -40 }} transition={{ duration: 0.25 }}>
              <Panel>
                <div className="mb-2 text-xs font-bold uppercase tracking-widest text-gray-500">Question {step + 1} of {finderSteps.length}</div>
                <h3 className="mb-6 font-heading text-2xl font-bold text-white sm:text-3xl">{current.title}</h3>
                <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                  {current.options.map((o) => (
                    <Option key={o.id} icon={o.icon} active={[].concat(answers[current.key] || []).includes(o.id)} onClick={() => choose(o)}>{o.label}</Option>
                  ))}
                </div>
                {current.key === 'need' && (answers.need || []).includes('other') && (
                  <label className="mt-5 block">
                    <span className="mb-1.5 block text-xs font-bold uppercase tracking-widest text-gray-500">Tell us what you need</span>
                    <input
                      type="text"
                      autoFocus
                      maxLength={200}
                      value={answers.otherNeed || ''}
                      onChange={(e) => setAnswers({ ...answers, otherNeed: e.target.value })}
                      placeholder="e.g. a school management system, a 3D product configurator..."
                      className="w-full rounded-xl border border-white/10 bg-black/40 px-4 py-3 text-base text-white placeholder-gray-600 outline-none focus:border-primary"
                    />
                  </label>
                )}
                <div className="mt-8 flex items-center justify-between">
                  <button type="button" disabled={step === 0} onClick={() => setStep(step - 1)} className="flex items-center gap-2 text-sm font-bold uppercase tracking-widest text-gray-400 hover:text-white disabled:opacity-30">
                    <ArrowLeft size={16} /> Back
                  </button>
                  {current.multi && (
                    <button type="button" disabled={!(answers[current.key] || []).length || ((answers.need || []).includes('other') && current.key === 'need' && !(answers.otherNeed || '').trim())} onClick={next} className="flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold uppercase tracking-widest text-black disabled:opacity-30">
                      Next <ArrowRight size={16} />
                    </button>
                  )}
                </div>
              </Panel>
            </motion.div>
          ) : (
            <motion.div key="result" initial={{ opacity: 0, y: 20 }} animate={{ opacity: 1, y: 0 }} className="grid gap-6 lg:grid-cols-[1fr_380px]">
              <div className="space-y-6">
                <Panel>
                  <h3 className="mb-5 font-heading text-2xl font-bold uppercase text-white">Recommended for you</h3>
                  {result.services.length === 0 && (
                    <p className="text-sm text-gray-400">Your project is a bit different from our standard services, which is exactly what a free call is for. Send your answers and we will suggest the right approach.</p>
                  )}
                  <div className="space-y-4">
                    {result.services.map((s, i) => (
                      <Link key={s.id} to={`/services/${s.id}`} className="group flex gap-4 rounded-2xl border border-white/10 bg-white/[0.03] p-5 transition-colors hover:border-primary/50">
                        <span className={`flex h-12 w-12 flex-shrink-0 items-center justify-center rounded-xl bg-gradient-to-br ${s.color} text-white`}>{s.icon}</span>
                        <span className="flex-1">
                          <span className="flex items-center gap-2 font-bold text-white">{i === 0 && <span className="rounded-full bg-secondary/20 px-2 py-0.5 text-[10px] uppercase tracking-widest text-secondary">Best match</span>}{s.title}</span>
                          <span className="mt-1 block text-sm text-gray-400">{s.desc}</span>
                          <span className="mt-2 block text-xs text-gray-500">Why: you chose {s.reasons.join(' · ')}</span>
                          {solutionsForService(s.id)[0] && <span className="mt-1 block text-xs font-semibold text-primary">Related: {solutionsForService(s.id)[0].label}</span>}
                        </span>
                        <ArrowUpRight size={18} className="text-gray-500 group-hover:text-white" />
                      </Link>
                    ))}
                  </div>
                </Panel>
                {result.projects.length > 0 && (
                  <Panel>
                    <h3 className="mb-5 font-heading text-xl font-bold uppercase text-white">Projects like yours</h3>
                    <div className="grid gap-4 sm:grid-cols-2">
                      {result.projects.map((p) => (
                        <Link key={p.id} to={`/projects/${p.id}`} className="group overflow-hidden rounded-2xl border border-white/10">
                          <img src={p.image} alt={p.title} loading="lazy" className="h-36 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                          <div className="p-4 text-sm font-bold text-white">{p.title}</div>
                        </Link>
                      ))}
                    </div>
                  </Panel>
                )}
              </div>
              <Panel className="h-fit border-primary/30 bg-gradient-to-br from-primary/15 to-card">
                <h3 className="mb-2 font-heading text-xl font-bold uppercase text-white">Next step: free strategy call</h3>
                <p className="mb-5 text-sm text-gray-400">Send your answers and we'll reply on WhatsApp with a plan, timeline and quote.</p>
                <ContactForm
                  extra={['message']}
                  note="Free · no obligation"
                  onSubmit={(c) => sendLead({ source: TOOL, title: 'Service Finder Result', rows: [
                    ['Name', c.name], ['Phone', c.phone], ['Goal', labelOf('goal')], ['Business', labelOf('industry')], ['Needs', labelOf('need')],
                    ['Situation', labelOf('situation')], ['Budget & timeline', labelOf('plan')], ['Recommended', result.services.map((s) => s.title).join(', ') || 'To discuss'], ['Message', c.message],
                  ] })}
                />
                <button type="button" onClick={restart} className="mt-5 flex w-full items-center justify-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white">
                  <RotateCcw size={13} /> Start again
                </button>
              </Panel>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
};
