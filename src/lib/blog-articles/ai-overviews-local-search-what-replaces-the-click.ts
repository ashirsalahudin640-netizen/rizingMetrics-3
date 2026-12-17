import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "You’ve probably seen the statistic: AI Overviews appear on 68% of local searches. It’s a real number from a credible study, and it’s also one of the most misunderstood figures in local SEO. Read one way, it says the map pack is dying. Read another way, it says almost nothing about the searches that bring in most of your calls.",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we help local businesses with both traditional SEO and AI visibility, and we hear this question constantly: if Google answers more questions on the results page, where do the customers go? This guide explains what the 68% figure actually measures, where it stops applying, and what is quietly replacing the click: calls, taps, verification searches, third-party profiles, and, increasingly, actions completed inside AI tools. We’ll mark what’s published research, what the companies behind it have said, and what is our own judgment.",
  },
  {
    type: "h2",
    content: "What the 68% Really Means",
  },
  {
    type: "p",
    content: "The figure comes from [Whitespark’s study](https://whitespark.ca/blog/case-study-the-prevalence-of-ai-overviews-in-local-search/), published May 12, 2025. Whitespark manually ran 540 queries in three cities (Houston, Phoenix, and Denver) across six industries: plumbers, personal injury lawyers, dentists, optometrists, medical clinics, and real estate agents. Averaged across all queries, AI Overviews appeared on 68% and the traditional local pack on 39%. Search Engine Journal [revisited the finding in July 2026](https://www.searchenginejournal.com/ai-overviews-now-answer-most-local-searches-how-to-get-your-business-cited/580757/), which is why it’s circulating again.",
  },
  {
    type: "p",
    content: "The average hides a sharp split by query type:",
  },
  {
    type: "table",
    content: [
      ["Query type", "Example", "AI Overview", "Local pack"],
      ["Local intent", "“optometrists in Phoenix”", "15%", "93%"],
      ["Informational", "“how long does an eye exam take in Phoenix”", "92%", "6%"],
      ["Hybrid", "“average cost of dental implants in Phoenix”", "97%", "17%"],
      ["All queries (average)", "", "68%", "39%"],
    ],
  },
  {
    type: "p",
    content: "Source: Whitespark, May 2025.",
  },
  {
    type: "p",
    content: "So the 68% is mostly informational and hybrid questions pulling the average up. For the simple searches where someone wants a provider now, the map pack still dominated.",
  },
  {
    type: "image",
    content: [
      "/images/ai-overviews-local-search-what-replaces-the-click-2.jpg",
      "A smartphone lying on a pale surface with the word shop on its screen",
      "Customers decide on their phones, and for local-intent searches the decision still runs through the map pack.",
    ],
  },
  {
    type: "p",
    content: "A newer dataset points the same way. BrightEdge’s [November 2026 analysis](https://www.brightedge.com/resources/weekly-ai-search-insights/local-seo-map-pack-ai-search-citations) of its tracked keywords (U.S. desktop, collected in October 2026 from one fixed location) found an AI Overview on 13.9% of near-me keywords, 13.9% of hotel keywords, and 16.6% of local-service keywords, while the local 3-pack appeared on 94.6%, 99.3%, and 93.0% of the same groups. Keywords with a city name but no clear intent to hire were different: 84.2% carried an AI Overview with no pack. BrightEdge’s own explanation is that studies reporting high AI Overview coverage for local are usually counting informational queries.",
  },
  {
    type: "p",
    content: "Two limits to keep in mind. Whitespark’s study is from early 2025, used manual collection in three cities, and covered six industries. BrightEdge’s figures come from a tracked keyword set, not all searches, and count which features appeared, not clicks. Google’s results change, so treat both as snapshots.",
  },
  {
    type: "p",
    content: "The honest takeaway: both numbers are true. Your exposure depends on your query mix. A plumber whose revenue comes from “emergency plumber near me” lives mostly in pack territory. A dental practice that wants traffic from “how much do implants cost in Phoenix” lives in AI Overview territory.",
  },
  {
    type: "h2",
    content: "Where the Click Goes: Five Things That Replace It",
  },
  {
    type: "p",
    content: "Clicks are falling on queries where AI answers appear. Pew Research Center [found](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) that people clicked a traditional result in 8% of visits when an AI summary appeared, compared with 15% when none did. But a lost click isn’t always a lost customer. Here’s where the value is moving.",
  },
  {
    type: "h3",
    content: "1. The call, the tap, and the directions request",
  },
  {
    type: "p",
    content: "When the pack appears, the customer often never needs your website. They tap to call, request directions, or open your profile. On local-intent searches, which the data shows the pack still dominates, that’s the main conversion path. Your Google Business Profile is the landing page. This is why we treat calls and direction requests as primary results, not as a side effect of traffic. Our [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) work focuses here.",
  },
  {
    type: "h3",
    content: "2. The verification search",
  },
  {
    type: "p",
    content: "AI tools often introduce a business, and then the customer checks it. BrightLocal research, [reported by EMARKETER](https://www.emarketer.com/content/shoppers-use-ai-find-local-businesses--then-double-check-on-google), found 75% of consumers who used AI to find a local business checked Google or Maps before contacting it. Yext’s [2026 consumer survey](https://www.yext.com/resources/consumer-search-behaviors-findings) of 1,120 U.S. adults found nearly every AI user still verifies. In practice, the click you’re missing may reappear as a branded search or a profile view later. That’s why we’d watch branded impressions in Search Console and profile views alongside clicks.",
  },
  {
    type: "h3",
    content: "3. The citation as an impression",
  },
  {
    type: "p",
    content: "Being named in an AI answer builds familiarity even when nobody clicks. Seer Interactive’s [April 2026 study](https://seerinteractive.com/insights/aio-impact-on-google-ctr-2026-update) found brands cited in an AI Overview earned roughly double the organic clicks per impression of brands that weren’t. Stronger brands may simply be cited more, so we treat that as a correlation, not a recipe. But it supports the idea that being present in the answer matters.",
  },
  {
    type: "h3",
    content: "4. The third-party profile becomes your storefront",
  },
  {
    type: "p",
    content: "For some categories, AI tools lean on other platforms more than on your site. BrightEdge found ChatGPT’s restaurant citations went mostly to review and booking platforms (TripAdvisor 24.6%, OpenTable 19.6%, Yelp 15.5%), and Google AI Mode’s restaurant citations went 70.2% to google.com. Those prompt groups aren’t limited to local-intent queries, so the figures describe categories, not local searches alone. Still, the lesson holds: the customer’s first look at your business may be your Yelp page, your Google profile, or your listing on an industry platform. BrightEdge also notes OpenAI introduced Businesses in ChatGPT on November 10, 2026, including a claimable Business Hub profile for eligible businesses. Eligibility varies, and claiming a profile doesn’t guarantee recommendations, so check OpenAI’s current rules.",
  },
  {
    type: "h3",
    content: "5. The action completed inside the AI tool",
  },
  {
    type: "p",
    content: "The newest replacement is no click at all, because the booking happens inside Google. In May 2026, Google [said](https://blog.google/products-and-platforms/products/shopping/shopping-updates-google-marketing-live/) people would soon be able to book hotels from AI Mode and order food delivery from a conversation in Google Maps. BrightEdge reports ChatGPT’s Business Agents are currently available to eligible U.S. ecommerce and online service businesses. These apply to a limited set of categories today, but it’s the direction worth preparing for: accurate hours, working booking links, and clear service details.",
  },
  {
    type: "h2",
    content: "What We’d Do About It",
  },
  {
    type: "h3",
    content: "Sort your queries by intent first",
  },
  {
    type: "p",
    content: "List the searches that matter to your business and split them into three groups: local-intent (“plumber near me”), informational (“why is my water heater leaking”), and hybrid (“water heater replacement cost in Phoenix”). Each behaves differently, and a blended number hides that.",
  },
  {
    type: "h3",
    content: "Keep winning the pack for local intent",
  },
  {
    type: "p",
    content: "The data says this is still where the calls are. Verify your primary category, keep hours current, build a steady flow of genuine reviews, and make sure your website backs up your profile. Our [local SEO](https://www.rizingmetrics.com/services/local-seo) service covers these fundamentals.",
  },
  {
    type: "h3",
    content: "Answer the questions AI tools are answering",
  },
  {
    type: "p",
    content: "For informational and hybrid queries, where Whitespark found AI Overviews on 92% to 97% of results, the goal is to be a source worth citing and to earn the visit when someone wants more. Publish honest cost and process pages with realistic ranges and the factors that move the price, real FAQs, and local specifics. Google’s guide to [generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says non-commodity content with real experience matters most, and that no special markup or llms.txt file is needed. Our [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) work focus on this.",
  },
  {
    type: "h3",
    content: "Make the next step effortless",
  },
  {
    type: "p",
    content: "If more customers decide before they reach your site, your profile and landing pages need to convert immediately. Put click-to-call and booking links where they’re easy to find, keep hours and service details accurate, and show pricing guidance and proof such as reviews and real project photos.",
  },
  {
    type: "h3",
    content: "Own your third-party profiles",
  },
  {
    type: "p",
    content: "Claim and complete your profiles on the platforms your category uses: Google, Yelp, and where relevant TripAdvisor, OpenTable, or industry directories. Keep names, hours, and descriptions consistent. If Business Hub is open to your business, claim it.",
  },
  {
    type: "h3",
    content: "Build brand demand",
  },
  {
    type: "p",
    content: "Customers who see your name and then search for it become branded traffic. Local press, community involvement, and reviews all help. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) work focuses on mentions a real person would respect.",
  },
  {
    type: "h2",
    content: "A New Scoreboard",
  },
  {
    type: "table",
    content: [
      ["Old metric", "What to track now"],
      ["Rank for “service + city”", "Visibility by intent group: pack for local, citations for informational"],
      ["Website sessions", "Calls, direction requests, bookings, and form fills"],
      ["Clicks from search", "Branded search impressions and profile views"],
      ["One ranking report", "Monthly AI prompt checks across tools, repeated several times"],
      ["Organic traffic", "Search Console’s [generative AI performance report](https://support.google.com/webmasters/answer/16984139) plus conversions"],
    ],
  },
  {
    type: "p",
    content: "AI visibility numbers from third-party tools are estimates. Search Console, Google Business Profile reports, and your own call and booking data are the facts.",
  },
  {
    type: "h2",
    content: "Mistakes to Avoid",
  },
  {
    type: "ul",
    content: [
      "Reading 68% as universal. It averages very different query types.",
      "Abandoning local pack work. On local-intent searches, the pack is still where most of the action is.",
      "Publishing thin cost pages. A page with a vague price and no explanation won’t earn citations or trust.",
      "Chasing hacks. Fake reviews, hidden text, and AI-manipulation tricks risk your profile and rankings.",
      "Judging success by clicks alone. Calls, bookings, and branded searches carry value that traffic reports miss.",
      "Expecting guarantees. No one can promise an AI citation or a pack position.",
    ],
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "We’re a Maryland-based SEO and AI visibility agency working with local businesses in Southern Maryland and across the United States. At Rizing Metrics, we believe the goal isn’t to chase every new surface. It’s to make your business easy to find, easy to trust, and easy to contact wherever customers look. Our [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization), [local SEO](https://www.rizingmetrics.com/services/local-seo), [technical SEO](https://www.rizingmetrics.com/services/technical-seo), and [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) services work together to cover your profile, your site, and your measurement.",
  },
  {
    type: "h3",
    content: "What we don’t do",
  },
  {
    type: "ul",
    content: [
      "We don’t guarantee AI Overview citations, pack positions, or traffic.",
      "We don’t write, buy, or incentivize reviews.",
      "We don’t use hidden text or tricks to manipulate AI answers.",
      "We don’t claim results we can’t show.",
    ],
  },
  {
    type: "tip",
    content: "If you’d like to see where you stand, start with our [free AI audit](https://www.mygrowthos.ai/) or [book a free 15-minute consultation](https://www.rizingmetrics.com/contact). We’ll tell you plainly what we’d fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "Do AI Overviews really appear on 68% of local searches?",
    a: "In Whitespark’s May 2025 study of 540 queries in three cities, AI Overviews appeared on 68% of local-business queries on average. But that average covers three query types: 15% for simple local-intent queries, 92% for informational, and 97% for hybrid. It isn’t a rate for every local search.",
  },
  {
    q: "Do AI Overviews show on “near me” searches?",
    a: "Rarely. BrightEdge’s October 2026 tracked keywords showed an AI Overview on 13.9% of near-me keywords, while the local 3-pack appeared on 94.6%.",
  },
  {
    q: "Is the local pack going away?",
    a: "Not on the evidence we’ve seen. For local-intent keywords, the pack still appeared on 93% to 99% in BrightEdge’s data, and on 93% in Whitespark’s. It matters more on some queries than others.",
  },
  {
    q: "Which local searches trigger AI Overviews most?",
    a: "Informational and hybrid questions, such as cost, process, and “how long” queries. Whitespark found AI Overviews on 92% of informational and 97% of hybrid local queries.",
  },
  {
    q: "Are clicks dropping for local businesses?",
    a: "Where AI summaries appear, clicks on traditional results fall. Pew found 8% of visits included a click versus 15% without a summary. For local-intent searches, calls and direction requests often replace the website visit.",
  },
  {
    q: "What replaces the click?",
    a: "Calls, direction requests, and bookings from your profile; verification searches on Google and Maps; citations that build brand recognition; visits to third-party profiles; and, in some categories, actions completed inside AI tools.",
  },
  {
    q: "Should I publish cost and pricing pages?",
    a: "Often, yes. Hybrid queries trigger AI Overviews most often, and honest ranges with the factors that affect price are useful to customers. Avoid vague or inflated pages, and don’t expect a guarantee.",
  },
  {
    q: "Do I need special schema or an llms.txt file for AI Overviews?",
    a: "Google says no special markup or llms.txt file is needed for its AI features. Accurate profiles, helpful content, and a technically sound site are what the guidance supports.",
  },
  {
    q: "How do I measure AI visibility for a local business?",
    a: "Use Search Console’s generative AI performance report, Google Business Profile reports, and your call and booking data. Third-party AI tracking tools can add context, but their numbers are estimates.",
  },
  {
    q: "Can an agency guarantee AI Overview citations?",
    a: "No. Google’s systems change and aren’t fully documented. A good agency improves what you control and measures results honestly.",
  },
];
