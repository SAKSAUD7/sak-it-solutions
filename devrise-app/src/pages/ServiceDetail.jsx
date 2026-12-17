import { cloneElement, isValidElement, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { m as motion } from 'framer-motion';
import { Check, ArrowRight, ArrowUpRight, MessageCircle } from 'lucide-react';

import { services } from '../data/services';
import { PageMeta } from '../components/PageMeta';
import { serviceMeta } from '../data/seo';
import { RelatedLinks } from '../components/RelatedLinks';
import { solutionsForService, guidesForService, teamFor, teamMates, toolLinks } from '../data/relatedLinks';
import { Breadcrumbs } from '../components/Breadcrumbs';
import { serviceFaqs, serviceIntro } from '../data/serviceSeo';
import { whatsappUrl } from '../lib/leads';
import { PageHero, StatStrip, Section, SectionHeader, Accordion, Button, Card, Tag, CtaBand, IconTile } from '../components/ui/kit';

// Per-service delivery steps and the tools we use.
const processSteps = {
  'web-static': ['Requirements & Discovery', 'Wireframes & Design System', 'Frontend Development', 'Performance Audit & Launch'],
  'web-dynamic': ['Architecture Design', 'API Contract Definition', 'Development & Testing', 'Deployment & Monitoring'],
  'web-enterprise': ['Requirements Mapping', 'Microservices Design', 'Backend Development', 'Scale Testing & Launch'],
  'app-ios': ['Platform Strategy', 'UX Prototyping', 'Native iOS Development', 'App Store Submission'],
  'app-android': ['Platform Strategy', 'UX Prototyping', 'Native Android Development', 'Play Store Submission'],
  'app-crossplatform': ['Cross-Platform Strategy', 'UX Prototyping', 'React Native / Flutter Dev', 'Dual Store Submission'],
  'marketing-seo': ['Technical SEO Audit', 'Keyword Strategy', 'On-Page Optimization', 'Analytics & Reporting'],
  'marketing-social': ['Brand Audit', 'Content Strategy', 'Asset Production', 'Community Management'],
  'marketing-ads': ['Campaign Strategy', 'Pixel & Tracking Setup', 'Ad Copy & Creative', 'A/B Testing & Optimization'],
  'ai-whatsapp': ['Knowledge Base Creation', 'LLM Prompt Engineering', 'WhatsApp API Setup', 'Testing & Deployment'],
  'ai-workflow': ['Systems Audit', 'Webhook & API Mapping', 'Scenario Building', 'Error Handling & Launch'],
  'platform-booking': ['Availability Logic', 'Payment Gateway Sync', 'Frontend Booking Flow', 'Calendar Syncing'],
  'platform-ecommerce': ['Data Migration', 'Store Setup (Shopify or Custom)', 'Storefront Build', 'Load Testing & Launch'],
  'platform-dashboard': ['Workflow Mapping', 'Database Architecture', 'Role-based Access UI', 'Security Audit'],
};

const techByService = {
  'web-static': ['React / Next.js', 'Tailwind CSS', 'Framer Motion', 'Vercel', 'Lighthouse CI'],
  'web-dynamic': ['Next.js', 'Node.js', 'Django', 'PostgreSQL', 'Redis', 'AWS'],
  'web-enterprise': ['Docker', 'Kubernetes', 'Go / Node.js', 'PostgreSQL', 'Terraform', 'AWS ECS'],
  'app-ios': ['Swift', 'SwiftUI', 'CoreData', 'ARKit', 'App Store Connect'],
  'app-android': ['Kotlin', 'Jetpack Compose', 'Room', 'Firebase', 'Google Play Console'],
  'app-crossplatform': ['React Native', 'Flutter', 'Expo', 'Supabase', 'Firebase'],
  'marketing-seo': ['Google Search Console', 'Ahrefs', 'Screaming Frog'],
  'marketing-social': ['Figma', 'Premiere Pro', 'Later', 'Sprout Social'],
  'marketing-ads': ['Google Ads', 'Meta Ads Manager', 'LinkedIn Campaign Manager', 'GTM'],
  'ai-whatsapp': ['OpenAI / Claude', 'WhatsApp Cloud API', 'Python', 'LangChain', 'Pinecone'],
  'ai-workflow': ['Make.com', 'Zapier', 'Custom Webhooks', 'Node.js', 'Postman'],
  'platform-booking': ['React', 'Node.js', 'Stripe', 'Google Calendar API', 'Twilio'],
  'platform-ecommerce': ['Next.js', 'Shopify Storefront API', 'Vercel', 'Tailwind CSS', 'Sanity CMS'],
  'platform-dashboard': ['React', 'Django / Node.js', 'PostgreSQL', 'Chart.js / D3', 'AWS'],
};

const icon = (el, size = 20) => (isValidElement(el) ? cloneElement(el, { size, 'aria-hidden': true }) : null);

export const ServiceDetail = () => {
  const { id } = useParams();
  const service = services.find((s) => s.id === id);
  const steps = processSteps[id] || ['Discovery', 'Design', 'Build', 'Launch'];
  const techs = techByService[id] || [];
  const faqs = service ? serviceFaqs(service) : [];
  const team = teamFor(id);

  // Other services from the same team (falls back to the next services).
  const mates = teamMates(id).map((sid) => services.find((s) => s.id === sid)).filter(Boolean);
  const related = (mates.length ? mates : services.filter((s) => s.id !== id)).slice(0, 3);
  const currentIndex = services.findIndex((s) => s.id === id);
  const nextService = services[(currentIndex + 1) % services.length];

  useEffect(() => { window.scrollTo(0, 0); }, [id]);

  if (!service) {
    return (
      <div className="flex min-h-screen flex-col items-center justify-center px-5 text-center">
        <h1 className="mb-4 font-heading text-4xl font-bold">Service not found</h1>
        <Link to="/services" className="text-primary hover:underline">See all services</Link>
      </div>
    );
  }

  const quote = whatsappUrl(`Hi 360DevRise, I am interested in ${service.title}. Could I get a free quote?`);

  return (
    <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.4 }} className="min-h-screen">
      <PageMeta {...serviceMeta(service)} />

      <PageHero
        align="left"
        top={
          <div className="mb-8 flex items-center justify-between gap-4">
            <Breadcrumbs items={[{ to: '/', label: 'Home' }, { to: '/services', label: 'Services' }, { label: service.title }]} />
            {nextService && (
              <Link to={`/services/${nextService.id}`} className="hidden shrink-0 items-center gap-1.5 text-sm text-gray-400 transition-colors hover:text-white sm:inline-flex">
                Next: {nextService.title} <ArrowRight size={14} aria-hidden="true" />
              </Link>
            )}
          </div>
        }
        kicker={serviceMeta(service).keyword}
        title={service.title}
        intro={service.desc}
      >
        <div className="flex flex-col gap-3 sm:flex-row">
          <Button size="lg" href={quote} target="_blank" rel="noreferrer" data-track={`${service.title} - Hero`}>
            <MessageCircle size={18} aria-hidden="true" /> Get a free quote
          </Button>
          <Button size="lg" variant="secondary" to="/tools/project-estimator">Estimate my project</Button>
        </div>
        {service.metrics && <StatStrip items={service.metrics} className="mt-8 max-w-4xl" />}
      </PageHero>

      {/* Overview + what's included */}
      <Section>
        <div className="grid gap-10 lg:grid-cols-[1.1fr_1fr] lg:gap-16">
          <div>
            <SectionHeader index="01" eyebrow="Overview" title={`${service.title} at 360DevRise`} className="mb-5 md:mb-6" />
            <div className="space-y-4 text-base leading-relaxed text-gray-400 md:text-lg">
              <p>{service.longDesc}</p>
              {serviceIntro(service) && <p>{serviceIntro(service)}</p>}
            </div>
            {service.mediaImage && (
              <img src={service.mediaImage} alt={`${service.title} by 360DevRise`} width="1200" height="750" loading="lazy" decoding="async" className="mt-8 hidden aspect-[16/10] w-full rounded-2xl border border-white/10 object-cover lg:block" />
            )}
          </div>
          <div>
            <Card className="lg:sticky lg:top-28">
              <h2 className="font-heading text-xl font-semibold text-white">What's included</h2>
              <ul className="mt-4 space-y-3">
                {service.features.map((f) => (
                  <li key={f} className="flex items-start gap-3 text-sm leading-relaxed text-gray-300 sm:text-base">
                    <Check size={18} className="mt-0.5 shrink-0 text-secondary" aria-hidden="true" /> {f}
                  </li>
                ))}
              </ul>
              {team && (
                <p className="mt-6 border-t border-white/10 pt-4 text-sm text-gray-400">
                  Delivered by our <Link to="/about" className="font-semibold text-white hover:text-primary">{team.name}</Link>.
                </p>
              )}
            </Card>
          </div>
        </div>
      </Section>

      {/* Delivery steps + tools */}
      <Section tone="raised">
        <SectionHeader index="02" eyebrow="How we deliver it" title="Four steps, a demo after each" />
        <ol className="grid gap-px overflow-hidden rounded-2xl border border-white/10 bg-white/10 sm:grid-cols-2 lg:grid-cols-4">
          {steps.map((step, i) => (
            <li key={step} className="flex items-center gap-4 bg-card p-5 sm:block sm:p-6">
              <span className="font-mono text-sm text-primary">{String(i + 1).padStart(2, '0')}</span>
              <h3 className="font-heading text-base font-semibold text-white sm:mt-5 sm:text-lg">{step}</h3>
            </li>
          ))}
        </ol>
        {techs.length > 0 && (
          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
            <span className="shrink-0 text-sm text-gray-500">Tools we use:</span>
            <div className="flex flex-wrap gap-1.5">{techs.map((t) => <Tag key={t}>{t}</Tag>)}</div>
          </div>
        )}
      </Section>

      {/* Engagement options */}
      {service.tiers?.length > 0 && (
        <Section>
          <SectionHeader index="03" eyebrow="Ways to work with us" title="Pick a starting point" intro="Every project gets a fixed quote after a free call. These are typical starting scopes, not fixed packages." />
          <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
            {service.tiers.map((tier) => (
              <Card key={tier.name} className="flex flex-col">
                <div className="flex items-baseline justify-between gap-3">
                  <h3 className="font-heading text-xl font-semibold text-white">{tier.name}</h3>
                  <span className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">{tier.price}</span>
                </div>
                <ul className="mt-4 space-y-2 text-sm text-gray-400">
                  {tier.features.map((tf) => (
                    <li key={tf} className="flex items-start gap-2.5"><Check size={15} className="mt-0.5 shrink-0 text-gray-500" aria-hidden="true" />{tf}</li>
                  ))}
                </ul>
                <Button
                  variant="secondary"
                  size="sm"
                  href={whatsappUrl(`Hi 360DevRise, I am interested in the ${tier.name} option for ${service.title}.`)}
                  target="_blank"
                  rel="noreferrer"
                  data-track={`${service.title} - Tier: ${tier.name}`}
                  className="mt-6 w-full"
                >
                  Ask about {tier.name}
                </Button>
              </Card>
            ))}
            <Card className="flex flex-col justify-between border-dashed bg-transparent">
              <div>
                <h3 className="font-heading text-xl font-semibold text-white">Something else?</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">Tell us what you need and we will suggest the simplest scope that works.</p>
              </div>
              <Button size="sm" href={quote} target="_blank" rel="noreferrer" data-track={`${service.title} - Custom scope`} className="mt-6 w-full">Get a free quote</Button>
            </Card>
          </div>
        </Section>
      )}

      {/* FAQ */}
      {faqs.length > 0 && (
        <Section tone="raised">
          <div className="grid gap-8 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <SectionHeader index={service.tiers?.length ? '04' : '03'} eyebrow="Questions" title="Common questions" className="mb-0 md:mb-0" />
            <Accordion items={faqs} />
          </div>
        </Section>
      )}

      {/* Related services */}
      <Section>
        <SectionHeader eyebrow="Related" title="Often paired with" action={<Link to="/services" className="inline-flex items-center gap-1.5 text-sm font-semibold text-white hover:text-primary">All services <ArrowUpRight size={15} aria-hidden="true" /></Link>} />
        <div className="grid gap-3 sm:grid-cols-3">
          {related.map((s) => (
            <Card key={s.id} to={`/services/${s.id}`} className="flex items-start gap-4 sm:block">
              <IconTile icon={() => icon(s.icon, 18)} className="sm:mb-4" />
              <div>
                <h3 className="font-heading text-lg font-semibold text-white">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-gray-400">{s.desc}</p>
              </div>
            </Card>
          ))}
        </div>
        <RelatedLinks className="mt-10 !px-0" groups={[
          { heading: 'Solutions', links: solutionsForService(service.id) },
          { heading: 'Guides', links: guidesForService(service.id) },
          { heading: 'Free tools', links: toolLinks },
          { heading: 'Who handles this', links: team ? [{ to: '/about', label: team.name }] : [] },
        ]} />
      </Section>

      <Section width="md">
        <CtaBand title={`Ready to start your ${service.title.toLowerCase()} project?`} text="Free 30-minute call, a written scope and a fixed quote. No obligation.">
          <Button size="lg" href={quote} target="_blank" rel="noreferrer" data-track={`${service.title} - Footer CTA`} className="w-full sm:w-auto">
            <MessageCircle size={18} aria-hidden="true" /> WhatsApp us
          </Button>
          <Button size="lg" variant="secondary" to="/book-a-call" className="w-full sm:w-auto">Book a call</Button>
        </CtaBand>
      </Section>
    </motion.div>
  );
};
