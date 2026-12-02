import { useState } from 'react';
import { motion } from 'framer-motion';
import { Copy, Download, RotateCcw, Check } from 'lucide-react';

import { roiChannels } from '../../data/growth';
import { sendLead, track, inr } from '../../lib/leads';
import { Panel, Option, ContactForm, ToolHeader } from './ui';

const TOOL = 'ROI Calculator';

const inputs = [
  { key: 'budget', label: 'Monthly ad budget', prefix: '₹', max: 500000, step: 1000 },
  { key: 'other', label: 'Other monthly marketing costs (agency, tools, content)', prefix: '₹', max: 300000, step: 1000 },
  { key: 'leads', label: 'Expected leads per month', max: 1000, step: 1 },
  { key: 'conversion', label: 'Lead → customer conversion', suffix: '%', max: 100, step: 0.5 },
  { key: 'value', label: 'Average value of one customer', prefix: '₹', max: 500000, step: 500 },
];

// Transparent formulas, also shown to the visitor below the results.
export const calcRoi = ({ budget, other, leads, conversion, value }) => {
  const customers = (leads * conversion) / 100;
  const revenue = customers * value;
  const spend = budget + other;
  return {
    customers,
    revenue,
    spend,
    cpl: leads ? budget / leads : 0,
    cac: customers ? spend / customers : 0,
    roi: spend ? ((revenue - spend) / spend) * 100 : 0,
  };
};

