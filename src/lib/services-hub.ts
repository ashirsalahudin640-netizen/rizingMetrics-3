// Copy for /services, carried over unchanged from rizing-design-2.

/** Pitches each service to a visitor comparing all nine. */
export const hubCopy: Record<string, { tagline: string; paragraphs: string[]; cta: string }> = {
  "ai-visibility-optimization": {
    tagline: "Help your business become more visible across AI-powered search.",
    paragraphs: [
      "AI-powered search is changing how people discover information, brands, products, and services. AI Visibility Optimization focuses on the signals that help AI-powered search systems better understand your business, content, expertise, and digital presence.",
      "We look at entity clarity, content, brand signals, digital sources, authority, and other factors that can influence how your business is understood across modern search experiences.",
    ],
    cta: "Explore AI Visibility Optimization",
  },
  "organic-seo-services": {
    tagline: "Build stronger visibility in traditional organic search.",
    paragraphs: [
      "Our Organic SEO Services focus on improving the areas that influence your website's organic search performance. This includes keyword research, search intent, on-page SEO, content strategy, internal linking, technical foundations, and off-page authority.",
      "The goal is to build a search presence around relevant topics and the needs of your customers rather than chasing isolated keywords.",
    ],
    cta: "Explore Organic SEO Services",
  },
  "local-seo": {
    tagline: "Improve how your business appears in location-based searches.",
    paragraphs: [
      "If customers search for businesses, services, or products in a specific area, Local SEO can help strengthen your presence in local search.",
      "We work on local search signals, location-focused content, business information, local relevance, Google Maps visibility, and other factors that support local discovery.",
    ],
    cta: "Explore Local SEO",
  },
  "technical-seo": {
    tagline: "Strengthen the technical foundation behind your search visibility.",
    paragraphs: [
      "Search engines need to be able to crawl, understand, and index your website properly.",
      "Our Technical SEO Services address areas such as website architecture, crawlability, indexing, redirects, canonicalization, XML sitemaps, structured data, mobile performance, rendering, and technical site issues.",
      "We prioritize problems based on their potential impact rather than simply producing a long list of technical recommendations.",
    ],
    cta: "Explore Technical SEO",
  },
  "google-business-profile-optimization": {
    tagline: "Make your business information clearer and more useful in local search.",
    paragraphs: [
      "Your Google Business Profile is an important part of how customers discover local businesses through Google Search and Google Maps.",
      "Our Google Business Profile Optimization service focuses on profile information, categories, services, business descriptions, visual content, reviews, attributes, completeness, and alignment with your wider local SEO strategy.",
    ],
    cta: "Explore Google Business Profile Optimization",
  },
  "answer-engine-optimization": {
    tagline: "Structure information so search and answer engines can understand it more clearly.",
    paragraphs: [
      "People increasingly expect search experiences to provide direct answers rather than simply returning a list of websites.",
      "Answer Engine Optimization focuses on making your content clearer, more useful, and easier for search and answer systems to interpret. This includes question research, content structure, search intent, entity clarity, topical coverage, internal linking, and structured content.",
    ],
    cta: "Explore Answer Engine Optimization",
  },
  "link-building-digital-pr": {
    tagline: "Build relevant authority through links, mentions, and digital relationships.",
    paragraphs: [
      "Strong content is only part of an effective SEO strategy. External references and relevant links can help strengthen your website's authority and connect your business with trusted sources in your industry.",
      "Our Link Building & Digital PR approach focuses on relevant opportunities, editorial links, outreach, media relationships, digital PR, and long-term authority rather than chasing backlink volume.",
    ],
    cta: "Explore Link Building & Digital PR",
  },
  "website-seo-audit": {
    tagline: "Find the problems and opportunities that are affecting your search performance.",
    paragraphs: [
      "Sometimes the first step is understanding what is actually happening.",
      "Our Website SEO Audit examines technical SEO, on-page optimization, content, internal linking, local search signals, Google Business Profile considerations, and off-page factors to identify problems and opportunities.",
      "You receive clear priorities rather than a generic checklist of SEO issues.",
    ],
    cta: "Explore Website SEO Audit",
  },
  "seo-content-services": {
    tagline: "Plan, write and improve the pages your customers are searching for.",
    paragraphs: [
      "Our SEO Content Services cover keyword and intent research, content strategy, briefs, new service pages and articles, and optimization of the pages you already have.",
      "Content is written in clear, self-contained answers so it can rank on Google and be quoted by AI search tools.",
    ],
    cta: "Explore SEO Content Services",
  },
};

