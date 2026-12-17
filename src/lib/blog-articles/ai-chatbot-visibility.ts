import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "The first thing most business owners do when they hear about AI search is open ChatGPT and type their company name. Sometimes the answer is flattering. Sometimes it's wrong. Sometimes the tool has never heard of them. Then they ask again an hour later and get something different.",
  },
  {
    type: "p",
    content: "That experience points to the central challenge of AI chatbot visibility: it's real, it matters, and it's harder to measure than anything in traditional SEO. There's no rank tracker that gives you a clean number, and anyone who says otherwise is oversimplifying.",
  },
  {
    type: "p",
    content: "This guide explains how we approach measuring and improving AI chatbot visibility at Rizing Metrics. We cover what the research says about why results are so unstable, which metrics are worth tracking, how to run a prompt test you can trust, what differs between ChatGPT, Gemini, and Perplexity, and what actually moves the needle. We can't promise any tool will mention your business, and neither can anyone else. But you can measure honestly and improve steadily.",
  },
  {
    type: "image",
    content: [
      "/images/ai-chatbot-visibility.png",
      "A person taking notes on paper beside a laptop and phone that both show performance charts",
      "AI answers change from one run to the next, so visibility has to be measured over time.",
    ],
  },
  {
    type: "h2",
    content: "What Is AI Chatbot Visibility?",
  },
  {
    type: "p",
    content: "AI chatbot visibility is how often, how accurately, and in what context your business, brand, or content appears in answers from AI assistants such as ChatGPT, Gemini, and Perplexity. It includes three distinct things:",
  },
  {
    type: "ul",
    content: [
      "Mentions. Your brand is named in the answer, with or without a link.",
      "Citations. Your page is listed as a source the tool used.",
      "Description quality. What the tool says about you, and whether it's correct.",
    ],
  },
  {
    type: "p",
    content: "AI brand visibility is the wider idea: how consistently your brand shows up and is described across AI tools and the sources behind them. A business can be cited without being recommended, or mentioned with the wrong address. Tracking all three keeps you from fooling yourself.",
  },
  {
    type: "h2",
    content: "Why AI Visibility Is Hard to Measure",
  },
  {
    type: "p",
    content: "Before building a measurement plan, it helps to understand why the obvious approach fails.",
  },
  {
    type: "p",
    content: "SparkToro's study with Gumshoe.ai, which Rand Fishkin led, tested whether AI recommendations are consistent enough to measure. Using 2,961 prompts across ChatGPT, Claude, and Google's AI, spanning 12 categories, they found that [AI tools returned the same brand list less than 1% of the time](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/) across repeated runs of the same prompt. The order of brands varied even more. Search Engine Land's coverage summarized the takeaway: [position tracking in AI answers is mostly noise](https://searchengineland.com/ai-recommendation-lists-rarely-repeat-study-468076), though visibility measured carefully and at scale may still tell you something real.",
  },
  {
    type: "p",
    content: "That finding shapes everything else in this guide:",
  },
  {
    type: "ul",
    content: [
      "Don't track \"rankings\" in AI answers. There's no stable position to track.",
      "Track how often you appear across many runs. Frequency is a more stable signal than position, as the SparkToro research indicates.",
      "Treat single answers as anecdotes. One screenshot of a great or terrible response tells you very little.",
      "Be skeptical of precise scores. A tool that reports an exact \"AI rank\" deserves hard questions about method.",
    ],
  },
  {
    type: "p",
    content: "Other factors add variation: the user's location, the exact wording of the prompt, whether the tool is browsing the web at that moment, and which model version is running. All of this means AI chatbot visibility is a probability, not a position.",
  },
  {
    type: "h2",
    content: "The Metrics That Matter",
  },
  {
    type: "p",
    content: "We group metrics into three tiers: ones you can measure directly, ones you estimate through sampling, and ones that show business impact.",
  },
  {
    type: "h3",
    content: "Tier 1: Directly measurable",
  },
  {
    type: "table",
    content: [
      ["Metric", "Where to find it", "What it tells you"],
      ["AI referral traffic", "Your analytics (visits from chatgpt.com, perplexity.ai, gemini.google.com, and similar)", "How many people clicked through from an AI tool"],
      ["Search Console data", "Google Search Console, including generative AI reporting where available", "Impressions and clicks in Google's search and AI features"],
      ["Branded search growth", "Search Console", "Whether more people are looking for you by name"],
      ["Google Business Profile actions", "Business Profile dashboard", "Calls, directions, and website clicks (for local businesses)"],
      ["Leads and conversions", "Analytics and CRM", "Whether any of this produces customers"],
    ],
  },
  {
    type: "p",
    content: "Keep in mind that referral traffic undercounts influence. [Ahrefs reported](https://ahrefs.com/blog/ai-chatbot-traffic/) that AI chatbots sent about 0.28% of total web traffic across 74,752 websites in March 2026, and [SE Ranking's data](https://visible.seranking.com/?p=6553) showed a typical site getting 2 to 5 AI visits per 100 organic visits by September 2026. These are small numbers, and a customer who sees your name in an AI answer may later search for you on Google or call you directly, so your analytics credit another channel.",
  },
  {
    type: "h3",
    content: "Tier 2: Sampled estimates from prompt testing",
  },
  {
    type: "table",
    content: [
      ["Metric", "How to calculate", "Notes"],
      ["Mention rate", "Runs where you're named ÷ total runs", "The core visibility number"],
      ["Citation rate", "Runs where your site is cited ÷ total runs", "Shows whether you're used as a source"],
      ["Accuracy rate", "Runs with correct details ÷ runs where you appear", "Catches wrong addresses, services, or hours"],
      ["Share of voice", "Your mentions ÷ all brand mentions across runs", "Compares you to competitors"],
      ["Description pattern", "How you're characterized (qualitative)", "Reveals positioning and gaps"],
      ["Source map", "Which sites appear alongside you", "Shows where to build presence"],
    ],
  },
  {
    type: "h3",
    content: "Tier 3: Business impact",
  },
  {
    type: "ul",
    content: [
      "Calls, forms, and bookings that mention an AI assistant.",
      "A \"how did you hear about us?\" question with \"an AI assistant like ChatGPT\" as an option.",
      "Sales team notes on prospects who arrived already informed by an AI tool.",
    ],
  },
  {
    type: "p",
    content: "The Tier 3 signals are the most valuable and the least automated. Adding one question to your intake form often tells you more than any tracking dashboard.",
  },
  {
    type: "h2",
    content: "How to Run a Prompt Test You Can Trust",
  },
  {
    type: "p",
    content: "A sound prompt test is a small research project. This is the process we'd use.",
  },
  {
    type: "p",
    content: "Step 1: Build a prompt set. Write 15 to 30 prompts that reflect how customers actually ask. Mix these types:",
  },
  {
    type: "ul",
    content: [
      "Category prompts: \"Best [service] in [city]\" or \"Who should I hire for [problem]?\"",
      "Comparison prompts: \"[Your brand] vs. [competitor]\"",
      "Problem prompts: \"How do I fix [issue]?\" or \"What should I look for in a [provider]?\"",
      "Brand prompts: \"What is [your business] known for?\" and \"Is [your business] reputable?\"",
    ],
  },
  {
    type: "p",
    content: "Pull the wording from sales calls, support emails, reviews, and Search Console queries. If you only test prompts that happen to name you, you'll learn nothing about discovery.",
  },
  {
    type: "p",
    content: "Step 2: Run each prompt multiple times. Because answers vary, one run per prompt is not enough. Run each prompt several times, on different days, and, if you serve different areas, from relevant locations. More runs produce steadier averages.",
  },
  {
    type: "p",
    content: "Step 3: Use consistent conditions. Note whether you were logged in, whether web browsing was on, which model was selected, and your location. Changing conditions mid-test makes results incomparable.",
  },
  {
    type: "p",
    content: "Step 4: Log everything. Use a simple sheet with these columns:",
  },
  {
    type: "table",
    content: [
      ["Date", "Platform", "Prompt", "Mentioned?", "Cited?", "Details correct?", "Competitors named", "Sources shown"],
    ],
  },
  {
    type: "p",
    content: "Step 5: Calculate rates, not impressions. Report mention rate, citation rate, and accuracy rate by platform and by prompt type. Compare month to month, not run to run.",
  },
  {
    type: "p",
    content: "Step 6: Investigate the misses. For every wrong or missing answer, trace the cause. Which source did the tool rely on? Is your information inconsistent across sites? Is your content absent for that question? The misses are your to-do list.",
  },
  {
    type: "p",
    content: "Be honest about what this produces: an estimate with a margin of error, not a measurement. Say so in any report you share.",
  },
  {
    type: "h2",
    content: "What Differs Across ChatGPT, Gemini, and Perplexity",
  },
  {
    type: "p",
    content: "The tools retrieve information differently, so we track them separately instead of blending them into one number.",
  },
  {
    type: "p",
    content: "ChatGPT. OpenAI hasn't published how it selects local or brand recommendations. Research gives clues. BrightLocal's [study of ChatGPT search sources](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/) ran 800 local searches and found 58% of sources were business websites, 27% were business mentions, and 15% were directories. AirOps found that [retrieval rank strongly predicted citation](https://www.airops.com/research/the-fan-out-effect-what-happens-between-a-query-and-a-citation) in ChatGPT, with top-ranked results far more likely to be cited than those lower down.",
  },
  {
    type: "p",
    content: "Gemini. Google owns the data behind much of what Gemini can draw on. Google's [guide to generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says its AI features in Search are rooted in its core ranking and quality systems, which makes your Search presence and Google Business Profile the natural foundation. Google hasn't published how the Gemini app chooses businesses, so we don't claim to know.",
  },
  {
    type: "p",
    content: "Perplexity. Perplexity describes two agents in its crawler documentation: PerplexityBot, which surfaces and links websites in its results, and Perplexity-User, which fetches pages in response to a user's question. Perplexity recommends allowing PerplexityBot in robots.txt. It shows its sources prominently, so source tracking is easiest here.",
  },
  {
    type: "p",
    content: "Because each tool has its own behavior, a win in one doesn't transfer automatically. Our guide to how to rank in Perplexity and Gemini covers the local angle in more detail.",
  },
  {
    type: "h2",
    content: "How to Improve AI Chatbot Visibility",
  },
  {
    type: "p",
    content: "Measurement tells you where you stand. These are the levers that, in our experience and in the research, tend to move it.",
  },
  {
    type: "h3",
    content: "1. Fix crawl access first",
  },
  {
    type: "p",
    content: "If a tool's crawler can't reach your site, nothing else matters. Check robots.txt, your CDN, and firewall or bot-protection settings, and allow the crawlers you want to be cited by. Keep key content in readable page text. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) reviews begin here.",
  },
  {
    type: "h3",
    content: "2. Build pages that answer real questions",
  },
  {
    type: "p",
    content: "AI tools pull from pages that answer a question clearly. Lead sections with direct answers, use descriptive headings, keep pages focused, and add original information only your business can provide. We explain the page-level details in our AI content optimization checklist, and the planning side in our guide to building a full-funnel AI content strategy.",
  },
  {
    type: "h3",
    content: "3. Make your business facts consistent everywhere",
  },
  {
    type: "p",
    content: "Name, address, phone, services, hours, and descriptions should match across your website, Google Business Profile, directories, and social profiles. Conflicting information is a common reason a tool describes a business wrongly or leaves it out. This is a core part of improving AI brand visibility, and it's the cheapest fix on the list.",
  },
  {
    type: "h3",
    content: "4. Strengthen your third-party footprint",
  },
  {
    type: "p",
    content: "AI tools don't rely on your site alone. They draw on reviews, directories, press coverage, and mentions on other sites. Earn those honestly: ask customers for detailed reviews, pursue relevant press and industry mentions, and claim the directories that matter in your field. Google's guide notes that inauthentic mentions aren't helpful, so the aim is to be worth mentioning. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) work is built on this idea.",
  },
  {
    type: "h3",
    content: "5. Clarify your entity",
  },
  {
    type: "p",
    content: "AI systems work better when they can tell exactly who you are: what your business does, where it operates, who runs it, and how it relates to other things. Use a clear About page, consistent naming, real author and team pages, and accurate structured data where it matches visible content. Google says no special markup is required for its AI features, so treat structured data as a way of stating facts clearly, not as a shortcut.",
  },
  {
    type: "h3",
    content: "6. Keep everything current",
  },
  {
    type: "p",
    content: "Outdated pricing, discontinued services, and stale statistics create the inaccuracies you're trying to catch. Review key pages on a schedule.",
  },
  {
    type: "h2",
    content: "ChatGPT Visibility Optimization: A Practical Approach",
  },
  {
    type: "p",
    content: "ChatGPT visibility optimization is the part of this work that gets the most attention, so we'll be direct about it. OpenAI hasn't published its selection criteria, and there is no confirmed method that guarantees a mention. What we can do is stack the evidence:",
  },
  {
    type: "ul",
    content: [
      "Be easy to retrieve. Since retrieval rank predicted citation in AirOps' data, strong traditional SEO for the queries ChatGPT searches on your behalf is a reasonable priority. ChatGPT often issues related searches, so cover the follow-up questions around your topic.",
      "Match the question. The AirOps study covered by [Search Engine Land](https://searchengineland.com/chatgpt-citations-ranking-precision-length-study-474538) found cited pages tended to use headings that closely matched the query and stayed tightly focused.",
      "Put the key point early. Kevin Indig's analysis for Search Engine Journal found [44.2% of ChatGPT citations came from the first 30% of text](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/).",
      "Be present on the sources it draws from. For local and service businesses, that means your own website plus consistent listings, reviews, and mentions. Our guide to AI search presence optimization for local and service-area businesses goes deeper.",
      "Monitor and correct. If ChatGPT states something wrong, find the source of the error and fix it there. You can't edit the model's answer, but you can fix what it reads.",
    ],
  },
  {
    type: "p",
    content: "None of this is a guarantee. These are correlations from published studies, applied cautiously.",
  },
  {
    type: "h2",
    content: "How to Evaluate AI Visibility Tools",
  },
  {
    type: "p",
    content: "Many tools now sell AI visibility tracking. Given the volatility the SparkToro research documents, we'd ask any vendor these questions before paying:",
  },
  {
    type: "ul",
    content: [
      "How many times is each prompt run, and over what period? Single runs are anecdotes.",
      "Does the tool report rankings or frequencies? Treat precise \"AI rank\" scores skeptically.",
      "Is the methodology public? You should be able to review how prompts, locations, and models are handled.",
      "Does it reflect real customer prompts? Synthetic prompts may not match how your buyers ask.",
      "Does it connect to outcomes? A visibility number with no link to leads or revenue is hard to act on.",
    ],
  },
  {
    type: "p",
    content: "For many small businesses, a disciplined manual test plus analytics and customer feedback is enough to start.",
  },
  {
    type: "h2",
    content: "A Simple Reporting Rhythm",
  },
  {
    type: "p",
    content: "Visibility changes slowly and noisily, so we'd avoid daily checks. A rhythm that works for most businesses:",
  },
  {
    type: "ul",
    content: [
      "Monthly: Run the prompt set, update mention, citation, and accuracy rates, and review referral traffic and conversions.",
      "Quarterly: Compare trends, review the source map, update the prompt set, and decide what to build next.",
      "Whenever facts change: Re-check how AI tools describe you after changing services, locations, or branding.",
    ],
  },
  {
    type: "p",
    content: "Report ranges and direction, not false precision. \"Our mention rate on category prompts rose from roughly one in five runs to roughly one in three\" is an honest statement. \"We rank number two in ChatGPT\" is not.",
  },
  {
    type: "h2",
    content: "Common Mistakes in Measuring and Improving AI Visibility",
  },
  {
    type: "ul",
    content: [
      "Tracking position. The research says it's mostly noise.",
      "Trusting one answer. Always sample repeatedly.",
      "Testing only branded prompts. Discovery happens on prompts that don't name you.",
      "Ignoring accuracy. Being mentioned with wrong details can cost you customers.",
      "Treating all platforms as one. Track ChatGPT, Gemini, and Perplexity separately.",
      "Chasing hacks. Special files and hidden markup aren't required by Google for its AI features, and effort is better spent on the fundamentals.",
      "Skipping the basics. Crawl access, content quality, and consistent information outweigh any tactic.",
      "Expecting guarantees. No one controls what AI tools say.",
    ],
  },
  {
    type: "h2",
    content: "What We Expect for 2027",
  },
  {
    type: "p",
    content: "This is our own outlook, not a statistic. We expect AI tools to keep changing how they retrieve and present sources, so any measurement approach should be built to adapt. We expect frequency-based metrics and customer-reported attribution to stay more reliable than position tracking. And we expect accurate, consistent, well-sourced information to keep mattering regardless of which tool is leading. Building on those foundations is the safest long-term bet.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe AI chatbot visibility should be measured honestly and improved through genuine, durable work. Our approach focuses on building a clear picture of how AI tools describe your business today, fixing what's blocking or distorting it, and then building the content and reputation that earn more consistent mentions.",
  },
  {
    type: "p",
    content: "Depending on your needs, we can help with:",
  },
  {
    type: "ul",
    content: [
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) to check crawl access, content gaps, and inconsistent information.",
      "[AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) to improve how AI tools understand and describe your business.",
      "[SEO content services](https://www.rizingmetrics.com/services/seo-content-services) for pages built around real customer questions.",
      "[Local SEO](https://www.rizingmetrics.com/services/local-seo) and [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) to strengthen the listings, reviews, and mentions AI tools rely on.",
    ],
  },
  {
    type: "p",
    content: "Curious how ChatGPT, Gemini, and Perplexity describe your business right now? Try our free AI audit, or contact us to talk through a measurement and improvement plan. We'll give you a straight answer about where you stand.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is AI chatbot visibility?",
    a: "AI chatbot visibility is how often, how accurately, and in what context your business or content appears in answers from AI assistants such as ChatGPT, Gemini, and Perplexity. It covers mentions, citations, and how you're described.",
  },
  {
    q: "How do I measure AI chatbot visibility?",
    a: "Combine direct data, such as AI referral traffic, Search Console, and conversions, with sampled prompt testing. Run a set of realistic prompts repeatedly across each platform and calculate mention rate, citation rate, and accuracy rate over time.",
  },
  {
    q: "Can I track my ranking in ChatGPT?",
    a: "Not reliably. SparkToro's research found AI tools returned the same brand list less than 1% of the time across repeated runs of a prompt, and the order varied even more. Frequency of appearance across many runs is a steadier signal than position.",
  },
  {
    q: "What is ChatGPT visibility optimization?",
    a: "It's the work of improving how often and how accurately ChatGPT mentions or cites your business. OpenAI hasn't published its selection criteria, so the work centers on being easy to retrieve, publishing focused and useful pages, keeping business information consistent, and earning third-party mentions.",
  },
  {
    q: "What is AI brand visibility?",
    a: "AI brand visibility is how consistently and accurately your brand appears and is described across AI tools and the sources they rely on. It includes mentions, citations, descriptions, and the third-party sites that confirm who you are.",
  },
  {
    q: "How many prompts should I test?",
    a: "A starting set of 15 to 30 realistic prompts, each run several times over multiple days, gives a more useful picture than a handful of one-off checks. More runs produce steadier averages.",
  },
  {
    q: "Why does ChatGPT give different answers each time?",
    a: "These tools generate answers probabilistically, and results can change with wording, location, browsing behavior, and model version. That's why we recommend sampling repeatedly and tracking rates, not single outputs.",
  },
  {
    q: "Do I need separate strategies for ChatGPT, Gemini, and Perplexity?",
    a: "The fundamentals are shared: accessible pages, useful content, consistent information, and credible mentions. But the tools retrieve information differently, so measure each one separately and don't assume results carry over.",
  },
  {
    q: "How can I fix wrong information AI tools say about my business?",
    a: "Find where the wrong detail originates, such as an old directory listing, a stale page, or conflicting profiles, and correct it at the source. You can't edit an AI's answer directly, but you can fix what it reads.",
  },
  {
    q: "How long does it take to improve AI chatbot visibility?",
    a: "There's no reliable timeline. Fixing crawl access and inconsistent listings can show effects in weeks, while content, reviews, and authority take months. Track monthly and look for trends.",
  },
  {
    q: "Are AI visibility tools worth paying for?",
    a: "Sometimes, for monitoring at scale, but check their methodology. Ask how many runs they sample, whether they report rankings or frequencies, and whether results connect to leads. Many small businesses can start with manual testing and analytics.",
  },
  {
    q: "Can an SEO agency help with AI chatbot visibility?",
    a: "An agency can strengthen the foundations and set up honest measurement. It can't guarantee that any AI tool will mention you, and you should be cautious of anyone who promises specific placements.",
  },
];
