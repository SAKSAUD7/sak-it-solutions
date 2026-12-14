// Configuration for the growth tools (service finder, industry explorer,
// estimator, ROI calculator, booking). Edit values here — no component changes
// needed. Service ids match src/data/services.jsx, project ids match
// src/data/projects.js.

export const WHATSAPP_NUMBER = '917411091256';

/* ── Service finder ─────────────────────────────────────────────────── */

export const finderSteps = [
  {
    key: 'goal',
    title: 'What is your main business goal?',
    options: [
      { id: 'leads', label: 'Generate more leads', icon: '🎯', services: ['marketing-ads', 'ai-whatsapp'] },
      { id: 'sales', label: 'Increase sales', icon: '💰', services: ['platform-ecommerce', 'marketing-ads'] },
      { id: 'brand', label: 'Build brand awareness', icon: '📣', services: ['marketing-social', 'web-static'] },
      { id: 'launch', label: 'Launch a new business', icon: '🚀', services: ['web-static', 'marketing-social'] },
      { id: 'visibility', label: 'Improve online visibility', icon: '🔎', services: ['marketing-seo'] },
      { id: 'automate', label: 'Automate operations', icon: '⚙️', services: ['ai-workflow', 'platform-dashboard'] },
    ],
  },
  {
    key: 'industry',
    title: 'What kind of business do you run?',
    options: [
      { id: 'ecommerce', label: 'E-commerce & marketplaces', icon: '🛍️', projects: ['junkyards-near-me', 'blink-wash'] },
      { id: 'education', label: 'Education', icon: '🎓', projects: [] },
      { id: 'healthcare', label: 'Healthcare', icon: '🩺', projects: ['physio-care'] },
      { id: 'realestate', label: 'Real estate & construction', icon: '🏠', projects: ['stravion-construction'] },
      { id: 'hospitality', label: 'Hospitality & food', icon: '🏨', projects: ['ninja-park', 'crumblee-web'] },
      { id: 'automotive', label: 'Automotive', icon: '🚗', projects: ['junkyards-near-me', 'blink-wash'] },
      { id: 'logistics', label: 'Logistics & transport', icon: '🚚', projects: ['mbs-logistics'] },
      { id: 'services', label: 'Professional services', icon: '💼', projects: ['bsm-platform', 'ma-electricals'] },
      { id: 'startup', label: 'Startup', icon: '💡', projects: ['7chats-platform', 'blink-wash'] },
      { id: 'other', label: 'Other', icon: '✨', projects: ['junkyards-near-me', 'ninja-park'] },
    ],
  },
  {
    key: 'need',
    title: 'What do you need right now?',
    multi: true,
    options: [
      { id: 'website', label: 'Website', icon: '🌐', services: ['web-static'] },
      { id: 'ecom', label: 'Online store', icon: '🛒', services: ['platform-ecommerce'] },
      { id: 'app', label: 'Mobile app', icon: '📱', services: ['app-crossplatform'] },
      { id: 'saas', label: 'SaaS / web app', icon: '🧩', services: ['web-dynamic', 'web-enterprise'] },
      { id: 'seo', label: 'SEO', icon: '🔎', services: ['marketing-seo'] },
      { id: 'ads', label: 'Performance marketing', icon: '📈', services: ['marketing-ads'] },
      { id: 'branding', label: 'Branding & social', icon: '🎨', services: ['marketing-social'] },
      { id: 'custom', label: 'Custom software', icon: '🛠️', services: ['platform-dashboard'] },
      { id: 'automation', label: 'Automation & AI', icon: '🤖', services: ['ai-workflow'] },
      { id: 'chatbot', label: 'WhatsApp chatbot', icon: '💬', services: ['ai-whatsapp'] },
      { id: 'booking', label: 'Booking system', icon: '📅', services: ['platform-booking'] },
      { id: 'local', label: 'Google Maps / local SEO', icon: '📍', services: ['marketing-seo'] },
      { id: 'other', label: 'Other', icon: '✨', services: [], other: true },
    ],
  },
  {
    key: 'situation',
    title: 'Where are you today?',
    options: [
      { id: 'none', label: "I don't have a website", icon: '🌱', services: ['web-static'] },
      { id: 'improve', label: 'My website needs improvement', icon: '🔧', services: ['web-static', 'marketing-seo'] },
      { id: 'transform', label: 'I need a full digital transformation', icon: '🔄', services: ['web-enterprise', 'ai-workflow'] },
      { id: 'customers', label: 'I have a website but need customers', icon: '📊', services: ['marketing-seo', 'marketing-ads'] },
    ],
  },
  {
    key: 'plan',
    title: 'Budget and timeline',
    options: [
      { id: 'asap-small', label: 'Under ₹50k · ASAP', icon: '⚡' },
      { id: 'month-mid', label: '₹50k–2L · within a month', icon: '📅' },
      { id: 'quarter-large', label: '₹2L+ · next 2–3 months', icon: '🏗️' },
      { id: 'unsure', label: 'Not sure yet', icon: '🤔' },
    ],
  },
];

