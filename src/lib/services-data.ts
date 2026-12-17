// Single source of truth for the nine service pages under /services/[slug].
//
// Content transcribed from the "Rizing Metrics — Complete Service Pages
// Specification & SEO Content Framework" document. Slugs, meta titles, and meta
// descriptions are reproduced exactly as specified there — do not rename a slug
// without adding a redirect in next.config.ts, since these URLs are the SEO
// deliverable.
//
// Pages are composed from typed `Block`s rather than bespoke JSX so all eight
// share one renderer (src/components/ServiceDetail.tsx) and stay visually
// consistent. To add a service, append an entry here; the route, sitemap entry,
// JSON-LD, and index-page card all follow automatically.

/** Icon keys map to lucide-react components in ServiceDetail.tsx. */
export type IconKey =
  | "bot"
  | "search"
  | "mapPin"
  | "wrench"
  | "fileText"
  | "link"
  | "barChart"
  | "code"
  | "globe"
  | "database"
  | "quote"
  | "gauge"
  | "shield"
  | "image"
  | "store"
  | "megaphone"
  | "mic"
  | "listChecks"
  | "trendingUp"
  | "users";

/**
 * Section headings use the site's signature treatment: one word set in the
 * Newsreader serif italic, in orange. `pre` + `accent` + `post` compose it.
 */
export interface Heading {
  pre: string;
  accent: string;
  post?: string;
}

export type Block =
  | {
      type: "prose";
      eyebrow: string;
      heading: Heading;
      paragraphs: string[];
      /** The line the section builds to, set large after the paragraphs. */
      point?: string;
      /** Optional link/button below the paragraphs, e.g. pointing to a
       * related service. Rendered only when set - other services are
       * unaffected. `primary` renders it as the orange filled button. */
      ctaLink?: { label: string; href: string; primary?: boolean };
    }
  | {
      /** Prose with a plain bullet list embedded mid-section (no title/desc
       * per item) - for source copy that opens with paragraphs, lists flat
       * items, then closes with more paragraphs. `items` support inline
       * [label](/href) links, rendered via RichText. */
      type: "prose-list";
      eyebrow: string;
      heading: Heading;
      paragraphs: string[];
      items: string[];
      closing?: string[];
      /** Optional link/button below the closing paragraphs - mirrors prose's
       * ctaLink field, for source copy that names a labeled CTA button. */
      ctaLink?: { label: string; href: string };
    }
  | {
      type: "cards";
      eyebrow: string;
      heading: Heading;
      intro?: string;
      items: { num: string; title: string; desc: string; icon: IconKey }[];
    }
  | {
      type: "steps";
      eyebrow: string;
      heading: Heading;
      intro?: string;
      items: { label: string; desc: string }[];
    }
  | {
      type: "table";
      eyebrow: string;
      heading: Heading;
      intro?: string;
      columns: string[];
      rows: string[][];
    }
  | {
      type: "bullets";
      eyebrow: string;
      heading: Heading;
      intro?: string;
      /** Closing paragraph(s) rendered below the items - mirrors prose-list's
       * closing field, for source copy that wraps up after the bullet items. */
      closing?: string[];
      items: { title: string; desc: string }[];
    };

export interface Service {
  slug: string;
  /** "01" – "08", shown in the eyebrow and used for ordering. */
  num: string;
  /** Short label used on the /services index card and in nav/footer lists. */
  shortName: string;
  /** Icon used on the /services index card. */
  icon: IconKey;
  /** Eyebrow above the H1. */
  category: string;
  /** H1, with the accent word picked out in serif italic. */
  title: Heading;
  /** Plain-text H1 for metadata, schema, and aria labels. */
  titlePlain: string;
  /** Hero lede — the spec's service subtitle. */
  lede: string;
  metaTitle: string;
  metaDescription: string;
  image: string;
  /** Two short stats/claims shown on the hero rule. */
  heroMeta: [string, string];
  /** Hero primary CTA label. Defaults to "Get your free audit" when omitted. */
  heroCtaLabel?: string;
  /** Optional second hero CTA. Hero shows only one button unless this is set. */
  heroSecondaryCta?: { label: string; href: string };
  blocks: Block[];
  cta: {
    heading: Heading;
    body: string;
    label: string;
    /** Overrides the default "See {shortName} pricing" -> /pricing link. */
    secondaryCta?: { label: string; href: string };
  };
}

