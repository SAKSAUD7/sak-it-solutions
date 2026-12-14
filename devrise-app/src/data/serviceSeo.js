// Extra search content for each service page: a "who it's for" paragraph that
// covers the related phrases people search for, and question-style FAQs for
// Google's "People also ask" and AI answers. Shown on the page and in the
// prerendered HTML / FAQ schema. Keep it true: no invented prices or results.
export const serviceSeo = {
  'web-static': {
    intro: 'Our business website design service in Bangalore is for companies, clinics, restaurants, consultants and contractors who need a professional website that loads fast and brings in calls and WhatsApp enquiries. We design custom websites and landing pages, write them for SEO, make them mobile-first and connect Google Analytics and Search Console, so your small business website works as a sales tool, not just an online brochure.',
    faqs: [
      ['How long does it take to build a business website?', 'A typical business website of 5 to 15 pages takes 2 to 4 weeks, depending on how quickly content and feedback are ready.'],
      ['Will my website show up on Google?', 'Every site we build includes on-page SEO, a sitemap, fast loading and Google Search Console setup, which are the foundations for ranking. Competitive keywords also need content and local SEO over time.'],
    ],
  },
  'web-dynamic': {
    intro: 'Web application development in Bangalore for businesses that need more than pages: customer portals, member areas, booking platforms, dashboards and custom web apps with logins, payments and an admin panel. We build with React, Next.js and Node.js, connect APIs and payment gateways like Razorpay, and deliver web apps that are fast, secure and easy for your team to manage.',
    faqs: [
      ['What is the difference between a website and a web application?', 'A website mainly shows information. A web application lets users log in and do things, like book, buy, upload, manage data or see dashboards.'],
      ['Can you connect my web app to payment gateways and other tools?', 'Yes. We integrate payment gateways such as Razorpay and Stripe, WhatsApp, email, CRMs, Google Sheets and third-party APIs.'],
    ],
  },
  'web-enterprise': {
    intro: 'SaaS development and enterprise web development for startups and growing companies in India: multi-tenant SaaS products, subscription billing, role-based access, analytics and admin portals built to scale. As a SaaS development company we handle product design, architecture, cloud hosting, DevOps and long-term maintenance, so you have one team from MVP to scale.',
    faqs: [
      ['Can you build a SaaS MVP?', 'Yes. We help you scope the smallest version that proves the idea, build it, launch it and then grow it with your users.'],
      ['Do you handle hosting and DevOps?', 'Yes. We set up cloud hosting, deployments, backups and monitoring, and can manage them for you after launch.'],
    ],
  },
  'app-ios': {
    intro: 'iOS app development in Bangalore for iPhone and iPad: native Swift apps for businesses that want a premium Apple experience, plus publishing on the App Store. As an iOS app development company we design, build, test and launch the app, and connect it to your backend, payments and push notifications.',
    faqs: [
      ['Do I need a native iOS app or a cross-platform app?', 'Native Swift apps suit heavy graphics and deep Apple features. For most business apps, a cross-platform app with React Native or Flutter covers iPhone and Android with one codebase.'],
      ['Do you publish the app on the App Store?', 'Yes. We prepare the listing and submit the app using an Apple developer account in your name.'],
    ],
  },
  'app-android': {
    intro: 'Android app development in Bangalore for businesses that want to reach customers across India, where most smartphones run Android. As an Android app development company we build native Kotlin apps and cross-platform apps, integrate payments, maps and notifications, and publish on the Google Play Store.',
    faqs: [
      ['How much does an Android app cost?', 'It depends on screens, features, integrations and the admin panel. We give a fixed-price quote after a free discovery call, and our app cost guide explains the main factors.'],
      ['Do you publish the app on the Play Store?', 'Yes. We handle the Play Store listing and release, using a developer account in your name.'],
    ],
  },
  'app-crossplatform': {
    intro: 'Flutter app development and React Native app development for businesses that want one app on both Android and iOS. Cross-platform apps share one codebase, so they launch faster and cost less to maintain. Our Flutter and React Native app developers build the app, the backend and the admin panel, and publish it on both stores.',
    faqs: [
      ['Flutter or React Native: which is better?', 'Both are excellent. We pick based on your app: Flutter for highly custom interfaces, React Native when the team or web code is JavaScript-based. Either gives you one app for Android and iOS.'],
      ['Is a cross-platform app as good as a native app?', 'For most business apps, yes: users cannot tell the difference. Native apps are worth it for heavy 3D, complex device features or maximum performance.'],
    ],
  },
  'marketing-seo': {
    intro: 'Local SEO and SEO packages for Bangalore businesses that want more customers from Google search and Google Maps. Our SEO services cover technical SEO, on-page SEO, keyword research, content, Google Business Profile optimisation and link building, with clear monthly reporting. Because we are also developers, we fix speed and indexing issues directly in your website code.',
    faqs: [
      ['How long does SEO take to show results?', 'Most businesses see early movement in 2 to 3 months and stronger results in 4 to 6 months, depending on competition and how much work the site needs.'],
      ['Do you help with Google Maps rankings?', 'Yes. Local SEO includes setting up and optimising your Google Business Profile, reviews strategy and consistent business listings.'],
    ],
  },
  'marketing-social': {
    intro: 'Social media marketing in Bangalore for brands that want to grow on Instagram, Facebook and LinkedIn. As a social media marketing agency we plan content calendars, create posts and reels, manage your pages and run paid campaigns, so your social media brings real enquiries, not just likes.',
    faqs: [
      ['Which social media platforms do you manage?', 'Mainly Instagram, Facebook and LinkedIn, chosen based on where your customers spend time.'],
      ['Do you create the content too?', 'Yes. We plan the content calendar and create posts, carousels and short-form video ideas in your brand style.'],
    ],
  },
  'marketing-ads': {
    intro: 'Google Ads and Meta Ads management in Bangalore: search, display and YouTube campaigns on Google, and Facebook and Instagram ads on Meta. As a PPC and performance marketing agency we set up conversion tracking, build landing pages, write ad copy and optimise budgets every week so you pay for leads and sales, not just clicks.',
    faqs: [
      ['Should I run Google Ads or Meta Ads?', 'Google Ads captures people already searching for your service. Meta Ads (Facebook and Instagram) create demand and work well for visual products and offers. Many businesses use both.'],
      ['Do you build landing pages for ads?', 'Yes. We build fast landing pages and set up conversion tracking so every rupee of ad spend can be measured.'],
    ],
  },
  'ai-whatsapp': {
    intro: 'WhatsApp Business API integration and AI WhatsApp chatbots for businesses in India. We set up the official WhatsApp Business API (the Meta Cloud API or an approved provider) and build chatbots that answer questions, capture leads, book appointments, send order updates and hand over to your team when needed, connected to your CRM and website.',
    faqs: [
      ['Do I need the WhatsApp Business API for a chatbot?', 'Yes. Automated chatbots, multiple agents and broadcast templates need the official WhatsApp Business API, not the free WhatsApp Business app.'],
      ['Can the chatbot connect to my CRM or booking system?', 'Yes. We connect it to your CRM, booking system, Google Sheets or custom software so leads and bookings are saved automatically.'],
    ],
  },
  'ai-workflow': {
    intro: 'AI workflow automation for Indian businesses that lose hours to copy-paste and manual follow-ups. As an AI automation agency we connect your apps, automate data entry, reports, invoices, reminders and lead follow-up, and add AI agents that read documents and answer questions, so your team can focus on work that needs people.',
    faqs: [
      ['What can be automated in a small business?', 'Common wins: lead capture and follow-up, invoices and reminders, reports, data entry between apps, and answering repeat customer questions.'],
      ['What is an AI agent?', 'An AI agent is software that can read, decide and act on a task, for example reading an email, checking your data and drafting a reply or creating a record.'],
    ],
  },
  'platform-booking': {
    intro: 'Booking system development for clinics, salons, consultants, play areas and service businesses: online appointment booking, slot and staff management, payments, reminders on WhatsApp or SMS and an admin dashboard. We build custom booking software that fits your workflow, with no per-booking fees.',
    faqs: [
      ['Can customers pay online when they book?', 'Yes. Booking systems can include online payments, deposits, automatic confirmations and reminders.'],
      ['Why build a custom booking system instead of using an app?', 'Custom booking software fits your exact services, staff and rules, avoids monthly per-user fees and keeps your customer data with you.'],
    ],
  },
  'platform-ecommerce': {
    intro: 'Custom e-commerce development for brands that want a fast online store: Shopify store development, WooCommerce and custom e-commerce platforms with payments, inventory, shipping and an admin panel. As Shopify and e-commerce developers we design the store, set up products and payments, and optimise it for speed, SEO and conversions.',
    faqs: [
      ['Should I use Shopify or a custom e-commerce website?', 'Shopify is quick to launch and easy to run for most stores. A custom platform makes sense for unusual products, complex pricing, marketplaces or when you want full control and no platform fees.'],
      ['Can you set up payments and shipping?', 'Yes. We connect payment gateways such as Razorpay and Stripe, and shipping and delivery partners.'],
    ],
  },
  'platform-dashboard': {
    intro: 'Admin dashboard development and custom CRM software for businesses that have outgrown spreadsheets. We build business dashboards, internal tools, CRMs and admin panels with real-time reports, roles and permissions, so you see sales, operations and finance in one place and stop paying per-user fees for tools that do not fit.',
    faqs: [
      ['What is an admin dashboard?', 'An admin dashboard is a private web panel where your team manages data, users, orders or bookings and sees live reports.'],
      ['Can you connect the dashboard to our existing data?', 'Yes. We connect it to your database, spreadsheets, accounting software or APIs, and migrate existing data.'],
    ],
  },
};

// The service's own FAQs plus the search-focused ones above, as { q, a }.
export const serviceFaqs = (s) => [...(s.faqs || []), ...(serviceSeo[s.id]?.faqs || []).map(([q, a]) => ({ q, a }))];
export const serviceIntro = (s) => serviceSeo[s.id]?.intro || '';