/* ── Industry explorer ──────────────────────────────────────────────── */

export const industries = [
  { id: 'school', label: 'Schools & institutes', icon: '🎓', website: 'School website with admissions portal',
    needs: ['Admissions enquiries online', 'Fee payments', 'Parent communication'],
    features: ['Online admission forms', 'Course & class pages', 'Online fee payment', 'Admin dashboard', 'Parent notifications on WhatsApp'],
    integrations: ['Razorpay', 'WhatsApp API', 'Google Workspace'], services: ['web-dynamic', 'platform-dashboard', 'ai-whatsapp'], projects: ['bsm-platform'], scope: '4–8 weeks' },
  { id: 'clinic', label: 'Clinics & healthcare', icon: '🩺', website: 'Clinic website with appointment booking',
    needs: ['Patients booking 24/7', 'Fewer no-shows', 'Trust and reviews'],
    features: ['Doctor profiles', 'Online appointment booking', 'Reminders on WhatsApp', 'Patient enquiry forms', 'Google reviews section'],
    integrations: ['Google Calendar', 'WhatsApp API', 'Payment gateway'], services: ['platform-booking', 'ai-whatsapp', 'marketing-seo'], projects: ['physio-care', 'ninja-park'], scope: '3–6 weeks' },
  { id: 'hotel', label: 'Hotels & stays', icon: '🏨', website: 'Hotel website with direct booking',
    needs: ['Direct bookings without OTA fees', 'Show rooms beautifully', 'Fast replies to guests'],
    features: ['Room galleries', 'Availability & booking engine', 'Offers & packages', 'Guest WhatsApp chat', 'Multi-language pages'],
    integrations: ['Payment gateway', 'Google Maps', 'WhatsApp API'], services: ['platform-booking', 'web-static', 'marketing-ads'], projects: ['ninja-park', 'stravion-construction'], scope: '4–6 weeks' },
  { id: 'restaurant', label: 'Restaurants & cafes', icon: '🍽️', website: 'Restaurant website with menu & orders',
    needs: ['Orders without aggregator commission', 'Table reservations', 'Local discovery'],
    features: ['Digital menu', 'Online ordering', 'Table reservations', 'Google Maps & reviews', 'Offers banner'],
    integrations: ['Payment gateway', 'WhatsApp ordering', 'Google Business Profile'], services: ['platform-ecommerce', 'platform-booking', 'marketing-seo'], projects: ['crumblee-web'], scope: '2–5 weeks' },
  { id: 'ecommerce', label: 'E-commerce', icon: '🛍️', website: 'Online store built to convert',
    needs: ['More online sales', 'Easy product management', 'Repeat customers'],
    features: ['Product catalogue & search', 'Cart & checkout', 'Order tracking', 'Discount codes', 'Inventory dashboard'],
    integrations: ['Razorpay / Stripe', 'Shiprocket', 'Meta Pixel'], services: ['platform-ecommerce', 'marketing-ads', 'marketing-seo'], projects: ['crumblee-web', 'flexi-pdf'], scope: '4–8 weeks' },
  { id: 'realestate', label: 'Real estate', icon: '🏠', website: 'Property listing website',
    needs: ['Qualified buyer leads', 'Showcase projects', 'Site-visit bookings'],
    features: ['Property listings & filters', 'Photo/video galleries', 'Site-visit booking', 'Lead capture forms', 'Map view'],
    integrations: ['Google Maps', 'WhatsApp API', 'CRM export'], services: ['web-dynamic', 'marketing-ads', 'ai-whatsapp'], projects: ['stravion-construction'], scope: '4–7 weeks' },
  { id: 'boutique', label: 'Boutiques & fashion', icon: '👗', website: 'Boutique store with Instagram-style catalogue',
    needs: ['Sell beyond the shop', 'Showcase collections', 'Instagram to sales'],
    features: ['Collection lookbooks', 'Online store', 'WhatsApp order button', 'Instagram feed', 'Size guide'],
    integrations: ['Payment gateway', 'Instagram', 'Shipping partner'], services: ['platform-ecommerce', 'marketing-social'], projects: ['crumblee-web'], scope: '3–6 weeks' },
  { id: 'pharmacy', label: 'Pharmacies', icon: '💊', website: 'Pharmacy website with prescription orders',
    needs: ['Prescription uploads', 'Home delivery orders', 'Repeat refills'],
    features: ['Prescription upload', 'Medicine search', 'WhatsApp order confirmation', 'Delivery slots', 'Refill reminders'],
    integrations: ['WhatsApp API', 'Payment gateway', 'Delivery partner'], services: ['platform-ecommerce', 'ai-whatsapp'], projects: ['blink-wash'], scope: '4–6 weeks' },
  { id: 'optical', label: 'Optical stores', icon: '👓', website: 'Optical store with eye-test booking',
    needs: ['Eye-test bookings', 'Show frames online', 'Local customers'],
    features: ['Frame catalogue', 'Eye-test appointment booking', 'Store locator', 'Offers & lens guide', 'WhatsApp enquiries'],
    integrations: ['Google Maps', 'WhatsApp API', 'Payment gateway'], services: ['platform-booking', 'marketing-seo'], projects: ['ma-electricals'], scope: '3–5 weeks' },
  { id: 'professional', label: 'Professional services', icon: '💼', website: 'Authority website for consultants & firms',
    needs: ['Credibility', 'Consultation bookings', 'Inbound leads'],
    features: ['Service pages', 'Case studies', 'Consultation booking', 'Lead forms', 'Blog for SEO'],
    integrations: ['Google Calendar', 'Email notifications', 'CRM export'], services: ['web-static', 'marketing-seo', 'platform-dashboard'], projects: ['bsm-platform', 'mbs-logistics'], scope: '2–4 weeks' },
  { id: 'startup', label: 'Startups', icon: '💡', website: 'Launch-ready product website or MVP',
    needs: ['Launch fast', 'Validate the idea', 'Investor-ready look'],
    features: ['Landing page', 'MVP web or mobile app', 'Waitlist & analytics', 'Admin dashboard', 'Scalable backend'],
    integrations: ['Analytics', 'Payment gateway', 'Email'], services: ['web-dynamic', 'app-crossplatform', 'web-enterprise'], projects: ['7chats-platform', 'blink-wash'], scope: '6–12 weeks' },
];

