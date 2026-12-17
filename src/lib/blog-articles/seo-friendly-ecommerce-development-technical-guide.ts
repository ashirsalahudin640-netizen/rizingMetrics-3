import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Most e-commerce SEO problems are not content problems. They are build problems. A store ships with thousands of near-identical URLs, product pages that load slowly, filters that create endless crawl paths, and variants that compete with each other, and then the marketing team is asked to fix it with blog posts.",
  },
  {
    type: "p",
    content: "SEO-friendly e-commerce development means making search a requirement of the build instead of a cleanup job after launch. This guide is the technical version of how we think about it: the structural decisions that matter most, what to specify before a developer writes a line of code, and the mistakes that are expensive to undo later. If you are planning a store or a rebuild and want a second opinion, you can [talk to our team](https://www.rizingmetrics.com/contact).",
  },
  {
    type: "image",
    content: [
      "/images/seo-friendly-ecommerce-development-technical-guide.jpg",
      "A laptop on a dark sofa showing an analytics dashboard with line charts, a cohort grid, a world map and a ring chart",
      "Search performance should be measured from day one, not added after launch.",
    ],
  },
  {
    type: "h2",
    content: "Why E-Commerce Sites Are a Special SEO Case",
  },
  {
    type: "p",
    content: "A brochure site might have fifty pages. A store can have fifty thousand, generated automatically from a catalog, with every filter, sort order, and variant potentially producing its own URL. That scale creates problems a small site never meets.",
  },
  {
    type: "ul",
    content: [
      "Duplicate and near-duplicate content. The same product reachable through several URLs, or variants that differ only by color.",
      "Crawl waste. Search engines spending their time on filter combinations instead of your important pages.",
      "Thin content at scale. Hundreds of product pages with a manufacturer description copied from elsewhere.",
      "Constant change. Products go out of stock, get discontinued, change price, and come back, all of which affect how pages should behave.",
      "Performance pressure. Images, scripts, and apps pile up on the pages that matter most for revenue.",
    ],
  },
  {
    type: "p",
    content: "None of these are unsolvable. They just have to be designed for, which is why the technical decisions below are best made before launch.",
  },
  {
    type: "h2",
    content: "Start With Site Architecture",
  },
  {
    type: "p",
    content: "Architecture is the single most important thing to get right, because it decides how authority flows through the store and how easily a crawler can find every page that should rank.",
  },
  {
    type: "h3",
    content: "Keep the hierarchy shallow and logical",
  },
  {
    type: "p",
    content: "A clean structure usually looks like this: home page, then main categories, then subcategories, then products. Aim for important products to be reachable in a few clicks from the home page. Every page should be reachable through normal links, not only through search boxes or scripts.",
  },
  {
    type: "h3",
    content: "Design category pages as ranking pages",
  },
  {
    type: "p",
    content: "For most stores, category pages are the best opportunity to rank for broad commercial searches. They deserve real attention: a clear heading, a short helpful introduction, sensible subcategory links, and products that load quickly. A category page that is just a grid of thumbnails gives search engines little to understand.",
  },
  {
    type: "h3",
    content: "Plan URLs before you build",
  },
  {
    type: "p",
    content: "Use short, readable, stable URLs. Avoid session IDs and unnecessary parameters. Decide whether product URLs include the category path, and be consistent. If a product can appear in more than one category, there must be one preferred version of its URL. Changing URL patterns later means redirects, risk, and temporary ranking loss, so it is worth getting right the first time.",
  },
  {
    type: "h2",
    content: "Control Faceted Navigation and Filters",
  },
  {
    type: "p",
    content: "Filters for size, color, brand, price, and sort order are great for shoppers and dangerous for crawling. Left uncontrolled, a modest catalog can produce an enormous number of near-duplicate URLs.",
  },
  {
    type: "p",
    content: "The approach we recommend is to decide, filter by filter, which combinations deserve to be indexable and which do not.",
  },
  {
    type: "table",
    content: [
      ["Filter type", "Typical approach", "Why"],
      ["Brand or core attribute with real search demand", "Allow indexing with a clean, unique URL, title, and heading", "People search for these combinations, so the page can earn traffic"],
      ["Sort order (price low to high, newest)", "Keep out of the index", "It reorders the same products and adds no new value"],
      ["Multiple stacked filters", "Keep out of the index", "Creates huge numbers of thin, overlapping pages"],
      ["Pagination", "Keep crawlable with clear links between pages", "Lets search engines reach products deep in a category"],
      ["Internal search results", "Keep out of the index", "Endless, low-quality, and mostly duplicate"],
    ],
  },
  {
    type: "p",
    content: "The tools for this include canonical tags, noindex directives, and robots.txt rules, and they work differently, so choose carefully. A robots.txt block stops crawling but does not always stop a URL from being indexed, while a noindex requires the page to be crawlable so the instruction can be seen. Getting this wrong is one of the most common faults we find in a [technical SEO](https://www.rizingmetrics.com/services/technical-seo) review of a store.",
  },
  {
    type: "h2",
    content: "Handle Product Variants and Duplicates Properly",
  },
  {
    type: "p",
    content: "A shirt in six colors and five sizes is one product to a shopper and potentially thirty URLs to a search engine. There are two sensible patterns.",
  },
  {
    type: "ul",
    content: [
      "One page per product, with variants selected on the page. This concentrates all signals on a single URL and is usually the simplest and strongest choice.",
      "Separate pages for variants that people genuinely search for separately, each with unique content, with the others pointing to the main version. This suits cases where color or model is a distinct search target.",
    ],
  },
  {
    type: "p",
    content: "Whichever you pick, set a canonical URL for every product so that tracking parameters, category paths, and variant selections all point back to one preferred address. Make sure the canonical is correct on the live page, because a wrong one can quietly remove good pages from search.",
  },
  {
    type: "h2",
    content: "Build Product Pages That Deserve to Rank",
  },
  {
    type: "p",
    content: "A product page has two audiences: the shopper deciding whether to buy and the search engine deciding what the page is about. Good development serves both.",
  },
  {
    type: "ul",
    content: [
      "A unique title and heading that name the product clearly, including the details people search for, such as brand, model, or key attribute.",
      "A description written for this product, not pasted from a supplier. Duplicate manufacturer copy gives you no advantage over every other store selling the same item.",
      "Real images with descriptive file names and accurate alt text, sized properly so they do not slow the page.",
      "Clear price, availability, and shipping information in the page itself, not hidden behind a script.",
      "Reviews and questions answered where they genuinely add information. These help shoppers and add fresh, relevant content.",
      "Links to related products and the parent category, so authority and navigation flow naturally.",
    ],
  },
  {
    type: "image",
    content: [
      "/images/seo-friendly-ecommerce-development-technical-guide-2.jpg",
      "A woman at a wooden table wrapping a folded plaid garment in paper, with a clothing rail and stacked cardboard boxes behind her",
      "Every product page should reflect the real item a shopper is about to receive.",
    ],
  },
  {
    type: "h2",
    content: "Structured Data for Products",
  },
  {
    type: "p",
    content: "Structured data is code that describes a page’s content in a standardized way. For a store, product markup can describe the name, image, description, price, currency, availability, and review information, and it can make a page eligible for richer search appearances.",
  },
  {
    type: "p",
    content: "Two cautions. First, structured data makes a page eligible, not guaranteed, to appear with enhanced results, and it does not by itself improve rankings. Second, the markup must match what is visible on the page. Marking up a price or rating that shoppers cannot see, or that is wrong, goes against search engine guidelines and can cause problems. Make sure the data is generated from the same source as the page, so price and availability can never drift apart.",
  },
  {
    type: "p",
    content: "Keep it appropriate rather than excessive. Product pages, category breadcrumbs, and your organization details are sensible places to start. More markup is not better markup.",
  },
  {
    type: "h2",
    content: "Out-of-Stock, Discontinued, and Seasonal Products",
  },
  {
    type: "p",
    content: "Products come and go, and how you handle that affects both shoppers and search. The right approach depends on the situation.",
  },
  {
    type: "ul",
    content: [
      "Temporarily out of stock: keep the page live, say clearly that it is unavailable, and offer an alert or alternatives. The page retains its history and returns to full use when stock does.",
      "Permanently discontinued with a close replacement: redirect to the replacement or the most relevant category, if it is genuinely relevant.",
      "Permanently discontinued with no replacement: a clear message and links to related products, or a proper not-found response if the page has no remaining value.",
      "Seasonal products: keep the URL year-round and update the content, rather than creating a new page every season.",
    ],
  },
  {
    type: "p",
    content: "Avoid redirecting everything to the home page. It frustrates shoppers and search engines tend to treat it as a not-found response anyway.",
  },
  {
    type: "h2",
    content: "Speed, Mobile, and Core Page Experience",
  },
  {
    type: "p",
    content: "Most store traffic arrives on phones, and every extra second of loading costs sales. Page speed is both a shopper experience issue and a search issue, so treat it as a build requirement with real targets.",
  },
  {
    type: "ul",
    content: [
      "Compress and properly size images, use modern formats, and load images below the screen only when needed.",
      "Be strict about third-party scripts. Chat widgets, review tools, pop-ups, and tracking tags each add weight. Keep the ones that earn their place.",
      "Keep layouts stable so buttons and images do not jump as the page loads.",
      "Use caching and a content delivery network so pages are served quickly to shoppers across the country.",
      "Test on real mid-range phones and slower connections, not only on a fast office machine.",
    ],
  },
  {
    type: "p",
    content: "Hosting and infrastructure play a part too, particularly for custom stores or those with heavy traffic. Our [AWS development services](https://www.rizingmetrics.com/it-services/aws-development) cover setting up fast, reliable hosting that scales during busy periods.",
  },
  {
    type: "h2",
    content: "JavaScript Rendering and Search Engines",
  },
  {
    type: "p",
    content: "Modern storefronts often rely heavily on JavaScript. Search engines can process JavaScript, but it is slower and less predictable than plain HTML, and anything important that only appears after scripts run is at greater risk of being missed or delayed.",
  },
  {
    type: "p",
    content: "Our rule is simple. Product names, descriptions, prices, links, and category content should be present in the HTML the server sends, either through server-side rendering or static generation. Navigation should use real links that a crawler can follow, not click handlers. If you are building a custom or headless front end, frameworks designed for this make it much easier, and our [Next.js development](https://www.rizingmetrics.com/it-services/nextjs-development) service builds storefronts with this in mind.",
  },
  {
    type: "tip",
    content: "A quick test: view the page source or turn off JavaScript. If the product name, price, and links disappear, search engines may have trouble with that page too.",
  },
  {
    type: "h2",
    content: "Sitemaps, Robots.txt, and Crawl Management",
  },
  {
    type: "p",
    content: "An XML sitemap should list the pages you actually want indexed: live categories and products with a working, canonical URL. Remove redirected, blocked, out-of-date, and duplicate URLs, because a sitemap full of errors sends mixed signals. Large catalogs benefit from splitting sitemaps by type, which also makes problems easier to diagnose.",
  },
  {
    type: "p",
    content: "Your robots.txt file should keep crawlers away from areas with no search value, such as the cart, checkout, account pages, and internal search, while leaving products, categories, images, and the files needed to render pages open. Review it carefully before launch. A single misplaced rule carried over from a staging site has blocked entire stores from search.",
  },
  {
    type: "h2",
    content: "Internal Linking and Site Search Signals",
  },
  {
    type: "p",
    content: "Internal links tell search engines which pages matter and how they relate. On a store, the most useful ones are breadcrumbs, links from category pages to key products, related-product links, and links from helpful buying guides to the categories they support. Use descriptive link text rather than generic labels.",
  },
  {
    type: "p",
    content: "This is also where content and development meet. Buying guides, comparisons, and care instructions earn their place when they link to the right categories and products. Our [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) help stores build that supporting content in a way that serves shoppers first.",
  },
  {
    type: "h2",
    content: "Migrating or Replatforming Without Losing Rankings",
  },
  {
    type: "p",
    content: "Changing platforms is the riskiest moment in a store’s search life. If you are moving from one system to another, or rebuilding an existing store, plan these steps in advance.",
  },
  {
    type: "ul",
    content: [
      "Crawl the existing site and record every URL, title, and key page before anything changes.",
      "Map every old URL to its new equivalent with a permanent redirect, and test the map thoroughly.",
      "Keep titles, headings, content, and internal links consistent unless there is a clear reason to improve them.",
      "Test the new site on a private staging copy that is blocked from search, then make sure that block is removed at launch.",
      "Re-check sitemaps, canonical tags, structured data, and analytics tracking the day you go live.",
      "Monitor indexing, errors, and traffic closely for the first several weeks.",
    ],
  },
  {
    type: "p",
    content: "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) before and after a platform move is one of the best protections against surprises. If you are deciding which platform to move to in the first place, see our guide to [custom versus Shopify e-commerce development](https://www.rizingmetrics.com/blog/custom-vs-shopify-ecommerce-development).",
  },
  {
    type: "h2",
    content: "A Technical Checklist Before Launch",
  },
  {
    type: "p",
    content: "Use this as a working list for your developer and your SEO partner.",
  },
  {
    type: "ul",
    content: [
      "Every important page is reachable through real links and has one preferred URL.",
      "Category pages have unique content and are structured to rank.",
      "Filters and sorting have clear index and crawl rules.",
      "Canonical tags are correct on products, variants, and paginated pages.",
      "Product pages have unique titles, descriptions, and properly sized images with alt text.",
      "Product structured data matches visible price and availability.",
      "Key content and links appear in the server-rendered HTML.",
      "Pages are fast and stable on mobile.",
      "Sitemap lists only indexable, canonical URLs, and robots.txt is reviewed.",
      "Redirect map is tested, and staging blocks are removed at launch.",
      "Analytics and conversion tracking are working.",
    ],
  },
  {
    type: "h2",
    content: "How We Approach E-Commerce SEO at Rizing Metrics",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe search should be planned into a store before it is built, not rescued after it launches. Our approach focuses on getting the structure, crawl rules, and page templates right first, then building the content, authority, and visibility on top of that foundation.",
  },
  {
    type: "p",
    content: "We bring development and SEO together. Our [e-commerce development](https://www.rizingmetrics.com/it-services/ecommerce-development) team builds stores, and our [organic SEO](https://www.rizingmetrics.com/services/organic-seo-services) and [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) specialists help those stores get found in traditional search and in AI-powered answers. We cannot promise rankings, and anyone who does should be treated with caution, but we can make sure your store gives search engines every reason to understand and surface it. See our [pricing](https://www.rizingmetrics.com/pricing) or [contact us](https://www.rizingmetrics.com/contact) to start a conversation.",
  },
  {
    type: "h2",
    content: "The Bottom Line",
  },
  {
    type: "p",
    content: "SEO-friendly e-commerce development comes down to a handful of disciplined decisions: a clear architecture, controlled filters, one preferred URL per product, useful and unique pages, honest structured data, fast and crawlable pages, and a careful plan for any migration. Make those decisions early and everything you do afterward in content and marketing works harder.",
  },
  {
    type: "tip",
    content: "Planning a new store or a rebuild? [Tell us about your catalog and platform](https://www.rizingmetrics.com/contact), and we will point out the technical decisions most likely to affect your search visibility before they become expensive to change.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is SEO-friendly e-commerce development?",
    a: "It means building an online store so that search is part of the design: a clear site structure, one preferred URL per page, controlled filters, unique and useful product and category pages, fast loading, and content that search engines can crawl and understand.",
  },
  {
    q: "How should I handle product variants for SEO?",
    a: "Usually with one page per product and variants selected on the page, which concentrates signals on one URL. If a variant such as a specific color or model is searched for separately, it can have its own page with unique content. Either way, set correct canonical URLs.",
  },
  {
    q: "Should filter pages be indexed?",
    a: "Only the ones with real search demand and unique value, such as a core brand or attribute, should be indexable. Sort orders, stacked filters, and internal search results should generally be kept out of the index to avoid duplicate content and crawl waste.",
  },
  {
    q: "Does product schema markup improve rankings?",
    a: "Not directly. Structured data helps search engines understand a page and can make it eligible for richer appearances, but it does not guarantee them. The markup must match what is visible on the page, including price and availability.",
  },
  {
    q: "What should I do with out-of-stock products?",
    a: "For temporary stockouts, keep the page live and clearly state availability. For permanently discontinued items, redirect to a genuinely relevant replacement or category, or provide a helpful page with related products. Avoid sending everything to the home page.",
  },
  {
    q: "Is JavaScript bad for e-commerce SEO?",
    a: "Not by itself, but important content and links should be in the HTML the server sends, either through server-side rendering or static generation. Content that appears only after scripts run is at greater risk of being missed or delayed.",
  },
  {
    q: "How important is page speed for an online store?",
    a: "Very. Slow pages frustrate shoppers and reduce sales, and page experience is also a consideration for search. Compressing images, limiting third-party scripts, keeping layouts stable, and using caching all help.",
  },
  {
    q: "How do I avoid losing rankings when changing e-commerce platforms?",
    a: "Record all existing URLs before the move, map each one to a new equivalent with permanent redirects, keep content and internal links consistent, test on a private staging site, and monitor indexing and traffic closely after launch. A pre- and post-migration audit helps catch problems early.",
  },
  {
    q: "What should be in an e-commerce XML sitemap?",
    a: "Only live, canonical, indexable category and product URLs. Remove redirected, blocked, out-of-date, and duplicate pages, and consider splitting large sitemaps by page type.",
  },
  {
    q: "Can Rizing Metrics help with e-commerce SEO?",
    a: "Yes. Rizing Metrics provides e-commerce development along with technical SEO, SEO content, organic SEO, and AI visibility services, so a store can be built and optimized together for businesses across the United States.",
  },
];
