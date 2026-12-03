// Cheap capability check that does not create a WebGL context (creating one
// can block the main thread for a second while the GPU process starts).
// The engine creates the real context and falls back if that fails.
export function supportsWebGL() {
  if (typeof window === 'undefined') return false;
  // QA switch: ?hero3d=off shows the classic hero.
  if (new URLSearchParams(window.location.search).get('hero3d') === 'off') return false;
  return 'WebGL2RenderingContext' in window;
}

// The 3D hero runs on desktop-class devices (mouse, hover, wide screen). Phones
// and tablets get the classic hero: on mobile CPUs the WebGL intro delays the
// content by seconds and blocks the main thread.
export function shouldUse3D() {
  if (!supportsWebGL()) return false;
  const forced = new URLSearchParams(window.location.search).get('hero3d');
  if (forced === 'low' || forced === 'high') return true;
  return window.matchMedia('(hover: hover) and (pointer: fine) and (min-width: 1024px)').matches;
}