/* ── Project estimator ──────────────────────────────────────────────── */
// Weeks are effort guidance consistent with the site's stated timelines.
// Prices are hidden until you set your own rates: fill priceINR and set showPrices: true.

export const estimator = {
  showPrices: false,
  projectTypes: [
    { id: 'business', label: 'Business website', weeks: [2, 4], points: 1, priceINR: [0, 0] },
    { id: 'ecommerce', label: 'E-commerce website', weeks: [4, 8], points: 3, priceINR: [0, 0] },
    { id: 'booking', label: 'Booking platform', weeks: [4, 8], points: 3, priceINR: [0, 0] },
    { id: 'webapp', label: 'Web application', weeks: [6, 12], points: 4, priceINR: [0, 0] },
    { id: 'saas', label: 'SaaS application', weeks: [8, 16], points: 5, priceINR: [0, 0] },
    { id: 'mobile', label: 'Mobile application', weeks: [6, 16], points: 5, priceINR: [0, 0] },
    { id: 'custom', label: 'Custom software', weeks: [6, 16], points: 4, priceINR: [0, 0] },
  ],
  pages: [
    { id: 'p5', label: 'Up to 5', points: 0 },
    { id: 'p15', label: '6–15', points: 1 },
    { id: 'p30', label: '16–30', points: 2 },
    { id: 'p31', label: '30+', points: 3 },
  ],
  design: [
    { id: 'template', label: 'Clean & simple', points: 0 },
    { id: 'custom', label: 'Fully custom design', points: 1 },
    { id: 'premium', label: 'Premium + animations', points: 2 },
  ],
  features: [
    { id: 'auth', label: 'User login', points: 1 },
    { id: 'payments', label: 'Online payments', points: 1 },
    { id: 'booking', label: 'Booking / calendar', points: 1 },
    { id: 'cms', label: 'Content editing (CMS)', points: 1 },
    { id: 'chat', label: 'WhatsApp / chatbot', points: 1 },
    { id: 'multilang', label: 'Multiple languages', points: 1 },
    { id: 'search', label: 'Search & filters', points: 1 },
    { id: 'notifications', label: 'Email / SMS alerts', points: 1 },
  ],
  integrations: [
    { id: 'gateway', label: 'Payment gateway', points: 1 },
    { id: 'crm', label: 'CRM', points: 1 },
    { id: 'erp', label: 'ERP / accounting', points: 2 },
    { id: 'maps', label: 'Maps', points: 0 },
    { id: 'analytics', label: 'Analytics & pixels', points: 0 },
  ],
  backend: [
    { id: 'none', label: 'No backend needed', points: 0 },
    { id: 'simple', label: 'Simple database', points: 1 },
    { id: 'complex', label: 'Complex logic / APIs', points: 3 },
  ],
  admin: [
    { id: 'none', label: 'No admin panel', points: 0 },
    { id: 'basic', label: 'Basic admin', points: 1 },
    { id: 'advanced', label: 'Advanced dashboard & reports', points: 2 },
  ],
  // Complexity tiers by total points.
  tiers: [
    { max: 3, label: 'Starter', color: '#22d3a5', note: 'A focused build with a small, clear scope.' },
    { max: 7, label: 'Growth', color: '#6c63ff', note: 'A multi-feature build with integrations.' },
    { max: 12, label: 'Advanced', color: '#f472b6', note: 'A complex platform with custom logic.' },
    { max: Infinity, label: 'Enterprise', color: '#f59e0b', note: 'A large system — best scoped in a discovery workshop.' },
  ],
  weeksPerPoint: 0.6,
  // Same ranges as the enquiry forms (src/data/inquiry.js).
  budgets: ['Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 lakh – ₹5 lakh', '₹5 lakh+', 'Not sure yet'],
  // Typical budget per complexity tier, from the published website cost guide.
  // Used only to warn when a chosen budget looks too small for the scope.
  tierMinBudget: { Starter: 0, Growth: 1, Advanced: 2, Enterprise: 2 },
};

/* ── ROI calculator ─────────────────────────────────────────────────── */
// Example starting values only — visitors replace them with their own numbers.

export const roiChannels = [
  { id: 'google', label: 'Google Ads', budget: 30000, other: 10000, leads: 60, conversion: 10, value: 15000, margin: 50 },
  { id: 'meta', label: 'Meta Ads', budget: 25000, other: 10000, leads: 80, conversion: 8, value: 12000, margin: 50 },
  { id: 'seo', label: 'SEO', budget: 0, other: 25000, leads: 40, conversion: 12, value: 12000, margin: 50 },
  { id: 'social', label: 'Social media', budget: 10000, other: 15000, leads: 50, conversion: 10, value: 12000, margin: 50 },
];

/* ── Strategy call booking ──────────────────────────────────────────── */

export const booking = {
  timeZone: 'Asia/Kolkata',
  durationMin: 30,
  daysAhead: 14,
  closedWeekdays: [0], // Sunday
  // 30-minute calls inside opening hours (Mon–Sat 10:00–18:00 IST); the last one ends at 18:00.
  slots: ['10:00', '10:30', '11:00', '11:30', '12:00', '14:00', '14:30', '15:00', '15:30', '16:00', '16:30', '17:00', '17:30'],
};
