// Options for the enquiry forms (quote popup and Contact page).
// "Other" opens a text box so visitors can describe anything not listed.
export const OTHER = 'Other (please specify)';

export const SERVICE_GROUPS = [
  { label: 'Websites', options: ['Business website', 'Landing page', 'Website redesign', 'E-commerce store / online shop', 'Web application / portal'] },
  { label: 'Mobile apps', options: ['Mobile app (Android + iOS)', 'Android app', 'iOS app', 'On-demand / booking app'] },
  { label: 'Business software', options: ['Custom CRM / ERP', 'Booking system', 'Admin dashboard / SaaS platform', 'Marketplace platform'] },
  { label: 'Design', options: ['UI/UX design'] },
  { label: 'Marketing', options: ['SEO', 'Google Ads', 'Meta Ads (Facebook / Instagram)', 'Social media marketing', 'Google Business Profile / local SEO'] },
  { label: 'AI & automation', options: ['WhatsApp chatbot', 'AI automation / AI agent'] },
  { label: 'Support', options: ['Website maintenance & hosting'] },
];

export const BUDGETS = ['Under ₹50,000', '₹50,000 – ₹2 lakh', '₹2 lakh – ₹5 lakh', '₹5 lakh+', 'Not sure yet'];
export const TIMELINES = ['As soon as possible (within 2 weeks)', 'Within 1 month', '1 – 3 months', 'Flexible / just exploring'];

// The service text that goes into the WhatsApp message.
export const serviceLabel = (service, other) => (service === OTHER ? `Other: ${other.trim()}` : service);
