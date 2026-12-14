import { useState } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, Clock, Plug } from 'lucide-react';

import { industries } from '../../data/growth';
import { services } from '../../data/services.jsx';
import { projects } from '../../data/projects';
import { sendLead, track } from '../../lib/leads';
import { Panel, ContactForm } from './ui';

const TOOL = 'Industry Explorer';

export const IndustryExplorer = () => {
  const [active, setActive] = useState(industries[0]);
  const [asking, setAsking] = useState(false);
  const pick = (i) => { setActive(i); setAsking(false); track(TOOL, 'Select industry', i.label); };

  return (
    <section id="industries" className="relative scroll-mt-24 overflow-hidden px-6 py-16 md:py-28" style={{ background: 'linear-gradient(180deg, var(--sec-a) 0%, var(--sec-b) 50%, var(--sec-a) 100%)' }}>
      <div className="pointer-events-none absolute right-0 top-1/4 h-[600px] w-[600px] rounded-full bg-accent/10 blur-[140px]" />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="mb-12 text-center">
          <div className="mb-4 inline-block rounded-full border border-accent/30 bg-accent/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-accent">Built for your industry</div>
          <h2 className="font-heading text-4xl font-black uppercase tracking-tight sm:text-6xl">What does <span className="text-gradient">your business</span> need?</h2>
          <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">Pick your industry and see the website, features and integrations businesses like yours use.</p>
        </div>

        <div className="-mx-6 mb-8 flex gap-3 overflow-x-auto px-6 pb-2 [scrollbar-width:none] md:mx-0 md:flex-wrap md:justify-center md:px-0 [&::-webkit-scrollbar]:hidden">
          {industries.map((i) => (
            <button key={i.id} type="button" onClick={() => pick(i)} aria-pressed={active.id === i.id}
              className={`flex flex-shrink-0 items-center gap-2 rounded-full border px-5 py-3 text-sm font-bold transition-all ${active.id === i.id ? 'border-accent bg-accent/15 text-white shadow-[0_0_24px_rgba(244,114,182,0.3)]' : 'border-white/10 bg-white/[0.03] text-gray-400 hover:text-white'}`}>
              <span className="text-lg">{i.icon}</span>{i.label}
            </button>
          ))}
        </div>

        <AnimatePresence mode="wait">
          <motion.div key={active.id} initial={{ opacity: 0, y: 20, rotateX: 8 }} animate={{ opacity: 1, y: 0, rotateX: 0 }} exit={{ opacity: 0, y: -10 }} transition={{ duration: 0.3 }}
            style={{ transformPerspective: 1200 }} className="grid gap-6 lg:grid-cols-3">
            <Panel className="lg:col-span-2">
              <div className="flex items-start gap-4">
                <span className="text-5xl">{active.icon}</span>
                <div>
                  <div className="text-xs font-bold uppercase tracking-widest text-accent">Recommended</div>
                  <h3 className="font-heading text-2xl font-black uppercase text-white sm:text-3xl">{active.website}</h3>
                </div>
              </div>
              <div className="mt-6 grid gap-6 sm:grid-cols-2">
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-500">Typical needs</h4>
                  <ul className="space-y-2">{active.needs.map((n) => <li key={n} className="text-sm text-gray-300">• {n}</li>)}</ul>
                </div>
                <div>
                  <h4 className="mb-3 text-xs font-bold uppercase tracking-widest text-gray-500">Key features</h4>
                  <ul className="space-y-2">{active.features.map((f) => <li key={f} className="flex gap-2 text-sm text-gray-300"><Check size={15} className="mt-0.5 flex-shrink-0 text-secondary" />{f}</li>)}</ul>
                </div>
              </div>
              <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-white/10 pt-6 text-sm">
                <span className="flex items-center gap-2 text-gray-400"><Plug size={15} />{active.integrations.join(' · ')}</span>
                <span className="flex items-center gap-2 rounded-full bg-white/5 px-3 py-1 text-gray-300"><Clock size={14} />Typical scope: {active.scope}</span>
              </div>
              <div className="mt-6 flex flex-wrap gap-2">
                {active.services.map((id) => services.find((s) => s.id === id)).filter(Boolean).map((s) => (
                  <Link key={s.id} to={`/services/${s.id}`} className="flex items-center gap-1.5 rounded-full border border-white/10 px-4 py-2 text-xs font-bold uppercase tracking-wider text-gray-300 hover:border-primary hover:text-white">{s.title} <ArrowUpRight size={12} /></Link>
                ))}
              </div>
            </Panel>
            <div className="space-y-6">
              {active.projects.map((id) => projects.find((p) => p.id === id)).filter(Boolean).slice(0, 1).map((p) => (
                <Link key={p.id} to={`/projects/${p.id}`} className="group block overflow-hidden rounded-[2rem] border border-white/10 bg-card">
                  <img src={p.image} alt={p.title} loading="lazy" className="h-40 w-full object-cover transition-transform duration-500 group-hover:scale-105" />
                  <div className="p-5"><div className="text-xs font-bold uppercase tracking-widest text-gray-500">Related work</div><div className="font-bold text-white">{p.title}</div></div>
                </Link>
              ))}
              <Panel className="border-accent/30 bg-gradient-to-br from-accent/10 to-card">
                {asking ? (
                  <ContactForm cta="Get my plan" onSubmit={(c) => sendLead({ source: TOOL, title: `Website plan request — ${active.label}`, rows: [['Name', c.name], ['Phone', c.phone], ['Industry', active.label], ['Interested in', active.website]] })} />
                ) : (
                  <>
                    <h3 className="font-heading text-lg font-bold uppercase text-white">Want this for your {active.label.toLowerCase()} business?</h3>
                    <button type="button" onClick={() => { setAsking(true); track(TOOL, 'Open consultation form', active.label); }} className="mt-4 w-full rounded-xl bg-white py-4 text-sm font-bold uppercase tracking-widest text-black hover:bg-gray-200">Get a free plan</button>
                  </>
                )}
              </Panel>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  );
};
