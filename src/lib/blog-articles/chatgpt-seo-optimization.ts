import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Ask a business owner what they want from ChatGPT and you'll usually hear one of two things: \"I want to rank number one\" or \"I want to be listed.\" Both are understandable, and both rest on a slightly wrong picture of how ChatGPT works.",
  },
  {
    type: "p",
    content: "ChatGPT doesn't publish a ranked list of businesses, and it doesn't have a directory you sign up for. It searches the web, reads what it finds, and writes an answer that may cite sources and name businesses. That means ChatGPT SEO optimization is less about winning a position and more about being retrievable, credible, and easy to describe accurately.",
  },
  {
    type: "p",
    content: "This guide covers ChatGPT search optimization as we practice it at Rizing Metrics. We cover what OpenAI has documented about its crawlers, what the research suggests about which pages get cited, how to approach the \"get listed\" question honestly, and a step-by-step plan. OpenAI hasn't published how it selects sources or recommends businesses, so we'll mark where we're relying on documentation and where we're relying on outside studies. No tactic guarantees a citation or a mention.",
  },
  {
    type: "image",
    content: [
      "/images/chatgpt-seo-optimization.png",
      "Close view of hands working on a laptop keyboard and trackpad",
      "Being retrievable, credible and easy to describe accurately is the foundation of ChatGPT visibility.",
    ],
  },
  {
    type: "h2",
    content: "How ChatGPT Search Works (In Plain Terms)",
  },
  {
    type: "p",
    content: "When a ChatGPT answer needs current information, the tool can search the web, retrieve pages, and compose a response with source links. Two things follow from that:",
  },
  {
    type: "ul",
    content: [
      "Retrieval comes first. A page that isn't retrieved can't be cited. AirOps found that [retrieval rank was the strongest predictor of ChatGPT citation](https://www.airops.com/research/the-fan-out-effect-what-happens-between-a-query-and-a-citation), with a page at the top of ChatGPT's search results far more likely to be cited than one at position ten. ChatGPT also issues several related searches for one question, which AirOps calls fan-out.",
      "The answer is generated, not ranked. Even among retrieved pages, ChatGPT decides which to cite and which businesses to name. That decision varies from run to run.",
    ],
  },
  {
    type: "p",
    content: "So the work has two layers: get into the pool of retrievable pages, then be the kind of page and brand that gets used. Our guide to SEO vs. GEO vs. AEO explains how these layers relate to the rest of your search strategy.",
  },
  {
    type: "h2",
    content: "What OpenAI Has Documented",
  },
  {
    type: "p",
    content: "OpenAI's [documentation on its crawlers](https://developers.openai.com/api/docs/bots) is the most reliable first-party source we have. It describes separate user agents with separate jobs:",
  },
  {
    type: "ul",
    content: [
      "OAI-SearchBot is used to surface websites in ChatGPT's search features. OpenAI recommends allowing it in your robots.txt and allowing requests from its published IP ranges so your site appears in search results. Sites that opt out of OAI-SearchBot won't be shown in ChatGPT search answers, though they can still appear as navigational links.",
      "GPTBot crawls content that may be used to train OpenAI's generative AI foundation models. Disallowing it indicates your content shouldn't be used for training.",
      "ChatGPT-User visits a page when a user asks ChatGPT or a custom GPT a question. OpenAI says it isn't used to crawl the web automatically, that robots.txt rules may not apply because a user initiated the action, and that it isn't used to decide whether content appears in Search.",
    ],
  },
  {
    type: "p",
    content: "Two practical points follow. First, each setting is independent: OpenAI notes a site can allow OAI-SearchBot to appear in search while disallowing GPTBot to opt out of training. Second, robots.txt changes can take about 24 hours to take effect for search.",
  },
  {
    type: "p",
    content: "What the documentation doesn't tell you is how ChatGPT ranks, selects, or recommends. For that, we turn to the research.",
  },
  {
    type: "h2",
    content: "What the Research Suggests About ChatGPT Citations",
  },
  {
    type: "p",
    content: "These studies use different methods, so treat the findings as directional.",
  },
  {
    type: "p",
    content: "Business websites are a major source for local queries. BrightLocal's [study of ChatGPT search sources](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/) ran 800 manual local searches and found business websites made up 58% of sources, business mentions 27%, and directories 15%. Insites' [2026 AI Visibility Report](https://insites.com/blog/what-ai-uses-to-choose-local-businesses-and-what-it-ignores/) of 10,000 businesses across ChatGPT and Perplexity found a business's own website was the most frequently cited source.",
  },
  {
    type: "p",
    content: "Early content gets cited most. Kevin Indig's analysis for Search Engine Journal found [44.2% of ChatGPT citations came from the first 30% of a page's text](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/).",
  },
  {
    type: "p",
    content: "Headings that match the question help. An AirOps study of 16,851 queries, [covered by Search Engine Land](https://searchengineland.com/chatgpt-citations-ranking-precision-length-study-474538), found cited pages usually ranked well, used headings that closely matched the query, and stayed focused. AirOps' [analysis of structuring content for LLMs](https://www.airops.com/report/structuring-content-for-llms) found a single H1 on 87% of ChatGPT-cited pages versus 64% of Google's page-one results.",
  },
  {
    type: "p",
    content: "Freshness matters. Ahrefs' [analysis of 17 million citations](https://ahrefs.com/blog/do-ai-assistants-prefer-to-cite-fresh-content/) found ChatGPT showed the strongest preference for fresher content among the platforms it measured. Ahrefs also cautions that freshness is one factor among many.",
  },
  {
    type: "p",
    content: "Reviews and thorough footprints correlate with being named. The 8ight.AI study, [reported by PPC Land](https://ppc.land/chatgpt-names-3-4-of-tested-local-firms-with-under-25-reviews-8ight-finds/), found ChatGPT named only 3.4% of tested local firms with fewer than 25 reviews. WebFX reports that Yelp has [licensed its data to OpenAI](https://www.webfx.com/blog/ai/yelp-chatgpt/), while also noting OpenAI hasn't published how it ranks local businesses and that its own spot check didn't show Yelp citations. These are correlations from individual studies and shouldn't be read as proven causes.",
  },
  {
    type: "p",
    content: "Brand presence matters. Ahrefs' [75,000-brand study](https://ahrefs.com/blog/ai-overview-brand-correlation/) found branded web mentions correlated far more strongly with AI Overview visibility than backlinks did, though it covers Google's AI Overviews, not ChatGPT. Our guide to AI citation and brand mentions optimization covers how we apply it.",
  },
  {
    type: "p",
    content: "The pattern across these: be accessible, be retrievable for the right questions, put the answer early and clearly, stay current, and have a credible presence beyond your own site.",
  },
  {
    type: "h2",
    content: "ChatGPT SEO Optimization: A Practical Checklist",
  },
  {
    type: "h3",
    content: "1. Allow OAI-SearchBot",
  },
  {
    type: "p",
    content: "This is the most concrete step OpenAI itself recommends. Check robots.txt, your CDN, and any firewall or bot-protection settings for rules that block OAI-SearchBot or return errors to it. Allow requests from OpenAI's published IP ranges, and give changes about a day to take effect. Decide deliberately about GPTBot, since it's a separate choice about training, not search. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) reviews check crawl access for the bots that matter.",
  },
  {
    type: "h3",
    content: "2. Win retrieval with strong traditional SEO",
  },
  {
    type: "p",
    content: "Because retrieval rank predicted citation in AirOps' data, the fundamentals still decide whether you're in the pool: indexable pages, sound site structure, relevant content, internal links, and page experience. ChatGPT often searches related sub-questions, so cover the follow-ups around each topic, including cost, timing, comparisons, risks, and alternatives, with clear internal links among them.",
  },
  {
    type: "h3",
    content: "3. Put the answer first",
  },
  {
    type: "p",
    content: "Lead each section with a direct, complete answer, then add context and caveats. Given how much citation seems to come from the early part of a page, open with the core answer and state clearly what the page covers. Use one H1 and a logical heading hierarchy, and write headings that describe or ask what the section answers. Keep paragraphs short and self-contained. Our AI content optimization checklist covers the page-level details.",
  },
  {
    type: "h3",
    content: "4. Stay focused",
  },
  {
    type: "p",
    content: "AirOps found tightly focused pages tended to outperform broad ones. Give each page one clear job, and answer that question thoroughly instead of trying to cover everything.",
  },
  {
    type: "h3",
    content: "5. Publish information only you can provide",
  },
  {
    type: "p",
    content: "Original data, first-hand experience, specific examples, and honest ranges give ChatGPT a reason to use your page instead of summarizing the same facts from elsewhere. This echoes Google's emphasis on unique, non-commodity content, and we've seen no reason it would be less true for ChatGPT.",
  },
  {
    type: "h3",
    content: "6. Keep important pages current",
  },
  {
    type: "p",
    content: "Review pages that cover fast-changing facts, such as pricing, regulations, product details, and statistics, on a schedule. Update the substance, then the visible date. Don't change dates without changing content.",
  },
  {
    type: "h3",
    content: "7. Make your business facts consistent everywhere",
  },
  {
    type: "p",
    content: "Use one name, address, phone number, set of services, and hours across your website, Google Business Profile, Yelp, Facebook, directories, and industry sites. Conflicting information is a common reason AI tools describe a business wrongly or skip it. Our guide to AI search presence optimization for local and service-area businesses covers the local side in detail.",
  },
  {
    type: "h3",
    content: "8. Earn detailed reviews and credible mentions",
  },
  {
    type: "p",
    content: "Ask satisfied customers for reviews that mention the service and the place, and respond to every one. Pursue local press, industry publications, partner pages, and community involvement. Never buy or fake reviews or mentions. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) approach focuses on earning coverage honestly.",
  },
  {
    type: "h3",
    content: "9. Show who stands behind the content",
  },
  {
    type: "p",
    content: "Add real author names, bios, credentials, and contact details, and link to the primary sources you cite. This helps readers and gives any system evaluating your page more to go on.",
  },
  {
    type: "h3",
    content: "10. Check how ChatGPT describes you, and fix errors at the source",
  },
  {
    type: "p",
    content: "Ask ChatGPT the questions your customers ask, several times, on different days. If it says something wrong, trace the error to its origin, such as an old listing, a stale page, or conflicting profiles, and fix it there. You can't edit ChatGPT's answer directly, but you can fix what it reads.",
  },
  {
    type: "h2",
    content: "How to Get Your Business Listed in ChatGPT",
  },
  {
    type: "p",
    content: "This is a question we get constantly, and the honest answer has three parts.",
  },
  {
    type: "p",
    content: "There's no submission form we're aware of. We found no OpenAI documentation describing a way to submit a business for inclusion in ChatGPT's organic answers, and no directory to join. If a vendor claims they can \"list\" you directly in ChatGPT, ask exactly what they mean and how it works.",
  },
  {
    type: "p",
    content: "\"Listed\" really means \"findable, consistent, and credible.\" In practice, getting a business named by ChatGPT comes down to having an accessible, well-structured website, an accurate and complete Google Business Profile, consistent listings on the major platforms, a healthy base of detailed reviews, and mentions on credible third-party sites. Those are the sources the research shows ChatGPT drawing on.",
  },
  {
    type: "p",
    content: "Paid placement is a separate thing. OpenAI's documentation mentions OAI-AdsBot, which validates pages submitted as ads on ChatGPT, so advertising exists as its own channel with its own rules. It's distinct from organic citations, and nothing in OpenAI's documentation suggests that advertising influences organic results.",
  },
  {
    type: "p",
    content: "For local and service-area businesses, we'd put your Google Business Profile, your Yelp and Facebook profiles, your core industry directories, and your website's service and location pages at the center of the plan. Our guide to how to rank in Perplexity and Gemini covers the overlapping local work.",
  },
  {
    type: "h2",
    content: "What Doesn't Work",
  },
  {
    type: "ul",
    content: [
      "Blocking OAI-SearchBot, then expecting citations. OpenAI says opted-out sites won't be shown in ChatGPT search answers.",
      "Confusing the bots. Blocking GPTBot affects training, not search. Allowing ChatGPT-User doesn't govern search either.",
      "Chasing llms.txt and special markup. We've found no OpenAI documentation requiring them, and the large studies don't show a meaningful effect. See our guide on what llms.txt is.",
      "Faking freshness or reviews. It misleads readers and violates platform policies.",
      "Mass-produced pages. Thin, near-duplicate content adds nothing.",
      "Optimizing for ChatGPT only. Each AI tool retrieves differently, so track them separately.",
      "Expecting guarantees. Nobody can promise a ChatGPT citation or mention.",
    ],
  },
  {
    type: "h2",
    content: "How to Measure ChatGPT Visibility",
  },
  {
    type: "h3",
    content: "Directly measurable",
  },
  {
    type: "ul",
    content: [
      "Server logs. Confirm OAI-SearchBot requests are reaching your site and not being blocked.",
      "Referral traffic. Look for visits from chatgpt.com in your analytics. It's usually small but can convert well.",
      "Search Console and branded search. A rise in people searching for you by name can follow broader visibility.",
      "Conversions and customer-reported attribution. Add \"ChatGPT or another AI assistant\" to your \"how did you hear about us?\" options.",
    ],
  },
  {
    type: "h3",
    content: "Estimated or sampled",
  },
  {
    type: "ul",
    content: [
      "Prompt testing. Run a set of realistic prompts repeatedly, and record how often you're cited and named, how you're described, and which sources and competitors appear.",
      "Tracking tools. Useful for direction, with estimated numbers.",
    ],
  },
  {
    type: "p",
    content: "ChatGPT answers vary a lot between runs. SparkToro's research with Gumshoe.ai found AI tools [rarely returned the same brand list twice](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/), so measure how often you appear across many runs, not a single result. Our guide to measuring AI chatbot visibility explains the process.",
  },
  {
    type: "h2",
    content: "What We Expect for 2027",
  },
  {
    type: "p",
    content: "This is our own outlook, not a statistic. We expect OpenAI to keep changing how ChatGPT searches, shows sources, and handles local and shopping queries, so any plan should be built to adapt. We expect the basics OpenAI has documented, allowing the right crawlers and managing them independently, to stay important. And we expect the durable advantages to be the same ones that help in every search channel: accessible pages, direct and original answers, current information, and a credible, consistent presence across the web.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe ChatGPT SEO optimization is built on the same foundation as strong SEO: a site that bots can reach, content that shows real expertise, and a reputation others can verify. Our approach focuses on making sure ChatGPT can access and understand your site, building pages that answer real questions, and strengthening the profiles and mentions that confirm who you are.",
  },
  {
    type: "p",
    content: "Depending on your needs, we can help with:",
  },
  {
    type: "ul",
    content: [
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) and [technical SEO](https://www.rizingmetrics.com/services/technical-seo) review to check crawler access, indexing, and structure.",
      "[SEO content services](https://www.rizingmetrics.com/services/seo-content-services) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) for answer-first, original pages.",
      "[AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) to improve how AI tools describe and cite your business.",
      "[Local SEO](https://www.rizingmetrics.com/services/local-seo) and [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) for accurate profiles, reviews, and earned mentions.",
    ],
  },
  {
    type: "p",
    content: "Curious whether ChatGPT can reach your site, and what it says about you? Try our free AI audit, or contact us to talk through a plan. We'll give you a straight answer about what to fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is ChatGPT SEO optimization?",
    a: "It is the work of making your site and brand accessible, useful, and credible enough for ChatGPT to retrieve, cite, and describe accurately. It combines crawler access, strong traditional SEO, clear answer-first content, and a consistent presence across the web. No tactic guarantees a citation.",
  },
  {
    q: "What is ChatGPT search optimization?",
    a: "It is a closely related term for improving how your pages and brand appear in ChatGPT's search features, including citations and business mentions. OpenAI hasn't published how it chooses sources, so the work relies on documentation, studies, and testing.",
  },
  {
    q: "Should I allow OAI-SearchBot?",
    a: "If you want your site to appear in ChatGPT search results, OpenAI recommends allowing OAI-SearchBot in robots.txt and allowing requests from its published IP ranges. OpenAI says sites that opt out won't be shown in ChatGPT search answers, though they can still appear as navigational links.",
  },
  {
    q: "What's the difference between OAI-SearchBot, GPTBot, and ChatGPT-User?",
    a: "OAI-SearchBot surfaces sites in ChatGPT search. GPTBot crawls content that may be used to train OpenAI's models. ChatGPT-User visits pages when a user asks a question, and OpenAI says robots.txt rules may not apply to it. The settings are independent.",
  },
  {
    q: "Can I get my business listed in ChatGPT?",
    a: "We found no OpenAI documentation describing a submission process for organic answers. Getting named comes down to being findable, consistent, and credible: an accessible website, accurate profiles and listings, detailed reviews, and third-party mentions.",
  },
  {
    q: "Does ranking on Google help me get cited by ChatGPT?",
    a: "It appears to help. AirOps found retrieval rank was the strongest predictor of ChatGPT citation. Strong traditional SEO improves your chances of being retrieved, but it doesn't guarantee being cited.",
  },
  {
    q: "How should I structure pages for ChatGPT?",
    a: "Use one H1 and a logical heading hierarchy, write headings that match the question, lead sections with a direct answer, keep paragraphs short and self-contained, and stay focused on one topic per page. Research suggests early content is cited most often.",
  },
  {
    q: "Do reviews matter for ChatGPT recommendations?",
    a: "They appear to. One study found ChatGPT named only 3.4% of tested local firms with fewer than 25 reviews, though correlation isn't proof of cause. Detailed reviews that mention services and locations give AI more context.",
  },
  {
    q: "Does schema markup or llms.txt help with ChatGPT?",
    a: "We found no OpenAI documentation requiring either, and large studies haven't shown a meaningful effect on AI citations. Use structured data where it accurately matches visible content, and don't expect it to earn citations on its own.",
  },
  {
    q: "How can I track whether ChatGPT mentions my business?",
    a: "Check server logs for OAI-SearchBot, look for chatgpt.com referrals in analytics, and run a repeatable prompt set to record how often you're cited and named. Track frequency over time, since individual answers vary.",
  },
  {
    q: "How long does ChatGPT SEO optimization take?",
    a: "There's no reliable timeline. Crawler access changes can take about a day to register, while content, reviews, and brand presence take months. Measure monthly and look for trends.",
  },
  {
    q: "Can an SEO agency help with ChatGPT SEO?",
    a: "An agency can fix crawler access, structure your content, strengthen your listings and mentions, and set up honest measurement. It can't guarantee ChatGPT will cite or name you, and you should be cautious of anyone who promises it.",
  },
];
