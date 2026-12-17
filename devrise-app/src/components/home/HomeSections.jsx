// Home page sections below the hero, built from the UI kit (components/ui/kit).
// Short on purpose: each section answers one question a visitor has, in order:
// what do you do, have you done it before, why you, how does it work, what next.
import { useState } from 'react';
import { Link } from 'react-router-dom';
import {
  Globe, Smartphone, TrendingUp, Bot, LayoutDashboard, ArrowUpRight,
  Code2, Users, CalendarCheck, LifeBuoy, MessageCircle,
} from 'lucide-react';

import { services } from '../../data/services.jsx';
import { projects } from '../../data/projects';
import { homeFaqs } from '../../data/homeFaqs';
import { tools } from '../../pages/toolList';
import { whatsappUrl } from '../../lib/leads';
import { QuoteModal } from '../QuoteModal';
import { ProcessSteps } from '../ProcessSteps';
import { Section, SectionHeader, Card, IconTile, Tag, TextLink, Button, Accordion, SnapRow } from '../ui/kit';
import { snapItem } from '../ui/kitStyles';

/* ── 01 Services ─────────────────────────────────────────────────────── */

const CATEGORY = {
  'Web Development': { icon: Globe, blurb: 'Business websites, web apps and SaaS platforms that load fast and rank.' },
  'App Development': { icon: Smartphone, blurb: 'iPhone and Android apps, native or one cross-platform codebase.' },
  'Digital Marketing': { icon: TrendingUp, blurb: 'SEO, social media and Google & Meta ads that bring in enquiries.' },
  'AI & Automation': { icon: Bot, blurb: 'WhatsApp chatbots and workflows that take repetitive work off your team.' },
  'Specialized Platforms': { icon: LayoutDashboard, blurb: 'Booking systems, online stores, dashboards and CRMs.' },
};

export const HomeServices = () => {
  const groups = [...new Set(services.map((s) => s.category))].map((name) => ({
    name,
    ...(CATEGORY[name] || CATEGORY['Web Development']),
    items: services.filter((s) => s.category === name),
  }));

  return (
    <Section id="services">
      <SectionHeader
        index="01"
        eyebrow="What we do"
        title="Design, build and grow, under one roof"
        intro={`${services.length} services in five areas. Most clients start with one and add the next when they need it.`}
        action={<TextLink to="/services">All services</TextLink>}
      />
      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
        {groups.map((g) => (
          <Card key={g.name} className="flex flex-col">
            <div className="flex items-center gap-3">
              <IconTile icon={g.icon} />
              <h3 className="font-heading text-lg font-semibold text-white">{g.name}</h3>
            </div>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">{g.blurb}</p>
            <ul className="mt-4 flex flex-wrap gap-1.5">
              {g.items.map((s) => (
                <li key={s.id}>
                  <Link to={`/services/${s.id}`} className="inline-flex rounded-full border border-white/10 px-2.5 py-1 text-xs text-gray-300 transition-colors hover:border-primary/60 hover:text-white">
                    {s.title}
                  </Link>
                </li>
              ))}
            </ul>
          </Card>
        ))}
        <Card to="/tools/service-finder" className="flex flex-col justify-between border-dashed bg-transparent">
          <p className="text-sm leading-relaxed text-gray-400">Not sure which one you need? Answer five quick questions and get a recommendation.</p>
          <span className="mt-4 inline-flex items-center gap-1.5 text-sm font-semibold text-white">Find my service <ArrowUpRight size={15} aria-hidden="true" /></span>
        </Card>
      </div>
    </Section>
  );
};

/* ── 02 Work ─────────────────────────────────────────────────────────── */

const ProjectCard = ({ p, className }) => (
  <Link to={`/projects/${p.id}`} className={`group block overflow-hidden rounded-2xl border border-white/10 bg-card transition-colors hover:border-white/25 ${className || ''}`}>
    <div className="aspect-[16/10] overflow-hidden bg-card-2">
      <img src={p.image} alt={`${p.title} screenshot`} width="800" height="500" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]" />
    </div>
    <div className="p-4 sm:p-5">
      <p className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">{p.category}</p>
      <h3 className="mt-1.5 font-heading text-lg font-semibold leading-snug text-white">{p.title}</h3>
      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-gray-400">{p.short}</p>
    </div>
  </Link>
);

export const HomeWork = () => {
  const featured = projects.find((p) => p.featured) || projects[0];
  const more = projects.filter((p) => p !== featured && p.image).slice(0, 3);

  return (
    <Section id="work" tone="raised">
      <SectionHeader
        index="02"
        eyebrow="Selected work"
        title="Products we have shipped"
        intro="Marketplaces, booking systems, mobile apps and business websites, each built and launched by our own team."
        action={<TextLink to="/work">All {projects.length} projects</TextLink>}
      />

      <Link to={`/projects/${featured.id}`} className="group grid overflow-hidden rounded-2xl border border-white/10 bg-card transition-colors hover:border-white/25 md:grid-cols-[1.15fr_1fr]">
        <div className="aspect-[16/10] overflow-hidden bg-card-2 md:aspect-auto">
          <img src={featured.image} alt={`${featured.title} home page`} width="1200" height="750" loading="lazy" decoding="async" className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.02]" />
        </div>
        <div className="flex flex-col p-5 sm:p-8">
          <Tag className="w-fit border-primary/40 text-primary">Featured · {featured.category}</Tag>
          <h3 className="mt-4 font-heading text-2xl font-bold leading-tight text-white sm:text-3xl">{featured.title}</h3>
          <p className="mt-3 text-sm leading-relaxed text-gray-400 sm:text-base">{featured.short}</p>
          {featured.highlights && (
            <dl className="mt-6 grid grid-cols-2 gap-x-4 gap-y-4 border-t border-white/10 pt-5">
              {featured.highlights.slice(0, 4).map((h) => (
                <div key={h.label}>
                  <dt className="text-xs text-gray-500">{h.label}</dt>
                  <dd className="font-heading text-xl font-semibold text-white">{h.value}</dd>
                </div>
              ))}
            </dl>
          )}
          <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white md:mt-auto md:pt-6">Read the case study <ArrowUpRight size={15} aria-hidden="true" /></span>
        </div>
      </Link>

      <SnapRow className="mt-3 sm:grid-cols-3">
        {more.map((p) => <ProjectCard key={p.id} p={p} className={snapItem} />)}
      </SnapRow>
    </Section>
  );
};

