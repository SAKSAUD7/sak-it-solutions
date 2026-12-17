import { m as motion } from 'framer-motion';
import { Code2, Eye, Handshake, ShieldCheck } from 'lucide-react';

import { TeamsSection } from '../components/TeamsSection';
import { ProcessSteps } from '../components/ProcessSteps';
import { PageMeta } from '../components/PageMeta';
import { PAGES } from '../data/seo';
import { services } from '../data/services';
import { teams } from '../data/teams';
import { PageHero, StatStrip, Section, SectionHeader, IconTile, CtaBand, Button } from '../components/ui/kit';

const FACTS = [
  { label: 'Founder', value: 'Saud Ali Khan' },
  { label: 'Teams', value: teams.length },
  { label: 'Services', value: services.length },
  { label: 'Studio', value: 'Frazer Town, Bangalore' },
];

const VALUES = [
  { icon: Code2, title: 'Build it properly', text: 'Clean code, fast pages and sensible architecture, so the product is easy to grow and cheap to maintain.' },
  { icon: Eye, title: 'Show the work', text: 'Weekly demos on a live link and plain-language updates. You always know what is done and what is next.' },
  { icon: ShieldCheck, title: 'You own it', text: 'Your code, domain, accounts and data stay in your name. No lock-in, no hidden fees.' },
  { icon: Handshake, title: 'Stay after launch', text: 'Support, improvements and marketing after go-live, by the same people who built it.' },
];

export const About = () => (
  <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }} className="bg-background">
    <PageMeta {...PAGES.about} />

    <PageHero
      kicker="About 360DevRise · Software company in Bangalore"
      title="One team for design, code and growth"
      intro="360DevRise is a software development and digital marketing company in Frazer Town, Bangalore. We design and build websites, mobile apps and business software, then help them grow with SEO, ads and automation, so nothing gets lost between agencies."
    >
      <StatStrip items={FACTS} className="mx-auto max-w-4xl" />
    </PageHero>

    {/* Founder */}
    <Section>
      <div className="grid gap-8 lg:grid-cols-[1fr_1fr] lg:gap-16">
        <SectionHeader
          index="01"
          eyebrow="Founder"
          title="Meet Saud Ali Khan"
          className="mb-0 md:mb-0"
        />
        <div className="space-y-4 text-base leading-relaxed text-gray-400 md:text-lg">
          <p>
            360DevRise is led by its founder, <strong className="font-semibold text-white">Saud Ali Khan</strong>, who works across software architecture, product design and performance marketing.
          </p>
          <p>
            He started the company to give businesses one partner that cares about both sides of a product: how it looks and feels, and how well it is built. Good design on a weak backend breaks under load; a strong backend with poor UX never gets used. We do both.
          </p>
          <figure className="mt-6 rounded-2xl border border-white/10 bg-card p-5 sm:p-6">
            <blockquote className="font-heading text-lg font-medium leading-snug text-white sm:text-xl">
              “The goal is not just to write code. It is to build products that actually move the needle for the business.”
            </blockquote>
            <figcaption className="mt-3 text-sm text-gray-500">Saud Ali Khan, Founder</figcaption>
          </figure>
        </div>
      </div>
    </Section>

    <TeamsSection index="02" tone="raised" />

    {/* Values */}
    <Section>
      <SectionHeader index="03" eyebrow="How we work" title="What you can expect from us" />
      <ul className="grid gap-x-8 gap-y-6 sm:grid-cols-2 lg:grid-cols-4">
        {VALUES.map(({ icon, title, text }) => (
          <li key={title} className="flex gap-4 sm:block">
            <IconTile icon={icon} className="sm:mb-4" />
            <div>
              <h3 className="font-heading text-lg font-semibold text-white">{title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{text}</p>
            </div>
          </li>
        ))}
      </ul>
      <div className="mt-10 md:mt-14">
        <ProcessSteps />
      </div>
    </Section>

    <Section width="md">
      <CtaBand title="Let's talk about your project" text="Free first call, a written scope and a fixed quote. No obligation.">
        <Button size="lg" to="/contact" className="w-full sm:w-auto">Contact us</Button>
        <Button size="lg" variant="secondary" to="/work" className="w-full sm:w-auto">See our work</Button>
      </CtaBand>
    </Section>
  </motion.div>
);
