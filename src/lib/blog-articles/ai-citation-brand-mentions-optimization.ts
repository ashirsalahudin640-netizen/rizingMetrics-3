import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "For twenty years, the unit of off-page SEO was the link. Earn enough good ones and your pages rose. That model still works in Google's traditional results, and we still build links for clients.",
  },
  {
    type: "p",
    content: "But AI answers change what \"being referenced\" means. An AI tool might name your brand without linking to you. It might link to your page without naming you. It might describe your business using information it picked up from three other websites. A link profile can't capture any of that.",
  },
  {
    type: "p",
    content: "This guide explains the difference between AI citations and AI brand mentions, what the research says about each, and how we approach AI citation optimization and AI brand mentions optimization together. We can't promise any tactic will earn you a mention. No one controls what AI tools say. But the evidence points to a clear shift in emphasis, and we think it's worth planning around.",
  },
  {
    type: "image",
    content: [
      "/images/ai-citation-brand-mentions-optimization.png",
      "A business spokesperson speaking into a microphone while colleagues and a reporter with a phone look on",
      "Citations come from your own pages. Mentions come from what others say about you.",
    ],
  },
  {
    type: "h2",
    content: "Citations vs. Mentions: What's the Difference?",
  },
  {
    type: "p",
    content: "These terms are often used interchangeably. They shouldn't be.",
  },
  {
    type: "p",
    content: "An AI citation is a source link. When an AI tool lists your page as a source for its answer, that's a citation. It's visible, clickable, and usually measurable.",
  },
  {
    type: "p",
    content: "An AI brand mention is your name appearing in the answer text, whether or not a link accompanies it. \"Acme Roofing is a well-reviewed option in Baltimore\" is a mention.",
  },
  {
    type: "p",
    content: "The two don't always travel together. [Meltwater's analysis](https://www.meltwater.com/en/blog/ai-visibility-score) cites a 2026 Semrush study finding that 61.7% of AI citations didn't include the brand name in the answer at all. In other words, a page can shape an AI answer without the reader ever seeing who wrote it. The reverse is also true: a brand can be named without any link back to its site.",
  },
  {
    type: "p",
    content: "That distinction matters because each one does different work:",
  },
  {
    type: "table",
    content: [
      ["", "AI citation", "AI brand mention"],
      ["What it is", "Your page is listed as a source", "Your brand is named in the answer"],
      ["Visible to the customer", "Sometimes, as a source link", "Yes, in the answer itself"],
      ["Drives clicks", "Possibly", "Rarely directly; often drives later brand searches"],
      ["Builds recognition", "Weakly", "Strongly"],
      ["Main lever", "Content on pages that can be retrieved", "Presence across many credible sources"],
    ],
  },
  {
    type: "p",
    content: "Ideally, you want both: to be named and to be the source behind the answer. They require different, though overlapping, work.",
  },
  {
    type: "h2",
    content: "Why Links Alone Aren't Enough",
  },
  {
    type: "p",
    content: "Backlinks haven't stopped mattering. Links still help your pages get crawled, ranked, and retrieved, and ranking and retrieval still feed AI answers. Google's [guide to generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says its AI features are rooted in its core ranking and quality systems.",
  },
  {
    type: "p",
    content: "But when researchers have looked at what's associated with brands appearing in AI answers, links aren't at the top.",
  },
  {
    type: "p",
    content: "The Ahrefs 75,000-brand study. In a [study published in May 2025](https://ahrefs.com/blog/ai-overview-brand-correlation/), Ahrefs analyzed 75,000 brands to see which factors correlated with brand mentions in Google's AI Overviews. Branded web mentions, meaning mentions of the brand name anywhere on the web, linked or not, showed the strongest correlation at 0.664. Branded anchors came second at 0.527 and branded search volume third at 0.392. Link metrics were weaker: referring domains at 0.295 and backlinks at 0.218. Brands in the top quarter for web mentions averaged 169 AI Overview mentions, more than ten times the 14 averaged by the next quartile down. And about 26% of the brands had no AI Overview mentions at all.",
  },
  {
    type: "p",
    content: "Ahrefs is explicit that correlation isn't causation, and the study covers Google's AI Overviews, not every AI tool. But the shape of the finding is hard to ignore: how widely your brand is discussed across the web tracks AI visibility more closely than how many links point at your site.",
  },
  {
    type: "p",
    content: "Earned and news sources. Meltwater's July 2026 analysis of prompts across eight AI platforms, as described in its [AI visibility write-up](https://www.meltwater.com/en/blog/ai-visibility-score), found earned and news sources made up 33.1% of citation domains, more than any other named category, though the mix varied by model.",
  },
  {
    type: "p",
    content: "Earned media in the academic research. Search Engine Journal's [answer engine optimization overview](https://www.searchenginejournal.com/answer-engine-optimization/280822/) points to a University of Toronto study from September 2025, which analyzed ChatGPT, Perplexity, Gemini, and Claude and found AI search overwhelmingly favored earned media.",
  },
  {
    type: "p",
    content: "Read together, these point the same direction. AI tools appear to weigh what independent sources say about you, and how often, at least as heavily as who links to you. That's the case for adding mentions to the link-building playbook, not replacing it.",
  },
  {
    type: "h2",
    content: "How AI Tools \"Learn\" Who You Are",
  },
  {
    type: "p",
    content: "It helps to understand the logic behind this, even in simplified form. AI systems build an understanding of a brand from text: what's said about it, in what context, alongside which other topics, and by whom. A brand that appears repeatedly and consistently in credible places, described the same way, becomes a recognizable entity. A brand that appears only on its own website, or whose details conflict from source to source, is harder for a system to place with confidence.",
  },
  {
    type: "p",
    content: "Ahrefs' researchers put it this way in the study: AI visibility isn't just about your website, it's about how widely your brand shows up across the web. We'd add a practical corollary. Consistency matters as much as volume. Ten mentions that describe you accurately are worth more than fifty that disagree about what you do.",
  },
  {
    type: "h2",
    content: "AI Citation Optimization: Getting Your Pages Used as Sources",
  },
  {
    type: "p",
    content: "AI citation optimization is the work of making your pages easy to retrieve, understand, and use as the basis for an answer. The levers are mostly on your own site.",
  },
  {
    type: "ul",
    content: [
      "Make sure the pages can be reached. Check robots.txt, CDN, and firewall rules so legitimate crawlers aren't blocked. Pages must be indexable and eligible to appear with a snippet to be used in Google's AI features. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) reviews begin here.",
      "Publish original, useful content. Google's guide says unique, non-commodity content is likely to influence your presence in generative AI search more than any other suggestion it lists. Original data, first-hand experience, specific examples, and clear points of view give an AI tool something it can't get from the next result.",
      "Answer the question directly. Lead sections with a clear answer, use descriptive headings, and keep pages focused. Studies show citations skew toward focused pages with headings that match the query. We cover the page-level mechanics in our AI content optimization checklist.",
      "Cover the follow-up questions. Google says AI features can use query fan-out, running several related searches to build one answer. Pages and topic clusters that cover natural follow-ups give you more chances to be a source.",
      "Support claims with named sources. Cite your data, link to original research, and keep numbers current. Accurate, verifiable pages are easier for people and systems to trust.",
      "Keep retrieval rank in mind. AirOps found that [retrieval rank was the strongest predictor of ChatGPT citation](https://www.airops.com/research/the-fan-out-effect-what-happens-between-a-query-and-a-citation). Strong traditional SEO still decides whether you're in the pool of pages an AI tool considers.",
    ],
  },
  {
    type: "h2",
    content: "AI Brand Mentions Optimization: Getting Your Name Into the Conversation",
  },
  {
    type: "p",
    content: "AI brand mentions optimization is the work of building a broad, consistent, credible presence for your brand beyond your own site. It's where most businesses have the most to gain, because it's the part that traditional SEO budgets often neglect. The goal isn't to manufacture mentions. Google's guide cautions that seeking out inauthentic mentions isn't helpful. The goal is to become genuinely worth mentioning.",
  },
  {
    type: "ul",
    content: [
      "Earn press and editorial coverage. Local news, trade publications, industry blogs, and podcasts are the sources AI tools appear to lean on. Pitch real stories: original data, a useful local angle, a notable project, or expert commentary on a timely issue. Pitch for journalists and readers, not for algorithms. Meltwater warns against pitches written to attract LLM citations instead of earning genuine editorial interest, and we agree.",
      "Publish original research people want to reference. A short survey of your customers, an analysis of your own job data, or a local pricing study can earn mentions that your service pages never will. Even small datasets work if they're honest and specific.",
      "Be present where your category is discussed. That includes industry directories, review platforms, professional associations, community groups, relevant forums, and video. Ahrefs' study found YouTube mentions had strong correlations with AI brand visibility in related analyses, which suggests video and other media formats deserve attention. Treat that as a lead to investigate, not a rule.",
      "Make your own team visible. Named experts with bios, speaking engagements, guest articles, and interviews give both readers and AI systems a clear link between your brand and real expertise.",
      "Earn reviews and testimonials. Detailed reviews on Google and relevant platforms create third-party descriptions of what you do and how well you do it. Ask honestly, respond to every review, and never fake or buy them.",
      "Keep your brand information consistent. Use the same name, description, services, and contact details everywhere. Fix conflicting profiles and outdated listings. Inconsistent facts are a common reason AI tools describe a business wrongly or skip it.",
      "Grow branded search honestly. Ahrefs found branded search volume correlated with AI visibility, and Kevin Indig's research, quoted in the same study, found brand search volume to be a strong predictor of ChatGPT mentions. Brand searches come from people who've heard of you: through referrals, community involvement, advertising, content, and coverage. It's a result of being known, which makes it a useful measure and a poor target to chase directly.",
    ],
  },
  {
    type: "h2",
    content: "Where Link Building Still Fits",
  },
  {
    type: "p",
    content: "None of this means abandoning links. Here's how we'd think about the role of each.",
  },
  {
    type: "table",
    content: [
      ["Activity", "What it still does", "What it adds in the AI era"],
      ["Earned editorial links", "Authority, referral traffic, ranking support", "Also creates a brand mention on a credible source"],
      ["Digital PR", "Links and coverage", "Builds the third-party footprint AI tools appear to use"],
      ["Directory and citation listings", "Local ranking signals", "Confirms consistent business facts across sources"],
      ["Guest content and expert quotes", "Links and exposure", "Ties named experts to your brand"],
      ["Reviews", "Local trust signals", "Provides detailed third-party descriptions"],
    ],
  },
  {
    type: "p",
    content: "The best off-page work does double duty: a well-placed feature in a respected publication earns a link and a mention. What changes is how we judge it. A mention without a link is no longer a wasted effort. A link from a page nobody reads, on a site that never discusses your industry, is worth less than it used to be.",
  },
  {
    type: "h2",
    content: "What Not to Do",
  },
  {
    type: "ul",
    content: [
      "Buying mentions or links. It's risky, and Google specifically says seeking inauthentic mentions isn't as helpful as it might seem.",
      "Spamming forums and comment sections. Self-promotional posting rarely produces credible mentions and can damage your reputation.",
      "Writing for machines in press pitches. Keyword-stuffed or quote-bait pitches get ignored.",
      "Faking reviews or testimonials. It violates platform policies and undermines trust.",
      "Ignoring accuracy. A mention with wrong details can hurt you more than no mention.",
      "Abandoning the basics. Crawlable pages, strong content, and sound technical SEO still decide whether you're retrieved at all.",
      "Expecting guarantees. Nobody can promise an AI mention or citation.",
    ],
  },
  {
    type: "h2",
    content: "How to Measure Citations and Mentions",
  },
  {
    type: "p",
    content: "Because the two behave differently, we track them separately.",
  },
  {
    type: "p",
    content: "Citations:",
  },
  {
    type: "ul",
    content: [
      "Run a prompt set across ChatGPT, Gemini, Perplexity, and Google's AI features, and record how often your pages appear as sources.",
      "Note which of your pages get cited and which don't. That tells you what content works.",
      "Check AI referral traffic in your analytics for clicks that arrive via those links.",
    ],
  },
  {
    type: "p",
    content: "Mentions:",
  },
  {
    type: "ul",
    content: [
      "In the same prompt tests, record how often your brand is named, in what context, and whether the details are correct.",
      "Track branded search volume and growth in Search Console.",
      "Monitor unlinked brand mentions across the web, using alerts or tracking tools.",
      "Compare your mention frequency against competitors for the same prompts.",
    ],
  },
  {
    type: "p",
    content: "Business impact:",
  },
  {
    type: "ul",
    content: [
      "Add \"an AI assistant like ChatGPT\" to your \"how did you hear about us?\" options.",
      "Watch calls, forms, and bookings alongside coverage and mentions.",
    ],
  },
  {
    type: "p",
    content: "Two cautions apply. First, AI answers vary a lot from run to run. SparkToro's research with Gumshoe.ai found AI tools returned the same brand list less than 1% of the time across repeated runs of a prompt, so sample repeatedly and report frequencies, not single results. We explain this in more detail in our guide to measuring AI chatbot visibility. Second, third-party visibility scores are estimates. Use them for direction.",
  },
  {
    type: "h2",
    content: "What We Expect for 2027",
  },
  {
    type: "p",
    content: "This is our own outlook, not a statistic. We expect AI tools to keep varying in what they cite and mention, so no single source or tactic will carry the whole strategy. We expect third-party credibility to keep growing in importance as AI-written content floods the web and systems look harder for independent confirmation. And we expect businesses that treat PR, reviews, content, and technical SEO as one connected effort to be better placed than those that run them in separate silos.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Approaches AI Citations and Brand Mentions",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe AI visibility optimization comes from being genuinely credible, in more places than your own website. Our approach focuses on making your pages worth citing and your brand worth mentioning, and on measuring both honestly.",
  },
  {
    type: "p",
    content: "Depending on your needs, we can help with:",
  },
  {
    type: "ul",
    content: [
      "[Link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) to earn editorial coverage, links, and the brand mentions that come with them.",
      "[SEO content services](https://www.rizingmetrics.com/services/seo-content-services) to build pages with original information that AI tools can use as sources.",
      "[AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) to improve how AI tools understand and describe your brand.",
      "[Local SEO](https://www.rizingmetrics.com/services/local-seo) to keep your profile, listings, and reviews accurate and consistent.",
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) to find crawl, content, and consistency problems holding back your visibility.",
    ],
  },
  {
    type: "p",
    content: "For related reading, see our guides on AI search presence optimization for local and service-area businesses and Google AI Overviews optimization.",
  },
  {
    type: "p",
    content: "Want to know how AI tools describe your brand today, and where you're missing from the conversation? Try our free AI audit, or contact us to talk through a plan. We'll give you a straight answer about what to build first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is AI citation optimization?",
    a: "AI citation optimization is the work of making your pages easy for AI tools to retrieve, understand, and use as sources. It centers on crawl access, original and focused content, clear answers, and strong traditional SEO. No tactic guarantees a citation.",
  },
  {
    q: "What is AI brand mentions optimization?",
    a: "It's the work of building a broad, consistent, credible presence for your brand across sources beyond your own site, so AI tools are more likely to name you accurately. It includes earned press, reviews, directories, original research, and consistent business information.",
  },
  {
    q: "What's the difference between an AI citation and a brand mention?",
    a: "A citation is a source link that an AI tool lists for its answer. A mention is your brand name appearing in the answer text. They don't always occur together: a page can be cited without the brand being named, and a brand can be named without a link.",
  },
  {
    q: "Are backlinks still important for AI visibility?",
    a: "Yes, because links help pages rank and be retrieved, and Google says its AI features are rooted in its core ranking systems. But Ahrefs' study of 75,000 brands found branded web mentions correlated much more strongly with AI Overview visibility than backlinks did: 0.664 versus 0.218.",
  },
  {
    q: "Do unlinked brand mentions help?",
    a: "They appear to. Ahrefs' study found branded web mentions, linked or unlinked, showed the strongest correlation with AI Overview brand visibility. The study shows correlation, not proof of cause, and it covers Google's AI Overviews specifically.",
  },
  {
    q: "How do I get more brand mentions?",
    a: "Earn them by being worth mentioning: pitch real stories to journalists, publish original data, build visibility for your experts, collect detailed reviews, and take part in your industry and community. Google says seeking inauthentic mentions isn't as helpful as it might seem.",
  },
  {
    q: "Is digital PR part of AI visibility optimization?",
    a: "Yes. Earned coverage creates third-party descriptions of your brand on credible sources. Meltwater's analysis found earned and news sources were the largest named category of citation domains, though the mix varied by AI model.",
  },
  {
    q: "Can AI tools mention my brand with wrong information?",
    a: "Yes. Conflicting or outdated details across the web are a common cause. Find where the incorrect information appears, such as an old listing or stale page, and fix it at the source.",
  },
  {
    q: "How do I track citations and mentions?",
    a: "Run a repeatable prompt set across ChatGPT, Gemini, Perplexity, and Google's AI features, and log how often you're cited and named. Add branded search trends, AI referral traffic, and customer-reported attribution. Treat third-party scores as estimates.",
  },
  {
    q: "Why do AI answers change so much between runs?",
    a: "These tools generate answers probabilistically, and results can shift with wording, location, and browsing behavior. SparkToro's research found the same brand list almost never repeated, so measure frequency across many runs.",
  },
  {
    q: "How long does it take to improve brand mentions?",
    a: "There's no reliable timeline. Fixing inconsistent information can show effects in weeks. Press coverage, reviews, and wider recognition build over months. Plan for gradual progress and measure it.",
  },
  {
    q: "Can an SEO agency help with AI citation and brand mention optimization?",
    a: "An agency can strengthen your content, technical foundation, local signals, and earned media. It can't guarantee that any AI tool will cite or mention you, and you should be cautious of anyone who promises it.",
  },
];