/* ── 03 Why us ───────────────────────────────────────────────────────── */

const REASONS = [
  { icon: Users, title: 'One team, start to finish', text: 'Design, engineering and marketing sit together, so nothing gets lost between agencies.' },
  { icon: CalendarCheck, title: 'Weekly demos on a live link', text: 'You see real progress every week and give feedback while it is still cheap to change.' },
  { icon: Code2, title: 'You own everything', text: 'The code, the domain, the accounts and the data are yours. No lock-in.' },
  { icon: LifeBuoy, title: 'Support after launch', text: 'Every project includes 30 days of support, with monthly care plans after that.' },
];

export const HomeWhy = () => (
  <Section>
    <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
      <div>
        <SectionHeader
          index="03"
          eyebrow="Why 360DevRise"
          title="A focused team that ships"
          intro="Founded by Saud Ali Khan in Bangalore. Three dedicated teams cover engineering, growth marketing and AI automation, and the team that owns your service stays with you after launch."
          className="mb-6 md:mb-8"
        />
        <TextLink to="/about">About the company</TextLink>
      </div>
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2">
        {REASONS.map(({ icon, title, text }) => (
          <li key={title} className="flex gap-4 sm:block">
            <IconTile icon={icon} className="sm:mb-4" />
            <div>
              <h3 className="font-heading text-base font-semibold text-white sm:text-lg">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{text}</p>
            </div>
          </li>
        ))}
      </ul>
    </div>
  </Section>
);

/* ── 04 Process ──────────────────────────────────────────────────────── */

export const HomeProcess = () => (
  <Section tone="raised">
    <SectionHeader index="04" eyebrow="How we work" title="From first call to launch in four steps" />
    <ProcessSteps />
  </Section>
);

/* ── 05 Free tools ───────────────────────────────────────────────────── */

export const HomeTools = () => (
  <Section>
    <SectionHeader
      index="05"
      eyebrow="Free tools"
      title="Plan before you spend"
      intro="Free, no sign-up. Work out what you need, how long it takes and what it could return."
      action={<TextLink to="/tools">All tools</TextLink>}
    />
    <div className="grid grid-cols-2 gap-3 lg:grid-cols-4">
      {tools.map((t) => (
        <Card key={t.path} to={t.path} className="flex flex-col !p-4 sm:!p-5">
          <span className="text-2xl" aria-hidden="true">{t.icon}</span>
          <h3 className="mt-3 font-heading text-base font-semibold leading-snug text-white sm:text-lg">{t.name}</h3>
          <p className="mt-1.5 hidden text-sm leading-relaxed text-gray-400 sm:block">{t.desc}</p>
          <span className="mt-auto pt-3 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">{t.time}</span>
        </Card>
      ))}
    </div>
  </Section>
);

/* ── 06 FAQ + closing call to action ─────────────────────────────────── */

export const HomeFaq = () => (
  <Section tone="raised" width="md">
    <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
      <SectionHeader
        index="06"
        eyebrow="Questions"
        title="Frequently asked"
        intro="Anything else? Ask us on WhatsApp, we reply within the day."
        className="mb-0 md:mb-0"
      />
      <Accordion items={homeFaqs} defaultOpen={-1} />
    </div>
  </Section>
);

export const HomeCta = () => {
  const [quoteOpen, setQuoteOpen] = useState(false);
  return (
    <Section width="md">
      <div className="rounded-3xl border border-white/10 bg-card px-5 py-10 text-center sm:px-10 sm:py-16">
        <h2 className="mx-auto max-w-2xl font-heading text-[1.9rem] font-bold leading-[1.1] text-white sm:text-5xl">Have a project in mind?</h2>
        <p className="mx-auto mt-4 max-w-xl text-gray-400">Tell us what you want to build. You get a reply within 24 hours and a fixed quote after a free call.</p>
        <div className="mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Button size="lg" onClick={() => setQuoteOpen(true)} className="w-full sm:w-auto">Start a project</Button>
          <Button
            size="lg"
            variant="secondary"
            href={whatsappUrl('Hi 360DevRise, I would like to discuss a project.')}
            target="_blank"
            rel="noreferrer"
            data-track="Home CTA"
            className="w-full sm:w-auto"
          >
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp us
          </Button>
        </div>
      </div>
      <QuoteModal isOpen={quoteOpen} onClose={() => setQuoteOpen(false)} />
    </Section>
  );
};
