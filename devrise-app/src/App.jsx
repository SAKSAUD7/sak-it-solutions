import { useEffect, Suspense } from 'react';
import { BrowserRouter, Routes, Route, useLocation } from 'react-router-dom';
import { AnimatePresence, LazyMotion, domAnimation } from 'framer-motion';

import { Layout } from './components/Layout';
import { tools } from './pages/toolList';
import { landingIndex } from './data/landingIndex';

import { Home, ServiceDetail, ProjectDetail, Contact, About, Work, Services, LandingRoute, BlogIndex, BlogPostRoute, NotFound, ToolsHub, ToolPage } from './routes';
import { initGA, logPageView } from './lib/analytics';

// ScrollToTop component to ensure new routes start at the top
const ScrollToTop = () => {
  const { pathname } = useLocation();
  useEffect(() => {
    window.scrollTo(0, 0);
    logPageView(); // Send page view to Google Analytics on route change
  }, [pathname]);
  return null;
};

function App() {
  // Initialize Google Analytics once on mount
  useEffect(() => {
    initGA();
  }, []);

  return (
    // Lightweight framer-motion: animations, gestures and in-view only (no layout
    // or drag engine), so motion elements are cheap to mount.
    <LazyMotion features={domAnimation}>
    <BrowserRouter>
      <ScrollToTop />
      <div className="min-h-screen bg-background text-gray-200 font-sans selection:bg-primary/30 selection:text-white relative">
        <div className="noise-bg" />
        <Layout>
            <AnimatePresence mode="wait">
              <Suspense fallback={<div className="min-h-screen" />}>
              <Routes>
                <Route path="/" element={<Home />} />
                <Route path="/services" element={<Services />} />
                <Route path="/services/:id" element={<ServiceDetail />} />
                <Route path="/projects/:id" element={<ProjectDetail />} />
                <Route path="/about" element={<About />} />
                <Route path="/work" element={<Work />} />
                <Route path="/contact" element={<Contact />} />
                <Route path="/tools" element={<ToolsHub />} />
                {tools.map((t) => <Route key={t.path} path={t.path} element={<ToolPage tool={t} />} />)}
                {landingIndex.map((l) => <Route key={l.slug} path={`/${l.slug}`} element={<LandingRoute slug={l.slug} />} />)}
                <Route path="/blog" element={<BlogIndex />} />
                <Route path="/blog/:slug" element={<BlogPostRoute />} />
                <Route path="*" element={<NotFound />} />
              </Routes>
              </Suspense>
            </AnimatePresence>
        </Layout>
      </div>
    </BrowserRouter>
    </LazyMotion>
  );
}

export default App;
