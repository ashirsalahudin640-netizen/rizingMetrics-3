import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "A few years ago, many website owners added a short block of lines to their robots.txt file to keep AI companies out. The advice was simple: if you don’t want AI using your content, block the bots.",
  },
  {
    type: "p",
    content: "That advice is now out of date. AI companies no longer run a single crawler. Most run separate bots for separate jobs, and blocking the wrong one can quietly remove your business from the AI answers your customers are reading.",
  },
  {
    type: "p",
    content: "This guide explains the difference between AI training bots and AI search crawlers, what happens when you block each one, and how to decide what is right for your business. If you want help auditing your own setup, our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) team does this kind of review every day.",
  },
  {
    type: "image",
    content: [
      "/images/block-ai-training-bots-vs-ai-search-crawlers.jpg",
      "A row of black server cabinets with mesh doors and red and blue network cables visible inside",
      "Crawlers are automated visitors, and robots.txt is how a site tells each one what it may do.",
    ],
  },
  {
    type: "h2",
    content: "Why “Block AI Crawlers” Is No Longer One Decision",
  },
  {
    type: "p",
    content: "When people say “block AI crawlers,” they usually mean one of two very different things:",
  },
  {
    type: "ul",
    content: [
      "Stopping your content from being used to train AI models. This is about how future models learn.",
      "Stopping your content from appearing in AI search answers. This is about whether tools like ChatGPT search, Claude, or Perplexity can find, cite, and link to you today.",
    ],
  },
  {
    type: "p",
    content: "These are separate goals, and the major AI companies now give you separate switches for them. OpenAI’s [crawler documentation](https://developers.openai.com/api/docs/bots) says each setting is independent of the others, and gives the example of allowing its search bot so you can appear in search results while disallowing its training bot.",
  },
  {
    type: "p",
    content: "Treating them as one decision is the most common mistake we see. A blanket block can protect your content from training and also make you invisible in AI search.",
  },
  {
    type: "h2",
    content: "The Three Types of AI Bots",
  },
  {
    type: "p",
    content: "Most AI companies now run three kinds of bots. The names differ, but the pattern is similar.",
  },
  {
    type: "h3",
    content: "1. Training crawlers",
  },
  {
    type: "p",
    content: "These collect web content that may be used to train or improve AI models.",
  },
  {
    type: "ul",
    content: [
      "GPTBot (OpenAI). OpenAI says it is used to crawl content that may be used in training its generative AI foundation models, and that disallowing it indicates your content should not be used for that purpose.",
      "ClaudeBot (Anthropic). Anthropic describes it as collecting web content that could potentially contribute to model training.",
      "Google-Extended (Google). This is a robots.txt token rather than a separate crawler. Google says it lets publishers manage whether content crawled by Google is used for training future Gemini-family models and for grounding in certain Google generative AI products outside of Search.",
    ],
  },
  {
    type: "h3",
    content: "2. Search crawlers",
  },
  {
    type: "p",
    content: "These index content so it can be surfaced and linked in AI-powered search results.",
  },
  {
    type: "ul",
    content: [
      "OAI-SearchBot (OpenAI). OpenAI says sites that opt out will not be shown in ChatGPT search answers, though they can still appear as navigational links. OpenAI recommends allowing it if you want to appear in those results.",
      "Claude-SearchBot (Anthropic). Anthropic says blocking it prevents indexing your content for search optimization, which may reduce your visibility and accuracy in user search results.",
      "PerplexityBot (Perplexity). Perplexity says it is designed to surface and link websites in its search results and is not used to crawl content for AI foundation models.",
    ],
  },
  {
    type: "h3",
    content: "3. User-initiated fetchers",
  },
  {
    type: "p",
    content: "These visit a page when a specific person asks an AI tool about it: ChatGPT-User, Claude-User, and Perplexity-User.",
  },
  {
    type: "p",
    content: "Their rules differ. OpenAI says that because these actions are user-initiated, robots.txt rules may not apply to ChatGPT-User. Perplexity says its user fetcher generally ignores robots.txt for the same reason. Anthropic states that Claude-User does honor robots.txt, and that disabling it may reduce your visibility for user-directed web search.",
  },
  {
    type: "p",
    content: "The takeaway: a robots.txt file is a request, not a lock, and different bots treat it differently.",
  },
  {
    type: "h2",
    content: "What Happens When You Block Each One",
  },
  {
    type: "table",
    content: [
      ["If you block...", "What it generally does", "What it may cost you"],
      ["Training bots (GPTBot, ClaudeBot, Google-Extended)", "Signals that your content should not be used to train future models", "Nothing in traditional search. Effects on AI visibility are not well established"],
      ["Search crawlers (OAI-SearchBot, Claude-SearchBot, PerplexityBot)", "Keeps your pages out of that tool’s search index", "You may not be cited or linked in that tool’s answers"],
      ["User fetchers (where honored)", "Stops the tool from opening your page when a user asks", "The tool can’t read your page on request"],
      ["Everything with a blanket rule", "All of the above", "Visibility across AI search, plus possible side effects on regular crawlers if written carelessly"],
    ],
  },
  {
    type: "p",
    content: "Search Engine Journal’s coverage of Anthropic’s bot documentation puts the shift plainly: the blanket “block AI crawlers” strategy many sites adopted in 2024 no longer works the way it did. Blocking ClaudeBot stops training data collection but does nothing about Claude-SearchBot or Claude-User, and the same is true on OpenAI’s side.",
  },
  {
    type: "h2",
    content: "The Google Exception",
  },
  {
    type: "p",
    content: "Google works differently from the others, and this is where many site owners get confused.",
  },
  {
    type: "p",
    content: "Google uses Googlebot to crawl for Search, and Google says your content may be used by Search, including its generative AI features, when you make it available to Googlebot. You cannot block AI Overviews by blocking a separate “AI search bot,” because there isn’t one.",
  },
  {
    type: "p",
    content: "What you can do is use the controls Google documents in [Control how your content is used for generative AI at Google](https://developers.google.com/search/docs/fundamentals/gen-ai-controls):",
  },
  {
    type: "ul",
    content: [
      "Google-Extended in robots.txt limits AI model training and grounding in Google’s non-Search generative AI products, such as the Gemini app. Google states that it doesn’t affect your inclusion in Google Search and isn’t a ranking signal. You can read the details in Google’s [Google-Extended overview](https://developers.google.com/crawling/docs/google-extended).",
      "A Search generative AI control in Search Console manages whether your content is used for grounding or displayed in AI features in Search, such as AI Overviews and AI Mode.",
      "Snippet controls such as nosnippet, data-nosnippet, and max-snippet can limit how much of your content is used as a direct input.",
      "noindex keeps a page out of Google Search entirely, including its AI features.",
    ],
  },
  {
    type: "p",
    content: "Google also notes that Google-Extended doesn’t prevent similar content from other sites from being used, and that your site might still be mentioned or linked in AI responses if other sites mention or link to you.",
  },
  {
    type: "p",
    content: "For most businesses, the practical point is this: disallowing Google-Extended will not remove you from Google Search or AI Overviews. Trying to do that takes the other controls, and for most businesses that is the wrong goal.",
  },
  {
    type: "h2",
    content: "How Many Sites Are Choosing the Middle Path",
  },
  {
    type: "p",
    content: "A growing number of site owners are splitting the decision. Hostinger analyzed 66.7 billion bot requests, and Search Engine Journal reported that OpenAI’s search crawler coverage grew from 4.7% to over 55% of sites in the sample, while its training crawler coverage dropped from 84% to 12%. In other words, many sites are welcoming search bots and refusing training bots.",
  },
  {
    type: "p",
    content: "That is one hosting company’s dataset, and what other site owners do isn’t evidence that it is right for you. But it shows that the “allow search, limit training” approach has become a common middle path.",
  },
  {
    type: "h2",
    content: "So What Should Your Business Do?",
  },
  {
    type: "p",
    content: "There is no universal answer, and we would be wary of anyone who gives you one. Here is how we think about it at Rizing Metrics.",
  },
  {
    type: "h3",
    content: "If you are a local or service business",
  },
  {
    type: "p",
    content: "Most of the businesses we work with want to be found. A plumber, dentist, restaurant, or contractor gets little benefit from keeping AI search tools away and a clear benefit from being recommended. In that case, we generally suggest allowing search crawlers, and treating training bots as a separate business decision.",
  },
  {
    type: "p",
    content: "Customers are already using these tools. BrightLocal’s [Local Consumer Review Survey 2026](https://www.brightlocal.com/research/local-consumer-review-survey/) found that the share of consumers using AI tools for local business recommendations rose from 6% to 45% in one year. That is one survey, but if your customers ask AI for recommendations, blocking the bots that power those answers works against you.",
  },
  {
    type: "h3",
    content: "If your content is your product",
  },
  {
    type: "p",
    content: "Publishers, paid research firms, course creators, and original data sources have a stronger case for blocking training bots. Their content is the thing of value, and having it absorbed into a model without compensation is a real business concern. Many will still want to allow search crawlers so they can earn citations and traffic. Some will decide to block everything. All of those are legitimate choices.",
  },
  {
    type: "h3",
    content: "If you are unsure",
  },
  {
    type: "p",
    content: "Start with the middle path: allow the search crawlers, decide on training bots deliberately, and review it every few months. This is a reversible decision. You can tighten or loosen it as the market changes.",
  },
  {
    type: "p",
    content: "One honest caveat: nobody can say with confidence what blocking training bots does to your long-term visibility inside AI tools. It may change how well models know your brand when they answer without searching, but that is an open question, not a proven effect. We would not promise a business owner either outcome.",
  },
  {
    type: "h2",
    content: "How to Set It Up in robots.txt",
  },
  {
    type: "p",
    content: "Here is an example that allows AI search crawlers and asks training crawlers not to use your content. It is an illustration, not something to paste in blindly.",
  },
  {
    type: "code",
    content: "# AI search crawlers: allowed\nUser-agent: OAI-SearchBot\nAllow: /\n\nUser-agent: Claude-SearchBot\nAllow: /\n\nUser-agent: PerplexityBot\nAllow: /\n\n# AI training crawlers: opted out\nUser-agent: GPTBot\nDisallow: /\n\nUser-agent: ClaudeBot\nDisallow: /\n\nUser-agent: Google-Extended\nDisallow: /",
  },
  {
    type: "p",
    content: "A few things to check before you use it:",
  },
  {
    type: "ul",
    content: [
      "Look at your existing rules first. If your file has a User-agent: * group that disallows everything or large sections, bots without their own group may fall under it. Naming a bot explicitly gives it its own instructions.",
      "Put the file at the root of each subdomain. Anthropic’s guidance notes that you need to apply rules for every subdomain you want to opt out.",
      "Do not rely on IP blocking alone. Anthropic states that blocking its IP addresses may not work correctly and can prevent it from reading your robots.txt file at all.",
      "Allow time for changes. OpenAI and Perplexity both say it can take up to about 24 hours for their systems to reflect robots.txt updates.",
      "Check your firewall and CDN. OpenAI and Perplexity publish IP ranges and recommend allowing them if you want to appear in search. A security rule or bot-protection setting can block good crawlers even when robots.txt allows them.",
      "Remember what robots.txt can’t do. It is a voluntary standard and not a security measure. For private pages, use a login. Anthropic has also said it has begun recognizing a machine-readable “no AI training” signal based on IETF aipref work, and that how these settings are read may change as standards evolve, so keep an eye on your documentation.",
    ],
  },
  {
    type: "image",
    content: [
      "/images/block-ai-training-bots-vs-ai-search-crawlers-2.jpg",
      "Close-up of colorful programming code on a dark computer screen",
      "A small change to a robots.txt rule can decide whether a search crawler can read your site at all, so test every edit.",
    ],
  },
  {
    type: "h2",
    content: "Mistakes We See Most Often",
  },
  {
    type: "ul",
    content: [
      "Copying a block list from a blog post. Many lists from 2024 treat every AI bot the same. Some of the user agents on them have since split into several.",
      "Blocking search crawlers by accident. A rule meant to stop training can end up covering search bots too, especially with wildcard rules or broad security settings.",
      "Assuming Google-Extended protects you from AI Overviews. It doesn’t, per Google’s own documentation.",
      "Never checking server logs. Your logs show which bots actually visit. Without that, you are guessing.",
      "Making the decision once and forgetting it. Bot names, behaviors, and documentation change. Review your file at least a couple of times a year.",
      "Believing blocking has no cost. Every setting has a tradeoff, and the right balance depends on whether you want to be found or protected.",
    ],
  },
  {
    type: "h2",
    content: "What to Do Next",
  },
  {
    type: "ul",
    content: [
      "Open your robots.txt file at yourdomain.com/robots.txt and read it line by line.",
      "Decide separately: Do you want AI search tools to cite you? Do you want your content used for training?",
      "Update your rules to reflect those two decisions.",
      "Check your CDN, firewall, and security plugin settings for bot blocking that conflicts with your choices.",
      "Confirm the changes in your server logs after a few weeks.",
      "Make sure the content those crawlers find is worth citing, which is where [SEO content](https://www.rizingmetrics.com/services/seo-content-services) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) matter.",
    ],
  },
  {
    type: "p",
    content: "Allowing a crawler in does not guarantee you will be cited. It simply removes one barrier. Clear content, accurate business information, and real authority still do the work.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Can Help",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe AI visibility is a strategy decision, not a copy-and-paste one. Our approach focuses on understanding your business first: what you want to be found for, what you want to protect, and how your customers actually search.",
  },
  {
    type: "p",
    content: "We review your robots.txt, server settings, and technical foundation as part of a [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit), and our [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) work looks at how your business is understood across AI-powered search. We are a Maryland-based agency serving businesses across the United States, and we will tell you plainly what we find and what we would change.",
  },
  {
    type: "tip",
    content: "You can start with our [free AI audit](https://www.mygrowthos.ai/), see our [pricing](https://www.rizingmetrics.com/pricing), or [book a free 15-minute consultation](https://www.rizingmetrics.com/contact).",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is the difference between an AI training bot and an AI search crawler?",
    a: "A training bot collects content that may be used to train future AI models. A search crawler indexes content so it can be surfaced and linked in AI-powered search answers. The two are separate bots with separate robots.txt rules.",
  },
  {
    q: "If I block GPTBot, will I disappear from ChatGPT?",
    a: "Not for that reason alone. OpenAI says each setting is independent, and that GPTBot relates to training while OAI-SearchBot controls whether your site appears in ChatGPT search results.",
  },
  {
    q: "If I block OAI-SearchBot, what happens?",
    a: "OpenAI says sites that opt out of OAI-SearchBot will not be shown in ChatGPT search answers, though they can still appear as navigational links.",
  },
  {
    q: "Does blocking Google-Extended remove me from Google Search or AI Overviews?",
    a: "No. Google says Google-Extended doesn’t affect inclusion in Google Search and isn’t used as a ranking signal. To control how your content appears in Search’s generative AI features, Google points to other controls, such as the Search generative AI control in Search Console and snippet directives.",
  },
  {
    q: "Do AI user fetchers like ChatGPT-User follow robots.txt?",
    a: "It varies. OpenAI says robots.txt rules may not apply to ChatGPT-User because actions are user-initiated, and Perplexity says Perplexity-User generally ignores robots.txt. Anthropic says Claude-User honors robots.txt.",
  },
  {
    q: "Should I block all AI crawlers?",
    a: "Only if you have a clear business reason. A blanket block protects your content from training but can also remove you from AI search results. Most businesses that want customers to find them are better served by a more selective approach.",
  },
  {
    q: "Can blocking AI bots hurt my regular SEO?",
    a: "Blocking AI-specific bots does not affect Googlebot. The risk comes from careless rules, such as a broad wildcard disallow or an over-aggressive firewall, that block regular search crawlers too. Test your changes.",
  },
  {
    q: "How long does it take for robots.txt changes to work?",
    a: "OpenAI and Perplexity both say it can take up to about 24 hours for their systems to adjust. Other bots may vary.",
  },
  {
    q: "Is robots.txt enough to protect private or paid content?",
    a: "No. Robots.txt is a voluntary standard that well-behaved crawlers follow. For private or paid content, use authentication and access controls.",
  },
  {
    q: "Can an SEO agency help me decide what to block?",
    a: "Yes. An agency can review your robots.txt, server logs, and firewall settings, explain the tradeoffs for your business, and make sure your decisions don’t accidentally harm your search visibility.",
  },
];
