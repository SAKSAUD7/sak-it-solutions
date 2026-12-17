// Classic hero building blocks, shared by the React home page and the
// prerendered HTML (scripts/prerender.mjs renders HeroStatic to markup). Both
// use the same classes, so the first paint and the React render are identical:
// no flash when React takes over, and LCP is the first paint.
// Pure markup only: no hooks, no framer-motion (animations are CSS, see index.css).
import { HERO_H1_CLASS, HERO_SUBTITLE, HERO_SUBTITLE_CLASS, HERO_CTA_CLASS, HERO_CTA2_CLASS, HERO_CONTENT_CLASS, HERO_SECTION_CLASS, HERO_BADGE_CLASS } from './heroClasses';


export const HeroBackdrop = () => (
  <>
    <div className="absolute inset-0 z-0 overflow-hidden bg-night" aria-hidden="true">
      <div className="absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:50px_50px]" />
      <div className="hero-blob-1 absolute top-[-10%] left-[-10%] h-[800px] w-[800px] rounded-full bg-[radial-gradient(circle,rgba(66,56,255,0.4),transparent_70%)] blur-[100px]" />
      <div className="hero-blob-2 absolute bottom-[-20%] right-[-10%] h-[900px] w-[900px] rounded-full bg-[radial-gradient(circle,rgba(0,150,255,0.3),transparent_70%)] blur-[120px]" />
      <div className="hero-blob-3 absolute top-[30%] left-[40%] h-[600px] w-[600px] rounded-full bg-[radial-gradient(circle,rgba(108,99,255,0.2),transparent_70%)] blur-[100px]" />
    </div>
    <div className="pointer-events-none absolute top-1/2 left-1/2 z-0 w-full -translate-x-1/2 -translate-y-1/2 overflow-hidden text-center" aria-hidden="true">
      <div className="select-none text-[18vw] font-black leading-none tracking-tighter" style={{ WebkitTextStroke: '1px rgba(255,255,255,0.05)', color: 'transparent' }}>360</div>
    </div>
  </>
);

export const HeroBadgeContent = () => (
  <>
    <span className="h-1.5 w-1.5 shrink-0 rounded-full bg-green-500" /> <span className="max-[380px]:hidden">360DevRise · </span>Web &amp; App Development · Bangalore
  </>
);

export const HeroLines = () => (
  <>
    <span data-hero-line="0" className="block">Build.</span>
    <span data-hero-line="1" className="block text-white">Launch.</span>
    <span data-hero-line="2" className="block text-transparent" style={{ WebkitTextStroke: '2px var(--color-white)' }}>Grow.</span>
  </>
);

const MARQUEE = ['360DevRise', 'Websites', 'Mobile apps', 'SEO & ads', 'AI automation'];
export const HeroMarquee = () => (
  <div className="absolute bottom-0 z-10 w-full overflow-hidden border-t border-white/10 bg-black/40 py-3 backdrop-blur-md" aria-hidden="true">
    <div className="hero-marquee flex w-max gap-8 whitespace-nowrap font-mono text-xs uppercase tracking-[0.2em] text-gray-400 sm:text-sm">
      {[...MARQUEE, ...MARQUEE, ...MARQUEE, ...MARQUEE].map((m, i) => (
        <span key={i} className="flex gap-8"><span>{m}</span><span className="text-primary">/</span></span>
      ))}
    </div>
  </div>
);

// Primary action plus "See our work"; the React hero passes a button that opens the quote form.
export const HeroActions = ({ primary, secondary }) => (
  <div className="flex flex-col items-center justify-center gap-3 sm:flex-row">
    {primary}
    {secondary || <a href="/work" className={HERO_CTA2_CLASS}>See our work</a>}
  </div>
);

// Full classic hero as static markup (used by the prerender for first paint).
export const HeroStatic = () => (
  <section className={`${HERO_SECTION_CLASS} hero-fallback`}>
    <HeroBackdrop />
    <div className={HERO_CONTENT_CLASS}>
      <h1 className={HERO_H1_CLASS}>
        <span className={HERO_BADGE_CLASS}><HeroBadgeContent /></span>
        <HeroLines />
      </h1>
      <p className={HERO_SUBTITLE_CLASS}>{HERO_SUBTITLE}</p>
      <HeroActions primary={<a href="/contact" className={HERO_CTA_CLASS}>Start a project</a>} />
    </div>
    <HeroMarquee />
  </section>
);
