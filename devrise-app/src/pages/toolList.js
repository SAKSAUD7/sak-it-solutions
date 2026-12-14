import { lazy } from 'react';

// Each tool's code loads only when its page is opened.
const tool = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })));

// Single source for tool routes, used by the hub, home section and pages.
export const tools = [
  { path: '/tools/service-finder', icon: '🧭', name: 'Service Finder', desc: 'Answer 5 questions, get the services and examples that fit your business.', title: 'Service Finder Quiz: Which Service Do You Need? | 360DevRise', description: 'Answer 5 questions about your goals, business and budget and get recommended web, app, SEO or automation services with real examples.', Component: tool(() => import('../components/tools/ServiceFinder'), 'ServiceFinder') },
  { path: '/tools/project-estimator', icon: '🧮', name: 'Project Estimator', desc: 'Get a complexity rating and timeline for your website or app in 2 minutes.', title: 'Website & App Project Estimator | 360DevRise', description: 'Estimate the complexity and timeline of your website, e-commerce store, booking platform, SaaS or mobile app. Preliminary, free and instant.', Component: tool(() => import('../components/tools/ProjectEstimator'), 'ProjectEstimator') },
  { path: '/tools/roi-calculator', icon: '📈', name: 'ROI Calculator', desc: 'See what your ads or SEO could return — cost per lead, CAC and ROI.', title: 'Marketing ROI Calculator: CPL, CAC & ROI | 360DevRise', description: 'Calculate cost per lead, customer acquisition cost and ROI for Google Ads, Meta Ads, SEO or social media marketing.', Component: tool(() => import('../components/tools/RoiCalculator'), 'RoiCalculator') },
  { path: '/book-a-call', icon: '📅', name: 'Book a Strategy Call', desc: 'Pick a free 30-minute slot to plan your project with our team.', title: 'Book a Free Strategy Call | 360DevRise Bangalore', description: 'Book a free 30-minute strategy call with 360DevRise to plan your website, app or marketing. Monday to Saturday, IST.', Component: tool(() => import('../components/tools/BookCall'), 'BookCall') },
];
