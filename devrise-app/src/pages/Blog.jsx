import { m as motion } from 'framer-motion';
import { Helmet } from 'react-helmet-async';
import { Link, useParams } from 'react-router-dom';
import { ArrowUpRight, Check, ChevronDown, MessageCircle } from 'lucide-react';

import { posts } from '../data/blog';
import { landings } from '../data/landing';
import { logEvent } from '../lib/analytics';
import { PageMeta } from '../components/PageMeta';
import { postMeta } from '../data/seo';
import { servicesForPost } from '../data/relatedLinks';
import { services } from '../data/services';

const fmt = (d) => new Date(d).toLocaleDateString('en-IN', { day: 'numeric', month: 'long', year: 'numeric' });

const Meta = ({ title, description, path }) => <PageMeta title={title} description={description} path={path} />;

export const BLOG_TITLE = 'Blog | Website, App, SEO & WhatsApp Guides | 360DevRise';
export const BLOG_DESC = 'Practical guides from 360DevRise in Bangalore: website and app development costs, choosing a software company, WhatsApp chatbots and local SEO.';

export const BlogIndex = () => (
  <motion.div initial={false} animate={{ opacity: 1 }} className="relative px-5 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36">
    <Meta title={BLOG_TITLE} description={BLOG_DESC} path="/blog" />
    <div className="mx-auto max-w-5xl">
      <h1 className="text-center font-heading text-4xl font-bold sm:text-6xl">Guides &amp; insights</h1>
      <p className="mx-auto mt-5 max-w-2xl text-center text-gray-400">Straight answers to the questions we hear every week about websites, apps, automation and getting found on Google.</p>
      <div className="mt-10 grid gap-3 md:mt-14 md:grid-cols-2">
        {posts.map((p) => (
          <Link key={p.slug} to={`/blog/${p.slug}`} className="group rounded-2xl border border-white/10 bg-card p-5 transition-colors hover:border-white/25 sm:p-6">
            <div className="font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">{p.read} min read · {fmt(p.date)}</div>
            <h2 className="mt-3 flex items-start justify-between gap-3 font-heading text-xl font-bold text-white">{p.title}<ArrowUpRight size={18} className="mt-1 shrink-0 text-gray-500 group-hover:text-white" /></h2>
            <p className="mt-3 text-sm leading-relaxed text-gray-400">{p.description}</p>
          </Link>
        ))}
      </div>
    </div>
  </motion.div>
);

