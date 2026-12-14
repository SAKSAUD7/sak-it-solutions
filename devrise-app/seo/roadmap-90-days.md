# 360DevRise — 90-Day SEO / AEO / GEO Roadmap

Start: 15 Dec 2026 · End: 15 Mar 2027 · Based on `seo-audit.md` and `keyword-map.csv`.
**Owner:** "Code" = done in the repo (by Claude, reviewed by you); "You" = needs your accounts, facts or time.
**Rule:** every change is a small commit; nothing is pushed or deployed until you confirm.

## Progress log

**14 Dec 2026 — Search Console live**
- Domain property `360devrise.com` verified (DNS TXT at Hostinger). Sitemap `https://www.360devrise.com/sitemap.xml` submitted: Success, 49 pages discovered. IndexNow resubmitted 51 URLs to Bing (HTTP 200).
- Next: request indexing for the 10 priority URLs (day 1) and the remaining solution pages + blog (day 2); import into Bing Webmaster Tools; first GSC baseline in 3–5 days.

**14 Dec 2026 — Phase 1 (code) and Phase 0 (code) done, committed locally, not yet deployed**
- Done: home H1 contains the brand (audit O3); titles ≤60 and descriptions ≤155 on all 49 pages, from one source (`src/data/seo.js`) shared by React and the static HTML (O1, O2); 14 service pages retargeted to their own keywords, keyword in the H1 (O4); related links on solution, service, guide and case-study pages, tools linked site-wide (L1, L2); visible breadcrumbs on service, case-study and tool pages, broken "back" links fixed (L3); content-fingerprint lastmod in the sitemap (T5); branded 1200×630 share image per page (M1); CreativeWork schema on case studies (S3); `trailingSlash` + `cleanUrls` redirects (T2, T3); security headers (P1); meta keywords removed; standard GA4 events `generate_lead`, `whatsapp_click`, `phone_click`, `email_click`, `tool_start`, `tool_complete` (A1).
- Also: day/night theme; three team cards (About, Services) with teams in schema, FAQ and llms.txt.
- Still waiting on you: Search Console / Bing verification, Google Business Profile, Vercel 307 → 308, Clarity ID, cookie-notice choice, desktop PSI failing items, facts list below, Higgsfield credits for the team images.

## Ranked by impact ÷ effort