export const RoiCalculator = () => {
  const [channel, setChannel] = useState(roiChannels[0]);
  const [v, setV] = useState(roiChannels[0]);
  const [copied, setCopied] = useState(false);
  const [touched, setTouched] = useState(false);
  const r = calcRoi(v);

  const update = (key, value) => {
    if (!touched) { track(TOOL, 'Start'); setTouched(true); }
    setV({ ...v, [key]: Math.max(0, Number(value) || 0) });
  };
  const pickChannel = (c) => { setChannel(c); setV(c); track(TOOL, 'Channel', c.label); };

  const summary = [
    `Marketing ROI estimate — ${channel.label}`,
    `Spend: ${inr(r.spend)}/month (ads ${inr(v.budget)} + other ${inr(v.other)})`,
    `Leads: ${v.leads} · Conversion: ${v.conversion}% → ${r.customers.toFixed(1)} customers`,
    `Revenue: ${inr(r.revenue)} · Cost per lead: ${inr(r.cpl)} · CAC: ${inr(r.cac)}`,
    `ROI: ${r.roi.toFixed(0)}%`,
    'Estimate based on your inputs — not a guaranteed result. Calculated at 360devrise.com',
  ].join('\n');

  const copy = async () => {
    try { await navigator.clipboard.writeText(summary); setCopied(true); setTimeout(() => setCopied(false), 2000); } catch { /* clipboard blocked */ }
    track(TOOL, 'Share', 'copy');
  };
  const download = () => {
    const a = document.createElement('a');
    a.href = URL.createObjectURL(new Blob([summary], { type: 'text/plain' }));
    a.download = 'marketing-roi-estimate.txt';
    a.click();
    track(TOOL, 'Share', 'download');
  };

  const max = Math.max(r.revenue, r.spend, 1);
  const positive = r.roi >= 0;

  return (
    <section className="px-6 py-16 md:py-24">
      <div className="mx-auto max-w-6xl">
        <ToolHeader eyebrow="Free calculator" title="Marketing" accent="ROI calculator">
          See what your marketing could return. Change any number and the results update instantly.
        </ToolHeader>

        <div className="grid gap-6 lg:grid-cols-[1fr_440px]">
          <Panel>
            <div className="mb-2 text-xs font-bold uppercase tracking-widest text-gray-500">Marketing channel</div>
            <div className="mb-8 grid grid-cols-2 gap-3 sm:grid-cols-4">
              {roiChannels.map((c) => <Option key={c.id} active={channel.id === c.id} onClick={() => pickChannel(c)}>{c.label}</Option>)}
            </div>
            <div className="space-y-7">
              {inputs.map((f) => (
                <div key={f.key}>
                  <div className="mb-2 flex items-center justify-between gap-4">
                    <label htmlFor={`roi-${f.key}`} className="text-sm font-semibold text-gray-300">{f.label}</label>
                    <div className="flex items-center rounded-lg border border-white/10 bg-black/40 px-3">
                      {f.prefix && <span className="text-gray-500">{f.prefix}</span>}
                      <input id={`roi-${f.key}`} type="number" inputMode="decimal" min="0" step={f.step} value={v[f.key]} onChange={(e) => update(f.key, e.target.value)} className="w-24 bg-transparent py-2 text-right text-base font-bold text-white outline-none sm:w-28" />
                      {f.suffix && <span className="text-gray-500">{f.suffix}</span>}
                    </div>
                  </div>
                  <input type="range" aria-label={f.label} min="0" max={f.max} step={f.step} value={Math.min(v[f.key], f.max)} onChange={(e) => update(f.key, e.target.value)} className="w-full accent-[#6c63ff]" />
                </div>
              ))}
            </div>
            <button type="button" onClick={() => setV(channel)} className="mt-8 flex items-center gap-2 text-xs font-bold uppercase tracking-widest text-gray-500 hover:text-white">
              <RotateCcw size={13} /> Reset to example values
            </button>
          </Panel>

          <div className="space-y-6">
            <Panel>
              <div className="text-xs font-bold uppercase tracking-widest text-gray-500">Estimated return on investment</div>
              <div className={`mt-1 font-heading text-6xl font-black ${positive ? 'text-secondary' : 'text-red-400'}`}>{r.roi.toFixed(0)}%</div>
              <div className="mt-6 space-y-3">
                {[['Revenue', r.revenue, 'from-secondary to-emerald-500'], ['Marketing spend', r.spend, 'from-primary to-accent']].map(([label, val, grad]) => (
                  <div key={label}>
                    <div className="mb-1 flex justify-between text-sm"><span className="text-gray-400">{label}</span><span className="font-bold text-white">{inr(val)}</span></div>
                    <div className="h-3 overflow-hidden rounded-full bg-white/10">
                      <motion.div className={`h-full rounded-full bg-gradient-to-r ${grad}`} animate={{ width: `${(val / max) * 100}%` }} transition={{ type: 'spring', stiffness: 120, damping: 20 }} />
                    </div>
                  </div>
                ))}
              </div>
              <div className="mt-6 grid grid-cols-3 gap-3 text-center">
                {[['Customers', r.customers.toFixed(1)], ['Cost / lead', inr(r.cpl)], ['Cost / customer', inr(r.cac)]].map(([l, val]) => (
                  <div key={l} className="rounded-xl bg-white/[0.04] p-3"><div className="text-lg font-black text-white">{val}</div><div className="text-[10px] uppercase tracking-widest text-gray-500">{l}</div></div>
                ))}
              </div>
              <p className="mt-5 text-xs leading-relaxed text-gray-500">
                {positive ? 'At these numbers, every ₹1 spent returns ' + '₹' + (r.spend ? r.revenue / r.spend : 0).toFixed(2) + ' in revenue.' : 'At these numbers the campaign costs more than it earns — improving conversion or customer value changes that fastest.'}{' '}
                Formulas: customers = leads × conversion; revenue = customers × value; ROI = (revenue − spend) ÷ spend. Estimates from your inputs, not guaranteed results.
              </p>
              <div className="mt-5 flex gap-3">
                <button type="button" onClick={copy} className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 py-3 text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white">{copied ? <Check size={14} /> : <Copy size={14} />}{copied ? 'Copied' : 'Copy'}</button>
                <button type="button" onClick={download} className="flex flex-1 items-center justify-center gap-2 rounded-xl border border-white/15 py-3 text-xs font-bold uppercase tracking-widest text-gray-300 hover:text-white"><Download size={14} /> Download</button>
              </div>
            </Panel>
            <Panel className="border-primary/30 bg-gradient-to-br from-primary/15 to-[#0a0a12]">
              <h3 className="mb-2 font-heading text-xl font-bold uppercase text-white">Discuss these numbers</h3>
              <p className="mb-5 text-sm text-gray-400">We'll review your estimate and suggest how to improve it.</p>
              <ContactForm onSubmit={(c) => sendLead({ source: TOOL, title: 'ROI Calculator Result', rows: [['Name', c.name], ['Phone', c.phone], ['Estimate', '\n' + summary]] })} />
            </Panel>
          </div>
        </div>
      </div>
    </section>
  );
};
