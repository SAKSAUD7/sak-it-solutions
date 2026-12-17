// Cheap capability check that does not create a WebGL context (creating one
// can block the main thread for a second while the GPU process starts).
// The engine creates the real context and falls back if that fails.
export function supportsWebGL() {
  if (typeof window === 'undefined') return false;
  // QA switch: ?hero3d=off shows the classic hero.
  if (new URLSearchParams(window.location.search).get('hero3d') === 'off') return false;
  return 'WebGL2RenderingContext' in window;
}

// How the 3D hero runs on this device:
//  '3d'       desktop-class (mouse, wide screen): the full intro plays at once.
//  'deferred' phones and tablets: the static hero paints first (fast LCP), then
//             the 3D scene takes over in its settled state after the page has
//             loaded, or as soon as the visitor touches or scrolls.
//  'off'      no WebGL2, Save-Data, or a very low-end device: static hero only.
export function heroMode() {
  if (!supportsWebGL()) return 'off';
  const forced = new URLSearchParams(window.location.search).get('hero3d');
  if (forced === 'low' || forced === 'high') return '3d';
  if (forced === 'deferred') return 'deferred';
  if (window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches) return '3d';
  const conn = navigator.connection;
  if (conn?.saveData || /(^|-)2g$/.test(conn?.effectiveType || '')) return 'off';
  if ((navigator.deviceMemory || 4) < 3 || (navigator.hardwareConcurrency || 4) < 4) return 'off';
  return 'deferred';
}

export const shouldUse3D = () => heroMode() === '3d';
