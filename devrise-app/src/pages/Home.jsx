import { useState, useRef, useCallback, lazy } from 'react';
import { m as motion, AnimatePresence } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Plus, Minus } from 'lucide-react';

import { QuoteModal } from '../components/QuoteModal';
import { ToolLinks } from './Tools';
import { Hero3D } from '../components/hero3d/Hero3D';
import { shouldUse3D } from '../components/hero3d/support';
import { HeroBackdrop, HeroBadgeContent, HeroLines, HeroMarquee } from '../components/hero/HeroClassic';
import { HERO_BADGE_CLASS, HERO_CONTENT_CLASS, HERO_CTA_CLASS, HERO_H1_CLASS, HERO_SECTION_CLASS, HERO_SUBTITLE, HERO_SUBTITLE_CLASS } from '../components/hero/heroClasses';
import { HeroErrorBoundary } from '../components/hero3d/HeroErrorBoundary';
import { LazySection } from '../components/LazySection';

// Sections below the hero load their code and render only when scrolled near.
const named = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })));
const ServicesExplorer = named(() => import('../components/home/ServicesExplorer'), 'ServicesExplorer');
const WhyDevRise = named(() => import('../components/home/WhyDevRise'), 'WhyDevRise');
const IndustryExplorer = named(() => import('../components/tools/IndustryExplorer'), 'IndustryExplorer');
const SolutionBuilder3D = named(() => import('../components/SolutionBuilder3D'), 'SolutionBuilder3D');
const HowItWorks = named(() => import('../components/HowItWorks'), 'HowItWorks');
const ProjectsCarousel = named(() => import('../components/home/ProjectsCarousel'), 'ProjectsCarousel');

