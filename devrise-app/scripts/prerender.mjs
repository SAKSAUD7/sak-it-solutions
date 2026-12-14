// Runs after `vite build`. Writes a static HTML file for every route so search
// engines and AI crawlers that don't run JavaScript still get each page's real
// title, description and content. React replaces the static markup on load.
import fs from 'node:fs';
import crypto from 'node:crypto';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';
import { createElement } from 'react';
import { renderToStaticMarkup } from 'react-dom/server';

const SITE = 'https://www.360devrise.com';
const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const dist = path.join(root, 'dist');

const vite = await createServer({ root, server: { middlewareMode: true }, appType: 'custom', logLevel: 'error' });
const { services } = await vite.ssrLoadModule('/src/data/services.jsx');
const { projects } = await vite.ssrLoadModule('/src/data/projects.js');
const { landings, landingProcess } = await vite.ssrLoadModule('/src/data/landing.js');
const { posts } = await vite.ssrLoadModule('/src/data/blog.js');
const { landingIndex } = await vite.ssrLoadModule('/src/data/landingIndex.js');
const { homeFaqs } = await vite.ssrLoadModule('/src/data/homeFaqs.js');
const { teams } = await vite.ssrLoadModule('/src/data/teams.js');
const { serviceFaqs, serviceIntro } = await vite.ssrLoadModule('/src/data/serviceSeo.js');
const { contactFaqs } = await vite.ssrLoadModule('/src/data/contactFaqs.js');
// Titles/descriptions shared with the React pages (src/data/seo.js).
const { PAGES, serviceMeta, projectMeta, postMeta, ogImageFor } = await vite.ssrLoadModule('/src/data/seo.js');
const { tools } = await vite.ssrLoadModule('/src/pages/toolList.js');
const toolMeta = Object.fromEntries(tools.map((t) => [t.path, { title: t.title, description: t.description }]));
// The router/footer use the small index; make sure it matches the full content.
if (JSON.stringify(landingIndex.map((l) => [l.slug, l.nav])) !== JSON.stringify(landings.map((l) => [l.slug, l.nav]))) {
  throw new Error('src/data/landingIndex.js does not match src/data/landing.js (slug/nav)');
}
// Small relation map (solutions <-> services <-> guides <-> case studies) so
// pages can cross-link without loading the large content files. Regenerated
// here; if the committed copy is stale the build stops so it gets committed.
const relatedData = {
  solutions: landings.map((l) => ({ slug: l.slug, nav: l.nav, services: l.services, projects: l.projects })),
  posts: posts.map((p) => ({ slug: p.slug, title: p.title, solutions: p.related })),
};
const relatedFile = path.join(root, 'src/data/related.json');
const relatedJson = JSON.stringify(relatedData, null, 2) + '\n';
const relatedOld = fs.existsSync(relatedFile) ? fs.readFileSync(relatedFile, 'utf8').replace(/\r\n/g, '\n') : '';
if (relatedOld !== relatedJson) {
  fs.writeFileSync(relatedFile, relatedJson);
  throw new Error('src/data/related.json was out of date and has been regenerated. Run the build again and commit it.');
}
const { BLOG_TITLE, BLOG_DESC } = await vite.ssrLoadModule('/src/pages/Blog.jsx');
// The home hero is rendered from the same component React uses, so the first
// paint is the real hero (no swap when React takes over; LCP = first paint).
const { HeroStatic } = await vite.ssrLoadModule('/src/components/hero/HeroClassic.jsx');
const heroHtml = renderToStaticMarkup(createElement(HeroStatic));
const rel = await vite.ssrLoadModule('/src/data/relatedLinks.js');
await vite.close();

