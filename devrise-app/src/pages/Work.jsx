import { useEffect, useState } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Lock, MessageCircle } from 'lucide-react';

import { projects } from '../data/projects';
import { whatsappUrl } from '../lib/leads';
import { PageMeta } from '../components/PageMeta';
import { PAGES } from '../data/seo';
import { PageHero, StatStrip, FilterPills, Section, CtaBand, Button, Tag } from '../components/ui/kit';
import { cx } from '../components/ui/kitStyles';

const FACTS = [
  { label: 'Case studies', value: projects.length },
  { label: 'Platforms', value: 'Web · iOS · Android' },
  { label: 'Largest build', value: '6,000+ vendors' },
  { label: 'Studio', value: 'Bangalore' },
];

const ProjectCard = ({ project, wide }) => (
  <Link
    to={`/projects/${project.id}`}
    className={cx('group flex h-full flex-col overflow-hidden rounded-2xl border border-white/10 bg-card transition-colors hover:border-white/25', wide && 'md:grid md:grid-cols-[1.2fr_1fr]')}
  >
    <div className={cx('relative aspect-[16/10] shrink-0 overflow-hidden bg-card-2', wide && 'md:aspect-auto')}>
      {project.image ? (
        <img loading="lazy" decoding="async" width="800" height="500" src={project.image} alt={`${project.title} screenshot`} className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
      ) : (
        <div className="flex h-full w-full items-center justify-center text-6xl">{project.emoji}</div>
      )}
    </div>
    <div className="flex flex-1 flex-col p-4 sm:p-6">
      <div className="flex flex-wrap items-center gap-2">
        {project.featured && <Tag className="border-primary/40 text-primary">Featured</Tag>}
        <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">{project.category}</span>
      </div>
      <h2 className={cx('mt-2 font-heading font-semibold leading-snug text-white', wide ? 'text-2xl sm:text-3xl' : 'text-lg sm:text-xl')}>{project.title}</h2>
      <p className={cx('mt-2 text-sm leading-relaxed text-gray-400', !wide && 'line-clamp-3')}>{project.short}</p>
      <div className="mt-auto flex flex-wrap gap-1.5 pt-4">
        {project.tags.slice(0, wide ? 5 : 3).map((tag) => <Tag key={tag}>{tag}</Tag>)}
      </div>
      {wide && <span className="mt-5 inline-flex items-center gap-1.5 text-sm font-semibold text-white">Read the case study <ArrowUpRight size={15} aria-hidden="true" /></span>}
    </div>
  </Link>
);

export const Work = () => {
  const [activeFilter, setActiveFilter] = useState('All');

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const categories = ['All', ...new Set(projects.map((p) => p.category))];
  const filtered = activeFilter === 'All' ? projects : projects.filter((p) => p.category === activeFilter);

  return (
    <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="min-h-screen">
      <PageMeta {...PAGES.work} />

      <PageHero
        kicker="Websites & apps we have built"
        title="Our work"
        intro="Marketplaces, booking systems, mobile apps and business websites, each designed, built and launched by our team in Bangalore."
      >
        <StatStrip items={FACTS} className="mx-auto max-w-4xl" />
      </PageHero>

      <section className="px-5 pb-16 sm:px-6 md:pb-24" aria-label="Projects">
        <div className="mx-auto max-w-6xl">
          <div className="mb-6 md:mb-8">
            <FilterPills options={categories} value={activeFilter} onChange={setActiveFilter} label="Filter projects by type" />
          </div>

          <div className="grid gap-3 sm:gap-4 md:grid-cols-2 lg:grid-cols-3">
            <AnimatePresence mode="popLayout">
              {filtered.map((project) => {
                const wide = project.featured && activeFilter === 'All';
                return (
                  <motion.div
                    key={project.id}
                    layout
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    transition={{ duration: 0.2 }}
                    className={wide ? 'md:col-span-2 lg:col-span-3' : ''}
                  >
                    <ProjectCard project={project} wide={wide} />
                  </motion.div>
                );
              })}
            </AnimatePresence>
          </div>

          <div className="mt-6 flex items-start gap-4 rounded-2xl border border-dashed border-white/15 p-5 sm:p-6">
            <Lock className="mt-0.5 shrink-0 text-gray-500" size={20} aria-hidden="true" />
            <p className="text-sm leading-relaxed text-gray-400">
              <span className="font-semibold text-white">Some client work is under NDA</span> and cannot be shown here. Ask us on WhatsApp for examples from your industry and we will share what we can.
            </p>
          </div>
        </div>
      </section>

      <Section width="md">
        <CtaBand title="Have a project in mind?" text="Tell us what you want to build. You get a reply within 24 hours and a fixed quote after a free call.">
          <Button size="lg" to="/contact" className="w-full sm:w-auto">Start a project</Button>
          <Button
            size="lg"
            variant="secondary"
            href={whatsappUrl('Hi 360DevRise, I saw your work and would like to discuss a project.')}
            target="_blank"
            rel="noreferrer"
            data-track="Work page CTA"
            className="w-full sm:w-auto"
          >
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp us
          </Button>
        </CtaBand>
      </Section>
    </motion.div>
  );
};
