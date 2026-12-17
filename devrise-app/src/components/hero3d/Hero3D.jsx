import { useEffect, useRef } from 'react';
import { useNavigate } from 'react-router-dom';
import { logEvent } from '../../lib/analytics';

const SEEN_KEY = 'hero3dIntroSeen';


function pickTier() {
  // QA override: ?hero3d=low or ?hero3d=high
  const forced = new URLSearchParams(window.location.search).get('hero3d');
  if (forced === 'low' || forced === 'high') return forced;
  const fine = window.matchMedia('(pointer: fine)').matches;
  const cores = navigator.hardwareConcurrency || 4;
  return fine && cores >= 6 && window.innerWidth >= 768 ? 'high' : 'low';
}

// Mounts the Three.js hero. The engine is imported lazily, so `three` never blocks first paint.
// settled: start in the finished state (no intro), used when the 3D scene
// replaces an already-visible static hero on phones.
export const Hero3D = ({ sectionRef, onReveal, onFallback, onReady, settled = false }) => {
  const ref = useRef(null);
  const navigate = useNavigate();
  const cb = useRef({ onReveal, onFallback, onReady, navigate });
  useEffect(() => { cb.current = { onReveal, onFallback, onReady, navigate }; });

  useEffect(() => {
    let engine = null;
    let cancelled = false;
    let revealed = false;
    const abort = new AbortController();
    // Input before the engine exists still fast-forwards the intro once it starts.
    let skipRequested = false;
    const requestSkip = () => { skipRequested = true; engine?.skipIntro(); };
    const skipEvents = ['wheel', 'keydown', 'pointerdown', 'touchstart', 'scroll'];
    skipEvents.forEach((ev) => window.addEventListener(ev, requestSkip, { passive: true }));

    const reveal = () => {
      if (revealed) return;
      revealed = true;
      clearTimeout(safety);
      cb.current.onReveal();
    };
    const fail = (err) => {
      if (cancelled) return;
      cancelled = true;
      clearTimeout(safety);
      if (err && !err.quiet) console.warn('[hero3d] falling back:', err);
      engine?.dispose();
      engine = null;
      cb.current.onFallback();
    };
    // Safety net: never leave the hero hidden if the chunk or GPU is slow.
    // 6 s to load and start, then the remaining intro time plus 4 s to reveal.
    let safety = setTimeout(() => { if (!revealed) fail(); }, 6000);

    import('./HeroScene.js')
      .then(async ({ createHeroScene }) => {
        if (cancelled || !ref.current || !sectionRef.current) return;
        let seen = false;
        try {
          seen = sessionStorage.getItem(SEEN_KEY) === '1';
          sessionStorage.setItem(SEEN_KEY, '1');
        } catch { /* storage blocked: play the full intro */ }
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const startAt = settled ? 6 : seen ? 4 : 0;
        const created = await createHeroScene(ref.current, {
          section: sectionRef.current,
          lines: [...sectionRef.current.querySelectorAll('[data-hero-line]')],
          tier: pickTier(),
          reducedMotion,
          startAt,
          onReveal: reveal,
          onReady: () => cb.current.onReady?.(),
          onFallback: () => fail(new Error('WebGL context lost')),
          onNavigate: (href) => {
            logEvent('Hero', 'hero_card_click', href);
            cb.current.navigate(href);
          },
          signal: abort.signal,
        });
        if (cancelled) { created.dispose(); return; }
        engine = created;
        if (skipRequested) created.skipIntro();
        if (!revealed) {
          clearTimeout(safety);
          safety = setTimeout(() => { if (!revealed) fail(); }, ((reducedMotion ? 0 : 4.6 - startAt) + 4) * 1000);
        }
      })
      .catch(fail);

    return () => {
      cancelled = true;
      abort.abort();
      skipEvents.forEach((ev) => window.removeEventListener(ev, requestSkip));
      clearTimeout(safety);
      engine?.dispose();
      engine = null;
    };
  }, [sectionRef, settled]);

  return <div ref={ref} className="absolute inset-0 z-0" aria-hidden="true" />;
};