| Rank | Task | Impact | Effort | Owner | Audit ref |
|---|---|---|---|---|---|
| 1 | Verify Search Console + Bing Webmaster Tools (DNS TXT), submit sitemap, request indexing | Very high | 30 min | You | T1, A4 |
| 2 | Create Google Business Profile (Software company) with exact NAP | Very high | 1 h + postcard/video verification | You | GEO §3 |
| 3 | Home H1 contains "360DevRise" + primary keyword (no visual change) | High | Small | Code | O3 |
| 4 | Fix keyword cannibalisation: retarget 6 service pages, cross-link pairs | High | Medium | Code | O4 |
| 5 | Internal linking: posts ↔ services ↔ landings ↔ case studies ↔ tools; visible breadcrumbs | High | Medium | Code | L1–L3 |
| 6 | Standard GA4 events + key events; Clarity; Vercel Analytics/Speed Insights; consent notice | High | Medium | Code + You (IDs, GA4 Admin) | A1–A3 |
| 7 | Titles ≤60, descriptions ≤155, keyword first | Medium | Small | Code | O1, O2 |
| 8 | About page → full entity page (story, founders, photos, map, profiles) | High | Medium | You (facts/photos) + Code | C1 |
| 9 | LinkedIn company page, Facebook, JustDial, Clutch, GoodFirms, Bing Places, Apple Business Connect — identical NAP | High (GEO) | 3–4 h | You | S1 |
| 10 | Add profiles to sameAs; hasOfferCatalog; geo; foundingDate | Medium | Small | Code (after #9) | S1, S2 |
| 11 | Real lastmod from git; image sitemap | Medium | Small | Code | T5 |
| 12 | Security headers; trailing-slash + cleanUrls redirects | Medium | Small | Code | P1, T2, T3 |
| 13 | Branded 1200×630 OG image per page | Medium | Medium | Code | M1 |
| 14 | Expand 8 landing pages to 1,200+ words, answer-first, price ranges, 6–10 FAQs | Very high | Large | Code + You (prices, proof) | C2 |
| 15 | Case studies: problem → solution → stack → results → quote | High | Medium | You (results, permission) + Code | C3, S3 |
| 16 | Blog engine: 2 posts/week from the calendar below | Very high (over time) | Ongoing | Code drafts, You review | C4 |
| 17 | Review engine: WhatsApp review-request after every delivery; reply ≤48 h | Very high (local + GEO) | Ongoing | You | Phase 8 |
| 18 | Monthly AI-visibility test (25 prompts) | Measurement | 1 h/month | You (or Claude with browser access) | Phase 7 |
| 19 | Digital PR / listicle outreach / guest posts | High (authority) | Ongoing | You | Phase 9 |
| 20 | Expand 14 service pages to 1,200+ words | High | Large | Code + You | C2 |

## Timeline

### Weeks 1–2 (15–28 Dec) — Phase 0 measurement + Phase 1 technical fixes
- You: tasks 1, 2 and the inputs list at the bottom.
- Code: tasks 3, 4, 5, 6, 7, 11, 12, 13. Record baseline in `seo-report-2026-12.md` as soon as GSC has data.

### Weeks 3–6 (29 Dec – 25 Jan) — Phase 3 on-page + Phase 4 schema
- Code: task 14 (landing pages, highest-intent first: software, website, app, SEO, digital marketing, e-commerce, WhatsApp, CRM). Task 10 once profiles exist. Task 15 for the 4 strongest case studies.
- You: task 8 facts and photos, task 9 profiles, start task 17 (ask your 5 happiest past clients for Google reviews this week).
- January: refresh the two cost guides to "2027".

### Weeks 7–10 (26 Jan – 22 Feb) — Phase 5 content + Phase 6 AEO
- 2 posts/week (8 posts), TL;DR blocks and answer-first FAQs on all long pages, first industry pages that have real case studies (clinics, logistics).
- Monthly report #1 (`seo-report-2027-01.md`) and AI-visibility run #1.

### Weeks 11–13 (23 Feb – 15 Mar) — Phase 7–9 authority
- 6 more posts, task 20 for the 6 most-visited service pages (by GSC data), directory listings round 2 (DesignRush, The Manifest, Sortlist, TechBehemoths, Crunchbase, Sulekha, IndiaMART), listicle outreach, founders' LinkedIn articles.
- Monthly report #2 and AI-visibility run #2; re-plan the next 90 days from GSC data.

## Content calendar (first 16 posts, then expand to 40+ from GSC queries)

| # | Title (working) | Cluster | Target keyword |
|---|---|---|---|
| 1 | WhatsApp Business App vs WhatsApp Business API: Which Does Your Business Need? | AI & automation | whatsapp business app vs api |
| 2 | How Much Does a WhatsApp Chatbot Cost in India? | Cost | whatsapp chatbot price india |
| 3 | Static vs Dynamic Website: Which One Should a Small Business Build? | Web | static vs dynamic website |
| 4 | Freelancer vs Agency for Your Website in India: An Honest Comparison | Comparison | freelancer vs agency for website |
| 5 | How Much Does SEO Cost in Bangalore? | Cost | seo packages price bangalore |
| 6 | E-commerce Website Cost in India | Cost | ecommerce website cost india |
| 7 | Shopify vs a Custom E-commerce Website | Comparison | shopify vs custom ecommerce website |
| 8 | Google Ads vs Meta Ads for Bangalore Businesses | Marketing | google ads vs facebook ads |
| 9 | How We Built a Booking System for a Play Centre (Ninja Park case study) | Case study | play area booking software |
| 10 | Custom CRM vs Off-the-Shelf CRM for Indian SMEs | Platforms | custom crm vs off the shelf |
| 11 | Flutter vs React Native in 2027: What We Use and Why | Comparison | flutter vs react native |
| 12 | Website Launch Checklist: 30 Things to Check Before Going Live | Web | website launch checklist |
| 13 | Local SEO Checklist for Bangalore Businesses | Local SEO | local seo checklist |
| 14 | How a Physiotherapy Clinic Went Digital (PhysioCare case study) | Case study | physiotherapy clinic app |
| 15 | How to Write a Software Requirements Brief (with a free template) | Comparison | software requirements template |
| 16 | Average Website Project Timeline in Bangalore — Data from Our Estimator | Tools/data | website development timeline |

Every post: answer-first summary, TL;DR, real examples from our projects, a table or numbered steps, 4–6 FAQs, named author, last-updated date, links to its service + landing page, CTA.

---

## Phase 0 plan — Measurement (for your approval)

1. **GA4 events** (`src/lib/analytics.js` + call sites): switch to GA4 event names — `generate_lead` (param `form_name`: contact / quote / solution_builder / book_call), `whatsapp_click` (param `placement`), `phone_click`, `email_click`, `tool_complete` (param `tool`). Add tracking to every `tel:` and `mailto:` link and to tool result screens. GA4 stays deferred, so PageSpeed is unaffected. **You** then mark `generate_lead`, `whatsapp_click`, `phone_click` as key events in GA4 Admin.
2. **Microsoft Clarity**: loaded with the same deferral as GA4. Needs your Clarity project ID.
3. **Vercel Web Analytics + Speed Insights**: add `@vercel/analytics` and `@vercel/speed-insights` (both tiny, cookieless). You enable them in the Vercel dashboard.
4. **Consent notice (DPDP)**: small bottom bar + `/privacy` page. Your choice: (a) notice-only, analytics loads as now; or (b) analytics loads only after "Accept". (b) is stricter but loses data from visitors who ignore the bar.
5. **Search Console / Bing**: you add a DNS TXT record (I'll tell you the exact value once you start verification); Bing imports from Search Console. IndexNow is already wired (`npm run indexnow`); I'll add it as a post-deploy step.
6. **Looker Studio**: spec in `seo/looker-studio-spec.md` (GSC + GA4 sources, pages: Overview, Queries, Landing pages, Leads by source).
7. **AI visibility baseline**: fill `seo/ai-visibility-log.csv` (25 prompts × 6 engines).

## Phase 1 plan — Technical fixes (for your approval)

1. `vercel.json`: `trailingSlash: false`, `cleanUrls: true`, security headers (HSTS with includeSubDomains, X-Content-Type-Options, Referrer-Policy, Permissions-Policy, X-Frame-Options SAMEORIGIN). Tighten the meta CSP.
2. Home H1 = brand + keyword (visual design unchanged); remove `meta keywords`.
3. Titles ≤60 / descriptions ≤155 on the 15 + 8 flagged pages.
4. Retarget the 6 cannibalising service pages (titles, H1s, intros) per `keyword-map.csv`, with reciprocal links to their landing pages.
5. Internal links: `related` blog posts on landing + service pages, service + landing links on posts and case studies, tools linked from relevant pages; visible breadcrumbs on service, project and tool pages.
6. Sitemap lastmod from git history; `image:image` entries for case studies.
7. Branded 1200×630 OG image per page, generated at build time.
8. Desktop accessibility + agentic browsing fixes (needs the failing audit names from you).

---

## Inputs I need from you ([NEEDS INPUT])

**Access / accounts**
- DNS access (for Search Console TXT) — or add the record yourself when I give it to you.
- Microsoft Clarity project ID.
- Vercel dashboard: fix the 307 redirect on `sak-it-solutions.vercel.app`; enable Web Analytics + Speed Insights.
- Optional: authorise the Semrush connector in claude.ai settings so the keyword volumes/difficulty become real numbers.

**Facts (must be true — nothing will be invented)**
- Exact address as it should appear everywhere (confirm "MM Road, Pulikeshi Nagar, Frazer Town, Bengaluru 560005") and the Google Maps pin.
- Founding year; number of projects delivered; years of experience.
- Confirm founder title (Founder / CEO) as it should appear for Saud Ali Khan.
- A domain email (e.g. hello@360devrise.com) or confirm the Gmail address.
- Real price ranges for: business website, e-commerce, app, WhatsApp chatbot, SEO monthly, ads management.
- Markets you actually serve (India only, or also UAE/UK/USA/Australia?).
- Whether you build on Shopify; whether you are a WhatsApp BSP or integrate through one (Meta-verified, Interakt, Gupshup, etc.).
- Partnerships/certifications that are real (Google Partner, Meta Business Partner, etc.).

**Proof**
- Client permission + measurable results + a quote for the best 4 case studies.
- Real testimonials/reviews (or links to Google/Clutch reviews once collected).
- Founder photos, office/team photos.

**Desktop PageSpeed**
- In your PSI desktop report, expand Accessibility and Agentic Browsing and paste the failing items (names + elements).
