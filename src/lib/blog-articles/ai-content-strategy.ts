import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Most content plans we review were built around one question: what do people type into Google? That still matters. But buyers now also ask ChatGPT, Gemini, Perplexity, and Google's AI Mode, and those tools summarize, compare, and recommend before anyone visits a website.",
  },
  {
    type: "p",
    content: "That changes what content has to do. A single blog post aimed at a single keyword no longer covers it. Your content has to be findable early, trustworthy in the middle, and decisive at the end, and it has to make sense to both people and the systems that retrieve and summarize it.",
  },
  {
    type: "p",
    content: "This guide explains how we think about building an AI content strategy that works across the whole funnel. We cover what Google has said, what the data shows about AI search visibility, how to plan content for each stage, and how to measure the result. We don't promise any tactic will get you cited. No one controls that. But a sound strategy improves your odds, and it also improves your content for the humans who read it.",
  },
  {
    type: "image",
    content: [
      "/images/ai-content-strategy.png",
      "A marketing team around a table covered with strategy documents, charts and a content calendar",
      "A full-funnel plan maps each stage of the buyer's journey to content that serves it.",
    ],
  },
  {
    type: "h2",
    content: "What Is an AI Content Strategy?",
  },
  {
    type: "p",
    content: "An AI content strategy is a plan for creating, organizing, and maintaining content so your business can be found, understood, and chosen across traditional search and AI-powered search. The phrase gets used two ways, and it's worth separating them:",
  },
  {
    type: "ul",
    content: [
      "Content for AI search. Planning content so it can be retrieved, cited, and accurately described by AI answer tools.",
      "Content made with AI. Using AI tools in your own research, drafting, and editing workflow.",
    ],
  },
  {
    type: "p",
    content: "A good plan addresses both, but the first is the strategic question. The second is a production question, and we cover it later.",
  },
  {
    type: "h2",
    content: "Why a Full-Funnel Approach Matters for AI Search Visibility",
  },
  {
    type: "p",
    content: "AI search marketing is the practice of earning visibility, mentions, and traffic from AI-driven search experiences. The early data suggests it behaves differently from classic organic search, and that's the case for planning by funnel stage.",
  },
  {
    type: "p",
    content: "AI answers reduce clicks at the top of the funnel. A [Pew Research Center study](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) of 900 U.S. adults found that users clicked a traditional result in about 8% of visits that included an AI summary, versus about 15% without one. Clicks on links inside the summary were rare, around 1%. Informational content alone may earn fewer visits than it used to.",
  },
  {
    type: "p",
    content: "AI-referred visitors still arrive in small numbers. An [Ahrefs analysis](https://ahrefs.com/blog/ai-chatbot-traffic/) of 74,752 websites found AI chatbots sent about 0.28% of total web traffic in March 2026. Adoption is spreading, though. [SE Ranking's study](https://visible.seranking.com/?p=6553) found 79.2% of the websites it tracked received some AI traffic by September 2026, up from 39.7% in January 2025, with a typical site getting 2 to 5 AI visits per 100 organic visits.",
  },
  {
    type: "p",
    content: "Those visitors tend to be closer to a decision. [Microsoft Clarity's analysis](https://clarity.microsoft.com/blog/ai-traffic-converts-at-3x-the-rate-of-other-channels-study/) reported that AI-referred traffic converted at roughly three times the rate of other channels. Figures like this vary by site and study, so treat them as directional.",
  },
  {
    type: "p",
    content: "Put those together and you get a clear planning principle. Awareness-stage content may be summarized without a click, while the visitors who do arrive are often further along. A strategy that only chases top-of-funnel traffic will under-deliver, and one that ignores the top may never get your brand into the conversation. You need both.",
  },
  {
    type: "h2",
    content: "What Google Has Confirmed (and What It Hasn't)",
  },
  {
    type: "p",
    content: "Before building anything, it helps to know the ground rules. Google's [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), published May 15, 2026, says the best practices for SEO remain relevant because its generative AI features are rooted in its core ranking and quality systems. It also says that creating content people find unique, compelling, and useful will likely influence your presence in generative AI search over the long run more than any other suggestion in the guide.",
  },
  {
    type: "p",
    content: "The guide also says you don't need special schema, AI-specific text files, or content chunked for machines in order to appear in Google's AI features. Read [Google's description of AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) as well, since it covers how pages become eligible.",
  },
  {
    type: "p",
    content: "That gives us the foundation for our AI content strategy: original, useful content on a technically sound site, planned around real customer questions. Everything else in this guide builds on that.",
  },
  {
    type: "h2",
    content: "The Four Layers of a Full-Funnel AI Content Strategy",
  },
  {
    type: "p",
    content: "We plan content in four layers. The stages are familiar, but what each one has to accomplish in AI search is different.",
  },
  {
    type: "table",
    content: [
      ["Funnel stage", "Customer question", "Content goal", "Typical formats"],
      ["Awareness", "\"What is this problem? What are my options?\"", "Be a credible, citable source", "Explainers, definitions, original data, guides"],
      ["Consideration", "\"Which approach or provider fits me?\"", "Help people compare and evaluate", "Comparisons, cost guides, case-based content, buyer checklists"],
      ["Decision", "\"Why you? Can I trust you?\"", "Remove doubt and make acting easy", "Service pages, location pages, reviews, pricing context, FAQs"],
      ["Retention and advocacy", "\"Is this working? What next?\"", "Earn repeat business and mentions", "Onboarding content, updates, resources, review requests"],
    ],
  },
  {
    type: "h3",
    content: "Layer 1: Awareness content that earns citations",
  },
  {
    type: "p",
    content: "At this stage, people ask broad questions: What is AI search visibility? How does local SEO work? Why did my traffic drop? AI tools answer many of these questions directly, which is why the content that gets cited here needs something a summary can't replace.",
  },
  {
    type: "p",
    content: "Google's guide describes this as non-commodity content: material that goes beyond common knowledge anyone could have written. For a business, that means:",
  },
  {
    type: "ul",
    content: [
      "First-hand experience. What you've seen across real projects, described without naming clients or inventing results.",
      "Original data. Even small datasets count: a survey of your customers, a review of your own site analytics, or a pricing range from your own proposals.",
      "A clear point of view. Say what you think and why. Summaries of the top five search results give an AI tool no reason to prefer yours.",
      "Direct definitions. Define the key term plainly, then go deeper. This helps readers first, and it makes your page easier to understand.",
    ],
  },
  {
    type: "p",
    content: "If you only have capacity for one thing at this stage, make it original information. It is the hardest layer to fake and the one Google's own guidance emphasizes.",
  },
  {
    type: "h3",
    content: "Layer 2: Consideration content that helps people choose",
  },
  {
    type: "p",
    content: "Here the customer knows the problem and is comparing approaches. AI tools are frequently asked comparison and \"best way to\" questions at this stage, so the content that serves it has to be specific and honest. What works:",
  },
  {
    type: "ul",
    content: [
      "Comparison pages with real criteria, such as cost, timeline, effort, and who each option suits. A page that says \"it depends, and here is what it depends on\" is more useful than one that declares a winner without evidence.",
      "Cost and pricing explainers. People ask AI tools about price constantly. Pages that state ranges, name the factors that move them, and cite their sources serve these questions well.",
      "Process explanations. What happens in week one, what you need from the customer, and what can go wrong.",
      "Buyer checklists covering what to ask before hiring, and what red flags look like.",
    ],
  },
  {
    type: "p",
    content: "The principle is to answer the question you'd want answered if you were the buyer, including the parts that don't flatter you. That kind of candor is what makes a page worth citing.",
  },
  {
    type: "h3",
    content: "Layer 3: Decision content that proves you're the right choice",
  },
  {
    type: "p",
    content: "By the decision stage, the customer is asking: Can I trust this company, and what do I do next? For local and service businesses, a lot of this evidence lives outside your own website.",
  },
  {
    type: "ul",
    content: [
      "Service and location pages with real detail: what the job involves, areas served, who does the work, and real project examples.",
      "Consistent business information. Name, address, phone, hours, and services should match across your site, Google Business Profile, and directories. Inconsistency makes it harder for any system to describe you accurately.",
      "Reviews. Specific reviews that mention services and locations give both people and AI tools useful context. Ask honestly and respond to every one.",
      "Clear next steps. A visible phone number, a simple form, and a plain explanation of what happens after contact.",
    ],
  },
  {
    type: "p",
    content: "This is also where our [local SEO and Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) work sits, because accurate profiles and listings serve traditional local search and AI answers at once.",
  },
  {
    type: "h3",
    content: "Layer 4: Retention content that compounds",
  },
  {
    type: "p",
    content: "Funnel plans often stop at the sale, but AI search rewards businesses that people talk about. Customers who've had a good experience write reviews, mention you in communities, and refer others. Content can support that: helpful onboarding material, maintenance guides, seasonal reminders, and updates on changes that affect existing customers. It's also the cheapest content to produce, because you already know what those customers ask.",
  },
  {
    type: "h2",
    content: "Build Topical Coverage Around Customer Questions",
  },
  {
    type: "p",
    content: "Google's guide explains that its AI features can use query fan-out, meaning the system may run several related searches to build one answer. That's a practical reason to cover a topic across its natural follow-up questions instead of publishing one page per keyword. Here's how we approach it:",
  },
  {
    type: "ul",
    content: [
      "Collect real questions. Pull them from sales calls, support emails, reviews, Search Console queries, and People Also Ask boxes.",
      "Group them by funnel stage and topic. Questions about a single service, from \"what is it\" to \"what does it cost\" to \"how do I choose a provider,\" belong together.",
      "Build a hub-and-spoke structure. One comprehensive page on the core topic, with supporting pages that go deeper on specific questions, linked together with descriptive internal links.",
      "Publish only what serves a distinct need. Google warns that mass-producing pages for every query variation mainly to manipulate rankings can violate its spam policies. A new page should answer a question the existing pages don't.",
    ],
  },
  {
    type: "h2",
    content: "Using AI in Your Content Workflow Without Hurting Quality",
  },
  {
    type: "p",
    content: "Many teams now use AI tools for outlining, research, and drafting. Google's guidance on [AI-generated content](https://developers.google.com/search/docs/fundamentals/using-gen-ai-content) says the same quality standards and spam policies apply regardless of how content is produced. So the rule we follow is simple: AI can speed up the work, but it can't supply the expertise. What we'd do, and what we'd avoid:",
  },
  {
    type: "ul",
    content: [
      "Do use AI to organize research, suggest outlines, and tighten drafts.",
      "Do have a subject-matter expert add the specifics: real numbers, examples, and judgment calls.",
      "Do fact-check every statistic against its original source.",
      "Don't publish unedited output. Generic copy is the definition of commodity content.",
      "Don't scale page counts to look authoritative. It's the pattern Google's spam policies target.",
      "Don't let a tool invent sources, quotes, or results.",
    ],
  },
  {
    type: "p",
    content: "An efficient workflow is: question research, expert input, a first draft, human editing, fact-checking, publication, and a scheduled review. The expert input step is the one most teams skip, and it's the step that creates non-commodity content.",
  },
  {
    type: "h2",
    content: "Technical Foundations That Make the Content Eligible",
  },
  {
    type: "p",
    content: "Great content can't be cited if it can't be reached. Google's guide says that to appear in its generative AI features, a page must be indexed and eligible to show with a snippet, and that a site must be included in Search generative AI features in Search Console. A short checklist:",
  },
  {
    type: "ul",
    content: [
      "Make sure Googlebot isn't blocked by robots.txt, your CDN, or firewall rules.",
      "Keep important pages indexable, with sensible canonical tags and a current XML sitemap.",
      "Put key facts, such as services, areas served, and hours, in readable page text, not only in images or scripts.",
      "Keep pages fast, mobile-friendly, and linked clearly from related pages.",
      "Use structured data where it accurately matches visible content. Google says no special markup is required for its AI features.",
    ],
  },
  {
    type: "p",
    content: "Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) reviews start with these checks, and a [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) is the quickest way to find what's blocking you.",
  },
  {
    type: "h2",
    content: "How to Measure a Full-Funnel AI Content Strategy",
  },
  {
    type: "p",
    content: "Measurement is where most AI plans fall apart, because the numbers come in two types. Directly measurable:",
  },
  {
    type: "ul",
    content: [
      "Search Console impressions, clicks, and branded query growth. Google has also been rolling out generative AI reporting in Search Console, so check what your own account shows.",
      "Referral traffic from AI tools in your analytics, such as visits from chatgpt.com or perplexity.ai.",
      "Conversions: calls, form submissions, bookings, and revenue by landing page.",
      "Google Business Profile actions, for local businesses.",
    ],
  },
  {
    type: "p",
    content: "Estimated or sampled:",
  },
  {
    type: "ul",
    content: [
      "Manual prompt testing. Ask AI tools the questions your customers ask and record whether you're named, what they say, and which sources appear. Results vary by user, location, and day, so look for patterns.",
      "AI visibility tracking tools. They sample prompts at scale and are useful for direction, but treat their scores as estimates.",
    ],
  },
  {
    type: "p",
    content: "Match each metric to a funnel stage:",
  },
  {
    type: "table",
    content: [
      ["Stage", "Useful signals"],
      ["Awareness", "Impressions, branded search growth, mentions in AI answers (sampled)"],
      ["Consideration", "Engagement on comparison and cost pages, assisted conversions"],
      ["Decision", "Calls, form fills, direction requests, booked jobs"],
      ["Retention", "Repeat business, review volume and content, referrals"],
    ],
  },
  {
    type: "p",
    content: "Don't judge the strategy by AI referral traffic alone. The Scrunch study reported by [Search Engine Land](https://searchengineland.com/news-publisher-visits-from-ai-study-484851) found direct AI referrals were about 1.1% of news publisher visits, and noted that tracking only referrals can miss interactions that later lead to direct visits or searches. Ask new customers how they found you, and include AI assistants as an answer.",
  },
  {
    type: "h2",
    content: "Common AI Content Strategy Mistakes",
  },
  {
    type: "ul",
    content: [
      "Publishing for machines instead of readers. Awkward, over-structured text hurts the people who actually become customers.",
      "Treating AI search as separate from SEO. Google says SEO fundamentals still apply, and our experience matches that.",
      "Producing volume instead of value. Fifty thin pages lose to five excellent ones.",
      "Ignoring the middle and bottom of the funnel. Awareness content without decision content creates traffic and no leads.",
      "Chasing shortcuts. Special files, hidden markup, or \"AI optimization\" tricks aren't required by Google and shouldn't replace real work.",
      "Letting content go stale. Outdated pricing, discontinued services, and old statistics undermine trust.",
      "Measuring only clicks. AI visibility can influence decisions without producing a visit.",
      "Expecting guarantees. Nobody can promise citations.",
    ],
  },
  {
    type: "h2",
    content: "What We Expect for 2027",
  },
  {
    type: "p",
    content: "This section is our own outlook, not a statistic. We expect three things to matter more in 2027:",
  },
  {
    type: "ul",
    content: [
      "More AI use across the buying journey. The share of sites receiving AI traffic has been rising quickly, and we expect more customers to begin research in an AI tool.",
      "Greater value on proof. As summaries become common, specific evidence such as original data, real project detail, and verified reviews becomes harder to replace.",
      "Measurement that blends sources. Search Console, analytics, manual testing, and customer conversations will all be needed to see the full picture.",
    ],
  },
  {
    type: "p",
    content: "None of this changes the fundamentals. It raises the premium on doing them well.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Builds AI Content Strategies",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe an AI content strategy should start with your customers' questions, not with a tool or a trend. Our approach focuses on the foundation first: a site that search engines can crawl, content that shows real expertise, and business information people and machines can trust. From there we build content across the funnel. Depending on your goals, that can include:",
  },
  {
    type: "ul",
    content: [
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) to find technical and content gaps.",
      "[SEO content services](https://www.rizingmetrics.com/services/seo-content-services) for the awareness, consideration, and decision pages described above.",
      "[AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) to improve how your business is understood in AI search.",
      "[Local SEO](https://www.rizingmetrics.com/services/local-seo) and [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) to strengthen the profiles, listings, and mentions that confirm who you are.",
    ],
  },
  {
    type: "p",
    content: "For related reading, see our guides on Google AI Overviews optimization and how to rank in Perplexity and Gemini. If you'd like to know where your content stands today, try our free AI audit or contact us to talk through a plan for your business. We'll tell you plainly what's worth doing first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is an AI content strategy?",
    a: "An AI content strategy is a plan for creating and organizing content so your business can be found, understood, and chosen in both traditional and AI-powered search. It also covers how your team uses AI tools in the content workflow, with human expertise and review.",
  },
  {
    q: "How is an AI content strategy different from a regular SEO content strategy?",
    a: "The fundamentals overlap heavily. Google says SEO best practices remain relevant to its generative AI features. The difference is emphasis: more focus on original information, full coverage of related questions, consistent business details, third-party mentions, and measuring visibility beyond clicks.",
  },
  {
    q: "What is AI search visibility?",
    a: "AI search visibility is how often and how accurately your business, content, or brand appears in AI-generated answers, whether as a cited source, a named recommendation, or a mention. It is partly measurable through analytics and partly estimated through prompt testing and tracking tools.",
  },
  {
    q: "What is AI search marketing?",
    a: "AI search marketing is the practice of earning visibility and customers from AI-driven search experiences, such as Google's AI Overviews and AI Mode, ChatGPT, Gemini, and Perplexity. It builds on SEO and adds attention to content quality, brand reputation, and how AI tools describe your business.",
  },
  {
    q: "Why use a full-funnel approach instead of just targeting keywords?",
    a: "Different stages need different content. AI summaries may answer awareness questions without sending a click, while visitors who do arrive are often closer to a decision. Covering the full funnel lets you earn mentions early and win the customer later.",
  },
  {
    q: "What content is most likely to be cited by AI tools?",
    a: "No one can say for certain, and Google does not promise citations. Google says unique, non-commodity content is the most influential factor in its guide, so original data, first-hand experience, and clear, accurate answers are the best place to invest.",
  },
  {
    q: "Is it okay to use AI to write content?",
    a: "Yes, but the same quality standards and spam policies apply. Use AI for support tasks, add real expertise, fact-check everything, and have a person edit. Unreviewed, generic output adds little value and can put a site at risk.",
  },
  {
    q: "How many pages does a full-funnel content plan need?",
    a: "There is no fixed number. Start with the core pages for your main services, then add pages that answer distinct customer questions at each stage. Quality and usefulness matter more than page count.",
  },
  {
    q: "How long does it take to see results from an AI content strategy?",
    a: "There is no reliable timeline. Technical fixes and corrections to business information can show effects within weeks, while content depth, reviews, and authority usually take months. Plan on gradual progress and track it.",
  },
  {
    q: "Does an AI content strategy help local businesses?",
    a: "Yes. Accurate Google Business Profiles, consistent listings, reviews, and detailed service and location pages all help customers and AI tools understand a local business. No tactic guarantees a recommendation.",
  },
  {
    q: "Can an SEO agency help build an AI content strategy?",
    a: "An agency can strengthen the foundations: technical health, content planning, local signals, and authority. It cannot guarantee AI citations, and you should be cautious of anyone who says it can.",
  },
];
