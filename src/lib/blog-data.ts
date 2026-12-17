export type Category = "Technical SEO" | "Content Strategy" | "Link Building" | "Local SEO" | "Case Study" | "Industry News" | "AI Visibility" | "AEO & GEO" | "Web Development";

export interface BlogPost {
  slug: string;
  title: string;
  excerpt: string;
  category: Category;
  author: string;
  authorRole: string;
  authorInitials: string;
  date: string;
  readTime: string;
  cover: string;
  featured?: boolean;
  /**
   * Real article content. Posts without a body fall back to a shared template
   * in Article.tsx, which renders near-identical copy across every such post -
   * duplicate content across URLs. Every post needs its own body.
   */
  body?: ArticleSection[];
  /**
   * Explicit SEO title. When set it is used verbatim and the sitewide
   * "%s | Rizing Metrics" template is bypassed, so a title written to a
   * 60-char budget is not pushed over it by the brand suffix.
   */
  metaTitle?: string;
  /** Explicit meta description, used instead of a clamped excerpt. */
  metaDescription?: string;
}

export interface ArticleSection {
  type: "h2" | "h3" | "p" | "ul" | "tip" | "stat-row" | "table" | "image" | "code";
  /**
   * For `code`, a preformatted string rendered verbatim (line breaks kept,
   * no link parsing), e.g. a sample file.
   * For `table`, the first row is the header.
   * For `image`, `[src, alt, caption?]` — alt is required, since an article
   * figure that carries a finding is unreadable to a screen reader and
   * invisible to search without it.
   */
  content: string | string[] | string[][];
}

export interface FullPost extends BlogPost {
  body: ArticleSection[];
}

