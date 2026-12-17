import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "When a Google AI Overview appears, it sits above the traditional results. The first thing a searcher reads is the generated answer, and the first links they see are the ones Google chooses to attach to it. For many queries, those links are where the click now happens.",
  },
  {
    type: "p",
    content: "That's the appeal of Google AI Overviews optimization: earning one of those links. But we want to be careful with the promise in the title. You can't buy, claim, or reserve a spot in an AI Overview, and no one, including us, can guarantee a citation. What you can do is understand how sources are chosen, remove the obstacles that keep good pages out, and build content that's worth citing.",
  },
  {
    type: "p",
    content: "This guide focuses on the citation itself: how Google selects and displays sources in AI Overviews, what changed in 2026, what the research says about the link between ranking and being cited, and a practical process for improving your odds. For the full foundation, including technical setup and measurement, see our complete guide to Google AI Overviews optimization.",
  },
  {
    type: "image",
    content: [
      "/images/get-cited-in-google-ai-overviews.png",
      "A tablet on a wooden desk showing a web analytics dashboard with traffic sources and visitor charts",
      "Earning a citation in an AI Overview comes from the same groundwork as good SEO.",
    ],
  },
  {
    type: "h2",
    content: "Cited vs. Ranked: Two Different Contests",
  },
  {
    type: "p",
    content: "Traditional SEO is a ranking contest. Pages compete for a position, and position determines visibility. AI search ranking optimization, a term you'll see used for this work, is better understood as a citation contest. The AI Overview isn't a ranked list, and your page either appears among its sources or it doesn't.",
  },
  {
    type: "p",
    content: "That difference matters for three reasons:",
  },
  {
    type: "ul",
    content: [
      "There's no position to claim. An AI Overview's links aren't ranked the way ten blue links are.",
      "A page can rank well and still lose the click. Pew Research Center's [study of 900 U.S. adults](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) found users clicked a traditional result in about 8% of visits that included an AI summary, versus about 15% without one.",
      "Being cited is worth more than being nearby. The clicks that do happen tend to concentrate in the links the AI Overview displays.",
    ],
  },
  {
    type: "p",
    content: "The placement above organic results is Google's design, and it applies to the answer, not to your page. Your realistic goal is to be one of the pages the answer links to.",
  },
  {
    type: "h2",
    content: "How Google Chooses Sources for AI Overviews",
  },
  {
    type: "p",
    content: "Google's [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), published in May 2026, explains the mechanics with two terms:",
  },
  {
    type: "ul",
    content: [
      "Retrieval-augmented generation. Google's ranking systems first retrieve relevant pages from the Search index. The AI then reads them and writes a response, with links to supporting sources.",
      "Query fan-out. The system may run several related searches at once, so a single answer can draw on pages that match sub-questions you never targeted.",
    ],
  },
  {
    type: "p",
    content: "The guide also states that its generative AI features are rooted in Google's core ranking and quality systems, and that a page must be indexed and eligible to appear in Search with a snippet to be shown. A site must also be included in Search generative AI features in Search Console. For the content itself, the guide says creating unique, compelling, useful content will likely influence your presence in these features more than any other suggestion it lists.",
  },
  {
    type: "p",
    content: "It also says you don't need special markup, AI-specific files, or content chunked for machines.",
  },
  {
    type: "h2",
    content: "How Much Does Ranking Matter?",
  },
  {
    type: "p",
    content: "This is the question we hear most, and the evidence has shifted. Two Ahrefs studies on the same question gave very different answers:",
  },
  {
    type: "ul",
    content: [
      "A July 2025 study found 76% of cited pages ranked in the top 10 for the same query.",
      "A later study, [reported by Search Engine Journal](https://www.searchenginejournal.com/google-ai-overview/518427/), examined 863,000 keywords and about 4 million AI Overview URLs and found 38% of cited pages also appeared in the top 10. Ahrefs says its detection of citations improved between the studies, so the two aren't directly comparable, and it suggests query fan-out may help explain why pages outside the top 10 get cited.",
      "A separate BrightEdge analysis reported about 17% top-10 overlap, using a different method and dataset.",
    ],
  },
  {
    type: "p",
    content: "The honest reading is that ranking helps but doesn't settle it, and the exact relationship is a moving target. Fan-out means a page can be cited for a sub-question it ranks for even if it doesn't rank for the headline query. The practical lesson is to cover topics broadly instead of optimizing for a single keyword.",
  },
  {
    type: "p",
    content: "The same reporting found YouTube accounted for a notable share of AI Overview citations, including among cited pages that didn't rank in the top 100 for the query. That's worth noting if your category supports video.",
  },
  {
    type: "h2",
    content: "What Changed in 2026: More Links, Closer to the Claim",
  },
  {
    type: "p",
    content: "On May 6, 2026, Google announced five updates to how links appear in AI Overviews and AI Mode. Coverage by [Nieman Lab](https://niemanlab.org/2026/05/google-highlights-links-from-subscribed-publications-in-new-ai-overviews-update) and [Search Engine Journal](https://www.searchenginejournal.com/google-adds-more-ai-search-links-still-no-click-data-for-seos/574307/) describes them. As we read it:",
  },
  {
    type: "ul",
    content: [
      "Links appear next to the relevant text. Google said more publisher links would appear in the response, placed beside the claims they support.",
      "Hover previews. On desktop, hovering over a link shows the site name or page title.",
      "An \"explore\" section. Related articles and deeper analysis may be suggested below the summary, which creates a click surface for pages not cited in the answer itself.",
      "Community perspectives. Quotes and context from discussion sources may appear, with a link to the specific community.",
      "Subscription highlighting. Links to sources a user subscribes to may be labeled.",
    ],
  },
  {
    type: "p",
    content: "Search Engine Journal also noted that Google added link surfaces but no new click data for site owners. So nothing has been published that tells you how much traffic any of this sends. Our takeaway is modest: more link slots mean more chances to be cited, and proximity to a specific claim means that granular, precise content may be more useful than broad coverage. That's an interpretation, not something Google has confirmed.",
  },
  {
    type: "h2",
    content: "Google AI Overviews Optimization: A Checklist for Earning the Citation",
  },
  {
    type: "h3",
    content: "1. Be eligible",
  },
  {
    type: "p",
    content: "Check that your pages are indexed and eligible to appear with a snippet, that Googlebot isn't blocked by robots.txt, a CDN, or a firewall, and that your site is included in Search generative AI features in Search Console. Sites that opt out won't receive impressions or traffic from these features. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) reviews start here.",
  },
  {
    type: "h3",
    content: "2. Rank for the questions around the question",
  },
  {
    type: "p",
    content: "Because of fan-out, treat each target topic as a cluster. List the follow-up questions a searcher might ask, such as cost, timing, comparison, risks, and alternatives, and make sure you have a clear, well-linked page or section for each. Strong rankings for sub-questions give you more routes into the answer.",
  },
  {
    type: "h3",
    content: "3. Write claims worth linking to",
  },
  {
    type: "p",
    content: "If Google places links next to specific statements, your page needs to contain the specific statements. That means:",
  },
  {
    type: "ul",
    content: [
      "Precise, self-contained answers. \"A typical water heater replacement takes two to four hours\" (with your real numbers) is easier to attach to a claim than a vague paragraph.",
      "Specific data. Figures, ranges, dates, and named sources give a system something definite to point to.",
      "Clear definitions. Plain, accurate definitions of key terms are easy to quote.",
      "Direct answers first. Lead sections with the answer, then add context and caveats.",
    ],
  },
  {
    type: "p",
    content: "Do this for readers first. Google says you don't need to write in a special way for AI systems, and awkward text hurts people. Our AI content optimization checklist covers the page-level mechanics.",
  },
  {
    type: "h3",
    content: "4. Publish original, first-hand information",
  },
  {
    type: "p",
    content: "Google's own guide stresses unique, non-commodity content: material beyond common knowledge that anyone could have written. Original data, real project details, pricing ranges from your own work, and expert commentary give an AI system a reason to cite you instead of summarizing the top five results.",
  },
  {
    type: "h3",
    content: "5. Make accuracy a feature",
  },
  {
    type: "p",
    content: "Researchers at Washington University in St. Louis, in a [study of Google AI Overviews](https://source.washu.edu/2026/09/washu-research-finds-gaps-in-google-ai-overview-citations-claims/), found that an average overview cited about eight sources, and that about 11% of verifiable claims lacked support or contradicted the cited sources. For you, the lesson is that being cited doesn't guarantee being represented correctly. Write clearly, state things precisely, and keep your facts current, so there's less room for a summary to distort them. Check how your pages appear in AI Overviews, and correct what you can at the source.",
  },
  {
    type: "h3",
    content: "6. Use images and video where they help",
  },
  {
    type: "p",
    content: "Google says its AI features can bring in images and video, and that following its image and video SEO guidance counts as optimizing for them. Given YouTube's visibility in citation studies, a helpful video on a topic you want to be known for may open an additional route.",
  },
  {
    type: "h3",
    content: "7. Show who stands behind the content",
  },
  {
    type: "p",
    content: "Add real bylines, bios, credentials, and contact information. Cite your sources and link to primary research. Google's guidance on [helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) is the best checklist we know.",
  },
  {
    type: "h3",
    content: "8. Keep pages current",
  },
  {
    type: "p",
    content: "Review key pages on a schedule, and update the substance when facts change. Don't change dates without changing content. Ahrefs' research found Google's AI Overviews were the exception among AI platforms in not favoring fresher content, which suggests accuracy and authority matter more than churn here.",
  },
  {
    type: "h3",
    content: "9. Build the brand around the content",
  },
  {
    type: "p",
    content: "Ahrefs' [study of 75,000 brands](https://ahrefs.com/blog/ai-overview-brand-correlation/) found branded web mentions correlated much more strongly with AI Overview brand visibility than backlinks did (0.664 versus 0.218). That's a correlation about mentions of brands, not about citations of pages, and it doesn't prove cause. But it supports earning reviews, press coverage, and consistent profiles alongside page-level work. Our guide to AI citation and brand mentions optimization covers this.",
  },
  {
    type: "h3",
    content: "10. For local businesses, align your profile and your pages",
  },
  {
    type: "p",
    content: "Google says Business Profiles can help businesses be visible in AI responses. Keep your profile accurate, your listings consistent, and your service and location pages detailed. See our guide to AI search presence optimization for local and service-area businesses.",
  },
  {
    type: "h2",
    content: "What Doesn't Work",
  },
  {
    type: "ul",
    content: [
      "Chasing special markup or files. Google says no special schema or AI-specific file is required, and that Search ignores llms.txt. See our guide on what llms.txt is.",
      "Chunking content for machines. Google says it isn't needed.",
      "Mass-producing pages for every query variation. That's the scaled content pattern Google's spam policies warn about.",
      "Buying mentions or links. Google says seeking inauthentic mentions isn't helpful.",
      "Neglecting the basics. If a page isn't indexed and ranking for something, it can't be retrieved.",
      "Expecting a guaranteed spot. Nobody controls AI Overview citations.",
    ],
  },
  {
    type: "h2",
    content: "How to Measure Whether You're Cited",
  },
  {
    type: "h3",
    content: "Directly measurable",
  },
  {
    type: "ul",
    content: [
      "Search Console. Google has been rolling out generative AI performance reporting, covering impressions and the pages that appear. Check what your own account shows, since availability and metrics may keep changing.",
      "Standard Search Console and analytics data. Impressions, clicks, branded queries, and landing page traffic.",
      "Conversions. Calls, forms, and bookings, which show whether visibility becomes business.",
    ],
  },
  {
    type: "h3",
    content: "Estimated or sampled",
  },
  {
    type: "ul",
    content: [
      "Manual checks. Search your priority queries, from your service area, on different days, and note whether an AI Overview appears, whether you're linked, and which sources are used.",
      "Tracking tools. Useful for direction. Treat their scores as estimates, since no third-party tool sees Google's internal systems.",
    ],
  },
  {
    type: "p",
    content: "Be aware that a drop in clicks on a query isn't necessarily a loss of visibility. Pages can rank well, lose the classic click to the summary, and still gain from being cited. Compare conversions and branded search, not just clicks.",
  },
  {
    type: "h2",
    content: "What We Expect for 2027",
  },
  {
    type: "p",
    content: "This is our own outlook, not a statistic. Google has been adding link surfaces and adjusting how citations appear, so we expect continued change in the layout and the number of links. We expect fan-out to keep widening the pool of pages that can be cited, and we expect Google to keep describing optimization as SEO. We also expect measurement to improve slowly, since Google has begun adding reporting. The safest planning assumption is that the fundamentals stay stable even as the interface changes: pages that are accessible, accurate, original, and well-supported by a credible brand.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe earning a citation in Google's AI Overviews comes from the same foundation as strong SEO: a site Google can crawl, content that shows real expertise, and a reputation that others confirm. Our approach focuses on fixing the foundation first, then building the pages and presence that make your business worth citing.",
  },
  {
    type: "p",
    content: "Depending on your needs, we can help with:",
  },
  {
    type: "ul",
    content: [
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) and [technical SEO](https://www.rizingmetrics.com/services/technical-seo) review to check eligibility, indexing, and Search Console settings.",
      "[Organic SEO services](https://www.rizingmetrics.com/services/organic-seo-services) and [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) for original, answer-first pages built around clusters of customer questions.",
      "[AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) to improve how Google's AI describes and cites your business.",
      "[Local SEO](https://www.rizingmetrics.com/services/local-seo) and [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) for accurate profiles, reviews, and earned mentions.",
    ],
  },
  {
    type: "p",
    content: "For a broader view of how SEO, GEO, and AEO fit together, see our guide to SEO vs. GEO vs. AEO.",
  },
  {
    type: "p",
    content: "Want to know whether your pages are being cited, and for which queries? Try our free AI audit, or contact us to talk through a plan. We'll give you a straight answer about what to fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is Google AI Overviews optimization?",
    a: "It is the work of making your website and content eligible, useful, and trustworthy enough for Google to link to in AI Overviews. Google says optimizing for its generative AI features is still SEO. No tactic guarantees a citation.",
  },
  {
    q: "Can I get my website cited above the organic results?",
    a: "AI Overviews appear above organic results, and they link to sources Google chooses. You can't claim a position, but you can improve your odds by being indexed and eligible, ranking for the topic and its follow-up questions, and publishing original, precise, well-supported content.",
  },
  {
    q: "Do I need to rank on page one to be cited?",
    a: "Not necessarily. Ahrefs found 38% of cited pages ranked in the top 10 in a larger, later study, versus 76% in an earlier one, though the methods differ. Query fan-out means pages can be cited for sub-questions they rank for.",
  },
  {
    q: "What is AI search ranking optimization?",
    a: "It is a term for improving how often your pages appear in AI-generated answers. Because AI Overviews aren't ranked lists, we think of it as citation optimization: earning a place among the sources the answer uses.",
  },
  {
    q: "What is AI citation optimization?",
    a: "AI citation optimization is the work of making your pages easy for AI systems to retrieve, understand, and use as sources. It combines crawl access, strong rankings, clear and original content, and credibility signals.",
  },
  {
    q: "What changed in AI Overviews in May 2026?",
    a: "Google announced five link updates, including links placed next to the relevant text, desktop hover previews, an \"explore\" section with related articles, community perspectives, and highlighting for subscribed sources. Google did not publish new click data.",
  },
  {
    q: "Does schema markup help me get cited in AI Overviews?",
    a: "Google says no special schema is required for its generative AI features. Structured data is still useful when it accurately matches visible content, but don't expect it to earn a citation on its own.",
  },
  {
    q: "Does content freshness matter for AI Overviews?",
    a: "Less than for other AI platforms, according to Ahrefs, whose data showed Google's AI Overviews cited content slightly older than the organic baseline. Accuracy and authority matter more than churn. Update pages when facts change.",
  },
  {
    q: "How do I know if my pages are cited in AI Overviews?",
    a: "Use Search Console's generative AI reporting where available, search your priority queries manually, and compare impressions, branded search, and conversions over time. Treat third-party tracking scores as estimates.",
  },
  {
    q: "Will being cited in an AI Overview increase my traffic?",
    a: "Not necessarily. Pew's study found fewer clicks on traditional results when an AI summary appears, and Google hasn't published click data for these features. Being cited can still build visibility and brand recognition, so measure conversions.",
  },
  {
    q: "Can an SEO agency guarantee AI Overview citations?",
    a: "No. An agency can strengthen your technical foundation, content, local signals, and authority, and set up honest measurement. Google decides what to cite, and you should be cautious of anyone who promises a spot.",
  },
];
