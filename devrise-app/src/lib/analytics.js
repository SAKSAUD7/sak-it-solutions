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

// Send a GA4 event with snake_case name and parameters.
export const trackEvent = (name, params = {}) => run((g) => g.event(name, params));

// Every WhatsApp, phone and email link on the site, tracked in one place.
// Mark generate_lead, whatsapp_click and phone_click as key events in GA4 Admin.
const trackContactClicks = () => {
  document.addEventListener('click', (e) => {
    const a = e.target.closest?.('a[href]');
    if (!a) return;
    const href = a.getAttribute('href') || '';
    const name = href.startsWith('tel:') ? 'phone_click'
      : href.startsWith('mailto:') ? 'email_click'
        : /(^|\/\/)wa\.me\//.test(href) ? 'whatsapp_click' : null;
    if (!name) return;
    trackEvent(name, {
      link_url: href.split('?')[0],
      placement: (a.dataset.track || a.getAttribute('aria-label') || a.textContent || '').trim().replace(/\s+/g, ' ').slice(0, 60),
      page_path: window.location.pathname,
    });
  }, { capture: true });
};

// Load on the first interaction, or 10 s after the page has loaded.
export const initGA = () => {
  if (typeof window === 'undefined') return;
  trackContactClicks();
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

const snake = (s) => String(s).toLowerCase().replace(/[^a-z0-9]+/g, '_').replace(/^_|_$/g, '').slice(0, 40);

// Older (category, action, label) calls, mapped to GA4 event names:
// lead forms -> generate_lead, tools -> tool_start / tool_complete /
// tool_interaction, anything else -> snake_case(action).
export const logEvent = (category, action, label) => {
  if (category === 'Lead') {
    // WhatsApp links are counted once by trackContactClicks().
    if (/whatsapp/i.test(action)) return;
    trackEvent('generate_lead', { form_name: snake(String(action).replace(/\s*submission$/i, '')) || 'form', form_detail: label });
    return;
  }
  if (String(category).startsWith('Tool: ')) {
    const tool = snake(category.slice(6));
    if (action === 'Start') trackEvent('tool_start', { tool });
    else if (action === 'Complete') trackEvent('tool_complete', { tool });
    else trackEvent('tool_interaction', { tool, step: snake(action), detail: label });
    return;
  }
  trackEvent(snake(action), { event_category: category, event_label: label });
};
