// Cheap capability check that does not create a WebGL context (creating one
// can block the main thread for a second while the GPU process starts).
// The engine creates the real context and falls back if that fails.
export function supportsWebGL() {
  if (typeof window === 'undefined') return false;
  // QA switch: ?hero3d=off shows the classic hero.
  if (new URLSearchParams(window.location.search).get('hero3d') === 'off') return false;
  return 'WebGL2RenderingContext' in window;
}
