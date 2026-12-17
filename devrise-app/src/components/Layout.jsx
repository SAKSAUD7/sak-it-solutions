import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { landingIndex } from '../data/landingIndex';
import { m as motion, AnimatePresence } from 'framer-motion';
import { Helmet, HelmetProvider } from 'react-helmet-async';
import { ChevronDown, MessageCircle, MapPin, Mail, Globe, GitBranch, Menu, X } from 'lucide-react';
import { ThemeToggle } from './ui/ThemeToggle';
import { QuoteModal } from './QuoteModal';
import { services } from '../data/services';
import { logEvent } from '../lib/analytics';

const Navbar = () => {
  const [scrolled, setScrolled] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [isQuoteOpen, setIsQuoteOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);




  const categories = [...new Set(services.map(s => s.category))];

  return (
    <>
    <div className="flex justify-center w-full fixed top-3 md:top-5 z-50 px-3 md:px-6 pointer-events-none">
      <motion.nav
        className={`site-nav pointer-events-auto flex items-center justify-between pl-4 pr-2 py-2 md:px-5 md:py-2.5 rounded-full transition-all duration-300 relative ${
          scrolled ? "bg-card/90 backdrop-blur-xl border border-white/10 shadow-2xl w-full max-w-6xl" : "bg-transparent w-full max-w-7xl"
        }`}
      >
        <Link to="/" className="flex items-center gap-2">
          <img src="/logo.webp" alt="360DevRise logo" width="480" height="262" className="theme-logo w-auto h-9 md:h-11 object-contain mix-blend-screen" />
        </Link>
        
        {/* Desktop Links */}
        <div className="hidden lg:flex items-center gap-7 px-6 py-2">
          <Link to="/" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Home</Link>
          <Link to="/about" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">About</Link>
          
          {/* Services Dropdown */}
          <div 
            className="relative"
            onMouseEnter={() => setServicesOpen(true)}
            onMouseLeave={() => setServicesOpen(false)}
          >
            <Link to="/services" onClick={() => setServicesOpen(false)} className="flex items-center gap-1 text-sm font-medium text-gray-300 hover:text-white transition-colors py-2">
              Services <ChevronDown size={14} className={`transition-transform ${servicesOpen ? 'rotate-180' : ''}`} />
            </Link>
            
            <AnimatePresence>
              {servicesOpen && (
                <motion.div 
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 10 }}
                  transition={{ duration: 0.2 }}
                  className="absolute top-full left-1/2 -translate-x-1/2 mt-4 w-[800px] bg-card/95 backdrop-blur-xl border border-white/10 rounded-2xl sm:rounded-3xl p-6 grid grid-cols-3 gap-8 shadow-2xl"
                >
                  {categories.map(cat => (
                    <div key={cat}>
                      <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500 mb-3">{cat}</p>
                      <ul className="space-y-2">
                        {services.filter(s => s.category === cat).map(service => (
                          <li key={service.id}>
                            <Link 
                              to={`/services/${service.id}`} 
                              className="block text-sm text-gray-400 hover:text-white transition-colors py-1"
                              onClick={() => setServicesOpen(false)}
                            >
                              {service.title}
                            </Link>
                          </li>
                        ))}
                      </ul>
                    </div>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <Link to="/tools" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Free Tools</Link>
          <Link to="/work" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Work</Link>
          <Link to="/blog" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Blog</Link>
          <Link to="/contact" className="text-sm font-medium text-gray-300 hover:text-white transition-colors">Contact</Link>
        </div>
        <div className="flex items-center gap-3 sm:gap-4">
          <ThemeToggle compact />
          <button type="button" onClick={() => setIsQuoteOpen(true)} className="hidden sm:inline-flex h-10 items-center rounded-full bg-white text-black px-5 text-sm font-semibold hover:bg-gray-200 transition-colors">
            Let's talk
          </button>
          
          {/* Mobile Menu Toggle */}
          <button 
            aria-label="Open menu"
            className="lg:hidden w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/10"
            onClick={() => setMobileMenuOpen(true)}
          >
            <Menu size={20} />
          </button>
        </div>
      </motion.nav>
    </div>

    {/* Mobile Fullscreen Menu */}
    <AnimatePresence>
      {mobileMenuOpen && (
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -20 }}
          className="fixed inset-0 z-[100] bg-night/95 backdrop-blur-2xl flex flex-col p-6"
        >
          <div className="flex items-center justify-between mb-12">
            <Link to="/" onClick={() => setMobileMenuOpen(false)}>
              <img src="/logo.webp" alt="360DevRise logo" width="480" height="262" loading="lazy" decoding="async" className="theme-logo w-auto h-10 object-contain mix-blend-screen" />
            </Link>
            <button 
              aria-label="Close menu"
              className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white border border-white/10"
              onClick={() => setMobileMenuOpen(false)}
            >
              <X size={20} />
            </button>
          </div>
          
          <div className="flex flex-col gap-5 overflow-y-auto pb-20">
            <Link to="/" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold font-heading text-white border-b border-white/10 pb-4">Home</Link>
            <Link to="/about" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold font-heading text-white border-b border-white/10 pb-4">About</Link>
            
            {/* Services Mobile Dropdown */}
            <div className="w-full border-b border-white/10 pb-4">
              <button 
                onClick={() => setMobileServicesOpen(!mobileServicesOpen)} 
                className="w-full flex items-center justify-between text-2xl font-bold font-heading tracking-tight text-white"
              >
                Services
                <ChevronDown className={`transition-transform duration-300 ${mobileServicesOpen ? 'rotate-180' : ''}`} />
              </button>
              <div className={`grid grid-cols-1 gap-2 pl-4 overflow-hidden transition-all duration-300 ${mobileServicesOpen ? 'max-h-[640px] opacity-100 mt-4' : 'max-h-0 opacity-0 mt-0'}`}>
                <Link to="/services" onClick={() => setMobileMenuOpen(false)} className="block text-sm font-semibold text-primary py-1">View all services</Link>
                {services.map(s => (
                  <Link key={s.id} to={`/services/${s.id}`} onClick={() => setMobileMenuOpen(false)} className="block text-sm text-gray-400 hover:text-white py-1.5">
                    {s.title}
                  </Link>
                ))}
              </div>
            </div>

            <Link to="/tools" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold font-heading text-white border-b border-white/10 pb-4">Free Tools</Link>
            <Link to="/work" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold font-heading text-white border-b border-white/10 pb-4">Work</Link>
            <Link to="/blog" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-semibold font-heading text-white border-b border-white/10 pb-4">Blog</Link>
            <Link to="/contact" onClick={() => setMobileMenuOpen(false)} className="text-2xl font-bold font-heading tracking-tight text-white border-b border-white/10 pb-4">Contact</Link>
            
            <button 
              onClick={() => { setMobileMenuOpen(false); setIsQuoteOpen(true); }} 
              className="mt-6 rounded-full bg-white text-black h-12 text-center font-semibold text-base"
            >
              Start a project
            </button>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
    <QuoteModal isOpen={isQuoteOpen} onClose={() => setIsQuoteOpen(false)} />
    </>
  );
};

const MegaFooter = () => {
  return (
    <footer className="bg-night pt-14 pb-24 sm:pb-10 md:pt-20 px-5 sm:px-6 border-t border-white/10 relative">

      <div className="max-w-7xl mx-auto relative z-10">
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-[1.4fr_1fr_1.6fr_1fr_1.3fr] gap-x-6 gap-y-10 lg:gap-10 mb-12 md:mb-16">
          
          {/* Brand Col */}
          <div className="col-span-2 md:col-span-4 lg:col-span-1">
            <Link to="/" className="inline-block mb-6">
              <img src="/logo.webp" alt="360DevRise logo" width="480" height="262" loading="lazy" decoding="async" className="theme-logo w-auto h-12 object-contain mix-blend-screen" />
            </Link>
            <p className="text-gray-400 text-sm leading-relaxed mb-6 max-w-sm">
              360DevRise is a software development and digital marketing company in Bangalore. We build websites, mobile apps, CRMs and AI chatbots, and run SEO and ads that bring in leads.
            </p>
            <div className="flex items-center gap-4">
              <a href="https://github.com/SAKSAUD7" target="_blank" rel="noreferrer" aria-label="360DevRise on GitHub" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"><GitBranch size={18} /></a>
              <a href="https://linkedin.com/in/saud-ali-khan-35b366191" target="_blank" rel="noreferrer" aria-label="Founder Saud Ali Khan on LinkedIn" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"><Globe size={18} /></a>
              <a href="https://www.instagram.com/360devrise/" target="_blank" rel="noreferrer" aria-label="360DevRise on Instagram" className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-gray-400 hover:text-white hover:bg-white/10 transition-all"><MessageCircle size={18} /></a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500 mb-4">Capabilities</h2>
            <ul className="space-y-3">
              <li><Link to="/services/web-dynamic" className="text-sm text-gray-400 hover:text-primary transition-colors">Web Applications</Link></li>
              <li><Link to="/services/web-enterprise" className="text-sm text-gray-400 hover:text-primary transition-colors">Enterprise SaaS</Link></li>
              <li><Link to="/services/app-crossplatform" className="text-sm text-gray-400 hover:text-primary transition-colors">Mobile App Dev</Link></li>
              <li><Link to="/services/marketing-seo" className="text-sm text-gray-400 hover:text-primary transition-colors">Technical SEO</Link></li>
              <li><Link to="/services/marketing-ads" className="text-sm text-gray-400 hover:text-primary transition-colors">Performance Marketing</Link></li>
            </ul>
          </div>

          {/* Popular searches (internal links to keyword pages) */}
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500 mb-4">Solutions</h2>
            <ul className="columns-2 gap-6 space-y-2.5 lg:columns-1 [&>li]:break-inside-avoid">
              {landingIndex.map((l) => <li key={l.slug}><Link to={`/${l.slug}`} className="text-sm text-gray-400 hover:text-primary transition-colors">{l.nav}</Link></li>)}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500 mb-4">Company</h2>
            <ul className="space-y-3">
              <li><Link to="/about" className="text-sm text-gray-400 hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/work" className="text-sm text-gray-400 hover:text-white transition-colors">Our Work</Link></li>
              <li><Link to="/blog" className="text-sm text-gray-400 hover:text-white transition-colors">Blog &amp; Guides</Link></li>
              <li><Link to="/contact" className="text-sm text-gray-400 hover:text-white transition-colors">Contact Us</Link></li>
              <li><Link to="/tools" className="text-sm text-gray-400 hover:text-white transition-colors">Free Tools</Link></li>
            </ul>
          </div>

          {/* Contact Direct */}
          <div className="col-span-2 md:col-span-2 lg:col-span-1">
            <h2 className="font-mono text-[11px] uppercase tracking-[0.14em] text-gray-500 mb-4">Direct Contact</h2>
            <ul className="space-y-4 mb-6">
              <li className="flex items-start gap-3 group">
                <MapPin className="text-primary shrink-0 mt-0.5 group-hover:animate-bounce" size={18} />
                <a href="https://www.google.com/maps/search/?api=1&query=360DevRise+Frazer+Town+Bengaluru" target="_blank" rel="noreferrer" className="text-sm text-gray-400 hover:text-white transition-colors">
                  MM Road, Frazer Town<br/>Bengaluru 560005, India
                </a>
              </li>
              <li className="flex items-center gap-3 group">
                <MessageCircle className="text-green-500 shrink-0 group-hover:scale-110 transition-transform" size={18} />
                <div>
                  <a href="https://wa.me/917411091256" target="_blank" rel="noreferrer" onClick={() => logEvent('Lead', 'WhatsApp Click', 'Footer - Saud')} className="block text-sm text-gray-400 hover:text-white transition-colors">Saud Ali Khan: +91 7411091256</a>
                </div>
              </li>
              <li className="flex items-center gap-3 group">
                <Mail className="text-primary shrink-0 group-hover:rotate-12 transition-transform" size={18} />
                <a href="mailto:saksaud29@gmail.com" className="text-sm text-gray-400 hover:text-white transition-colors">saksaud29@gmail.com</a>
              </li>
            </ul>
          </div>

        </div>

        <div className="pt-6 border-t border-white/10 flex flex-col-reverse sm:flex-row items-center justify-between gap-4">
          <p className="text-gray-500 text-sm">&copy; 2026 360DevRise · Bangalore, India</p>
          <div className="flex items-center gap-5">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </footer>
  );
};

const WhatsAppWidget = () => {
  return (
    <motion.a
      href="https://wa.me/917411091256"
      target="_blank"
      rel="noopener noreferrer"
      onClick={() => logEvent('Lead', 'WhatsApp Click', 'Floating Widget')}
      aria-label="Chat with 360DevRise on WhatsApp"
      initial={false}
      animate={{ scale: 1 }}
      whileHover={{ scale: 1.1 }}
      className="fixed bottom-4 right-4 sm:bottom-6 sm:right-6 z-[90] w-12 h-12 sm:w-14 sm:h-14 bg-[#25D366] rounded-full shadow-lg flex items-center justify-center text-white overflow-hidden group"
    >
      <MessageCircle size={24} className="relative z-10" />
      <div className="absolute inset-0 bg-white/20 scale-0 group-hover:scale-100 rounded-full transition-transform duration-300" />
    </motion.a>
  );
};

export const Layout = ({ children }) => {
  return (
    <HelmetProvider>
      <Helmet>
        <title>360DevRise | Software &amp; App Development Company Bangalore</title>
        <meta name="description" content="360DevRise is a software and app development company in Bangalore: websites, mobile apps, CRMs, AI WhatsApp chatbots, SEO and ads." />
      </Helmet>
      
      <div className="min-h-screen bg-background text-gray-200 selection:bg-primary/30 selection:text-white flex flex-col">
        <WhatsAppWidget />
        <Navbar />
        <main className="w-full flex-grow overflow-x-hidden">
          {children}
        </main>
        <MegaFooter />
      </div>
    </HelmetProvider>
  );
};