export const services: Service[] = [
  // ───────────────────────────────────────────────────────────── 01
  {
    slug: "ai-visibility-optimization",
    num: "01",
    shortName: "AI Visibility Optimization",
    icon: "bot",
    category: "AI Search Visibility",
    title: { pre: "AI Visibility Optimization for the", accent: "New Era", post: " of Search" },
    titlePlain: "AI Visibility Optimization for the New Era of Search",
    lede: "Search is changing. People are increasingly asking AI-powered tools for recommendations, comparisons, explanations, and answers instead of relying only on traditional search results. That creates another layer of visibility for businesses to consider. AI Visibility Optimization helps businesses build a stronger digital presence across the information and signals that AI-powered search systems may use to understand a company, its services, its expertise, and its brand. At Rizing Metrics, we combine search engine optimization, content strategy, entity signals, structured information, and digital authority to help businesses build a stronger foundation for visibility across modern search. We are based in Maryland and work with businesses across the United States.",
    // Primary keyword: ai visibility optimization (590/mo, KD 29).
    // Description opens as a definition, the construction Google's AI
    // Overview lifted from the homepage.
    metaTitle: "AI Visibility Optimization Services | Rizing Metrics",
    metaDescription:
      "Rizing Metrics provides AI visibility optimization, helping businesses get named and described accurately in ChatGPT, Gemini, Perplexity and AI Overviews.",
    image: "/images/ai-visibility-hero.png",
    heroMeta: ["ChatGPT · Gemini · Claude · Perplexity", "Maryland · United States"],
    heroCtaLabel: "Request an AI Visibility Assessment",
    heroSecondaryCta: { label: "Talk to Rizing Metrics", href: "/contact" },
    blocks: [
      {
        type: "prose",
        eyebrow: "Service area",
        heading: { pre: "AI Visibility Optimization in Maryland and Across the", accent: "United States" },
        paragraphs: [
          "Rizing Metrics provides AI visibility optimization to businesses in St. Mary's County, Calvert County and Charles County, and to companies across the United States.",
          "AI tools assemble their answers from many sources at once. The work is the same whether a business serves one county or the whole country: give those sources one consistent, accurate account of what the business does.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Overview",
        heading: { pre: "Understanding AI Visibility", accent: "Optimization" },
        paragraphs: [
          "AI Visibility Optimization is the process of improving how clearly and consistently a business is represented across the digital sources that AI-powered search systems can access and interpret.",
          "Traditional SEO focuses heavily on helping search engines discover, understand, and rank web pages.",
          "AI search introduces another consideration.",
          "Systems such as ChatGPT, Gemini, Claude, Perplexity, and other AI-powered search experiences may draw information from websites, business profiles, publications, databases, structured data, and other online sources when generating responses.",
          "That means your website alone may not tell the complete story of your business.",
          "Your company name, services, locations, expertise, authors, publications, profiles, and other digital signals should communicate a consistent picture of who you are and what you do.",
          "Our AI visibility optimization process focuses on strengthening those signals.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Search behavior",
        heading: { pre: "Why AI Search", accent: "Visibility", post: " Matters" },
        paragraphs: [
          "Search behavior is becoming more conversational.",
          "Instead of searching for a few keywords and opening several websites, a potential customer may ask an AI system a much more specific question.",
          "For example:",
          "\"What are the best SEO agencies for a local business in Maryland?\"",
          "Or:",
          "\"Which companies specialize in AI search optimization?\"",
          "The response may include businesses, sources, recommendations, or explanations based on information available to the AI system.",
          "You cannot control which businesses an AI system mentions or how it generates an answer.",
          "What you can control is the quality and consistency of the information available about your business.",
          "That is where AI search visibility becomes important.",
          "A stronger digital presence can make it easier for search systems and AI-powered tools to understand:",
        ],
        items: [
          "What your business does",
          "Which services you provide",
          "Who your services are for",
          "Where you operate",
          "What subjects you have expertise in",
          "How your brand is connected to relevant topics",
          "Which external sources mention or reference your business",
          "Whether information about your business is consistent across the web",
        ],
        closing: ["AI Visibility Optimization brings these areas together into a practical strategy."],
      },
      {
        type: "cards",
        eyebrow: "Signals we review",
        heading: { pre: "What We Optimize for", accent: "AI Search" },
        intro:
          "AI search optimization is not about inserting a particular phrase into your website and expecting an AI system to recommend you. The work is broader than that. We examine the digital signals that contribute to how your business can be understood and represented online.",
        items: [
          {
            num: "01",
            icon: "database",
            title: "Business and Entity Signals",
            desc: "We review how your business is represented across important digital properties. This can include your business name, services, location, organization information, profiles, author information, and relationships between your brand and relevant topics. The goal is to create greater consistency across your digital presence.",
          },
          {
            num: "02",
            icon: "fileText",
            title: "Content Structure and Topical Relevance",
            desc: "AI systems need context. We review whether your content clearly explains what your business knows, what it offers, and which questions it can help answer. This includes examining existing pages, service content, supporting resources, topical coverage, and the relationship between related pieces of content. Where appropriate, we develop content structures that make important information easier to understand and navigate.",
          },
          {
            num: "03",
            icon: "code",
            title: "Structured Data",
            desc: "Structured data helps search engines interpret specific information about a website and its content. We review relevant schema implementation and identify opportunities to provide clearer machine-readable information about your organization, services, locations, authors, and other applicable entities. Structured data does not guarantee AI visibility, but accurate implementation can provide useful context to search systems.",
          },
          {
            num: "04",
            icon: "globe",
            title: "Digital Sources and Brand Mentions",
            desc: "Your website is only one source of information about your business. We examine relevant third-party sources, directories, publications, profiles, and other online references that contribute to your broader digital footprint. Where appropriate, we identify inconsistencies, missing information, and opportunities to strengthen your presence.",
          },
          {
            num: "05",
            icon: "shield",
            title: "Authority and Trust Signals",
            desc: "AI visibility is connected to the broader quality of your digital presence. Relevant links, editorial mentions, reputable publications, expert content, business profiles, and other authority signals can help establish a stronger online footprint. This is where AI visibility can overlap with traditional SEO, digital PR, and link building.",
          },
        ],
      },
      {
        type: "steps",
        eyebrow: "Process",
        heading: { pre: "Our AI Visibility Optimization", accent: "Process" },
        intro:
          "Every business has a different digital footprint, so we do not start with a fixed checklist and apply the same recommendations to everyone. We start by understanding what already exists.",
        items: [
          {
            label: "Assess Your Current AI Visibility",
            desc: "We examine how your business currently appears across relevant AI-powered search experiences and identify how consistently your business is represented. We look at your brand, services, locations, competitors, topics, and the types of questions that matter to your customers. This gives us a starting point.",
          },
          {
            label: "Analyze Your Digital Footprint",
            desc: "Next, we examine the online information that supports your brand. This can include your website, business profiles, structured data, relevant directories, external mentions, publications, and other sources connected to your business. We look for gaps, inconsistencies, and opportunities.",
          },
          {
            label: "Identify Content and Entity Gaps",
            desc: "We determine whether search systems have enough useful information to understand your business and its areas of expertise. This may reveal missing service information, weak topical coverage, unclear entity relationships, inconsistent business information, or content that does not adequately address important customer questions.",
          },
          {
            label: "Build an Optimization Strategy",
            desc: "We turn the findings into a practical roadmap. Depending on your situation, the strategy may include website improvements, content restructuring, structured data, entity optimization, digital PR, link building, local SEO, or other supporting SEO work. Not every business needs every tactic.",
          },
          {
            label: "Implement and Improve",
            desc: "Once priorities are established, we work through the recommendations and monitor the broader search presence over time. AI search continues to evolve, so optimization should not be treated as a one-time technical setup.",
          },
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Works alongside SEO",
        heading: { pre: "AI SEO and Traditional SEO Work", accent: "Together" },
        paragraphs: [
          "AI search optimization does not replace traditional SEO.",
          "Your website still needs to be crawlable, technically sound, relevant, useful, and authoritative.",
          "That is why our AI SEO approach works alongside traditional search optimization.",
          "For example, a business may need:",
        ],
        items: [
          "[Technical SEO](/services/technical-seo) to improve how its website is crawled and understood",
          "[Organic SEO](/services/organic-seo-services) to build visibility around relevant searches",
          "[Local SEO](/services/local-seo) to strengthen location-based visibility",
          "[Google Maps SEO and Business Profile Optimization](/services/google-business-profile-optimization) to improve its local presence",
          "[Answer Engine Optimization](/services/answer-engine-optimization) to structure content around important questions",
          "[Link Building & Digital PR](/services/link-building-digital-pr) to develop authority and external recognition",
          "AI Visibility Optimization to strengthen its presence across AI-powered search",
        ],
        closing: ["These areas can support one another when they are planned as part of a broader search strategy."],
      },
      {
        type: "prose-list",
        eyebrow: "The broader ecosystem",
        heading: { pre: "AI Visibility Across Modern Search", accent: "Platforms" },
        paragraphs: [
          "AI-powered search is not limited to one platform.",
          "Different systems use different technologies, sources, retrieval methods, and models. Their behavior can also change over time.",
          "Our approach considers the broader AI search ecosystem, including platforms such as:",
        ],
        items: ["ChatGPT", "Google AI search experiences", "Gemini", "Claude", "Perplexity"],
        closing: [
          "The objective is not to promise placement on a particular platform.",
          "Instead, we focus on improving the underlying digital presence that helps search and AI systems better understand your business.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Who this is for",
        heading: { pre: "Who Can Benefit From", accent: "AI Visibility", post: " Optimization?" },
        intro:
          "AI visibility can matter to businesses that rely on online discovery and want to prepare for changing search behavior. This can include:",
        items: [
          {
            num: "01",
            icon: "mapPin",
            title: "Local Businesses",
            desc: "Businesses that depend on customers searching for services within a specific city, county, or region can benefit from stronger local and AI search signals.",
          },
          {
            num: "02",
            icon: "users",
            title: "Professional Services",
            desc: "Law firms, consultants, agencies, financial businesses, healthcare organizations, and other professional service providers often need strong expertise and trust signals across their digital presence.",
          },
          {
            num: "03",
            icon: "trendingUp",
            title: "B2B Companies",
            desc: "B2B buyers frequently research companies, products, and solutions before making contact. A clear and authoritative digital presence can support that research process.",
          },
          {
            num: "04",
            icon: "store",
            title: "E-commerce and Product Businesses",
            desc: "Product-focused businesses need clear information about their products, categories, brand, and expertise across their digital ecosystem.",
          },
          {
            num: "05",
            icon: "globe",
            title: "National Businesses",
            desc: "Businesses serving customers across multiple states can use AI visibility optimization as part of a broader national SEO strategy.",
          },
        ],
      },
      {
        type: "prose",
        eyebrow: "Our philosophy",
        heading: { pre: "What Makes Our Approach", accent: "Different", post: "?" },
        paragraphs: [
          "We do not treat AI visibility as a collection of tricks designed to influence a particular AI response.",
          "There is no reliable shortcut that guarantees a business will appear in every AI-generated answer.",
          "Instead, we focus on the fundamentals that make a business easier to understand online.",
          "That means looking at the complete picture:",
          "Your website. Your content. Your entity signals. Your local presence. Your authority. Your external mentions. Your technical foundation.",
          "When these areas work together, your business has a stronger digital foundation for both traditional and AI-powered search.",
        ],
      },
      {
        type: "prose",
        eyebrow: "The core idea",
        heading: { pre: "AI Visibility Is About Being", accent: "Understood" },
        paragraphs: [
          "Visibility starts with understanding.",
          "If search systems cannot clearly determine what your business does, where you operate, which services you provide, or why your information is relevant, visibility becomes more difficult.",
          "AI Visibility Optimization helps address that problem by creating a clearer and more consistent digital representation of your business.",
          "We focus on the information that matters rather than chasing every new AI search trend.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Why Rizing Metrics",
        heading: { pre: "Why Work With", accent: "Rizing Metrics", post: "?" },
        paragraphs: [
          "Rizing Metrics combines AI search optimization with established SEO practices.",
          "Our approach considers both sides of modern search rather than treating AI visibility as a completely separate marketing channel.",
          "We look at your existing search presence, identify the areas that need attention, and build a strategy around your actual business and market.",
          "You do not need to know exactly which AI SEO service you need before speaking with us.",
          "We can help identify where the strongest opportunities are and determine whether AI Visibility Optimization should be part of your broader SEO strategy.",
          "Based in Maryland. Serving businesses across the United States.",
        ],
        ctaLink: { label: "Book a Free 15-Minute Consultation", href: "/#consultation", primary: true },
      },
    ],
    cta: {
      heading: { pre: "Build a Stronger Presence Across Modern", accent: "Search" },
      body: "Your customers are finding information in more ways than they did a few years ago. Google remains important. Local search remains important. And AI-powered search is becoming another part of how people research businesses and make decisions. Your digital presence needs to communicate clearly across all of them. Let us assess where your business stands and identify the opportunities worth pursuing.",
      label: "Request an AI Visibility Assessment",
      secondaryCta: { label: "Talk to Rizing Metrics", href: "/contact" },
    },
  },

  // ───────────────────────────────────────────────────────────── 02
  {
    slug: "organic-seo-services",
    num: "02",
    shortName: "Organic SEO Services",
    icon: "search",
    category: "Organic SEO Services",
    title: { pre: "Organic SEO Services That Build Long-Term", accent: "Search", post: " Visibility" },
    titlePlain: "Organic SEO Services That Build Long-Term Search Visibility",
    lede: "Your website needs more than a collection of keywords to perform well in organic search. It needs a clear structure, useful content, strong relevance, and a technical foundation that search engines can understand. Rizing Metrics provides organic SEO services designed to improve how your website is discovered, understood, and evaluated in Google search. We combine technical improvements, on-page optimization, content strategy, keyword research, and authority building around the needs of your business.",
    // Primary keyword: organic seo services (4,400/mo, KD 21).
    // Description opens as a definition, the construction Google's AI
    // Overview lifted from the homepage.
    metaTitle: "Organic SEO Services | Rizing Metrics",
    metaDescription:
      "Rizing Metrics provides organic SEO services, improving website visibility, content quality and search performance. Serving Maryland and the United States.",
    image: "/images/organic-seo-services.png",
    heroMeta: ["Content · Technical · Authority", "Maryland · United States"],
    heroCtaLabel: "Request an SEO Strategy Consultation",
    heroSecondaryCta: { label: "Explore Our SEO Services", href: "/services" },
    blocks: [
      {
        type: "prose",
        eyebrow: "Service area",
        heading: { pre: "Organic SEO Services in Maryland and Across the", accent: "United States" },
        paragraphs: [
          "Rizing Metrics provides organic SEO services to businesses in St. Mary's County, Calvert County and Charles County, and to companies across the United States.",
          "Organic search rewards depth and consistency rather than location, so the work carries across markets. Where a business is local, we add the location signals that decide whether it appears for nearby searches.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Overview",
        heading: { pre: "Understanding", accent: "Organic SEO" },
        paragraphs: [
          "Organic SEO is the process of improving a website so that it can earn visibility in unpaid search results.",
          "That work starts with understanding what your potential customers search for, how search engines interpret your website, and where your competitors are earning visibility. From there, the focus moves into the areas that can improve your site's ability to compete.",
          "Our organic SEO services can include technical improvements, keyword research, on-page optimization, content development, internal linking, digital PR, and authority-building activities.",
          "The goal is to create a website that is useful to people and easier for search engines to understand.",
          "Organic SEO is not about making a few changes and expecting permanent results. Search results change, competitors improve, customer behavior evolves, and websites continue to develop. A strong SEO strategy needs ongoing attention.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Why it matters",
        heading: { pre: "Why Organic Search Still", accent: "Matters" },
        paragraphs: [
          "People continue to use search engines to compare businesses, research products, find services, answer questions, and make purchasing decisions.",
          "Paid advertising can put a business in front of an audience quickly, but organic search can build visibility around the searches that matter to your business over time.",
          "A well-optimized website can also support other marketing channels. Content created for organic search can help sales teams answer customer questions, support paid campaigns, strengthen internal linking, and give AI-powered search systems more useful information about your business.",
          "Organic SEO is therefore not isolated from the rest of your marketing. It can become part of the foundation that supports your wider digital presence.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Scope of work",
        heading: { pre: "What Our Organic SEO Services", accent: "Cover" },
        intro:
          "Every website has different problems and opportunities, so we do not treat SEO as a fixed checklist. Our work can include several areas depending on your website, industry, competition, and current search visibility.",
        items: [
          {
            num: "01",
            icon: "search",
            title: "Keyword Research and Search Intent",
            desc: "We research the searches that are relevant to your products, services, customers, and business goals. The focus is not simply on finding keywords with high search volume. We also consider search intent, competition, relevance, commercial value, and how a topic fits into the wider structure of your website.",
          },
          {
            num: "02",
            icon: "fileText",
            title: "On-Page SEO",
            desc: "We improve the elements of your pages that help search engines and visitors understand what each page is about. This can include page titles, headings, content structure, internal links, image optimization, keyword targeting, metadata, and other relevant on-page elements.",
          },
          {
            num: "03",
            icon: "listChecks",
            title: "SEO Content Strategy",
            desc: "Content should have a purpose. We identify topics and content opportunities that can help your website answer the questions your audience is actually asking. Where appropriate, we organize related topics into a logical structure so your website can build stronger topical relevance.",
          },
          {
            num: "04",
            icon: "wrench",
            title: "Technical SEO",
            desc: "Technical problems can prevent search engines from properly accessing, understanding, or indexing important pages. We can identify issues involving crawling, indexing, site architecture, redirects, canonicalization, structured data, page performance, mobile usability, and other technical areas. For deeper technical work, we can also coordinate with developers when implementation requires changes to the website.",
          },
          {
            num: "05",
            icon: "link",
            title: "Internal Linking and Site Structure",
            desc: "A strong internal linking structure helps visitors navigate your website and gives search engines additional context about the relationship between pages. We review important pages, topic relationships, navigation paths, and internal links to identify opportunities for a clearer website structure.",
          },
          {
            num: "06",
            icon: "megaphone",
            title: "Off-Page SEO and Authority",
            desc: "Search visibility is influenced by signals beyond your own website. Depending on the strategy, we can work on link building, digital PR, brand mentions, and other authority-building activities that support your website's overall credibility. Our approach focuses on relevance and quality rather than acquiring links simply to increase a number. For dedicated authority work, see [Link Building & Digital PR](/services/link-building-digital-pr).",
          },
          {
            num: "07",
            icon: "fileText",
            title: "Content Optimization",
            desc: "Existing content can often provide opportunities without requiring an entirely new page. We review pages that may have strong potential but lack sufficient relevance, depth, structure, or alignment with search intent. Where appropriate, we improve and reorganize that content instead of creating more pages unnecessarily.",
          },
        ],
      },
      {
        type: "steps",
        eyebrow: "Process",
        heading: { pre: "Our Organic SEO", accent: "Process" },
        intro: "Good SEO starts with understanding the website before making recommendations.",
        items: [
          {
            label: "Understand Your Business",
            desc: "We begin by learning about your business, customers, products or services, competitors, and the markets you want to reach. This gives us the context needed to distinguish valuable search opportunities from keywords that may have little business value.",
          },
          {
            label: "Audit Your Search Foundation",
            desc: "We examine your website's current SEO foundation, including technical accessibility, indexing, site structure, content, internal links, and existing search visibility. This helps us identify issues that should be addressed before focusing heavily on growth opportunities. For a detailed standalone assessment, see [Website SEO Audit](/services/website-seo-audit).",
          },
          {
            label: "Research Search Opportunities",
            desc: "We analyze relevant keywords, topics, competitors, and search intent to determine where your website has opportunities to improve. We look beyond individual keywords and consider how different searches fit into broader topics and customer journeys.",
          },
          {
            label: "Build the SEO Strategy",
            desc: "We prioritize recommendations based on potential value, difficulty, relevance, and implementation requirements. You receive a clear direction for what should be improved, what should be created, and what should be prioritized first.",
          },
          {
            label: "Optimize and Implement",
            desc: "Depending on the engagement, we can work on content, on-page SEO, internal linking, technical improvements, and other areas included in the strategy. When development work is required, we provide clear recommendations for implementation.",
          },
          {
            label: "Measure and Improve",
            desc: "SEO requires ongoing evaluation. We monitor relevant search performance and use the data to identify what is improving, what needs more work, and where new opportunities have emerged. The strategy can then be adjusted as your website, competitors, and search environment change.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Who this is for",
        heading: { pre: "Organic SEO for Different Types of", accent: "Businesses" },
        intro: "SEO strategy should reflect the way a business actually generates customers.",
        items: [
          {
            num: "01",
            icon: "store",
            title: "Small Businesses",
            desc: "Small businesses often need to compete with larger companies without wasting resources on searches that are unlikely to generate customers. We focus on relevant search opportunities, strong website fundamentals, useful content, and realistic priorities.",
          },
          {
            num: "02",
            icon: "users",
            title: "Professional Services",
            desc: "Law firms, consultants, agencies, financial businesses, healthcare organizations, and other professional service companies often depend on trust and expertise. SEO can help organize that expertise into useful content and pages that answer the questions potential clients ask before contacting a business.",
          },
          {
            num: "03",
            icon: "trendingUp",
            title: "B2B Companies",
            desc: "B2B buyers often conduct extensive research before speaking with a sales team. Organic SEO can help your company become visible for the problems, solutions, products, and questions that appear throughout that research process.",
          },
          {
            num: "04",
            icon: "barChart",
            title: "E-commerce Businesses",
            desc: "E-commerce SEO involves more than optimizing individual product pages. Category architecture, product content, internal linking, technical accessibility, structured data, and search intent all influence how an online store can compete in organic search.",
          },
          {
            num: "05",
            icon: "globe",
            title: "National Businesses",
            desc: "Businesses serving customers across the United States need an SEO strategy that can scale beyond a single local market. We can structure content and search targeting around national demand while maintaining clear relevance to the products and services being offered.",
          },
        ],
      },
      {
        type: "prose",
        eyebrow: "Works alongside AI visibility",
        heading: { pre: "Organic SEO and AI Search Work", accent: "Together" },
        paragraphs: [
          "Search is changing, but strong website fundamentals remain important.",
          "AI-powered search systems rely on information from websites and other digital sources to understand businesses, topics, products, and services. Clear content, strong entity signals, useful information, and a well-structured website can therefore support visibility across more than traditional search results.",
          "This is where organic SEO and AI Visibility Optimization can work together.",
          "Organic SEO focuses heavily on improving your website's ability to compete in traditional search.",
          "AI Visibility Optimization focuses on strengthening the information and signals that can help AI-powered search systems understand your business.",
          "The two approaches can complement each other without being treated as the same service.",
        ],
        ctaLink: { label: "Learn About AI Visibility Optimization", href: "/services/ai-visibility-optimization" },
      },
      {
        type: "prose",
        eyebrow: "No shortcuts",
        heading: { pre: "SEO Without the Shortcut", accent: "Mentality" },
        paragraphs: [
          "SEO recommendations are easy to produce. Good SEO decisions require context.",
          "We do not believe every website needs the same number of blog posts, the same keyword density, or the same link-building package.",
          "Our approach starts with the business and the website.",
          "We look at where your site currently stands, what your competitors are doing, what your customers are searching for, and which improvements are most likely to make a meaningful difference.",
          "That means some recommendations may involve creating new content. Others may involve improving pages you already have, fixing technical issues, restructuring your website, strengthening internal links, or removing content that serves little purpose.",
          "The objective is to build a stronger search foundation rather than chase isolated SEO metrics.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Why Rizing Metrics",
        heading: { pre: "Why Businesses Choose Rizing Metrics for", accent: "Organic SEO" },
        items: [
          {
            num: "01",
            icon: "listChecks",
            title: "Strategy Before Execution",
            desc: "We start by understanding the problem before recommending the work.",
          },
          {
            num: "02",
            icon: "search",
            title: "Business-Relevant SEO",
            desc: "Search volume alone does not determine whether a keyword is valuable. We consider relevance, intent, competition, and business objectives.",
          },
          {
            num: "03",
            icon: "gauge",
            title: "Clear Priorities",
            desc: "SEO can produce an overwhelming list of recommendations. We focus on identifying what should be addressed first and why.",
          },
          {
            num: "04",
            icon: "fileText",
            title: "Human-Reviewed Content",
            desc: "Content should be useful to the people reading it. We focus on clarity, relevance, structure, and subject depth rather than producing pages simply to increase the number of URLs on a website.",
          },
          {
            num: "05",
            icon: "code",
            title: "Technical and Content Alignment",
            desc: "Technical SEO and content strategy should support each other. We consider both sides when developing an organic search strategy.",
          },
          {
            num: "06",
            icon: "mapPin",
            title: "Maryland-Based, USA Focused",
            desc: "Rizing Metrics is a Maryland-based AI SEO agency working with businesses across the United States. Our Maryland roots are in St. Mary's County, Calvert County, Charles County, and Southern Maryland, while our services support businesses in communities, cities, and markets nationwide.",
          },
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope",
        heading: { pre: "What Can Organic SEO", accent: "Improve", post: "?" },
        paragraphs: [
          "A well-planned SEO strategy can address several areas of a website's search presence.",
          "Depending on the starting point, the work may focus on:",
        ],
        items: [
          "Improving page relevance for important searches",
          "Building clearer website architecture",
          "Creating stronger topical coverage",
          "Improving existing content",
          "Identifying new content opportunities",
          "Addressing technical SEO issues",
          "Strengthening internal linking",
          "Improving crawlability and indexability",
          "Building relevant authority signals",
          "Supporting organic search traffic growth",
          "Creating clearer paths from search discovery to conversion",
        ],
        closing: [
          "The specific priorities depend on the website and its competitive environment.",
          "We do not promise a specific ranking position or traffic increase before understanding the site and the market.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Fit check",
        heading: { pre: "Is Organic SEO Right for Your", accent: "Business", post: "?" },
        paragraphs: ["Organic SEO can be a strong fit if:"],
        items: [
          "Your customers use Google to research your products or services.",
          "Your website has useful information that is not receiving enough search visibility.",
          "Your competitors consistently appear for searches that matter to your business.",
          "Your website has grown without a clear SEO structure.",
          "Your existing traffic is not aligned with the customers you want.",
          "You want to build a stronger long-term search presence.",
          "You are investing in content but do not have a clear search strategy behind it.",
        ],
        closing: [
          "If your main challenge is technical accessibility, [Technical SEO](/services/technical-seo) may be the better starting point.",
          "If your main goal is local visibility, [Local SEO](/services/local-seo) may be more appropriate.",
          "If you need to understand the current condition of your website before deciding what to do, start with a [Website SEO Audit](/services/website-seo-audit).",
        ],
      },
    ],
    cta: {
      heading: { pre: "Build a Stronger Organic Search", accent: "Presence" },
      body: "Your website does not need more SEO activity for the sake of activity. It needs a strategy based on your business, your customers, and the search opportunities that matter. Rizing Metrics can help you identify where your website stands, where opportunities exist, and what should be prioritized next.",
      label: "Request an SEO Strategy Consultation",
      secondaryCta: { label: "Talk to Rizing Metrics", href: "/contact" },
    },
  },

  // ───────────────────────────────────────────────────────────── 03
  {
    slug: "local-seo",
    num: "03",
    shortName: "Local SEO",
    icon: "mapPin",
    category: "Local SEO Services",
    title: { pre: "Local SEO Services in Maryland That Improve Your Visibility in Local", accent: "Search" },
    titlePlain: "Local SEO Services That Improve Your Visibility in Local Search",
    lede: "When customers search for businesses near them, your visibility in local search can influence whether they discover your business, visit your website, call your team, or choose another company. Rizing Metrics provides local SEO services designed to strengthen your presence across local search, Google Maps, your Google Business Profile, and your website. We combine local optimization with broader SEO strategy so your business has a consistent and useful presence wherever customers are searching.",
    // Targets "local seo maryland" (320/mo, KD 3 in Semrush US) rather than
    // "local seo services" (27,100/mo, KD 46). The national term stays in the
    // H1 and body so the page is positioned for it once authority is rebuilt,
    // but the title takes the reachable phrase. The description is written as
    // a definition sentence because that construction is what Google's AI
    // Overview lifted from the homepage.
    metaTitle: "Local SEO Services in Maryland | Rizing Metrics",
    metaDescription:
      "Rizing Metrics provides local SEO services in Maryland, improving visibility in local search, Google Maps and AI answers. Serving Southern Maryland.",
    image: "/images/local-seo-map.png",
    heroMeta: ["Google Maps · GBP · On-Page", "Maryland · United States"],
    heroCtaLabel: "Request a Local SEO Strategy Consultation",
    heroSecondaryCta: { label: "Explore Our SEO Services", href: "/services" },
    blocks: [
      {
        type: "prose",
        eyebrow: "Service area",
        heading: { pre: "Local SEO Services in Maryland and Across the", accent: "United States" },
        paragraphs: [
          "Rizing Metrics provides local SEO services in Maryland, working with businesses in St. Mary's County, Calvert County and Charles County, and with companies across the United States.",
          "Local search is distance-weighted, which means a business in Lexington Park competes on different terms than a business in Baltimore. We work on the signals that decide which businesses appear when someone searches nearby, and on the wider search presence that matters regardless of location.",
        ],
        ctaLink: { label: "See all our SEO services in Maryland", href: "/maryland" },
      },
      {
        type: "prose",
        eyebrow: "Overview",
        heading: { pre: "Understanding", accent: "Local SEO" },
        paragraphs: [
          "Local SEO is the process of improving a business's visibility when people search for products, services, or businesses in a specific geographic area.",
          "It involves more than adding a city name to your website. Effective local search engine optimization considers your Google Business Profile, website content, business information, location signals, reviews, local relevance, links, and the consistency of your overall online presence.",
          "The goal is to make your business easier for search engines to understand and easier for potential customers to find when location matters to their search.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Why it matters",
        heading: { pre: "Why Local Search Matters for Your", accent: "Business" },
        paragraphs: [
          "People often search with a specific location or with local intent when they need a nearby business.",
          "Examples include searches such as:",
        ],
        items: [
          "Plumber near me",
          "Dentist in Maryland",
          "HVAC company in Lexington Park",
          "Roofing contractor near me",
          "Marketing agency in Maryland",
          "Local accounting firm",
        ],
        closing: [
          "For these searches, traditional organic rankings are only part of the picture. Local results, map listings, business information, reviews, and website pages can all contribute to how customers discover a business.",
          "A strong local SEO strategy helps connect these different search signals instead of treating them as separate marketing activities.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Scope of work",
        heading: { pre: "What Our Local SEO Services", accent: "Cover" },
        items: [
          {
            num: "01",
            icon: "mapPin",
            title: "Google Business Profile Optimization",
            desc: "Your [Google Business Profile](/services/google-business-profile-optimization) is an important part of local search visibility. We review and optimize the profile information, categories, services, business description, media, and other relevant elements to improve clarity and consistency.",
          },
          {
            num: "02",
            icon: "search",
            title: "Local Keyword Research",
            desc: "We identify the searches that matter to your business, including location-based searches, service-specific searches, and searches that indicate strong local intent. The goal is not to target every possible location keyword. We focus on searches that are relevant to what your business actually offers.",
          },
          {
            num: "03",
            icon: "fileText",
            title: "Local On-Page SEO",
            desc: "We optimize important website pages around relevant services and locations while keeping the content useful for visitors. This can include page titles, headings, content structure, internal links, location information, service pages, and other on-page elements.",
          },
          {
            num: "04",
            icon: "globe",
            title: "Google Maps SEO",
            desc: "Google Maps is an important discovery channel for many local businesses. We evaluate the signals that support your local presence and identify opportunities to improve your overall Maps visibility.",
          },
          {
            num: "05",
            icon: "listChecks",
            title: "Local Citations and Business Information",
            desc: "Consistent business information across relevant directories and platforms can help reinforce how search engines understand your business. We identify important citation and business listing opportunities and address inconsistencies where they exist.",
          },
          {
            num: "06",
            icon: "fileText",
            title: "Local Content Strategy",
            desc: "Local content should have a purpose beyond repeating a city name. We develop content opportunities around services, customer questions, locations, and topics that are genuinely relevant to the communities and markets you serve.",
          },
          {
            num: "07",
            icon: "quote",
            title: "Reviews and Reputation Signals",
            desc: "Reviews can influence how potential customers evaluate a business and are also an important part of the broader local search ecosystem. We help establish a practical review strategy that encourages legitimate customer feedback without relying on manipulative tactics.",
          },
          {
            num: "08",
            icon: "megaphone",
            title: "Local Link Building and Digital PR",
            desc: "Relevant local and industry references can strengthen your broader search presence. Where appropriate, local SEO can work alongside [digital PR and link-building](/services/link-building-digital-pr) efforts to build stronger authority around your business.",
          },
        ],
      },
      {
        type: "steps",
        eyebrow: "Process",
        heading: { pre: "Our Local SEO", accent: "Process" },
        items: [
          {
            label: "Understand Your Business",
            desc: "We start by understanding your services, customers, locations, competitors, and the areas where you want to build visibility.",
          },
          {
            label: "Audit Your Local Search Presence",
            desc: "We review your website, Google Business Profile, local listings, location signals, existing visibility, and relevant search factors.",
          },
          {
            label: "Research Local Search Opportunities",
            desc: "We identify valuable local searches based on your services, locations, customer intent, and competitive landscape.",
          },
          {
            label: "Build the Local SEO Strategy",
            desc: "We prioritize the opportunities that make the most sense for your business rather than applying the same checklist to every company.",
          },
          {
            label: "Optimize and Implement",
            desc: "We work through the agreed improvements across your website, local presence, business information, content, and other relevant areas.",
          },
          {
            label: "Monitor and Improve",
            desc: "Local search changes over time. We review performance, identify new opportunities, and adjust the strategy as your business and search landscape develop.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Who this is for",
        heading: { pre: "Local SEO for Different Types of", accent: "Businesses" },
        items: [
          {
            num: "01",
            icon: "store",
            title: "Small Businesses",
            desc: "Local SEO can help smaller businesses build a stronger search presence in the communities they serve without trying to compete nationally for every keyword.",
          },
          {
            num: "02",
            icon: "users",
            title: "Professional Services",
            desc: "Law firms, accountants, consultants, agencies, healthcare providers, and other professional services can use local SEO to connect relevant services with geographic search intent.",
          },
          {
            num: "03",
            icon: "wrench",
            title: "Home Services",
            desc: "Contractors, HVAC companies, plumbers, electricians, landscapers, and other service-area businesses often depend heavily on local discovery.",
          },
          {
            num: "04",
            icon: "mapPin",
            title: "Multi-Location Businesses",
            desc: "Businesses operating across multiple locations need a structured approach to location pages, business profiles, local content, and location-specific search signals.",
          },
          {
            num: "05",
            icon: "trendingUp",
            title: "B2B Businesses",
            desc: "B2B companies can also benefit from local search visibility, particularly when customers search for suppliers, manufacturers, consultants, offices, or specialized services within a geographic market.",
          },
        ],
      },
      {
        type: "prose",
        eyebrow: "Works alongside GBP",
        heading: { pre: "Local SEO and Google Business Profile Optimization Work", accent: "Together" },
        paragraphs: [
          "Your Google Business Profile is an important part of local SEO, but local search visibility does not depend on the profile alone.",
          "Your website, service pages, location relevance, business information, reviews, links, and broader search signals can all contribute to your local presence.",
          "That is why we treat Google Business Profile optimization as one part of a broader local SEO strategy.",
        ],
        ctaLink: { label: "Google Maps SEO", href: "/services/google-business-profile-optimization" },
      },
      {
        type: "prose",
        eyebrow: "Works alongside organic SEO",
        heading: { pre: "Local SEO and Organic SEO Work", accent: "Together" },
        paragraphs: [
          "Local SEO and [organic SEO](/services/organic-seo-services) serve different search situations, but they often support each other.",
          "Your website needs to communicate what your business does, which services you provide, and where you operate. Local SEO then adds the geographic context that helps search engines connect those services with relevant local searches.",
          "For many businesses, the strongest strategy combines:",
          "Technical foundation → Relevant content → Local signals → Authority → Better search visibility",
        ],
      },
      {
        type: "prose",
        eyebrow: "No keyword stuffing",
        heading: { pre: "Local SEO Without Keyword", accent: "Stuffing" },
        paragraphs: [
          "Adding the same city or service keyword to every page does not create a strong local SEO strategy.",
          "We focus on relevance and clarity instead.",
          "That means creating useful location and service pages when there is a genuine reason for them, keeping business information consistent, improving the site's structure, and building content around real customer needs.",
          "Local SEO should help people understand your business, not make your website harder to read.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Maryland focus",
        heading: { pre: "Maryland Local SEO for Businesses That Serve Local", accent: "Customers" },
        paragraphs: [
          "Rizing Metrics is based in Maryland and works with businesses across the state as well as companies throughout the United States.",
          "Our Maryland local SEO focus includes businesses serving areas such as St. Mary's County, Calvert County, Charles County, and Southern Maryland, along with businesses operating in other Maryland markets.",
          "If your business serves a specific Maryland community, we can build the local search strategy around your services, locations, customers, and competitive environment.",
          "We also work with businesses outside Maryland that need a broader local SEO strategy across their target markets.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope",
        heading: { pre: "What Can Local SEO", accent: "Improve", post: "?" },
        paragraphs: ["A properly structured local SEO strategy can help improve the search foundation around:"],
        items: [
          "Local search relevance",
          "Google Maps presence",
          "Google Business Profile visibility",
          "Local website pages",
          "Location and service relevance",
          "Business information consistency",
          "Local content",
          "Review strategy",
          "Internal linking",
          "Local authority",
          "Organic search visibility",
          "Customer discovery",
        ],
        closing: [
          "Search visibility depends on many factors, including competition, market demand, business relevance, and changes to search algorithms. We do not promise specific rankings or positions.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Why Rizing Metrics",
        heading: { pre: "Why Businesses Choose Rizing Metrics for", accent: "Local SEO" },
        items: [
          {
            num: "01",
            icon: "listChecks",
            title: "Strategy Before Execution",
            desc: "We do not begin with a generic checklist. We first understand the business and its local search environment.",
          },
          {
            num: "02",
            icon: "link",
            title: "Local and Organic SEO Together",
            desc: "We connect local optimization with the website's broader organic search strategy instead of treating local SEO as an isolated activity.",
          },
          {
            num: "03",
            icon: "search",
            title: "Business-Relevant Recommendations",
            desc: "Our recommendations are based on the services you actually provide, the customers you want to reach, and the markets you serve.",
          },
          {
            num: "04",
            icon: "gauge",
            title: "Clear Priorities",
            desc: "SEO can generate a long list of potential improvements. We focus on the changes that make the most sense for your current situation.",
          },
          {
            num: "05",
            icon: "fileText",
            title: "Human-Reviewed Content",
            desc: "Content should sound like a real business speaking to real customers. We prioritize useful, clear, human-reviewed content rather than producing pages simply to increase keyword counts.",
          },
          {
            num: "06",
            icon: "mapPin",
            title: "Maryland-Based, USA Focused",
            desc: "We are based in Maryland and serve businesses across the United States.",
          },
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Fit check",
        heading: { pre: "Is Local SEO Right for Your", accent: "Business", post: "?" },
        paragraphs: ["Local SEO may be a strong fit if:"],
        items: [
          "Your customers search for businesses in a specific area.",
          "Your business serves a defined geographic market.",
          "You operate a physical location.",
          "You operate as a service-area business.",
          "You want to improve your presence in local search and Google Maps.",
          "Your website already receives some organic traffic but has limited local visibility.",
          "Your competitors are more visible in local search.",
        ],
        closing: [
          "If your primary challenge is technical rather than local, our [Technical SEO](/services/technical-seo) service may be a better starting point.",
          "If you need a broader evaluation of your website, our [Website SEO Audit](/services/website-seo-audit) can identify technical, content, and search visibility opportunities.",
        ],
      },
    ],
    cta: {
      heading: { pre: "Build a Stronger Local Search", accent: "Presence" },
      body: "Your customers are already searching for businesses like yours. The question is whether your online presence clearly communicates who you are, what you offer, and where you serve. Rizing Metrics can help you build a more complete local search strategy across your website, Google Business Profile, Maps, content, and broader SEO presence.",
      label: "Request a Local SEO Strategy Consultation",
      secondaryCta: { label: "Talk to Rizing Metrics", href: "/contact" },
    },
  },

  // ───────────────────────────────────────────────────────────── 04
  {
    slug: "technical-seo",
    num: "04",
    shortName: "Technical SEO",
    icon: "wrench",
    category: "Technical SEO Services",
    title: { pre: "A Technical SEO Agency That Strengthens Your Website's Search", accent: "Foundation" },
    titlePlain: "Technical SEO Services That Strengthen Your Website's Search Foundation",
    lede: "A website can have strong content and valuable services, but technical problems can make it harder for search engines to crawl, understand, and index the site properly. Rizing Metrics provides technical SEO services that address the underlying structure and technical elements of your website. We look at crawlability, indexing, site architecture, performance, structured data, redirects, canonicalization, and other technical factors that can affect search visibility.",
    // Primary keyword: technical seo agency (4,400/mo, KD 25), chosen in
    // af1d1e8. technical seo services (6,600/mo, KD 27 in the October 2026
    // pull) is the close secondary and is carried in titlePlain and copy.
    // Description opens as a definition, the construction Google's AI
    // Overview lifted from the homepage.
    metaTitle: "Technical SEO Agency | Rizing Metrics",
    metaDescription:
      "Rizing Metrics is a technical SEO agency improving crawlability, indexing, site structure and performance for search engines and AI crawlers.",
    image: "/images/technical-seo-crawler-access.png",
    heroMeta: ["Crawling · Indexing · Schema", "Maryland · United States"],
    heroCtaLabel: "Request a Technical SEO Strategy Consultation",
    heroSecondaryCta: { label: "Explore Our SEO Services", href: "/services" },
    blocks: [
      {
        type: "prose-list",
        eyebrow: "Overview",
        heading: { pre: "Understanding", accent: "Technical SEO" },
        paragraphs: [
          "Technical SEO is the part of search engine optimization that focuses on how a website is built, accessed, crawled, understood, and indexed by search engines.",
          "It does not primarily involve writing new content or building backlinks. Instead, technical SEO addresses the infrastructure and structural elements that support your website's search performance.",
          "This can include:",
        ],
        items: [
          "Crawlability",
          "Indexing",
          "Website architecture",
          "URL structure",
          "Canonicalization",
          "Redirects",
          "XML sitemaps",
          "Robots.txt",
          "Structured data",
          "Page performance",
          "Mobile usability",
          "Internal linking",
          "JavaScript rendering",
          "HTTPS and security",
          "Duplicate and thin pages",
        ],
        closing: [
          "A technically sound website gives search engines a clearer foundation for discovering and understanding its content.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Why it matters",
        heading: { pre: "Why Technical SEO", accent: "Matters" },
        paragraphs: [
          "Search engines need to access and interpret your website before they can evaluate its pages for search results.",
          "Technical problems can interfere with that process.",
          "A website may have valuable content but still experience issues such as:",
        ],
        items: [
          "Important pages not being indexed",
          "Search engines crawling unnecessary URLs",
          "Duplicate versions of pages",
          "Broken internal links",
          "Incorrect redirects",
          "Poor website architecture",
          "Slow or unstable pages",
          "Missing or incorrect structured data",
          "JavaScript-dependent content that is difficult to process",
          "Incorrect canonical signals",
        ],
        closing: [
          "Technical SEO helps identify and resolve these types of issues so the rest of your SEO strategy has a stronger foundation.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Scope of work",
        heading: { pre: "What Our Technical SEO Services", accent: "Cover" },
        items: [
          {
            num: "01",
            icon: "bot",
            title: "Crawlability and Indexing",
            desc: "We examine how search engines discover and access your website and identify barriers that may prevent important pages from being crawled or indexed appropriately. This can include crawl directives, robots.txt, XML sitemaps, internal links, status codes, and indexation patterns.",
          },
          {
            num: "02",
            icon: "globe",
            title: "Website Architecture",
            desc: "A logical website structure helps users and search engines navigate your content. We evaluate the relationship between pages, categories, services, locations, and other important sections to identify structural issues and opportunities.",
          },
          {
            num: "03",
            icon: "link",
            title: "URL Structure",
            desc: "We review URL patterns for unnecessary complexity, duplication, inconsistent structures, and other issues that can make a website harder to manage and understand.",
          },
          {
            num: "04",
            icon: "code",
            title: "Canonicalization",
            desc: "Canonical signals help search engines understand which version of a page should be treated as the preferred version. We review canonical implementation and identify conflicts or incorrect signals where relevant.",
          },
          {
            num: "05",
            icon: "wrench",
            title: "Redirects and Status Codes",
            desc: "Incorrect redirects and broken URLs can create unnecessary problems for both users and search engines. We identify issues involving redirects, broken pages, server responses, and other HTTP status codes that require attention.",
          },
          {
            num: "06",
            icon: "fileText",
            title: "XML Sitemaps and Robots.txt",
            desc: "We review technical directives that influence how search engines discover and crawl your website. This includes checking whether XML sitemaps and robots.txt configurations align with the site's actual structure and SEO strategy.",
          },
          {
            num: "07",
            icon: "database",
            title: "Structured Data",
            desc: "Structured data can provide search engines with additional context about eligible content and entities. We review relevant schema implementation and identify errors, missing opportunities, or inconsistencies.",
          },
          {
            num: "08",
            icon: "gauge",
            title: "Core Web Vitals and Page Experience",
            desc: "Website performance can affect how users experience a site and is part of Google's broader page experience considerations. We review relevant performance issues and identify technical improvements that can help create a faster and more stable website experience.",
          },
          {
            num: "09",
            icon: "shield",
            title: "Mobile Technical SEO",
            desc: "Your website needs to work effectively across different screen sizes and devices. We identify technical and usability issues that may affect mobile visitors and search engine accessibility.",
          },
          {
            num: "10",
            icon: "code",
            title: "JavaScript and Rendering",
            desc: "Modern websites can rely heavily on JavaScript. Where relevant, we examine whether important content, links, and page elements can be properly discovered and processed by search engines.",
          },
        ],
      },
      {
        type: "prose",
        eyebrow: "Audit vs. ongoing work",
        heading: { pre: "Technical SEO Audit vs. Ongoing", accent: "Technical SEO" },
        paragraphs: [
          "A technical SEO audit is primarily a diagnostic process. It identifies problems, explains their potential impact, and establishes priorities for improvement.",
          "Technical SEO services go further by addressing the technical foundation itself.",
          "Depending on the project, our work can involve:",
          "Audit → Prioritize → Fix → Validate → Monitor",
          "If you need a comprehensive assessment before deciding what needs to be fixed, explore our [Website SEO Audit](/services/website-seo-audit) service.",
        ],
      },
      {
        type: "steps",
        eyebrow: "Process",
        heading: { pre: "Our Technical SEO", accent: "Process" },
        items: [
          {
            label: "Understand the Website",
            desc: "We begin by understanding your website, business model, technology stack, important pages, and current search objectives.",
          },
          {
            label: "Review the Technical Foundation",
            desc: "We examine the site's crawlability, indexation, architecture, URLs, performance, redirects, structured data, internal linking, and other relevant technical elements.",
          },
          {
            label: "Identify Technical Issues",
            desc: "We separate genuine SEO issues from items that may have little practical impact. Not every technical recommendation deserves the same priority.",
          },
          {
            label: "Prioritize the Work",
            desc: "We organize issues based on factors such as severity, affected pages, search impact, implementation complexity, and business importance.",
          },
          {
            label: "Implement Improvements",
            desc: "Where included in the engagement, we work through the prioritized technical changes and coordinate with developers when development access is required.",
          },
          {
            label: "Validate the Changes",
            desc: "After implementation, we check whether the intended changes have been applied correctly and whether previously identified issues have been resolved.",
          },
          {
            label: "Monitor and Improve",
            desc: "Technical SEO is not always a one-time task. Websites change, platforms are updated, pages are added, and technical issues can return. Ongoing monitoring helps maintain a healthier search foundation.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Who this is for",
        heading: { pre: "Technical SEO for Different Types of", accent: "Websites" },
        items: [
          {
            num: "01",
            icon: "store",
            title: "Small Business Websites",
            desc: "Smaller websites can still experience issues with indexing, site structure, redirects, performance, and technical configuration. We focus on practical improvements rather than unnecessary complexity.",
          },
          {
            num: "02",
            icon: "barChart",
            title: "E-commerce Websites",
            desc: "E-commerce websites often have large numbers of URLs, filters, categories, product variations, and duplicate page possibilities. Technical SEO can help search engines navigate and understand these structures more effectively.",
          },
          {
            num: "03",
            icon: "trendingUp",
            title: "B2B Websites",
            desc: "B2B websites may have complex service structures, resources, product information, and technical documentation. We help create a technical foundation that supports both search engines and users.",
          },
          {
            num: "04",
            icon: "mapPin",
            title: "Local Business Websites",
            desc: "Local businesses need their service and location pages to be accessible, structured, and connected properly. Technical SEO can support the broader [local SEO](/services/local-seo) strategy.",
          },
          {
            num: "05",
            icon: "globe",
            title: "Large or Growing Websites",
            desc: "As websites grow, technical complexity tends to increase. New sections, redirects, templates, technologies, and third-party integrations can introduce issues that were not present when the website was smaller.",
          },
        ],
      },
      {
        type: "prose",
        eyebrow: "Works alongside organic SEO",
        heading: { pre: "Technical SEO and Organic SEO Work", accent: "Together" },
        paragraphs: [
          "Technical SEO does not replace content or broader organic search optimization.",
          "A strong organic SEO strategy needs a technically accessible website, while technical improvements are most useful when they support valuable content and relevant search intent.",
          "The relationship is straightforward:",
          "Technical foundation → Search accessibility → Relevant content → Stronger search potential",
          "That is why technical SEO should be connected to your broader [Organic SEO Services](/services/organic-seo-services) strategy rather than treated as a completely separate discipline.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Supports AI search",
        heading: { pre: "Technical SEO Also Supports AI Search", accent: "Visibility" },
        paragraphs: [
          "AI-powered search systems need to access and interpret information from websites and other digital sources.",
          "Technical SEO can therefore support the broader foundation behind AI visibility by helping ensure that important website content is accessible, structured, and understandable.",
          "Technical SEO is not a guarantee that a business will appear in AI-generated answers. It is one part of creating a website that can be more effectively discovered and interpreted.",
          "For a broader AI search strategy, explore [AI Visibility Optimization](/services/ai-visibility-optimization).",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "What we look for",
        heading: { pre: "Common Technical SEO Problems We", accent: "Look For" },
        paragraphs: ["Depending on the website, we may investigate issues such as:"],
        items: [
          "Pages blocked from crawling",
          "Important pages excluded from indexing",
          "Incorrect canonical tags",
          "Broken links",
          "Incorrect redirects",
          "Redirect chains",
          "Duplicate URLs",
          "Orphan pages",
          "Poor internal linking",
          "Incorrect robots.txt directives",
          "XML sitemap problems",
          "Missing or invalid structured data",
          "Slow page resources",
          "Poor Core Web Vitals",
          "Mobile usability problems",
          "JavaScript rendering issues",
          "HTTP and HTTPS inconsistencies",
          "Unnecessary URL parameters",
          "Thin or low-value technical pages",
          "Poor website architecture",
        ],
        closing: [
          "Not every issue requires immediate action. We prioritize problems based on the website's specific circumstances.",
        ],
      },
      {
        type: "prose",
        eyebrow: "No checklist mentality",
        heading: { pre: "Technical SEO Without the Checklist", accent: "Mentality" },
        paragraphs: [
          "SEO tools can produce hundreds of technical warnings.",
          "That does not mean every warning is a problem.",
          "A good technical SEO strategy separates:",
          "Critical issues → Important improvements → Minor recommendations → Irrelevant warnings",
          "We focus on issues that have a meaningful relationship with crawling, indexing, search accessibility, website quality, or your broader SEO objectives.",
          "The goal is not to make an SEO tool report look perfect. The goal is to make the website technically stronger.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Why Rizing Metrics",
        heading: { pre: "Why Businesses Choose Rizing Metrics for", accent: "Technical SEO" },
        items: [
          {
            num: "01",
            icon: "listChecks",
            title: "Strategy Before Tools",
            desc: "SEO software can identify potential problems, but tools do not determine the business priority of every issue. We interpret the findings in the context of your website and objectives.",
          },
          {
            num: "02",
            icon: "link",
            title: "Technical and Content Alignment",
            desc: "Technical SEO works best when it supports the content and structure of the website. We consider the relationship between technical improvements, organic search, local SEO, and content.",
          },
          {
            num: "03",
            icon: "fileText",
            title: "Practical Recommendations",
            desc: "We focus on actionable recommendations rather than overwhelming you with a list of technical warnings.",
          },
          {
            num: "04",
            icon: "users",
            title: "Human Review",
            desc: "Automated crawlers are useful for finding patterns. Human analysis is needed to understand which findings actually matter.",
          },
          {
            num: "05",
            icon: "gauge",
            title: "Clear Priorities",
            desc: "We organize technical work around impact, urgency, implementation requirements, and business relevance.",
          },
          {
            num: "06",
            icon: "mapPin",
            title: "Maryland-Based, USA Focused",
            desc: "Rizing Metrics is based in Maryland and works with businesses across the United States.",
          },
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope",
        heading: { pre: "What Can Technical SEO", accent: "Improve", post: "?" },
        paragraphs: [
          "Depending on your website and current issues, technical SEO can help improve the foundation around:",
        ],
        items: [
          "Search engine crawling",
          "Indexation",
          "Website architecture",
          "Internal linking",
          "URL organization",
          "Canonical signals",
          "Redirect management",
          "Structured data implementation",
          "Website performance",
          "Mobile usability",
          "Search engine accessibility",
          "Content discoverability",
          "Overall technical search health",
        ],
        closing: [
          "Technical SEO does not guarantee higher rankings. Search performance depends on many factors, including content quality, relevance, competition, authority, user behavior, and search engine systems.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Maryland focus",
        heading: { pre: "Technical SEO Services in Maryland and Across the", accent: "United States" },
        paragraphs: [
          "Rizing Metrics is based in Maryland and provides technical SEO services to businesses throughout the state and across the United States.",
          "We can support businesses in areas including St. Mary's County, Calvert County, Charles County, Southern Maryland, and other Maryland markets.",
          "Technical problems do not vary by market. A page search engines cannot crawl is invisible in Lexington Park and in Chicago alike, which is why this work sits underneath everything else.",
          "Our technical SEO work can also support businesses outside Maryland that need help with website architecture, crawlability, indexation, performance, structured data, and other technical search issues.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Fit check",
        heading: { pre: "Is Technical SEO Right for Your", accent: "Business", post: "?" },
        paragraphs: ["Technical SEO may be a strong fit if:"],
        items: [
          "Your important pages are not being indexed properly.",
          "Organic traffic has declined without an obvious content-related reason.",
          "Your website has recently been redesigned.",
          "You migrated to a new domain or platform.",
          "Your website has grown significantly.",
          "You have thousands of URLs or complex site architecture.",
          "Your website relies heavily on JavaScript.",
          "Search Console reports recurring technical issues.",
          "Your website has performance or mobile usability problems.",
          "You are launching a new website and want the technical foundation reviewed.",
        ],
        closing: [
          "If you first need to understand what is wrong with your website, our [Website SEO Audit](/services/website-seo-audit) service may be the appropriate starting point.",
        ],
      },
    ],
    cta: {
      heading: { pre: "Give Your Website a Stronger Technical", accent: "Foundation" },
      body: "Good SEO starts with a website that search engines can access, understand, and process effectively. If technical problems are getting in the way of your search strategy, Rizing Metrics can help identify the issues, prioritize the work, and improve the technical foundation of your website.",
      label: "Request a Technical SEO Strategy Consultation",
      secondaryCta: { label: "Talk to Rizing Metrics", href: "/contact" },
    },
  },

  // ───────────────────────────────────────────────────────────── 05
  {
    slug: "google-business-profile-optimization",
    num: "05",
    // Shown in the navbar, footer, cards and breadcrumbs, so it is a sitewide
    // anchor. Kept on the page's target keyword rather than the guide's.
    shortName: "Google Maps SEO",
    icon: "store",
    category: "Google Business Profile Optimization",
    title: { pre: "Google Maps SEO and Business Profile Optimization for Stronger Local", accent: "Visibility" },
    titlePlain: "Google Maps SEO and Business Profile Optimization for Stronger Local Visibility",
    lede: "Google Maps SEO is how local customers find you when they search nearby, and your Google Business Profile is where most of that work happens. Rizing Metrics optimizes and manages your Google Business Profile so your business information is clear, complete, consistent, and aligned with your broader local search strategy. We focus on the profile itself, its connection to your website and local presence, and the areas that can make it easier for customers to understand and evaluate your business.",
    // Primary keyword: google maps seo (2,900/mo, KD 40), chosen in af1d1e8
    // because google business profile optimization was too hard (KD 57 then,
    // 66 in October 2026). That phrase belongs to the informational
    // /blog/google-business-profile-optimization-guide, so links into this
    // page use "Google Maps SEO" wording rather than the guide's keyword.
    // Description opens as a definition, the construction Google's AI
    // Overview lifted from the homepage.
    metaTitle: "Google Maps SEO & Business Profile Services | Rizing Metrics",
    metaDescription:
      "Rizing Metrics provides Google Maps SEO and Business Profile optimization, improving local search presence, Maps visibility and how AI tools describe you.",
    image: "/images/google-business-profile.png",
    heroMeta: ["Categories · Photos · Reviews", "Maryland · United States"],
    heroCtaLabel: "Request a Google Business Profile Strategy Consultation",
    heroSecondaryCta: { label: "Explore Our SEO Services", href: "/services" },
    blocks: [
      {
        type: "prose-list",
        eyebrow: "Overview",
        heading: { pre: "Understanding Google Maps", accent: "SEO" },
        paragraphs: [
          "Google Maps SEO is the work of improving how your business appears and ranks in Google Maps and the local map pack. Most of it happens in your Google Business Profile, by improving and maintaining the information Google shows about your business, supported by your website, reviews and listings elsewhere.",
          "A properly managed profile can communicate important information such as:",
        ],
        items: [
          "What your business does",
          "Where your business operates",
          "Your primary and secondary categories",
          "Services you provide",
          "Business hours",
          "Website",
          "Phone number",
          "Photos",
          "Customer reviews",
          "Business description",
          "Relevant profile attributes",
        ],
        closing: [
          "Optimization is not about adding as many keywords as possible.",
          "The objective is to create an accurate, useful, and well-structured business profile that represents your company clearly.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Why it matters",
        heading: { pre: "Why Your Google Business Profile", accent: "Matters" },
        paragraphs: [
          "For many local searches, customers encounter business information before they ever visit a company's website.",
          "They may be comparing:",
        ],
        items: [
          "Business names",
          "Categories",
          "Locations",
          "Services",
          "Hours",
          "Reviews",
          "Photos",
          "Contact information",
          "Website links",
        ],
        closing: [
          "An incomplete or inconsistent profile can make it harder for customers to understand your business.",
          "A properly maintained profile gives potential customers a clearer picture of what you offer and where you operate.",
          "It also provides an important connection between your business, your website, and Google's local search ecosystem.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Scope of work",
        heading: { pre: "What Our Google Maps SEO Services", accent: "Cover" },
        items: [
          {
            num: "01",
            icon: "fileText",
            title: "Business Information Review",
            desc: "We review the core information associated with your profile to identify missing, outdated, or inconsistent details. This can include your business name, address, phone number, website, hours, and other relevant information.",
          },
          {
            num: "02",
            icon: "listChecks",
            title: "Primary and Secondary Categories",
            desc: "Categories help communicate what type of business you operate. We evaluate category selection based on your actual business and services rather than choosing categories simply because they contain popular keywords.",
          },
          {
            num: "03",
            icon: "quote",
            title: "Business Description Optimization",
            desc: "Your business description should explain what your company does in a clear and natural way. We help structure the description around your business, services, customers, and relevant geographic context without keyword stuffing.",
          },
          {
            num: "04",
            icon: "store",
            title: "Services and Products",
            desc: "Where applicable, we review the services or products represented within your profile and identify opportunities to improve completeness and clarity.",
          },
          {
            num: "05",
            icon: "image",
            title: "Photos and Visual Content",
            desc: "Visual content can help customers understand your business before they visit your website or contact you. We review the profile's visual presence and identify opportunities for more useful and relevant imagery.",
          },
          {
            num: "06",
            icon: "gauge",
            title: "Business Hours and Attributes",
            desc: "Incorrect hours or missing information can create a poor customer experience. We review available profile information and help ensure important details are accurately represented.",
          },
          {
            num: "07",
            icon: "shield",
            title: "Review Strategy",
            desc: "Reviews can influence how potential customers evaluate a business. We can help establish a practical approach for encouraging legitimate customer reviews and responding appropriately to customer feedback. We do not use fake reviews or misleading reputation tactics.",
          },
          {
            num: "08",
            icon: "database",
            title: "Profile Completeness",
            desc: "We review the profile as a whole to identify missing or incomplete elements that could make the listing less useful to customers.",
          },
          {
            num: "09",
            icon: "link",
            title: "Website and Local SEO Alignment",
            desc: "Your Google Business Profile should not exist separately from your website. We look at how the profile connects with your website, service pages, location information, and broader local SEO strategy.",
          },
        ],
      },
      {
        type: "prose",
        eyebrow: "Google Maps SEO",
        heading: { pre: "Google Maps SEO and Business Profile", accent: "Optimization" },
        paragraphs: [
          "Google Maps is an important discovery channel for businesses that serve customers in specific locations.",
          "Google Maps SEO depends heavily on Business Profile optimization, because the profile provides the underlying business information Google uses across Maps and local search.",
          "Our approach focuses on making the profile:",
          "Accurate → Relevant → Complete → Consistent → Useful",
          "We do not promise a specific Google Maps position because local rankings depend on many factors outside any agency's direct control.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Ongoing management",
        heading: { pre: "Google Business Profile Management That Keeps Your Listing", accent: "Current" },
        paragraphs: [
          "Optimization is not necessarily a one-time task.",
          "Businesses change.",
          "Hours change. Services change. Locations change. Photos become outdated. New reviews arrive. Google introduces new profile features and requirements.",
          "Ongoing Google Business Profile management can help keep important business information current.",
          "Depending on your engagement, management can include:",
        ],
        items: [
          "Profile information updates",
          "Service updates",
          "Business hour updates",
          "Photo management",
          "Review monitoring",
          "Profile health checks",
          "Local search observations",
          "Identification of new optimization opportunities",
        ],
      },
      {
        type: "prose",
        eyebrow: "Part of local SEO",
        heading: { pre: "Google Maps SEO Is Part of a Bigger Local SEO", accent: "Strategy" },
        paragraphs: [
          "Your Google Business Profile is important, but it is only one part of local search optimization.",
          "Your website, local landing pages, business information, reviews, citations, links, content, and other search signals can also contribute to your local presence.",
          "That is why we connect Google Maps SEO with broader [Local SEO](/services/local-seo) rather than treating the profile as an isolated listing.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "What we review",
        heading: { pre: "What We Review During a Google Maps SEO", accent: "Project" },
        paragraphs: ["Depending on the business, we can review:"],
        items: [
          "Business name",
          "Primary category",
          "Secondary categories",
          "Business description",
          "Services",
          "Products",
          "Business hours",
          "Special hours",
          "Website URL",
          "Phone number",
          "Address",
          "Service areas",
          "Profile attributes",
          "Photos",
          "Reviews",
          "Customer questions and interactions",
          "Website alignment",
          "Local business information",
          "Profile completeness",
        ],
        closing: [
          "The exact scope depends on the type of business, its location, and the current condition of the profile.",
        ],
      },
      {
        type: "steps",
        eyebrow: "Process",
        heading: { pre: "Our Google Maps SEO", accent: "Process" },
        items: [
          {
            label: "Review Your Business",
            desc: "We first understand your business, services, customers, locations, and current local search presence.",
          },
          {
            label: "Audit Your Profile",
            desc: "We review the existing Google Business Profile and identify missing, outdated, inconsistent, or potentially problematic elements.",
          },
          {
            label: "Research the Local Market",
            desc: "We examine relevant local searches and competing businesses to understand how your business is represented within the market.",
          },
          {
            label: "Build the Optimization Plan",
            desc: "We prioritize profile improvements based on relevance, accuracy, completeness, and your business objectives.",
          },
          {
            label: "Implement the Changes",
            desc: "We apply the agreed profile updates and coordinate any related website or local SEO improvements when necessary.",
          },
          {
            label: "Monitor and Maintain",
            desc: "We monitor the profile over time and identify changes or opportunities that may require attention.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Who this is for",
        heading: { pre: "Google Maps SEO for Different Types of", accent: "Businesses" },
        items: [
          {
            num: "01",
            icon: "wrench",
            title: "Local Service Businesses",
            desc: "Contractors, plumbers, electricians, HVAC companies, landscapers, cleaning companies, and other service-area businesses can benefit from a well-managed local presence.",
          },
          {
            num: "02",
            icon: "users",
            title: "Professional Services",
            desc: "Law firms, accountants, consultants, agencies, financial services, and other professional businesses can use their profile to communicate services and location clearly.",
          },
          {
            num: "03",
            icon: "shield",
            title: "Healthcare and Wellness Businesses",
            desc: "Businesses with eligible local profiles can use accurate business information, services, hours, and customer information to make their local presence easier to understand.",
          },
          {
            num: "04",
            icon: "store",
            title: "Retail and Consumer Businesses",
            desc: "Physical businesses can use their profile to communicate location, hours, services, products, and other customer-facing information.",
          },
          {
            num: "05",
            icon: "mapPin",
            title: "Multi-Location Businesses",
            desc: "Businesses operating across multiple locations need a structured approach to managing individual business profiles while maintaining consistency across the organization.",
          },
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope",
        heading: { pre: "What Google Maps SEO Can", accent: "Improve" },
        paragraphs: ["Depending on the condition of your profile, optimization can help improve:"],
        items: [
          "Profile completeness",
          "Business information accuracy",
          "Local relevance",
          "Customer understanding",
          "Service visibility",
          "Website and profile consistency",
          "Review management processes",
          "Google Maps presence",
          "Local search readiness",
        ],
        closing: [
          "Optimization does not guarantee a specific Google Maps or local search ranking.",
          "Google determines local search results using multiple factors, and those systems can change over time.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "What we look for",
        heading: { pre: "Common Google Business Profile Problems We", accent: "Look For" },
        paragraphs: ["Businesses can encounter issues such as:"],
        items: [
          "Incorrect business information",
          "Outdated business hours",
          "Poor category selection",
          "Incomplete services",
          "Weak or unclear descriptions",
          "Inconsistent information across platforms",
          "Outdated photos",
          "Duplicate profiles",
          "Suspensions or verification issues",
          "Unmanaged customer reviews",
          "Website and profile inconsistencies",
          "Poorly structured location information",
        ],
        closing: [
          "Some problems require simple updates, while others require a more detailed local SEO or profile management strategy.",
        ],
      },
      {
        type: "prose",
        eyebrow: "No keyword stuffing",
        heading: { pre: "Google Maps SEO Without Keyword", accent: "Stuffing" },
        paragraphs: [
          "Adding a long list of keywords to your business name, description, services, or other profile fields is not a sustainable optimization strategy.",
          "Your profile should accurately represent the business.",
          "We use relevant search language where it naturally fits, but we prioritize:",
          "Accuracy → Relevance → Clarity → Customer usefulness",
          "The goal is to create a profile that makes sense to both potential customers and search systems.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Maryland focus",
        heading: { pre: "Google Maps SEO in Maryland and Across the", accent: "United States" },
        paragraphs: [
          "Rizing Metrics is based in Maryland and provides Google Maps SEO services to businesses across Maryland and throughout the United States.",
          "Our Maryland focus includes businesses serving areas such as St. Mary's County, Calvert County, Charles County, and Southern Maryland.",
          "Whether you operate from a physical location, serve a defined service area, or manage multiple locations, we can help you build a more consistent and useful Google Business Profile presence.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Why Rizing Metrics",
        heading: { pre: "Why Businesses Choose", accent: "Rizing Metrics" },
        items: [
          {
            num: "01",
            icon: "globe",
            title: "We Look Beyond the Profile",
            desc: "A Google Business Profile does not operate independently. We consider its relationship with your website and broader local search strategy.",
          },
          {
            num: "02",
            icon: "gauge",
            title: "We Focus on Accuracy",
            desc: "We do not recommend adding information simply because it contains a keyword. Your profile should represent your real business.",
          },
          {
            num: "03",
            icon: "shield",
            title: "We Avoid Manipulative Tactics",
            desc: "No fake reviews, misleading business information, keyword-stuffed business names, or other tactics designed to manipulate local search.",
          },
          {
            num: "04",
            icon: "listChecks",
            title: "We Prioritize Practical Improvements",
            desc: "We focus on changes that can make your profile more complete, useful, and aligned with your business.",
          },
          {
            num: "05",
            icon: "link",
            title: "We Combine Local and Organic SEO",
            desc: "Your website and Business Profile should support one another. Our broader SEO expertise allows us to look at both sides.",
          },
          {
            num: "06",
            icon: "mapPin",
            title: "Maryland-Based, USA Focused",
            desc: "We are based in Maryland and serve businesses throughout the United States.",
          },
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Fit check",
        heading: { pre: "Is Google Maps SEO Right for Your", accent: "Business", post: "?" },
        paragraphs: ["This service may be a good fit if:"],
        items: [
          "Your Business Profile is incomplete.",
          "Your business information is outdated.",
          "Your categories do not accurately represent your business.",
          "Your services are not properly represented.",
          "Your profile has inconsistent information.",
          "Your Google Maps presence needs attention.",
          "You have multiple locations.",
          "You are launching a new local business.",
          "You want your profile aligned with your website and local SEO strategy.",
        ],
        closing: [
          "If your broader problem is local search visibility rather than your profile specifically, our [Local SEO](/services/local-seo) service may be a better fit.",
        ],
      },
    ],
    cta: {
      heading: { pre: "Make Your Business Easier to Understand in Local", accent: "Search" },
      body: "Your Google Business Profile is often one of the first places customers encounter your business. Make sure it accurately communicates who you are, what you offer, and where you serve.",
      label: "Request a Google Business Profile Strategy Consultation",
      secondaryCta: { label: "Talk to Rizing Metrics", href: "/contact" },
    },
  },

  // ───────────────────────────────────────────────────────────── 06
  {
    slug: "answer-engine-optimization",
    num: "06",
    shortName: "Answer Engine Optimization",
    icon: "quote",
    category: "Answer Engine Optimization Services",
    title: { pre: "AEO Services and Answer Engine Optimization for Modern", accent: "Search" },
    titlePlain: "Answer Engine Optimization Services for Modern Search",
    lede: "Search is changing from a list of links into a system that can provide direct answers. Answer Engine Optimization helps businesses structure their content so search engines, AI-powered search experiences, and answer engines can better understand the information they publish. At Rizing Metrics, we combine search strategy, content structure, entity clarity, and traditional SEO principles to make your website more useful and understandable across modern search experiences.",
    // Primary keyword: answer engine optimization services (590/mo, KD 37).
    // Description opens as a definition, the construction Google's AI
    // Overview lifted from the homepage.
    metaTitle: "AEO Services | Answer Engine Optimization | Rizing Metrics",
    metaDescription:
      "Rizing Metrics provides AEO services, structuring content so AI tools and search engines can quote it as a direct answer. Serving Maryland and the USA.",
    image: "/images/aeo-content-team.png",
    heroMeta: ["Questions · Answers · Context", "Maryland · United States"],
    heroCtaLabel: "Improve Your Search Visibility",
    heroSecondaryCta: { label: "Talk to an SEO Specialist", href: "/contact" },
    blocks: [
      {
        type: "prose",
        eyebrow: "Service area",
        heading: { pre: "Answer Engine Optimization in Maryland and Across the", accent: "United States" },
        paragraphs: [
          "Rizing Metrics provides answer engine optimization to businesses in St. Mary's County, Calvert County and Charles County, and to companies across the United States.",
          "An answer engine does not weight location unless the question does. Content written to be quoted works nationally, and local signals decide which businesses appear when the question names a place.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Overview",
        heading: { pre: "Understanding Answer Engine", accent: "Optimization" },
        paragraphs: [
          "Answer Engine Optimization, or AEO, is the practice of creating and organizing content so that it clearly addresses the questions people are searching for.",
          "Traditional SEO often focuses on helping a page rank for a search query. AEO goes a step further by considering how information is interpreted and presented in answer-driven search experiences.",
          "This means creating content that is:",
        ],
        items: [
          "Clear and direct",
          "Structured around real questions",
          "Easy to understand",
          "Supported by relevant context",
          "Organized around search intent",
          "Consistent with the rest of your website",
          "Useful to both people and search systems",
        ],
        closing: [
          "AEO does not replace SEO. It builds on the same fundamentals while adapting content to the way modern search experiences process information.",
        ],
      },
      {
        type: "bullets",
        eyebrow: "Why it matters",
        heading: { pre: "Why Answer Engine Optimization", accent: "Matters" },
        intro:
          "People do not always search by typing a short keyword into Google anymore. They ask longer questions, compare options, request recommendations, and look for direct explanations. This creates a different challenge for businesses. Your website needs to communicate more than individual keywords. It needs to make your expertise, products, services, and answers easy to understand. A strong AEO strategy can help your business build content around the questions that matter to your customers while strengthening the overall information architecture of your website.",
        items: [
          {
            title: "Better Answers Start With Better Information",
            desc: "When your content clearly answers important questions, visitors can find useful information faster.",
          },
          {
            title: "Search Intent Becomes More Important",
            desc: "AEO focuses on what someone is actually trying to understand, not simply the words they type into a search box.",
          },
          {
            title: "Content Structure Matters",
            desc: "Well-organized headings, concise explanations, supporting context, FAQs, and structured information make content easier to interpret.",
          },
          {
            title: "AEO Supports Modern Search",
            desc: "Search engines and AI-powered experiences increasingly rely on context, relationships, and information quality when interpreting content.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Scope of work",
        heading: { pre: "What Our Answer Engine Optimization Services", accent: "Cover" },
        items: [
          {
            num: "01",
            icon: "search",
            title: "Question and Search Intent Research",
            desc: "We identify the questions and information needs connected to your products, services, industry, and audience. Instead of building content around isolated keywords, we organize opportunities around topics, questions, and search intent.",
          },
          {
            num: "02",
            icon: "fileText",
            title: "Answer-Focused Content Structure",
            desc: "We help structure content so important questions receive clear and useful answers. This can include direct answers, supporting explanations, descriptive headings, question-based sections, comparison content, step-by-step explanations, definitions, and FAQs.",
          },
          {
            num: "03",
            icon: "listChecks",
            title: "Content Optimization",
            desc: "Existing pages may contain valuable information but still be difficult to understand. We review content structure, relevance, clarity, completeness, and topical coverage to identify opportunities for improvement.",
          },
          {
            num: "04",
            icon: "database",
            title: "Entity and Context Clarity",
            desc: "Your website needs to make it clear what your business does, who it serves, what products or services it offers, and how those entities relate to one another. We improve the way these relationships are communicated throughout your website.",
          },
          {
            num: "05",
            icon: "quote",
            title: "FAQ and Question Optimization",
            desc: "Questions that matter to your customers can become important content opportunities. We help identify useful questions and structure answers around them without turning pages into collections of repetitive keywords.",
          },
          {
            num: "06",
            icon: "code",
            title: "Structured Content and Schema",
            desc: "Where appropriate, we use structured data to help search engines better understand relevant information on your website. Schema is not a shortcut to visibility. It should accurately represent the content that users can actually find on the page.",
          },
          {
            num: "07",
            icon: "link",
            title: "Internal Linking and Topic Relationships",
            desc: "Strong AEO requires more than individual answers. We connect related pages and topics so your website communicates a clearer picture of your expertise and subject matter.",
          },
          {
            num: "08",
            icon: "globe",
            title: "Content Gaps and Topical Coverage",
            desc: "We identify important questions, subtopics, and areas of missing information that may prevent your website from providing complete answers.",
          },
        ],
      },
      {
        type: "steps",
        eyebrow: "Process",
        heading: { pre: "Our Answer Engine Optimization", accent: "Process" },
        items: [
          {
            label: "Understand Your Business",
            desc: "We begin by understanding your business, customers, products or services, industry, competitors, and existing search presence.",
          },
          {
            label: "Research Questions and Search Intent",
            desc: "We identify the questions people ask throughout the customer journey and determine what they are actually trying to accomplish.",
          },
          {
            label: "Analyze Existing Content",
            desc: "We review important pages to identify problems with structure, clarity, topical coverage, search intent, and content organization.",
          },
          {
            label: "Identify Answer and Content Gaps",
            desc: "We compare your existing content with the information your audience needs and identify areas where stronger answers can be developed.",
          },
          {
            label: "Build the AEO Strategy",
            desc: "We create a practical content and optimization plan based on your business priorities and search opportunities.",
          },
          {
            label: "Optimize and Implement",
            desc: "Depending on the engagement, we improve existing content, create new sections, strengthen internal links, and implement appropriate technical and structured-data improvements.",
          },
          {
            label: "Monitor and Improve",
            desc: "Search behavior changes over time. We review performance, identify new opportunities, and refine the strategy as your website and search environment evolve.",
          },
        ],
      },
      {
        type: "prose",
        eyebrow: "Works alongside SEO",
        heading: { pre: "AEO and Traditional SEO Work", accent: "Together" },
        paragraphs: [
          "AEO is not a replacement for traditional SEO.",
          "A website still needs a strong technical foundation, useful content, appropriate internal linking, relevant authority signals, and a clear site structure.",
          "Traditional SEO helps search engines discover, crawl, index, and rank your content.",
          "AEO adds another layer by asking:",
          "Does the content clearly answer the questions people are asking?",
          "That is why AEO works best as part of a broader search strategy rather than as an isolated tactic.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "AI search",
        heading: { pre: "AEO and AI", accent: "Search" },
        paragraphs: [
          "Answer engines and AI-powered search experiences depend on information they can interpret and use to formulate responses.",
          "This makes clarity and context increasingly important.",
          "AEO can support this by improving:",
        ],
        items: [
          "Question-based content",
          "Direct answers",
          "Topic relationships",
          "Entity clarity",
          "Content structure",
          "Supporting context",
          "FAQs",
          "Internal linking",
          "Structured information",
        ],
        closing: [
          "However, no legitimate AEO strategy can guarantee that a particular website, page, or business will appear in a specific AI-generated answer.",
          "Our goal is to improve the quality and clarity of the information your website provides so it is better prepared for modern search experiences.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Who this is for",
        heading: { pre: "AEO for Different Types of", accent: "Businesses" },
        items: [
          {
            num: "01",
            icon: "mapPin",
            title: "Local Businesses",
            desc: "Local businesses can use AEO to answer common customer questions about services, locations, pricing considerations, processes, availability, and other relevant topics.",
          },
          {
            num: "02",
            icon: "users",
            title: "Professional Services",
            desc: "Law firms, consultants, agencies, financial businesses, and other professional services can use question-focused content to explain complex subjects clearly.",
          },
          {
            num: "03",
            icon: "trendingUp",
            title: "B2B Businesses",
            desc: "B2B buyers often research extensively before contacting a company. AEO can help organize educational content around the questions involved in that research process.",
          },
          {
            num: "04",
            icon: "store",
            title: "E-commerce Businesses",
            desc: "Product comparisons, buying questions, product education, specifications, and use cases can all become useful content opportunities.",
          },
          {
            num: "05",
            icon: "globe",
            title: "National Businesses",
            desc: "Businesses serving customers across the United States can use AEO to build broader topical coverage around their products, services, and industry expertise.",
          },
        ],
      },
      {
        type: "prose",
        eyebrow: "Our philosophy",
        heading: { pre: "What Makes Our AEO Approach", accent: "Different", post: "?" },
        paragraphs: [
          "We do not treat AEO as a collection of tricks designed around one search platform.",
          "Instead, we focus on the underlying information.",
          "Your website should clearly communicate:",
          "Who you are. What you offer. Who you serve. What you know. Which questions you can answer. Why your information is useful.",
          "This creates a stronger foundation for both human visitors and modern search systems.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Beyond FAQs",
        heading: { pre: "AEO Is More Than Adding", accent: "FAQs" },
        paragraphs: [
          "Adding an FAQ section to every page does not automatically make a website optimized for answer engines.",
          "Effective AEO requires understanding the relationship between:",
          "Search Intent → Questions → Content → Context → Structure → Internal Links → Search Understanding",
          "That means we look at the website as a complete information system rather than optimizing isolated sections.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "What we find",
        heading: { pre: "Common AEO Problems We", accent: "Find" },
        paragraphs: [
          "Many businesses already have useful information but do not present it effectively.",
          "Common problems include:",
        ],
        items: [
          "Content that does not directly answer customer questions",
          "Important information buried deep within pages",
          "Weak or unclear headings",
          "Multiple pages targeting the same questions",
          "Missing supporting content",
          "Inconsistent business information",
          "Poor internal linking",
          "Thin explanations of important topics",
          "Content written primarily around keywords",
          "Missing context around products or services",
          "FAQs that repeat information without adding value",
          "Structured data that does not accurately reflect page content",
        ],
        closing: ["AEO starts by understanding the problem before deciding what should be changed."],
      },
      {
        type: "prose",
        eyebrow: "No keyword stuffing",
        heading: { pre: "Answer Engine Optimization Without Keyword", accent: "Stuffing" },
        paragraphs: [
          "AEO should not mean writing the same keyword repeatedly or creating hundreds of artificial question pages.",
          "Search engines are increasingly capable of understanding context and relationships between concepts.",
          "That makes natural language, useful information, clear organization, and genuine expertise more important than repetition.",
          "We optimize for understanding first.",
          "Keywords remain useful because they help us understand search demand and intent. They simply should not control every sentence on the page.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Why Rizing Metrics",
        heading: { pre: "Why Businesses Choose", accent: "Rizing Metrics" },
        paragraphs: [
          "Rizing Metrics approaches AEO as part of a broader search strategy.",
          "Our work connects content optimization with:",
        ],
        items: [
          "[Organic SEO](/services/organic-seo-services)",
          "[Technical SEO](/services/technical-seo)",
          "[Local SEO](/services/local-seo)",
          "[Google Maps SEO and Business Profile Optimization](/services/google-business-profile-optimization)",
          "[AI Visibility Optimization](/services/ai-visibility-optimization)",
          "Answer Engine Optimization",
          "[Link Building & Digital PR](/services/link-building-digital-pr)",
          "[Website SEO Audits](/services/website-seo-audit)",
        ],
        closing: [
          "This allows us to identify whether a visibility problem is actually a content problem, technical problem, authority problem, local search problem, or a combination of several factors.",
          "We focus on practical improvements that make sense for the business rather than recommending tactics simply because they are currently popular.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope",
        heading: { pre: "What Can AEO", accent: "Improve", post: "?" },
        paragraphs: ["AEO can help improve the way your website communicates information around:"],
        items: [
          "Frequently asked customer questions",
          "Products and services",
          "Industry topics",
          "Comparisons",
          "Definitions",
          "Processes",
          "Buying considerations",
          "Educational topics",
          "Service-specific questions",
          "Customer concerns",
          "Related search topics",
        ],
        closing: [
          "The exact opportunities depend on your industry, website, existing content, and audience.",
        ],
      },
      {
        type: "prose",
        eyebrow: "vs. AI visibility",
        heading: { pre: "AEO and AI Visibility Optimization: What Is the", accent: "Difference", post: "?" },
        paragraphs: [
          "These services work together, but they are not the same.",
          "Answer Engine Optimization focuses primarily on how your content answers questions and communicates useful information.",
          "[AI Visibility Optimization](/services/ai-visibility-optimization) takes a broader view of your visibility across AI-powered search. It can include entity signals, brand information, digital sources, authority signals, content relationships, and other factors that influence how your business is understood across the wider digital ecosystem.",
          "AEO is therefore one important component of a broader AI search visibility strategy.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Maryland focus",
        heading: { pre: "Maryland-Based. Serving Businesses Across the", accent: "United States", post: "." },
        paragraphs: [
          "Rizing Metrics is based in Maryland and works with businesses across the United States.",
          "We understand that businesses serving Southern Maryland can have very different search needs from companies targeting customers nationally.",
          "Our AEO strategies are built around the actual market, audience, services, and search behavior of each business rather than applying the same content structure to every client.",
          "Whether you serve customers locally or across the country, we can build an AEO strategy around the questions that matter to your business.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Fit check",
        heading: { pre: "Is Answer Engine Optimization Right for Your", accent: "Business", post: "?" },
        paragraphs: ["AEO may be a good fit if:"],
        items: [
          "Your customers research extensively before contacting you.",
          "Your website contains useful expertise that is not well organized.",
          "You have questions customers repeatedly ask.",
          "Your existing content receives search traffic but does not fully address search intent.",
          "You are creating content for AI-powered search environments.",
          "You want to build stronger topical coverage.",
          "You need to improve the clarity of your website's information.",
        ],
        closing: [
          "If your website has larger technical or content problems, we may recommend addressing those foundations first.",
        ],
      },
    ],
    cta: {
      heading: { pre: "Make Your Website Easier to", accent: "Understand" },
      body: "Your customers are asking questions. Your website should provide clear answers. Rizing Metrics can help you organize, optimize, and strengthen your content for modern search experiences.",
      label: "Talk to Us About AEO",
      secondaryCta: { label: "Explore Our SEO Services", href: "/services" },
    },
  },

  // ───────────────────────────────────────────────────────────── 07
  {
    slug: "link-building-digital-pr",
    num: "07",
    shortName: "Link Building & Digital PR",
    icon: "link",
    category: "Link Building & Digital PR",
    title: { pre: "Digital PR Services and Link Building That Earn Real", accent: "Authority" },
    titlePlain: "Link Building Services That Build Real Search Authority",
    lede: "Search visibility is influenced by more than what is published on your website. Relevant links, credible mentions, and external references can help search engines understand the authority and relevance of your business. Rizing Metrics provides strategic link building and digital PR services designed around relevance, quality, outreach, and long-term organic search visibility. We focus on earning meaningful links and mentions instead of chasing backlink volume.",
    // Primary keyword: digital pr services (2,400/mo, KD 19) + link building services (8,100/mo, KD 47).
    // Description opens as a definition, the construction Google's AI
    // Overview lifted from the homepage.
    metaTitle: "Digital PR Services and Link Building | Rizing Metrics",
    metaDescription:
      "Rizing Metrics provides digital PR services and link building, earning credible mentions and authority from sources search engines and AI tools read.",
    image: "/images/link-building-outreach.png",
    heroMeta: ["Relevance · Outreach · PR", "Maryland · United States"],
    heroCtaLabel: "Discuss Your Link Building Strategy",
    heroSecondaryCta: { label: "Request a Strategy Consultation", href: "/contact" },
    blocks: [
      {
        type: "prose",
        eyebrow: "Service area",
        heading: { pre: "Digital PR and Link Building in Maryland and Across the", accent: "United States" },
        paragraphs: [
          "Rizing Metrics provides digital PR and link building to businesses in St. Mary's County, Calvert County and Charles County, and to companies across the United States.",
          "Authority is national by nature. A credible mention helps regardless of where the publication sits, though local coverage carries extra weight for businesses that depend on nearby customers.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Overview",
        heading: { pre: "Understanding Link", accent: "Building" },
        paragraphs: [
          "Link building is the process of earning relevant links from other websites to your own. These links can help search engines discover pages, understand relationships between websites, and evaluate the broader authority and relevance of a site.",
          "Effective link building is not simply about obtaining as many backlinks as possible.",
          "The quality, relevance, context, and credibility of the websites linking to you matter.",
          "That is why our approach focuses on identifying realistic opportunities, developing useful reasons for other websites to reference your content, and conducting targeted outreach where appropriate.",
          "Our goal is to build an off-page SEO foundation that supports the rest of your search strategy.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Why it matters",
        heading: { pre: "Why Link Building Matters for Organic", accent: "Search" },
        paragraphs: [
          "A strong website can still struggle to compete when its external authority and visibility are limited.",
          "Relevant links can contribute to a broader search ecosystem by helping search engines discover content and understand how a website fits within its industry or topic.",
          "Strategic link building can support:",
        ],
        items: [
          "Stronger off-page SEO signals",
          "Greater visibility for important pages",
          "Discovery of new content",
          "Industry relevance and topical relationships",
          "Referral traffic from relevant websites",
          "Credible brand mentions",
          "Long-term organic search growth",
        ],
        closing: [
          "However, links are only one part of SEO.",
          "A backlink strategy works best when it supports strong technical SEO, useful content, clear site architecture, and a website that provides genuine value to visitors.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Scope of work",
        heading: { pre: "What Our Link Building Services", accent: "Cover" },
        items: [
          {
            num: "01",
            icon: "search",
            title: "Link Opportunity Research",
            desc: "We research your industry, competitors, content, existing backlink profile, and relevant websites to identify realistic opportunities for earning links.",
          },
          {
            num: "02",
            icon: "link",
            title: "Relevant Link Building",
            desc: "We prioritize links that make sense for your business, industry, audience, and content rather than pursuing unrelated websites simply because they have strong metrics.",
          },
          {
            num: "03",
            icon: "fileText",
            title: "Editorial Link Building",
            desc: "Editorial links can provide valuable context because they are connected to content that references your business, expertise, research, or resources. We look for opportunities where your business has a legitimate reason to be referenced.",
          },
          {
            num: "04",
            icon: "mic",
            title: "Outreach Link Building",
            desc: "Targeted outreach connects useful content and resources with relevant website owners, publishers, editors, and other industry contacts. Our outreach is built around relevance rather than sending the same message to large lists of unrelated websites.",
          },
          {
            num: "05",
            icon: "quote",
            title: "Blogger and Guest Post Outreach",
            desc: "Where appropriate, we identify relevant publishing opportunities and develop content ideas that provide value to the target publication and its audience. Guest posting should be approached strategically, not as a system for producing large numbers of artificial backlinks.",
          },
          {
            num: "06",
            icon: "database",
            title: "Resource and Content-Based Link Building",
            desc: "Useful guides, research, original insights, tools, statistics, and other resources can create legitimate reasons for other websites to reference your content. We identify opportunities to turn existing or planned content into linkable assets.",
          },
          {
            num: "07",
            icon: "megaphone",
            title: "Digital PR",
            desc: "Digital PR combines public relations, content, media outreach, and online visibility to create opportunities for credible publications and websites to mention your business. Digital PR can support both brand visibility and off-page SEO.",
          },
          {
            num: "08",
            icon: "users",
            title: "Media and Journalist Outreach",
            desc: "We identify relevant media and journalist opportunities where your expertise, business story, research, or industry perspective can provide genuine value.",
          },
          {
            num: "09",
            icon: "wrench",
            title: "Broken Link and Resource Opportunities",
            desc: "Existing pages sometimes contain broken or outdated references. Where relevant, your content may provide a useful replacement or additional resource. These opportunities can be part of a broader link acquisition strategy.",
          },
          {
            num: "10",
            icon: "barChart",
            title: "Backlink Profile Review",
            desc: "We review your existing backlink profile to understand the types of websites linking to you, identify patterns, and determine where future link building efforts should be focused.",
          },
        ],
      },
      {
        type: "bullets",
        eyebrow: "Quality over quantity",
        heading: { pre: "More Backlinks Is Not Always", accent: "Better" },
        intro:
          "A large backlink number can look impressive, but the number alone does not tell you whether those links are useful. We consider factors such as:",
        items: [
          { title: "Relevance", desc: "Does the website or page make sense in relation to your business?" },
          { title: "Context", desc: "Does the link appear naturally within useful content?" },
          {
            title: "Editorial value",
            desc: "Was there a genuine reason for the publication to reference your business or resource?",
          },
          { title: "Website quality", desc: "Does the website appear legitimate and useful to its audience?" },
          {
            title: "Topic relationship",
            desc: "Does the linking website operate within a relevant industry or subject area?",
          },
          {
            title: "Long-term value",
            desc: "Is the opportunity worth pursuing beyond simply adding another backlink?",
          },
        ],
        closing: [
          "This is why our link building strategy is centered around relevant and credible opportunities rather than backlink volume.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Digital PR + link building",
        heading: { pre: "How Digital PR Supports Link", accent: "Building" },
        paragraphs: [
          "Digital PR and traditional link building can work together, but they are not exactly the same thing.",
          "Link building focuses directly on earning relevant links.",
          "Digital PR focuses more broadly on generating attention, mentions, media coverage, relationships, and online references around a business or its expertise.",
          "A strong digital PR campaign may create opportunities for:",
        ],
        items: [
          "Editorial links",
          "Brand mentions",
          "Media coverage",
          "Industry references",
          "Journalist relationships",
          "Referral traffic",
          "Content distribution",
          "Increased brand awareness",
        ],
        closing: ["This makes Digital PR a useful part of a broader off-page SEO strategy."],
      },
      {
        type: "cards",
        eyebrow: "Digital PR services",
        heading: { pre: "Digital PR Services Built Around Search and Brand", accent: "Visibility" },
        intro: "Our digital PR work can include:",
        items: [
          {
            num: "01",
            icon: "megaphone",
            title: "Digital PR Strategy",
            desc: "We develop a strategy based on your business, industry, audience, expertise, and available stories or resources.",
          },
          {
            num: "02",
            icon: "mic",
            title: "Media Outreach",
            desc: "We identify relevant publications and media opportunities rather than treating every publication as equally valuable.",
          },
          {
            num: "03",
            icon: "users",
            title: "Journalist Outreach",
            desc: "We look for opportunities where your knowledge, data, commentary, or business perspective can contribute to a relevant story.",
          },
          {
            num: "04",
            icon: "fileText",
            title: "PR Content Development",
            desc: "We help develop ideas and content assets that have a legitimate reason to attract attention and references.",
          },
          {
            num: "05",
            icon: "globe",
            title: "Industry Outreach",
            desc: "We identify relevant publications, organizations, websites, and communities where your business can contribute useful information.",
          },
          {
            num: "06",
            icon: "trendingUp",
            title: "SEO-Focused Digital PR",
            desc: "Where appropriate, we connect PR opportunities with broader organic search objectives without reducing the campaign to a simple backlink-counting exercise.",
          },
        ],
      },
      {
        type: "steps",
        eyebrow: "Process",
        heading: { pre: "A Strategic Link Building", accent: "Process" },
        items: [
          {
            label: "Understand Your Business",
            desc: "We start with your business, market, audience, competitors, products or services, and existing search presence.",
          },
          {
            label: "Review Your Existing Authority",
            desc: "We examine your existing backlink profile and external visibility to understand where you currently stand.",
          },
          {
            label: "Analyze Competitors",
            desc: "We research relevant competitors to identify patterns, referring domains, content opportunities, and potential gaps in your current strategy.",
          },
          {
            label: "Identify Link Opportunities",
            desc: "We identify relevant websites, publications, resource pages, content opportunities, outreach targets, and potential digital PR angles.",
          },
          {
            label: "Develop the Outreach Strategy",
            desc: "Not every opportunity deserves the same approach. We determine what type of outreach, content, relationship, or PR angle makes sense for each opportunity.",
          },
          {
            label: "Execute Outreach",
            desc: "We conduct targeted outreach to relevant publishers, website owners, editors, journalists, and other contacts.",
          },
          {
            label: "Build and Promote Linkable Assets",
            desc: "When content or resources can create stronger opportunities, we help develop or optimize assets that are worth referencing.",
          },
          {
            label: "Monitor and Improve",
            desc: "We monitor acquired links, outreach performance, referring domains, relevant mentions, and broader search visibility to inform future work.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Who this is for",
        heading: { pre: "Link Building for Different Types of", accent: "Businesses" },
        intro: "A link building strategy should reflect the type of business being promoted.",
        items: [
          {
            num: "01",
            icon: "trendingUp",
            title: "B2B Businesses",
            desc: "B2B companies can benefit from industry publications, professional resources, partner relationships, expert commentary, research, and thought leadership.",
          },
          {
            num: "02",
            icon: "code",
            title: "SaaS Companies",
            desc: "SaaS businesses often have opportunities around product education, integrations, industry resources, original research, data, and useful tools.",
          },
          {
            num: "03",
            icon: "store",
            title: "E-commerce Businesses",
            desc: "E-commerce link building can involve product resources, buying guides, industry publications, product-related content, partnerships, and relevant editorial coverage.",
          },
          {
            num: "04",
            icon: "mapPin",
            title: "Local Businesses",
            desc: "Local businesses can benefit from relevant local publications, community organizations, industry associations, local resources, and geographically relevant websites.",
          },
          {
            num: "05",
            icon: "users",
            title: "Professional Services",
            desc: "Professional service businesses can build authority through expert commentary, educational resources, industry publications, research, and relevant professional communities.",
          },
          {
            num: "06",
            icon: "globe",
            title: "Enterprise Businesses",
            desc: "Enterprise organizations may require a broader strategy involving industry publications, digital PR, thought leadership, research, partnerships, and large-scale content assets.",
          },
        ],
      },
      {
        type: "prose",
        eyebrow: "Works alongside organic SEO",
        heading: { pre: "Link Building Works Best With Organic", accent: "SEO" },
        paragraphs: [
          "Link building cannot compensate for a website with weak technical foundations or poor content.",
          "That is why link building should work alongside your broader [organic SEO](/services/organic-seo-services) strategy.",
          "[Technical SEO](/services/technical-seo) helps search engines crawl and understand your website.",
          "On-page SEO helps search engines understand individual pages and their topics.",
          "Content strategy gives users and other websites something valuable to reference.",
          "Internal linking helps distribute context and connect related pages.",
          "Link building and Digital PR help expand your website's external visibility and authority.",
          "Together, these components create a more complete organic search strategy.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Supports local SEO",
        heading: { pre: "Link Building Can Support Local", accent: "SEO" },
        paragraphs: [
          "Local businesses have opportunities to build links from geographically relevant sources.",
          "These can include:",
        ],
        items: [
          "Local publications",
          "Community websites",
          "Business organizations",
          "Industry associations",
          "Local resources",
          "Relevant directories",
          "Partnerships",
          "Regional media",
        ],
        closing: [
          "Local link building should complement, not replace, other [local SEO](/services/local-seo) work such as [Google Maps SEO](/services/google-business-profile-optimization), local content, citations, and on-page optimization.",
        ],
      },
      {
        type: "bullets",
        eyebrow: "What we see",
        heading: { pre: "Common Link Building Problems We", accent: "See" },
        items: [
          {
            title: "Chasing Backlink Volume",
            desc: "A large number of links does not automatically mean a strong link profile.",
          },
          {
            title: "Focusing Only on Metrics",
            desc: "Third-party metrics can be useful for research, but they should not be the only factor used to evaluate a website.",
          },
          {
            title: "Building Irrelevant Links",
            desc: "A link from an unrelated website may have little meaningful connection to your business.",
          },
          {
            title: "Generic Outreach",
            desc: "Mass-produced outreach messages rarely communicate why a particular website should reference your content.",
          },
          {
            title: "Creating Content Nobody Wants to Reference",
            desc: "Content needs a reason to exist beyond targeting a keyword.",
          },
          {
            title: "Ignoring Existing Backlinks",
            desc: "A new campaign should take your current backlink profile into account.",
          },
          {
            title: "Treating Digital PR as a Press Release Exercise",
            desc: "Digital PR can involve much more than publishing a press release. Strong campaigns require a useful story, relevant audiences, appropriate media targets, and thoughtful outreach.",
          },
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Our approach",
        heading: { pre: "We Do Not Chase", accent: "Shortcuts" },
        paragraphs: [
          "Rizing Metrics does not approach link building as a numbers game.",
          "We focus on strategies built around relevance, useful content, targeted outreach, editorial opportunities, and legitimate relationships.",
          "That means we do not recommend strategies based on:",
        ],
        items: [
          "Spammy backlink networks",
          "Irrelevant bulk links",
          "Keyword-stuffed anchor text",
          "Artificial link volume",
          "Low-quality publishing networks",
          "Manipulative outreach",
          "Links created solely to inflate a metric",
        ],
        closing: ["The goal is to build an external search presence that makes sense for the business."],
      },
      {
        type: "prose-list",
        eyebrow: "Anchor text",
        heading: { pre: "Anchor Text Should Make Sense in", accent: "Context" },
        paragraphs: [
          "Anchor text is one part of a backlink profile, but it should not become the entire strategy.",
          "Natural linking patterns can include:",
        ],
        items: [
          "Brand names",
          "Website names",
          "Page titles",
          "Descriptive phrases",
          "Relevant contextual language",
          "Natural variations",
        ],
        closing: [
          "We avoid building campaigns around forcing the same exact-match keyword into every link.",
          "A healthy strategy considers the context of the link, the referring page, the destination page, and the overall backlink profile.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Why Rizing Metrics",
        heading: { pre: "Why Businesses Choose Rizing Metrics for", accent: "Link Building" },
        items: [
          {
            num: "01",
            icon: "listChecks",
            title: "Strategy Before Outreach",
            desc: "We do not start by sending hundreds of emails. We start by understanding where links could actually contribute to your search strategy.",
          },
          {
            num: "02",
            icon: "gauge",
            title: "Relevance Over Volume",
            desc: "We prioritize opportunities that make sense for your industry, audience, and business.",
          },
          {
            num: "03",
            icon: "megaphone",
            title: "SEO and PR Working Together",
            desc: "We combine link building principles with digital PR and outreach so the strategy can support both search visibility and broader brand exposure.",
          },
          {
            num: "04",
            icon: "users",
            title: "Human Evaluation",
            desc: "Tools can help identify opportunities, but they do not replace judgment. We evaluate opportunities based on context and relevance.",
          },
          {
            num: "05",
            icon: "trendingUp",
            title: "Long-Term Thinking",
            desc: "We focus on building a stronger external foundation rather than chasing short-term backlink numbers.",
          },
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope",
        heading: { pre: "What Can Strategic Link Building", accent: "Support", post: "?" },
        paragraphs: ["Depending on your website and market, strategic link building can support:"],
        items: [
          "External website authority",
          "Organic search visibility",
          "Discovery of important content",
          "Referral traffic",
          "Industry relevance",
          "Brand mentions",
          "Digital PR exposure",
          "Relationships with publishers and industry websites",
          "Broader off-page SEO signals",
        ],
        closing: [
          "Results vary by business, competition, website quality, content, industry, and the opportunities available.",
          "We do not promise a specific number of backlinks, rankings, traffic increases, or search positions.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Maryland focus",
        heading: { pre: "Maryland-Based. Serving Businesses Across the", accent: "United States", post: "." },
        paragraphs: [
          "Rizing Metrics is based in Maryland and works with businesses across the United States.",
          "Our Maryland roots give us a strong understanding of local businesses and regional markets, while our SEO and digital PR approach can support businesses targeting customers beyond a single geographic area.",
          "Whether you are a Maryland business looking to strengthen local authority or a company targeting customers nationally, we can build a strategy around your market and search objectives.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Fit check",
        heading: { pre: "Is Link Building Right for Your", accent: "Business", post: "?" },
        paragraphs: ["Link building may be a good fit if:"],
        items: [
          "Your website has strong content but limited external authority.",
          "Your competitors have stronger backlink profiles.",
          "You have valuable resources that other websites could reference.",
          "You want to build stronger industry visibility.",
          "You are launching content that needs external promotion.",
          "You want to develop relationships with relevant publishers.",
          "Your organic SEO strategy needs a stronger off-page component.",
          "You have expertise, research, data, or stories that could support digital PR.",
        ],
        closing: [
          "It may not be the first priority if your website has major technical problems, weak content, or unclear search intent.",
          "In those cases, fixing the foundation may need to come first.",
        ],
      },
    ],
    cta: {
      heading: { pre: "Build a Stronger Off-Page SEO", accent: "Foundation" },
      body: "Your website does not exist in isolation. The websites, publications, and sources that reference your business can contribute to how your brand is understood across search. Rizing Metrics can help you develop a link building and digital PR strategy built around relevance, credibility, and long-term search visibility.",
      label: "Discuss Your Link Building Strategy",
      secondaryCta: { label: "Request a Strategy Consultation", href: "/contact" },
    },
  },

  // ───────────────────────────────────────────────────────────── 08
  {
    slug: "website-seo-audit",
    num: "08",
    shortName: "Website SEO Audit",
    icon: "listChecks",
    category: "Website SEO Audit Services",
    title: { pre: "Website SEO Audit Services That Turn SEO Issues Into Clear", accent: "Priorities" },
    titlePlain: "Website SEO Audit Services That Turn SEO Issues Into Clear Priorities",
    lede: "A website can have strong content and still have SEO problems that limit how effectively search engines understand and discover its pages. Our SEO audit services examine the technical foundation, content, on-page optimization, internal linking, local search signals, and backlink profile of your website. We then organize the findings into clear priorities so you know what needs attention and why.",
    // Primary keyword: seo audit services (6,600/mo, KD 33) replaces website seo audit (2,900/mo, KD 89).
    // Description opens as a definition, the construction Google's AI
    // Overview lifted from the homepage.
    metaTitle: "SEO Audit Services | Rizing Metrics",
    metaDescription:
      "Rizing Metrics provides SEO audit services, identifying technical, content, on-page, local and off-page issues with a prioritized plan to fix them.",
    image: "/images/website-audit-review.png",
    heroMeta: ["Technical · Content · Local · Off-Page", "Maryland · United States"],
    heroCtaLabel: "Request an SEO Audit",
    blocks: [
      {
        type: "prose",
        eyebrow: "Service area",
        heading: { pre: "SEO Audits in Maryland and Across the", accent: "United States" },
        paragraphs: [
          "Rizing Metrics provides SEO audits to businesses in St. Mary's County, Calvert County and Charles County, and to companies across the United States.",
          "An audit covers the same ground wherever a business operates, with one addition for local businesses: the consistency of business information across directories, which decides whether they appear in local and AI results.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Overview",
        heading: { pre: "Understanding a Website SEO", accent: "Audit" },
        paragraphs: [
          "A website SEO audit is a structured review of the factors that influence how a website is crawled, understood, indexed, and represented in search.",
          "At Rizing Metrics, we look beyond automated SEO scores. Tools can identify potential problems, but they do not always explain which issues matter most to a particular business.",
          "Our website SEO audit services combine technical analysis with search strategy and business context. The goal is to identify meaningful problems, uncover opportunities, and give you a practical understanding of where your website stands.",
          "A comprehensive audit can examine technical SEO, on-page optimization, content, internal linking, local search, backlinks, and other areas that contribute to organic search visibility.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Why it matters",
        heading: { pre: "Why Your Website Needs an SEO", accent: "Audit" },
        paragraphs: [
          "SEO problems are not always obvious from the front end of a website.",
          "A page may look perfectly normal to a visitor while having issues with indexing, internal linking, search intent, content structure, or technical implementation.",
          "An SEO audit helps uncover these issues before they become larger obstacles.",
          "It can help you understand:",
        ],
        items: [
          "Which technical issues need attention",
          "Whether important pages can be properly crawled and indexed",
          "Whether your content matches the searches you want to target",
          "Where content gaps exist",
          "Whether important pages are properly connected through internal links",
          "How well your website supports local search",
          "What your existing backlink profile looks like",
          "Where competitors may have opportunities you are missing",
          "Which SEO improvements should be prioritized first",
        ],
        closing: [
          "The purpose is not to create a long list of problems. The purpose is to understand which problems actually deserve attention.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope of work",
        heading: { pre: "Technical", accent: "SEO" },
        paragraphs: [
          "We review the technical foundation of your website to identify issues that may affect crawling, indexing, site structure, and search engine understanding.",
          "This can include:",
        ],
        items: [
          "Crawlability",
          "Indexing",
          "XML sitemaps",
          "Robots.txt",
          "Canonicalization",
          "Redirects",
          "Status codes",
          "URL structure",
          "Site architecture",
          "Mobile usability",
          "Page performance",
          "Structured data",
          "JavaScript and rendering",
        ],
        closing: [
          "Technical findings are evaluated within the context of the website rather than treated as isolated checklist items.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope of work",
        heading: { pre: "On-Page", accent: "SEO" },
        paragraphs: [
          "We examine how individual pages communicate their topic and relevance to search engines and users.",
          "Our review can include:",
        ],
        items: [
          "Title tags",
          "Meta descriptions",
          "Heading structure",
          "URL structure",
          "Keyword targeting",
          "Search intent alignment",
          "Page structure",
          "Internal links",
          "Image optimization",
          "Content relevance",
          "On-page optimization opportunities",
        ],
        closing: [
          "The objective is to identify where pages can communicate their purpose more clearly and serve their intended search audience more effectively.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope of work",
        heading: { pre: "SEO Content", accent: "Audit" },
        paragraphs: [
          "Content plays a major role in organic search visibility, but having more pages does not automatically create a stronger website.",
          "Our SEO content audit looks at the quality, relevance, structure, and search purpose of existing content.",
          "We can identify:",
        ],
        items: [
          "Thin or underdeveloped content",
          "Outdated pages",
          "Duplicate or overlapping topics",
          "Content gaps",
          "Search intent mismatches",
          "Pages with weak topical coverage",
          "Opportunities to improve existing content",
          "Pages that may need consolidation or restructuring",
        ],
        closing: [
          "The result is a clearer picture of where your existing content can be improved before simply creating more of it.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope of work",
        heading: { pre: "Internal Linking", accent: "Audit" },
        paragraphs: [
          "Internal links help users and search engines navigate a website and understand the relationship between pages.",
          "Our internal linking audit can identify:",
        ],
        items: [
          "Orphaned pages",
          "Important pages with limited internal links",
          "Weak contextual relationships",
          "Navigation gaps",
          "Poor anchor text usage",
          "Opportunities to strengthen topical connections",
          "Pages that may benefit from better internal linking",
        ],
        closing: [
          "We look at internal linking as part of the overall website structure rather than as an isolated SEO task.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope of work",
        heading: { pre: "Local SEO", accent: "Audit" },
        paragraphs: [
          "For businesses that depend on customers in specific locations, we review the website and local search elements that support local visibility.",
          "A local SEO audit can include:",
        ],
        items: [
          "Local keyword targeting",
          "Location pages",
          "Business information consistency",
          "Local content",
          "Local relevance",
          "Google Business Profile alignment",
          "Reviews and reputation signals",
          "Local citations",
          "Local internal linking",
          "Location-specific optimization opportunities",
        ],
        closing: [
          "This can be particularly useful for businesses serving specific cities, counties, regions, or multiple locations.",
          "For broader ongoing local optimization, see our [Local SEO](/services/local-seo) service.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Google Business Profile",
        heading: { pre: "Google Business Profile", accent: "Audit" },
        paragraphs: [
          "Your Google Business Profile is an important part of local search, but it should also align with the rest of your website and local SEO strategy.",
          "As part of a broader audit, we can review areas such as:",
        ],
        items: [
          "Business information",
          "Categories",
          "Business description",
          "Services",
          "Website alignment",
          "Location relevance",
          "Profile completeness",
          "Review signals",
          "Local content alignment",
        ],
        closing: [
          "The purpose is to identify inconsistencies and opportunities rather than simply measure profile completeness.",
          "For dedicated profile optimization and management, see our [Google Maps SEO and Business Profile Optimization](/services/google-business-profile-optimization) service.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Off-page",
        heading: { pre: "Backlink and Off-Page SEO", accent: "Audit" },
        paragraphs: [
          "External links and brand references can provide useful signals about a website's authority and relevance.",
          "Our backlink review examines the existing link profile to identify:",
        ],
        items: [
          "Relevant and irrelevant links",
          "Link quality",
          "Backlink patterns",
          "Potential risks",
          "Referring domains",
          "Anchor text patterns",
          "Authority opportunities",
          "Areas that may require further investigation",
        ],
        closing: [
          "We do not treat third-party metrics as the complete picture. A backlink's relevance and context can matter as much as the metric attached to the referring website.",
          "If your website needs an ongoing link acquisition strategy, explore our [Link Building & Digital PR](/services/link-building-digital-pr) service.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Audit vs. ongoing work",
        heading: { pre: "Website SEO Audit vs. Technical SEO", accent: "Audit" },
        paragraphs: [
          "A technical SEO audit and a complete website SEO audit are related, but they are not the same thing.",
          "A technical SEO audit focuses primarily on the technical foundation of a website, including crawling, indexing, site architecture, redirects, structured data, performance, and related technical factors.",
          "A website SEO audit takes a broader view.",
          "It can include technical SEO alongside:",
        ],
        items: [
          "On-page SEO",
          "Content",
          "Search intent",
          "Internal linking",
          "Local SEO",
          "Google Business Profile alignment",
          "Backlinks",
          "Search visibility",
          "Competitor opportunities",
        ],
        closing: [
          "If your website needs ongoing technical improvements after an audit, see our [Technical SEO Services](/services/technical-seo).",
        ],
      },
      {
        type: "steps",
        eyebrow: "Process",
        heading: { pre: "Our SEO Audit", accent: "Process" },
        items: [
          {
            label: "Understand Your Business",
            desc: "We start by understanding your business, audience, website, services, locations, and search objectives. SEO recommendations are more useful when they are connected to the actual business.",
          },
          {
            label: "Review Your Website",
            desc: "We examine the website's structure, important pages, existing content, technical foundation, and current search visibility.",
          },
          {
            label: "Analyze Search Opportunities",
            desc: "We evaluate keyword targeting, search intent, content coverage, internal linking, local opportunities, and other relevant search factors.",
          },
          {
            label: "Identify Issues and Opportunities",
            desc: "We organize findings across technical, on-page, content, local, internal linking, and off-page areas.",
          },
          {
            label: "Prioritize the Findings",
            desc: "Not every SEO issue deserves the same level of attention. We prioritize findings based on their potential importance, relevance to the website, and the work required to address them.",
          },
          {
            label: "Build the Action Plan",
            desc: "The findings are turned into practical recommendations that provide a clearer direction for future SEO work.",
          },
          {
            label: "Review the Recommendations",
            desc: "We discuss the audit findings and help you understand what should be addressed first and what can be handled later.",
          },
        ],
      },
      {
        type: "bullets",
        eyebrow: "What we look for",
        heading: { pre: "What We Look For During an SEO", accent: "Audit" },
        intro: "A website SEO audit can uncover issues such as:",
        items: [
          {
            title: "Technical Problems",
            desc: "Crawlability, indexing, redirects, canonicalization, sitemap, rendering, or performance issues.",
          },
          {
            title: "Content Problems",
            desc: "Thin content, outdated information, duplicate topics, missing topics, or pages that do not properly address search intent.",
          },
          {
            title: "On-Page Problems",
            desc: "Weak titles, headings, URLs, page structure, internal links, or unclear keyword targeting.",
          },
          {
            title: "Structural Problems",
            desc: "Poor site hierarchy, orphaned pages, weak internal linking, or important pages that are difficult to discover.",
          },
          {
            title: "Local Search Problems",
            desc: "Inconsistent business information, weak location targeting, or poor alignment between the website and local search presence.",
          },
          {
            title: "Off-Page Problems",
            desc: "Irrelevant backlinks, unusual link patterns, weak referring domain diversity, or opportunities for stronger external authority.",
          },
        ],
      },
      {
        type: "cards",
        eyebrow: "Who this is for",
        heading: { pre: "SEO Audit for Different Types of", accent: "Businesses" },
        items: [
          {
            num: "01",
            icon: "mapPin",
            title: "Local Businesses",
            desc: "We can review local search signals, location pages, Google Business Profile alignment, and other factors relevant to location-based searches.",
          },
          {
            num: "02",
            icon: "users",
            title: "Professional Services",
            desc: "We examine service pages, topical coverage, search intent, content structure, and opportunities to improve organic visibility.",
          },
          {
            num: "03",
            icon: "trendingUp",
            title: "B2B Companies",
            desc: "We review service architecture, industry content, commercial search opportunities, technical SEO, and content gaps.",
          },
          {
            num: "04",
            icon: "store",
            title: "E-commerce Websites",
            desc: "We examine category and product structures, indexation, internal linking, duplicate content, product discovery, and other SEO factors relevant to online stores.",
          },
          {
            num: "05",
            icon: "code",
            title: "SaaS Businesses",
            desc: "We can assess product pages, educational content, search intent, technical SEO, internal linking, and opportunities across the customer journey.",
          },
          {
            num: "06",
            icon: "globe",
            title: "National Businesses",
            desc: "We review broader organic search opportunities, content coverage, site architecture, technical SEO, authority, and competitive search landscapes.",
          },
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Cost and pricing",
        heading: { pre: "SEO Audit Cost and", accent: "Pricing" },
        paragraphs: [
          "The cost of an SEO audit can vary depending on the size and complexity of the website.",
          "Factors that can influence the scope include:",
        ],
        items: [
          "Number of pages",
          "Website platform",
          "Technical complexity",
          "E-commerce functionality",
          "Number of business locations",
          "Content volume",
          "Existing SEO performance",
          "Backlink profile",
          "Depth of analysis required",
        ],
        closing: [
          "Instead of applying the same audit to every website, we can determine the appropriate scope based on what your website actually needs.",
        ],
        ctaLink: { label: "Request an Audit Scope", href: "/contact" },
      },
      {
        type: "prose-list",
        eyebrow: "What to expect",
        heading: { pre: "What You Can Expect From an SEO", accent: "Audit" },
        paragraphs: [
          "A useful SEO audit should help you understand more than a list of technical errors.",
          "Our audit is designed to help you understand:",
        ],
        items: [
          "What is working",
          "What needs attention",
          "Which issues are more important",
          "Where search opportunities exist",
          "Where content can be improved",
          "Which pages deserve attention",
          "Where the website structure can be strengthened",
          "What should happen next",
        ],
        closing: [
          "The goal is to give you a clearer SEO direction based on the actual condition of your website.",
        ],
      },
      {
        type: "prose",
        eyebrow: "No checklist mentality",
        heading: { pre: "SEO Audits Without Checklist", accent: "Mentality" },
        paragraphs: [
          "Automated SEO tools are useful for finding potential issues, but a tool-generated report is not the same as an SEO strategy.",
          "Some issues have little practical impact. Others can be much more important depending on the website and business.",
          "That is why our approach focuses on context, prioritization, and practical recommendations.",
          "We do not recommend changing something simply because an SEO tool has assigned it a warning.",
          "We look at the issue, understand its context, and determine whether it deserves attention.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Why Rizing Metrics",
        heading: { pre: "Why Businesses Choose", accent: "Rizing Metrics" },
        items: [
          {
            num: "01",
            icon: "listChecks",
            title: "Business Context Comes First",
            desc: "We consider the business behind the website rather than treating every website the same way.",
          },
          {
            num: "02",
            icon: "users",
            title: "Human Analysis",
            desc: "SEO tools provide valuable data, but recommendations still require interpretation and judgment.",
          },
          {
            num: "03",
            icon: "gauge",
            title: "Clear Priorities",
            desc: "We help separate important problems from lower-priority findings.",
          },
          {
            num: "04",
            icon: "globe",
            title: "Broader SEO Perspective",
            desc: "Our audits can connect technical SEO, content, on-page optimization, local search, internal linking, and off-page signals.",
          },
          {
            num: "05",
            icon: "fileText",
            title: "Practical Recommendations",
            desc: "The purpose of an audit is to help you decide what to do next, not simply give you a larger list of SEO issues.",
          },
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Scope",
        heading: { pre: "What Can an SEO Audit Help You", accent: "Understand", post: "?" },
        paragraphs: ["A comprehensive SEO audit can help you understand:"],
        items: [
          "How search engines may be accessing your website",
          "Whether important pages are properly structured",
          "Where technical issues exist",
          "Whether your content aligns with search intent",
          "Which topics and pages have opportunities",
          "How internal links connect important content",
          "Whether local SEO elements are aligned",
          "What your backlink profile looks like",
          "Where competitors may have search opportunities",
          "Which SEO improvements deserve priority",
        ],
        closing: [
          "An audit does not guarantee a specific ranking or traffic outcome. It provides a clearer understanding of the current SEO situation so better decisions can be made.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Maryland focus",
        heading: { pre: "Maryland-Based. Serving Businesses Across the", accent: "United States", post: "." },
        paragraphs: [
          "Rizing Metrics is based in Maryland and works with businesses across the United States.",
          "We understand that SEO requirements can vary depending on the business model, target market, service area, and level of competition.",
          "Whether you operate locally in Maryland or serve customers across the country, our SEO audit services can provide a structured assessment of your website and its search visibility.",
        ],
      },
      {
        type: "prose-list",
        eyebrow: "Fit check",
        heading: { pre: "Is a Website SEO Audit Right for Your", accent: "Business", post: "?" },
        paragraphs: ["An SEO audit can be useful if:"],
        items: [
          "Your organic traffic has declined",
          "Your website is not generating enough search visibility",
          "You recently redesigned or migrated your website",
          "You are launching a new SEO strategy",
          "Your website has grown significantly",
          "You are unsure which SEO issues to address first",
          "Your content has become difficult to manage",
          "You have invested in SEO but do not know what is working",
          "You want an independent assessment of your current SEO foundation",
        ],
        closing: [
          "You do not need to wait for a major SEO problem before reviewing the health of your website.",
        ],
      },
    ],
    cta: {
      heading: { pre: "Know What Is Holding Your SEO", accent: "Back" },
      body: "Your website may have SEO opportunities that are difficult to see from the surface. Let us examine the technical foundation, content, on-page optimization, local search, internal linking, and off-page signals of your website and help you understand what deserves attention first.",
      label: "Request an SEO Audit",
    },
  },
  // ───────────────────────────────────────────────────────────── 09
  {
    slug: "seo-content-services",
    num: "09",
    shortName: "SEO Content Services",
    icon: "fileText",
    category: "SEO Content Services",
    title: { pre: "SEO Content Services That Answer What Your Customers Actually", accent: "Search" },
    titlePlain: "SEO Content Services That Answer What Your Customers Actually Search",
    lede: "Most websites do not have a content volume problem. They have pages that target nothing in particular, posts that compete with each other, and service pages too thin to rank. Our SEO content services plan, write and improve the pages that search engines and AI tools need to understand what you do, then connect them so each one supports the rest.",
    // Primary keyword: seo content services. Secondary: seo content marketing
    // services, seo and content marketing services.
    //
    // Search Console, 28 days to 2026-10-28: these queries sat at positions 13
    // to 18 with only /blog/seo-content-services to land on. That post keeps
    // the informational angle ("what they include, how to judge them") and
    // hands the hiring intent to this page through blog-service-map.ts.
    metaTitle: "SEO Content Services | Rizing Metrics",
    metaDescription:
      "Rizing Metrics provides SEO content services: content strategy, briefs, writing and optimization of existing pages, built for Google and AI search.",
    image: "/images/seo-content-services.png",
    heroMeta: ["Strategy · Writing · Optimization", "Maryland · United States"],
    heroCtaLabel: "Get a Free Content Review",
    heroSecondaryCta: { label: "Read Our Guides", href: "/blog" },
    blocks: [
      {
        type: "prose",
        eyebrow: "Service area",
        heading: { pre: "SEO Content Services in Maryland and Across the", accent: "United States" },
        paragraphs: [
          "Rizing Metrics provides SEO content services to businesses in St. Mary's County, Calvert County and Charles County, and to companies across the United States.",
          "Content is the part of SEO that travels best between markets. What changes from one business to the next is which questions customers ask, and which of them a page on your site is in a position to answer better than the pages already ranking.",
        ],
      },
      {
        type: "prose",
        eyebrow: "Overview",
        heading: { pre: "How SEO Content Differs From", accent: "Copywriting" },
        paragraphs: [
          "The difference from general copywriting is the starting point. A copywriter starts from what a business wants to say. SEO content starts from what people are already searching for, what the pages ranking for it cover, and what is missing from all of them.",
          "The same content now does a second job. ChatGPT, Gemini, Perplexity and Google's AI Overviews build their answers from pages they can read and quote, so content written in clear, self-contained answers tends to serve both kinds of search at once.",
        ],
      },
      {
        type: "cards",
        eyebrow: "Scope of work",
        heading: { pre: "What Our SEO Content Services", accent: "Include" },
        intro:
          "Most engagements combine several of these. Which ones, and in what order, follows from what your site already has and where the gaps are.",
        items: [
          {
            num: "01",
            icon: "search",
            title: "Keyword and Intent Research",
            desc: "We find the searches your customers make at each stage, from early questions to comparison and hiring searches, and decide which kind of page each one needs. A query that wants a guide will not be won by a service page, and the reverse is just as true.",
          },
          {
            num: "02",
            icon: "listChecks",
            title: "Content Strategy and Topic Clusters",
            desc: "A plan that groups topics into clusters, assigns one page to each search so your own pages do not compete, and sets the order to publish in. Pages that support each other are linked deliberately rather than whenever someone remembers.",
          },
          {
            num: "03",
            icon: "fileText",
            title: "Content Briefs",
            desc: "Each page starts from a brief covering the target query, the intent behind it, the questions it must answer, what the ranking pages miss, the internal links it should carry and the service page it should lead to.",
          },
          {
            num: "04",
            icon: "quote",
            title: "Writing Service Pages and Articles",
            desc: "New service pages, location pages, guides and blog articles, written in plain language with direct answers near the top of each section. Facts are checked and sourced. Claims nobody can verify are left out.",
          },
          {
            num: "05",
            icon: "trendingUp",
            title: "Optimizing Existing Content",
            desc: "Often the faster win. Pages already on the second page usually need a better answer, a clearer structure, a stronger title or better internal links, not a rewrite from scratch. We use your Search Console data to find them.",
          },
          {
            num: "06",
            icon: "bot",
            title: "Formatting for AI Search",
            desc: "Question-form headings, short self-contained answers, tables where comparisons belong, FAQ sections that match the questions people ask, and structured data where it applies. These are the passages answer engines lift.",
          },
        ],
      },
      {
        type: "steps",
        eyebrow: "Process",
        heading: { pre: "How We Plan and Produce", accent: "Content" },
        items: [
          { label: "Review what exists", desc: "We read your current pages and Search Console data to see what already ranks, what nearly ranks, and which pages compete for the same searches." },
          { label: "Build the plan", desc: "A prioritized list of pages to improve, merge or create, with one target query per page and the clusters they belong to." },
          { label: "Brief and write", desc: "Each page gets a brief before anyone writes it. You review drafts for accuracy, since you know your business better than any writer." },
          { label: "Publish and link", desc: "Pages go live with titles, descriptions, headings, internal links and structured data in place, and older pages are updated to point at them." },
          { label: "Measure and revise", desc: "We track impressions, positions and clicks per page, and revise the pages close to the first page rather than only producing new ones." },
        ],
      },
      {
        type: "table",
        eyebrow: "Choosing the format",
        heading: { pre: "Which Content Each Search", accent: "Needs" },
        intro: "Matching the page type to the search is the decision most content plans get wrong.",
        columns: ["What the searcher wants", "Example search", "Page that wins it"],
        rows: [
          ["To hire someone", "seo content services", "A service page with scope, process and pricing"],
          ["To find someone nearby", "seo company maryland", "A location page with real local detail"],
          ["To understand a topic", "what is ai seo", "A guide that answers in its first paragraph"],
          ["To compare options", "aeo vs seo vs geo", "A comparison with a table and a clear verdict"],
          ["To fix a specific problem", "why is my business not showing up on google", "A diagnostic article in checklist order"],
        ],
      },
      {
        type: "prose-list",
        eyebrow: "When it helps",
        heading: { pre: "Signs Your Site Needs SEO", accent: "Content", post: " Work" },
        paragraphs: ["SEO content services tend to make the biggest difference when:"],
        items: [
          "Your service pages are a few paragraphs long and rank for little beyond your business name",
          "Several posts target the same topic and none of them ranks well",
          "Search Console shows pages sitting on the second page for searches you want",
          "You publish regularly but cannot connect any of it to enquiries",
          "ChatGPT or Perplexity describe your business vaguely or recommend competitors instead",
        ],
        closing: [
          "If you are unsure which of these applies, an [SEO audit](/services/website-seo-audit) shows where content is the constraint and where it is not.",
        ],
      },
      {
        type: "prose",
        eyebrow: "How it fits",
        heading: { pre: "SEO Content as Part of Your Wider", accent: "Strategy" },
        paragraphs: [
          "Content works best on a site search engines can crawl properly and other sites already reference. That is why content sits alongside [organic SEO](/services/organic-seo-services), [technical SEO](/services/technical-seo) and [answer engine optimization](/services/answer-engine-optimization) rather than replacing them.",
          "Content optimization is part of our Growth Pro plan, and content strategy and new landing pages are part of Growth Elite. Larger publishing programs are scoped separately once we have seen what your site needs.",
        ],
        ctaLink: { label: "See plans and pricing", href: "/pricing" },
      },
    ],
    cta: {
      heading: { pre: "Find Out Which Pages Are Closest to", accent: "Ranking" },
      body: "Most sites already have pages within reach of the first page. Send us your website and we will show you which content to improve first, which to merge, and what is missing.",
      label: "Get a Free Content Review",
    },
  },
];

export function getService(slug: string): Service | undefined {
  return services.find((s) => s.slug === slug);
}

export const serviceSlugs = services.map((s) => s.slug);
