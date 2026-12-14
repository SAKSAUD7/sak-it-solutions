# 360DevRise — Technical SEO / AEO / GEO Audit

Audit date: 14 Dec 2026 · Site: https://www.360devrise.com · Method: crawl of all 49 sitemap URLs on the live site (plain HTTP, i.e. what Google's first pass, Bing and AI crawlers see before JavaScript), plus a code review of `devrise-app/`.

Severity: **High** = blocks ranking or indexing · **Medium** = limits ranking/CTR · **Low** = polish.
Status: **Done** = already in place · **Phase N** = planned in `roadmap-90-days.md` · **NEEDS INPUT** = needs facts or access from you.

---

## 1. Measured baseline (14 Dec 2026)

| Metric | Value | Source |
|---|---|---|
| PageSpeed mobile (home) | Performance 100 · Accessibility 96 · Best Practices 100 · SEO 100 · Agentic Browsing 3/3 | Your PSI report, 14 Dec 2026 |
| PageSpeed desktop (home) | Performance 100 · Accessibility **91** · Best Practices 100 · SEO 100 · Agentic Browsing **2/3** | Your PSI report, 14 Dec 2026 |
| Field data (CrUX) | "No Data" — not enough real Chrome users yet | PSI |
| URLs in sitemap | 49, all return 200 | Crawl |
| Pages with exactly one H1 | 49 / 49 | Crawl |
| Self-referencing canonical | 49 / 49 | Crawl |
| Valid JSON-LD | 49 / 49 parse; no duplicate FAQPage | Crawl |
| Brand visibility | "360devrise" and "360 DevRise Bangalore" returned **no result for the site** in a web search on 3 Dec 2026 | Web search |
| Indexed pages / rankings / backlinks | **Unknown** — needs Google Search Console + Bing Webmaster Tools | NEEDS INPUT |
| AI-assistant mentions | **Unknown** — first test run in `ai-visibility-log.csv` | Phase 0 |

---

## 2. Verification of "already done" and "known gaps"

| Claim in brief | Reality (verified) |
|---|---|
| Title/meta/OG/Twitter/canonical/robots meta | Done on all 49 pages. Titles too long on 15 pages (see §3). |
| robots.txt allows AI crawlers | Done (GPTBot, OAI-SearchBot, ChatGPT-User, ClaudeBot, Claude-SearchBot, PerplexityBot, Google-Extended, Applebot-Extended, Meta, Amazon, DuckAssist, CCBot …). |
| /llms.txt and /llms-full.txt | Done, regenerated on every build from site data. |
| Sitemap (49 URLs) | Done. lastmod is the **build date** for 44 URLs; only blog posts use real dates. |
| JSON-LD | ProfessionalService (`#business`), WebSite (`#website`), FAQPage, Person (founders), PostalAddress, OpeningHours on every page; **BreadcrumbList on all landing, service, blog and project pages; Service schema on all 8 landing + 14 service pages; BlogPosting on all 5 posts.** Gap #3 is therefore only true for the home page, which correctly does not need them. |
| Gap 1: "No GA4" | **Partly wrong.** GA4 (`G-3PV15W3W2E`) is installed but loads on first interaction / 10 s after load, on purpose, so it does not hurt PageSpeed. It is not visible in raw HTML. Clarity, Vercel Analytics, Search Console and Bing verification are genuinely missing. |
| Gap 2: no @id graph, thin sameAs | **Partly true.** Stable @ids exist (`#business`, `#website`) and Service/BlogPosting/AboutPage reference them. Missing: `hasOfferCatalog`, `geo`, `foundingDate`, `areaServed` beyond Bangalore/India, and sameAs only has Instagram + GitHub. |
| Gap 4: only 5 posts | True. |
| Gap 5: identical lastmod | True for 44/49 URLs. |
| Gap 6: og:image is a screenshot | True for 38/49 pages (projects use their own screenshot). |
| Gap 7: meta keywords | Present. Google ignores it; harmless but noise. Remove. |

---

## 3. Findings

### Indexing, crawling and URLs

