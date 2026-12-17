import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Search has been declared dead so many times that the headline barely registers anymore. But the question “is SEO dead in 2027?” deserves a better answer than a shrug, because something real is happening. Google now puts an AI-written answer above the links on a large share of informational searches, more searches end without a click, and many business owners are looking at traffic reports that don’t look the way they used to.",
  },
  {
    type: "p",
    content: "Our answer is no. SEO isn’t dead. But the version of SEO that measured success by ranking position and sessions alone is fading, and the businesses that keep treating it that way will feel it.",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we work on both sides of this shift: traditional SEO and visibility inside AI-powered search. In this guide we walk through what the research shows, what Google itself says, what we expect organic search to look like in 2027, and how we’d adjust a strategy for it. We’ll mark what is Google’s confirmed guidance, what is industry research, and what is our own judgment, because those three things get blurred far too often.",
  },
  {
    type: "image",
    content: [
      "/images/is-seo-dead-in-2027-2.jpg",
      "A blurred analytics dashboard showing a rising line chart, a pie chart of returning visitors, and a data table",
      "Traffic reports are changing shape. The question is which parts of the picture still show real outcomes.",
    ],
  },
  {
    type: "h2",
    content: "So, Is SEO Dead in 2027? The Short Answer",
  },
  {
    type: "p",
    content: "No. SEO is changing, not disappearing. Google says its generative AI features are built on its core Search ranking and quality systems, and its own guide to optimizing for AI search says that, from Google’s perspective, this is still SEO. What is dying is the assumption that a top ranking guarantees steady clicks. Your pages still have to be crawled, indexed, trusted, and genuinely useful to be found, whether the result is a blue link, a map listing, or a citation inside an AI answer.",
  },
  {
    type: "h2",
    content: "Why So Many People Think SEO Is Dying",
  },
  {
    type: "h3",
    content: "Clicks are shrinking",
  },
  {
    type: "p",
    content: "The worry isn’t imaginary. Pew Research Center [tracked the browsing of 900 U.S. adults in March 2025](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) and found that people clicked a traditional result in 8% of visits when an AI summary appeared, compared with 15% when none did. Clicks on links inside the summary itself were rare, about 1% of visits.",
  },
  {
    type: "p",
    content: "Ahrefs [re-ran its AI Overviews click study in February 2026](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/) using December 2025 data across 300,000 keywords. It found the top-ranking page had a click-through rate 58% lower when an AI Overview was present, up from 34.5% in its April 2025 version. That’s a correlation measured on aggregated desktop Search Console data, not proof of cause, but it’s a large gap.",
  },
  {
    type: "p",
    content: "Then there’s the bigger picture. SparkToro’s [2026 analysis of Similarweb panel data](https://sparktoro.com/blog/in-2026-less-than-one-third-of-google-searches-still-send-a-click/) found that 68.01% of U.S. Google searches from January through April 2026 ended without a click, up from 60.45% in 2024. [Search Engine Land’s coverage](https://searchengineland.com/google-zero-click-searches-2026-study-479717) notes that SparkToro doesn’t isolate how much of the rise comes from AI Overviews. The two years also rely on different data panels, so we read the comparison as directional rather than exact.",
  },
  {
    type: "h3",
    content: "But searching isn’t shrinking",
  },
  {
    type: "p",
    content: "The same data has another side. Seer Interactive’s [April 2026 study](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update) covered 53 brands, 5.47 million queries, and 2.43 billion impressions. It found organic click-through rate on AI Overview queries hit a low of 1.3% in December 2025 and recovered to 2.4% by February 2026. Queries without an AI Overview still sat higher, at 3.8%. Seer also found AI Overviews on 36% of informational queries, but only 8% of commercial and 5% of transactional ones. Brands cited inside an AI Overview earned roughly double the organic clicks per impression of brands that weren’t. Stronger brands may simply be more likely to be cited in the first place, so we treat that as a correlation, not a recipe.",
  },
  {
    type: "p",
    content: "Google’s own numbers point the same way on volume. On its [Q3 2026 earnings call](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/), Google said year-over-year query growth was the highest in five years and that AI Mode queries average about three times the length of traditional searches. In June, Google said AI Overviews have [more than 2.5 billion monthly users and AI Mode has passed one billion](https://blog.google/products-and-platforms/products/search/new-opportunities-control-and-insights-for-website-owners/). Gartner [predicted in February 2024](https://www.gartner.com/en/newsroom/press-releases/2024-02-19-gartner-predicts-search-engine-volume-will-drop-25-percent-by-2026-due-to-ai-chatbots-and-other-virtual-agents) that traditional search volume would fall 25% by 2026 as chatbots take share. Google’s reported growth runs the other way, though Google counts AI Mode queries, so it isn’t a clean test of Gartner’s forecast. Meanwhile, AI chatbots sent only [0.28% of web traffic in Ahrefs’ March 2026 sample](https://ahrefs.com/blog/ai-chatbot-traffic/) of 74,752 websites. They’re growing, but Google is still where most discovery happens.",
  },
  {
    type: "p",
    content: "Put together: people are searching more, clicking less on simple questions, and still clicking when they need to do something. That’s a change in what SEO has to accomplish, not the end of it.",
  },
  {
    type: "h2",
    content: "What Google Actually Says About SEO and AI Search",
  },
  {
    type: "p",
    content: "Google’s guidance is unusually direct, and it’s worth reading yourself. Its [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), last updated in July 2026, makes several points we find useful:",
  },
  {
    type: "ul",
    content: [
      "AI Overviews and AI Mode retrieve pages from Google’s Search index, and may run several related searches behind the scenes (what Google calls query fan-out) to build an answer.",
      "To appear as a supporting link, a page must be indexed and eligible to show with a snippet. [Google says there are no additional technical requirements](https://developers.google.com/search/docs/appearance/ai-features).",
      "Unique, non-commodity content, meaning content that offers real experience or a point of view rather than a rewrite of what’s already online, is the factor Google expects to matter most over time.",
      "You don’t need llms.txt files, special AI markup, or content chopped into tiny pieces for Google Search. Google also says seeking inauthentic mentions isn’t as helpful as it may seem, and that structured data isn’t required for AI features.",
      "Google’s Search Console now has a [generative AI performance report](https://support.google.com/webmasters/answer/16984139), and Google has said it’s testing a control that lets site owners opt out of generative AI features.",
    ],
  },
  {
    type: "p",
    content: "That last point is worth a note. Google cautions that no third-party tool has access to its internal ranking or AI systems, so be careful with any tool or vendor that claims otherwise. We agree, and we apply that standard to ourselves.",
  },
  {
    type: "h2",
    content: "What Changes in 2027, and What Doesn’t",
  },
  {
    type: "table",
    content: [
      ["Area", "What’s changing", "What still holds"],
      ["Clicks", "More answers are delivered on the results page, especially for informational questions", "People still click to buy, book, compare, call, or verify"],
      ["Content", "Generic explainers are easy for AI to summarize, so they earn less", "First-hand experience, original data, and clear expertise stand out"],
      ["Rankings", "A rank-one position no longer guarantees the traffic it used to", "Being indexed, relevant, and trusted is still the entry ticket"],
      ["Measurement", "Sessions alone understate your visibility", "Calls, forms, bookings, and revenue still show real outcomes"],
      ["Authority", "Brand mentions and reputation across the web carry more weight in how you’re described", "Quality links and a clean technical foundation still matter"],
    ],
  },
  {
    type: "h2",
    content: "What We Expect Organic Search to Look Like in 2027",
  },
  {
    type: "p",
    content: "This section is our judgment, not a forecast we can prove. Here’s where we land after watching these shifts closely.",
  },
  {
    type: "h3",
    content: "Simple informational queries will keep getting absorbed",
  },
  {
    type: "p",
    content: "Questions like “what is a 301 redirect” are easy for an AI answer to handle. Seer’s data shows AI Overviews concentrate there, and Pew found they appear far more often on question-style and longer searches. Traffic from that kind of query is the most exposed.",
  },
  {
    type: "h3",
    content: "Pages that do a job will hold their value",
  },
  {
    type: "p",
    content: "A service page, a pricing page, a booking flow, a calculator, a local listing: something an AI summary can’t complete on its own. Transactional queries show AI Overviews far less often in Seer’s data.",
  },
  {
    type: "h3",
    content: "Brand and local searches will matter more, not less",
  },
  {
    type: "p",
    content: "When someone searches for a provider “near me,” they’re choosing a business, not collecting facts. Your Google Business Profile, reviews, and reputation do much of the work there.",
  },
  {
    type: "h3",
    content: "Queries will get longer and more conversational",
  },
  {
    type: "p",
    content: "Google reports AI Mode queries run about three times longer than traditional ones. Customers describe their situation, not just a keyword, which rewards pages that address real scenarios.",
  },
  {
    type: "h3",
    content: "Agents will start to act on searches",
  },
  {
    type: "p",
    content: "Google has said it’s bringing agentic experiences into Search, and its guide points site owners to agent-friendly site design. We’d treat that as something to watch, not something to rebuild around yet.",
  },
  {
    type: "h2",
    content: "SEO, GEO, and AEO: New Names or New Work?",
  },
  {
    type: "p",
    content: "You’ll see Generative Engine Optimization (GEO) and Answer Engine Optimization (AEO) used to describe work aimed at AI-generated answers. Google’s guide says that, for Google Search, optimizing for generative AI is optimizing for the search experience, and therefore still SEO. It also tells site owners to evaluate third-party AEO and GEO advice against its [guidance on third-party SEO advice](https://developers.google.com/search/docs/fundamentals/third-party-seo).",
  },
  {
    type: "p",
    content: "We think that’s a fair framing for Google, and we use the terms anyway because customers search for them and because other AI systems, including ChatGPT, Gemini, and Perplexity, don’t all behave like Google. Our approach focuses on the overlap: content that answers questions clearly, a site that’s easy to crawl, a business whose details are consistent everywhere, and a reputation built honestly. If a GEO or AEO tactic isn’t just good SEO and good communication, we’re skeptical of it, and so is Google.",
  },
  {
    type: "h2",
    content: "How We’d Adapt an SEO Strategy for 2027",
  },
  {
    type: "h3",
    content: "1. Measure what matters, not just sessions",
  },
  {
    type: "p",
    content: "Start with [Search Console](https://support.google.com/webmasters/answer/16984139), including the generative AI performance report, and look at impressions, clicks, and branded search growth together. A page can lose clicks and still gain visibility. Then connect search to outcomes: calls, form fills, bookings, and revenue. Third-party AI citation trackers can help you spot patterns, but they estimate visibility, they don’t measure it directly. We treat Search Console and your own conversion data as the source of truth.",
  },
  {
    type: "h3",
    content: "2. Publish content only you can write",
  },
  {
    type: "p",
    content: "Google’s own examples of non-commodity content are the ones that carry real experience. For a business, that means project photos, pricing explanations, original surveys, expert commentary, and answers to the odd questions customers actually ask. Our [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) are built around this: fewer, stronger pages, each with a reason to exist. Mass-producing page variations to catch every possible query can violate Google’s [scaled content abuse policy](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content).",
  },
  {
    type: "h3",
    content: "3. Protect the pages that do a job",
  },
  {
    type: "p",
    content: "Your service, location, and conversion pages are the ones AI summaries can’t replace. Make them specific: what you do, where, for whom, what it costs or how pricing works, and what happens next. This is the core of our [organic SEO services](https://www.rizingmetrics.com/services/organic-seo-services).",
  },
  {
    type: "h3",
    content: "4. Keep the technical foundation clean",
  },
  {
    type: "p",
    content: "Eligibility for AI features starts with the same [technical requirements](https://developers.google.com/search/docs/essentials/technical) as regular Search: crawlable pages, indexable content, a good page experience, and no accidental blocks in robots.txt or your CDN. If your site relies heavily on JavaScript, follow Google’s JavaScript SEO guidance. Our [technical SEO work](https://www.rizingmetrics.com/services/technical-seo) and a [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) are usually where we find the quickest fixes.",
  },
  {
    type: "h3",
    content: "5. Make your business easy to understand",
  },
  {
    type: "p",
    content: "AI systems pull from your website, profiles, reviews, and listings. If your name, address, services, and hours differ across them, you’re inviting a wrong or muddled description. Consistent details, clear service descriptions, and honest answers to common questions are the base of what we call [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization). For question-led content structure, see our [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) service.",
  },
  {
    type: "h3",
    content: "6. Earn authority honestly",
  },
  {
    type: "p",
    content: "Another reason SEO isn’t dead: reputation still counts. Credible mentions from local press, professional associations, partners, and industry publications help both people and search systems understand who you are. Google cautions against chasing inauthentic mentions, and we don’t pursue them. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) focuses on editorial placements a real person would respect.",
  },
  {
    type: "h2",
    content: "What This Means for Local Businesses",
  },
  {
    type: "p",
    content: "Local businesses may be better protected than national content publishers, because local intent usually ends in a call, a visit, or a booking. Google’s guide notes that its generative AI responses can include local business information, and that tools like Google Business Profile can help your business be visible in both AI responses and other Search results. Google’s documentation on [establishing business details](https://developers.google.com/search/docs/appearance/establish-business-details) is a good place to check yours.",
  },
  {
    type: "p",
    content: "In practice, that means a complete and accurate profile, consistent business information across directories, location-specific service pages that say something real about each area you serve, and a steady, honest process for earning reviews. Our [local SEO](https://www.rizingmetrics.com/services/local-seo) and [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) services cover each of these.",
  },
  {
    type: "h2",
    content: "Mistakes We See Businesses Making in the AI Search Era",
  },
  {
    type: "ul",
    content: [
      "Abandoning SEO because of a traffic dip. A drop in clicks on informational pages doesn’t mean your service and local pages stopped working. Check by page type before you change course.",
      "Publishing generic AI-written content in bulk. Google says AI-assisted content is fine if it meets its quality standards, but [content that adds nothing new](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) is a weak long-term bet.",
      "Chasing hacks. An llms.txt file or heavy schema markup won’t earn you a Google AI citation, according to Google’s guidance. Neither will cutting your pages into fragments.",
      "Treating citation as the only goal. A mention in an AI answer isn’t revenue until it leads to a call, visit, or sale.",
      "Skipping measurement. If you can’t tell which pages produce leads, you can’t tell what to protect.",
      "Expecting guarantees. No one can promise a ranking, an AI Overview citation, or a traffic number. Be wary of anyone who does.",
    ],
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps Businesses Adapt",
  },
  {
    type: "p",
    content: "We’re a Maryland-based SEO and AI visibility agency, rooted in Southern Maryland and working with businesses across the United States. At Rizing Metrics, we believe SEO and AI visibility belong in one strategy, not two competing ones. We start by understanding your business, customers, and current search presence, then prioritize the fixes that matter most.",
  },
  {
    type: "p",
    content: "Depending on what you need, that can include a [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) to find the highest-impact problems, [technical SEO](https://www.rizingmetrics.com/services/technical-seo), [local SEO](https://www.rizingmetrics.com/services/local-seo), [SEO content](https://www.rizingmetrics.com/services/seo-content-services), [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr), and [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization). You can see all of them on our [services page](https://www.rizingmetrics.com/services).",
  },
  {
    type: "h3",
    content: "What we don’t do",
  },
  {
    type: "ul",
    content: [
      "We don’t promise rankings, traffic, or AI citations.",
      "We don’t sell llms.txt files or special markup as a way into Google AI Overviews.",
      "We don’t buy or fake mentions, links, or reviews.",
      "We don’t claim results we can’t show.",
    ],
  },
  {
    type: "tip",
    content: "If you’re wondering where your site stands today, start with our [free AI audit](https://www.mygrowthos.ai/), or [contact us](https://www.rizingmetrics.com/contact) for a free 15-minute consultation. We’ll tell you plainly what we’d fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "Is SEO dead in 2027?",
    a: "No. Google says its AI features rely on its core Search systems, and a page still needs to be indexed and snippet-eligible to appear as a supporting link. What’s changing is how success is measured: visibility, brand presence, and conversions matter alongside clicks.",
  },
  {
    q: "Are AI Overviews killing organic traffic?",
    a: "They reduce clicks on many informational queries. Ahrefs found a 58% lower click-through rate for the top result when an AI Overview appeared, and Pew found people clicked less when summaries showed up. Seer’s data shows AI Overviews are much less common on transactional queries, and click-through rates on AI Overview queries partly recovered in early 2026.",
  },
  {
    q: "Is SEO still worth investing in?",
    a: "For most businesses with something to sell or book, yes. Organic visibility, local listings, and a trustworthy site are what AI systems and customers both rely on. The investment should be tied to leads and revenue, not just traffic.",
  },
  {
    q: "What’s the difference between SEO, GEO, and AEO?",
    a: "SEO is the broad practice of earning visibility in search. GEO and AEO describe work aimed at AI-generated answers. Google says optimizing for its AI features is still SEO, so we treat GEO and AEO as extensions of strong SEO, not replacements.",
  },
  {
    q: "Do I need an llms.txt file?",
    a: "Not for Google. Google says Search doesn’t use llms.txt files and that creating one won’t help or hurt your visibility in Google Search. Other services may use them, so it’s your call.",
  },
  {
    q: "Does schema markup help with AI Overviews?",
    a: "Google says structured data isn’t required for AI features and no special schema is needed. It’s still useful for eligibility for rich results, so keep it accurate and matched to visible content.",
  },
  {
    q: "How do I know if my site appears in AI Overviews?",
    a: "Use the generative AI performance report in Google Search Console for Google’s own data. Third-party AI citation trackers can add context, but their numbers are estimates.",
  },
  {
    q: "Can local businesses show up in AI answers?",
    a: "Yes. Google says its generative AI responses can include local business information, and that Google Business Profile can help. Complete, consistent profiles, real reviews, and clear service pages give you the best footing.",
  },
  {
    q: "Will AI chatbots replace Google?",
    a: "Not on current data. Ahrefs measured AI chatbots at 0.28% of web traffic in its March 2026 sample, while Google reports record query growth. Chatbots are growing, so we monitor them, but Google remains the main source of discovery.",
  },
  {
    q: "Can an SEO agency help with AI search visibility?",
    a: "A good one can audit your site, fix technical problems, improve your content and local presence, and measure results honestly. No agency can guarantee rankings or AI citations, and Google advises caution toward anyone who claims inside access to its systems.",
  },
];
