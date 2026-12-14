// The three head teams at 360DevRise and the services each one owns.
// Used by components/TeamsSection.jsx, the business schema and llms.txt.
// image: optional card image in /public (e.g. '/images/teams/engineering.webp').
// Until one is added the card shows its built-in illustrated header.
export const teams = [
  {
    id: 'engineering',
    name: 'Engineering Team',
    tagline: 'Websites, web apps & mobile apps',
    description: 'Designs and builds fast websites, web applications and iOS and Android apps, from a five-page business site to an enterprise SaaS platform.',
    services: ['web-static', 'web-dynamic', 'web-enterprise', 'app-ios', 'app-android', 'app-crossplatform'],
    accent: 'primary',
    image: null,
  },
  {
    id: 'growth',
    name: 'Growth & Marketing Team',
    tagline: 'SEO, social media & paid ads',
    description: 'Gets your business found and brings in enquiries: technical and local SEO, social media marketing, and Google and Meta Ads with clear monthly reporting.',
    services: ['marketing-seo', 'marketing-social', 'marketing-ads'],
    accent: 'secondary',
    image: null,
  },
  {
    id: 'ai',
    name: 'AI & Automation Team',
    tagline: 'Chatbots, automation & business platforms',
    description: 'Builds AI WhatsApp chatbots, workflow automation, booking systems, e-commerce stores, dashboards and CRMs that take repetitive work off your team.',
    services: ['ai-whatsapp', 'ai-workflow', 'platform-booking', 'platform-ecommerce', 'platform-dashboard'],
    accent: 'accent',
    image: null,
  },
];