export const posts: BlogPost[] = [
  {
    slug: "moving-off-wix-or-squarespace-via-wordpress-development",
    metaTitle: "Moving Off Wix or Squarespace to WordPress: SEO Guide",
    metaDescription:
      "Moving off Wix or Squarespace via WordPress development: when it makes sense, how to keep your rankings, redirects, launch checks and recovery. Plan your move.",
    title: "Moving Off Wix or Squarespace via WordPress Development",
    excerpt:
      "Outgrowing Wix or Squarespace is common, and moving to WordPress does not have to cost you rankings. Here is when to move, how to capture your content, map redirects, launch safely and read the first 90 days.",
    category: "Web Development",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 11, 2026",
    readTime: "10 min read",
    cover: "/images/moving-off-wix-or-squarespace-via-wordpress-development.jpg",
    featured: true,
  },
  {
    slug: "is-custom-wordpress-development-worth-it-in-2027",
    metaTitle: "Is Custom WordPress Development Still Worth It in 2027?",
    metaDescription:
      "Is custom WordPress development still worth it in 2027? See when it pays off, when a theme is enough, and how it affects SEO. Get an honest view.",
    title: "Is Custom WordPress Development Still Worth It in 2027?",
    excerpt:
      "WordPress is not going anywhere, but custom work is not right for every site. Here is when it earns its cost, when a good theme wins, and how the choice affects search visibility.",
    category: "Web Development",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 11, 2026",
    readTime: "10 min read",
    cover: "/images/is-custom-wordpress-development-worth-it-in-2027.jpg",
  },
  {
    slug: "migrating-to-shopify-without-losing-rankings",
    metaTitle: "Shopify Migration SEO: Keep Your Rankings | Rizing Metrics",
    metaDescription:
      "Moving to Shopify without losing rankings: what changes, how to build the redirect map, launch-day checks and what recovery looks like. Plan your move.",
    title: "Migrating to Shopify Without Losing Your Rankings",
    excerpt:
      "A move to Shopify changes your URLs, and that is where rankings are lost. Here is how to record your current site, build a one-hop redirect map, carry over content, test the launch and read the first 90 days.",
    category: "Technical SEO",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 11, 2026",
    readTime: "10 min read",
    cover: "/images/migrating-to-shopify-without-losing-rankings.jpg",
  },
  {
    slug: "custom-shopify-development-worth-it",
    metaTitle: "Is Custom Shopify Development Worth It for Your Store?",
    metaDescription:
      "Is custom Shopify development worth it? See when a tailored build pays off, when a theme and apps are enough, and how it affects SEO. Get an honest view.",
    title: "Is Custom Shopify Development Worth It for Your Store?",
    excerpt:
      "Custom Shopify work pays off when a clear limitation costs more than the build. Here is what it includes, the signs you need it, the signs you do not, and how it affects SEO.",
    category: "Web Development",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 9, 2026",
    readTime: "11 min read",
    cover: "/images/custom-shopify-development-worth-it.jpg",
    featured: true,
  },
  {
    slug: "seo-problems-in-react-development",
    metaTitle: "SEO Problems in React Development (and How to Avoid Them)",
    metaDescription:
      "Common SEO problems in React development, from JavaScript-only content to duplicate titles and soft 404s, and how to avoid each one. Get a site check.",
    title: "SEO Problems in React Development (How to Avoid Them)",
    excerpt:
      "A React site can look perfect and still be hard to find. Here are the SEO problems we see most, how to check for each one, and how to avoid them before launch.",
    category: "Technical SEO",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 9, 2026",
    readTime: "11 min read",
    cover: "/images/seo-problems-in-react-development.jpg",
  },
  {
    slug: "mistakes-that-slow-down-react-development",
    metaTitle: "7 Mistakes That Slow Down React Development",
    metaDescription:
      "Seven common mistakes that slow down React development, from unclear scope to skipped tests and poor rendering choices, and how to fix each one.",
    title: "7 Mistakes That Slow Down React Development",
    excerpt:
      "React projects rarely slow down because of React. Here are seven ordinary mistakes, from vague scope to skipped tests and late performance work, and what to do instead.",
    category: "Web Development",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 9, 2026",
    readTime: "10 min read",
    cover: "/images/mistakes-that-slow-down-react-development.jpg",
  },
  {
    slug: "is-react-development-still-worth-it-in-2027",
    metaTitle: "Is React Development Still Worth It in 2027?",
    metaDescription:
      "Is React development still worth it in 2027? See when React pays off, when a simpler build wins, and how React affects SEO. Get an honest recommendation.",
    title: "Is React Development Still Worth It in 2027?",
    excerpt:
      "React is not dying, but it is not right for every project. Here is when React earns its cost in 2027, when a simpler build wins, and how the choice affects search visibility.",
    category: "Web Development",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 9, 2026",
    readTime: "11 min read",
    cover: "/images/is-react-development-still-worth-it-in-2027.jpg",
  },
  {
    slug: "mobile-first-ecommerce-development-essential-guide",
    metaTitle: "Mobile-First E-Commerce Development: Essential Guide",
    metaDescription:
      "Mobile-first e-commerce development explained: design for thumbs, speed up pages, simplify checkout and keep mobile content crawlable. A practical guide.",
    title: "Mobile-First E-Commerce Development: An Essential Guide",
    excerpt:
      "Most shoppers meet your store on a phone. Here is how to build for mobile first: content parity, thumb-friendly design, fast pages, short checkout and real-device testing.",
    category: "Web Development",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 8, 2026",
    readTime: "12 min read",
    cover: "/images/mobile-first-ecommerce-wireframe-sketch.jpg",
  },
  {
    slug: "seo-friendly-ecommerce-development-technical-guide",
    metaTitle: "SEO-Friendly E-Commerce Development: Technical Guide",
    metaDescription:
      "A technical guide to SEO-friendly e-commerce development: site architecture, filters, variants, schema, speed and migrations, so your store can be found.",
    title: "SEO-Friendly E-Commerce Development: A Technical Guide",
    excerpt:
      "Most store SEO problems are build problems. Here is how to plan architecture, filters, variants, structured data, speed and migrations so search works from day one.",
    category: "Technical SEO",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 8, 2026",
    readTime: "13 min read",
    cover: "/images/seo-friendly-ecommerce-development-technical-guide.jpg",
  },
  {
    slug: "custom-vs-shopify-ecommerce-development",
    metaTitle: "Custom vs. Shopify E-Commerce Development: What Fits?",
    metaDescription:
      "Custom vs. Shopify e-commerce development: compare cost, speed, flexibility and SEO to decide which fits your store, and when a hybrid makes sense.",
    title: "Custom vs. Shopify E-Commerce Development: What Fits Your Store?",
    excerpt:
      "Shopify suits most stores, and a custom build suits a few. Here is how to compare cost, speed, flexibility and search impact, and the questions that settle the choice.",
    category: "Web Development",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 8, 2026",
    readTime: "11 min read",
    cover: "/images/custom-vs-shopify-ecommerce-development.jpg",
  },
  {
    slug: "when-your-app-needs-custom-aws-development",
    metaTitle: "When Your App Needs Custom AWS Development",
    metaDescription:
      "Slow under load, rising bills, risky releases? Learn the signs your app needs custom AWS development, and when a standard setup is still enough.",
    title: "When Your App Actually Needs Custom AWS Development",
    excerpt:
      "Not every app needs bespoke cloud engineering. Here are the signs yours has outgrown a standard setup, when it has not, and what a well-run AWS project involves.",
    category: "Web Development",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 8, 2026",
    readTime: "10 min read",
    cover: "/images/when-your-app-needs-custom-aws-development.jpg",
  },
  {
    slug: "why-startups-choose-aws-development-for-scale",
    metaTitle: "Why Startups Choose AWS Development for Scale",
    metaDescription:
      "Why do startups choose AWS development for scale? Learn how AWS supports growth, where it goes wrong, and how to set it up without overspending.",
    title: "Why Startups Choose AWS Development for Scale",
    excerpt:
      "AWS lets a small team start light, pay for what it uses and grow without rebuilding. Here is why startups pick it, where setups go wrong, and how to keep it simple and affordable.",
    category: "Web Development",
    author: "Rizing Metrics Team",
    authorRole: "Editorial Team",
    authorInitials: "RM",
    date: "December 8, 2026",
    readTime: "10 min read",
    cover: "/images/why-startups-choose-aws-development-for-scale.jpg",
  },
  {
    slug: "local-seo-agency-worth-it-one-location-business",
    metaTitle: "Is a Local SEO Agency Worth It for One Location?",
    metaDescription:
      "A local SEO agency can pay off for a one-location business, but not always. Here’s how to tell if it’s worth it, and what to look for before you hire.",
    title: "Is Hiring a Local SEO Agency Worth It for a One-Location Business?",
    excerpt:
      "Sometimes yes, sometimes no. Here is what a local SEO agency does for a single location, what you can handle yourself, and the questions to ask before you hire anyone.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "December 8, 2026",
    readTime: "11 min read",
    cover: "/images/local-seo-agency-worth-it-one-location-business.jpg",
  },
  {
    slug: "local-business-listing-optimization-apple-maps-bing-ai",
    metaTitle: "Local Business Listing Optimization: Apple Maps, Bing & AI",
    metaDescription:
      "Learn how local business listing optimization helps customers find you on Apple Maps, Bing, and AI tools, with a practical checklist you can start today.",
    title: "Local Business Listing Optimization: Getting Found on Apple Maps, Bing, and AI Tools",
    excerpt:
      "Google Business Profile is no longer the whole picture. Here is how to claim and strengthen your Apple Maps and Bing listings, how AI tools find local businesses, and a checklist to start today.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "December 8, 2026",
    readTime: "12 min read",
    cover: "/images/local-business-listing-optimization-apple-maps-bing-ai.jpg",
  },
  {
    slug: "block-ai-training-bots-vs-ai-search-crawlers",
    metaTitle: "Block AI Training Bots or AI Search Crawlers? What to Know",
    metaDescription:
      "Learn the difference between blocking AI training bots and AI search crawlers, what each choice does to your visibility, and how to set up robots.txt.",
    title: "Blocking AI Training Bots vs. Blocking AI Search Crawlers",
    excerpt:
      "Blocking the wrong AI bot can quietly remove your business from AI answers. Here is the difference between training bots and search crawlers, what each block costs, and how to set up robots.txt.",
    category: "Technical SEO",
    author: "Oliver Bennett",
    authorRole: "Head of Technical SEO",
    authorInitials: "OB",
    date: "December 8, 2026",
    readTime: "12 min read",
    cover: "/images/block-ai-training-bots-vs-ai-search-crawlers.jpg",
  },
  {
    slug: "search-console-generative-ai-performance-report",
    metaTitle: "How to Read the Search Console Generative AI Report",
    metaDescription:
      "Search Console now shows AI clicks, CTR, and impression share. Here’s how to read the Generative AI performance report, avoid traps, and use the data.",
    title: "How to Read Google Search Console’s New Generative AI Performance Report",
    excerpt:
      "Search Console now reports AI impressions, clicks, click-through rate and impression share. Here is what each metric means, a step-by-step way to read them, and the traps that make good results look bad.",
    category: "AI Visibility",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "December 3, 2026",
    readTime: "13 min read",
    cover: "/images/search-console-generative-ai-performance-report.jpg",
    featured: true,
  },
  {
    slug: "ai-overviews-local-search-what-replaces-the-click",
    metaTitle: "AI Overviews & Local Search: What Replaces the Click",
    metaDescription:
      "AI Overviews appeared on 68% of local queries in one study, but it depends on the query. See what that means and what replaces the click for local businesses.",
    title: "AI Overviews Now Show Up on 68% of Local Searches, Here’s What Replaces the Click",
    excerpt:
      "The 68% figure is real, but it averages very different kinds of searches. Here is what it measures, where the map pack still wins, and what is replacing the click for local businesses.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "December 3, 2026",
    readTime: "12 min read",
    cover: "/images/ai-overviews-local-search-what-replaces-the-click.jpg",
  },
  {
    slug: "ai-local-business-recommendations-differ",
    metaTitle: "Why ChatGPT and Gemini Recommend Different Local Businesses",
    metaDescription:
      "AI local business recommendations rarely match across ChatGPT, Gemini, and Perplexity. See the research, why it happens, and what to do about it.",
    title: "Why ChatGPT, Gemini, and Perplexity Rarely Recommend the Same Local Business",
    excerpt:
      "Ask three AI assistants for the best local provider and you get three different lists. Here is what the research shows, why the tools disagree, and how a local business can show up across all of them.",
    category: "AEO & GEO",
    author: "Sophie Clarke",
    authorRole: "AEO & GEO Specialist",
    authorInitials: "SC",
    date: "December 3, 2026",
    readTime: "12 min read",
    cover: "/images/ai-local-business-recommendations-differ.jpg",
  },
  {
    slug: "scaled-content-policy-multi-city-service-pages",
    metaTitle: "Multi-City Service Pages vs. Google’s Scaled Content Policy",
    metaDescription:
      "Where does a multi-city service page end and scaled content abuse begin? What Google’s policies say, what to build, and a safe way to scale local pages.",
    title: "Google’s Scaled Content Policy vs. Multi-City Service Pages: Where Is the Line?",
    excerpt:
      "Serving twelve towns does not mean you need twelve near-identical pages. Here is what Google’s spam policies say about city pages, five tests for a page that deserves to exist, and what to build instead.",
    category: "Local SEO",
    author: "Oliver Bennett",
    authorRole: "Head of Technical SEO",
    authorInitials: "OB",
    date: "December 3, 2026",
    readTime: "12 min read",
    cover: "/images/scaled-content-policy-multi-city-service-pages.jpg",
  },
  {
    slug: "is-seo-dead-in-2027",
    metaTitle: "Is SEO Dead in 2027? The Future of Organic Search & AI",
    metaDescription:
      "Is SEO dead in 2027? No, but clicks, rankings, and AI answers are changing fast. See what the data shows and how to adapt. Talk to Rizing Metrics.",
    title: "Is SEO Dead in 2027? The Future of Organic Search and AI",
    excerpt:
      "Google now answers many searches above the links, and more searches end without a click. Here is what the research shows, what Google says, and how to adapt SEO for 2027.",
    category: "AI Visibility",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "December 2, 2026",
    readTime: "12 min read",
    cover: "/images/is-seo-dead-in-2027.jpg",
  },
  {
    slug: "seo-trends-2027",
    metaTitle: "SEO Trends 2027: AI Search, GEO, AEO & the Next Era of SEO",
    metaDescription:
      "SEO trends 2027: how AI search, GEO, AEO, and Google’s changing results will reshape rankings, and what to do about it. Research-backed, no hype.",
    title: "SEO Trends 2027: AI Search, GEO, AEO, and the Next Era of Rankings",
    excerpt:
      "Rankings still matter, but they are no longer the whole scoreboard. Here are the eight SEO trends for 2027 that we see in the research, what Google has confirmed, and what to do about each one.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "December 2, 2026",
    readTime: "13 min read",
    cover: "/images/seo-trends-2027.jpg",
  },
  {
    slug: "december-2026-google-core-update",
    metaTitle: "December 2026 Google Core Update: Changes & SEO Impact",
    metaDescription:
      "Google preannounced its December 2026 core update. Here’s what’s confirmed, what to expect, and how to prepare your SEO. No panic, just a clear plan.",
    title: "December 2026 Google Core Update: Expected Changes and SEO Impact",
    excerpt:
      "Google announced the December 2026 core update before it started. Here is what Google has confirmed, what we expect, how to protect your baseline, and how to read the impact once it ends.",
    category: "Industry News",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "December 2, 2026",
    readTime: "11 min read",
    cover: "/images/december-2026-google-core-update.jpg",
  },
  {
    slug: "local-seo-2027",
    metaTitle: "Local SEO in 2027: Trends, Strategies & Ranking Factors",
    metaDescription:
      "Local SEO in 2027: see the trends, strategies, and ranking factors shaping Google Maps, local packs, and AI search, plus a practical plan to follow.",
    title: "Local SEO in 2027: Trends, Strategies, and Ranking Factors",
    excerpt:
      "Customers still search Google and Maps, but they also ask AI tools and read reviews before they call. Here are the local SEO trends, ranking factors, and strategy we would build for 2027.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "December 2, 2026",
    readTime: "12 min read",
    cover: "/images/local-seo-2027.jpg",
  },
  {
    slug: "what-works-local-search-optimization",
    metaTitle: "What Actually Works in Local Search Optimization Now",
    metaDescription:
      "What actually works in local search optimization right now? We sort Google-documented tactics, tested ones, and myths so you can focus on what pays off.",
    title: "What Actually Works in Local Search Optimization Right Now",
    excerpt:
      "Local SEO has plenty of myths. Here is what Google documents, what independent tests support, what experts rate highly, and what customers care about, so you can focus on what pays off.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "December 2, 2026",
    readTime: "10 min read",
    cover: "/images/what-works-local-search-optimization.jpg",
  },
  {
    slug: "seo-for-healthcare-firms-maryland",
    metaTitle: "SEO Agency for Healthcare Firms in Maryland | Rizing Metrics",
    metaDescription:
      "Rizing Metrics is a Maryland SEO agency for healthcare firms. Get found in Google, Maps, and AI answers with privacy-aware, trust-first SEO. Talk to our team.",
    title: "SEO for Healthcare Firms in Maryland: Get Found Online",
    excerpt:
      "When someone in Maryland has a health concern, they search before they call. Here is how we help healthcare practices get found in Google, Maps and AI answers, with the privacy care and medical accuracy the industry demands.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "November 24, 2026",
    readTime: "9 min read",
    cover: "/images/seo-for-healthcare-firms-maryland.png",
  },
  {
    slug: "ai-content-strategy",
    metaTitle: "AI Content Strategy Guide for 2027 | Rizing Metrics",
    metaDescription:
      "Build an AI content strategy that earns AI search visibility at every funnel stage. Learn what to publish, how to measure it, and where AI search fits.",
    title: "Building a Full-Funnel AI Content Strategy for Search Visibility in 2027",
    excerpt:
      "Buyers now ask ChatGPT, Gemini, Perplexity and Google's AI Mode before they visit a website. Here is how to plan content that is findable early, trustworthy in the middle and decisive at the end of the funnel.",
    category: "Content Strategy",
    author: "Eleanor Hughes",
    authorRole: "Content Strategy Director",
    authorInitials: "EH",
    date: "November 24, 2026",
    readTime: "12 min read",
    cover: "/images/ai-content-strategy.png",
  },
  {
    slug: "ai-search-presence-optimization",
    metaTitle: "AI Search Presence for Local Businesses | Rizing Metrics",
    metaDescription:
      "AI search presence optimization helps local and service-area businesses get named by AI tools. Learn what the data shows and the steps that improve your odds.",
    title: "AI Search Presence Optimization for Local & Service-Area Businesses",
    excerpt:
      "A homeowner with a burst pipe now asks an AI assistant for an emergency plumber and gets two or three names back. Here is how local and service-area businesses make their information accurate and easy for AI tools to recommend.",
    category: "AI Visibility",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "November 24, 2026",
    readTime: "10 min read",
    cover: "/images/ai-search-presence-optimization.png",
  },
  {
    slug: "ai-content-optimization-checklist",
    metaTitle: "AI Content Optimization Checklist | Rizing Metrics",
    metaDescription:
      "Use this AI content optimization checklist to structure pages so AI tools can understand and quote them, with what the research shows and what Google says.",
    title: "AI Content Optimization Checklist: How to Structure Pages So LLMs Quote You",
    excerpt:
      "A practical checklist for structuring pages so AI tools can understand and quote them: answer-first sections, question-led headings, original facts and the technical basics that make a page citable.",
    category: "AEO & GEO",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "November 24, 2026",
    readTime: "11 min read",
    cover: "/images/ai-content-optimization-checklist.png",
  },
  {
    slug: "ai-chatbot-visibility",
    metaTitle: "AI Chatbot Visibility: How to Measure It | Rizing Metrics",
    metaDescription:
      "Learn how to measure AI chatbot visibility across ChatGPT, Gemini, and Perplexity, and how to improve AI brand visibility with a repeatable, honest process.",
    title: "How to Measure and Improve AI Chatbot Visibility Across ChatGPT, Gemini & Perplexity",
    excerpt:
      "Why AI answers vary so much from one run to the next, which visibility metrics are worth tracking, and how to run a prompt test you can trust across ChatGPT, Gemini and Perplexity.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "November 24, 2026",
    readTime: "11 min read",
    cover: "/images/ai-chatbot-visibility.png",
  },
  {
    slug: "ai-citation-brand-mentions-optimization",
    metaTitle: "AI Citation & Brand Mentions Optimization | Rizing Metrics",
    metaDescription:
      "Links alone don't earn AI visibility. Learn AI citation optimization and AI brand mentions optimization: what the research shows and how to build both.",
    title: "AI Citation & Brand Mentions Optimization: Why Links Alone Are No Longer Enough",
    excerpt:
      "Links alone no longer decide AI visibility. Learn the difference between AI citations and brand mentions, what the research shows about each, and how to earn both through genuine, credible work.",
    category: "AI Visibility",
    author: "Lucy Hargreaves",
    authorRole: "Digital PR Manager",
    authorInitials: "LH",
    date: "November 24, 2026",
    readTime: "11 min read",
    cover: "/images/ai-citation-brand-mentions-optimization.png",
  },
  {
    slug: "seo-vs-geo-vs-aeo",
    metaTitle: "SEO vs. GEO vs. AEO: Where to Invest | Rizing Metrics",
    metaDescription:
      "SEO, GEO, and AEO explained: how generative engine optimization and answer engine optimization differ from SEO, what Google says, and where to invest first.",
    title: "SEO vs. GEO vs. AEO: What's the Difference and Where Should You Invest?",
    excerpt:
      "SEO, GEO and AEO share most of their work, even though agencies sell them as separate services. Here is what each term means, what Google says about them, where they genuinely differ and how to decide where to invest.",
    category: "AEO & GEO",
    author: "Sophie Clarke",
    authorRole: "AEO & GEO Specialist",
    authorInitials: "SC",
    date: "November 24, 2026",
    readTime: "12 min read",
    cover: "/images/seo-vs-geo-vs-aeo.png",
  },
  {
    slug: "perplexity-seo-optimization",
    metaTitle: "Perplexity SEO: Become a Cited Source | Rizing Metrics",
    metaDescription:
      "Perplexity SEO optimization explained: how Perplexity finds and cites sources, what the research shows, and practical steps to become a cited source.",
    title: "Perplexity SEO Optimization: How to Become a Cited Source in Answer Engines",
    excerpt:
      "Perplexity shows its sources with every answer, so you can see when you are cited and when you are not. Here is what Perplexity documents, what the research suggests and a practical checklist to become a cited source.",
    category: "AEO & GEO",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "November 24, 2026",
    readTime: "10 min read",
    cover: "/images/perplexity-seo-optimization.png",
  },
  {
    slug: "gemini-search-optimization",
    metaTitle: "Gemini Search Optimization Guide | Rizing Metrics",
    metaDescription:
      "Gemini search optimization explained: how Google's AI finds, evaluates, and recommends brands, what the research shows, and how to improve your visibility.",
    title: "Gemini Search Optimization: How Google's AI Evaluates and Recommends Brands",
    excerpt:
      "Gemini draws on Google's search systems, but Google has not published how the Gemini app picks brands. Here is what is documented, what researchers have observed and a practical checklist to improve your visibility.",
    category: "AEO & GEO",
    author: "Sophie Clarke",
    authorRole: "AEO & GEO Specialist",
    authorInitials: "SC",
    date: "November 24, 2026",
    readTime: "10 min read",
    cover: "/images/gemini-search-optimization.png",
  },
  {
    slug: "get-cited-in-google-ai-overviews",
    metaTitle: "Get Cited in Google AI Overviews | Rizing Metrics",
    metaDescription:
      "Google AI Overviews optimization for citations that appear above organic results: how sources are chosen, what changed in 2026, and how to earn the link.",
    title: "Google AI Overviews Optimization: How to Get Cited Above Organic Results",
    excerpt:
      "AI Overviews appear above organic results and link to the sources they use. Here is how Google chooses those sources, what changed in 2026, and a practical checklist for earning the citation.",
    category: "AEO & GEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "November 24, 2026",
    readTime: "10 min read",
    cover: "/images/get-cited-in-google-ai-overviews.png",
  },
  {
    slug: "chatgpt-seo-optimization",
    metaTitle: "ChatGPT SEO: Rank and Earn Citations | Rizing Metrics",
    metaDescription:
      "ChatGPT SEO optimization explained: how OpenAI search finds and cites sources, what the research shows, and practical steps to earn citations and mentions.",
    title: "ChatGPT SEO Optimization: How to Rank and Earn Citations in OpenAI Search",
    excerpt:
      "ChatGPT does not publish a ranked list of businesses. Here is what OpenAI documents about its search crawlers, what research suggests about which pages get cited and a practical plan to earn citations and mentions.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "November 24, 2026",
    readTime: "10 min read",
    cover: "/images/chatgpt-seo-optimization.png",
  },
  {
    slug: "get-business-recommended-by-chatgpt",
    metaTitle: "How to Get Recommended by ChatGPT | Rizing Metrics",
    metaDescription:
      "A step-by-step guide to getting your business recommended by ChatGPT: audit, fix, build, and measure, with what the research shows and a 90-day plan.",
    title: "How to Get Your Business Recommended by ChatGPT (Step-by-Step Guide)",
    excerpt:
      "Customers now ask ChatGPT who to call. This step-by-step guide covers how to check what it says about your business, fix the sources it reads, build proof and measure progress, with a practical 90-day plan.",
    category: "AI Visibility",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "November 24, 2026",
    readTime: "11 min read",
    cover: "/images/get-business-recommended-by-chatgpt.png",
  },
  {
    slug: "geo-for-junk-removal-companies",
    metaTitle: "GEO for Junk Removal Companies | Rizing Metrics",
    metaDescription:
      "Rizing Metrics helps junk removal companies get found and recommended in ChatGPT, Gemini, Perplexity, and Google AI answers. See how our GEO services work.",
    title: "GEO Optimization Services for Junk Removal Companies",
    excerpt:
      "Homeowners now ask AI assistants who can haul away a couch tomorrow and what it will cost. Here is how GEO makes your junk removal business easy for ChatGPT, Gemini, Perplexity and Google AI to find, understand and recommend.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "November 23, 2026",
    readTime: "10 min read",
    cover: "/images/geo-for-junk-removal-companies.png",
  },
  {
    slug: "local-seo-for-saas-software-companies",
    metaTitle: "Local SEO for SaaS & Software Companies | Rizing Metrics",
    metaDescription:
      "Rizing Metrics is a local SEO agency for SaaS and software companies with offices, local clients, or regional goals. See when it helps and how we do it.",
    title: "Local SEO Agency for SaaS & Software Companies",
    excerpt:
      "Most SaaS marketing advice is about going national. Local SEO matters when your software business has a real-world footprint: an office, local clients, a regional market or a team you are recruiting. Here is who benefits, what the work involves and how it fits your wider search strategy.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "November 23, 2026",
    readTime: "10 min read",
    cover: "/images/local-seo-for-saas-software-companies.png",
  },
  {
    slug: "local-seo-for-junk-removal-companies",
    metaTitle: "Local SEO for Junk Removal Companies | Rizing Metrics",
    metaDescription:
      "Rizing Metrics helps junk removal companies across the USA get more calls with Google Maps, local SEO, service pages, reviews, and AI search. Free audit.",
    title: "Local SEO Services for Junk Removal Companies in the USA | Get More Leads in 2027",
    excerpt:
      "Customers compare a few junk removal companies on the map, read their reviews and call one, often the same day. Here is how local SEO puts your business in front of them through Google Maps, service pages, reviews, local authority and AI search.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "November 23, 2026",
    readTime: "9 min read",
    cover: "/images/local-seo-for-junk-removal-companies.png",
  },
  {
    slug: "how-to-get-recommended-by-ai-search-engines",
    metaTitle: "How to Get Recommended by AI Search Engines in 2027",
    metaDescription:
      "Learn how to get recommended by AI search engines in 2027: crawl access, original content, third-party mentions, local data, and how to measure results.",
    title: "How to Get Recommended by AI Search Engines in 2027",
    excerpt:
      "There is no trick. AI systems recommend businesses they can access, that publish content with real value beyond common knowledge, and that trustworthy third parties describe consistently. Here is what Google's own guide says to do and skip, a five-step plan, and how to measure AI visibility going into 2027.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "November 20, 2026",
    readTime: "13 min read",
    cover: "/images/how-to-get-recommended-by-ai-search-engines.png",
    featured: true,
  },
  {
    slug: "how-to-hire-an-seo-agency",
    metaTitle: "How to Hire an SEO Agency: 12 Questions Before You Sign",
    metaDescription:
      "Learn how to hire an SEO agency with 12 questions on pricing, guarantees, reporting, link building, AI search, and contracts, plus red flags to watch for.",
    title: "How to Hire an SEO Agency: 12 Questions to Ask Before You Sign",
    excerpt:
      "Ask every SEO agency the same 12 questions, in writing, before you sign. The answers show how they work, how they report and whether they will be honest when results are slow. Here is the list, built on Google's own guidance on hiring an SEO, plus the red flags to watch for.",
    category: "Industry News",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "November 19, 2026",
    readTime: "13 min read",
    cover: "/images/how-to-hire-an-seo-agency.png",
    featured: true,
  },
  {
    slug: "seo-vs-ppc-for-local-businesses",
    metaTitle: "SEO vs. PPC for Local Businesses: Which Is Faster?",
    metaDescription:
      "SEO or PPC for a local business? Compare speed, cost per lead, and long-term value using 2026 data, plus when to use each and when to combine both.",
    title: "SEO vs. PPC for Local Businesses: Which Delivers Leads Faster?",
    excerpt:
      "PPC delivers leads faster: ads can generate calls within days, while SEO typically takes months. But PPC stops when you stop paying, SEO keeps working, and for most local businesses the strongest plan uses both in a deliberate order. Here is what the 2026 data says about speed and cost.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "November 19, 2026",
    readTime: "12 min read",
    cover: "/images/seo-vs-ppc-for-local-businesses.png",
    featured: true,
  },
  {
    slug: "google-business-profile-posts-and-updates",
    metaTitle: "Google Business Profile Optimization: Posts & Updates",
    metaDescription:
      "Google Business Profile optimization starts with the right posts and updates. Learn what to publish, how often to post, and what the research really shows.",
    title: "Google Business Profile Posts and Updates: What to Publish and How Often",
    excerpt:
      "Google Business Profile posts are worth publishing, but mainly as a conversion and trust tool, not a ranking lever. Here is what Google says about posts, what the research shows, what to publish for each post type, how often to post, and how to measure results.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "November 19, 2026",
    readTime: "11 min read",
    cover: "/images/google-business-profile-posts-and-updates.png",
  },
  {
    slug: "seo-for-contractors-and-home-service-businesses",
    metaTitle: "SEO for Contractors & Home Service Businesses: US Guide",
    metaDescription:
      "Learn SEO for contractors and home service businesses: Google Business Profile, service pages, reviews, local ads vs SEO, costs, and a realistic timeline.",
    title: "SEO for Contractors and Home Service Businesses: The Complete US Guide",
    excerpt:
      "For most home service businesses, local SEO rests on four pillars: a Google Business Profile that matches how you work, a page for each service and area you really serve, a steady flow of recent reviews, and a website that makes calling easy. Here is how to build each one, what ads cost, and how long SEO takes.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "November 19, 2026",
    readTime: "13 min read",
    cover: "/images/seo-for-contractors-and-home-service-businesses.png",
    featured: true,
  },
  {
    slug: "local-seo-cost",
    metaTitle: "Local SEO Cost in 2027: What Small Businesses Pay",
    metaDescription:
      "How much does local SEO cost per month for a small business? See real survey data, what drives price, what each budget buys, and how to avoid overpaying.",
    title: "Local SEO Cost in 2027: What Small Businesses Actually Pay Per Month",
    excerpt:
      "Most small businesses pay between about $500 and $3,000 per month for local SEO, and many land around $1,000 to $1,500. Here is where those numbers come from, what drives them up or down, what each budget level buys, and how to avoid overpaying.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "November 18, 2026",
    readTime: "12 min read",
    cover: "/images/local-seo-cost.png",
    featured: true,
  },
  {
    slug: "what-is-llms-txt",
    metaTitle: "What Is llms.txt? Does Your Website Need One? (2027)",
    metaDescription:
      "Wondering what llms.txt is and whether your website needs one? We break down what Google says, what the data shows, and what to do instead in 2026.",
    title: "What Is llms.txt? Does Your Website Need One?",
    excerpt:
      "llms.txt is a proposed plain-text index file for AI tools. For most business websites it is optional, and the evidence says it will not improve AI search visibility. Here is what it is, what Google has said, what the data shows, and where your time is better spent.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "November 18, 2026",
    readTime: "11 min read",
    cover: "/images/what-is-llms-txt.png",
  },
  {
    slug: "how-to-rank-in-perplexity-and-gemini",
    metaTitle: "How to Rank in Perplexity and Gemini: Local Business Guide",
    metaDescription:
      "Learn how to rank in Perplexity and Gemini as a local business: what each platform uses, what the research shows, and practical steps to get found.",
    title: "How to Rank in Perplexity and Gemini: A Practical Guide for Local Businesses",
    excerpt:
      "Neither Perplexity nor Gemini publishes a rankings page or a local checklist. This guide separates what the platforms have documented from what researchers have observed, then turns both into ten steps a local business can take to be named in AI answers.",
    category: "AI Visibility",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "November 18, 2026",
    readTime: "13 min read",
    cover: "/images/how-to-rank-in-perplexity-and-gemini.png",
  },
  {
    slug: "google-ai-overviews-optimization",
    metaTitle: "Google AI Overviews Optimization: Get Cited in 2026",
    metaDescription:
      "Learn Google AI Overviews optimization the right way: what Google confirms, what research shows, and how businesses can improve their odds of being cited.",
    title: "Google AI Overviews Optimization: How to Get Your Business Cited in 2026",
    excerpt:
      "Google says optimizing for its AI features is still SEO. This guide separates what Google has confirmed, what research suggests and what is guesswork, then covers how to improve your chances of being cited without promising anything that cannot be promised.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "November 13, 2026",
    readTime: "14 min read",
    cover: "/images/google-ai-overviews-optimization.png",
  },
  {
    slug: "ai-visibility-metrics",
    metaTitle: "AI SEO Metrics That Measure AI Visibility | Rizing Metrics",
    metaDescription:
      "The AI SEO metrics that matter: mention rate, share of voice, accuracy, cited sources, AI referral traffic and branded lift, and how to measure each one.",
    title: "AI Visibility Metrics: How to Measure AI Search Performance",
    excerpt:
      "Rankings do not tell you whether ChatGPT, Gemini, Perplexity or Google's AI answers recommend you. These are the AI visibility metrics worth tracking, how to measure each one, how often, and which numbers to ignore.",
    category: "AI Visibility",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "October 28, 2026",
    readTime: "8 min read",
    cover: "/images/AI-Visibility-Tracking.png",
  },
  {
    slug: "ai-share-of-voice",
    metaTitle: "AI Share of Voice: How to Measure It | Rizing Metrics",
    metaDescription:
      "How to measure AI share of voice across ChatGPT, Gemini and Perplexity: build a prompt set, choose competitors, score each answer and calculate your share.",
    title: "AI Share of Voice: How to Measure It Across ChatGPT, Gemini and Perplexity",
    excerpt:
      "AI share of voice is how often AI answers name you compared with your competitors. Here is a repeatable method for measuring it: prompts by intent, a fixed competitor set, multiple runs and a simple scoring system, with a worked example.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "October 28, 2026",
    readTime: "6 min read",
    cover: "/images/ai-visibility-hero.png",
  },
  {
    slug: "ai-seo-roi",
    metaTitle: "How to Measure AI SEO and AI Visibility ROI | Rizing Metrics",
    metaDescription:
      "How to measure the ROI of AI SEO when AI answers often send no click: attribution limits, a simple ROI formula, leading indicators and realistic timeframes.",
    title: "How to Measure the ROI of AI SEO",
    excerpt:
      "AI answers often influence a buyer without sending a click, so last-click reports undercount AI SEO. Here is how to measure its return honestly: what you can attribute, what you have to infer, a simple formula and realistic timeframes.",
    category: "AI Visibility",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "October 28, 2026",
    readTime: "6 min read",
    cover: "/images/AI-Visibility-Optimization.png",
  },
  {
    slug: "people-also-ask-optimization",
    metaTitle: "People Also Ask Optimization: Get Into the PAA Box",
    metaDescription:
      "People Also Ask optimization: how the PAA box works, how to find the questions for your topic, how to structure answers, and how to track the results.",
    title: "People Also Ask Optimization: How to Get Into the PAA Box",
    excerpt:
      "Every People Also Ask box holds several questions, and each answer is pulled from a page the same way a featured snippet is. Here is how the box works, how to find the questions worth answering, and how to write answers Google can lift.",
    category: "Content Strategy",
    author: "Eleanor Hughes",
    authorRole: "Content Strategy Director",
    authorInitials: "EH",
    date: "October 28, 2026",
    readTime: "7 min read",
    cover: "/images/aeo-content-team.png",
  },
  {
    slug: "featured-snippets-vs-ai-overviews",
    metaTitle: "Featured Snippets vs AI Overviews: What to Optimize",
    metaDescription:
      "Featured snippets vs AI Overviews: how each picks its sources, the formatting that helps both, and what published studies show about their effect on clicks.",
    title: "Featured Snippets vs AI Overviews: What Changed and What to Optimize",
    excerpt:
      "A featured snippet quotes one page. An AI Overview writes its own answer from several pages and links to them. That difference changes how sources are chosen, what a click is worth, and where your effort should go.",
    category: "AEO & GEO",
    author: "Sophie Clarke",
    authorRole: "AEO & GEO Specialist",
    authorInitials: "SC",
    date: "October 28, 2026",
    readTime: "6 min read",
    cover: "/images/AEO-Content-Strategy.png",
  },
  {
    slug: "local-citations",
    metaTitle: "Local Citations: Which Ones Matter | Rizing Metrics",
    metaDescription:
      "Which local citations matter, the order to build them in, industry directories worth listing on, and how many citations a local business needs.",
    title: "Local Citations: Which Ones Matter and How to Build Them",
    excerpt:
      "Hundreds of directory listings rarely help, and missing the core ones always hurts. Here are the local citations that matter, in the order to build them, with industry examples and a realistic answer to how many you need.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/local-seo.png",
  },
  {
    slug: "content-audit",
    metaTitle: "Content Audit: A Step-by-Step Guide | Rizing Metrics",
    metaDescription:
      "How to run a content audit: build the inventory, add the data, find overlapping pages, and decide whether to keep, update, merge, redirect or remove.",
    title: "Content Audit: How to Decide What to Keep, Fix, Merge or Remove",
    excerpt:
      "Most sites that have published for a few years have pages competing with each other and pages doing nothing. Here is a five-step content audit that ends with one clear decision for every page.",
    category: "Content Strategy",
    author: "Thomas Ashworth",
    authorRole: "Senior Content Strategist",
    authorInitials: "TA",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/website-audit-review.png",
  },
  {
    slug: "how-to-do-an-seo-audit",
    metaTitle: "How to Do an SEO Audit, Step by Step | Rizing Metrics",
    metaDescription:
      "How to do an SEO audit in the right order: Search Console first, then indexing, on-page, content, speed, links and AI visibility, ranked by impact.",
    title: "How to Do an SEO Audit: An Eight-Step Process That Ends in a Plan",
    excerpt:
      "Most DIY audits start with a crawler and stall at hundreds of warnings. Here is the order that works, using mostly free tools, from Search Console to a short list of fixes ranked by impact.",
    category: "Technical SEO",
    author: "Oliver Bennett",
    authorRole: "Head of Technical SEO",
    authorInitials: "OB",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/how-to-do-an-seo-audit.png",
  },
  {
    slug: "b2b-seo",
    metaTitle: "B2B SEO: Keywords, Content and Pipeline | Rizing Metrics",
    metaDescription:
      "B2B SEO explained: why low-volume keywords win, writing for every person in the buying group, the pages that convert, and measuring pipeline.",
    title: "B2B SEO: How to Turn Search Into Pipeline, Not Just Traffic",
    excerpt:
      "B2B buyers search less, take longer and decide in groups. Here is how B2B SEO changes keyword choice, which pages actually create leads, and how to measure it in pipeline rather than visits.",
    category: "Content Strategy",
    author: "Eleanor Hughes",
    authorRole: "Content Strategy Director",
    authorInitials: "EH",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/organic-seo-services.png",
  },
  {
    slug: "on-page-seo-checklist",
    metaTitle: "On-Page SEO Checklist: 10 Areas to Check | Rizing Metrics",
    metaDescription:
      "An on-page SEO checklist for any page you want to rank: intent, title, description, URL, headings, content, internal links, images and schema.",
    title: "On-Page SEO Checklist: Everything to Check Before a Page Can Rank",
    excerpt:
      "Technical SEO gets Google to the page. On-page SEO decides whether it deserves to rank. Here is a ten-part checklist, in order of importance, for any page you want to rank.",
    category: "Content Strategy",
    author: "Thomas Ashworth",
    authorRole: "Senior Content Strategist",
    authorInitials: "TA",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/on-page-seo-checklist.png",
  },
  {
    slug: "chatgpt-seo",
    metaTitle: "ChatGPT SEO: How to Get Recommended | Rizing Metrics",
    metaDescription:
      "ChatGPT SEO explained: how ChatGPT finds businesses, which OpenAI crawlers to allow, why Bing indexing matters, and what gets you recommended.",
    title: "ChatGPT SEO: How to Get Your Business Into ChatGPT's Answers",
    excerpt:
      "ChatGPT finds businesses two ways, and one robots.txt setting can keep you out of its search answers entirely. Here is how it chooses sources, what to change on your site, and why other sites matter as much as yours.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/chatgpt-seo.png",
  },
  {
    slug: "what-is-answer-engine-optimization",
    metaTitle: "What Is Answer Engine Optimization (AEO)? | Rizing Metrics",
    metaDescription:
      "What answer engine optimization is, where answers appear, how answer engines choose sources, a before-and-after example, and how to measure AEO.",
    title: "What Is Answer Engine Optimization? AEO Explained With Examples",
    excerpt:
      "AEO means writing so search engines and AI tools can lift your answer and show it. Here is where answers appear, how sources get chosen, a before-and-after rewrite, and how to measure it.",
    category: "AEO & GEO",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/what-is-answer-engine-optimization.png",
  },
  {
    slug: "how-to-get-a-google-knowledge-panel",
    metaTitle: "How to Get a Google Knowledge Panel | Rizing Metrics",
    metaDescription:
      "How to get a Google knowledge panel: how panels differ from Business Profiles, what helps one appear, and how to claim and correct yours.",
    title: "How to Get a Google Knowledge Panel, and How to Claim Yours",
    excerpt:
      "You cannot create a knowledge panel, but you can make Google confident enough to show one, then claim it. Here is what helps, how panels differ from Business Profiles, and how to correct the facts.",
    category: "AI Visibility",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/what-is-visibility.png",
  },
  {
    slug: "crawled-currently-not-indexed",
    metaTitle: "Crawled - Currently Not Indexed: Fixes | Rizing Metrics",
    metaDescription:
      "What crawled currently not indexed and discovered currently not indexed mean in Search Console, which pages matter, and the fixes that work.",
    title: "Crawled - Currently Not Indexed: What It Means and How to Fix It",
    excerpt:
      "Google visited the page and chose not to index it. Nothing is broken, which is why it is hard to fix. Here is what both not-indexed statuses mean, which pages to ignore, and the fixes that work, in order.",
    category: "Technical SEO",
    author: "Amelia Wright",
    authorRole: "Technical SEO Specialist",
    authorInitials: "AW",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/technical-seo-crawler-access.png",
  },
  {
    slug: "website-migration-seo",
    metaTitle: "Website Migration SEO: Keep Your Rankings | Rizing Metrics",
    metaDescription:
      "Website migration SEO step by step: how risky each kind of move is, how to build a redirect map, launch-day checks, and how long recovery takes.",
    title: "Website Migration SEO: How to Move a Site Without Losing Rankings",
    excerpt:
      "A new domain, platform or URL structure can wipe out years of rankings overnight, or barely register. The difference is preparation. Here is the redirect map method, the launch checks and what recovery should look like.",
    category: "Technical SEO",
    author: "Oliver Bennett",
    authorRole: "Head of Technical SEO",
    authorInitials: "OB",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/technical-seo.png",
  },
  {
    slug: "site-architecture-seo",
    metaTitle: "Site Architecture SEO: Structure That Ranks | Rizing Metrics",
    metaDescription:
      "Site architecture SEO explained: a shallow hierarchy, internal links that favor key pages, how to find and fix orphan pages, and what to check.",
    title: "Site Architecture SEO: How to Structure a Website That Ranks",
    excerpt:
      "Structure decides which pages Google finds first and treats as important. Here is what good site architecture looks like, how to find orphan pages, and how to make internal links point at the pages that matter.",
    category: "Technical SEO",
    author: "Amelia Wright",
    authorRole: "Technical SEO Specialist",
    authorInitials: "AW",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/site-architecture-seo.png",
  },
  {
    slug: "how-long-does-seo-take",
    metaTitle: "How Long Does SEO Take to Work? | Rizing Metrics",
    metaDescription:
      "How long does SEO take to work? What to expect at one, three, six and twelve months, what changes the timeline, and what to measure along the way.",
    title: "How Long Does SEO Take to Work? A Realistic Timeline",
    excerpt:
      "Early signs in weeks, traction in three to six months, consistent results in six to twelve. Here is the timeline stage by stage, what speeds it up or slows it down, and how to tell SEO is working before the leads arrive.",
    category: "Content Strategy",
    author: "Eleanor Hughes",
    authorRole: "Content Strategy Director",
    authorInitials: "EH",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/how-long-does-seo-take.png",
  },
  {
    slug: "how-to-remove-fake-google-reviews",
    metaTitle: "How to Remove Fake Google Reviews | Rizing Metrics",
    metaDescription:
      "How to remove fake Google reviews: what Google will take down, how to report and appeal through the Reviews Management Tool, and what never to do.",
    title: "How to Remove Fake Google Reviews: Report, Appeal and Respond",
    excerpt:
      "You cannot delete a Google review yourself, but there is a process that works far more often than a single flag. Here is what Google removes, how to report and appeal, and what to do while you wait.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/google-business-profile.png",
  },
  {
    slug: "how-to-get-more-google-reviews",
    metaTitle: "How to Get More Google Reviews | Rizing Metrics",
    metaDescription:
      "How to get more Google reviews within Google's rules: find your review link, ask at the right moment, use a simple script, and make it a habit.",
    title: "How to Get More Google Reviews Without Breaking the Rules",
    excerpt:
      "Most businesses short on reviews are simply not asking consistently. Here is how to get your direct review link, when to ask, a script you can copy, and the rules that keep your reviews from being removed.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/how-to-get-more-google-reviews.png",
  },
  {
    slug: "link-reclamation",
    metaTitle: "Link Reclamation: Recover Lost Backlinks | Rizing Metrics",
    metaDescription:
      "How link reclamation works: redirect 404 pages that still have links, fix links lost in a redesign, and turn unlinked brand mentions into links.",
    title: "Link Reclamation: How to Recover Links You Already Earned",
    excerpt:
      "Most sites are sitting on links they already earned: links to deleted pages, links broken by a redesign, and articles that mention them without linking. Here is how to find each kind and win it back.",
    category: "Link Building",
    author: "Harry Whitmore",
    authorRole: "Link Building Lead",
    authorInitials: "HW",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/Link-Building.png",
  },
  {
    slug: "service-area-business-seo",
    metaTitle: "Service Area Business SEO: How to Rank | Rizing Metrics",
    metaDescription:
      "Service area business SEO explained: Google's rules for hidden addresses, how to set up your profile, and how to rank in towns beyond your base.",
    title: "Service Area Business SEO: How to Rank Without a Storefront",
    excerpt:
      "No storefront means a hidden address, an invisible map pin and stricter rules from Google. Here is how service-area businesses set up their profile correctly and reach the towns the map pack will not.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/service-area-business-seo.png",
  },
  {
    slug: "nap-consistency",
    metaTitle: "NAP Consistency: Meaning and How to Fix It | Rizing Metrics",
    metaDescription:
      "What NAP means in SEO, why NAP consistency matters for local rankings, how to check your citations, and how to stop old details coming back.",
    title: "NAP Consistency: What It Means and How to Fix Your Listings",
    excerpt:
      "Your name, address and phone number should match everywhere they appear. Here is what NAP means in local SEO, what exactly has to match, how to audit your citations, and why fixed listings sometimes change back.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/local-seo-map.png",
  },
  {
    slug: "multiple-location-seo",
    metaTitle: "Multiple Location SEO: A Practical Guide | Rizing Metrics",
    metaDescription:
      "Multiple location SEO for businesses with several branches: site structure, what every location page needs, and one Google profile per location.",
    title: "Multiple Location SEO: How to Build Location Pages That Rank",
    excerpt:
      "Forty city pages with the town name swapped is one page published forty times. Here is how to structure a multi-location site, what each location page needs, and how to run a Google profile for every branch.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/multiple-location-seo.png",
  },
  {
    slug: "chatgpt-brand-mentions",
    metaTitle: "ChatGPT Brand Mentions: How to Track Them | Rizing Metrics",
    metaDescription:
      "How to track ChatGPT brand mentions, plus Gemini, Perplexity and AI Overviews: a monthly prompt method, what to record, and when AI tools pay off.",
    title: "ChatGPT Brand Mentions: How to Track Your Brand in AI Answers",
    excerpt:
      "ChatGPT will not tell you when it recommends you, or when it recommends a competitor instead. Here is a simple monthly method for tracking AI brand mentions, what to record, and when a monitoring tool is worth paying for.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "October 22, 2026",
    readTime: "7 min read",
    cover: "/images/chatgpt-brand-mentions.png",
  },
  {
    slug: "seo-audit-report",
    metaTitle: "SEO Audit Report: What a Good One Contains | Rizing Metrics",
    metaDescription:
      "What a useful SEO audit report contains, how each finding should be written and prioritized, and how to turn the report into a 90-day plan.",
    title: "SEO Audit Report: What a Good One Looks Like and How to Use It",
    excerpt:
      "Most SEO audit reports open with a score and end with two hundred warnings. Here is the structure of a report you can act on, a weak and a useful finding side by side, and a template you can reuse.",
    category: "Technical SEO",
    author: "Oliver Bennett",
    authorRole: "Head of Technical SEO",
    authorInitials: "OB",
    date: "October 21, 2026",
    readTime: "7 min read",
    cover: "/images/seo-audit-report.png",
  },
  {
    slug: "local-seo-audit",
    metaTitle: "Local SEO Audit: A Step-by-Step Checklist | Rizing Metrics",
    metaDescription:
      "Run a local SEO audit in an afternoon: measure rankings across your area, compare your profile and reviews with the map pack, and score each fix.",
    title: "Local SEO Audit: How to Find Out Why Competitors Outrank You",
    excerpt:
      "Searching your own name from your office tells you almost nothing. This is the seven-step local SEO audit we run, side by side with the businesses above you, with a scorecard at the end.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "October 21, 2026",
    readTime: "7 min read",
    cover: "/images/local-seo-audit.png",
  },
  {
    slug: "faq-schema",
    metaTitle: "FAQ Schema in 2026: Still Worth Adding? | Rizing Metrics",
    metaDescription:
      "Google stopped showing FAQ rich results in May 2026. What FAQ schema still does, when to keep or add it, and how to write answers that get quoted.",
    title: "FAQ Schema in 2026: What Changed and Whether It Is Still Worth Adding",
    excerpt:
      "Google stopped showing FAQ rich results in May 2026. The markup is not useless, but its job has changed. Here is what it still does, when to bother, and why the answers now matter more than the code.",
    category: "AEO & GEO",
    author: "Sophie Clarke",
    authorRole: "AEO & GEO Specialist",
    authorInitials: "SC",
    date: "October 21, 2026",
    readTime: "6 min read",
    cover: "/images/faq-schema.png",
  },
  {
    slug: "how-many-backlinks-do-i-need",
    metaTitle: "How Many Backlinks Do I Need to Rank? | Rizing Metrics",
    metaDescription:
      "There is no universal number. Work out how many backlinks you need for your keyword from the pages already ranking, and when more links will not help.",
    title: "How Many Backlinks Do I Need to Rank? How to Work Out Your Number",
    excerpt:
      "Anyone who gives you a backlink number without looking at your keyword is guessing. Here is a half-hour method for finding a realistic target from the pages that already rank, and the signs that links are not your problem.",
    category: "Link Building",
    author: "Lucy Hargreaves",
    authorRole: "Digital PR Manager",
    authorInitials: "LH",
    date: "October 21, 2026",
    readTime: "7 min read",
    cover: "/images/how-many-backlinks-do-i-need.png",
  },
  {
    slug: "haro-alternatives",
    metaTitle: "HARO Alternatives That Still Earn Links | Rizing Metrics",
    metaDescription:
      "HARO is back under new owners, but it is not the only option. The best HARO alternatives compared, and how to write pitches journalists actually use.",
    title: "HARO Alternatives in 2026: Where Journalists Ask for Experts Now",
    excerpt:
      "HARO shut down, then came back free under new owners. It is still not the only place journalists look for sources. Here are the alternatives worth using, which suits which business, and how to write a pitch that gets quoted.",
    category: "Link Building",
    author: "Harry Whitmore",
    authorRole: "Link Building Lead",
    authorInitials: "HW",
    date: "October 21, 2026",
    readTime: "6 min read",
    cover: "/images/link-building-outreach.png",
  },
  {
    slug: "toxic-backlinks-disavow",
    metaTitle: "Toxic Backlinks: Find and Disavow Them | Rizing Metrics",
    metaDescription:
      "Which toxic backlinks actually hurt rankings, how to find them in Search Console, and how to disavow safely, with a real cleanup of 161 paid links.",
    title: "Toxic Backlinks: How to Find Them and When to Disavow",
    excerpt:
      "Most bad backlinks do nothing, and Google says most sites never need the disavow tool. Here is how to tell when yours is the exception, using a client profile where 161 of 165 linking domains were bought.",
    category: "Link Building",
    author: "Lucy Hargreaves",
    authorRole: "Digital PR Manager",
    authorInitials: "LH",
    date: "October 19, 2026",
    readTime: "9 min read",
    cover: "/images/toxic-backlinks-disavow.png",
  },
  {
    slug: "how-much-does-an-seo-audit-cost",
    metaTitle: "How Much Does an SEO Audit Cost? | Rizing Metrics",
    metaDescription:
      "What an SEO audit costs, how free and paid audits differ, what a proper report should contain, and the red flags of a resold tool export.",
    title: "How Much Does an SEO Audit Cost, and What Should You Get?",
    excerpt:
      "Quotes for an SEO audit can differ by a factor of ten, because five different products are sold under the same name. Here is what each one contains, what a proper report should include, and how to tell judgment from a tool export.",
    category: "Technical SEO",
    author: "Amelia Wright",
    authorRole: "Technical SEO Specialist",
    authorInitials: "AW",
    date: "October 19, 2026",
    readTime: "8 min read",
    cover: "/images/how-much-does-an-seo-audit-cost.png",
  },
  {
    slug: "site-speed-optimization-service",
    metaTitle: "Site Speed Optimization Service: What It Involves | Rizing Metrics",
    metaDescription:
      "What a site speed optimization service actually does, in the order it does it, which problems it cannot fix, and why a perfect Lighthouse score is not the goal.",
    title: "Site Speed Optimization: What the Service Actually Involves",
    excerpt:
      "A site speed optimization service is usually sold as a score. The score is lab data from one simulated load, and chasing it can leave real users no better off. Here is the work in the order it should happen.",
    category: "Technical SEO",
    author: "Oliver Bennett",
    authorRole: "Head of Technical SEO",
    authorInitials: "OB",
    date: "October 12, 2026",
    readTime: "10 min read",
    cover: "/images/site-speed-optimization-service.png",
  },
  {
    slug: "seo-content-services",
    metaTitle: "SEO Content Services: What They Include | Rizing Metrics",
    metaDescription:
      "SEO content services cover keyword research, briefs, writing, on-page optimization and refreshes. See what is included and how to judge a provider.",
    title: "SEO Content Services: What They Include and How to Judge Them",
    excerpt:
      "Most SEO content services are sold by the article. That unit tells you nothing about whether the work will earn traffic. Here is what the service actually covers and the questions that separate a real provider from a content mill.",
    category: "Content Strategy",
    author: "Thomas Ashworth",
    authorRole: "Senior Content Strategist",
    authorInitials: "TA",
    date: "October 12, 2026",
    readTime: "11 min read",
    cover: "/images/seo-content-services.png",
  },
  {
    slug: "how-much-do-seo-services-cost",
    metaTitle: "How Much Do SEO Services Cost?",
    metaDescription:
      "What SEO services cost, what drives the price, why cheap SEO ends up expensive, and our own published plans. Serving Maryland and businesses across the USA.",
    title: "How Much Do SEO Services Cost?",
    excerpt:
      "Almost no agency publishes a price. We audited twelve and found none. This covers what the market actually charges, what makes one quote three times another, why the cheapest option usually costs more in the end, and what we charge, with the numbers.",
    category: "Content Strategy",
    author: "Eleanor Hughes",
    authorRole: "Content Strategy Director",
    authorInitials: "EH",
    date: "October 8, 2026",
    readTime: "10 min read",
    cover: "/images/how-much-do-seo-services-cost.png",
  },
  {
    slug: "featured-snippet-optimization",
    metaTitle: "Featured Snippet Optimization: How to Win Position Zero",
    metaDescription:
      "Featured snippet optimization explained: how Google picks them, the three formats, how to structure a page to win one, and when winning costs you clicks.",
    title: "Featured Snippet Optimization: How to Win Position Zero",
    excerpt:
      "Featured snippets are pulled from pages already ranking, not awarded to the best page. That changes the work entirely. Here is how Google chooses them, the three formats worth targeting, and why winning one occasionally costs you traffic.",
    category: "Content Strategy",
    author: "Thomas Ashworth",
    authorRole: "Senior Content Strategist",
    authorInitials: "TA",
    date: "October 8, 2026",
    readTime: "8 min read",
    cover: "/images/featured-snippet-optimization.png",
  },
  {
    slug: "broken-link-building",
    metaTitle: "Broken Link Building: How It Works and When It Does Not",
    metaDescription:
      "How to find broken links worth replacing, what to send, realistic reply rates, and the cases where broken link building wastes your time.",
    title: "Broken Link Building: How It Works and When It Does Not",
    excerpt:
      "Broken link building finds dead links on other websites and offers your page as the replacement. It works because you are solving a problem rather than asking a favor. It also fails more often than most guides admit, and the reasons are predictable.",
    category: "Link Building",
    author: "Harry Whitmore",
    authorRole: "Link Building Lead",
    authorInitials: "HW",
    date: "October 8, 2026",
    readTime: "9 min read",
    cover: "/images/broken-link-building.png",
  },
  {
    slug: "google-business-profile-categories",
    metaTitle: "Google Business Profile Categories Explained",
    metaDescription:
      "How Google Business Profile categories work, how to choose a primary category, how many to add, and what to do when no category fits your business.",
    title: "Google Business Profile Categories Explained",
    excerpt:
      "The primary category is the single strongest relevance signal in a Google Business Profile, and choosing the wrong one caps every other thing you do to the listing. Here is how to pick it, how many secondary categories to add, and when changing it is worth the risk.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "October 8, 2026",
    readTime: "7 min read",
    cover: "/images/google-business-profile-categories.png",
  },
  {
    slug: "how-to-respond-to-google-reviews",
    metaTitle: "How to Respond to Google Reviews",
    metaDescription:
      "How to respond to Google reviews, positive and negative, with a structure for difficult ones and what to do about reviews you believe are fake.",
    title: "How to Respond to Google Reviews",
    excerpt:
      "Replies are read by the people deciding whether to call you, not by the reviewer. That changes what a good reply looks like, particularly for the bad ones. Here is a structure for difficult reviews, what to avoid, and what to do about reviews you believe are fake.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "October 8, 2026",
    readTime: "8 min read",
    cover: "/images/how-to-respond-to-google-reviews.png",
  },
  {
    slug: "google-business-profile-suspended",
    metaTitle: "Why Is My Google Business Profile Suspended?",
    metaDescription:
      "Google Business Profile suspended? The common causes, how to tell which guideline was triggered, and what the reinstatement process actually involves.",
    title: "Why Is My Google Business Profile Suspended?",
    excerpt:
      "A suspension removes your business from Google Maps and local results immediately, usually with no explanation beyond a one-line notice. Here are the causes that account for most suspensions, how to work out which one applies to you, and what the reinstatement process actually involves.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "October 8, 2026",
    readTime: "9 min read",
    cover: "/images/google-business-profile-suspended.png",
  },
  {
    slug: "local-seo-benefits",
    metaTitle: "Local SEO Benefits, and When It Is Not Worth It",
    metaDescription:
      "The real local SEO benefits, the mechanism behind each one, and the four situations where the money is better spent somewhere else entirely.",
    title: "Local SEO Benefits, and When It Is Not Worth It",
    excerpt:
      "Every article on this topic lists the same benefits and none say when local SEO is a poor investment. This covers what it actually changes, the mechanism behind each benefit, and the four cases where the honest answer is to spend the money elsewhere.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "October 8, 2026",
    readTime: "8 min read",
    cover: "/images/local-seo-benefits.png",
  },
  {
    slug: "how-to-rank-in-the-google-map-pack",
    metaTitle: "How to Rank in the Google Map Pack",
    metaDescription:
      "The Google map pack shows three local businesses above the search results. How Google chooses them, what you can change, what you cannot, and what to fix.",
    title: "How to Rank in the Google Map Pack",
    excerpt:
      "The map pack shows three local businesses above the ordinary results, and it is chosen on distance, relevance and prominence rather than on website rankings. Distance cannot be changed, which is the part most agencies avoid saying. Here is what decides the other two, and what to fix first.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "October 8, 2026",
    readTime: "9 min read",
    cover: "/images/how-to-rank-in-the-google-map-pack.png",
  },
  {
    slug: "best-ai-seo-agencies",
    metaTitle: "Best AI SEO Agencies in 2026, Compared on Evidence",
    metaDescription:
      "Most lists of the best AI SEO agencies were written by agencies ranking themselves first. We published our criteria, tested each one, and recorded the results.",
    title: "Best AI SEO Agencies in 2026: Compared on Evidence, Not Scores",
    excerpt:
      "Almost every ranked list of AI SEO agencies was written by an agency that placed itself at the top, using scores with no published method. We published our criteria first, applied four checkable tests to every agency including our own, and recorded the results. You can repeat every test yourself in about two minutes.",
    category: "AEO & GEO",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "September 30, 2026",
    readTime: "14 min read",
    cover: "/images/best-ai-seo-agencies.png",
  },
  {
    slug: "aeo-agency-vs-geo-agency-vs-llm-seo-agency",
    metaTitle: "AEO Agency vs GEO Agency vs LLM SEO Agency Explained",
    metaDescription:
      "AEO agency, GEO agency and LLM SEO agency describe overlapping work under different names. What each term means, where they differ, and how to choose.",
    title: "AEO Agency, GEO Agency, LLM SEO Agency: What Is the Difference?",
    excerpt:
      "Four names for largely the same work. AEO focuses on winning direct answers, GEO on being cited inside AI answers, and LLM SEO on how models describe your business. Here is what each term genuinely means, what the research shows, what the work costs, and the five questions to ask before you hire anyone.",
    category: "AEO & GEO",
    author: "Sophie Clarke",
    authorRole: "AEO & GEO Specialist",
    authorInitials: "SC",
    date: "September 28, 2026",
    readTime: "12 min read",
    cover: "/images/aeo-agency-vs-geo-agency-vs-llm-seo-agency.png",
  },
  {
    slug: "what-is-ai-seo",
    metaTitle: "What Is AI SEO? A Plain Guide for Business Owners",
    metaDescription:
      "AI SEO means getting your business named inside AI answers, not just ranked on Google. What it covers, how it differs from SEO, and what to fix first.",
    title: "What Is AI SEO?",
    excerpt:
      "AI SEO is the work of getting your business named inside the answers AI tools give, rather than only ranked on a page of Google results. It covers how your business is described across the web, whether your content can be quoted, and whether the sources these tools read agree about you.",
    category: "AI Visibility",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "September 23, 2026",
    readTime: "10 min read",
    cover: "/images/what-is-ai-seo.png",
  },
  {
    slug: "why-is-my-business-not-showing-up-on-google",
    metaTitle: "Why Is My Business Not Showing Up on Google?",
    metaDescription:
      "Six reasons a local business disappears from Google, how to tell which one is yours in ten minutes, and what to fix first.",
    title: "Why Is My Business Not Showing Up on Google?",
    excerpt:
      "Usually one of six reasons: an unverified or miscategorised Google Business Profile, distance from the searcher, stale reviews, a website that is not indexed, pages too generic to match a search, or searching in a way that hides your own result.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "September 23, 2026",
    readTime: "10 min read",
    cover: "/images/why-is-my-business-not-showing-up-on-google.png",
  },
  {
    slug: "how-local-businesses-get-found-in-ai-search",
    metaTitle: "How Local Businesses Get Found in AI Search",
    metaDescription:
      "We asked ChatGPT, Gemini, Perplexity and Claude to recommend a roofer in one Maryland town. They named 13 companies and agreed on almost nothing.",
    title: "How Local Businesses Get Found in AI Search",
    excerpt:
      "We asked four AI tools the same question on the same day: who is the best roofer near Leonardtown, Maryland. Between them they named thirteen companies, and not one appeared on all four lists. What decided each recommendation was not location. It was what each tool could read.",
    category: "AI Visibility",
    author: "Umair Khan",
    authorRole: "Head of AI Visibility",
    authorInitials: "UK",
    date: "September 22, 2026",
    readTime: "10 min read",
    // A photograph, like every other post: the hero lays the cover behind the
    // H1 under `.hero-overlay`, so a cover carrying its own typography fights
    // the headline, and an already-dark graphic renders almost black. The
    // typographic summary card lives in the body instead.
    cover: "/images/how-local-businesses-get-found-in-ai-search.png",
  },
  {
    slug: "what-is-ai-visibility",
    metaTitle: "What Is AI Visibility? Meaning and Fixes | Rizing Metrics",
    metaDescription:
      "AI visibility means being named when customers ask ChatGPT, Gemini or Perplexity for recommendations. What it is, why businesses are invisible, and the fix.",
    title: "What Is AI Visibility? Why Your Business Is Invisible to ChatGPT (And How to Fix It)",
    excerpt: "AI Visibility means your business appears when customers ask ChatGPT, Gemini, or Perplexity for recommendations. Unlike Google, which shows 10–30 results, AI returns only 3–5 business names. If you're not in those results, you're invisible to millions of daily AI searches.",
    category: "AI Visibility",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "April 29, 2026",
    readTime: "9 min read",
    cover: "/images/what-is-ai-visibility.png",
  },
  {
    slug: "aeo-vs-seo-vs-geo",
    metaTitle: "AEO vs SEO vs GEO: What Businesses Need to Know in 2026",
    metaDescription: "Learn the difference between SEO, AEO and GEO, how they work together, and what businesses should prioritize for Google and AI search visibility in 2026.",
    title: "AEO vs SEO vs GEO in 2026 - What Every Business Owner Needs to Know",
    excerpt: "AEO (Answer Engine Optimization), SEO (Search Engine Optimization), and GEO (Generative Engine Optimization) are three related but distinct strategies. SEO targets Google rankings. AEO targets AI chatbot citations. GEO builds brand authority across the AI ecosystem. In 2026, you need all three.",
    category: "AEO & GEO",
    author: "George Fletcher",
    authorRole: "AI Search Analyst",
    authorInitials: "GF",
    date: "May 6, 2026",
    readTime: "8 min read",
    cover: "/images/aeo-vs-seo-vs-geo.png",
  },
  {
    slug: "local-business-ai-seo-guide",
    metaTitle: "Local Business AI SEO Guide 2026 | ChatGPT, Gemini & Google",
    metaDescription: "Learn how local businesses can improve visibility across Google, ChatGPT, Gemini and AI search with Local SEO, content, reviews, citations and technical SEO.",
    title: "Local Business AI SEO Guide 2026 - How to Get Into ChatGPT Results",
    excerpt: "Local businesses appear in ChatGPT, Gemini, and Perplexity results by optimizing their Google Business Profile, implementing LocalBusiness schema, building citations, adding AI answer blocks, and creating LLMs.txt. Step-by-step guide for tradies, clinics, and professional services.",
    category: "Local SEO",
    author: "James Thornton",
    authorRole: "Senior SEO Strategist",
    authorInitials: "JT",
    date: "May 13, 2026",
    readTime: "10 min read",
    cover: "/images/local-business-ai-seo-guide.png",
  },
  {
    slug: "fix-core-web-vitals-2025",
    metaTitle: "Core Web Vitals Optimization Guide | Rizing Metrics",
    metaDescription:
      "Core web vitals optimization, metric by metric. What LCP, INP and CLS measure, why each one fails, and how to fix them against the published thresholds.",
    title: "How to Fix Core Web Vitals: LCP, INP and CLS",
    excerpt:
      "Each of the three Core Web Vitals breaks into phases, and the fix depends on which phase is slow. A metric-by-metric guide to diagnosing LCP, INP and CLS.",
    category: "Technical SEO",
    author: "Amelia Wright",
    authorRole: "Technical SEO Specialist",
    authorInitials: "AW",
    date: "October 14, 2026",
    readTime: "12 min read",
    cover: "/images/fix-core-web-vitals-2025.png",
    featured: true,
  },
  {
    slug: "eeat-guide-google-rankings",
    metaTitle: "Complete E-E-A-T Guide: Build Experience, Expertise & Trust",
    metaDescription: "Learn what E-E-A-T means, why it matters for SEO, and how to build experience, expertise, authority and trust across your website.",
    title: "The Complete E-E-A-T Guide: How to Build Trust Signals Google Rewards",
    excerpt: "Experience, Expertise, Authoritativeness, and Trustworthiness are the invisible ranking factors most SEOs ignore. Here's how to build E-E-A-T systematically and outrank established competitors.",
    category: "Content Strategy",
    author: "Eleanor Hughes",
    authorRole: "Content Strategy Director",
    authorInitials: "EH",
    date: "March 28, 2025",
    readTime: "15 min read",
    cover: "/images/home-hero.png",
  },
  {
    slug: "link-building-strategies-2026",
    metaTitle: "Link Building in 2026: 9 White-Hat Strategies That Work",
    metaDescription: "Learn nine white-hat link-building strategies for earning relevant backlinks, building authority, strengthening local SEO, and improving search visibility.",
    title: "Link Building in 2026: 9 White-Hat Strategies That Actually Work",
    excerpt: "Spammy links no longer move the needle - and they get sites penalized. Discover the exact link-building playbook we use to earn DR70+ editorial backlinks for our clients every month.",
    category: "Link Building",
    author: "Lucy Hargreaves",
    authorRole: "Digital PR Manager",
    authorInitials: "LH",
    date: "March 15, 2025",
    readTime: "11 min read",
    cover: "/images/link-building-strategies-2026.png",
  },
  {
    slug: "technical-seo-audit-checklist",
    metaTitle: "Technical SEO Audit Checklist: 47 Points | Rizing Metrics",
    metaDescription:
      "A 47-point technical SEO audit checklist covering crawlability, indexation, site structure, speed and structured data, with guidance on what to fix first.",
    title: "Technical SEO Audit Checklist: 47 Points Every Site Must Pass",
    excerpt: "A thorough technical SEO audit is the single highest-leverage action you can take for organic growth. Use our 47-point checklist to uncover every issue that's suppressing your rankings.",
    category: "Technical SEO",
    author: "Oliver Bennett",
    authorRole: "Head of Technical SEO",
    authorInitials: "OB",
    date: "September 14, 2026",
    readTime: "18 min read",
    cover: "/images/performance-bg.png",
  },
  {
    slug: "keyword-clustering-topical-authority",
    metaTitle: "Keyword Clustering & Topical Authority: Complete SEO Guide",
    metaDescription: "Learn how keyword clustering, search intent, pillar pages, content hubs and internal linking can build topical authority and strengthen your SEO strategy.",
    title: "Keyword Clustering & Topical Authority: The Modern Approach to Content SEO",
    excerpt: "Single-page SEO is dead. Learn how to build topical authority through keyword clustering, pillar pages, and content hubs that signal deep expertise to Google's algorithms.",
    category: "Content Strategy",
    author: "Thomas Ashworth",
    authorRole: "Senior Content Strategist",
    authorInitials: "TA",
    date: "February 22, 2025",
    readTime: "13 min read",
    cover: "/images/about-hero.png",
  },
  {
    slug: "google-business-profile-optimization-guide",
    metaTitle: "Google Business Profile Optimization Guide | Rizing Metrics",
    metaDescription:
      "Google Business Profile optimization for local search and Maps: categories, business information, reviews, posts and citations, with Google's own rules.",
    title: "Google Business Profile Optimization: A Step-by-Step Guide for 2026",
    excerpt: "If your business depends on customers finding you in a specific city or service area, your Google Business Profile is one of the most important local search assets you have. This guide walks through optimizing every part of the profile, using Google's own rules.",
    category: "Local SEO",
    author: "Charlotte Davies",
    authorRole: "Local SEO Lead",
    authorInitials: "CD",
    date: "September 14, 2026",
    readTime: "13 min read",
    cover: "/images/london.png",
  },
  {
    slug: "how-to-increase-organic-traffic",
    metaTitle: "How to Increase Organic Traffic in 2026 | Rizing Metrics",
    metaDescription:
      "How to increase organic traffic: picking winnable keywords, matching intent, organic search optimization of pages that already rank, and a 90-day plan.",
    title: "How to Increase Organic Traffic in 2026: A Practical SEO Strategy",
    excerpt: "Getting more visitors from Google sounds simple until you actually try to do it. This guide walks through a practical SEO strategy for increasing organic traffic in 2026.",
    category: "Content Strategy",
    author: "Eleanor Hughes",
    authorRole: "Content Strategy Director",
    authorInitials: "EH",
    date: "September 14, 2026",
    readTime: "16 min read",
    cover: "/images/hero-2.png",
  },
  {
    slug: "google-march-2025-core-update-analysis",
    title: "Google's 2026 Core Update: Winners, Losers & Actionable Takeaways",
    excerpt: "Our analysis of 2,400+ websites after Google's latest core algorithm update reveals clear patterns. Here's what changed, who was impacted, and exactly how to recover lost rankings.",
    category: "Industry News",
    author: "Oliver Bennett",
    authorRole: "Head of Technical SEO",
    authorInitials: "OB",
    date: "April 5, 2026",
    readTime: "8 min read",
    cover: "/images/google-march-2025-core-update-analysis.png",
  },
];