const Hero = () => {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const sectionRef = useRef(null);
  // '3d' runs the WebGL hero (desktop-class devices); 'fallback' is the classic hero,
  // which is identical to the prerendered HTML so the first paint is the final hero.
  const [mode, setMode] = useState(() => (shouldUse3D() ? '3d' : 'fallback'));
  // Reduced motion has no intro: show the content at once. The HTML headline stays
  // visible until the 3D frame is ready (the 3D letters sit exactly on top of it).
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [revealed, setRevealed] = useState(mode === 'fallback' || reducedMotion);
  const [engineReady, setEngineReady] = useState(false);
  const is3d = mode === '3d';
  const hideHtmlHeadline = is3d && (!reducedMotion || engineReady);
  const onReady = useCallback(() => setEngineReady(true), []);
  const useFallback = useCallback(() => { setMode('fallback'); setRevealed(true); }, []);
  const reveal = useCallback(() => setRevealed(true), []);
  // Only the 3D intro animates the copy in; the classic hero renders it in place.
  const fadeUp = (i) => (is3d
    ? {
      initial: { opacity: 0, y: 30 },
      animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
      transition: { duration: 0.8, delay: [0, 0.15, 0.3][i], ease: 'easeOut' },
    }
    : { initial: false });

  return (
    <section ref={sectionRef} className={`${HERO_SECTION_CLASS} ${is3d ? `bg-[#04030c]${hideHtmlHeadline ? ' hero3d-active' : ''}` : 'hero-fallback'}`}>
      {is3d ? (
        <HeroErrorBoundary onError={useFallback}>
          <Hero3D sectionRef={sectionRef} onReveal={reveal} onFallback={useFallback} onReady={onReady} />
        </HeroErrorBoundary>
      ) : (
        <HeroBackdrop />
      )}

      {/* Content: pointer events pass through to the 3D canvas except on real controls */}
      <div className={HERO_CONTENT_CLASS}>
        {/* Static h1: the 3D letters are measured from these line boxes */}
        <h1 className={HERO_H1_CLASS}>
          <motion.span {...fadeUp(0)} className={HERO_BADGE_CLASS}><HeroBadgeContent /></motion.span>
          <HeroLines />
        </h1>

        <motion.p {...fadeUp(1)} className={HERO_SUBTITLE_CLASS}>{HERO_SUBTITLE}</motion.p>

        <motion.div {...fadeUp(2)} className="flex flex-wrap items-center justify-center gap-6">
          <button onClick={() => setIsQuoteOpen(true)} className={HERO_CTA_CLASS}>
            <span className="relative z-10">Start a Project</span>
          </button>
        </motion.div>
      </div>

      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
      <HeroMarquee />
    </section>
  );
};

const CapabilitiesSection = () => {
  const [activeTag, setActiveTag] = useState('All');
  
  const tags = [
    { name: 'All', count: 138, desc: "Explore our complete showcase of award-winning digital experiences and engineering feats." },
    { name: 'Static Websites', count: 99, desc: "Lightning-fast, highly secure static architectures perfect for high-converting marketing sites." },
    { name: 'E-commerce', count: 31, desc: "High-performance digital storefronts engineered for maximum conversion and scalability." },
    { name: 'WordPress', count: 24, desc: "Custom themes and headless architectures built for editorial speed and SEO dominance." },
    { name: 'Shopify', count: 15, desc: "Premium Shopify setups tailored for massive traffic, custom functionality, and bespoke branding." },
    { name: 'Next.js / React', count: 42, desc: "Enterprise-grade web applications with server-side rendering for ultimate speed and SEO." },
    { name: 'Custom Design', count: 99, desc: "Bespoke user interfaces that blend striking aesthetics with frictionless user journeys." },
    { name: 'UI/UX', count: 17, desc: "Data-driven user experience strategies designed to engage, retain, and convert your audience." },
    { name: 'SaaS Platforms', count: 14, desc: "Scalable, multi-tenant software architectures built from the ground up for recurring revenue businesses." },
    { name: 'Education', count: 24, desc: "Interactive learning management systems and portals designed for maximum student engagement." },
    { name: 'Health & Medical', count: 9, desc: "HIPAA-compliant, highly secure digital health tools and patient management portals." },
    { name: 'Portfolio & Agency', count: 18, desc: "Show-stopping creative portfolios that command attention and win high-ticket clients." },
    { name: 'Technology', count: 24, desc: "Advanced technical platforms integrating AI, blockchain, and real-time data processing." },
    { name: 'Corporate', count: 19, desc: "Authoritative, trust-building digital footprints for enterprise brands and established industry leaders." },
    { name: 'Real Estate', count: 6, desc: "Immersive property listing platforms with high-definition media, virtual tours, and map integrations." }
  ];

  return (
    <section className="py-16 md:py-24 px-6 bg-[#030305] border-t border-white/5 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.02)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.02)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] bg-primary/5 rounded-full blur-[100px] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-16">
          <h2 className="font-heading text-4xl sm:text-6xl font-black text-white mb-4 leading-tight">
            We Help Brands Craft <br />
            <span className="text-transparent" style={{ WebkitTextStroke: '2px white' }}>Meaningful Relationships</span>
          </h2>
          <p className="text-gray-400 text-lg">Some highlights of our favorite projects we've done for forward thinking clients.</p>
        </div>

        <div className="flex flex-wrap gap-4 items-center">
          {tags.map((tag, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.03 }}
              onClick={() => setActiveTag(tag.name)}
              className={`group relative flex items-center gap-3 px-6 py-3 rounded-full border text-sm font-bold tracking-widest uppercase transition-all duration-300 cursor-pointer overflow-hidden ${
                activeTag === tag.name
                  ? 'border-blue-500/50 bg-blue-500/10 text-white shadow-[0_0_30px_rgba(59,130,246,0.2)]' 
                  : 'border-white/10 bg-white/5 text-gray-400 hover:text-white hover:border-white/30 hover:bg-white/10'
              }`}
            >
              {activeTag === tag.name && (
                <span className="w-2 h-2 rounded-full bg-gradient-to-r from-blue-400 to-indigo-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
              )}
              <span className="relative z-10">{tag.name}</span>
              
              {/* Subtle hover gradient background */}
              {!tag.active && (
                <div className="absolute inset-0 bg-gradient-to-r from-blue-500/0 via-blue-500/10 to-blue-500/0 opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
              )}
            </motion.div>
          ))}
        </div>

        <div className="mt-8">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTag}
              initial={{ opacity: 0, y: 10, filter: 'blur(5px)' }}
              animate={{ opacity: 1, y: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, y: -10, filter: 'blur(5px)' }}
              transition={{ duration: 0.3 }}
              className="px-6 py-5 rounded-2xl bg-[#0a0a0f] border border-white/5 max-w-3xl shadow-[0_10px_40px_rgba(0,0,0,0.5)]"
            >
              <div className="flex gap-4 items-start">
                <div className="w-8 h-8 rounded-full bg-blue-500/10 flex items-center justify-center flex-shrink-0 mt-1">
                  <span className="w-3 h-3 rounded-full bg-blue-500 shadow-[0_0_10px_rgba(59,130,246,0.8)]" />
                </div>
                <p className="text-gray-400 text-lg leading-relaxed">
                  <span className="font-bold text-white uppercase tracking-widest mr-3 text-sm">{activeTag} —</span> 
                  {tags.find(t => t.name === activeTag)?.desc}
                </p>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
};

