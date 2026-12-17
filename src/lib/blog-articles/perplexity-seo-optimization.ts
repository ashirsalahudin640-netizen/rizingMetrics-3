import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Perplexity looks different from other AI tools. Almost every answer arrives with numbered sources attached, so you can see exactly which pages shaped it. For a publisher or business, that visibility cuts both ways: you can see when you're cited, and you can see when you're not.",
  },
  {
    type: "p",
    content: "That transparency makes Perplexity a useful place to learn how answer engines work. It also makes it a place where optimization has to be done carefully, because the platform publishes little about how it chooses sources, and what the research shows is partial and shifting.",
  },
  {
    type: "p",
    content: "This guide covers Perplexity SEO optimization as we practice it at Rizing Metrics. We cover how Perplexity retrieves and cites content, what Perplexity says about its crawlers, what the research suggests about which sources get cited, and the steps we'd take to improve your chances. We can't promise a citation, and nobody else can either. But the work is practical, mostly overlaps with good SEO, and is worth doing.",
  },
  {
    type: "image",
    content: [
      "/images/perplexity-seo-optimization.png",
      "A researcher working on a laptop at a desk piled with notes, in front of full bookshelves",
      "Perplexity shows its sources in every answer, so visibility in those citations is measurable.",
    ],
  },
  {
    type: "h2",
    content: "What Makes Perplexity Different",
  },
  {
    type: "p",
    content: "Perplexity describes itself as an answer engine. When you ask a question, it searches the live web, reads relevant pages, and writes a response with links to the sources it used. Three things set it apart from a traditional search engine:",
  },
  {
    type: "ul",
    content: [
      "It writes the answer. Users often get what they need without clicking.",
      "It shows its sources prominently. Citations are central to the interface, not a footnote.",
      "It retrieves in real time. Fresh, accessible pages can appear quickly.",
    ],
  },
  {
    type: "p",
    content: "That's why answer engine optimization is the right frame for Perplexity work: your goal is to be the page an answer engine retrieves, trusts, and cites. Our guide to SEO vs. GEO vs. AEO explains how this fits with the rest of your search strategy.",
  },
  {
    type: "h2",
    content: "What Perplexity Has Documented",
  },
  {
    type: "p",
    content: "Perplexity's [crawler documentation](https://docs.perplexity.ai/guides/bots) is the most reliable first-party source we have. It describes two agents:",
  },
  {
    type: "ul",
    content: [
      "PerplexityBot surfaces and links websites in Perplexity's search results. Perplexity says it is not used to crawl content for training AI foundation models, and it recommends allowing PerplexityBot in your robots.txt and permitting requests from its published IP ranges.",
      "Perplexity-User visits a page when a person's question calls for it, and may link to that page in the answer. Because a user triggered the request, Perplexity says this agent generally ignores robots.txt rules.",
    ],
  },
  {
    type: "p",
    content: "The documentation also covers firewall and WAF settings for platforms such as Cloudflare, and notes that configuration changes can take up to 24 hours to take effect.",
  },
  {
    type: "p",
    content: "What Perplexity hasn't published is how it ranks and selects sources. Everything beyond crawler behavior, including what makes a page more or less likely to be cited, comes from outside research and observation. We'll flag that distinction as we go.",
  },
  {
    type: "h2",
    content: "What the Research Suggests",
  },
  {
    type: "p",
    content: "Several studies have looked at Perplexity's citations. They use different methods and snapshots, so treat the findings as directional.",
  },
  {
    type: "p",
    content: "Freshness matters more than on Google. Ahrefs' [analysis of 17 million citations across seven AI platforms](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) found that every AI assistant except Google's AI Overviews cited fresher content than the organic search baseline. Perplexity's in-text citations ran roughly 250 days newer by publication date than organic results. Ahrefs also cautions that freshness is one factor among many, that low-quality content updated daily won't gain a magic advantage, and that Google's John Mueller has warned against changing publish dates without changing the content.",
  },
  {
    type: "p",
    content: "The sources it leans on are varied and shifting. Ahrefs tracks the [most-cited websites in Perplexity](https://ahrefs.com/blog/most-cited-domains-perplexity/) each month. Its June 2026 edition put YouTube first, with 32.4% of citations among the top sources. Its November 2026 edition put Reddit first, with 24.6%. Whatever the exact figures, the pattern is that Perplexity draws heavily on video, community discussion, and other sources beyond traditional publisher sites, and that the mix moves from month to month.",
  },
  {
    type: "p",
    content: "Structure and metadata correlate with citation. An academic study of 1,702 citations across Brave, Google AI Overviews, and Perplexity, [published on arXiv](https://arxiv.org/pdf/2509.10762), found that the page features most associated with citation included metadata and freshness, semantic HTML, and structured data. It's a small sample and a correlation, not a recipe.",
  },
  {
    type: "p",
    content: "Citations are only part of the picture. The Semrush finding, as reported by Meltwater, that most AI citations don't include the brand name in the answer applies here too. Being cited and being named are different outcomes. We cover that in our guide to AI citation and brand mentions optimization.",
  },
  {
    type: "p",
    content: "Taken together, the research points to a consistent picture: accessible pages, current and clearly structured content, and a presence in the places Perplexity reads, which extend beyond your own site.",
  },
  {
    type: "h2",
    content: "Perplexity SEO Optimization: A Practical Checklist",
  },
  {
    type: "h3",
    content: "1. Let PerplexityBot in",
  },
  {
    type: "p",
    content: "This is the most concrete action Perplexity itself recommends, and the one businesses most often get wrong. Check your robots.txt, CDN, security plugins, and firewall for rules that block PerplexityBot or return errors to it. If you use Cloudflare or a similar service, confirm that bot protection isn't treating the crawler as a threat. Perplexity suggests verifying requests against its published IP lists, so you can allow the real crawler without opening the door to impostors.",
  },
  {
    type: "p",
    content: "Allowing PerplexityBot is about being eligible for Perplexity's search results. It doesn't affect training, which Perplexity says the bot isn't used for. If you have a policy about AI training crawlers, you can apply it separately. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) reviews check crawl access across the bots that matter.",
  },
  {
    type: "h3",
    content: "2. Strengthen your traditional SEO foundation",
  },
  {
    type: "p",
    content: "Perplexity retrieves pages from the web, and pages that are indexed, fast, and well-linked are easier to retrieve. Fix indexing problems, keep a clean sitemap, use sensible internal linking, and make sure key pages load as readable HTML. Good SEO doesn't guarantee a Perplexity citation, but weak SEO makes one harder.",
  },
  {
    type: "h3",
    content: "3. Write answer-first pages",
  },
  {
    type: "p",
    content: "Lead each section with a direct answer, then add the detail. Use descriptive headings that match the question people ask. Keep paragraphs short and self-contained, so a passage still makes sense when lifted out. The research on citation behavior points in the same direction across platforms. Our AI content optimization checklist covers the page-level mechanics.",
  },
  {
    type: "h3",
    content: "4. Publish original information",
  },
  {
    type: "p",
    content: "Perplexity synthesizes from many pages, so a page that merely restates what everyone else says gives it no reason to choose you. Original data, first-hand experience, specific examples, and a clear point of view are what make a page worth citing. This matches Google's own emphasis on unique, non-commodity content in its [guide to generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), and it's the same advice we give for every platform.",
  },
  {
    type: "h3",
    content: "5. Keep important pages current, honestly",
  },
  {
    type: "p",
    content: "Given the freshness findings, build a review schedule for pages that cover fast-changing topics: pricing, regulations, product details, statistics, and \"best of\" comparisons. Update the substance, then update the visible date and the structured data date to match. Don't change a date without changing content. It's misleading to readers, Mueller has warned against it, and it won't fool a system that can compare versions.",
  },
  {
    type: "p",
    content: "For evergreen topics, freshness matters less. Ahrefs' data shows meaningful numbers of older pages still get cited. Prioritize accuracy over churn.",
  },
  {
    type: "h3",
    content: "6. Use clear structure and metadata",
  },
  {
    type: "p",
    content: "Use semantic HTML, one H1 and a logical heading hierarchy, descriptive title tags, accurate meta descriptions, and visible dates and bylines. Add structured data where it matches the visible content, such as Article, Organization, or LocalBusiness. Google says no special markup is required for its own AI features, and we haven't seen Perplexity documentation requiring it, so treat structured data as a way of stating facts clearly, not as a lever for citations.",
  },
  {
    type: "h3",
    content: "7. Show who stands behind the content",
  },
  {
    type: "p",
    content: "Add real author names, short bios, credentials, and contact information. Link out to the primary sources you rely on. Clear provenance supports human trust and gives any system evaluating your page more to go on.",
  },
  {
    type: "h3",
    content: "8. Build presence beyond your own site",
  },
  {
    type: "p",
    content: "Because Perplexity cites a wide mix of sources, including video and community discussion, your own pages are only part of the picture. Consider where your audience asks questions and where your category gets discussed:",
  },
  {
    type: "ul",
    content: [
      "Video. Helpful, well-titled YouTube content on the topics you want to be known for.",
      "Communities and forums. Genuine participation, with real answers and no spam. Self-promotional posting backfires.",
      "Earned coverage. Industry publications, local press, podcasts, and partner sites that discuss your work.",
      "Reviews and directories. Accurate, consistent profiles on the platforms your customers use.",
    ],
  },
  {
    type: "p",
    content: "This is the work behind brand mentions as well as citations. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) approach is built on earning that kind of coverage honestly.",
  },
  {
    type: "h3",
    content: "9. Make business facts consistent",
  },
  {
    type: "p",
    content: "For local and service businesses, accurate and consistent business information across your website, Google Business Profile, directories, and reviews helps any answer engine describe you correctly. We cover the local angle in our guide to how to rank in Perplexity and Gemini.",
  },
  {
    type: "h3",
    content: "10. Cover the follow-up questions",
  },
  {
    type: "p",
    content: "Answer engines often break a question into related searches. Build topic clusters that cover the natural follow-ups, with clear internal links among them, so more of your pages are relevant to more of the sub-questions an answer might draw on. Publish a new page only when it serves a distinct need, since near-duplicate pages written to catch query variations can run afoul of Google's spam policies.",
  },
  {
    type: "h2",
    content: "Perplexity Compared with ChatGPT and Gemini",
  },
  {
    type: "p",
    content: "The tools behave differently, so optimizing for one doesn't automatically carry over.",
  },
  {
    type: "table",
    content: [
      ["", "Perplexity", "ChatGPT", "Gemini"],
      ["Source visibility", "Citations prominent in every answer", "Sources shown in some answers", "Sources shown in some answers"],
      ["First-party crawler guidance", "Published, with PerplexityBot and Perplexity-User", "Published separately by OpenAI", "Rooted in Google Search systems"],
      ["Freshness tendency (Ahrefs data)", "Cites newer content than organic results", "Strongest freshness preference of the platforms measured", "Also cites newer content than organic results"],
      ["Notable source mix", "Heavy on video and community sources in Ahrefs' tracking", "Varies by query type", "Grounded heavily in Google's index"],
    ],
  },
  {
    type: "p",
    content: "Treat this table as a rough orientation and not as a rulebook. Each tool changes often, and none of them publishes full selection criteria. Our guide to measuring AI chatbot visibility explains how to test each one separately.",
  },
  {
    type: "h2",
    content: "How to Measure Your Perplexity Visibility",
  },
  {
    type: "p",
    content: "Directly measurable:",
  },
  {
    type: "ul",
    content: [
      "Referral traffic from perplexity.ai in your analytics. Perplexity's visible citations make clicks more likely than in some other tools, so this is worth watching.",
      "Server logs showing PerplexityBot requests, which confirm the crawler can reach you.",
      "Conversions and leads from those visits.",
      "Branded search growth in Search Console.",
    ],
  },
  {
    type: "p",
    content: "Estimated or sampled:",
  },
  {
    type: "ul",
    content: [
      "Manual prompt testing. Ask Perplexity the questions your customers ask, several times, on different days. Record whether you're cited, whether you're named, which pages are used, and which competitors appear.",
      "Source mapping. Note which domains Perplexity cites for your category prompts. The gaps show where you're missing from the conversation.",
      "Tracking tools. Useful for direction, but their numbers are estimates.",
    ],
  },
  {
    type: "p",
    content: "Perplexity's answers vary from run to run, like other AI tools. SparkToro's research with Gumshoe.ai found AI tools [rarely returned the same brand list twice](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/), so measure frequency across many runs, not single results.",
  },
  {
    type: "h2",
    content: "What Doesn't Work",
  },
  {
    type: "ul",
    content: [
      "Blocking the crawler, then expecting citations. If PerplexityBot can't reach your pages, they can't be surfaced in its results.",
      "Chasing hacks. We found no Perplexity documentation requiring llms.txt or special markup, and Google says it doesn't need them for its features. Put the effort into the fundamentals. See our guide on what llms.txt is.",
      "Faking freshness. Changing dates without changing content misleads readers and doesn't help.",
      "Spamming communities. Forum and social posts written to plant links tend to be removed and can damage your reputation.",
      "Mass-produced pages. Thin, near-duplicate content adds nothing.",
      "Expecting guarantees. Nobody can promise a Perplexity citation.",
    ],
  },
  {
    type: "h2",
    content: "What We Expect for 2027",
  },
  {
    type: "p",
    content: "This is our own outlook, not a statistic. Perplexity's source mix has shifted noticeably within months, and we expect it to keep shifting. We expect video and community content to remain important sources for answer engines, and we expect freshness to matter most on topics that change quickly. The durable approach is to be accessible, accurate, genuinely useful, and visible in more than one place, and to measure on a rolling basis rather than assuming last quarter's pattern still holds.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe becoming a cited source starts with being worth citing. Our approach focuses on making sure answer engines can reach your site, building pages that answer real questions clearly, and creating the wider presence that gives AI tools reasons to trust you.",
  },
  {
    type: "p",
    content: "Depending on your needs, we can help with:",
  },
  {
    type: "ul",
    content: [
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) and [technical SEO](https://www.rizingmetrics.com/services/technical-seo) review to check crawl access, indexing, and structure.",
      "[Answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) and [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) to improve how answer engines retrieve and describe your content.",
      "[SEO content services](https://www.rizingmetrics.com/services/seo-content-services) for original, answer-first pages.",
      "[Link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) and [local SEO](https://www.rizingmetrics.com/services/local-seo) for the coverage, reviews, and consistent profiles that support citations.",
    ],
  },
  {
    type: "p",
    content: "Curious whether Perplexity can see your site, and what it says about you? Try our free AI audit, or contact us to talk through a plan. We'll give you a straight answer about what to fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is Perplexity SEO optimization?",
    a: "Perplexity SEO optimization is the work of making your site accessible, useful, and trustworthy enough for Perplexity to retrieve and cite. It combines crawl access, strong traditional SEO, clear answer-first content, and a presence on the sources Perplexity draws from. No tactic guarantees a citation.",
  },
  {
    q: "How does Perplexity choose which sources to cite?",
    a: "Perplexity hasn't published its selection criteria. Its documentation explains its crawlers, and outside research suggests accessible pages, fresh and well-structured content, and varied source types matter. Treat research findings as directional.",
  },
  {
    q: "Should I allow PerplexityBot in robots.txt?",
    a: "If you want to be eligible for Perplexity's search results, Perplexity recommends allowing PerplexityBot and permitting requests from its published IP ranges. Perplexity says the bot isn't used to crawl content for training AI foundation models.",
  },
  {
    q: "What is the difference between PerplexityBot and Perplexity-User?",
    a: "PerplexityBot surfaces and links websites in Perplexity's search results. Perplexity-User fetches a page when a person's question calls for it. Perplexity says the second agent generally ignores robots.txt because a user triggered the request.",
  },
  {
    q: "Does content freshness matter for Perplexity?",
    a: "Research suggests it does. Ahrefs' analysis of 17 million citations found Perplexity's in-text citations ran newer than organic results on average. Update pages when the substance changes, and avoid changing dates without changing content.",
  },
  {
    q: "Does schema markup help me get cited in Perplexity?",
    a: "We haven't found Perplexity documentation requiring it, and Google says no special markup is needed for its own AI features. One academic study associated structured data with citation, but that's a correlation. Use it for accuracy, not as a shortcut.",
  },
  {
    q: "Do I need a Reddit or YouTube presence to be cited?",
    a: "Not necessarily, but Ahrefs' tracking shows Perplexity draws heavily on video and community sources, and the top source has shifted between YouTube and Reddit in different months. Genuine, helpful participation can support visibility. Spam will hurt.",
  },
  {
    q: "How do I track Perplexity citations?",
    a: "Check analytics for perplexity.ai referrals, review server logs for PerplexityBot, and run a repeatable prompt set to record how often you're cited and named. Track frequency over time, since individual answers vary.",
  },
  {
    q: "Is Perplexity optimization different from Google SEO?",
    a: "They overlap heavily. Both reward accessible, useful, well-structured pages. Perplexity adds its own crawler guidance, a visible citation format, and, according to the research, a stronger lean toward fresh content and a wider mix of source types.",
  },
  {
    q: "How long does it take to get cited in Perplexity?",
    a: "There's no reliable timeline. Fixing crawler access can show effects within days to weeks, while building content depth and third-party presence takes months. Measure monthly and look for trends.",
  },
  {
    q: "Can an SEO agency help with Perplexity SEO optimization?",
    a: "An agency can fix crawl access, structure your content, strengthen your third-party presence, and set up honest measurement. It can't guarantee Perplexity will cite you, and you should be cautious of anyone who says it can.",
  },
];
