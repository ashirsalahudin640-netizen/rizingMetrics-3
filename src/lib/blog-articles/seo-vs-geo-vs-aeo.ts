import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Every few months, a new acronym arrives with a new promise. SEO was the original. Then came AEO, then GEO, and now there are agencies selling each one as a separate service with a separate budget.",
  },
  {
    type: "p",
    content: "We understand the confusion, and we'd rather give you a straight answer than add to it. SEO, GEO, and AEO describe overlapping work with different emphases. They aren't three competing disciplines, and for most businesses they aren't three separate budgets. But the differences are real enough that it's worth knowing which parts of your strategy each one covers, and where to put your money first.",
  },
  {
    type: "p",
    content: "This guide explains what each term means, what Google has said about them, how they differ in practice, and how we'd decide where to invest. Where the evidence is thin, we'll say so. And nothing here is a guaranteed route to being cited or recommended by any search engine or AI tool.",
  },
  {
    type: "image",
    content: [
      "/images/seo-vs-geo-vs-aeo.png",
      "A team of colleagues discussing ideas on sticky notes stuck to a glass wall in a bright office",
      "SEO, AEO and GEO share one foundation, and the differences show up in where your visibility appears.",
    ],
  },
  {
    type: "h2",
    content: "The Short Answer",
  },
  {
    type: "ul",
    content: [
      "SEO (search engine optimization) is the practice of making your site visible and useful in search engines' results.",
      "AEO (answer engine optimization) is the practice of structuring content so answer-driven systems can understand it and give it as a direct answer.",
      "GEO (generative engine optimization) is the practice of improving how often and how accurately generative AI tools mention, cite, and describe your brand.",
    ],
  },
  {
    type: "p",
    content: "All three depend on the same foundation: crawlable sites, useful content, and a trustworthy reputation. They differ mainly in where the visibility shows up and how you measure it.",
  },
  {
    type: "h2",
    content: "What Is SEO?",
  },
  {
    type: "p",
    content: "Search engine optimization is the work of earning visibility in search engines such as Google and Bing. It covers technical health, content, on-page elements, links, local signals, and user experience. The output is a ranked result: a link, a map listing, or a snippet that a person can click.",
  },
  {
    type: "p",
    content: "SEO remains the base layer. It determines whether your pages are crawled, indexed, ranked, and retrieved, and as we'll show below, AI tools often start from that same retrieval step.",
  },
  {
    type: "h2",
    content: "What Is Answer Engine Optimization?",
  },
  {
    type: "p",
    content: "Answer engine optimization is the practice of organizing content so that systems that provide direct answers, such as featured snippets, voice assistants, Google's AI Overviews, and chatbots, can understand your page and use it to answer a question. AEO emphasizes:",
  },
  {
    type: "ul",
    content: [
      "Question-led headings and direct, concise answers.",
      "Self-contained passages that make sense out of context.",
      "Clear definitions, steps, and comparisons.",
      "Accurate, current information.",
      "Sensible use of structured data where it matches visible content.",
    ],
  },
  {
    type: "p",
    content: "AEO is closest to SEO in practice. It's mostly about content structure and clarity, the kind of work good editors have always done. We explain the page-level details in our AI content optimization checklist.",
  },
  {
    type: "h2",
    content: "What Is Generative Engine Optimization?",
  },
  {
    type: "p",
    content: "Generative engine optimization, sometimes called generative search optimization, focuses on how generative AI systems such as ChatGPT, Gemini, Perplexity, Claude, and Google's AI Overviews and AI Mode retrieve information and compose answers. GEO emphasizes:",
  },
  {
    type: "ul",
    content: [
      "Being named, not just ranked: earning brand mentions in AI-written answers.",
      "Being cited: having your pages used as sources.",
      "Being described accurately: making sure AI tools say correct things about you.",
      "Presence beyond your own site: reviews, press, directories, and other third-party sources.",
      "Measuring visibility by sampling AI answers, since there's no stable ranking to track.",
    ],
  },
  {
    type: "p",
    content: "You'll also see the umbrella term AI search engine optimization, which covers both AEO and GEO and the work of improving visibility across AI-driven search. The labels vary by vendor. What matters is the work behind them.",
  },
  {
    type: "h2",
    content: "What Google Says: It's Still SEO",
  },
  {
    type: "p",
    content: "Google's position on its own products is unusually direct. Its [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), published in May 2026, says SEO best practices remain relevant because its generative AI features are rooted in its core ranking and quality systems. The guide also says that creating unique, compelling, useful content will likely influence your presence in these features more than any other suggestion it lists.",
  },
  {
    type: "p",
    content: "[Search Engine Journal's coverage of the guide](https://www.searchenginejournal.com/googles-new-ai-search-guide-calls-aeo-and-geo-still-seo/575026/) noted that the guide names AEO and GEO directly in its \"mythbusting\" section, framing them as still SEO. It also lists tactics site owners can ignore for Google Search, including llms.txt, content chunking, and seeking inauthentic mentions.",
  },
  {
    type: "p",
    content: "Two points of nuance matter here:",
  },
  {
    type: "ul",
    content: [
      "Google's guidance applies to Google. ChatGPT, Perplexity, Claude, and others have their own retrieval methods, and Google doesn't speak for them. A GEO mindset is useful precisely because AI visibility extends beyond Google.",
      "\"Still SEO\" doesn't mean \"nothing new.\" Measuring AI mentions, managing brand consistency across the web, and building third-party credibility are real work that many SEO programs have underweighted.",
    ],
  },
  {
    type: "p",
    content: "So we take Google at its word on its own features, and we also treat GEO as a useful lens for the wider AI landscape.",
  },
  {
    type: "h2",
    content: "SEO vs. GEO vs. AEO: Side by Side",
  },
  {
    type: "table",
    content: [
      ["", "SEO", "AEO", "GEO"],
      ["Main goal", "Rank and earn clicks in search results", "Be used as the direct answer", "Be mentioned, cited, and described accurately by generative AI"],
      ["Where visibility appears", "Blue links, maps, snippets", "Featured snippets, voice, AI answers", "AI-generated answers across ChatGPT, Gemini, Perplexity, AI Overviews"],
      ["Primary levers", "Technical health, content, links, local signals", "Content structure, clarity, direct answers", "Brand presence across sources, content quality, consistency, mentions"],
      ["Typical metrics", "Rankings, traffic, conversions", "Snippet and answer appearances, impressions", "Mention rate, citation rate, accuracy, share of voice (sampled)"],
      ["Measurement reliability", "High: mostly direct data", "Medium", "Lower: results vary run to run"],
      ["Biggest risk", "Neglecting content quality", "Writing for formats instead of readers", "Chasing unstable numbers and hacks"],
    ],
  },
  {
    type: "p",
    content: "The table shows the pattern: moving from left to right, the work becomes less about your own pages and more about your wider presence, and measurement becomes less precise.",
  },
  {
    type: "h2",
    content: "How They Overlap",
  },
  {
    type: "p",
    content: "Most of the work is shared, which is why we don't treat them as separate silos.",
  },
  {
    type: "ul",
    content: [
      "Crawl access. If a bot can't reach your page, no label saves you. Google says pages must be indexed and eligible to appear with a snippet to show up in its AI features.",
      "Original, useful content. Google's guide stresses it. So does every study we've reviewed.",
      "Clear structure. Descriptive headings and direct answers help readers, snippets, and AI retrieval alike.",
      "Consistent business information. It supports local SEO, answer accuracy, and AI descriptions.",
      "Reputation. Reviews and third-party coverage support rankings, trust, and AI mentions.",
    ],
  },
  {
    type: "p",
    content: "A practical example: a roofing company writes a page on storm damage inspections. SEO work makes the page crawlable and links it from the main service page. The AEO mindset ensures it answers \"what does an inspection cover?\" in plain language near the top. The GEO mindset prompts the company to check whether its reviews, directory listings, and local press describe the same services the page does. All three lead to the same underlying improvements.",
  },
  {
    type: "h2",
    content: "Where They Genuinely Differ",
  },
  {
    type: "p",
    content: "The overlap doesn't erase the differences. Three stand out.",
  },
  {
    type: "p",
    content: "1. Retrieval versus recommendation. Traditional SEO ranks pages. Generative tools often retrieve pages, then compose an answer that may name businesses or cite sources. AirOps found that [retrieval rank was the strongest predictor of ChatGPT citation](https://www.airops.com/research/the-fan-out-effect-what-happens-between-a-query-and-a-citation), which supports the idea that SEO feeds AI visibility. But being retrieved doesn't guarantee being named.",
  },
  {
    type: "p",
    content: "2. Links versus mentions. Ahrefs' [study of 75,000 brands](https://ahrefs.com/blog/ai-overview-brand-correlation/) found branded web mentions correlated with AI Overview visibility much more strongly than backlinks did (0.664 versus 0.218). Ahrefs notes correlation isn't causation, and the study covers Google's AI Overviews. But it suggests off-site brand presence deserves a bigger share of attention than it gets in many SEO plans. We cover this in our guide to AI citation and brand mentions optimization.",
  },
  {
    type: "p",
    content: "3. Stable rankings versus volatile answers. SEO has rank trackers. GEO doesn't. SparkToro's research with Gumshoe.ai found AI tools [returned the same brand list less than 1% of the time](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/) across repeated runs of a prompt. So GEO measurement relies on sampling frequencies, not tracking positions. Our guide to measuring AI chatbot visibility explains how.",
  },
  {
    type: "h2",
    content: "Where Should You Invest?",
  },
  {
    type: "p",
    content: "Here's the framework we'd use. The percentages below are our own starting-point recommendations, not industry statistics. Adjust them to your market, your sales cycle, and your data.",
  },
  {
    type: "h3",
    content: "Start with the question: what do your customers do before they buy?",
  },
  {
    type: "p",
    content: "If your customers mostly search Google and click through to compare options, traditional SEO still carries the most weight. If they're asking AI tools for recommendations, summaries, or comparisons, generative visibility matters more. Check your own data: Search Console, analytics, call tracking, and a \"how did you hear about us?\" question that includes AI assistants as an option. Pew Research Center's [study of 900 U.S. adults](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) found users clicked a traditional result in about 8% of visits that included an AI summary versus about 15% without one, so informational queries are the most exposed to this shift.",
  },
  {
    type: "h3",
    content: "A default allocation by business type",
  },
  {
    type: "table",
    content: [
      ["Business type", "SEO foundation", "AEO (content and structure)", "GEO (brand presence and monitoring)"],
      ["Local service business (plumber, roofer, dentist)", "About 60%", "About 20%", "About 20%"],
      ["Professional services or B2B", "About 50%", "About 25%", "About 25%"],
      ["E-commerce", "About 55%", "About 20%", "About 25%"],
      ["Software or publisher with informational traffic", "About 45%", "About 30%", "About 25%"],
    ],
  },
  {
    type: "p",
    content: "Treat these as starting ratios for budget and effort, and remember that much of the \"AEO\" and \"GEO\" work also improves SEO. For local businesses, the biggest gains usually come from the foundations: an accurate Google Business Profile, consistent listings, reviews, and clear service pages. We cover this in our guide to AI search presence optimization for local and service-area businesses.",
  },
  {
    type: "h3",
    content: "The order we'd work in",
  },
  {
    type: "ul",
    content: [
      "Fix the SEO foundation. Crawl access, indexability, site structure, page experience, and local profile accuracy. This is the base for everything else. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) reviews start here.",
      "Upgrade your highest-value pages with AEO principles. Rewrite key service and informational pages to lead with direct answers, use descriptive headings, and include original information. Start with the pages closest to revenue.",
      "Align your off-site footprint. Make business information consistent everywhere, build reviews, and pursue earned press and credible mentions. This is where GEO work begins to pay off.",
      "Start measuring AI visibility. Run a repeatable prompt set monthly, track mention and citation rates, and add an AI-assistant option to your intake question.",
      "Expand into content that earns mentions. Original research, expert commentary, and genuinely useful resources give others a reason to reference you.",
      "Review and refine quarterly. Platforms change often. Adjust based on what you measure.",
    ],
  },
  {
    type: "h3",
    content: "What to skip",
  },
  {
    type: "ul",
    content: [
      "Standalone \"GEO packages\" that promise citations. No one can guarantee them.",
      "llms.txt as a strategy. Google says it doesn't use such files for Search, and the large studies we've reviewed don't show a meaningful effect on citations. We explain this in our guide on what llms.txt is.",
      "Scaled, near-duplicate pages. Mass-produced content aimed at query variations is the pattern Google's spam policies warn about.",
      "Abandoning SEO. Cutting traditional SEO to fund GEO would weaken the base that AI visibility rests on.",
    ],
  },
  {
    type: "h2",
    content: "How to Tell Whether Someone's Selling You Something Useful",
  },
  {
    type: "p",
    content: "When an agency pitches GEO or AEO, ask:",
  },
  {
    type: "ul",
    content: [
      "What specifically will you do? Vague answers like \"optimize for AI\" are a warning sign.",
      "How do you measure it? Look for sampling across repeated runs, not rank positions in AI answers.",
      "How does it connect to my SEO? A good plan integrates the two.",
      "What do you not promise? Anyone guaranteeing citations isn't being honest.",
      "Can you show the methodology? Reputable providers can explain how they test and report.",
    ],
  },
  {
    type: "p",
    content: "Google itself tells site owners to evaluate third-party AEO and GEO advice carefully against its guidance, and we'd add that the same skepticism should apply to us.",
  },
  {
    type: "h2",
    content: "Common Mistakes When Choosing Between SEO, GEO, and AEO",
  },
  {
    type: "ul",
    content: [
      "Treating them as mutually exclusive. They share most of their work.",
      "Abandoning SEO for the new label. SEO feeds retrieval, and retrieval feeds AI answers.",
      "Over-formatting for machines. Google says you don't need to write in a special way for AI systems.",
      "Chasing rank positions in AI answers. The research says they're mostly noise.",
      "Ignoring accuracy. Being mentioned with wrong details can hurt.",
      "Neglecting measurement. Without sampling and customer-reported attribution, you can't tell what's working.",
      "Expecting quick wins. Mentions, reviews, and authority build over months.",
    ],
  },
  {
    type: "h2",
    content: "What We Expect for 2027",
  },
  {
    type: "p",
    content: "This is our own outlook, not a statistic. We expect the labels to keep shifting. Some agencies will fold GEO and AEO back into \"SEO,\" while others will keep them separate for positioning. What we expect to last is the work: structured, original content on a sound site, supported by a consistent and credible presence across the web, and measured honestly. Businesses that treat these as one connected program, instead of three disconnected line items, should be better placed.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Approaches SEO, GEO, and AEO",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe SEO, AEO, and GEO are best treated as one strategy with different emphases. Our approach focuses on strengthening your foundation first, then building the content and reputation that help both search engines and AI tools understand and trust your business.",
  },
  {
    type: "p",
    content: "Depending on your needs, we can help with:",
  },
  {
    type: "ul",
    content: [
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) to find crawl, content, and consistency problems.",
      "[Organic SEO services](https://www.rizingmetrics.com/services/organic-seo-services) and [technical SEO](https://www.rizingmetrics.com/services/technical-seo) to build the base.",
      "[Answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) and [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) for pages that answer real customer questions clearly.",
      "[AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) to improve how AI tools mention and describe your brand.",
      "[Local SEO](https://www.rizingmetrics.com/services/local-seo) and [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) for the profiles, reviews, and earned mentions that support all three.",
    ],
  },
  {
    type: "p",
    content: "For related reading, see our guide to Google AI Overviews optimization.",
  },
  {
    type: "p",
    content: "Not sure where your budget should go? Try our free AI audit, or contact us to talk through your situation. We'll tell you plainly what to prioritize.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is the difference between SEO, GEO, and AEO?",
    a: "SEO improves visibility in search results. AEO structures content so answer-driven systems can use it as a direct answer. GEO improves how often and accurately generative AI tools mention, cite, and describe your brand. They share most of their foundation.",
  },
  {
    q: "What is generative engine optimization?",
    a: "Generative engine optimization (GEO) is the practice of improving your visibility in AI-generated answers from tools such as ChatGPT, Gemini, Perplexity, and Google's AI features. It focuses on mentions, citations, accurate descriptions, and your presence across the sources AI tools draw on.",
  },
  {
    q: "What is answer engine optimization?",
    a: "Answer engine optimization (AEO) is the practice of organizing content, with clear headings, direct answers, and self-contained passages, so that snippets, voice assistants, and AI systems can understand it and use it to answer questions.",
  },
  {
    q: "What is AI search engine optimization?",
    a: "It's a broad term for improving visibility across AI-driven search experiences. It covers both AEO and GEO, along with the SEO foundations beneath them.",
  },
  {
    q: "Is GEO just SEO with a new name?",
    a: "Partly. Google says optimizing for its generative AI features is still SEO. But GEO also covers other AI tools and emphasizes brand mentions, third-party presence, and sampled measurement, which many SEO programs have underweighted.",
  },
  {
    q: "Do I need separate budgets for SEO, GEO, and AEO?",
    a: "Usually not. Most of the work overlaps. Start with a strong SEO foundation, then allocate a share of effort to answer-focused content and off-site brand presence, based on how your customers search.",
  },
  {
    q: "Should I stop doing SEO and focus on GEO?",
    a: "No. Retrieval and ranking still feed AI answers, and traditional search still drives most measurable traffic for most businesses. Cutting SEO would weaken the foundation that AI visibility depends on.",
  },
  {
    q: "Does GEO work for local businesses?",
    a: "Yes, in the sense of improving how accurately and often AI tools describe and recommend you. For local businesses, the biggest levers are an accurate Google Business Profile, consistent listings, detailed reviews, and clear service pages. No tactic guarantees a recommendation.",
  },
  {
    q: "Which matters more: backlinks or brand mentions?",
    a: "Both matter. Ahrefs' study of 75,000 brands found branded web mentions correlated more strongly with AI Overview visibility than backlinks, though correlation isn't causation. The best off-page work earns both.",
  },
  {
    q: "How do I measure GEO and AEO results?",
    a: "Use direct data such as Search Console, AI referral traffic, and conversions, plus sampled prompt testing across several AI tools to calculate mention and citation rates. Because AI answers vary run to run, track frequencies over time, not single results.",
  },
  {
    q: "How long does it take to see results?",
    a: "There's no reliable timeline. Technical and consistency fixes can show effects in weeks, while content, reviews, and earned mentions typically take months. Plan for gradual progress.",
  },
  {
    q: "Can an SEO agency help with GEO and AEO?",
    a: "A good agency can strengthen the foundation, structure your content, build your third-party presence, and set up honest measurement. It can't guarantee citations or mentions, and you should be cautious of anyone who promises them.",
  },
];
