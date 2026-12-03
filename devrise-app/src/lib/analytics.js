// Google Analytics 4, loaded after the page is interactive so it never
// competes with the first render (it was one of the biggest scripts at load).
// Page views and events sent before GA is ready are queued and flushed.
const MEASUREMENT_ID = 'G-3PV15W3W2E';

let ga = null;
let loading = null;
const queue = [];

function load() {
  if (loading) return loading;
  loading = import('react-ga4')
    .then(({ default: ReactGA }) => {
      // Page views are sent manually on every route change (including the first),
      // so turn off GA's automatic one to avoid counting the first page twice.
      ReactGA.initialize(MEASUREMENT_ID, { gtagOptions: { send_page_view: false } });
      ga = ReactGA;
      queue.splice(0).forEach((fn) => fn(ga));
    })
    .catch(() => { /* analytics blocked: ignore */ });
  return loading;
}

const run = (fn) => (ga ? fn(ga) : queue.push(fn));

// Load on the first interaction, or 10 s after the page has loaded.
export const initGA = () => {
  if (typeof window === 'undefined') return;
  const events = ['pointerdown', 'keydown', 'scroll', 'touchstart'];
  const start = () => {
    events.forEach((e) => window.removeEventListener(e, start));
    load();
  };
  events.forEach((e) => window.addEventListener(e, start, { once: true, passive: true }));
  const later = () => setTimeout(start, 10000);
  if (document.readyState === 'complete') later();
  else window.addEventListener('load', later, { once: true });
};

// Log a page view with the current path
export const logPageView = () => {
  const page = window.location.pathname + window.location.search;
  run((g) => g.send({ hitType: 'pageview', page }));
};

// Log a custom event
export const logEvent = (category, action, label) => {
  run((g) => g.event({ category, action, label }));
};