export const featuredPost: FullPost = {
  slug: "what-is-ai-visibility",
  title: "What Is AI Visibility? Why Your Business Is Invisible to ChatGPT (And How to Fix It)",
  excerpt: "AI Visibility means your business appears when customers ask ChatGPT, Gemini, or Perplexity for recommendations. Unlike Google, which shows 10–30 results, AI returns only 3–5 business names. If you're not in those results, you're invisible to millions of daily AI searches.",
  category: "AI Visibility",
  author: "George Fletcher",
  authorRole: "AI Search Analyst",
  authorInitials: "GF",
  date: "April 29, 2026",
  readTime: "9 min read",
  cover: "/images/what-is-ai-visibility.png",
  featured: true,
  body: [
    {
      type: "p",
      content: "AI Visibility means your business appears when customers ask ChatGPT, Google Gemini, or Perplexity for local services or recommendations. Unlike Google, which returns 10–30 results, AI chatbots return only 3–5 business names per query. If your business is not in those results, you are invisible to every customer searching that way - and millions do so daily.",
    },
    {
      type: "h2",
      content: "How AI Search Works Differently from Google",
    },
    {
      type: "p",
      content: "When you search on Google, you receive a list of results. You can scroll down. You can go to page 2. There are always more options. The business ranked 12th still gets some traffic. AI search does not work like this. When you ask ChatGPT 'best plumber in Phoenix', it synthesises information from across the internet and delivers a single, authoritative response. It names three businesses - sometimes four. That is the entire answer. There is no scrolling, no page 2, no further options offered.",
    },
    {
      type: "stat-row",
      content: ["3–5", "AI results per query max", "37.5M", "Daily ChatGPT searches (US)", "80%", "YoY growth in AI search queries"],
    },
    {
      type: "h2",
      content: "Why Most Businesses Are Invisible on AI Chatbots",
    },
    {
      type: "p",
      content: "Most businesses are invisible to AI chatbots because their websites lack structured data (schema markup), clear answer-formatted content, and consistent citations across trusted sources. AI systems require machine-readable signals to recognize a business as credible and relevant. Without these signals, AI either ignores the business or describes it inaccurately.",
    },
    {
      type: "ul",
      content: [
        "No schema markup - AI crawlers cannot read basic business information from the site",
        "No AI answer blocks - pages are written for humans but not structured for AI extraction",
        "AI crawlers blocked - robots.txt accidentally prevents GPTBot, Bingbot, or PerplexityBot from indexing",
        "Inconsistent [NAP data](/blog/nap-consistency) - name, address, and phone number differ across directories, confusing AI",
        "No LLMs.txt - AI crawlers have no guidance on what to prioritize on the site",
      ],
    },
    {
      type: "h2",
      content: "What AI Visibility Optimization Actually Involves",
    },
    {
      type: "p",
      content: "Fixing AI invisibility is not complicated but it requires specific actions that most SEO agencies do not perform. Here is what the process looks like:",
    },
    {
      type: "ul",
      content: [
        "Schema Markup: LocalBusiness, Service, and FAQPage schema in JSON-LD format - machine-readable signals about what your business is and where it serves",
        "AI Answer Blocks: 40–60 word direct answers on every key page - the primary format AI systems extract when forming citations",
        "LLMs.txt: A new file that tells AI crawlers which pages on your site are most important - most websites do not have this yet",
        "AI Crawler Access: Audit and fix robots.txt to ensure GPTBot, Google-Extended, PerplexityBot, and Anthropic-AI are all explicitly allowed",
        "Citation Building: Consistent mentions across directories, industry publications, and review platforms that AI systems cross-reference for credibility",
      ],
    },
    {
      type: "h2",
      content: "What Results to Expect - and When",
    },
    {
      type: "p",
      content: "Most businesses see initial AI visibility improvements within 6–8 weeks of implementing schema markup, answer blocks, and AI crawler fixes. Consistent citations in ChatGPT and Gemini for primary local queries typically appear within 3–5 months. AI visibility compounds monthly - businesses that start now build advantages that become progressively harder for competitors to close.",
    },
    {
      type: "h2",
      content: "How to Check Your AI Visibility Right Now",
    },
    {
      type: "p",
      content: "Open ChatGPT with Browse mode enabled. Type: 'best [your type of business] in [your city]'. Press enter and read the response. Are you in the results? If not, that is your AI visibility gap. Run the same query on Gemini and Perplexity. Note who appears. These are the businesses currently receiving AI-assisted leads that should be going to you.",
    },
    {
      type: "tip",
      content: "Get Your Free AI Visibility Audit - We will run this search for your business across ChatGPT, Gemini, and Perplexity live on a 15-minute screen share. Zero cost, zero obligation. Book your audit at /contact",
    },
  ],
};

