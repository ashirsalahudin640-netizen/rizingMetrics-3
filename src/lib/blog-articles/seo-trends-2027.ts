import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Most trend posts recycle the same predictions every year. We wanted this one to be different, so we started with what has actually been measured in 2026, separated what Google has confirmed from what the industry has observed, and only then added our own read on where 2027 is heading.",
  },
  {
    type: "p",
    content: "The short version of the SEO trends for 2027: rankings still matter, but they’re no longer the whole scoreboard. Google’s AI Overviews and AI Mode now choose sources in ways that don’t always follow the blue-link order. Brand presence beyond your own website shapes how you’re described. Search is turning conversational and, increasingly, transactional. And measuring all of it takes more than a rank tracker.",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we work in both traditional SEO and AI visibility, so we’ve seen where the two overlap and where they don’t. Here’s how we see the next era of rankings, and what we’d do about it.",
  },
  {
    type: "image",
    content: [
      "/images/seo-trends-2027-2.jpg",
      "A dark AI chat interface on a screen with a prompt box and search options, the kind of tool now answering questions that once went to a list of links",
      "AI assistants are now part of how people find answers, and that changes where visibility comes from.",
    ],
  },
  {
    type: "h2",
    content: "SEO Trends 2027 at a Glance",
  },
  {
    type: "table",
    content: [
      ["Trend", "What it means for you", "Basis"],
      ["Rankings are no longer the whole scoreboard", "Being selected as a source matters alongside position", "Industry research"],
      ["Query fan-out rewards topical depth", "Cover the questions around the question", "Google-confirmed mechanism, industry analysis"],
      ["Original expertise wins, commodity content gets absorbed", "Publish what only you can say", "Google guidance, core update data"],
      ["Brand presence beyond your site shapes AI visibility", "Earn real mentions, including video", "Industry correlation study"],
      ["Search gets longer and more multimodal", "Write for situations, not just keywords", "Google-reported"],
      ["Agentic search and commerce arrive", "Keep business data accurate and actionable", "Google announcements"],
      ["Measurement grows up", "Report on visibility and conversions", "Google tools, our judgment"],
      ["Local becomes more defensible", "Profiles, reviews, and local pages carry weight", "Google guidance, our judgment"],
    ],
  },
  {
    type: "h2",
    content: "Trend 1: Rankings Are No Longer the Whole Scoreboard",
  },
  {
    type: "p",
    content: "For years, the working assumption was simple: rank in the top ten and you’re eligible for everything Google shows. That assumption is weakening.",
  },
  {
    type: "p",
    content: "Ahrefs published two studies on this. In mid-2025, it found that roughly 76% of the pages cited in AI Overviews also ranked in the top ten for the same query. In its [March 2026 update](https://ahrefs.com/blog/ai-overview-citations-top-10/), covering 863,000 keyword results and about 4 million cited URLs, only 37.9% of cited URLs appeared within the first ten blocks of the results page. Another 31.2% sat between positions 11 and 100, and 31.0% didn’t appear in the top 100 at all. Ahrefs notes it improved its parsing between the two studies, so the numbers aren’t a perfect like-for-like comparison, but the direction is clear.",
  },
  {
    type: "p",
    content: "Our read: ranking well still helps you get found and cited, but it no longer works as a gate. Pages can be selected for an AI answer without leading the results for the exact query, and ranking first doesn’t guarantee a citation. The next era of rankings is better described as visibility: whether you appear, whether you’re cited, and whether you’re described accurately.",
  },
  {
    type: "h2",
    content: "Trend 2: Query Fan-Out Rewards Topical Depth",
  },
  {
    type: "p",
    content: "Google has confirmed how part of this works. Its [guide to generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) explains that AI Overviews and AI Mode can run several related searches behind the scenes, a technique it calls query fan-out, and then build a response from the pages it retrieves. Ahrefs’ analysis connects this to the citation shift above: pages cited outside the top ten may be appearing for the related sub-questions, not the original query.",
  },
  {
    type: "p",
    content: "The practical lesson isn’t to create a separate page for every possible variation. Google’s same guide warns that doing so mainly to manipulate results can violate its [scaled content abuse policy](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content), and that more pages don’t make a site better. Instead, we’d build fewer, deeper pages that anticipate the follow-up questions a real customer would ask: cost, timing, risks, alternatives, what happens next. A page that answers the surrounding questions well is more useful to people and gives AI systems more to work with.",
  },
  {
    type: "h2",
    content: "Trend 3: Original Expertise Wins, and Commodity Content Gets Absorbed",
  },
  {
    type: "p",
    content: "Google’s guide draws a sharp line between commodity content (common knowledge anyone could write) and non-commodity content (first-hand experience, a unique viewpoint, real expertise). It says the second kind is likely to influence your presence in generative AI search more than any other suggestion in the guide.",
  },
  {
    type: "p",
    content: "The ranking data points the same way. After Google’s March 27 to April 8, 2026 core update, SE Ranking found that [79.5% of top-three URLs changed positions](https://searchengineland.com/march-2026-google-core-update-what-changed-474397), compared with 66.8% after the December 2025 update, and about 24% of pages that had been in the top ten dropped out of the top 100. That update overlapped with a spam update, which muddies attribution, and Google published no new guidance for it. Still, it fits a pattern: volatility is rising and generic pages are the most exposed.",
  },
  {
    type: "p",
    content: "For 2027, that means investing in content with a reason to exist: project examples, pricing explanations, original data, expert commentary, and honest comparisons. It’s the thinking behind our [SEO content services](https://www.rizingmetrics.com/services/seo-content-services).",
  },
  {
    type: "h2",
    content: "Trend 4: Brand Presence Beyond Your Website Shapes AI Visibility",
  },
  {
    type: "p",
    content: "Ahrefs’ [study of 75,000 brands](https://ahrefs.com/blog/ai-brand-visibility-correlations/) found that mentions on YouTube had the strongest correlation with visibility across ChatGPT, Google AI Mode, and AI Overviews (about 0.74), ahead of branded web mentions (roughly 0.66 to 0.71). In the March 2026 citation study, YouTube accounted for 5.6% of all cited AI Overview URLs and made up 18.2% of the cited pages that didn’t rank in the top 100.",
  },
  {
    type: "p",
    content: "Two cautions apply. First, these are correlations: Ahrefs itself says that improving a metric doesn’t automatically boost AI visibility, and well-known brands may simply get mentioned more everywhere. Second, Google tells site owners that [chasing inauthentic mentions](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) isn’t as useful as it seems.",
  },
  {
    type: "p",
    content: "The way we reconcile the two is straightforward: don’t manufacture mentions, earn them. That means being useful in places your customers already look: a clear video that answers a common question, a quote in local press, a partner’s resource page, a professional association listing. This is the logic behind our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) work, which favors credible editorial placements over volume.",
  },
  {
    type: "h2",
    content: "Trend 5: Search Gets Longer, More Conversational, and More Multimodal",
  },
  {
    type: "p",
    content: "On Alphabet’s [Q3 2026 earnings call](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/), Google said AI Mode queries average about three times the length of traditional searches, and that one in five AI Mode searches globally use voice, images, or documents. It also reported its fastest year-over-year query growth in five years.",
  },
  {
    type: "p",
    content: "A longer query often describes a situation: “we’re a 12-person office in Baltimore and our Wi-Fi drops in the afternoon.” Pages written only around short keywords struggle to match that. In our experience, the pages that adapt best describe who a service is for, what problems it solves, and how a customer decides. Adding useful images and video helps too. Google’s guide notes that generative AI features can bring in relevant images and video, giving your site more ways to appear.",
  },
  {
    type: "h2",
    content: "Trend 6: Agentic Search and Commerce Move From Demo to Infrastructure",
  },
  {
    type: "p",
    content: "This is the trend we’d watch most closely in 2027. In January 2026, Google introduced its [Universal Commerce Protocol](https://blog.google/company-news/inside-google/message-ceo/nrf-2026-remarks), an open standard meant to let AI agents handle product discovery, checkout, and post-purchase support, starting with a buy button in AI Mode and the Gemini app. The retailer remains the merchant of record. In May, Google [expanded the effort](https://blog.google/products-and-platforms/products/shopping/shopping-updates-google-marketing-live/) with a Universal Cart and said people would soon be able to book hotels from AI Mode and order food delivery from a conversation in Google Maps.",
  },
  {
    type: "p",
    content: "Not every business will sell through an agent in 2027. But the direction matters: the AI system will increasingly act on information about your business, not just summarize it. Google’s guide points interested site owners to [agent-friendly site design](https://web.dev/articles/ai-agent-site-ux) and recommends Merchant Center and Google Business Profile for product and local details. Our view is that accurate, consistent, machine-readable business information is the cheap, safe preparation for whatever comes next.",
  },
  {
    type: "h2",
    content: "Trend 7: Measurement Grows Up",
  },
  {
    type: "p",
    content: "Two years ago, there was almost no first-party data on AI search. Now Google offers a [generative AI performance report in Search Console](https://support.google.com/webmasters/answer/16984139). In June 2026, Google also said it was beginning to test a control that lets site owners opt out of generative AI features (sites that opt out won’t get traffic or impressions from them), and it introduced Preferred Sources into AI Overviews and AI Mode. Some of these tools began rolling out to a limited set of site owners, so availability varies and is worth checking in your own account.",
  },
  {
    type: "p",
    content: "Third-party AI citation trackers add useful context, but they sample and estimate. Google cautions that no outside tool has access to its internal ranking or AI systems. We use them for pattern-spotting and rely on Search Console and your own conversion data for anything we’d report as fact. For 2027, we’d shift reporting toward four questions: Are you visible? Are you described accurately? Are you getting qualified inquiries? Are you protecting the pages that convert?",
  },
  {
    type: "h2",
    content: "Trend 8: Local Search Becomes the Most Defensible Territory",
  },
  {
    type: "p",
    content: "This one leans on our judgment. When a search is about choosing a provider, it tends to end in a call, a visit, or a booking, which an AI summary can’t complete for the customer. Google says its generative AI responses can include local business information and that tools like Google Business Profile help your business appear in both AI responses and other results. Its documentation on [business details](https://developers.google.com/search/docs/appearance/establish-business-details) shows what to keep accurate.",
  },
  {
    type: "p",
    content: "We’d treat your profile, reviews, location pages, and name-address-phone consistency as core infrastructure, not an afterthought. See our [local SEO](https://www.rizingmetrics.com/services/local-seo) and [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) services for how we approach it.",
  },
  {
    type: "h2",
    content: "GEO and AEO in 2027: What the Labels Mean Now",
  },
  {
    type: "p",
    content: "Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) are the names the industry uses for work aimed at AI-generated answers. Google’s position is that, for Google Search, optimizing for generative AI is optimizing for the search experience, so it’s still SEO, and it tells site owners to weigh third-party GEO and AEO advice against its own guidance on [evaluating SEO advice](https://developers.google.com/search/docs/fundamentals/third-party-seo).",
  },
  {
    type: "p",
    content: "We agree with the substance and still use the labels, for two reasons. Customers search for them, and ChatGPT, Gemini, and Perplexity don’t behave identically to Google. Where we land: AEO is the discipline of structuring content around real questions and clear answers, GEO is the discipline of being accurately understood and cited across AI systems, and both sit on top of ordinary SEO. Our [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) and [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) services are built on that stack, not instead of it.",
  },
  {
    type: "h2",
    content: "What to Ignore in 2027",
  },
  {
    type: "p",
    content: "Google has listed several popular tactics it says you don’t need for Search: llms.txt files and other special markup, splitting content into tiny “chunks,” rewriting pages just for AI, chasing inauthentic mentions, and over-focusing on structured data. Google adds that llms.txt files won’t help or hurt your Google visibility, so creating one for other systems is your call. Structured data is still worth using for rich result eligibility, as long as it matches visible content. No schema type is a shortcut into AI Overviews.",
  },
  {
    type: "h2",
    content: "A Practical 2027 SEO Plan",
  },
  {
    type: "ul",
    content: [
      "Audit the foundation first. Confirm your important pages are indexed, snippet-eligible, and not blocked by robots.txt or your CDN. A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) and [technical SEO](https://www.rizingmetrics.com/services/technical-seo) review catch most of the quick wins.",
      "Segment your traffic by page type. Informational pages and conversion pages behave differently in AI search. Know which is which before you react to any drop.",
      "Consolidate and deepen content. Merge thin, overlapping pages and strengthen the ones that answer a topic fully, with real expertise, examples, and updated details.",
      "Protect your conversion pages. Service, pricing, location, and booking pages are the hardest for an AI summary to replace. Keep them specific and current. This is core [organic SEO](https://www.rizingmetrics.com/services/organic-seo-services) work.",
      "Fix your business data everywhere. Names, services, hours, and locations should match across your site, profiles, and directories.",
      "Build real off-site presence. Earn mentions, reviews, and, where it fits, video that customers will genuinely find useful.",
      "Report on outcomes. Pair Search Console’s generative AI data with calls, forms, and bookings.",
    ],
  },
  {
    type: "p",
    content: "We can’t promise any single step will earn a ranking or a citation, and neither can anyone else. What we can say is that each step makes your business easier for customers and search systems to understand.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps Businesses Prepare for 2027",
  },
  {
    type: "p",
    content: "We’re a Maryland-based SEO and AI visibility agency, working with businesses across the United States. At Rizing Metrics, we believe traditional SEO and AI visibility should be built together, with priorities based on your business, not on whatever a tool flags. Our approach focuses on understanding your customers and market first, then fixing what will matter most. You can explore everything we offer on our [services page](https://www.rizingmetrics.com/services).",
  },
  {
    type: "h3",
    content: "What we don’t do",
  },
  {
    type: "ul",
    content: [
      "We don’t guarantee rankings, traffic, or AI citations.",
      "We don’t sell llms.txt files or special markup as a way into Google AI Overviews.",
      "We don’t buy or fake mentions, links, or reviews.",
      "We don’t claim results we can’t show.",
    ],
  },
  {
    type: "tip",
    content: "If you want a starting point, run our [free AI audit](https://www.mygrowthos.ai/) or [book a free 15-minute consultation](https://www.rizingmetrics.com/contact). We’ll tell you plainly what we’d tackle first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What are the biggest SEO trends for 2027?",
    a: "The biggest shifts are citations alongside rankings, topical depth driven by query fan-out, original expertise over generic content, brand presence beyond your site, longer and more multimodal queries, agentic search and commerce, and better measurement.",
  },
  {
    q: "Do rankings still matter in 2027?",
    a: "Yes. Ahrefs found that a large share of AI Overview citations still come from pages that rank, but its 2026 data shows ranking isn’t the only path. We treat rankings as one important input to visibility, not the whole goal.",
  },
  {
    q: "What is query fan-out?",
    a: "It’s a technique Google says AI Overviews and AI Mode may use to run multiple related searches across subtopics before building a response. It’s one reason topical depth matters.",
  },
  {
    q: "What’s the difference between GEO and AEO?",
    a: "AEO focuses on structuring content around questions and clear answers. GEO focuses on being understood and cited by generative AI systems. Google says optimizing for its AI features is still SEO, so we treat both as extensions of it.",
  },
  {
    q: "Does llms.txt help SEO in 2027?",
    a: "Not for Google. Google says Search doesn’t use llms.txt files, and that having one neither helps nor harms your visibility in Google Search.",
  },
  {
    q: "Are brand mentions a ranking factor?",
    a: "Google hasn’t described mentions as a ranking factor. Ahrefs found brand and YouTube mentions correlate with AI visibility, but correlation isn’t cause, and Google advises against seeking inauthentic mentions. We focus on earning genuine ones.",
  },
  {
    q: "What is agentic search?",
    a: "It’s search where an AI agent helps complete tasks, such as comparing products, booking, or checking out, not just answering questions. Google’s Universal Commerce Protocol is one early example.",
  },
  {
    q: "How can I measure AI search visibility?",
    a: "Start with the generative AI performance report in Google Search Console and your own conversion data. Third-party AI trackers can add context, but their figures are estimates.",
  },
  {
    q: "Will local businesses be affected by AI search?",
    a: "Local intent often leads to a call or visit, and Google says generative AI responses can include local business information. A complete, consistent Google Business Profile, real reviews, and strong location pages are the foundation.",
  },
  {
    q: "Should I hire an SEO agency for AI search?",
    a: "A good agency can audit your site, fix technical issues, improve content and local presence, and measure results honestly. Be cautious about anyone who guarantees rankings or claims inside access to Google’s systems.",
  },
];
