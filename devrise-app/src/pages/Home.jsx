import { useState, useRef, useCallback, useEffect, lazy } from 'react';
import { Link } from 'react-router-dom';
import { m as motion } from 'framer-motion';

import { QuoteModal } from '../components/QuoteModal';
import { Hero3D } from '../components/hero3d/Hero3D';
import { heroMode } from '../components/hero3d/support';
import { HeroActions, HeroBackdrop, HeroBadgeContent, HeroLines, HeroMarquee } from '../components/hero/HeroClassic';
import { HERO_BADGE_CLASS, HERO_CONTENT_CLASS, HERO_CTA_CLASS, HERO_CTA2_CLASS, HERO_H1_CLASS, HERO_SECTION_CLASS, HERO_SUBTITLE, HERO_SUBTITLE_CLASS } from '../components/hero/heroClasses';
import { HeroErrorBoundary } from '../components/hero3d/HeroErrorBoundary';
import { LazySection } from '../components/LazySection';
import { PageMeta } from '../components/PageMeta';
import { PAGES } from '../data/seo';

// Sections below the hero share one chunk that loads when the visitor scrolls near.
const sections = () => import('../components/home/HomeSections');
const named = (name) => lazy(() => sections().then((m) => ({ default: m[name] })));
const HomeServices = named('HomeServices');
const HomeWork = named('HomeWork');
const HomeWhy = named('HomeWhy');
const HomeProcess = named('HomeProcess');
const HomeTools = named('HomeTools');
const HomeFaq = named('HomeFaq');
const HomeCta = named('HomeCta');

// Phones: start the 3D scene once the page has loaded and the browser is idle,
// or straight away when the visitor touches or scrolls.
const useDeferredStart = (enabled, start) => {
  useEffect(() => {
    if (!enabled) return undefined;
    let done = false;
    let timer = 0;
    let idle = 0;
    const go = () => { if (!done) { done = true; cleanup(); start(); } };
    const events = ['touchstart', 'scroll', 'pointerdown', 'keydown'];
    const onLoad = () => {
      timer = setTimeout(() => {
        idle = window.requestIdleCallback ? window.requestIdleCallback(go, { timeout: 2000 }) : setTimeout(go, 0);
      }, 1200);
    };
    function cleanup() {
      events.forEach((e) => window.removeEventListener(e, go));
      window.removeEventListener('load', onLoad);
      clearTimeout(timer);
      if (window.cancelIdleCallback) window.cancelIdleCallback(idle);
    }
    events.forEach((e) => window.addEventListener(e, go, { passive: true, once: true }));
    if (document.readyState === 'complete') onLoad(); else window.addEventListener('load', onLoad, { once: true });
    return cleanup;
  }, [enabled, start]);
};

const Hero = () => {
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);
  const sectionRef = useRef(null);
  // '3d': the WebGL hero with its intro (desktop). 'deferred': the static hero
  // first, then the 3D scene in its settled state (phones). 'fallback': static only.
  // The static hero is identical to the prerendered HTML, so first paint is final.
  const [initialMode] = useState(() => heroMode());
  const [mode, setMode] = useState(initialMode === '3d' ? '3d' : 'fallback');
  const settled = initialMode === 'deferred';
  const [reducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const [revealed, setRevealed] = useState(mode === 'fallback' || reducedMotion);
  const [engineReady, setEngineReady] = useState(false);
  const [failed, setFailed] = useState(false);
  const is3d = mode === '3d';
  // The HTML headline stays visible until the 3D letters (drawn exactly on top) are ready,
  // except during the desktop intro, which animates the letters in itself.
  const hideHtmlHeadline = is3d && (engineReady || (!reducedMotion && !settled));
  const onReady = useCallback(() => setEngineReady(true), []);
  const useFallback = useCallback(() => { setFailed(true); setMode('fallback'); setRevealed(true); setEngineReady(false); }, []);
  const reveal = useCallback(() => setRevealed(true), []);
  const startDeferred = useCallback(() => setMode('3d'), []);
  useDeferredStart(settled && mode === 'fallback' && !failed, startDeferred);

  // Only the desktop 3D intro animates the copy in; otherwise it renders in place.
  const fadeUp = (i) => (is3d && !settled
    ? {
      initial: { opacity: 0, y: 30 },
      animate: revealed ? { opacity: 1, y: 0 } : { opacity: 0, y: 30 },
      transition: { duration: 0.8, delay: [0, 0.15, 0.3][i], ease: 'easeOut' },
    }
    : { initial: false });

  return (
    <section ref={sectionRef} className={`${HERO_SECTION_CLASS} ${is3d ? `bg-night${hideHtmlHeadline ? ' hero3d-active' : ''}` : 'hero-fallback'}`}>
      {/* The static backdrop stays underneath until the 3D canvas has faded in */}
      {!engineReady && <HeroBackdrop />}
      {is3d && (
        <HeroErrorBoundary onError={useFallback}>
          <Hero3D sectionRef={sectionRef} settled={settled} onReveal={reveal} onFallback={useFallback} onReady={onReady} />
        </HeroErrorBoundary>
      )}

      {/* Content: pointer events pass through to the 3D canvas except on real controls */}
      <div className={HERO_CONTENT_CLASS}>
        {/* Static h1: the 3D letters are measured from these line boxes */}
        <h1 className={HERO_H1_CLASS}>
          <motion.span {...fadeUp(0)} className={HERO_BADGE_CLASS}><HeroBadgeContent /></motion.span>
          <HeroLines />
        </h1>

        <motion.p {...fadeUp(1)} className={HERO_SUBTITLE_CLASS}>{HERO_SUBTITLE}</motion.p>

        <motion.div {...fadeUp(2)}>
          <HeroActions
            primary={<button type="button" onClick={() => setIsQuoteOpen(true)} className={HERO_CTA_CLASS}>Start a project</button>}
            secondary={<Link to="/work" className={HERO_CTA2_CLASS}>See our work</Link>}
          />
        </motion.div>
      </div>

      <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
      <HeroMarquee />
    </section>
  );
};

export const Home = () => (
  <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.5 }}>
    <PageMeta {...PAGES.home} />
    <Hero />
    {/* Below the fold: the browser skips layout/paint until these scroll near. */}
    <div className="cv-sections">
      <LazySection minHeight={900}><HomeServices /></LazySection>
      <LazySection minHeight={900}><HomeWork /></LazySection>
      <LazySection minHeight={600}><HomeWhy /></LazySection>
      <LazySection minHeight={500}><HomeProcess /></LazySection>
      <LazySection minHeight={500}><HomeTools /></LazySection>
      <LazySection minHeight={700}><HomeFaq /></LazySection>
      <LazySection minHeight={400}><HomeCta /></LazySection>
    </div>
  </motion.div>
);
