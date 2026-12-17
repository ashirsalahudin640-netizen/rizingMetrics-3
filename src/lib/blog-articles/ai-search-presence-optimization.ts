import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "A homeowner with a burst pipe used to search \"emergency plumber near me\" and pick from the map. Now many of them ask an AI assistant the same question and get a short answer naming two or three companies. If you're not in that answer, you may never learn you were in the running.",
  },
  {
    type: "p",
    content: "That is why we talk with local and service-area businesses about AI search presence optimization: the work of making your business easy for AI tools to find, understand, verify, and describe accurately. It isn't a trick or a separate channel. It's a disciplined version of local SEO, widened to cover the places AI tools look.",
  },
  {
    type: "p",
    content: "This guide explains what the research shows, why service-area businesses face a different challenge than storefronts, and the steps we'd take to improve your odds, including how to get your business recommended by ChatGPT. We can't promise a recommendation, and neither can anyone else. OpenAI, Google, and Perplexity haven't published how they choose local businesses, so we'll mark where the evidence is solid and where it's thin.",
  },
  {
    type: "image",
    content: [
      "/images/ai-search-presence-optimization.png",
      "A white tradesperson's van with a ladder on the roof, parked in dappled sunlight",
      "Local customers now ask AI assistants who to call, so accurate business information matters.",
    ],
  },
  {
    type: "h2",
    content: "What Is AI Search Presence Optimization?",
  },
  {
    type: "p",
    content: "AI search presence optimization is the practice of building a consistent, verifiable, and useful footprint for your business across the sources AI tools rely on, including your website, your Google Business Profile, review platforms, directories, and third-party mentions. The goal is for AI answers to name your business, describe it correctly, and send qualified customers your way.",
  },
  {
    type: "p",
    content: "It sits close to traditional local SEO, and the two share most of their work. The differences are in emphasis:",
  },
  {
    type: "ul",
    content: [
      "Accuracy matters more. An AI tool that finds conflicting information about you may describe you wrongly or leave you out.",
      "Your footprint extends beyond your site. AI answers synthesize several sources at once.",
      "Measurement changes. You track mentions and accuracy as well as rankings and clicks.",
    ],
  },
  {
    type: "p",
    content: "You'll also see this called AI search optimization, which is the broader term. We use \"presence\" because for local businesses the question is less about ranking and more about whether you exist, consistently and credibly, in the places AI tools look.",
  },
  {
    type: "h2",
    content: "Why Local Businesses Can't Ignore This",
  },
  {
    type: "p",
    content: "Customer behavior is moving quickly. BrightLocal's 2026 Local Consumer Review Survey of 1,002 US adults, as [reported by DesignRush](https://news.designrush.com/ai-local-business-discovery-website-strategy), found that 45% of consumers used ChatGPT or other generative AI tools to find local businesses in the past year, up from 6% the year before. The same coverage notes most of those users still cross-check a recommendation before contacting a business. So an AI mention starts a decision, and your reviews, website, and profile finish it.",
  },
  {
    type: "p",
    content: "The visibility gap is also large. SOCi's 2026 Local Visibility Index, as [summarized by the Cannabis Industry Journal](https://cannabisindustryjournal.com/tag/chatgpt/), analyzed more than 350,000 business locations and found ChatGPT recommended about 1.2% of them, with Perplexity recommending about 7.4%. Different tools, methods, and queries will produce different numbers, but the direction is clear: AI answers are selective, and most businesses aren't in them.",
  },
  {
    type: "h2",
    content: "How AI Tools Choose Local Businesses: What We Know",
  },
  {
    type: "p",
    content: "Here is what's documented, what's measured, and what's still unknown.",
  },
  {
    type: "p",
    content: "What the platforms have confirmed.",
  },
  {
    type: "ul",
    content: [
      "Google's [guide to generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), published in May 2026, says its AI features are rooted in its core ranking and quality systems, and that SEO best practices remain relevant.",
      "Perplexity's crawler documentation explains that PerplexityBot surfaces and links websites in its search results and recommends allowing it in robots.txt.",
      "Yelp has reportedly licensed its reviews, ratings, photos, and business details to OpenAI, according to [WebFX's summary of the arrangement](https://www.webfx.com/blog/ai/yelp-chatgpt/). WebFX adds that OpenAI hasn't published how it ranks local businesses, and its own spot check of ten San Francisco queries found no visible Yelp citations, so we wouldn't treat that licensing as proof of influence.",
    ],
  },
  {
    type: "p",
    content: "What researchers have measured.",
  },
  {
    type: "ul",
    content: [
      "BrightLocal's [study of ChatGPT search sources](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/) ran 800 manual local searches and found 58% of sources were business websites, 27% were business mentions, and 15% were directories.",
      "Insites' [2026 AI Visibility Report](https://insites.com/blog/what-ai-uses-to-choose-local-businesses-and-what-it-ignores/) analyzed 10,000 businesses across ChatGPT and Perplexity and found a business's own website was the most frequently cited source, referenced by ChatGPT in 72% of awareness and reputation queries.",
      "BrightLocal's [local AI visibility study](https://www.brightlocal.com/research/local-ai-visibility-study/) found that ChatGPT returns more than four businesses per prompt on average, and that Google's AI Overviews return noticeably fewer.",
    ],
  },
  {
    type: "p",
    content: "What nobody has published: the exact selection criteria, ranking weights, and data sources for ChatGPT's local recommendations. Some industry analyses point to specific place databases, but OpenAI hasn't confirmed them, so we don't build strategy on that claim.",
  },
  {
    type: "p",
    content: "The pattern across these sources is consistent enough to act on. AI tools lean on your own website, third-party listings and mentions, and reviews, and they favor businesses whose information agrees across all of them.",
  },
  {
    type: "h2",
    content: "The Service-Area Business Challenge",
  },
  {
    type: "p",
    content: "If you're a plumber, roofer, cleaner, mobile detailer, or any business that travels to customers, you face a specific problem. Storefronts have a pin on a map. You may not want to publish a home address, and your \"location\" is really a territory.",
  },
  {
    type: "p",
    content: "Google's [guidelines for representing your business](https://support.google.com/business/answer/3038177) explain how service-area businesses set up a profile: you can hide your address if customers don't visit you there, and you define the areas you serve. That's the right approach for AI visibility too, because it keeps your public information accurate without exposing a private address. A few principles we follow with service-area clients:",
  },
  {
    type: "ul",
    content: [
      "Be precise about where you work. Name the cities, counties, and neighborhoods you actually serve, not an exaggerated radius. Accuracy beats ambition.",
      "Don't fake locations. Virtual offices, mailbox addresses, or fabricated branch listings violate Google's guidelines and can put your profile at risk.",
      "Make the territory legible on your website. AI tools read page text. A clear \"areas we serve\" section with real detail gives them something to retrieve.",
      "Keep the service area consistent everywhere. If your profile says four counties and your website says two, you've created exactly the conflict that makes an AI tool hesitate.",
    ],
  },
  {
    type: "h2",
    content: "Eight Steps for Local & Service-Area AI Search Optimization",
  },
  {
    type: "h3",
    content: "1. Make sure AI crawlers can reach your site",
  },
  {
    type: "p",
    content: "Check robots.txt, your CDN, and any security plugin or firewall for rules that block legitimate bots. Allow Googlebot, and follow Perplexity's guidance for PerplexityBot. If a crawler can't reach your pages, nothing else you do on the site matters to that tool. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) reviews start here.",
  },
  {
    type: "h3",
    content: "2. Complete and maintain your Google Business Profile",
  },
  {
    type: "p",
    content: "For Google's AI surfaces, your profile is foundational. Fill in the primary and secondary categories that reflect what you do, list your services, set accurate service areas and hours, write a customer-focused description, and add current photos. Post updates when something changes. Our [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) work begins with this.",
  },
  {
    type: "h3",
    content: "3. Make your business details identical everywhere",
  },
  {
    type: "p",
    content: "Use one exact business name, phone number, set of hours, and service description across your website, Google, Yelp, Facebook, Apple, Bing, and industry directories. AI answers often combine several sources, and mismatched details are a common reason a business is misdescribed or skipped. Fixing inconsistencies is one of the cheapest improvements available.",
  },
  {
    type: "h3",
    content: "4. Strengthen your website as the source of truth",
  },
  {
    type: "p",
    content: "Since business websites show up so often as cited sources, your site should answer the questions customers ask AI tools:",
  },
  {
    type: "ul",
    content: [
      "What do you do, and what do you not do?",
      "Where do you work, specifically?",
      "What does the work cost, or what affects the price?",
      "How long does it take, and what happens first?",
      "Who does the work, and what are their credentials?",
    ],
  },
  {
    type: "p",
    content: "Put these facts in plain, readable page text, not only in images, sliders, or scripts. Lead each section with a direct answer, then add detail. Build a dedicated page for each core service and each area you genuinely serve, with real local detail such as project examples, common local issues, and photos. Avoid near-duplicate city pages where only the place name changes.",
  },
  {
    type: "h3",
    content: "5. Earn reviews that contain useful detail",
  },
  {
    type: "p",
    content: "Reviews appear to matter both to customers and to AI visibility, though we're careful about causation. In the 8ight.AI study [reported by PPC Land](https://ppc.land/chatgpt-names-3-4-of-tested-local-firms-with-under-25-reviews-8ight-finds/), ChatGPT named 3.4% of tested local firms with fewer than 25 reviews. That is one vendor study with its own methodology, but it matches what we see in practice: thinly reviewed businesses are harder for anyone to recommend with confidence.",
  },
  {
    type: "p",
    content: "Ask every satisfied customer, make it easy, and respond to each review. Reviews that mention the service, the neighborhood, and the outcome give both people and AI tools better context. Never buy, trade, or fake reviews. It violates platform policies and damages trust.",
  },
  {
    type: "h3",
    content: "6. Be present on the directories that matter in your trade",
  },
  {
    type: "p",
    content: "BrightLocal's [directory research](https://www.brightlocal.com/resources/ai-directory-sources/) identified 415 directories used as sources when an AI tool looks up a local business, which tells us the landscape is broad and varies by industry. For home and service businesses, we'd claim and verify the major platforms first, such as Google, Yelp, Facebook, BBB, Angi, and Thumbtack where relevant, then trade-specific directories. Twenty accurate listings beat two hundred inconsistent ones.",
  },
  {
    type: "h3",
    content: "7. Earn credible mentions from other sites",
  },
  {
    type: "p",
    content: "Third-party confirmation of who you are matters. Local press, chamber of commerce memberships, supplier and manufacturer pages, sponsorships, and community organizations all create independent evidence that your business exists and does what it says. Google's guide cautions that seeking out inauthentic mentions isn't helpful, so the work is to be worth mentioning. That's the principle behind our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) approach.",
  },
  {
    type: "h3",
    content: "8. Keep everything current",
  },
  {
    type: "p",
    content: "Outdated hours, discontinued services, old pricing, and stale pages create the inaccuracies that undermine AI answers. Review your key pages and listings on a schedule, and update them whenever something changes. Freshness here means accuracy, not rewording.",
  },
  {
    type: "h2",
    content: "How to Get Your Business Recommended by ChatGPT",
  },
  {
    type: "p",
    content: "This is the question we hear most, so we'll answer it directly. There is no confirmed method to guarantee ChatGPT recommends your business, and OpenAI hasn't published its criteria. What we can say, based on the research above, is that the businesses most likely to be described accurately and recommended are those that:",
  },
  {
    type: "ul",
    content: [
      "Have a strong, current website that clearly states services, areas, and credentials.",
      "Have consistent information across their profile, directories, and review platforms.",
      "Have a meaningful volume of recent, detailed reviews.",
      "Appear in third-party sources, such as directories, local press, and trade sites.",
      "Can be crawled and read by the tools that fetch content.",
    ],
  },
  {
    type: "p",
    content: "It also helps to test it yourself. Ask ChatGPT the questions your customers ask, such as \"best [service] in [city]\" or \"who should I call for [problem] in [neighborhood].\" Note whether you appear, how you're described, and which sources the answer cites. If the description is wrong, trace the wrong detail back to its source and fix it there. Results vary by person, location, and day, so repeat the test over several weeks and look at patterns, not one-off answers.",
  },
  {
    type: "p",
    content: "Also remember that different AI tools behave differently. The 8ight.AI study found ChatGPT and Claude consulted different websites for local tradesperson queries, and Google's AI features lean on Google's own index. Don't assume a win in one tool carries over to another.",
  },
  {
    type: "h2",
    content: "What Doesn't Work",
  },
  {
    type: "ul",
    content: [
      "Guarantees. Be wary of anyone promising ChatGPT placement.",
      "Special files and hidden markup. Google's guide says no special schema or AI text file is needed for its AI features. We'd put the effort into the fundamentals above.",
      "Mass-produced location pages. Near-identical city pages add nothing for readers or retrieval systems and can run afoul of spam policies.",
      "Fake reviews, fake addresses, and bought mentions. They're risky and they erode the trust AI tools are trying to measure.",
      "Optimizing for one tool only. The tools use different sources, so a foundation that works everywhere is the safer investment.",
    ],
  },
  {
    type: "h2",
    content: "How to Measure Your AI Search Presence",
  },
  {
    type: "p",
    content: "Directly measurable:",
  },
  {
    type: "ul",
    content: [
      "Google Business Profile performance: calls, direction requests, and website clicks.",
      "Referral traffic from AI tools in your analytics, such as visits from chatgpt.com or perplexity.ai.",
      "Search Console impressions, clicks, and branded search growth.",
      "Calls and form submissions, and how customers say they found you. Add \"an AI assistant\" as an answer option on your intake form.",
    ],
  },
  {
    type: "p",
    content: "Estimated or sampled:",
  },
  {
    type: "ul",
    content: [
      "Manual prompt tests across the AI tools your customers use, recorded on a regular schedule.",
      "AI visibility tracking tools. They sample prompts at scale and give useful direction, but their scores are estimates.",
    ],
  },
  {
    type: "p",
    content: "Don't expect referral traffic to tell the whole story. A customer may see your name in an AI answer, then search your brand on Google or call you directly, and your analytics will credit a different channel.",
  },
  {
    type: "h2",
    content: "What We Expect Next",
  },
  {
    type: "p",
    content: "This section is our own outlook, not a statistic. We expect more customers to begin local searches in AI tools, and we expect accuracy and consistency to matter more as a result. We also expect the platforms to keep changing how they source local information. That's why we focus on durable work: a clear website, a consistent footprint, honest reviews, and real local reputation. Those help regardless of which tool wins a given year.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps Local and Service-Area Businesses",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe AI search presence comes from the same foundation as strong local SEO: accurate information, genuine expertise, and a reputation people can verify. Our approach focuses on making your business easy to find, easy to understand, and easy to trust, wherever customers ask. Depending on your needs, we can help with:",
  },
  {
    type: "ul",
    content: [
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) to check crawl access, content gaps, and inconsistent information.",
      "[Local SEO](https://www.rizingmetrics.com/services/local-seo) and Google Maps SEO to strengthen your profile, listings, and service-area setup.",
      "[SEO content services](https://www.rizingmetrics.com/services/seo-content-services) for service and location pages that answer real customer questions.",
      "[AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) to improve how AI tools understand and describe your business.",
      "[Link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) to earn the third-party mentions that confirm who you are.",
    ],
  },
  {
    type: "p",
    content: "For related reading, see our guides on how to rank in Perplexity and Gemini and Google AI Overviews optimization. Not sure how AI tools describe your business today? Try our free AI audit, or contact us to talk through a plan for your market. We'll tell you plainly what's worth fixing first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is AI search presence optimization?",
    a: "It's the work of making your business easy for AI tools to find, understand, verify, and describe accurately. It combines local SEO, website content, consistent business information, reviews, and third-party mentions. No tactic guarantees a recommendation.",
  },
  {
    q: "What is AI search optimization?",
    a: "AI search optimization is the broader practice of improving your visibility in AI-generated answers, including Google's AI Overviews and AI Mode, ChatGPT, Gemini, and Perplexity. Google says SEO best practices remain relevant to its generative AI features, so the foundations overlap heavily with traditional SEO.",
  },
  {
    q: "How do I get my business recommended by ChatGPT?",
    a: "OpenAI hasn't published how ChatGPT chooses local businesses, so no one can promise a result. Research suggests it helps to have a strong, current website, consistent business details across the web, a healthy number of detailed reviews, and mentions on credible third-party sites.",
  },
  {
    q: "Can service-area businesses show up in AI recommendations?",
    a: "Yes. Google lets service-area businesses hide their address and define the areas they serve. Make your service areas specific and consistent across your profile, website, and directories so AI tools can match you to the right locations.",
  },
  {
    q: "Do reviews affect whether AI tools recommend my business?",
    a: "They appear to matter, though studies show correlation, not proven causation. One 8ight.AI study found ChatGPT named only 3.4% of tested local firms with fewer than 25 reviews. Detailed reviews that mention services and locations give AI more context.",
  },
  {
    q: "Does my Google Business Profile matter for ChatGPT?",
    a: "It matters most for Google's own AI features. For ChatGPT, the picture is less clear, since sources vary and OpenAI hasn't published its data sources. A complete, accurate profile is still a sound foundation because customers and other tools rely on it.",
  },
  {
    q: "Is my website or my directory listing more important?",
    a: "Research points to your own website as one of the most frequently cited sources, with directories and third-party mentions also contributing. We treat your website as the source of truth and use listings to confirm it.",
  },
  {
    q: "Do I need separate strategies for ChatGPT, Gemini, and Perplexity?",
    a: "Not entirely. Accurate information, strong reviews, and useful local content help everywhere. But the tools pull from different sources, so test each one and don't assume results carry across.",
  },
  {
    q: "How can I check whether AI tools mention my business?",
    a: "Ask the tools the questions your customers ask, from your service area, and record the answers over several weeks. Combine that with Business Profile data, AI referral traffic in your analytics, and a \"how did you hear about us\" question for new customers.",
  },
  {
    q: "How long does AI search presence optimization take?",
    a: "There's no reliable timeline. Fixing crawl issues and inconsistent listings can show effects within weeks, while reviews, content, and mentions build over months. Plan for gradual progress and measure it.",
  },
  {
    q: "Can an SEO agency help with AI search optimization?",
    a: "An agency can strengthen the foundations: technical access, content, listings, profile quality, and authority. It can't guarantee a ChatGPT recommendation, and you should be cautious of anyone who says it can.",
  },
];
