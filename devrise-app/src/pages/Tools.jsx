import { motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

import { ServiceFinder } from '../components/tools/ServiceFinder';
import { RoiCalculator } from '../components/tools/RoiCalculator';
import { ProjectEstimator } from '../components/tools/ProjectEstimator';
import { IndustryExplorer } from '../components/tools/IndustryExplorer';
import { BookCall } from '../components/tools/BookCall';

const SITE = 'https://www.360devrise.com';

// Single source for tool routes, used by the hub, home section and pages.
export const tools = [
  { path: '/tools/service-finder', icon: '🧭', name: 'Service Finder', desc: 'Answer 5 questions, get the services and examples that fit your business.', title: 'Service Finder Quiz | Which Digital Service Do You Need? | 360 DevRise', Component: ServiceFinder },
  { path: '/tools/project-estimator', icon: '🧮', name: 'Project Estimator', desc: 'Get a complexity rating and timeline for your website or app in 2 minutes.', title: 'Website & App Project Estimator | Timeline & Scope | 360 DevRise', Component: ProjectEstimator },
  { path: '/tools/roi-calculator', icon: '📈', name: 'ROI Calculator', desc: 'See what your ads or SEO could return — cost per lead, CAC and ROI.', title: 'Marketing ROI Calculator | Cost per Lead, CAC & ROI | 360 DevRise', Component: RoiCalculator },
  { path: '/book-a-call', icon: '📅', name: 'Book a Strategy Call', desc: 'Pick a free 30-minute slot to plan your project with our team.', title: 'Book a Free Strategy Call | 360 DevRise Bangalore', Component: BookCall },
];

const Page = ({ title, description, path, children }) => (
  <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="relative min-h-screen overflow-hidden pt-24">
    <Helmet>
      <title>{title}</title>
      <meta name="description" content={description} />
      <link rel="canonical" href={SITE + path} />
      <meta property="og:title" content={title} />
      <meta property="og:description" content={description} />
      <meta property="og:url" content={SITE + path} />
    </Helmet>
    <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
    <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[800px] -translate-x-1/2 rounded-full bg-primary/10 blur-[140px]" />
    <div className="relative z-10">{children}</div>
  </motion.div>
);

export const ToolPage = ({ tool }) => (
  <Page title={tool.title} description={tool.desc} path={tool.path}>
    <tool.Component />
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
            <Link to={t.path} className="group flex h-full flex-col rounded-[1.75rem] border border-white/10 bg-[#0a0a12] p-6 transition-all hover:-translate-y-1 hover:border-primary/50 hover:shadow-[0_20px_50px_rgba(108,99,255,0.15)]">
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
  <Page title="Free Business Growth Tools | 360 DevRise" description="Free tools to plan your website, app or marketing: service finder, project estimator, ROI calculator and strategy call booking." path="/tools">
    <div className="px-6 pb-10 pt-12 text-center">
      <div className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">Free tools</div>
      <h1 className="font-heading text-5xl font-black uppercase tracking-tight sm:text-7xl">Plan your <span className="text-gradient">growth</span></h1>
      <p className="mx-auto mt-5 max-w-2xl text-lg text-gray-400">Work out what you need, what it takes and what it could return — before you spend a rupee.</p>
    </div>
    <ToolLinks />
    <IndustryExplorer />
  </Page>
);
