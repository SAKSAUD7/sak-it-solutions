import { createElement, lazy } from 'react';

// Every page is its own chunk, so each visit downloads only the code it needs.
// A page caches itself once loaded: main.jsx preloads the current page before
// the first render, so React replaces the prerendered HTML with the real page
// directly instead of flashing an empty Suspense fallback.
function page(load, name) {
  let Loaded = null;
  const get = () => load().then((m) => { Loaded = m[name]; return { default: Loaded }; });
  const Lazy = lazy(get);
  const Page = (props) => createElement(Loaded || Lazy, props);
  Page.preload = get;
  return Page;
}

export const Home = page(() => import('./pages/Home'), 'Home');
export const ServiceDetail = page(() => import('./pages/ServiceDetail'), 'ServiceDetail');
export const ProjectDetail = page(() => import('./pages/ProjectDetail'), 'ProjectDetail');
export const Contact = page(() => import('./pages/Contact'), 'Contact');
export const About = page(() => import('./pages/About'), 'About');
export const Work = page(() => import('./pages/Work'), 'Work');
export const Services = page(() => import('./pages/Services'), 'Services');
export const LandingRoute = page(() => import('./pages/Landing'), 'LandingRoute');
export const BlogIndex = page(() => import('./pages/Blog'), 'BlogIndex');
export const BlogPostRoute = page(() => import('./pages/Blog'), 'BlogPostRoute');
export const NotFound = page(() => import('./pages/Blog'), 'NotFound');
export const ToolsHub = page(() => import('./pages/Tools'), 'ToolsHub');
export const ToolPage = page(() => import('./pages/Tools'), 'ToolPage');