const ClientsSection = () => {
  const clients = ['Ninja Park', 'The Metakey', 'MBS Logistics', 'PhysioCare', 'Crumblee', 'MA Electricals', 'FlexiPDF', 'BSM Platform'];
  return (
    <section className="py-16 border-y border-blue-500/10 overflow-hidden relative" style={{ background: 'linear-gradient(90deg, #030305 0%, #06091a 50%, #030305 100%)' }}>
      <div className="absolute inset-0 bg-gradient-to-r from-transparent via-blue-500/5 to-transparent" />
      <div className="mb-6 text-center text-xs uppercase tracking-[0.3em] text-blue-400/50 font-bold relative z-10">Trusted By Industry Leaders</div>
      <div className="relative flex overflow-hidden z-10">
        <motion.div
          animate={{ x: ['0%', '-50%'] }}
          transition={{ repeat: Infinity, ease: 'linear', duration: 25 }}
          className="flex gap-16 whitespace-nowrap"
        >
          {[...clients, ...clients].map((c, i) => (
            <span key={i} className="text-xl font-black uppercase tracking-widest text-blue-500/20 hover:text-blue-400/50 transition-colors cursor-default">{c}</span>
          ))}
        </motion.div>
      </div>
    </section>
  );
};

const ProcessSection = () => {
  const steps = [
    { num: '01', title: 'Discovery & Strategy', desc: 'We start with a deep-dive into your business goals, target audience, and competitive landscape to build a razor-sharp project brief.', color: 'from-blue-500 to-indigo-500' },
    { num: '02', title: 'Design & Prototype', desc: 'Our designers create high-fidelity wireframes and interactive prototypes. You see and approve the exact experience before a single line of code is written.', color: 'from-indigo-500 to-primary' },
    { num: '03', title: 'Agile Engineering', desc: 'Development runs in 2-week sprints with continuous delivery. You have full visibility into progress through live preview environments at every stage.', color: 'from-primary to-accent' },
    { num: '04', title: 'Launch & Scale', desc: 'We deploy to production-grade infrastructure, monitor performance, and remain your technical partner for ongoing growth and optimization.', color: 'from-accent to-cyan-500' },
  ];
  return (
    <section className="py-16 md:py-32 px-6 border-t border-white/5 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #04040c 0%, #080d1a 60%, #04040c 100%)' }}>
      <div className="absolute top-0 right-0 w-[600px] h-[600px] bg-primary/8 blur-[120px] rounded-full -translate-y-1/2 pointer-events-none" />
      <div className="absolute bottom-0 left-0 w-[500px] h-[500px] bg-blue-600/8 blur-[120px] rounded-full translate-y-1/2 pointer-events-none" />
      <div className="max-w-7xl mx-auto relative z-10">
        <div className="mb-20 flex flex-col md:flex-row md:items-end justify-between gap-8">
          <div>
            <div className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">How We Work</div>
            <h2 className="font-heading text-5xl sm:text-6xl font-black uppercase">Our <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Process</span></h2>
          </div>
          <p className="text-gray-400 max-w-sm leading-relaxed">A transparent, results-driven workflow from first call to launch.</p>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {steps.map((step, i) => (
            <motion.div key={i} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ delay: i * 0.15 }}
              className="group relative rounded-3xl border border-white/10 bg-gradient-to-br from-[#0a0a14] to-[#0d0d1a] p-8 hover:border-primary/30 transition-all hover:-translate-y-2 overflow-hidden">
              {/* Number glow */}
              <div className={`absolute top-0 right-0 w-32 h-32 bg-gradient-to-bl ${step.color} opacity-5 group-hover:opacity-15 blur-3xl transition-opacity rounded-full`} />
              <div className={`text-6xl font-black text-transparent bg-clip-text bg-gradient-to-br ${step.color} opacity-20 font-heading mb-6 group-hover:opacity-40 transition-all`}>{step.num}</div>
              <h3 className="font-heading font-bold text-xl mb-4 uppercase">{step.title}</h3>
              <p className="text-gray-500 text-sm leading-relaxed">{step.desc}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};

const FAQSection = () => {
  const [open, setOpen] = useState(null);
  const faqs = [
    { q: 'What types of projects do you take on?', a: 'We handle the full spectrum — from landing pages and e-commerce stores to complex enterprise SaaS platforms, mobile apps, and AI-powered automation tools. If it involves software, we can build it.' },
    { q: 'How long does a typical project take?', a: 'A standard marketing website takes 2-4 weeks. A full-scale web application or mobile app typically runs 6-16 weeks, depending on scope. We always establish a clear timeline during our initial discovery call.' },
    { q: 'Do you provide post-launch support?', a: 'Absolutely. All projects include a 30-day post-launch support window. We also offer ongoing monthly retainer agreements for continuous development, monitoring, and optimization.' },
    { q: 'How do you handle project communication?', a: 'We use a shared project workspace (Notion/Linear) and hold weekly video calls for progress updates. You will always have full visibility into what is being built and why.' },
    { q: 'What is your pricing model?', a: 'We offer fixed-price project quotes for well-defined scopes, and time-and-materials billing for ongoing or evolving engagements. Contact us for a free, no-obligation estimate.' },
  ];
  return (
    <section className="py-16 md:py-32 px-6 border-t border-white/5 relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #030308 0%, #06091a 50%, #030308 100%)' }}>
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[700px] h-[400px] bg-primary/8 blur-[120px] rounded-full pointer-events-none" />
      <div className="max-w-4xl mx-auto relative z-10">
        <div className="mb-16 text-center">
          <div className="mb-4 inline-block rounded-full border border-primary/30 bg-primary/10 px-4 py-1 text-xs font-bold uppercase tracking-wider text-primary">Questions</div>
          <h2 className="font-heading text-5xl sm:text-6xl font-black uppercase">Frequently <span className="text-transparent bg-clip-text bg-gradient-to-r from-primary to-blue-400">Asked</span></h2>
        </div>
        <div className="space-y-4">
          {faqs.map((faq, i) => (
            <div key={i} className="rounded-2xl border border-white/10 bg-gradient-to-br from-[#0a0a14] to-[#0d0d1a] overflow-hidden hover:border-primary/20 transition-colors">
              <button className="w-full flex items-center justify-between p-6 text-left" onClick={() => setOpen(open === i ? null : i)}>
                <span className="font-bold text-lg pr-4">{faq.q}</span>
                <span className={`flex-shrink-0 w-8 h-8 rounded-full border flex items-center justify-center transition-all ${open === i ? 'border-primary bg-primary/20 text-primary' : 'border-white/20'}`}>
                  {open === i ? <Minus size={16} /> : <Plus size={16} />}
                </span>
              </button>
              <AnimatePresence>
                {open === i && (
                  <motion.div initial={{ height: 0, opacity: 0 }} animate={{ height: 'auto', opacity: 1 }} exit={{ height: 0, opacity: 0 }} transition={{ duration: 0.3 }}>
                    <p className="px-6 pb-6 text-gray-400 leading-relaxed border-t border-white/5 pt-4">{faq.a}</p>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};

export const Home = () => {
  return (
    <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
      <Helmet>
        <title>360DevRise | Software, Website & App Development Company in Bangalore</title>
        <meta name="description" content="360 DevRise is a software development company in Bangalore building websites, mobile apps, CRMs and AI WhatsApp chatbots, plus SEO and Google & Meta Ads. Free quote: +91 74110 91256." />
        <link rel="canonical" href="https://www.360devrise.com/" />
        <meta property="og:title" content="360DevRise | Software, Website & App Development Company in Bangalore" />
        <meta property="og:description" content="360 DevRise is a software development company in Bangalore building websites, mobile apps, CRMs and AI WhatsApp chatbots, plus SEO and Google & Meta Ads. Free quote: +91 74110 91256." />
        <meta property="og:url" content="https://www.360devrise.com/" />
        <meta property="og:type" content="website" />
        <meta name="twitter:card" content="summary_large_image" />
        <meta name="twitter:title" content="360DevRise | Software, Website & App Development Company in Bangalore" />
        <meta name="twitter:description" content="Elite software company in Bangalore specializing in custom web applications, native mobile apps, and technical SEO." />
      </Helmet>
      <Hero />
      {/* Below the fold: the browser skips layout/paint until these scroll near. */}
      <div className="cv-sections">
      <LazySection><ServicesExplorer /></LazySection>
      <LazySection><WhyDevRise /></LazySection>
      <LazySection><IndustryExplorer /></LazySection>
      <LazySection><SolutionBuilder3D /></LazySection>
      <LazySection><ToolLinks heading={<h2 className="mb-8 text-center font-heading text-3xl font-black uppercase sm:text-5xl">Free <span className="text-gradient">planning tools</span></h2>} /></LazySection>
      <LazySection><CapabilitiesSection /></LazySection>
      <LazySection><ProjectsCarousel /></LazySection>
      <LazySection><ClientsSection /></LazySection>
      <LazySection><HowItWorks /></LazySection>
      <LazySection><ProcessSection /></LazySection>
      <LazySection><FAQSection /></LazySection>
      </div>
    </motion.div>
  );
};