export function getPost(slug: string): BlogPost | undefined {
  return posts.find((p) => p.slug === slug);
}

export const categoryColors: Record<Category, { bg: string; text: string }> = {
  "Technical SEO": { bg: "var(--orange-l)", text: "var(--orange-d)" },
  "Content Strategy": { bg: "var(--blue-l)", text: "var(--blue-d)" },
  "Link Building": { bg: "var(--orange-l)", text: "var(--orange-d)" },
  "Local SEO": { bg: "var(--blue-l)", text: "var(--blue-d)" },
  "Case Study": { bg: "var(--orange-l)", text: "var(--orange-d)" },
  "Industry News": { bg: "var(--blue-l)", text: "var(--blue-d)" },
  "AI Visibility": { bg: "var(--orange-l)", text: "var(--orange-d)" },
  "AEO & GEO": { bg: "var(--blue-l)", text: "var(--blue-d)" },
  "Web Development": { bg: "var(--orange-l)", text: "var(--orange-d)" },
};

export const categoryCover: Record<Category, {
  gradient: string;
  accent: string;
  abbr: string;
  icon: string;
}> = {
  "Technical SEO": { gradient: "linear-gradient(135deg,#0a0f1e 0%,#0f2040 100%)", accent: "#3B82F6", abbr: "TSE", icon: "⚙" },
  "Content Strategy": { gradient: "linear-gradient(135deg,#0f0a1e 0%,#2a1555 100%)", accent: "#8B5CF6", abbr: "CS", icon: "✍" },
  "Link Building": { gradient: "linear-gradient(135deg,#061a10 0%,#0a2e1a 100%)", accent: "#10B981", abbr: "LB", icon: "🔗" },
  "Local SEO": { gradient: "linear-gradient(135deg,#041520 0%,#062433 100%)", accent: "#06B6D4", abbr: "LS", icon: "📍" },
  "Case Study": { gradient: "linear-gradient(135deg,#0f0900 0%,#1e1100 100%)", accent: "#FD5E02", abbr: "CS", icon: "📊" },
  "Industry News": { gradient: "linear-gradient(135deg,#021820 0%,#161616 100%)", accent: "#1AADC9", abbr: "IN", icon: "📰" },
  "AI Visibility": { gradient: "linear-gradient(135deg,#1a0800 0%,#2e1200 100%)", accent: "#FD5E02", abbr: "AI", icon: "🤖" },
  "AEO & GEO": { gradient: "linear-gradient(135deg,#060a1a 0%,#0d1a3a 100%)", accent: "#6366F1", abbr: "AEO", icon: "✦" },
  "Web Development": { gradient: "linear-gradient(135deg,#0a0f1e 0%,#14213d 100%)", accent: "#FD5E02", abbr: "WD", icon: "☁" },
};
