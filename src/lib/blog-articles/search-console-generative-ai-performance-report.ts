import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "For most of 2026, measuring your visibility in Google’s AI answers meant guessing. Third-party tools estimated it, analytics lumped AI traffic in with ordinary organic search, and Google offered no direct numbers. That’s changing. On June 3, Google [introduced](https://developers.google.com/search/blog/2026/06/gen-ai-performance-reports) dedicated Generative AI performance reports in Search Console, showing impressions in AI Overviews and AI Mode. On December 1, it [added clicks and click-through rate](https://blog.google/products-and-platforms/products/search/discovery-updates-insights/) and began rolling out query groups and impression share.",
  },
  {
    type: "p",
    content: "Having the numbers isn’t the same as understanding them. The report has counting rules, gaps, and a few traps that can make good performance look bad or the reverse. At Rizing Metrics, we use Search Console as the source of truth for AI visibility, so this guide walks through what each part means, how to read it step by step, and what to do with it. We’ll mark what Google has documented, what early analysis suggests, and what is our own judgment. Everything here reflects what was public as of December 2, 2026, and some features are still rolling out.",
  },
  {
    type: "image",
    content: [
      "/images/search-console-generative-ai-performance-report-2.jpg",
      "A person holding a tablet that shows trading charts, in front of a larger monitor with more charts",
      "New AI metrics give you real numbers to read, as long as you read them carefully.",
    ],
  },
  {
    type: "h2",
    content: "What the Report Is and Where to Find It",
  },
  {
    type: "p",
    content: "The [Generative AI performance report](https://support.google.com/webmasters/answer/16984139) shows how your site performs in generative AI features on Google Search. It sits under Performance in Search Console. Google’s help page says it includes data from the Web search type in the Performance report, and a separate report covers generative AI features in [Discover](https://support.google.com/webmasters/answer/16983858). Google rolled it out worldwide on August 31.",
  },
  {
    type: "p",
    content: "What it covers, and what it doesn’t:",
  },
  {
    type: "ul",
    content: [
      "Features: AI Overviews and AI Mode. Search Engine Land reports the two are combined, so you can separate web results from AI features but can’t split AI Overviews from AI Mode.",
      "Dimensions: page, country, device, and date.",
      "Not included: individual queries, average position, and anything from AI tools outside Google Search, such as ChatGPT or Perplexity. As far as we can tell from Google’s documentation, Google Maps experiences such as Ask Maps aren’t part of it either.",
    ],
  },
  {
    type: "h2",
    content: "The Metrics, Defined",
  },
  {
    type: "table",
    content: [
      ["Metric", "What it means", "What it doesn’t mean"],
      ["Impressions", "A link to your site was shown in an AI feature", "That anyone read the answer or your snippet"],
      ["Clicks", "Times a user clicked through to your site from an AI feature (Google’s definition, as quoted by Search Engine Roundtable)", "Extra traffic on top of your normal clicks; they’re already counted in your main Performance totals"],
      ["Average CTR", "Clicks divided by impressions for AI features", "A rate comparable to web search without matching dates and search type"],
      ["Impression share", "The percentage of AI responses for a query group that included at least one link to your site", "Your share of all AI answers about the topic across tools"],
      ["Query groups", "Topic clusters of similar AI queries, shown as top, trending up, or trending down", "Keyword-level data; individual queries stay hidden"],
    ],
  },
  {
    type: "p",
    content: "Two counting rules matter. In AI Overviews, a link must be scrolled or expanded into view before it counts as an impression, according to [Search Engine Journal’s summary](https://www.searchenginejournal.com/google-reports-ai-search-impressions-how-to-read-them/582824/) of Google’s rules. And John Mueller [explained](https://www.searchenginejournal.com/googles-mueller-explains-how-ai-search-impressions-get-counted/580491/) that an impression is tied to a link to one of your pages appearing, with user-activated links counting only after they’re activated. So an impression means a link was shown, not that you were mentioned in the text of an answer.",
  },
  {
    type: "p",
    content: "Impression share is a newer, broader metric. Google shows it as one of five bands, from 0–20% up to 80–100%, for query groups with more than 100 impressions. Because AI searches are often one of a kind, Google says it can’t expose individual queries while meeting its privacy standards, which is why it groups them. The query groups card is a Beta feature in the Insights report and is rolling out to “a global subset of properties first,” so you may not see it yet. The same update added property groups and extended the reports to verified Instagram, TikTok, X, and YouTube properties.",
  },
  {
    type: "h2",
    content: "How to Read It: A Step-by-Step Routine",
  },
  {
    type: "h3",
    content: "1. Record a dated baseline",
  },
  {
    type: "p",
    content: "Open the Generative AI report for Search and for Discover, and note clicks, impressions, and CTR for the last three months, with today’s date. You’ll be comparing against this later, and Google’s data changes.",
  },
  {
    type: "h3",
    content: "2. Match your comparisons",
  },
  {
    type: "p",
    content: "When you compare AI CTR with overall web CTR, use the same date range and the same search type in both reports. The Generative AI report splits Web into text and multimodal types, so compare Web (text) to Web (text). A mismatch is the easiest way to produce a misleading number.",
  },
  {
    type: "h3",
    content: "3. Exclude the logging error",
  },
  {
    type: "p",
    content: "Google’s [data anomalies page](https://support.google.com/webmasters/answer/6211453) notes a logging error on November 9 to 11 that caused an impression drop-off in the Generative AI report. Because the entry names impressions, fewer impressions with the same clicks would make AI CTR look higher. Exclude those days or flag them in any report covering that window.",
  },
  {
    type: "h3",
    content: "4. Start with the Pages view",
  },
  {
    type: "p",
    content: "Sort pages by impressions, then by clicks. You’re looking for three groups: pages with many impressions and few clicks (visible but not earning visits), pages with healthy click-through (people still need to visit), and pages with almost no AI impressions that you’d expect to show up. Google’s own [optimization guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide#measure-visibility-in-generative-ai-features-with-search-console) suggests studying consistently visible pages and checking impression share on topics that matter to your business.",
  },
  {
    type: "h3",
    content: "5. Compare AI CTR with your overall CTR, carefully",
  },
  {
    type: "p",
    content: "Google says clicks in the AI report are already included in your main Performance report, so your overall CTR contains AI traffic. That means you’re comparing a slice against a total that includes it. It still tells you whether AI features perform better or worse than your site average, as long as you read it that way.",
  },
  {
    type: "h3",
    content: "6. Check for tracker-inflated impressions",
  },
  {
    type: "p",
    content: "Some SEOs warn that prompt-tracking tools can scrape Google and inflate impression counts, which makes CTR look worse than it is. Search Engine Journal’s December 1 [reporting](https://www.searchenginejournal.com/google-ai-ctr-vs-web-search-10-site-check/599708/) quotes consultant Harpreet Chatha making the point and recommends looking in the regular Performance report for repeated queries with many impressions and no clicks. If you use AI visibility trackers, check for this before you draw conclusions.",
  },
  {
    type: "h3",
    content: "7. Use query groups and impression share to find gaps",
  },
  {
    type: "p",
    content: "When the card reaches your property, treat impression share as a way to spot topics where you’re missing, not as a precise score. The bands are wide, so the useful question is which important topics have low impression share and why.",
  },
  {
    type: "h3",
    content: "8. Segment by page type",
  },
  {
    type: "p",
    content: "Early analysis suggests page type explains a lot. In Search Engine Journal’s write-up, SEO Lily Ray, reviewing more than 30 sites, found higher AI click-through on pages where people still have to act, such as giveaways, login and support pages, and free tools or templates. The lowest were pages that AI can answer or summarize easily, including quotes, definitions, specs, and best-of lists. That’s one analyst’s early observation, not a rule, but it’s a useful lens.",
  },
  {
    type: "h3",
    content: "9. Tie it to outcomes",
  },
  {
    type: "p",
    content: "The Generative AI report is the only place that isolates AI clicks. In analytics, those visits will generally look like ordinary organic search, so match landing pages from the report to leads, calls, and sales in your own data. A page with low AI CTR can still be valuable if the people who click convert.",
  },
  {
    type: "h2",
    content: "What the Early Data Says",
  },
  {
    type: "p",
    content: "Google’s launch post says that among sites with daily impressions in its AI features, 50% see a higher click-through rate from those features than from Search overall. That’s counted site by site.",
  },
  {
    type: "p",
    content: "An early 10-site check by AI search consultant Nati Elimelech, reported by Search Engine Journal, found a combined AI CTR of 2.7% against 7.1% for web search, weighting results by impressions over 30 days ending November 28. Because large sites with many impressions weigh more in an impression-weighted average, both findings can be true. It’s a small, informal sample that also overlaps the logging error, so we’d treat it as a caution, not a benchmark.",
  },
  {
    type: "p",
    content: "The honest conclusion: there’s no universal benchmark yet. Your AI CTR could be above or below your overall CTR depending on your content. The only comparison that matters is your own.",
  },
  {
    type: "h2",
    content: "What the Report Can’t Tell You",
  },
  {
    type: "ul",
    content: [
      "Keywords. You see query groups at most, never individual queries or clicks per query.",
      "AI Overviews versus AI Mode. They’re combined.",
      "Position. There’s no average position for AI features.",
      "Other AI tools. ChatGPT, Gemini, and Perplexity aren’t included. Use prompt testing and your own referral data for those.",
      "Influence without a link. If an answer mentions your brand without linking, it won’t show up as an impression.",
      "Why. The report says what happened, not why. Interpretation still takes judgment.",
    ],
  },
  {
    type: "h2",
    content: "Common Misreadings",
  },
  {
    type: "ul",
    content: [
      "“AI impressions are traffic.” Impressions mean a link was shown, not that anyone visited.",
      "“Low AI CTR means we’re failing.” It may reflect informational pages that AI answers directly. Judge it against page type and business value.",
      "“Our AI CTR beat the average, so we’re winning.” There’s no agreed average, and Google’s 50% figure is per site.",
      "“Impression share is precise.” It’s a five-band range.",
      "“This covers all AI search.” It covers Google’s AI features only.",
      "“The numbers are final.” The data has an acknowledged anomaly, and the report itself is still changing.",
    ],
  },
  {
    type: "h2",
    content: "What to Do With the Data",
  },
  {
    type: "ul",
    content: [
      "Improve pages that are visible but not clicked. If a page earns many impressions but few clicks, ask what the AI answer already gives the reader and what your page offers that it can’t: original data, a calculator, local detail, a template, a real example, or the next step. Google’s guide says non-commodity content with first-hand experience matters most. Our [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) focus here.",
      "Protect pages where people must act. Service, pricing, booking, and tool pages tend to hold clicks. Keep them accurate and easy to use.",
      "Study your winners. Look at pages with consistently high AI impressions and CTR. What do they have in common: structure, depth, specificity, freshness?",
      "Fix topic gaps. Where impression share is low for a topic that matters, check whether you have a strong page on it, whether it’s indexed and eligible, and whether competitors answer it better. A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) and [technical SEO](https://www.rizingmetrics.com/services/technical-seo) review can rule out basic problems.",
      "Think before opting out. Google has said it’s testing a Search Console control that lets sites include or exclude their content from generative AI features, and that sites that opt out won’t get traffic or impressions from them. We’d only consider that with a clear business reason, and we’d check what’s available in your own account first.",
      "Don’t chase the report. There’s no special markup, llms.txt file, or trick that Google says is needed for AI features. Better content and a sound site are what its guidance supports.",
    ],
  },
  {
    type: "h2",
    content: "A Simple Monthly Report",
  },
  {
    type: "table",
    content: [
      ["Question", "Where to look", "Metric"],
      ["Are we visible in Google’s AI features?", "Generative AI report (Search)", "Impressions, by page"],
      ["Does it bring visits?", "Same report", "Clicks and CTR"],
      ["How does it compare with normal search?", "Performance report, same dates and search type", "AI CTR vs overall CTR"],
      ["Where are we missing?", "Insights report, query groups", "Impression share by topic"],
      ["Does it lead to business?", "Analytics and your CRM", "Leads, calls, bookings from AI-visible pages"],
      ["What about other AI tools?", "Manual prompt checks, referral data", "Mentions and referrals, treated as estimates"],
    ],
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "We’re a Maryland-based SEO and AI visibility agency working with businesses across the United States. At Rizing Metrics, we believe measurement should come before tactics: you can’t improve what you can’t read. Our [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization), [organic SEO](https://www.rizingmetrics.com/services/organic-seo-services), and [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) services use Search Console data like this to decide what to fix, publish, and protect. For local businesses, we pair it with Google Business Profile data through our [local SEO](https://www.rizingmetrics.com/services/local-seo) work.",
  },
  {
    type: "h3",
    content: "What we don’t do",
  },
  {
    type: "ul",
    content: [
      "We don’t promise AI Overview citations or any CTR.",
      "We don’t treat third-party AI tracker estimates as facts.",
      "We don’t make changes just because a chart dipped.",
      "We don’t claim results we can’t show.",
    ],
  },
  {
    type: "tip",
    content: "If you’d like help interpreting your own numbers, start with our [free AI audit](https://www.mygrowthos.ai/) or [book a free 15-minute consultation](https://www.rizingmetrics.com/contact). We’ll tell you plainly what we see.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is the Generative AI performance report in Search Console?",
    a: "It’s a report under Performance that shows how your site appears in Google Search’s generative AI features, AI Overviews and AI Mode. It launched in June 2026 with impressions and added clicks and CTR on December 1.",
  },
  {
    q: "Does Search Console now show clicks from AI Overviews and AI Mode?",
    a: "Yes. Google announced on December 1 that clicks and click-through rate appear alongside impressions for Search AI features. They’re combined, so you can’t split AI Overviews from AI Mode.",
  },
  {
    q: "Are AI clicks extra, on top of my normal clicks?",
    a: "No. Google says they’re already counted in the main Performance report, so the AI report shows a slice of your existing clicks.",
  },
  {
    q: "What is AI impression share?",
    a: "It’s the percentage of AI responses for a query group that included at least one link to your site, shown in five bands from 0–20% to 80–100% for groups with more than 100 impressions. It’s rolling out gradually.",
  },
  {
    q: "Why can’t I see individual queries?",
    a: "Google says AI searches are often one-of-a-kind, so it can’t show individual queries while meeting its privacy standards. It shows query groups instead.",
  },
  {
    q: "How is an AI impression counted?",
    a: "A link to your site has to be shown in an AI Overview or AI Mode. In AI Overviews, a link must be scrolled or expanded into view, and user-activated links count only after they’re activated, according to Google’s counting rules as reported.",
  },
  {
    q: "Why does my AI CTR look worse than my web CTR?",
    a: "It may be real, since informational pages that AI answers directly tend to earn fewer clicks. It could also reflect mismatched date ranges or search types, the November 9 to 11 logging error, or tracker-inflated impressions. Check those first.",
  },
  {
    q: "Does the report include ChatGPT or Perplexity?",
    a: "No. It covers Google Search’s AI features only. Use prompt testing and referral data to understand other tools.",
  },
  {
    q: "What’s a good AI click-through rate?",
    a: "There’s no agreed benchmark. Google says 50% of sites with daily AI impressions see a higher CTR from those features than from Search overall, while one early 10-site check found a much lower combined rate. Compare your own AI CTR with your own overall CTR.",
  },
  {
    q: "Can an agency help me interpret this?",
    a: "Yes. A good agency can set up a clean baseline, match comparisons correctly, spot data issues, and connect the numbers to leads and revenue. No one can guarantee AI citations or a specific CTR.",
  },
];
