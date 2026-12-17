import { m as motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { Check, MessageCircle, CalendarCheck } from 'lucide-react';

import { landings, landingProcess } from '../data/landing';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { whatsappUrl } from '../lib/leads';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { PageHero, Section, SectionHeader, Card, Button, Accordion, TextLink, SnapRow } from '../components/ui/kit';
import { snapItem } from '../components/ui/kitStyles';
import { PageMeta } from '../components/PageMeta';
import { RelatedLinks } from '../components/RelatedLinks';
import { guidesForSolution, toolLinks } from '../data/relatedLinks';

// One template for every keyword page (data/landing.js).
export const Landing = ({ page }) => {
  const wa = whatsappUrl(`Hi 360DevRise, I found you searching for "${page.keyword}". I'd like a free quote.`);
  const related = page.services.map((id) => services.find((s) => s.id === id)).filter(Boolean);
  const work = page.projects.map((id) => projects.find((p) => p.id === id)).filter(Boolean);

  return (
    <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
      <PageMeta title={page.title} description={page.description} path={`/${page.slug}`} />

      <PageHero
        top={<Breadcrumbs className="mb-8" items={[{ to: '/', label: 'Home' }, { to: '/services', label: 'Services' }, { label: page.nav }]} />}
        title={page.keyword}
      >
        <div className="mx-auto max-w-3xl space-y-4 text-base leading-relaxed text-gray-400 sm:text-lg">
          {page.intro.map((p) => <p key={p.slice(0, 20)}>{p}</p>)}
        </div>
        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button size="lg" href={wa} target="_blank" rel="noreferrer" data-track={`Landing - ${page.slug}`}>
            <MessageCircle size={18} aria-hidden="true" /> Get a free quote
          </Button>
          <Button size="lg" variant="secondary" to="/book-a-call">
            <CalendarCheck size={18} aria-hidden="true" /> Book a strategy call
          </Button>
        </div>
        <ul className="mt-8 flex flex-wrap justify-center gap-x-6 gap-y-2">
          {page.why.map((w) => <li key={w} className="flex items-center gap-2 text-sm text-gray-300"><Check size={16} className="text-secondary" aria-hidden="true" />{w}</li>)}
        </ul>
      </PageHero>

      <Section>
        <SectionHeader index="01" eyebrow="What we deliver" title={`What you get with ${page.nav.toLowerCase()}`} />
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {page.offerings.map(([t, d], i) => (
            <Card key={t}>
              <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="mt-3 font-heading text-lg font-semibold text-white">{t}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{d}</p>
            </Card>
          ))}
        </div>
      </Section>

      <Section tone="raised">
        <SectionHeader index="02" eyebrow="How we work" title="From first call to launch" />
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {landingProcess.map(([t, d], i) => (
            <li key={t} className="flex gap-4 bg-card p-5 sm:block sm:p-6">
              <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
              <div className="sm:mt-5">
                <h3 className="font-heading text-lg font-semibold text-white">{t}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{d}</p>
              </div>
            </li>
          ))}
        </ol>
      </Section>

      {work.length > 0 && (
        <Section>
          <SectionHeader index="03" eyebrow="Related work" title="Projects like this" action={<TextLink to="/work">All work</TextLink>} />
          <SnapRow className="sm:grid-cols-2 lg:grid-cols-3">
            {work.map((p) => (
              <Link key={p.id} to={`/projects/${p.id}`} className={`${snapItem} group overflow-hidden rounded-2xl border border-white/10 bg-card transition-colors hover:border-white/25`}>
                <div className="aspect-[16/10] overflow-hidden bg-card-2"><img src={p.image} alt={`${p.title}, built by 360DevRise`} width="800" height="500" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" /></div>
                <div className="p-4 sm:p-5">
                  <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">{p.category}</p>
                  <h3 className="mt-1.5 font-heading text-lg font-semibold text-white">{p.title}</h3>
                  <p className="mt-1.5 line-clamp-2 text-sm text-gray-400">{p.short}</p>
                </div>
              </Link>
            ))}
          </SnapRow>
        </Section>
      )}

      <Section tone="raised">
        <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <SectionHeader eyebrow="Questions" title="Common questions" className="mb-0 md:mb-0" />
          <Accordion items={page.faqs.map(([q, a]) => ({ q, a }))} />
        </div>
      </Section>

      <Section>
        <div className="grid gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-3 font-heading text-lg font-semibold text-white">Related services</h2>
            <div className="flex flex-wrap gap-2">
              {related.map((s) => <Link key={s.id} to={`/services/${s.id}`} className="rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-gray-300 hover:border-white/40 hover:text-white">{s.title}</Link>)}
              <Link to="/tools/project-estimator" className="rounded-full border border-secondary/40 px-3.5 py-1.5 text-sm text-secondary hover:bg-secondary/10">Free project estimator</Link>
            </div>
          </div>
          <div>
            <h2 className="mb-3 font-heading text-lg font-semibold text-white">Also explore</h2>
            <div className="flex flex-wrap gap-2">
              {landings.filter((l) => l.slug !== page.slug).map((l) => <Link key={l.slug} to={`/${l.slug}`} className="rounded-full border border-white/10 px-3.5 py-1.5 text-sm text-gray-300 hover:border-white/40 hover:text-white">{l.nav}</Link>)}
            </div>
          </div>
        </div>
        <RelatedLinks className="mt-8 !px-0" groups={[
          { heading: 'Guides', links: guidesForSolution(page.slug) },
          { heading: 'Free tools', links: toolLinks },
        ]} />
      </Section>
    </motion.div>
  );
};

// Looks the page up by slug, so the full landing content loads with this chunk.
export const LandingRoute = ({ slug }) => <Landing page={landings.find((l) => l.slug === slug)} />;
