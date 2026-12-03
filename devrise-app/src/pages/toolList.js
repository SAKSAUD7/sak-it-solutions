import { lazy } from 'react';

// Each tool's code loads only when its page is opened.
const tool = (load, name) => lazy(() => load().then((m) => ({ default: m[name] })));

// Single source for tool routes, used by the hub, home section and pages.
export const tools = [
  { path: '/tools/service-finder', icon: '🧭', name: 'Service Finder', desc: 'Answer 5 questions, get the services and examples that fit your business.', title: 'Service Finder Quiz | Which Digital Service Do You Need? | 360DevRise', Component: tool(() => import('../components/tools/ServiceFinder'), 'ServiceFinder') },
  { path: '/tools/project-estimator', icon: '🧮', name: 'Project Estimator', desc: 'Get a complexity rating and timeline for your website or app in 2 minutes.', title: 'Website & App Project Estimator | Timeline & Scope | 360DevRise', Component: tool(() => import('../components/tools/ProjectEstimator'), 'ProjectEstimator') },
  { path: '/tools/roi-calculator', icon: '📈', name: 'ROI Calculator', desc: 'See what your ads or SEO could return — cost per lead, CAC and ROI.', title: 'Marketing ROI Calculator | Cost per Lead, CAC & ROI | 360DevRise', Component: tool(() => import('../components/tools/RoiCalculator'), 'RoiCalculator') },
  { path: '/book-a-call', icon: '📅', name: 'Book a Strategy Call', desc: 'Pick a free 30-minute slot to plan your project with our team.', title: 'Book a Free Strategy Call | 360DevRise Bangalore', Component: tool(() => import('../components/tools/BookCall'), 'BookCall') },
];