| # | Finding | Severity | Fix | Status |
|---|---|---|---|---|
| T1 | Site not yet indexed/visible for its own brand name. | High | Verify Search Console (DNS TXT) + Bing Webmaster Tools, submit sitemap, request indexing for key pages. IndexNow already pinged 51 URLs on 3 Dec (HTTP 202). | NEEDS INPUT (DNS access) |
| T2 | `/about/`, `/blog/`, `/services/web-static/` return **200** (duplicate of the non-slash URL). Canonical tags limit the damage, but crawl budget is wasted. | Medium | `"trailingSlash": false` in `vercel.json` → 308 to the non-slash URL. | Phase 1 |
| T3 | `/index.html` returns 200 (duplicate home page). | Low | `"cleanUrls": true` in `vercel.json` → 308 to `/`. | Phase 1 |
| T4 | `sak-it-solutions.vercel.app` redirects with a **307 (temporary)** in two hops (dashboard domain setting overrides `vercel.json`). | Medium | Vercel → Settings → Domains → set it to redirect to `www.360devrise.com` with 308. | NEEDS INPUT (dashboard) |
| T5 | Sitemap lastmod = build date on 44 URLs, so Google learns to ignore it. | Medium | Derive lastmod from the git history of each page's data/source files. Add image entries (`image:image`) for project/case-study pages. | Phase 1 |
| T6 | Preview deployments indexable. | — | Done: `X-Robots-Tag: noindex` on every host except www (verified 3 Dec). | Done |
| T7 | Custom 404 with real 404 status. | — | Done (`/no-such-page` → 404). | Done |
| T8 | Uppercase URLs (`/About`) → 404. | Low | Acceptable (no inbound links use them). | No action |

### Titles, descriptions, headings

| # | Finding | Severity | Fix | Status |
|---|---|---|---|---|
| O1 | 15 titles exceed 60 chars (home 73; landings 66–86; tools 68–71; blog 68–90). Google truncates, cutting the brand/CTA. | Medium | Rewrite to ≤60 chars, primary keyword first, brand last (see `keyword-map.csv`). | Phase 1 |
| O2 | 8 descriptions exceed 155 chars (home 186; blog 160–180; services 159–160). | Low | Rewrite to 140–155 chars with a CTA. | Phase 1 |
| O3 | Home H1 reads "Web App Development · Bangalore / We Build Digital Futures" — it contains **neither the brand nor the primary keyword**. | High (for brand search) | Keep the visual headline, but make the H1 text "360DevRise — Software, Website & App Development Company in Bangalore" (visually styled as the eyebrow label) and the big words a styled `p`/`span`. No visual change. | Phase 1 |
| O4 | **Keyword cannibalisation** — service pages and landing pages target the same phrase: `/services/marketing-seo` vs `/seo-services-bangalore`; `/services/platform-ecommerce` vs `/ecommerce-website-development-bangalore`; `/services/ai-whatsapp` vs `/whatsapp-chatbot-development-india`; `/services/platform-booking` + `/services/platform-dashboard` vs `/crm-booking-software-development-india`; `/services/marketing-ads` vs `/digital-marketing-agency-bangalore`; home vs `/software-development-company-bangalore`. | High | One primary keyword per URL. Landing pages keep the head term; each service page is retargeted to a distinct sub-intent (e.g. marketing-seo → "SEO packages & local SEO", platform-ecommerce → "Shopify developer Bangalore", ai-whatsapp → "WhatsApp Business API integration"). Full mapping in `keyword-map.csv`. Each pair cross-links with descriptive anchors. | Phase 1–2 |

### Content depth (static HTML word count, excluding nav)

| # | Finding | Severity | Fix | Status |
|---|---|---|---|---|
| C1 | About 114 words, Contact 85, Tools 75–106, Book-a-call 84. About is the main **entity page** for AI assistants and is the thinnest. | High | About: founding story, founders (photos, bios, LinkedIn), team, address + embedded map, contact methods, profiles, what we do / don't do. Contact: map, hours, NAP, response time, FAQ. | Phase 3 · NEEDS INPUT (story, photos, founding year, Saqeeb's LinkedIn) |
| C2 | Service pages 183–236 words; landing pages 445–531; case studies 186–220. Brief targets 1,200–2,500 for service/location pages. | High | Expand landing pages first (highest intent), then service pages; answer-first intros, process, stack, deliverables, price ranges, 6–10 FAQs, case studies. | Phase 3 · NEEDS INPUT (price ranges) |
| C3 | Case studies have no measurable outcomes, client quotes or problem→solution→result structure. | Medium | Restructure; add real results/quotes only with client permission. | Phase 3 · NEEDS INPUT |
| C4 | 5 blog posts → no topical authority. | High | Pillar/cluster plan + 90-day calendar (40+ topics) in roadmap. | Phase 5 |
| C5 | No "Key takeaways / TL;DR" blocks; FAQ answers are not consistently 40–60-word answer-first. | Medium | Add TL;DR to long pages; rewrite FAQ answers answer-first. | Phase 6 |

### Internal linking (links in prerendered HTML)

| # | Finding | Severity | Fix | Status |
|---|---|---|---|---|
| L1 | Each blog post, tool page and `/book-a-call` has **1 inbound link** (from its hub only). | High | Landing + service pages link to 2+ relevant posts; posts link to their service page and landing page; tools linked from relevant service/landing/blog pages. | Phase 1 |
| L2 | Service pages have 3–5 inbound links; case studies 2–5. | Medium | Each service page → related services, matching landing page, 2+ case studies, 2+ posts. Each case study → its service + landing page. | Phase 1 |
| L3 | Visible breadcrumbs only on blog and landing pages (schema exists elsewhere). | Medium | Visible breadcrumbs on services, service detail, projects, tools. | Phase 1 |

