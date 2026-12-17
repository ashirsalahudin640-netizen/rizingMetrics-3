export const SITE = "https://www.rizingmetrics.com";
export const AUDIT_URL = "https://www.mygrowthos.ai/";

export const business = {
  phone: "+1 240-332-1637",
  phoneHref: "tel:+12403321637",
  email: "support@rizingmetrics.com",
  whatsappHref: "https://wa.me/18182782822",
  hours: "Monday to Saturday, 8am to 7pm",
  place: "Lexington Park, Maryland 20653",
  social: [
    { label: "LinkedIn", href: "https://www.linkedin.com/company/rizingmetrics/" },
    { label: "Instagram", href: "https://www.instagram.com/rizingmetrics/" },
    { label: "Facebook", href: "https://www.facebook.com/rizingmetrics/" },
  ],
};

const service = (slug: string) => `/services/${slug}`;

export const searches = [
  {
    title: "They search Google.",
    body: "Technical and organic SEO help search engines understand your site, and help your pages compete.",
    link: { label: "See organic SEO", href: service("organic-seo-services") },
  },
  {
    title: "They check the map.",
    body: "Local SEO helps you show up when someone nearby needs exactly what you do.",
    link: { label: "See local SEO", href: service("local-seo") },
  },
  {
    title: "They ask an AI.",
    body: "We work on how ChatGPT, Gemini and Perplexity understand your business before they answer.",
    link: { label: "See AI visibility", href: service("ai-visibility-optimization") },
  },
  {
    title: "We build all three together.",
    body: "AI visibility does not replace SEO. One strategy carries both.",
    link: null,
  },
];

export const services = [
  { name: "AI Visibility", href: service("ai-visibility-optimization"), body: "Improve how AI search tools understand your business, your content and your reputation." },
  { name: "Organic SEO", href: service("organic-seo-services"), body: "Search intent, on-page work, internal links and authority, built up together." },
  { name: "Local SEO", href: service("local-seo"), body: "Be visible when customers look for a business like yours in a specific place." },
  { name: "Technical SEO", href: service("technical-seo"), body: "Fix the foundation that lets search engines crawl, understand and index your site." },
  { name: "Google Maps SEO", href: service("google-business-profile-optimization"), body: "An accurate, complete Business Profile that matches how people search locally." },
  { name: "Answer Engines", href: service("answer-engine-optimization"), body: "Content shaped around real questions, so answer systems can quote it clearly." },
  { name: "Links and PR", href: service("link-building-digital-pr"), body: "Editorial links, outreach and media relationships that earn relevant authority." },
  { name: "SEO Audit", href: service("website-seo-audit"), body: "Technical, content, local and off-page issues, turned into a clear order of work." },
  { name: "SEO Content", href: service("seo-content-services"), body: "Service pages and articles that answer what your customers type in." },
];

export const steps = [
  { title: "Understand", body: "We look at your business, customers, market and competitors first. Every recommendation needs a reason." },
  { title: "Prioritize", body: "Tools flag hundreds of issues. We work on the few that matter most to your business." },
  { title: "Build", body: "Technical SEO, content, local signals and authority come before any surface-level metric." },
  { title: "Improve", body: "Search is never finished. We test, read the data and decide what moves next." },
];

export const checks = [
  { label: "AI visibility", start: 35, name: "AI Visibility Optimization", href: service("ai-visibility-optimization") },
  { label: "On-page", start: 60, name: "Organic SEO", href: service("organic-seo-services") },
  { label: "Speed", start: 75, name: "a Website SEO Audit", href: service("website-seo-audit") },
  { label: "Local", start: 50, name: "Local SEO", href: service("local-seo") },
  { label: "Technical", start: 65, name: "Technical SEO", href: service("technical-seo") },
];

export type Plan = {
  name: string;
  tagline: string;
  monthly: number | null;
  yearly: number | null;
  features: string[];
  cta: string;
};

// Home page summary. Figures match lib/plans.ts, which /pricing reads in full. Growth Elite has no public price.
export const plans: Plan[] = [
  {
    name: "Starter Growth",
    tagline: "Get found, trusted and chosen on Google.",
    monthly: 257,
    yearly: 2467,
    features: ["GrowthOS dashboard", "Business Profile and monthly posts", "Review requests", "3 premium audit reports a month"],
    cta: "Choose Starter",
  },
  {
    name: "Growth Pro",
    tagline: "Outrank competitors and turn visitors into calls.",
    monthly: 425,
    yearly: 4080,
    features: ["Full on-page and technical SEO", "AI search visibility work", "Competitor tracking", "10 premium audit reports a month"],
    cta: "Choose Pro",
  },
  {
    name: "Growth Elite",
    tagline: "All in, with your own account manager.",
    monthly: null,
    yearly: null,
    features: ["AI voice and conversion agents", "CRM automation", "Call tracking", "Monthly strategy meeting"],
    cta: "Ask about Elite",
  },
];

export const faqs = [
  { q: "Does SEO guarantee rankings?", a: "No reputable SEO strategy should guarantee a specific ranking. Visibility depends on competition, website quality, search intent, authority, location and ongoing changes in search systems." },
  { q: "Is AI SEO replacing traditional SEO?", a: "No. Traditional SEO remains an important part of search visibility. AI-powered search adds new ways for people to discover and evaluate information, so businesses can benefit from addressing both." },
  { q: "What does an AI SEO agency do?", a: "It combines traditional SEO with strategies for visibility across AI-powered search: technical SEO, content structure, entity clarity, digital authority, local search and AI visibility analysis." },
  { q: "Do you only work with Maryland businesses?", a: "No. Rizing Metrics is based in Maryland and serves businesses across the United States." },
  { q: "Can you help a local business?", a: "Yes. Local SEO and Google Business Profile Optimization can help businesses improve their presence across location-based search and Google Maps." },
  { q: "How do I know which service I need?", a: "It depends on your website, search visibility, business model, market and goals. The Rizing AI Audit is a useful starting point, or contact us directly to discuss your situation." },
];
