import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Gemini is different from the other AI assistants businesses worry about, for one reason: Google built it, and Google owns the largest index of the web, the most widely used business profiles, and the search systems that decide what's trustworthy. Whatever Gemini does, it does with that foundation underneath.",
  },
  {
    type: "p",
    content: "That makes Gemini search optimization both easier and harder to reason about than optimizing for other tools. Easier, because Google has published more guidance than any other AI platform. Harder, because Google has not published exactly how the Gemini app chooses which brands to name, and several different Google products carry the \"Gemini\" name.",
  },
  {
    type: "p",
    content: "This guide explains how we approach Gemini search optimization at Rizing Metrics. We cover what Gemini is across Google's products, what Google has said about how its AI features work, what the research suggests about how Gemini finds and recommends brands, and the steps that improve your odds. We can't promise any brand will be named, and where the evidence is thin, we'll say so.",
  },
  {
    type: "image",
    content: [
      "/images/gemini-search-optimization.png",
      "A woman in glasses searching on her smartphone at a desk in a brick-walled office",
      "Gemini draws on Google's search index and business data, so a clear profile and indexed site are the starting point.",
    ],
  },
  {
    type: "h2",
    content: "What \"Gemini\" Means for Your Visibility",
  },
  {
    type: "p",
    content: "People use \"Gemini\" for several things, and the distinction matters for optimization.",
  },
  {
    type: "ul",
    content: [
      "The Gemini app. A standalone assistant where users ask questions directly.",
      "AI Overviews. AI-generated summaries that appear above or alongside Google Search results.",
      "AI Mode. A conversational search experience for follow-up questions and complex research. Google said at its I/O 2026 event that AI Mode had passed one billion monthly users.",
      "Gemini in other Google products. For example, Ask Maps, a Gemini-powered conversational feature in Google Maps that Google launched in March 2026 in the US and India.",
    ],
  },
  {
    type: "p",
    content: "Each surface works a little differently, and Google documents some better than others. We therefore treat AI search visibility on Google as a set of connected surfaces that share foundations, not as one thing. Our guide to Google AI Overviews optimization covers the Search side in depth, and this article focuses on how Gemini evaluates and recommends brands more broadly.",
  },
  {
    type: "h2",
    content: "How Gemini Finds Information",
  },
  {
    type: "p",
    content: "Google's developer documentation describes a process called [grounding with Google Search](https://firebase.google.com/docs/ai-logic/grounding-google-search). In plain terms, it connects a Gemini model to real-time, publicly available web content so it can give more current answers and cite verifiable sources beyond what it learned in training. The model analyzes the question, decides whether a Google Search would improve the answer, runs searches if so, and uses the results to compose its response.",
  },
  {
    type: "p",
    content: "Two practical points follow from that documentation:",
  },
  {
    type: "ul",
    content: [
      "Gemini's web answers lean on Google's search results. That's why pages that are indexed and well-ranked in Google are better positioned than pages that aren't.",
      "Publisher controls exist. The documentation notes that grounding with Google Search does not use pages that disallow Google-Extended. Google-Extended is a robots.txt token publishers can use to control whether their content is used for Gemini. If you've blocked it, check what you intended, because it can limit how your pages are used in grounded Gemini responses.",
    ],
  },
  {
    type: "p",
    content: "For Google's AI features in Search specifically, Google's [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), published in May 2026, says SEO best practices remain relevant because these features are rooted in Google's core ranking and quality systems. It adds that unique, non-commodity content will likely influence your presence in generative AI search more than any other suggestion in the guide. Google says you don't need special markup, AI-specific files, or content chunked for machines. The guide covers AI Overviews and AI Mode, not the Gemini app, so we apply it to Gemini as a sensible baseline, not as a description of Gemini's internals.",
  },
  {
    type: "h2",
    content: "How Gemini May Evaluate Brands: What We Know and Don't",
  },
  {
    type: "p",
    content: "Google hasn't published how the Gemini app decides which brands to recommend. What follows is what's documented, what researchers have observed, and where we're reasoning from the evidence.",
  },
  {
    type: "p",
    content: "Documented:",
  },
  {
    type: "ul",
    content: [
      "Grounded responses draw on Google Search results.",
      "Google's AI features in Search depend on core ranking systems and on spam-fighting systems. Its guide says the generative AI features depend on both.",
      "Eligibility basics apply. A page must be indexed and eligible to appear in Google Search with a snippet, and a site must be included in Search generative AI features in Search Console, to be eligible for display in those features.",
    ],
  },
  {
    type: "p",
    content: "Observed by researchers:",
  },
  {
    type: "ul",
    content: [
      "Business websites matter for local queries. Search Engine Land reported on a [study finding business websites accounted for nearly 60% of Gemini's citations in local AI search](https://searchengineland.com/business-websites-gemini-citations-local-ai-search-study-485506).",
      "Freshness leans in your favor. Ahrefs' [analysis of 17 million citations](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) found Gemini cited content about 298 days newer, by publication date, than the organic search baseline. Ahrefs also stresses that freshness is one factor among many, and that low-quality content updated constantly won't gain an advantage.",
      "Sources vary, but recommended brands overlap. BrightEdge's research on [why AI engines cite different sources but recommend the same brands](https://www.brightedge.com/resources/weekly-ai-search-insights/ai-search-same-brands-different-sources) found pairwise overlap in cited sources across engines ranged from 16% to 59%, while the brands recommended converged. That suggests brand-level strength, not any single page, carries across tools.",
      "Shopping answers draw on retailers and earned media. An analysis by Azoma, a vendor, of Gemini shopping citations in Q2 2026, [described in a press release](https://technologymagazine.com/globenewswire/3354484), reported a source mix of 41% retailer, 37% earned media, 15% brand sites, and 7% user-generated content. Treat that as one data point about one category.",
    ],
  },
  {
    type: "p",
    content: "Our reasoning from the evidence. Taken together, these point to three things Gemini appears to reward: pages Google already indexes and trusts, current and accurate information, and a brand that's consistently described across many credible sources. That's a hypothesis built from research, not a published formula, and we hold it loosely.",
  },
  {
    type: "h2",
    content: "Gemini Search Optimization: A Practical Checklist",
  },
  {
    type: "h3",
    content: "1. Make sure Google can crawl, index, and use your content",
  },
  {
    type: "p",
    content: "Gemini's grounded answers start with Google Search, so the basics come first. Check for accidental noindex tags, blocked resources, and robots.txt, CDN, or firewall rules that block Googlebot. Confirm your important pages are indexed in Search Console. Review whether you intentionally disallowed Google-Extended. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) reviews cover all of this.",
  },
  {
    type: "h3",
    content: "2. Confirm your site is included in Search generative AI features",
  },
  {
    type: "p",
    content: "Google's guide says a site must be included in Search generative AI features in Search Console to be eligible for display in those features. Check your account settings. Sites that opt out won't receive traffic or impressions from those features.",
  },
  {
    type: "h3",
    content: "3. Publish original, useful content",
  },
  {
    type: "p",
    content: "This is the most consistent message across Google's guidance and the research. Content that reflects real experience, original data, and specific examples gives a system a reason to choose it over the next result. Lead sections with direct answers, use descriptive headings, and keep pages focused. Our AI content optimization checklist covers page-level structure.",
  },
  {
    type: "h3",
    content: "4. Strengthen experience and trust signals",
  },
  {
    type: "p",
    content: "Show who wrote the content and why they're qualified. Add real bylines, bios, credentials, and contact details, and cite your sources. Google's guidance on [helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) is the best checklist we know of.",
  },
  {
    type: "h3",
    content: "5. Own your Google Business Profile",
  },
  {
    type: "p",
    content: "For local and service businesses, your profile is foundational. Google's guide says tools like Business Profiles can help businesses be visible in AI responses. Fill in your categories, services, service areas, hours, description, and photos accurately, respond to reviews, and keep it current. Google added a Business Profile integration to the Gemini app in June 2026 that lets owners work with their profile data. That's a management tool for owners, not evidence that it changes how you're recommended. Our [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) work starts here.",
  },
  {
    type: "h3",
    content: "6. Keep business information consistent everywhere",
  },
  {
    type: "p",
    content: "Name, address, phone, services, and hours should match across your website, Google profile, directories, and review platforms. Conflicting details make it harder for any system to describe you accurately.",
  },
  {
    type: "h3",
    content: "7. Keep important pages current, honestly",
  },
  {
    type: "p",
    content: "Because freshness appears to matter more for Gemini than for traditional organic results, review pages covering fast-changing topics on a schedule: pricing, regulations, product details, and statistics. Update the substance, not just the date. Google's John Mueller has warned against changing dates without changing content.",
  },
  {
    type: "h3",
    content: "8. Build your brand presence beyond your site",
  },
  {
    type: "p",
    content: "BrightEdge's finding that engines converge on the same brands suggests overall brand strength matters. Earn press coverage, reviews, directory listings, and mentions on credible third-party sites, and create helpful video and community content where your audience spends time. Ahrefs' [study of 75,000 brands](https://ahrefs.com/blog/ai-overview-brand-correlation/) found branded web mentions correlated far more strongly with AI Overview visibility than backlinks (0.664 versus 0.218), though that's a correlation specific to AI Overviews. Our guide to AI citation and brand mentions optimization explains how to build this honestly.",
  },
  {
    type: "h3",
    content: "9. Cover the follow-up questions",
  },
  {
    type: "p",
    content: "Google says its AI features can use query fan-out, running several related searches to build one answer. Cover the natural follow-up questions around your topic, with clear internal links, so more of your pages are relevant to the sub-questions behind an answer. Publish new pages only when they serve a distinct need, since mass-produced near-duplicates can violate Google's spam policies.",
  },
  {
    type: "h3",
    content: "10. Use images, video, and structured data sensibly",
  },
  {
    type: "p",
    content: "Google says its AI features can bring in images and video, and that following its image and video SEO guidance counts as optimizing for them. Structured data should match visible content and serve a purpose, but Google says no special markup is required for its generative AI features. Treat it as a way to state facts clearly, not as a shortcut.",
  },
  {
    type: "h2",
    content: "Gemini Search Optimization for Local and Product Businesses",
  },
  {
    type: "p",
    content: "Local and service businesses. The evidence points to your Google Business Profile and your own website working together. Business websites made up nearly 60% of Gemini's local citations in the study above, so a clear site with service pages, areas served, and real local detail matters. Detailed reviews, consistent listings, and local mentions support both. We cover this in more depth in our guide to how to rank in Perplexity and Gemini and in AI search presence optimization for local and service-area businesses.",
  },
  {
    type: "p",
    content: "Product and e-commerce businesses. Gemini shopping answers appear to draw on retailer pages, earned media, and brand sites. Clean, readable product data, accurate feeds through Google Merchant Center, honest reviews, and third-party coverage give those systems more to work with. Google's guide notes that Merchant Center can help products be visible in AI responses.",
  },
  {
    type: "h2",
    content: "What Doesn't Work",
  },
  {
    type: "ul",
    content: [
      "Chasing hacks. Google says Search ignores llms.txt and similar AI-specific files and that special markup isn't needed. Put the effort into fundamentals. See our guide on what llms.txt is.",
      "Blocking Google systems accidentally. Check robots.txt and firewall rules, and review Google-Extended on purpose.",
      "Faking freshness or mentions. Google cautions that seeking inauthentic mentions isn't helpful, and changing dates without changing content misleads readers.",
      "Mass-produced pages. Thin, near-duplicate content adds nothing and carries risk.",
      "Treating Gemini as the only tool. Each AI platform retrieves differently, so track them separately.",
      "Expecting guarantees. Nobody controls what Gemini recommends.",
    ],
  },
  {
    type: "h2",
    content: "How to Measure Gemini and Google AI Visibility",
  },
  {
    type: "p",
    content: "Directly measurable:",
  },
  {
    type: "ul",
    content: [
      "Search Console. Google has been rolling out a generative AI performance report, and standard impressions, clicks, and branded query data still apply. Check what your own account shows.",
      "Referral traffic. Look for visits from gemini.google.com in analytics. Many AI-influenced visits arrive through other channels, so don't treat this as the whole picture.",
      "Google Business Profile actions. Calls, directions, and website clicks.",
      "Conversions. Calls, forms, and bookings, with an intake question that includes AI assistants as an option.",
    ],
  },
  {
    type: "p",
    content: "Estimated or sampled:",
  },
  {
    type: "ul",
    content: [
      "Manual prompt testing. Ask the Gemini app, AI Mode, and AI Overviews the questions your customers ask, several times, on different days. Record whether you're named or cited, how you're described, and which competitors and sources appear.",
      "Tracking tools. Useful for direction, but their numbers are estimates.",
    ],
  },
  {
    type: "p",
    content: "Results vary from run to run. SparkToro's research with Gumshoe.ai found AI tools [rarely returned the same brand list twice](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/), so measure how often you appear across many runs, not a single result. Our guide to measuring AI chatbot visibility walks through the process.",
  },
  {
    type: "h2",
    content: "What We Expect for 2027",
  },
  {
    type: "p",
    content: "This is our own outlook, not a statistic. We expect Google to keep folding Gemini into more of its products, which means the line between \"Gemini optimization\" and \"Google optimization\" will keep blurring. We expect Google to keep publishing guidance, and we'd re-read it regularly, because wording changes. And we expect the durable advantages to stay the same: a site Google can crawl and trust, original content, an accurate business profile, and a brand that's consistently described across credible sources.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe Gemini search optimization is, at its core, Google SEO done with extra attention to how your brand is described. Our approach focuses on making sure Google can access and understand your site, building content that shows real expertise, and strengthening the profiles and third-party signals that confirm who you are.",
  },
  {
    type: "p",
    content: "Depending on your needs, we can help with:",
  },
  {
    type: "ul",
    content: [
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) and [technical SEO](https://www.rizingmetrics.com/services/technical-seo) review to check crawl access, indexing, and Search Console settings.",
      "[Organic SEO services](https://www.rizingmetrics.com/services/organic-seo-services) and [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) for original, answer-first pages.",
      "[AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) to improve how Google's AI describes your brand.",
      "[Local SEO](https://www.rizingmetrics.com/services/local-seo) and [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) for accurate profiles, reviews, and earned mentions.",
    ],
  },
  {
    type: "p",
    content: "For a broader view of how the pieces fit, see our guide to SEO vs. GEO vs. AEO.",
  },
  {
    type: "p",
    content: "Curious how Gemini describes your business today? Try our free AI audit, or contact us to talk through a plan. We'll give you a straight answer about what to fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is Gemini search optimization?",
    a: "Gemini search optimization is the work of making your site and brand easy for Google's AI to find, understand, and trust, so it can accurately mention or cite you. Because Gemini draws on Google Search, it overlaps heavily with traditional SEO. No tactic guarantees a recommendation.",
  },
  {
    q: "How does Gemini decide which brands to recommend?",
    a: "Google hasn't published how the Gemini app chooses brands. Google's documentation says Gemini can ground answers in Google Search results, and research suggests indexed, current, well-sourced pages and consistent brand presence across the web matter. Treat research findings as directional.",
  },
  {
    q: "Is optimizing for Gemini different from regular SEO?",
    a: "Mostly no. Google says SEO best practices remain relevant to its generative AI features. The additions are checking how Gemini describes you, keeping information consistent across sources, and building third-party presence.",
  },
  {
    q: "Do I need to allow Google-Extended?",
    a: "Google's grounding documentation says pages that disallow Google-Extended aren't used for grounding with Google Search. If you want your content eligible for grounded Gemini responses, review whether you've blocked it, and decide deliberately.",
  },
  {
    q: "What is the difference between Gemini, AI Overviews, and AI Mode?",
    a: "Gemini is Google's AI model family and the name of its standalone assistant app. AI Overviews are AI-generated summaries in Search results, and AI Mode is a conversational search experience. They share foundations but are separate surfaces you should test individually.",
  },
  {
    q: "Does my Google Business Profile affect Gemini recommendations?",
    a: "Google says Business Profiles can help businesses be visible in AI responses. How much influence it has on the Gemini app isn't published, but an accurate, complete profile is a sound foundation for local visibility generally.",
  },
  {
    q: "Does content freshness matter for Gemini?",
    a: "Research suggests it does. Ahrefs found Gemini cited content roughly 298 days newer, by publication date, than the organic baseline. Update pages when the substance changes, and avoid changing dates without changing content.",
  },
  {
    q: "Does schema markup help me get recommended by Gemini?",
    a: "Google says no special schema is needed for its generative AI features. Structured data is useful when it accurately matches visible content, but don't expect it to earn recommendations on its own.",
  },
  {
    q: "How can I track whether Gemini mentions my brand?",
    a: "Run a repeatable prompt set across the Gemini app, AI Mode, and AI Overviews, and record how often you're named or cited. Combine that with Search Console, referral traffic, Business Profile data, and customer-reported attribution. Track frequency over time.",
  },
  {
    q: "How long does it take to improve Gemini visibility?",
    a: "There's no reliable timeline. Fixing crawl and consistency issues can show effects in weeks, while content depth, reviews, and third-party presence take months. Measure monthly and look for trends.",
  },
  {
    q: "Can an SEO agency help with Gemini search optimization?",
    a: "An agency can strengthen your technical foundation, content, local signals, and earned mentions, and set up honest measurement. It can't guarantee Gemini will mention you, and you should be cautious of anyone who promises it.",
  },
];