export const combos = [
  {
    parts: [
      { label: "Organic SEO", href: "/services/organic-seo-services" },
      { label: "Technical SEO", href: "/services/technical-seo" },
    ],
    desc: "Build and optimize the content while strengthening the technical foundation underneath it.",
  },
  {
    parts: [
      { label: "Local SEO", href: "/services/local-seo" },
      { label: "Google Business Profile Optimization", href: "/services/google-business-profile-optimization" },
    ],
    desc: "Improve your wider local search presence while making your Google Business Profile more complete and relevant.",
  },
  {
    parts: [
      { label: "Organic SEO", href: "/services/organic-seo-services" },
      { label: "Link Building & Digital PR", href: "/services/link-building-digital-pr" },
    ],
    desc: "Create useful content and strengthen its authority through relevant external references and digital PR.",
  },
  {
    parts: [
      { label: "SEO", href: null },
      { label: "AI Visibility Optimization", href: "/services/ai-visibility-optimization" },
      { label: "AEO", href: "/services/answer-engine-optimization" },
    ],
    desc: "Build a stronger search foundation while improving how your business and information are structured for modern AI-powered search experiences.",
  },
];

export const approach = [
  {
    title: "We Start With the Business, Not Just the Keywords",
    desc: "Keywords matter, but they are not the whole strategy. Before recommending changes, we want to understand what your business offers, who you serve, how customers search, what your website currently communicates, and where the biggest opportunities are.",
  },
  {
    title: "We Prioritize What Matters",
    desc: "SEO tools can identify hundreds of potential issues. That does not mean every issue deserves the same level of attention. We focus on finding the problems and opportunities that are most relevant to your business and search goals.",
  },
  {
    title: "We Connect the Pieces",
    desc: "Technical SEO, content, local search, authority, and AI visibility should not operate in isolated silos. We look at how these areas interact so your search strategy has a clear direction.",
  },
  {
    title: "We Do Not Chase Shortcuts",
    desc: "We do not build strategies around keyword stuffing, artificial claims, low-quality links, fabricated business information, or tactics designed only to manipulate search metrics. The objective is to build a search presence that makes sense for your business and your customers.",
  },
];

export const whoWeWorkWith = [
  {
    title: "Local Businesses",
    desc: "Improve visibility across local search, Google Maps, and location-based searches.",
  },
  {
    title: "Professional Services",
    desc: "Build a stronger organic presence around the services, expertise, and questions your potential customers are researching.",
  },
  {
    title: "B2B Businesses",
    desc: "Create search visibility around products, solutions, industries, and commercial search intent.",
  },
  {
    title: "E-commerce Businesses",
    desc: "Improve the technical, content, category, and product foundations that support organic discovery.",
  },
  {
    title: "SaaS and Technology Companies",
    desc: "Build search visibility around products, use cases, industry topics, and customer problems.",
  },
  {
    title: "National Businesses",
    desc: "Develop broader search strategies for businesses targeting customers across multiple markets in the United States.",
  },
];

export const whyRizingMetrics = [
  {
    title: "A Broader View of Search",
    desc: "We look beyond traditional rankings and consider organic search, local visibility, AI-powered search, content, technical foundations, and digital authority.",
  },
  {
    title: "Strategy Before Tactics",
    desc: "We do not recommend a tactic simply because a tool identifies an opportunity. We consider the business context first.",
  },
  {
    title: "Clear Priorities",
    desc: "You should understand what needs attention, why it matters, and what should happen next.",
  },
  {
    title: "Human Evaluation",
    desc: "SEO tools provide useful data, but tools do not understand your business on their own. We use data as a starting point and apply human judgment to the strategy.",
  },
  {
    title: "Built for Modern Search",
    desc: "Search continues to evolve. Our approach accounts for both established SEO principles and newer search experiences powered by AI.",
  },
];

export const faqs = [
  {
    q: "What SEO services does Rizing Metrics offer?",
    a: "Rizing Metrics offers AI Visibility Optimization, Organic SEO Services, Local SEO, Technical SEO, Google Business Profile Optimization, Answer Engine Optimization, Link Building & Digital PR, Website SEO Audit and SEO Content services.",
  },
  {
    q: "Does Rizing Metrics only work with businesses in Maryland?",
    a: "No. Rizing Metrics is based in Maryland and serves businesses across the United States.",
  },
  {
    q: "Do I need all of your SEO services?",
    a: "No. The right services depend on your website, business model, market, and current search visibility. Some businesses may need a focused service, while others may benefit from a broader SEO strategy.",
  },
  {
    q: "What is the difference between SEO and AI Visibility Optimization?",
    a: "Traditional SEO focuses heavily on improving visibility across search engines and organic search results. AI Visibility Optimization focuses more broadly on how a business, its content, and its digital signals are understood across AI-powered search experiences. The two approaches can work together.",
  },
  {
    q: "Can you help with local SEO and Google Business Profile optimization?",
    a: "Yes. Local SEO covers the broader local search strategy, while Google Business Profile Optimization focuses specifically on improving the business profile and its alignment with local search.",
  },
  {
    q: "Do you offer SEO audits?",
    a: "Yes. Our Website SEO Audit service examines technical, content, on-page, local, internal linking, and off-page areas to identify problems and opportunities.",
  },
  {
    q: "Can you implement the recommendations from an SEO audit?",
    a: "Depending on the scope of the project, Rizing Metrics can help implement SEO recommendations through the relevant services.",
  },
];