// Inline the stylesheet: it is small once compressed (~15 KB) and removes a
// render-blocking request before the first paint.
const baseTemplate = fs.readFileSync(path.join(dist, 'index.html'), 'utf8').replace(
  /<link rel="stylesheet"[^>]*href="\/assets\/([^"]+\.css)"[^>]*>/,
  (tag, file) => `<style>${fs.readFileSync(path.join(dist, 'assets', file), 'utf8').replace(/<\/style/gi, '<\/style')}</style>`,
);
// Business schema: add the full service catalogue (every solution and service
// page) so search engines and AI assistants see everything 360DevRise offers.
const catalog = {
  '@type': 'OfferCatalog',
  name: '360DevRise services',
  itemListElement: [
    ...landings.map((l) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: l.keyword, url: `${SITE}/${l.slug}` } })),
    ...services.map((sv) => ({ '@type': 'Offer', itemOffered: { '@type': 'Service', name: serviceMeta(sv).keyword, url: `${SITE}/services/${sv.id}` } })),
  ],
};
const template = baseTemplate.replace(/(<script type="application\/ld\+json">)(\{"@context"[^<]*?)(<\/script>)/, (m, open, json, close) => {
  const data = JSON.parse(json);
  const business = data['@graph'].find((n) => n['@id'] === `${SITE}/#business`);
  business.hasOfferCatalog = catalog;
  business.areaServed = [{ '@type': 'City', name: 'Bengaluru' }, { '@type': 'State', name: 'Karnataka' }, { '@type': 'Country', name: 'India' }];
  return open + JSON.stringify(data) + close;
});

const esc = (s = '') => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const list = (items) => `<ul>${items.map((i) => `<li>${i}</li>`).join('')}</ul>`;
const link = (href, text) => `<a href="${href}" style="color:#a5b4fc">${esc(text)}</a>`;
const relHtml = (groups) => groups
  .map(([heading, links]) => [heading, links.filter(Boolean)])
  .filter(([, links]) => links.length)
  .map(([heading, links]) => `<h2>${esc(heading)}</h2>${list(links.map((l) => link(l.to, l.label)))}`)
  .join('');
// Case study as a CreativeWork made by 360DevRise.
const caseStudyLd = (p) => jsonLd({
  '@context': 'https://schema.org',
  '@type': 'CreativeWork',
  name: p.title,
  description: p.short,
  url: `${SITE}/projects/${p.id}`,
  image: SITE + encodeURI(p.image),
  genre: p.category,
  keywords: (p.tags || []).join(', '),
  creator: { '@id': `${SITE}/#business` },
  ...(p.links?.live ? { sameAs: p.links.live } : {}),
});
// Walkthrough video on a case study, so it can appear in Google video results.
const videoLd = (p) => (p.video?.src ? jsonLd({
  '@context': 'https://schema.org',
  '@type': 'VideoObject',
  name: `${p.title}: walkthrough`,
  description: p.short,
  thumbnailUrl: SITE + (p.video.poster || p.image),
  contentUrl: SITE + p.video.src,
  uploadDate: p.video.uploadDate || '2026-12-14',
  ...(p.video.duration ? { duration: p.video.duration } : {}),
  publisher: { '@id': `${SITE}/#business` },
}) : '');
// Extra case-study content (headline numbers, what we built) for crawlers.
const caseStudyExtras = (p) =>
  (p.highlights?.length ? `<h2>At a glance</h2>${list(p.highlights.map((h) => `<strong>${esc(h.value)}</strong> ${esc(h.label)}`))}` : '') +
  (p.builds?.length ? `<h2>What we built</h2>${p.builds.map((b) => `<h3>${esc(b.title)}</h3><p>${esc(b.text)}</p>`).join('')}` : '');
const faqHtml = (faqs) => faqs.map((f) => `<h3>${esc(f.q)}</h3><p>${esc(f.a)}</p>`).join('');
const jsonLd = (data) => `<script type="application/ld+json">${JSON.stringify(data)}</script>`;
const crumbs = (items) => jsonLd({
  '@context': 'https://schema.org',
  '@type': 'BreadcrumbList',
  itemListElement: items.map(([name, route], i) => ({ '@type': 'ListItem', position: i + 1, name, item: SITE + route })),
});
const faqLd = (faqs) => jsonLd({
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
});
const pageLd = (type, route, name) => jsonLd({ '@context': 'https://schema.org', '@type': type, name, url: SITE + route, about: { '@id': `${SITE}/#business` }, isPartOf: { '@id': `${SITE}/#website` } });
const provider = { '@id': `${SITE}/#business`, '@type': 'ProfessionalService', name: '360DevRise', url: `${SITE}/`, telephone: '+917411091256' };
const contact = `<p>Call or WhatsApp ${link('https://wa.me/917411091256', '+91 74110 91256')} for a free quote.</p>`;
const intro = '360DevRise (360 DevRise) is a software development and digital marketing agency in Bangalore, India. We build websites, web applications, mobile apps, AI chatbots and business platforms, and run SEO and paid advertising.';

const svcTitle = (id) => services.find((x) => x.id === id)?.title || id;
const teamsHtml = `<h2>Our teams</h2><p>360DevRise works as three dedicated teams, led by founder Saud Ali Khan.</p>${teams
  .map((t) => `<h3>${esc(t.name)}</h3><p>${esc(t.description)}</p>${list(t.services.map((id) => link(`/services/${id}`, svcTitle(id))))}`)
  .join('')}`;
const categories = [...new Set(services.map((s) => s.category))];
const servicesByCategory = categories
  .map((c) => `<h2>${esc(c)}</h2>${list(services.filter((s) => s.category === c).map((s) => `${link(`/services/${s.id}`, s.title)} — ${esc(s.desc)}`))}`)
  .join('');
const projectList = list(projects.map((p) => `${link(`/projects/${p.id}`, p.title)} (${esc(p.category)}) — ${esc(p.short)}`));

const pages = [
  {
    route: '/',
    priority: '1.0',
    title: PAGES.home.title,
    description: PAGES.home.description,
    top: heroHtml,
    head: faqLd(homeFaqs),
    body: `<h2>360DevRise — Software, Website &amp; App Development Company in Bangalore</h2><p>${intro}</p>${contact}<h2>Our services</h2>${servicesByCategory}<h2>Featured work</h2>${projectList}<h2>Frequently asked questions</h2>${faqHtml(homeFaqs)}`,
  },
  {
    route: '/services',
    priority: '0.9',
    title: PAGES.services.title,
    description: PAGES.services.description,
    body: `<h1>Services</h1><p>${intro}</p>${servicesByCategory}${teamsHtml}${contact}`,
  },
  {
    route: '/work',
    priority: '0.8',
    title: PAGES.work.title,
    description: PAGES.work.description,
    body: `<h1>Our Work</h1><p>Projects designed and built by 360DevRise.</p>${projectList}${contact}`,
  },
  {
    route: '/about',
    priority: '0.7',
    // The large logo is this page's LCP image: start downloading it right away.
    head: '<link rel="preload" as="image" href="/images/logo_gold.webp" fetchpriority="high">' + pageLd('AboutPage', '/about', 'About 360DevRise'),
    title: PAGES.about.title,
    description: PAGES.about.description,
    body: `<h1>About 360DevRise</h1><p>${intro}</p><p>Founded by Saud Ali Khan. Design, engineering, marketing and automation under one roof.</p>${teamsHtml}${contact}`,
  },
  {
    route: '/contact',
    head: pageLd('ContactPage', '/contact', 'Contact 360DevRise') + faqLd(contactFaqs),
    priority: '0.8',
    title: PAGES.contact.title,
    description: PAGES.contact.description,
    body: `<h1>Contact 360DevRise</h1>${contact}<p>Address: MM Road, Pulikeshi Nagar, Frazer Town, Bengaluru, Karnataka 560005, India. Open Monday to Saturday, 10:00-18:00.</p><h2>Talk to the right team</h2>${list(teams.map((t) => `<strong>${esc(t.name)}</strong> — ${esc(t.tagline)}`))}<h2>Frequently asked questions</h2>${faqHtml(contactFaqs)}`,
  },
  {
    route: '/tools',
    priority: '0.8',
    title: 'Free Business Growth Tools | 360DevRise',
    description: 'Free tools to plan your website, app or marketing: service finder, project estimator, ROI calculator and strategy call booking.',
    body: `<h1>Free business growth tools</h1>${list([['/tools/service-finder', 'Service Finder quiz'], ['/tools/project-estimator', 'Website & app project estimator'], ['/tools/roi-calculator', 'Marketing ROI calculator'], ['/book-a-call', 'Book a free strategy call']].map(([h, t]) => link(h, t)))}`,
  },
  {
    route: '/tools/service-finder',
    priority: '0.7',
    ...toolMeta['/tools/service-finder'],
    head: crumbs([['Home', '/'], ['Free Tools', '/tools'], [tools.find((t) => t.path === '/tools/service-finder').name, '/tools/service-finder']]),
    body: '<h1>Service Finder</h1><p>Answer five questions — goal, industry, needs, current situation, budget and timeline — and get recommended services with example projects.</p>' + contact,
  },
  {
    route: '/tools/project-estimator',
    priority: '0.7',
    ...toolMeta['/tools/project-estimator'],
    head: crumbs([['Home', '/'], ['Free Tools', '/tools'], [tools.find((t) => t.path === '/tools/project-estimator').name, '/tools/project-estimator']]),
    body: '<h1>Project Estimator</h1><p>Choose your industry, project type, pages, design, features, integrations, backend and admin needs to get a complexity rating and timeline. Business websites typically take 2-4 weeks; web and mobile apps 6-16 weeks.</p>' + contact,
  },
  {
    route: '/tools/roi-calculator',
    priority: '0.7',
    ...toolMeta['/tools/roi-calculator'],
    head: crumbs([['Home', '/'], ['Free Tools', '/tools'], [tools.find((t) => t.path === '/tools/roi-calculator').name, '/tools/roi-calculator']]),
    body: '<h1>Marketing ROI Calculator</h1><p>Formulas: customers = leads x conversion rate; revenue = customers x average customer value; cost per lead = ad budget / leads; customer acquisition cost = total spend / customers; ROI = (revenue - spend) / spend.</p>' + contact,
  },
  {
    route: '/book-a-call',
    priority: '0.8',
    ...toolMeta['/book-a-call'],
    head: crumbs([['Home', '/'], ['Free Tools', '/tools'], [tools.find((t) => t.path === '/book-a-call').name, '/book-a-call']]),
    body: '<h1>Book a free strategy call</h1><p>30 minutes, Monday to Saturday, 10:00-18:00 IST. We confirm every booking on WhatsApp.</p>' + contact,
  },
  ...landings.map((l) => {
    const faqs = l.faqs.map(([q, a]) => ({ q, a }));
    return {
      route: `/${l.slug}`,
      priority: '0.9',
      title: l.title,
      description: l.description,
      head:
        jsonLd({ '@context': 'https://schema.org', '@type': 'Service', name: l.keyword, description: l.description, url: `${SITE}/${l.slug}`, areaServed: l.slug.endsWith('india') ? 'IN' : { '@type': 'City', name: 'Bangalore' }, provider }) +
        faqLd(faqs) +
        crumbs([['Home', '/'], ['Services', '/services'], [l.nav, `/${l.slug}`]]),
      body:
        `<h1>${esc(l.keyword)}</h1>${l.intro.map((x) => `<p>${esc(x)}</p>`).join('')}${contact}` +
        `<h2>What we deliver</h2>${list(l.offerings.map(([t, d]) => `<strong>${esc(t)}</strong> — ${esc(d)}`))}` +
        `<h2>Why 360DevRise</h2>${list(l.why.map(esc))}` +
        `<h2>How we work</h2><ol>${landingProcess.map(([t, d]) => `<li><strong>${esc(t)}</strong> — ${esc(d)}</li>`).join('')}</ol>` +
        `<h2>Related work</h2>${list(l.projects.map((id) => projects.find((p) => p.id === id)).filter(Boolean).map((p) => `${link(`/projects/${p.id}`, p.title)} — ${esc(p.short)}`))}` +
        `<h2>Frequently asked questions</h2>${faqHtml(faqs)}` +
        `<h2>Related services</h2>${list(l.services.map((id) => services.find((x) => x.id === id)).filter(Boolean).map((x) => link(`/services/${x.id}`, x.title)))}` +
        relHtml([['Guides', rel.guidesForSolution(l.slug)], ['Free tools', rel.toolLinks]]),
    };
  }),
  {
    route: '/blog',
    priority: '0.8',
    title: BLOG_TITLE,
    description: BLOG_DESC,
    head: crumbs([['Home', '/'], ['Blog', '/blog']]),
    body: `<h1>Guides &amp; insights</h1>${list(posts.map((p) => `${link(`/blog/${p.slug}`, p.title)} — ${esc(p.description)}`))}${contact}`,
  },
  ...posts.map((p) => {
    const faqs = p.faqs.map(([q, a]) => ({ q, a }));
    const related = p.related.map((s) => landings.find((l) => l.slug === s)).filter(Boolean);
    return {
      route: `/blog/${p.slug}`,
      lastmod: p.date,
      priority: '0.7',
      ...postMeta(p),
      head:
        jsonLd({
          '@context': 'https://schema.org',
          '@type': 'BlogPosting',
          headline: p.title,
          description: p.description,
          datePublished: p.date,
          dateModified: p.date,
          mainEntityOfPage: `${SITE}/blog/${p.slug}`,
          image: SITE + ogImageFor(`/blog/${p.slug}`),
          inLanguage: 'en-IN',
          keywords: p.keyword,
          author: { '@type': 'Organization', name: '360DevRise', url: `${SITE}/` },
          publisher: { '@id': `${SITE}/#business`, '@type': 'Organization', name: '360DevRise', logo: { '@type': 'ImageObject', url: `${SITE}/icon-512.png` } },
        }) + faqLd(faqs) + crumbs([['Home', '/'], ['Blog', '/blog'], [p.title, `/blog/${p.slug}`]]),
      body:
        `<p>${link('/blog', 'Blog')}</p><h1>${esc(p.title)}</h1><p>By the 360DevRise team · ${p.date} · ${p.read} min read</p><p>${esc(p.description)}</p>` +
        p.sections.map((s) => `<h2>${esc(s.h)}</h2>${(s.p || []).map((x) => `<p>${esc(x)}</p>`).join('')}${s.list ? list(s.list.map(esc)) : ''}`).join('') +
        `<h2>Frequently asked questions</h2>${faqHtml(faqs)}${contact}` +
        `<h2>Related services</h2>${list(related.map((l) => link(`/${l.slug}`, l.keyword)))}` +
        relHtml([['Services for this', rel.servicesForPost(p.slug).map((id) => ({ to: `/services/${id}`, label: services.find((x) => x.id === id)?.title }))]]),
    };
  }),
  ...services.map((s) => ({
    route: `/services/${s.id}`,
    priority: '0.8',
    title: serviceMeta(s).title,
    description: serviceMeta(s).description,
    head: jsonLd({
      '@context': 'https://schema.org',
      '@type': 'Service',
      name: s.title,
      serviceType: s.category,
      description: s.longDesc,
      url: `${SITE}/services/${s.id}`,
      areaServed: 'IN',
      provider,
    }) + crumbs([['Home', '/'], ['Services', '/services'], [s.title, `/services/${s.id}`]]) + (serviceFaqs(s).length
      ? jsonLd({
          '@context': 'https://schema.org',
          '@type': 'FAQPage',
          mainEntity: serviceFaqs(s).map((f) => ({ '@type': 'Question', name: f.q, acceptedAnswer: { '@type': 'Answer', text: f.a } })),
        })
      : ''),
    body: `<p>${link('/services', 'Services')} / ${esc(s.category)}</p><h1><span>${esc(serviceMeta(s).keyword)}</span> ${esc(s.title)}</h1><p>${esc(s.desc)}</p><p>${esc(s.longDesc)}</p><p>${esc(serviceIntro(s))}</p><h2>What is included</h2>${list(s.features.map(esc))}${serviceFaqs(s).length ? `<h2>Questions about ${esc(s.title)}</h2>${faqHtml(serviceFaqs(s))}` : ''}${contact}` + relHtml([['Solutions', rel.solutionsForService(s.id)], ['Guides', rel.guidesForService(s.id)], ['Free tools', rel.toolLinks], ['Who handles this', rel.teamFor(s.id) ? [{ to: '/about', label: rel.teamFor(s.id).name }] : []]]),
  })),
  ...projects.map((p) => ({
    route: `/projects/${p.id}`,
    priority: '0.6',
    title: projectMeta(p).title,
    description: projectMeta(p).description,
    image: p.image,
    head: crumbs([['Home', '/'], ['Work', '/work'], [p.title, `/projects/${p.id}`]]) + caseStudyLd(p) + videoLd(p),
    body: `<p>${link('/work', 'Work')} / ${esc(p.category)}</p><h1>${esc(p.title)}</h1><p>${esc(p.short)}</p>${caseStudyExtras(p)}${esc(p.description).split(/\n\s*\n/).map((x) => `<p>${x}</p>`).join('')}${p.features?.length ? `<h2>Key features</h2>${list(p.features.map(esc))}` : ''}${p.tags?.length ? `<p>Technology: ${p.tags.map(esc).join(', ')}</p>` : ''}${contact}` + relHtml([['Solutions for projects like this', rel.solutionsForProject(p.id)], ['Plan your project', rel.toolLinks]]),
  })),
];

const assetFiles = fs.readdirSync(path.join(dist, 'assets'));
const chunkFile = (name) => assetFiles.find((f) => f.startsWith(`${name}-`) && f.endsWith(".js"));
const landingRoutes = new Set(landings.map((l) => `/${l.slug}`));
function chunkFor(route) {
  if (route === '/') return chunkFile('Home');
  if (route === '/services') return chunkFile('Services');
  if (route.startsWith('/services/')) return chunkFile('ServiceDetail');
  if (route.startsWith('/projects/')) return chunkFile('ProjectDetail');
  if (route === '/about') return chunkFile('About');
  if (route === '/work') return chunkFile('Work');
  if (route === '/contact') return chunkFile('Contact');
  if (route === '/blog' || route.startsWith('/blog/')) return chunkFile('Blog');
  if (landingRoutes.has(route)) return chunkFile('Landing');
  if (route === '/tools' || route.startsWith('/tools/') || route === '/book-a-call') return chunkFile('Tools');
  return null;
}

const nav = `<p>${[['/', 'Home'], ['/services', 'Services'], ['/tools', 'Free Tools'], ['/work', 'Work'], ['/blog', 'Blog'], ['/about', 'About'], ['/contact', 'Contact']].map(([h, t]) => link(h, t)).join(' · ')}</p>`;
const solutions = `<h2>Solutions</h2>${list(landings.map((l) => link(`/${l.slug}`, l.keyword)))}`;
const setAttr = (html, selector, value) => html.replace(new RegExp(`(<(?:meta|link)[^>]*${selector}[^>]*(?:content|href)=")[^"]*(")`), `$1${value}$2`);

for (const page of pages) {
  const url = SITE + (page.route === '/' ? '/' : page.route);
  let html = template.replace(/<noscript>[\s\S]*?<\/noscript>\s*/, '');
  if (page.title) {
    html = html.replace(/<title>[^<]*<\/title>/, `<title>${esc(page.title)}</title>`);
    for (const sel of ['name="title"', 'property="og:title"', 'property="twitter:title"']) html = setAttr(html, sel, esc(page.title));
  }
  if (page.description) {
    for (const sel of ['name="description"', 'property="og:description"', 'property="twitter:description"']) html = setAttr(html, sel, esc(page.description));
  }
  for (const sel of ['rel="canonical"', 'property="og:url"', 'property="twitter:url"']) html = setAttr(html, sel, url);
  // Branded share image per page (public/og/, made by scripts/og-images.py).
  for (const sel of ['property="og:image"', 'property="twitter:image"']) html = setAttr(html, sel, SITE + ogImageFor(page.route));
  if (page.head) html = html.replace('</head>', `${page.head}\n  </head>`);
  html = html.replace(
    '<div id="root"></div>',
    `<div id="root">${page.top || ''}<main style="max-width:820px;margin:0 auto;padding:${page.top ? 60 : 110}px 24px 60px;color:#d1d5db;line-height:1.7">${nav}${page.body}${solutions}</main></div>`,
  );
  // Start downloading this page's code in parallel with the main bundle.
  const chunk = chunkFor(page.route);
  if (chunk) html = html.replace('</head>', `  <link rel="modulepreload" crossorigin href="/assets/${chunk}">
  </head>`);

  const file = page.route === '/' ? path.join(dist, 'index.html') : path.join(dist, page.route, 'index.html');
  fs.mkdirSync(path.dirname(file), { recursive: true });
  fs.writeFileSync(file, html);
}

// 404 page: Vercel serves dist/404.html with a real 404 status for unknown URLs,
// and React renders the NotFound route on top of it.
fs.writeFileSync(
  path.join(dist, '404.html'),
  template
    .replace(/<title>[^<]*<\/title>/, '<title>Page not found | 360DevRise</title>')
    .replace(/<link rel="canonical"[^>]*>\s*/, '')
    .replace(/<meta name="robots"[^>]*>/, '<meta name="robots" content="noindex">')
    .replace(/<script type="application\/ld\+json">[\s\S]*?<\/script>\s*/g, ''),
);

const today = new Date().toISOString().slice(0, 10);
// Real "last modified" dates: each page's content is fingerprinted and the date
// only moves when the content changes. Commit scripts/lastmod.json after a build.
// Line endings are normalised so Windows (CRLF) and Vercel (LF) agree.
const lastmodFile = path.join(root, 'scripts/lastmod.json');
const lastmodOld = fs.existsSync(lastmodFile) ? JSON.parse(fs.readFileSync(lastmodFile, 'utf8')) : {};
const lastmod = {};
for (const p of pages) {
  const text = [p.title, p.description, p.head, p.top, p.body].join('|').replace(/\r\n/g, '\n');
  const hash = crypto.createHash('sha1').update(text).digest('hex').slice(0, 12);
  const prev = lastmodOld[p.route];
  const date = prev && prev.hash === hash ? prev.date : p.lastmod && !prev ? p.lastmod : today;
  lastmod[p.route] = { hash, date };
  p.lastmod = date;
}
fs.writeFileSync(lastmodFile, JSON.stringify(lastmod, null, 2) + '\n');
fs.writeFileSync(
  path.join(dist, 'sitemap.xml'),
  `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${pages
    .map((p) => `  <url><loc>${SITE}${p.route === '/' ? '/' : p.route}</loc><lastmod>${p.lastmod}</lastmod><priority>${p.priority}</priority></url>`)
    .join('\n')}\n</urlset>\n`,
);

// llms.txt: a plain-text summary for AI answer engines (ChatGPT, Perplexity, Claude, Gemini).
const md = (route, text) => `[${text}](${SITE}${route})`;
fs.writeFileSync(
  path.join(dist, 'llms.txt'),
  [
    '# 360DevRise (360 DevRise)',
    '',
    `> ${intro} Founded by Saud Ali Khan. Works with clients across India and abroad.`,
    '',
    '- Brand name: 360DevRise (one word, also written 360 DevRise; pronounced "three-sixty dev rise"). Domain: 360devrise.com',
    `- Website: ${SITE}/`,
    '- Phone / WhatsApp: +91 74110 91256',
    '- Address: MM Road, Pulikeshi Nagar, Frazer Town, Bengaluru, Karnataka 560005, India',
    '- Instagram: https://www.instagram.com/360devrise/',
    '- Hours: Monday to Saturday, 10:00-18:00 IST',
    '- Free strategy call: ' + SITE + '/book-a-call',
    '',
    '## Teams',
    '',
    ...teams.map((t) => `- ${t.name}: ${t.description} Services: ${t.services.map(svcTitle).join(', ')}.`),
    '',
    '## Solutions',
    '',
    ...landings.map((l) => `- ${md('/' + l.slug, l.keyword)}: ${l.description}`),
    '',
    '## Services',
    '',
    ...services.map((s) => `- ${md('/services/' + s.id, s.title)}: ${s.desc}`),
    '',
    '## Portfolio',
    '',
    ...projects.map((p) => `- ${md('/projects/' + p.id, p.title)} (${p.category}): ${p.short}`),
    '',
    '## Guides',
    '',
    ...posts.map((p) => `- ${md('/blog/' + p.slug, p.title)}: ${p.description}`),
    '',
    '## Free tools',
    '',
    `- ${md('/tools/service-finder', 'Service Finder')}: recommends services for a business in 5 questions.`,
    `- ${md('/tools/project-estimator', 'Project Estimator')}: complexity and timeline estimate for a website or app.`,
    `- ${md('/tools/roi-calculator', 'Marketing ROI Calculator')}: cost per lead, CAC and ROI for ads or SEO.`,
    '',
    '## Common questions',
    '',
    ...homeFaqs.map((f) => `- ${f.q} ${f.a}`),
    '',
    `Full text of every page: ${SITE}/llms-full.txt`,
    '',
  ].join('\n'),
);

// llms-full.txt: the full text of every page as Markdown, so AI assistants can
// answer questions about 360DevRise from one file without running JavaScript.
const decode = (s) => s
  .replace(/&nbsp;/g, ' ').replace(/&quot;/g, '"').replace(/&#39;/g, "'")
  .replace(/&lt;/g, '<').replace(/&gt;/g, '>').replace(/&amp;/g, '&');
const toMd = (html) => decode(
  html
    .replace(/<a [^>]*href="([^"]+)"[^>]*>([\s\S]*?)<\/a>/g, (m, href, text) => `[${text}](${href.startsWith('/') ? SITE + href : href})`)
    .replace(/<h1[^>]*>([\s\S]*?)<\/h1>/g, '\n# $1\n\n')
    .replace(/<h2[^>]*>([\s\S]*?)<\/h2>/g, '\n## $1\n\n')
    .replace(/<h3[^>]*>([\s\S]*?)<\/h3>/g, '\n### $1\n\n')
    .replace(/<li[^>]*>([\s\S]*?)<\/li>/g, '- $1\n')
    .replace(/<\/(p|ul|ol)>/g, '\n\n')
    .replace(/<(strong|b)>([\s\S]*?)<\/\1>/g, '**$2**')
    .replace(/<[^>]+>/g, ''),
).replace(/\n{3,}/g, '\n\n').trim();
fs.writeFileSync(
  path.join(dist, 'llms-full.txt'),
  [
    '# 360DevRise (360 DevRise) — full site content',
    '',
    `> ${intro} Summary: ${SITE}/llms.txt`,
    '',
    ...pages.map((p) => {
      const url = SITE + (p.route === '/' ? '/' : p.route);
      // The home page's first heading lives in the hero markup, so add it here.
      const body = p.route === '/' ? `<h1>360DevRise — Software, Website &amp; App Development Company in Bangalore</h1>${p.body.replace(/^<h2>[^<]*<\/h2>/, '')}` : p.body;
      return `---\n\nURL: ${url}\n\n${toMd(body)}\n`;
    }),
  ].join('\n'),
);

console.log(`Prerendered ${pages.length} pages and wrote sitemap.xml, llms.txt and llms-full.txt`);
