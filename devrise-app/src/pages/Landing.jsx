import { m as motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronDown, MessageCircle, CalendarCheck } from 'lucide-react';

import { landings, landingProcess } from '../data/landing';
import { services } from '../data/services';
import { projects } from '../data/projects';
import { logEvent } from '../lib/analytics';

const SITE = 'https://www.360devrise.com';
const fade = { initial: { opacity: 0, y: 24 }, whileInView: { opacity: 1, y: 0 }, viewport: { once: true, margin: '-60px' } };

export const Landing = ({ page }) => {
  const url = `${SITE}/${page.slug}`;
  const wa = `https://wa.me/917411091256?text=${encodeURIComponent(`Hi 360 DevRise, I found you searching for "${page.keyword}". I'd like a free quote.`)}`;
  const related = page.services.map((id) => services.find((s) => s.id === id)).filter(Boolean);
  const work = page.projects.map((id) => projects.find((p) => p.id === id)).filter(Boolean);

  return (
    <motion.div initial={false} animate={{ opacity: 1 }} exit={{ opacity: 0 }} className="relative overflow-hidden pt-24">
      <Helmet>
        <title>{page.title}</title>
        <meta name="description" content={page.description} />
        <link rel="canonical" href={url} />
        <meta property="og:title" content={page.title} />
        <meta property="og:description" content={page.description} />
        <meta property="og:url" content={url} />
      </Helmet>
      <div className="pointer-events-none absolute inset-0 bg-[linear-gradient(rgba(255,255,255,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(255,255,255,0.03)_1px,transparent_1px)] bg-[size:40px_40px]" />
      <div className="pointer-events-none absolute left-1/2 top-0 h-[600px] w-[900px] -translate-x-1/2 rounded-full bg-primary/15 blur-[140px]" />

      {/* Hero */}
      <section className="relative px-6 pb-16 pt-12 md:pt-20">
        <div className="mx-auto max-w-5xl text-center">
          <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-gray-500">
            <Link to="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <Link to="/services" className="hover:text-white">Services</Link> <span className="mx-2">/</span> <span className="text-gray-300">{page.nav}</span>
          </nav>
          <h1 className="font-heading text-4xl font-black uppercase leading-[1.05] tracking-tight sm:text-6xl md:text-7xl">
            {page.keyword.split(' ').slice(0, -2).join(' ')} <span className="text-gradient">{page.keyword.split(' ').slice(-2).join(' ')}</span>
          </h1>
          {page.intro.map((p) => <p key={p.slice(0, 20)} className="mx-auto mt-6 max-w-3xl text-base leading-relaxed text-gray-400 sm:text-lg">{p}</p>)}
          <div className="mt-10 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={wa} target="_blank" rel="noreferrer" onClick={() => logEvent('Lead', 'WhatsApp Click', `Landing - ${page.slug}`)}
              className="flex items-center justify-center gap-2 rounded-full bg-white px-8 py-4 text-sm font-bold uppercase tracking-widest text-black transition-transform hover:scale-105">
              <MessageCircle size={18} /> Get a free quote
            </a>
            <Link to="/book-a-call" className="flex items-center justify-center gap-2 rounded-full border border-white/20 px-8 py-4 text-sm font-bold uppercase tracking-widest text-white transition-colors hover:border-primary hover:bg-primary/10">
              <CalendarCheck size={18} /> Book a strategy call
            </Link>
          </div>
          <ul className="mt-10 flex flex-wrap justify-center gap-x-6 gap-y-3">
            {page.why.map((w) => <li key={w} className="flex items-center gap-2 text-sm text-gray-300"><Check size={16} className="text-secondary" />{w}</li>)}
          </ul>
        </div>
      </section>

      {/* What we offer — cards tilt in 3D on hover */}
      <section className="relative px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <motion.h2 {...fade} className="mb-10 text-center font-heading text-3xl font-black uppercase sm:text-5xl">What we <span className="text-gradient">deliver</span></motion.h2>
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3" style={{ perspective: 1200 }}>
            {page.offerings.map(([t, d], i) => (
              <motion.div key={t} {...fade} transition={{ delay: i * 0.06 }} whileHover={{ rotateX: 6, rotateY: -6, z: 30 }}
                className="rounded-[1.75rem] border border-white/10 bg-gradient-to-br from-white/[0.06] to-transparent p-7 transition-colors hover:border-primary/50" style={{ transformStyle: 'preserve-3d' }}>
                <div className="mb-4 flex h-10 w-10 items-center justify-center rounded-xl bg-primary/20 font-heading text-sm font-black text-primary">{String(i + 1).padStart(2, '0')}</div>
                <h3 className="font-heading text-lg font-bold uppercase text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{d}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="relative px-6 py-16">
        <div className="mx-auto max-w-6xl">
          <motion.h2 {...fade} className="mb-10 text-center font-heading text-3xl font-black uppercase sm:text-5xl">How we <span className="text-gradient">work</span></motion.h2>
          <ol className="grid gap-5 md:grid-cols-4">
            {landingProcess.map(([t, d], i) => (
              <motion.li key={t} {...fade} transition={{ delay: i * 0.08 }} className="relative rounded-[1.5rem] border border-white/10 bg-[#0a0a12] p-6">
                <span className="font-heading text-5xl font-black text-white/10">{i + 1}</span>
                <h3 className="mt-2 font-heading font-bold uppercase text-white">{t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-gray-400">{d}</p>
              </motion.li>
            ))}
          </ol>
        </div>
      </section>

      {/* Related work */}
      {work.length > 0 && (
        <section className="relative px-6 py-16">
          <div className="mx-auto max-w-6xl">
            <motion.h2 {...fade} className="mb-10 text-center font-heading text-3xl font-black uppercase sm:text-5xl">Related <span className="text-gradient">work</span></motion.h2>
            <div className="grid gap-5 md:grid-cols-3">
              {work.map((p) => (
                <Link key={p.id} to={`/projects/${p.id}`} className="group overflow-hidden rounded-[1.75rem] border border-white/10 bg-[#0a0a12] transition-all hover:-translate-y-1 hover:border-primary/50">
                  <div className="aspect-video overflow-hidden bg-black"><img src={p.image} alt={`${p.title} — built by 360 DevRise`} loading="lazy" className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105" /></div>
                  <div className="p-6">
                    <div className="text-[10px] font-bold uppercase tracking-widest text-primary">{p.category}</div>
                    <h3 className="mt-1 flex items-center justify-between font-heading text-lg font-bold uppercase text-white">{p.title}<ArrowUpRight size={18} className="text-gray-500 group-hover:text-white" /></h3>
                    <p className="mt-2 text-sm text-gray-400">{p.short}</p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* FAQ */}
      <section className="relative px-6 py-16">
        <div className="mx-auto max-w-3xl">
          <motion.h2 {...fade} className="mb-8 text-center font-heading text-3xl font-black uppercase sm:text-5xl">Common <span className="text-gradient">questions</span></motion.h2>
          <div className="space-y-3">
            {page.faqs.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-white/10 bg-[#0a0a12] p-5 open:border-primary/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white">{q}<ChevronDown size={18} className="shrink-0 text-gray-500 transition-transform group-open:rotate-180" /></summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      {/* Internal links */}
      <section className="relative px-6 pb-24 pt-8">
        <div className="mx-auto grid max-w-6xl gap-8 md:grid-cols-2">
          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">Related services</h2>
            <div className="flex flex-wrap gap-2">
              {related.map((s) => <Link key={s.id} to={`/services/${s.id}`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300 hover:border-primary hover:text-white">{s.title}</Link>)}
              <Link to="/tools/project-estimator" className="rounded-full border border-secondary/40 px-4 py-2 text-sm text-secondary hover:bg-secondary/10">Free project estimator</Link>
            </div>
          </div>
          <div>
            <h2 className="mb-4 text-xs font-bold uppercase tracking-widest text-gray-500">Also explore</h2>
            <div className="flex flex-wrap gap-2">
              {landings.filter((l) => l.slug !== page.slug).map((l) => <Link key={l.slug} to={`/${l.slug}`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300 hover:border-primary hover:text-white">{l.nav}</Link>)}
            </div>
          </div>
        </div>
      </section>
    </motion.div>
  );
};

// Looks the page up by slug, so the full landing content loads with this chunk.
export const LandingRoute = ({ slug }) => <Landing page={landings.find((l) => l.slug === slug)} />;
