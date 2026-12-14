import { Suspense } from 'react';
import { m as motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import { IndustryExplorer } from '../components/tools/IndustryExplorer';

import { tools } from './toolList';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';



const Page = ({ title, description, path, children }) => (
  <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="relative min-h-screen overflow-hidden pt-24">
    <PageMeta title={title} description={description} path={path} />
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
    <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
    <div className="relative z-10">{children}</div>
  </motion.div>
);

export const ToolPage = ({ tool }) => (
  <Page title={tool.title} description={tool.description} path={tool.path}>
    <Breadcrumbs className="mx-auto max-w-5xl px-6 pt-6 text-center" items={[{ to: '/', label: 'Home' }, { to: '/tools', label: 'Free Tools' }, { label: tool.name }]} />
    <Suspense fallback={<div className="min-h-[60vh]" />}><tool.Component /></Suspense>
    <ToolLinks exclude={tool.path} />
  </Page>
);

export const ToolLinks = ({ exclude, heading }) => (
  <section className="px-6 pb-20">
    <div className="mx-auto max-w-6xl">
      {heading}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {tools.filter((t) => t.path !== exclude).map((t, i) => (
          <motion.div key={t.path} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <Link to={t.path} className="group flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-card p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_50px_rgba(108,99,255,0.15)]">
              <span className="text-4xl">{t.icon}</span>
              <span className="mt-4 flex items-center justify-between font-heading text-lg font-bold uppercase text-white">{t.name}<ArrowUpRight size={18} className="text-gray-500 transition-transform group-hover:rotate-45 group-hover:text-white" /></span>
              <span className="mt-2 text-sm leading-relaxed text-gray-400">{t.desc}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const ToolsHub = () => (
  <Page title="Free Business Growth Tools | 360DevRise" description="Free tools to plan your website, app or marketing: service finder, project estimator, ROI calculator and strategy call booking." path="/tools">
    <div className="px-6 pb-10 pt-12 text-center">
      <div className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">Free tools</div>
      <h1 className="font-heading text-5xl font-black uppercase tracking-tight sm:text-7xl">Plan your <span className="text-gradient">growth</span></h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">Work out what you need, what it takes and what it could return — before you spend a rupee.</p>
    </div>
    <ToolsShowcase showHeading={false} />
    <IndustryExplorer />
  </Page>
);

// Richer tools section for the home page and the tools hub: what each tool
// gives you, how long it takes, and a clear call to action.
export const ToolsShowcase = ({ headingLevel = 'h2', showHeading = true }) => {
  const Heading = headingLevel;
  return (
    <section className={`relative overflow-hidden px-6 ${showHeading ? 'py-16 md:py-28' : 'pb-16 pt-4'}`} aria-labelledby={showHeading ? 'tools-showcase-heading' : undefined} aria-label={showHeading ? undefined : 'Free tools'}>
      <div className="pointer-events-none absolute left-1/2 top-0 h-[500px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
      <div className="relative mx-auto max-w-7xl">
        {showHeading && <div className="mb-12 text-center">
          <div className="mb-4 inline-block rounded-full border border-secondary/30 bg-secondary/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-secondary">Free · no sign-up</div>
          <Heading id="tools-showcase-heading" className="font-heading text-4xl font-black uppercase sm:text-6xl">
            Free <span className="text-gradient">planning tools</span>
          </Heading>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">Work out what you need, how long it takes and what it could return, before you spend a rupee.</p>
        </div>}
        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((t, i) => (
            <motion.div key={t.path} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.08 }}>
              <Link to={t.path} className="group relative flex h-full flex-col overflow-hidden rounded-[1.75rem] border border-white/10 bg-card p-7 transition-all hover:-translate-y-1.5 hover:border-primary/50 hover:shadow-[0_24px_60px_rgba(108,99,255,0.18)]">
                <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-gradient-to-br from-primary/25 to-accent/10 opacity-0 blur-2xl transition-opacity group-hover:opacity-100" />
                <div className="flex items-start justify-between">
                  <span className="text-5xl" aria-hidden="true">{t.icon}</span>
                  <span className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-[10px] font-bold uppercase tracking-widest text-gray-400">{t.time}</span>
                </div>
                <h3 className="mt-6 font-heading text-xl font-bold uppercase text-white">{t.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{t.desc}</p>
                <ul className="mt-5 space-y-2 border-t border-white/10 pt-5">
                  {t.gets.map((g) => (
                    <li key={g} className="flex items-start gap-2 text-sm text-gray-300"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />{g}</li>
                  ))}
                </ul>
                <span className="mt-auto flex items-center gap-2 pt-7 text-xs font-bold uppercase tracking-widest text-primary">
                  {t.path === '/book-a-call' ? 'Book free call' : 'Try it free'} <ArrowUpRight size={14} className="transition-transform group-hover:rotate-45" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
