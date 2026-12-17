import { Suspense } from 'react';
import { m as motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import { IndustryExplorer } from '../components/tools/IndustryExplorer';

import { tools } from './toolList';
import { PageMeta } from '../components/PageMeta';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero } from '../components/ui/kit';



const Page = ({ title, description, path, children }) => (
  <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="relative min-h-screen">
    <PageMeta title={title} description={description} path={path} />
    {children}
  </motion.div>
);

export const ToolPage = ({ tool }) => (
  <Page title={tool.title} description={tool.description} path={tool.path}>
    <Breadcrumbs className="mx-auto max-w-5xl px-5 pt-28 text-center sm:px-6 md:pt-32" items={[{ to: '/', label: 'Home' }, { to: '/tools', label: 'Free Tools' }, { label: tool.name }]} />
    <Suspense fallback={<div className="min-h-[60vh]" />}><tool.Component /></Suspense>
    <ToolLinks exclude={tool.path} />
  </Page>
);

export const ToolLinks = ({ exclude, heading }) => (
  <section className="px-5 pb-16 sm:px-6 md:pb-20">
    <div className="mx-auto max-w-6xl">
      {heading || <h2 className="mb-4 font-heading text-xl font-semibold text-white">More free tools</h2>}
      <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
        {tools.filter((t) => t.path !== exclude).map((t, i) => (
          <motion.div key={t.path} initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.08 }}>
            <Link to={t.path} className="group flex h-full flex-col rounded-2xl border border-white/10 bg-card p-4 transition-colors hover:border-white/25 sm:p-5">
              <span className="text-2xl" aria-hidden="true">{t.icon}</span>
              <span className="mt-3 flex items-center justify-between gap-2 font-heading text-base font-semibold text-white sm:text-lg">{t.name}<ArrowUpRight size={18} className="text-gray-500 transition-transform group-hover:rotate-45 group-hover:text-white" /></span>
              <span className="mt-1.5 hidden text-sm leading-relaxed text-gray-400 sm:block">{t.desc}</span>
            </Link>
          </motion.div>
        ))}
      </div>
    </div>
  </section>
);

export const ToolsHub = () => (
  <Page title="Free Business Growth Tools | 360DevRise" description="Free tools to plan your website, app or marketing: service finder, project estimator, ROI calculator and strategy call booking." path="/tools">
    <PageHero kicker="Free tools · no sign-up" title="Plan before you spend" intro="Work out what you need, how long it takes and what it could return, before you spend a rupee." className="!pb-8" />
    <ToolsShowcase showHeading={false} />
    <IndustryExplorer />
  </Page>
);

// Richer tools section for the home page and the tools hub: what each tool
// gives you, how long it takes, and a clear call to action.
export const ToolsShowcase = ({ headingLevel = 'h2', showHeading = true }) => {
  const Heading = headingLevel;
  return (
    <section className={`relative px-5 sm:px-6 ${showHeading ? 'py-14 md:py-24' : 'pb-14 pt-2'}`} aria-labelledby={showHeading ? 'tools-showcase-heading' : undefined} aria-label={showHeading ? undefined : 'Free tools'}>
      <div className="relative mx-auto max-w-6xl">
        {showHeading && <div className="mb-8 text-center md:mb-12">
          <div className="mb-4 inline-block font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500">Free · no sign-up</div>
          <Heading id="tools-showcase-heading" className="font-heading text-4xl font-bold sm:text-6xl">
            Free planning tools
          </Heading>
          <p className="mx-auto mt-4 max-w-2xl text-lg text-gray-400">Work out what you need, how long it takes and what it could return, before you spend a rupee.</p>
        </div>}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {tools.map((t, i) => (
            <motion.div key={t.path} initial={{ opacity: 0, y: 24 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-60px' }} transition={{ delay: i * 0.08 }}>
              <Link to={t.path} className="group relative flex h-full flex-col rounded-2xl border border-white/10 bg-card p-5 transition-colors hover:border-white/25 sm:p-6">
                <div className="flex items-start justify-between">
                  <span className="text-3xl" aria-hidden="true">{t.icon}</span>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">{t.time}</span>
                </div>
                <h3 className="mt-4 font-heading text-xl font-semibold text-white">{t.name}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{t.desc}</p>
                <ul className="mt-4 space-y-1.5 border-t border-white/10 pt-4">
                  {t.gets.map((g) => (
                    <li key={g} className="flex items-start gap-2 text-sm text-gray-300"><span className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-secondary" aria-hidden="true" />{g}</li>
                  ))}
                </ul>
                <span className="mt-auto flex items-center gap-1.5 pt-5 text-sm font-semibold text-white">
                  {t.path === '/book-a-call' ? 'Book free call' : 'Try it free'} <ArrowUpRight size={15} aria-hidden="true" />
                </span>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
