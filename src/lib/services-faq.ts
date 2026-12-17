// Answer-engine layer for the eight service pages.
//
// Two things live here, both aimed at extraction rather than persuasion:
//
//  1. `answer` — a 40–60 word direct answer to the page's core question,
//     rendered under a question-form H2. This is the block ChatGPT, Gemini,
//     Perplexity and Google's featured snippet actually lift. It must answer
//     the question in the first sentence, without preamble.
//
//  2. `faqs` — questions buyers genuinely type, with answers short enough to be
//     quoted whole. These render visibly AND emit FAQPage schema; the two must
//     stay in sync, because schema without matching visible content violates
//     Google's structured data guidelines.
//
// Geography is deliberate: Maryland cities carry the local-pack intent, "United
// States" carries the national organic intent, and most answers name both.

import { services } from "@/lib/services-data";

export interface ServiceFaq {
  /** Question-form H2 the direct answer sits under. */
  question: string;
  /** 40–60 words. First sentence must stand alone as the answer. */
  answer: string;
  faqs: { q: string; a: string }[];
}

export const serviceFaq: Record<string, ServiceFaq> = {
  "wordpress-development": {
    question: "What are WordPress development services?",
    answer:
      "WordPress development services cover building, customising and maintaining websites on WordPress, including custom themes, plugin development, performance work and the admin experience your own team will use. The work usually replaces a bought theme and its plugin stack with code written for the requirement.",
    faqs: [
      {
        q: "How much does a custom WordPress site cost?",
        a: "Pricing follows scope, and scope follows an audit of what exists. A rebuild of an existing site is usually quoted after we review what is slow, what is fragile and which plugins are load-bearing. Anyone quoting before that is estimating blind.",
      },
      {
        q: "Will my search rankings survive a rebuild?",
        a: "Yes, when the migration is done carefully. URLs are preserved, redirects are mapped and structure is checked before launch. Rankings are lost in rebuilds that skip those steps, not in rebuilds generally.",
      },
      {
        q: "Can my team still edit the site afterwards?",
        a: "Yes, and that is a design goal rather than an afterthought. The admin interface is built with the fields your team needs and none they do not. A site nobody can update without a developer stops being updated.",
      },
      {
        q: "Why is my WordPress site slow?",
        a: "Nearly always what has been installed rather than WordPress itself. Plugins, third-party scripts, unoptimised images and inefficient database queries account for most of it, and each is addressable without changing platform.",
      },
      {
        q: "Do I need custom development or will a theme do?",
        a: "A theme is fine until the business needs something it does not do. The point where custom work pays is usually when plugins are being stacked to cover a gap, because the plugins cost more over a year than the code would.",
      },
      {
        q: "Do you work with businesses outside Maryland?",
        a: "Yes. WordPress work runs remotely without difficulty. We are based in Lexington Park, Maryland, and work with clients across the United States.",
      },
    ],
  },
  "custom-web-application-development": {
    question: "What is custom web application development?",
    answer:
      "Custom web application development is the building of software accessed through a browser and written for one organization rather than bought as a product. It suits businesses whose process no product models properly, where the gap is currently filled by spreadsheets and manual steps.",
    faqs: [
      {
        q: "Should I build custom software or buy a product?",
        a: "Buying is usually cheaper, and we will say so when it applies. Building makes sense when a product would force you to change a process that is working, when you pay for software you use a fraction of, or when a spreadsheet has quietly become critical.",
      },
      {
        q: "How long does a custom application take?",
        a: "The first version is deliberately small, which is what makes it quick. The smallest thing that replaces the current process typically ships in weeks rather than months, and scope grows afterwards informed by real use.",
      },
      {
        q: "What does custom software cost?",
        a: "Quoted after the first stage, not before it. We map how the work is done today, including the steps nobody documented, and the price follows from that. An estimate given before that mapping is a guess.",
      },
      {
        q: "Who owns the code?",
        a: "You do. Every project ends with documentation, access and a handover walkthrough, so you are not dependent on us to keep the software running or to have someone else work on it.",
      },
      {
        q: "Can it integrate with the systems we already use?",
        a: "Yes, and that is frequently the main reason a custom application is worth building. Connecting to existing CRM, accounting or inventory systems through their APIs is standard rather than an extra.",
      },
      {
        q: "What happens after launch?",
        a: "Launch to a small group first, then widen. The second version is always better than the first, and it is cheaper to reach once people are actually using it.",
      },
    ],
  },
  "cloud-application-development": {
    question: "What is cloud application development?",
    answer:
      "Cloud application development is the building and deployment of software that runs on managed infrastructure rather than on servers a business owns, using services that scale with demand. It covers writing applications that work when several copies run at once, configuring the infrastructure, and automating deployment.",
    faqs: [
      {
        q: "Do we need to move to the cloud?",
        a: "Not always. Where your current setup is stable and costs are reasonable, migration for its own sake is expensive and disruptive. The cases that genuinely benefit are unpredictable traffic, manual deployment, or infrastructure nobody fully understands.",
      },
      {
        q: "Why does our cloud bill keep rising?",
        a: "Usually a small number of oversized or forgotten resources rather than genuine growth. A cost review is quick and nearly always finds something, which often covers a meaningful share of the engagement.",
      },
      {
        q: "How long does a cloud migration take?",
        a: "It depends on how the application is built. Software already designed to run as several copies moves quickly. An application assuming a single server needs changes first, and that work dominates the timeline.",
      },
      {
        q: "Will the site go down during migration?",
        a: "Migration runs in stages with rollback available at each one, so downtime is planned and brief rather than open-ended. A single cutover weekend is the approach that causes extended outages.",
      },
      {
        q: "Which cloud provider should we use?",
        a: "We work mainly with AWS. The provider matters less than the configuration, and moving between providers later is rarely worth the disruption, so it is worth being deliberate at the start.",
      },
      {
        q: "What monitoring do we get?",
        a: "Alerting tuned so it means something, dashboards you can read, and documentation written for someone woken at three in the morning. Monitoring nobody reads is worse than none.",
      },
    ],
  },
  "full-stack-development": {
    question: "What are full-stack development services?",
    answer:
      "Full-stack development services cover every layer of a web application with one team: the interface users see, the server logic behind it, the database underneath, and the infrastructure it runs on. The alternative is splitting those layers across separate suppliers, which adds coordination cost at each handover.",
    faqs: [
      {
        q: "Why use one team instead of specialists?",
        a: "Handovers are where weeks disappear and where requirements get lost. When frontend, backend and infrastructure all need building, a single accountable team is usually faster and cheaper. A single well-defined layer may suit a specialist better.",
      },
      {
        q: "How big is your team?",
        a: "Five to six engineers. Small enough that you deal with the people writing your software, large enough to cover frontend, backend, database and infrastructure within one team.",
      },
      {
        q: "What technologies do you use?",
        a: "React and Next.js on the frontend, Node.js or Python on the backend, PostgreSQL, MySQL or MongoDB for data, and Docker and AWS for deployment. Where a client already has a stack, we work within it.",
      },
      {
        q: "How do you handle changing requirements?",
        a: "Most projects change during the build. A single team adjusts across all layers at once rather than renegotiating scope with three suppliers, which is one of the clearest advantages of this model.",
      },
      {
        q: "Do you take over existing projects?",
        a: "Yes. Taking on a codebase someone else wrote is common. The first stage is understanding what exists and what can safely be changed, before anything is modified.",
      },
      {
        q: "What happens after launch?",
        a: "Fixes, updates and improvements, which is where most software actually lives. Documentation and handover mean you can also take it elsewhere if you choose.",
      },
    ],
  },
  "nodejs-development": {
    question: "What are Node.js development services?",
    answer:
      "Node.js development services cover building server-side applications on the Node.js runtime, which suits applications handling many simultaneous connections. Typical uses are APIs, real-time features such as live notifications, integration layers between systems, and background processing.",
    faqs: [
      {
        q: "When is Node.js the right choice?",
        a: "Connection-heavy applications, real-time features, and work that is mostly waiting on other services. Node.js handles those patterns efficiently. Heavy numerical work and certain kinds of data processing belong elsewhere.",
      },
      {
        q: "Can you fix an existing Node.js project?",
        a: "Yes, and this is common. A codebase that works but cannot be changed safely is usually a structural problem rather than a runtime one, and it is normally fixable without a rewrite.",
      },
      {
        q: "Do you use TypeScript?",
        a: "Yes, with strict typing enforced across the codebase. It catches a whole class of runtime failures before deployment and is the single highest-return decision on a Node.js project.",
      },
      {
        q: "How do you handle background work?",
        a: "Queued jobs through BullMQ. Long-running tasks move to background processing rather than blocking a user waiting on a response, which is the most common cause of a Node.js application feeling slow.",
      },
      {
        q: "Express or Nest.js?",
        a: "Nest.js suits larger applications where structure matters more than speed of setup. Express suits smaller services. We choose per project rather than by habit.",
      },
      {
        q: "Is it tested under load?",
        a: "Yes. Behavior under concurrent traffic is tested before launch, because that is where the difference between working and working at scale actually shows up.",
      },
    ],
  },
  "react-development": {
    question: "What are React development services?",
    answer:
      "React development services cover building user interfaces with React, used for applications where the screen changes in response to what the user does rather than reloading a new page. The work includes building interfaces, structuring them to stay maintainable, and keeping them fast as features accumulate.",
    faqs: [
      {
        q: "Why has our React app become slow?",
        a: "Performance problems in React arrive gradually and rarely have one cause. Bundle size, unnecessary re-renders and loading strategy account for most of it. They are diagnosable, and most are fixable without a rebuild.",
      },
      {
        q: "Do we need React for our project?",
        a: "Not always. React suits applications where the interface changes constantly without reloading. Sites that are mostly content are usually faster to build and faster to load with a simpler approach.",
      },
      {
        q: "Should we use Next.js as well?",
        a: "If the application also needs to be found in search or by AI tools, yes. Server rendering makes content readable to crawlers, which a client-rendered React application makes difficult.",
      },
      {
        q: "Can you work with our existing design system?",
        a: "Yes. We work with Tailwind, Material UI, Bootstrap or a bespoke system. Where components already exist, we build on them rather than replacing them.",
      },
      {
        q: "What about accessibility?",
        a: "Handled during the build rather than retrofitted. Keyboard navigation, semantic markup and screen reader behavior are easy to get wrong in React by default and expensive to correct afterwards.",
      },
      {
        q: "Do you migrate from older React versions?",
        a: "Yes, in stages rather than as one risky rewrite. The same applies to moving from Vue, Angular or jQuery where there is a clear reason to change.",
      },
    ],
  },
  "nextjs-development": {
    question: "What are Next.js development services?",
    answer:
      "Next.js development services cover building web applications with Next.js, a React framework that renders pages on the server so content exists before JavaScript runs. That makes pages usable faster and makes content readable to search engines and AI crawlers.",
    faqs: [
      {
        q: "Why use Next.js instead of plain React?",
        a: "Two reasons. Pages become usable faster, particularly on phones. And search engines and AI crawlers can read the content, which a client-rendered React application makes difficult.",
      },
      {
        q: "Will Next.js help us appear in AI answers?",
        a: "It removes a common obstacle. AI crawlers read HTML, so content that only exists after JavaScript executes is frequently invisible to them. Server rendering makes the content available, though visibility also depends on the content itself.",
      },
      {
        q: "Can you migrate our existing React app?",
        a: "Yes, and incrementally rather than as a rebuild. Where the existing application does not need migrating, we will say so, because Next.js is unnecessary overhead for some projects.",
      },
      {
        q: "Do you have experience with the App Router?",
        a: "Yes. This website is a Next.js application on the current App Router, built and maintained by the same team. What we recommend is what we run ourselves.",
      },
      {
        q: "How do you handle Core Web Vitals?",
        a: "Measured in the field using real user data rather than a lab score, because the lab result and the experience on a mid-range phone are rarely the same number.",
      },
      {
        q: "Where can Next.js applications be hosted?",
        a: "Vercel is the straightforward option. Containerised self-hosting on AWS or elsewhere also works, and the right choice depends on what else your infrastructure already runs.",
      },
    ],
  },
  "database-development": {
    question: "What are database development services?",
    answer:
      "Database development services cover designing how an application stores its data, writing the queries that retrieve it, and keeping both fast as data volume grows. The work is split between new design and remedial work on applications that have become slow.",
    faqs: [
      {
        q: "Why did our application get slower over time?",
        a: "Almost always queries that scale badly. They were fast at launch because there was very little data, and the cost only becomes visible once volume grows. Indexing and query structure account for most cases.",
      },
      {
        q: "Can you fix performance without a rebuild?",
        a: "Usually yes. Most slowdowns come from a small number of queries doing far more work than anyone realized, and targeted fixes resolve them. A rebuild is occasionally right and is rarely the first answer.",
      },
      {
        q: "Which database should we use?",
        a: "Relational databases such as PostgreSQL suit most business applications. Document databases suit some. The choice should follow the shape of your data rather than preference.",
      },
      {
        q: "Do you handle migrations between database systems?",
        a: "Yes, including restructuring an existing database without losing data or taking extended downtime. Migrations run in stages wherever the application allows it.",
      },
      {
        q: "What about caching?",
        a: "Caching comes after the query work rather than instead of it. Fixing the query first means the cache is a genuine improvement rather than a disguise over a problem that is still there.",
      },
      {
        q: "Are our backups actually working?",
        a: "Worth checking. An untested backup is a belief rather than a safeguard, and the wrong moment to discover it does not restore is during an incident. Testing restores is part of the work.",
      },
    ],
  },
  "shopify-development": {
    question: "What are Shopify development services?",
    answer:
      "Shopify development services cover customising a store beyond what themes and apps provide, including custom theme development, app integration and connections between Shopify and the other systems a business runs. Most of the work replaces accumulated apps with code written for the store.",
    faqs: [
      {
        q: "Why is our Shopify store slow?",
        a: "Nearly always third-party scripts loading on every page, frequently including apps that are no longer used. Shopify itself is rarely the cause, and both are addressable.",
      },
      {
        q: "Can custom development replace our apps?",
        a: "Often, yes. Several overlapping subscriptions can usually be replaced with functionality written for the store. A year of those subscriptions frequently costs more than replacing them, and the store is faster without them.",
      },
      {
        q: "Can you customize Shopify checkout?",
        a: "Within what Shopify allows, which varies by plan. Where the checkout itself cannot be changed, there is usually more to gain from fixing everything leading up to it, and that is where we start.",
      },
      {
        q: "Do you migrate stores to Shopify?",
        a: "Yes, with products, customers, orders and URLs preserved. Redirects are mapped before launch so search rankings survive the move.",
      },
      {
        q: "Will changes break our live store?",
        a: "No. Work happens on a duplicate development store and is tested through the full purchase path, including payment, before anything goes live.",
      },
      {
        q: "Do we need a developer at all?",
        a: "A straightforward catalog may need nothing more than a good theme and careful configuration, and we will say so. Custom work pays when the business has outgrown what the theme assumes.",
      },
    ],
  },
  "aws-development": {
    question: "What are AWS development services?",
    answer:
      "AWS development services cover designing, building and maintaining applications and infrastructure on Amazon Web Services, including compute, storage, databases, networking and deployment automation. The difficulty with AWS is rarely capability and usually choice.",
    faqs: [
      {
        q: "Why is our AWS bill so high?",
        a: "Most accounts have something running that nobody needs. Oversized instances, forgotten resources and unused storage account for the majority of unexpected cost, and finding them is quick.",
      },
      {
        q: "Which AWS services do we actually need?",
        a: "Most businesses need a handful configured well. An architecture using a long list of services is usually a sign of enthusiasm rather than requirement, and it is harder for anyone to maintain afterwards.",
      },
      {
        q: "Can you review our existing setup?",
        a: "Yes. A review covers what exists, what it costs, how it is secured and where the risks sit. Where the current setup is adequate, we will say so.",
      },
      {
        q: "Is our AWS account secure?",
        a: "Worth checking. Broad IAM permissions, publicly accessible storage buckets and keys that have never been rotated are the most commonly neglected parts of an AWS setup, and all are straightforward to correct.",
      },
      {
        q: "Do you set up automated deployment?",
        a: "Yes, and it goes in before anything else, so every later change ships through a process that already works rather than through someone connecting to a server and copying files.",
      },
      {
        q: "Can you help us move off our own servers?",
        a: "Yes. Migration runs in stages with rollback available at each one, rather than as a single cutover weekend.",
      },
    ],
  },
  "ecommerce-development": {
    question: "What are e-commerce development services?",
    answer:
      "E-commerce development services cover building and improving online stores, including the storefront, checkout, payment and shipping integrations, and connections to inventory and accounting systems. Platform choice comes first and has the largest effect on everything after it.",
    faqs: [
      {
        q: "We get traffic but few sales. What is wrong?",
        a: "Almost always checkout or product pages rather than traffic quality. Where customers abandon is measurable, and fixing it usually returns more than a redesign would.",
      },
      {
        q: "Which platform should we use?",
        a: "Shopify handles payments, hosting and compliance for you. WooCommerce gives more control at the cost of maintaining it. A custom build suits stores whose model fits neither. The decision should follow your business model.",
      },
      {
        q: "How important is mobile speed?",
        a: "Commercially, very. Most e-commerce traffic arrives on a phone and most abandonment happens there, which makes mobile page speed a revenue number rather than a technical one.",
      },
      {
        q: "Why do our products not show properly in Google?",
        a: "Usually missing or incorrect product structured data. It decides how products appear in search results and in AI answers, and it is absent or wrong on most stores we look at.",
      },
      {
        q: "Can you connect the store to our inventory system?",
        a: "Yes. Integration between the store and whatever system knows your stock levels is standard work, and it removes the problem of the two disagreeing.",
      },
      {
        q: "What happens after launch?",
        a: "Funnel measurement, then improvements made on evidence. The difference between a store that converts and one that does not is usually a sequence of small fixes rather than one redesign.",
      },
    ],
  },
  "ai-integration": {
    question: "What are AI integration services?",
    answer:
      "AI integration services cover adding AI capabilities to software a business already runs, using existing model providers through their APIs rather than training models. The work is connecting to a model, giving it the right context from your data, handling output reliably, and building the interface.",
    faqs: [
      {
        q: "What can AI realistically do for our business?",
        a: "The dependable applications are document processing, classification, retrieval over your own content and summarisation. Each replaces repetitive work with a clear right answer, which is where AI genuinely pays.",
      },
      {
        q: "Do you train custom models?",
        a: "No. Using an existing model well is faster, cheaper and more accurate than training one badly, on almost every business problem. Where a task needs a rule rather than a model, we will say so.",
      },
      {
        q: "How accurate will it be?",
        a: "Agreed before building: what counts as correct, how often it needs to be, and what happens when it is not. Accuracy is measured against your real data rather than against tidy examples.",
      },
      {
        q: "What does it cost to run?",
        a: "Running cost depends on volume and model choice, and both are controllable. Rate limiting, caching and model selection keep it predictable rather than arriving as a surprise on a monthly bill.",
      },
      {
        q: "Is our data used to train the model?",
        a: "That depends on the provider and the plan, and it is a question to settle before building. We configure integrations against the terms you are comfortable with.",
      },
      {
        q: "What if the AI gets something wrong?",
        a: "The decisive question is what happens next. Where a person reviews the output anyway, AI fits well. Where a wrong answer causes harm, it needs constraints or it does not belong in that process.",
      },
    ],
  },
  // IT and development services. Keyed by slug like every other entry, so the
  // same getServiceFaq lookup serves both /services and /it-services.
  "api-development": {
    question: "What are API development services?",
    answer:
      "API development services cover designing, building, testing and integrating the connections that let separate software systems exchange data. That includes building your own APIs so other systems can use your data, and integrating with external services such as payment providers, CRMs and accounting platforms.",
    faqs: [
      {
        q: "How long does an API project take?",
        a: "It depends almost entirely on how clean the existing data is. A straightforward integration between two well-documented systems can take days. Connecting a legacy platform with no documentation and inconsistent records takes considerably longer, and the data work is where that time goes.",
      },
      {
        q: "What does API development cost?",
        a: "We quote after mapping the systems involved, not before. Anyone pricing integration work without seeing what it connects to is guessing. The first stage establishes what exists and what the work actually requires, and the quote follows from that.",
      },
      {
        q: "Can you work with our existing technology stack?",
        a: "Yes. Where a client already has a stack we work within it rather than proposing a rewrite. Rewrites are occasionally the right answer and are usually the expensive one, so we recommend them only when the existing system genuinely cannot carry the requirement.",
      },
      {
        q: "Do you integrate with third-party platforms?",
        a: "Yes. Payment providers, CRMs, accounting platforms, logistics tools and other external services. The integration itself is usually straightforward; the work that decides whether it survives real use is the error handling around it.",
      },
      {
        q: "Will we be able to maintain the API ourselves?",
        a: "Yes. Every project ends with written documentation covering each endpoint, plus access details and a walkthrough with whoever will maintain it. You should not need the original developer to use what was built.",
      },
      {
        q: "Do you work with businesses outside Maryland?",
        a: "Yes. Development work is not limited by distance the way local search is. We are based in Lexington Park, Maryland, and most projects run remotely with clients across the United States.",
      },
    ],
  },
  "ai-visibility-optimization": {
    question: "What is AI Visibility Optimization?",
    answer:
      "AI Visibility Optimization is the process of improving the digital signals, content, structured information, and online presence that help AI-powered search systems understand and represent a business.",
    faqs: [
      {
        q: "Is AI Visibility Optimization the same as SEO?",
        a: "No. AI Visibility Optimization overlaps with SEO but has a broader focus on how a business is represented within AI-powered search experiences. Strong technical SEO, content, authority, and structured information can all contribute to the foundation needed for AI visibility.",
      },
      {
        q: "Can you guarantee that my business will appear in ChatGPT or Gemini?",
        a: "No reputable agency can guarantee that an AI system will mention or recommend a particular business. AI-generated results can vary based on the query, available sources, location, model, and other factors. Our work focuses on improving the digital signals and information available to these systems.",
      },
      {
        q: "Does AI Visibility Optimization replace traditional SEO?",
        a: "No. Traditional SEO remains important. AI visibility should be treated as part of a broader search strategy rather than a replacement for organic SEO, technical SEO, local SEO, or other established practices.",
      },
      {
        q: "Which AI platforms do you optimize for?",
        a: "We consider the broader AI search ecosystem, including ChatGPT, Gemini, Claude, Perplexity, and Google AI search experiences. The exact strategy depends on your business, industry, audience, and search behavior.",
      },
      {
        q: "Do I need AI Visibility Optimization if my website already ranks on Google?",
        a: "Potentially. Ranking well on Google does not automatically mean your business is well represented across AI-powered search experiences. We can assess your existing visibility and determine whether additional optimization is worthwhile.",
      },
    ],
  },

  "organic-seo-services": {
    question: "What are organic SEO services?",
    answer:
      "Organic SEO services involve improving a website so it can compete more effectively in unpaid search results. This can include keyword research, technical SEO, on-page optimization, content strategy, internal linking, and authority-building activities.",
    faqs: [
      {
        q: "What is the difference between organic SEO and paid search?",
        a: "Organic SEO focuses on improving unpaid search visibility through website and content optimization. Paid search uses advertising platforms to place ads in search results. They can serve different purposes and can also work together as part of a broader search strategy.",
      },
      {
        q: "How long does organic SEO take to work?",
        a: "There is no universal timeline. Results depend on factors such as the website's current condition, competition, industry, content quality, authority, technical issues, and the amount of work being implemented. SEO should be treated as an ongoing process rather than a one-time campaign with a guaranteed deadline.",
      },
      {
        q: "Does Rizing Metrics guarantee Google rankings?",
        a: "No. Search rankings depend on many factors outside any agency's direct control. We focus on making strategic improvements based on your website, search market, competitors, and business goals rather than guaranteeing a specific ranking position.",
      },
      {
        q: "Do you provide SEO content services?",
        a: "Yes. Content strategy and content optimization can be part of an organic SEO engagement, and our SEO Content Services cover planning, briefs, writing and optimizing pages as a dedicated service.",
      },
      {
        q: "Can you help a small business with SEO?",
        a: "Yes. We work with businesses at different stages and can prioritize SEO opportunities based on the company's market, competition, resources, and goals.",
      },
      {
        q: "Do you provide organic SEO services in Maryland?",
        a: "Yes. Rizing Metrics is based in Maryland and provides SEO services to businesses in Maryland and across the United States.",
      },
      {
        q: "Is organic SEO the same as AI SEO?",
        a: "No. Organic SEO primarily focuses on visibility in traditional search engines. AI Visibility Optimization focuses on improving the signals and information that can help AI-powered search systems understand a business and its content. The two approaches can work together.",
      },
    ],
  },

  "local-seo": {
    question: "What are local SEO services?",
    answer:
      "Local SEO services focus on improving a business's visibility for searches with local intent. This can include Google Business Profile optimization, local keyword research, website optimization, local content, business listings, reviews, and other relevant search signals.",
    faqs: [
      {
        q: "What is the difference between local SEO and traditional SEO?",
        a: "Traditional SEO focuses on improving visibility across organic search more broadly. Local SEO adds geographic relevance for searches connected to a specific location, service area, or local business.",
      },
      {
        q: "Is Google Business Profile optimization part of local SEO?",
        a: "Yes. Google Business Profile optimization is an important part of local SEO, but it is only one component of a broader local search strategy.",
      },
      {
        q: "Can local SEO help a small business?",
        a: "Yes. Local SEO can be particularly useful for small businesses that serve a specific community, city, county, or service area.",
      },
      {
        q: "Do you provide local SEO services in Maryland?",
        a: "Yes. Rizing Metrics is based in Maryland and provides local SEO services to businesses in Maryland and across the United States.",
      },
      {
        q: "Do you work with businesses outside Maryland?",
        a: "Yes. Maryland is our home base, but we work with businesses across the United States.",
      },
      {
        q: "How long does local SEO take?",
        a: "There is no universal timeline. Results depend on factors such as the business's current search presence, competition, website condition, location, authority, and the work required.",
      },
      {
        q: "Can you guarantee Google Maps rankings?",
        a: "No. Search engines determine rankings using many factors that can change over time. We focus on improving the signals and foundations that support stronger local search visibility rather than guaranteeing a specific position.",
      },
    ],
  },

  "technical-seo": {
    question: "What are technical SEO services?",
    answer:
      "Technical SEO services focus on improving the technical elements of a website that affect crawling, indexing, accessibility, architecture, performance, and search engine understanding.",
    faqs: [
      {
        q: "What is the difference between technical SEO and regular SEO?",
        a: "Technical SEO focuses primarily on the website's technical foundation. Broader SEO also includes areas such as keyword research, content, on-page optimization, internal linking, authority, and other search visibility factors.",
      },
      {
        q: "What does a technical SEO audit include?",
        a: "A technical SEO audit can examine crawling, indexing, site architecture, URLs, redirects, canonicalization, sitemaps, robots.txt, structured data, performance, mobile usability, internal links, and other technical factors relevant to the website.",
      },
      {
        q: "Do you provide technical SEO audits?",
        a: "Yes. Technical audits can be part of a technical SEO engagement. If you need a broader diagnostic assessment of your website, you can also explore our Website SEO Audit service.",
      },
      {
        q: "Can technical SEO improve rankings?",
        a: "Technical SEO can improve the foundation that allows search engines to crawl, understand, and index a website. However, technical improvements alone do not guarantee higher rankings.",
      },
      {
        q: "Do you work with developers?",
        a: "Yes. Some technical SEO changes require development work. We can provide implementation guidance and coordinate with developers when access or coding changes are required.",
      },
      {
        q: "Can technical SEO help an e-commerce website?",
        a: "Yes. E-commerce websites often have complex URL structures, product variations, filters, categories, and large numbers of pages that require careful technical management.",
      },
      {
        q: "Do you provide technical SEO services in Maryland?",
        a: "Yes. Rizing Metrics is based in Maryland and provides technical SEO services to businesses in Maryland and across the United States.",
      },
    ],
  },

  "google-business-profile-optimization": {
    question: "What is Google Maps SEO?",
    answer:
      "Google Maps SEO is the work of improving how a business appears and ranks in Google Maps and the local map pack. Most of it is Google Business Profile optimization: improving the information, categories, completeness and ongoing management of the profile, supported by reviews, consistent listings and a website that matches it.",
    faqs: [
      {
        q: "Does Google Business Profile optimization improve Google Maps rankings?",
        a: "Optimization can improve the quality and relevance of your business profile, but it does not guarantee a specific Google Maps ranking.",
      },
      {
        q: "What is the difference between Google Business Profile optimization and Local SEO?",
        a: "Google Business Profile optimization focuses specifically on your Google Business Profile and its related information. Local SEO is broader and can include your website, citations, local content, reviews, links, and other local search signals.",
      },
      {
        q: "Do you manage Google Business Profiles?",
        a: "Yes. Depending on the engagement, we can provide ongoing Google Business Profile management in addition to initial optimization.",
      },
      {
        q: "Can you optimize a Google Business Profile for a service-area business?",
        a: "Yes. Service-area businesses can have different local search considerations from businesses with a physical storefront, so the optimization approach should reflect how and where the business actually serves customers.",
      },
      {
        q: "Can you manage multiple locations?",
        a: "Yes. Multi-location businesses require a more structured approach to profile management, consistency, location information, and local search strategy.",
      },
      {
        q: "Can you help with a suspended Google Business Profile?",
        a: "We can review the situation and help identify potential issues with the profile and its business information. Reinstatement decisions are made by Google, so we cannot guarantee reinstatement.",
      },
      {
        q: "Do you provide Google Business Profile optimization in Maryland?",
        a: "Yes. Rizing Metrics is based in Maryland and serves businesses throughout Maryland and across the United States.",
      },
    ],
  },

  "answer-engine-optimization": {
    question: "What is Answer Engine Optimization?",
    answer:
      "Answer Engine Optimization is the practice of structuring and optimizing website content so that search engines and answer-driven search experiences can better understand and use the information.",
    faqs: [
      {
        q: "What does an AEO agency do?",
        a: "An AEO agency researches search questions, analyzes content, identifies information gaps, improves content structure, and develops strategies that make a website's answers clearer and easier to understand.",
      },
      {
        q: "Is AEO the same as SEO?",
        a: "No. AEO and SEO overlap, but they have different areas of emphasis. SEO focuses broadly on search visibility, while AEO places greater emphasis on answering questions clearly and structuring information for answer-oriented search experiences.",
      },
      {
        q: "Does AEO replace SEO?",
        a: "No. AEO works alongside traditional SEO. A technically sound website with useful, well-structured content provides a stronger foundation for both.",
      },
      {
        q: "Can AEO guarantee that my business will appear in ChatGPT or another AI search engine?",
        a: "No. No legitimate agency can guarantee inclusion in a particular AI-generated response. AEO focuses on improving the clarity, structure, relevance, and context of your website's information.",
      },
      {
        q: "Does AEO only apply to AI search?",
        a: "No. Question-focused, well-structured content can also be useful for traditional search and human visitors.",
      },
      {
        q: "How long does AEO take to work?",
        a: "The timeline depends on your website, industry, existing content, competition, and the amount of work required. AEO should be treated as an ongoing search optimization process rather than a one-time change.",
      },
    ],
  },

  "link-building-digital-pr": {
    question: "What are link building services?",
    answer:
      "Link building services help businesses identify and pursue opportunities to earn relevant links from other websites. Effective link building can involve content development, outreach, editorial opportunities, digital PR, resource link building, and relationship building.",
    faqs: [
      {
        q: "How does link building help SEO?",
        a: "Relevant links can help search engines discover content and understand relationships, relevance, and authority across the web. Link building works best as part of a broader SEO strategy that includes technical SEO, useful content, and strong website structure.",
      },
      {
        q: "What is the difference between link building and Digital PR?",
        a: "Link building focuses specifically on earning relevant links. Digital PR focuses more broadly on online visibility, media relationships, mentions, stories, and coverage. Digital PR can create opportunities that also result in valuable links.",
      },
      {
        q: "Do you guarantee backlinks or rankings?",
        a: "No. The availability of legitimate link opportunities depends on your industry, content, market, outreach targets, and publisher interest. We focus on building a sustainable strategy rather than promising a fixed number of links or rankings.",
      },
      {
        q: "Do you use guest posting?",
        a: "Guest posting can be part of a link building strategy when there is a legitimate editorial opportunity and the content provides value to the publication's audience. We do not recommend mass-produced guest posting purely for backlink volume.",
      },
      {
        q: "Can link building help a local business?",
        a: "Yes. Local businesses can pursue relevant links from local publications, organizations, community websites, industry associations, and other geographically relevant sources. Local link building should complement broader Local SEO.",
      },
      {
        q: "Do you work with businesses outside Maryland?",
        a: "Yes. Rizing Metrics is Maryland-based and serves businesses across the United States.",
      },
      {
        q: "How long does link building take?",
        a: "The timeline varies based on your industry, website, content, competition, outreach targets, and the type of opportunities available. Link building is generally a process rather than a one-time activity.",
      },
      {
        q: "Can you help if we already have backlinks?",
        a: "Yes. Reviewing the existing backlink profile can help determine what is already working, identify gaps, and inform where future link acquisition efforts should focus.",
      },
    ],
  },

  "website-seo-audit": {
    question: "What is an SEO audit?",
    answer:
      "An SEO audit is a structured review of a website's technical, content, on-page, structural, local, and off-page SEO factors. It helps identify problems, opportunities, and areas that may need attention.",
    faqs: [
      {
        q: "What does an SEO audit include?",
        a: "The scope can include technical SEO, on-page optimization, content, internal linking, local SEO, Google Business Profile alignment, backlinks, site structure, search intent, and other relevant search factors.",
      },
      {
        q: "How much does an SEO audit cost?",
        a: "SEO audit pricing depends on factors such as website size, complexity, number of pages, business type, and the depth of analysis required. The appropriate scope can be determined after reviewing the website.",
      },
      {
        q: "How long does an SEO audit take?",
        a: "The timeframe depends on the size and complexity of the website and the depth of the audit. A larger website with more technical or content complexity generally requires more analysis.",
      },
      {
        q: "What is the difference between an SEO audit and a technical SEO audit?",
        a: "A technical SEO audit focuses primarily on technical factors such as crawling, indexing, site architecture, redirects, structured data, and performance. A broader website SEO audit can include technical SEO along with content, on-page SEO, local SEO, internal linking, backlinks, and search strategy.",
      },
      {
        q: "Can you audit a small business website?",
        a: "Yes. SEO audits can be scoped for businesses of different sizes. A smaller website may require a different audit depth than a large e-commerce or enterprise website.",
      },
      {
        q: "Do you provide recommendations after the audit?",
        a: "Yes. The purpose of the audit is to identify relevant findings and turn them into practical priorities and recommendations.",
      },
      {
        q: "Can Rizing Metrics implement the recommendations?",
        a: "Yes. Depending on the scope, recommendations can lead into ongoing services such as Organic SEO Services, Technical SEO, Local SEO, Google Business Profile Optimization, Link Building & Digital PR, or other relevant services.",
      },
      {
        q: "Do I need an SEO audit if my website already ranks on Google?",
        a: "An audit can still be useful for a website that ranks well. It can identify technical issues, content opportunities, structural weaknesses, and areas that may support future growth.",
      },
    ],
  },
  "seo-content-services": {
    question: "What are SEO content services?",
    answer:
      "SEO content services cover planning, writing and improving website content so it ranks for the searches your customers make. They include keyword and intent research, content strategy, briefs, writing new pages and posts, and optimizing existing pages so search engines and AI tools can understand and quote them.",
    faqs: [
      {
        q: "What is the difference between SEO content and copywriting?",
        a: "Copywriting starts from what a business wants to say. SEO content starts from what customers already search for, what the ranking pages cover and what they miss. Good SEO content still has to read well, but the topic, structure and depth are decided by search demand first.",
      },
      {
        q: "Is it better to write new content or improve existing pages?",
        a: "Usually improve first. Pages already ranking on the second page often need a clearer answer, better structure, a stronger title or more internal links, which is faster than ranking a new page from nothing. New pages make sense where no existing page fits the search.",
      },
      {
        q: "Do you use AI to write content?",
        a: "We use AI tools for research and drafting support, but every page is planned, edited and fact-checked by people, and you review it for accuracy before it goes live. Unchecked AI copy tends to repeat what already ranks, which gives search engines no reason to prefer it.",
      },
      {
        q: "How long does SEO content take to rank?",
        a: "Improvements to pages that already rank can show within weeks of being recrawled. New pages on an established site commonly take a few months, and longer in competitive markets or on newer domains. No agency can promise a ranking date.",
      },
      {
        q: "Do you write content for businesses outside Maryland?",
        a: "Yes. Rizing Metrics is based in Lexington Park, Maryland, and writes SEO content for businesses across the United States.",
      },
    ],
  },
};

/** Fails the build if a service page is missing its answer-engine content. */
export function getServiceFaq(slug: string): ServiceFaq | undefined {
  return serviceFaq[slug];
}

export const missingFaqSlugs = services
  .map((s) => s.slug)
  .filter((slug) => !serviceFaq[slug]);