### Structured data

| # | Finding | Severity | Fix | Status |
|---|---|---|---|---|
| S1 | sameAs lists only Instagram + GitHub. | High (GEO) | Add every real profile once created (LinkedIn company, Facebook, YouTube, GBP, Clutch, GoodFirms, JustDial…). | NEEDS INPUT |
| S2 | No `hasOfferCatalog`, `geo`, `foundingDate`, `areaServed` for international markets. | Medium | Add from real data. | Phase 4 · NEEDS INPUT (founding year, lat/long or confirm map pin, markets served) |
| S3 | Case studies have only BreadcrumbList. | Medium | `CreativeWork` with `creator → #business`, `about`, image, keywords. | Phase 4 |
| S4 | BlogPosting author is the Organization. | Medium (E-E-A-T) | Person author with bio page + sameAs; `dateModified` updates on edits. | Phase 4 · NEEDS INPUT (author bios) |
| S5 | No Review/AggregateRating. | — | **Only** once real reviews are shown on the page. Never fabricated. | Blocked on real reviews |
| S6 | `#business` uses a gmail address. | Low (trust) | Use a domain email (e.g. hello@360devrise.com) everywhere. | NEEDS INPUT |

### Media and social

| # | Finding | Severity | Fix | Status |
|---|---|---|---|---|
| M1 | 38/49 pages share one og:image (a project screenshot, 1024×492, not 1200×630). | Medium (CTR on social/WhatsApp shares, AI previews) | Generate branded 1200×630 images per page at build time. | Phase 1 |
| M2 | All images have alt text (decorative ones correctly use `alt=""`). Weak alts: About logo variants ("360 DevRise Gold", "Glitch"). | Low | Descriptive alts, e.g. "360DevRise logo in gold". | Phase 1 |
| M3 | Images WebP, width/height set, LCP image preloaded on About. | — | Done. | Done |

### Security and performance

| # | Finding | Severity | Fix | Status |
|---|---|---|---|---|
| P1 | Missing `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy`, `X-Frame-Options`; HSTS lacks `includeSubDomains; preload`. | Medium | Add in `vercel.json`. | Phase 1 |
| P2 | Meta CSP in `index.html` allows `'unsafe-eval'` and any `https://*` — provides almost no protection. | Low | Tighten to the actual origins (self, Google Analytics, Clarity, wa.me) once tracking is final. | Phase 1 |
| P3 | Desktop Accessibility 91 and Agentic Browsing 2/3 (mobile is 96 and 3/3, so the issue is desktop-only: desktop nav or the 3D hero). | Medium | Need the failing audit names from the PSI report (could not run Lighthouse/axe here). | NEEDS INPUT |
| P4 | Mobile Performance 100, CLS 0, LCP ≈ first paint. | — | Done. | Done |

### Measurement

| # | Finding | Severity | Fix | Status |
|---|---|---|---|---|
| A1 | Event names are free text with spaces ("WhatsApp Click", "Form Submission"); no phone (`tel:`), email, book-a-call or tool-completion events. | High | Standard GA4 events: `generate_lead` (with `form_name`), `whatsapp_click`, `phone_click`, `email_click`, `book_call_submit`, `tool_complete`; mark as key events in GA4 Admin. | Phase 0 |
| A2 | No Microsoft Clarity, Vercel Analytics/Speed Insights. | Medium | Add, all deferred like GA4 so PageSpeed stays at 100. | Phase 0 · NEEDS INPUT (Clarity project ID; enable Analytics in Vercel) |
| A3 | No cookie/analytics notice (DPDP Act). | Medium | Lightweight notice + privacy page; analytics loads only after notice is shown/accepted. | Phase 0 · NEEDS INPUT (accept-to-load vs notice-only) |
| A4 | No Search Console / Bing verification. | High | DNS TXT (preferred, covers all hosts). | NEEDS INPUT |

---

## 4. What I could not check (and why)

- **Rankings, indexed pages, CTR, backlinks** — need Search Console / Bing Webmaster Tools access. Semrush is available as a connector here but needs you to authorise it in claude.ai connector settings; with it I can fill real volumes and difficulty in `keyword-map.csv`.
- **Rendered (JavaScript) page content and accessibility scan** — the headless-browser scan was blocked by this session's permission settings. Word counts above are from the prerendered HTML (what non-JS crawlers see).
- **AI-assistant mentions** — must be tested inside ChatGPT, Gemini, Perplexity, Claude, Copilot; use `ai-visibility-log.csv`.
