import { cloneElement, isValidElement, useEffect } from 'react';
import { m as motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, MessageCircle } from 'lucide-react';

import { services } from '../data/services.jsx';
import { whatsappUrl } from '../lib/leads';
import { SolutionBuilder3D } from '../components/SolutionBuilder3D';
import { TeamsSection } from '../components/TeamsSection';
import { PageMeta } from '../components/PageMeta';
import { PAGES } from '../data/seo';
import { PageHero, Section, CtaBand, Button, Eyebrow } from '../components/ui/kit';

const icon = (el) => (isValidElement(el) ? cloneElement(el, { size: 18, 'aria-hidden': true }) : null);

const ServiceRow = ({ service }) => (
  <Link
    to={`/services/${service.id}`}
    className="group flex h-full items-start gap-4 rounded-2xl border border-white/10 bg-card p-4 transition-colors hover:border-white/25 hover:bg-card-hi sm:flex-col sm:p-6"
  >
    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white">{icon(service.icon)}</span>
    <span className="min-w-0 flex-1 sm:flex sm:w-full sm:flex-1 sm:flex-col">
      <span className="flex items-start justify-between gap-3">
        <span className="font-heading text-base font-semibold leading-snug text-white sm:text-lg">{service.title}</span>
        <ArrowUpRight size={16} className="mt-1 shrink-0 text-gray-500 transition-colors group-hover:text-white" aria-hidden="true" />
      </span>
      <span className="mt-1 block text-sm leading-relaxed text-gray-400 sm:mt-2">{service.desc}</span>
    </span>
  </Link>
);

export const Services = () => {
  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = [...new Set(services.map((s) => s.category))];

  return (
    <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="min-h-screen bg-background">
      <PageMeta {...PAGES.services} />

      <PageHero
        kicker="Software, app & marketing services in Bangalore"
        title="Services"
        intro={`${services.length} services in ${categories.length} areas: websites and web apps, mobile apps, digital marketing, AI automation and business platforms. Pick one, or let us plan the whole thing with you.`}
      >
        <nav aria-label="Service areas" className="-mx-5 flex gap-2 overflow-x-auto px-5 [scrollbar-width:none] sm:mx-0 sm:flex-wrap sm:justify-center sm:px-0 [&::-webkit-scrollbar]:hidden">
          {categories.map((c) => (
            <a key={c} href={`#${c.toLowerCase().replace(/[^a-z]+/g, '-')}`} className="h-9 shrink-0 rounded-full border border-white/15 px-4 text-sm leading-9 text-gray-300 transition-colors hover:border-white/40 hover:text-white">{c}</a>
          ))}
        </nav>
      </PageHero>

      <section className="px-5 pb-14 sm:px-6 md:pb-20" aria-label="All services">
        <div className="mx-auto max-w-6xl space-y-10 md:space-y-14">
          {categories.map((category, i) => (
            <div key={category} id={category.toLowerCase().replace(/[^a-z]+/g, '-')} className="scroll-mt-28">
              <div className="mb-4 flex items-baseline justify-between gap-4 border-b border-white/10 pb-3">
                <h2 className="font-heading text-xl font-semibold text-white sm:text-2xl">{category}</h2>
                <Eyebrow index={String(i + 1).padStart(2, '0')} className="mb-0">{services.filter((s) => s.category === category).length} services</Eyebrow>
              </div>
              <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
                {services.filter((s) => s.category === category).map((service) => <ServiceRow key={service.id} service={service} />)}
              </div>
            </div>
          ))}
        </div>
      </section>

      <TeamsSection tone="raised" />
      <SolutionBuilder3D />

      <Section width="md">
        <CtaBand title="Not sure where to start?" text="Tell us about your business and goals. We will recommend the simplest setup that works, with a fixed quote.">
          <Button
            size="lg"
            href={whatsappUrl('Hi 360DevRise, I would like a free consultation. I am not sure where to start.')}
            target="_blank"
            rel="noreferrer"
            data-track="Services hub CTA"
            className="w-full sm:w-auto"
          >
            <MessageCircle size={18} aria-hidden="true" /> Free consultation
          </Button>
          <Button size="lg" variant="secondary" to="/tools/service-finder" className="w-full sm:w-auto">Take the 2-minute quiz</Button>
        </CtaBand>
      </Section>
    </motion.div>
  );
};