export const BlogPost = ({ post }) => {
  const wa = `https://wa.me/917411091256?text=${encodeURIComponent(`Hi 360DevRise, I read "${post.title}" and would like a free quote.`)}`;
  const related = post.related.map((s) => landings.find((l) => l.slug === s)).filter(Boolean);
  return (
    <motion.article initial={false} animate={{ opacity: 1 }} className="relative px-5 pb-16 pt-28 sm:px-6 md:pb-24 md:pt-36">
      <Meta {...postMeta(post)} />
      <div className="mx-auto max-w-3xl">
        <nav aria-label="Breadcrumb" className="mb-6 text-xs uppercase tracking-widest text-gray-500">
          <Link to="/" className="hover:text-white">Home</Link> <span className="mx-2">/</span> <Link to="/blog" className="hover:text-white">Blog</Link>
        </nav>
        <h1 className="font-heading text-3xl font-bold leading-tight text-white sm:text-5xl">{post.title}</h1>
        <p className="mt-4 text-xs uppercase tracking-widest text-gray-500">By the 360DevRise team · {fmt(post.date)} · {post.read} min read</p>
        <p className="mt-8 text-lg leading-relaxed text-gray-300">{post.description}</p>

        {post.sections.map((s) => (
          <section key={s.h} className="mt-12">
            <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">{s.h}</h2>
            {s.p?.map((x) => <p key={x.slice(0, 24)} className="mt-4 leading-relaxed text-gray-400">{x}</p>)}
            {s.list && (
              <ul className="mt-5 space-y-3">
                {s.list.map((x) => <li key={x} className="flex gap-3 text-gray-300"><Check size={18} className="mt-0.5 shrink-0 text-secondary" /><span>{x}</span></li>)}
              </ul>
            )}
          </section>
        ))}

        <section className="mt-14">
          <h2 className="font-heading text-2xl font-bold text-white sm:text-3xl">Frequently asked questions</h2>
          <div className="mt-5 space-y-3">
            {post.faqs.map(([q, a]) => (
              <details key={q} className="group rounded-2xl border border-white/10 bg-card p-5 open:border-primary/40">
                <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-semibold text-white">{q}<ChevronDown size={18} className="shrink-0 text-gray-500 transition-transform group-open:rotate-180" /></summary>
                <p className="mt-3 text-sm leading-relaxed text-gray-400">{a}</p>
              </details>
            ))}
          </div>
        </section>

        <div className="mt-14 rounded-2xl sm:rounded-[1.75rem] border border-primary/30 bg-primary/10 p-5 sm:p-8 text-center">
          <h2 className="font-heading text-2xl font-bold text-white">Planning a project?</h2>
          <p className="mt-2 text-gray-300">Get a free, written quote from our Bangalore team.</p>
          <div className="mt-6 flex flex-col justify-center gap-3 sm:flex-row">
            <a href={wa} target="_blank" rel="noreferrer" onClick={() => logEvent('Lead', 'WhatsApp Click', `Blog - ${post.slug}`)} className="flex items-center justify-center gap-2 rounded-full bg-white px-7 py-3 text-sm font-bold uppercase tracking-widest text-black">
              <MessageCircle size={18} /> WhatsApp us
            </a>
            <Link to="/tools/project-estimator" className="rounded-full border border-white/20 px-7 py-3 text-sm font-bold uppercase tracking-widest text-white hover:border-primary">Free estimator</Link>
          </div>
        </div>

        <div className="mt-12">
          <h2 className="mb-4 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">Related services</h2>
          <div className="flex flex-wrap gap-2">
            {related.map((l) => <Link key={l.slug} to={`/${l.slug}`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300 hover:border-primary hover:text-white">{l.keyword}</Link>)}
          </div>
          <h2 className="mb-4 mt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">Services for this</h2>
          <div className="flex flex-wrap gap-2">
            {servicesForPost(post.slug).map((id) => services.find((s) => s.id === id)).filter(Boolean).map((s) => <Link key={s.id} to={`/services/${s.id}`} className="rounded-full border border-white/10 px-4 py-2 text-sm text-gray-300 hover:border-primary hover:text-white">{s.title}</Link>)}
          </div>
          <h2 className="mb-4 mt-8 font-mono text-[11px] uppercase tracking-[0.12em] text-gray-500">More guides</h2>
          <ul className="space-y-2">
            {posts.filter((p) => p.slug !== post.slug).map((p) => <li key={p.slug}><Link to={`/blog/${p.slug}`} className="text-gray-300 hover:text-primary">{p.title}</Link></li>)}
          </ul>
        </div>
      </div>
    </motion.article>
  );
};

export const NotFound = () => (
  <div className="flex min-h-[70vh] flex-col items-center justify-center px-6 pt-32 text-center">
    <Helmet>
      <title>Page not found | 360DevRise</title>
      <meta name="robots" content="noindex" />
    </Helmet>
    <h1 className="font-heading text-4xl font-bold text-white">404</h1>
    <p className="mt-4 text-gray-400">This page doesn&apos;t exist. Try one of these instead:</p>
    <div className="mt-8 flex flex-wrap justify-center gap-3">
      {[['/', 'Home'], ['/services', 'Services'], ['/work', 'Our work'], ['/blog', 'Blog'], ['/contact', 'Contact']].map(([to, t]) => (
        <Link key={to} to={to} className="rounded-full border border-white/15 px-5 py-2 text-sm text-gray-300 hover:border-primary hover:text-white">{t}</Link>
      ))}
    </div>
  </div>
);

// /blog/:slug: posts load with this chunk, not the main bundle.
export const BlogPostRoute = () => {
  const { slug } = useParams();
  const post = posts.find((p) => p.slug === slug);
  return post ? <BlogPost post={post} /> : <NotFound />;
};
