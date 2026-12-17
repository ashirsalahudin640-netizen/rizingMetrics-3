// Real article bodies, keyed by post slug.
//
// WHY THIS FILE EXISTS
// Only the featured post had a body. Every other post fell through to a
// hardcoded template in Article.tsx that interpolated the excerpt and category
// into otherwise identical copy — so ten URLs shared roughly half their
// sentences. That is duplicate content, not thin content, and it is a
// site-quality signal rather than ten independently weak pages.
//
// Bodies live here rather than in blog-data.ts to keep the post index readable.
// Each is written for a Maryland reader with commercial intent, opens sections
// with question-form H2s so answer engines can extract them, and links to the
// service page it maps to in lib/blog-service-map.ts.

import type { ArticleSection } from "@/lib/blog-data";
import { articleBodies } from "@/lib/blog-articles";

export const bodies: Record<string, ArticleSection[]> = {
  // Supports /services/ai-visibility-optimization. Target: "how to get recommended
  // by AI search engines".
  //
  // Built on Google's generative AI features guide (May 2026), OpenAI's and
  // Anthropic's crawler docs, Ahrefs (AI citation overlap; 75,000-brand
  // correlations, Dec 2025) and BrightLocal (2026 consumer survey; Local AI
  // Visibility Study). The 2027 section is flagged as our expectation, not fact.
  "how-to-get-recommended-by-ai-search-engines": [
    {
      type: "p",
      content: "More buyers now ask an AI assistant who to hire before they ever open a search results page. BrightLocal's [2026 Local Consumer Review Survey](https://www.brightlocal.com/research/local-consumer-review-survey/) found that AI tools rose from 6% to 45% of the sources US consumers use to find local businesses in a single year. If an AI answer names three companies and yours isn't one of them, you may never know you lost the customer.",
    },
    {
      type: "p",
      content: "Here is our direct answer on how to get recommended by AI search engines. There is no trick. AI systems recommend businesses that they can access, that publish content with real value beyond common knowledge, and that trustworthy third parties describe consistently. Google says this itself: in its [official guide to generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), published in May 2026, it states that optimizing for generative AI search is still SEO.",
    },
    {
      type: "p",
      content: "No one can guarantee a recommendation, and each platform behaves differently. This guide covers what the evidence supports, what to skip, a step-by-step plan, how to measure results and what we expect to matter going into 2027. We mark where something is official guidance, where it is research and where it is our own view.",
    },
    {
      type: "image",
      content: [
        "/images/how-to-get-recommended-by-ai-search-engines.png",
        "Two colleagues at a shared desk working through a plan, one taking notes while the other points across the table, with a laptop open in front of them",
        "AI recommendations come from the same groundwork as good SEO: access, original content and a reputation others confirm.",
      ],
    },
    {
      type: "h2",
      content: "How AI Search Engines Decide What to Recommend",
    },
    {
      type: "p",
      content: "An AI search engine doesn't read the whole web when you ask a question. It retrieves a set of pages, then writes an answer from them. Google says its generative AI features work by pulling content from its Search index using techniques such as retrieval-augmented generation and query fan-out, where one question is broken into several related searches. [Search Engine Journal's coverage of the guide](https://www.searchenginejournal.com/googles-new-ai-search-guide-calls-aeo-and-geo-still-seo/575026/) explains this well.",
    },
    {
      type: "p",
      content: "Other platforms use their own sources. OpenAI says [OAI-SearchBot](https://developers.openai.com/api/docs/bots) surfaces websites in ChatGPT's search features, and Anthropic says [Claude-SearchBot](https://support.claude.com/en/articles/8896518-does-anthropic-crawl-the-web-and-how-can-site-owners-block-the-crawler) indexes content for Claude's search results.",
    },
    {
      type: "p",
      content: "The sources differ enough to matter. In an [Ahrefs study](https://ahrefs.com/blog/ai-search-overlap/) of roughly 15,000 prompts, on average only about 12% of URLs cited by AI assistants also ranked in Google's top 10 for the original prompt, and only about 8% for ChatGPT. Ahrefs' earlier AI Overviews research found about 76% of those citations came from top-10 pages, so Google's own AI features lean much more on traditional rankings than ChatGPT does. These are point-in-time studies with their own methods, but the lesson holds: ranking well on Google helps, and it doesn't cover every platform.",
    },
    {
      type: "h2",
      content: "What Google Says to Do, and What to Skip",
    },
    {
      type: "p",
      content: "Google's guide is the clearest official statement so far. It names tactics you can ignore for Google's AI features:",
    },
    {
      type: "ul",
      content: [
        "llms.txt and other machine-readable files, or Markdown versions of pages. Google says none are needed.",
        "Chunking content into small pieces. Google says its systems can understand multiple topics on one page.",
        "Rewriting content for AI. Google says its systems understand synonyms and meaning.",
        "Seeking inauthentic mentions. Google says this isn't as helpful as it might seem, because its ranking systems favor quality and other systems block spam.",
        "Special schema. Structured data isn't required, and there is no special markup for generative AI. Keep using it for rich results.",
      ],
    },
    {
      type: "p",
      content: "What Google says to focus on is familiar. It stresses unique, useful content it calls \"non-commodity,\" meaning content that offers insight beyond what everyone already knows. It says pages need to be indexed and eligible to show with a snippet, and it recommends good crawling practices, semantic HTML, JavaScript SEO best practices, good page experience and less duplicate content. For local businesses, it recommends keeping your Google Business Profile accurate.",
    },
    {
      type: "p",
      content: "One caveat: this guidance covers Google. As Search Engine Journal notes, it doesn't settle how ChatGPT, Perplexity or others weigh signals.",
    },
    {
      type: "h2",
      content: "Step 1: Make Sure AI Systems Can Reach Your Site",
    },
    {
      type: "p",
      content: "An AI engine can't recommend what it can't read. Check access first, because it's the cheapest fix.",
    },
    {
      type: "p",
      content: "Confirm your key pages are indexed and not blocked by robots.txt, a noindex tag, a login wall or a security setting that blocks unfamiliar bots. Then decide deliberately which AI crawlers you allow. Each platform separates search crawlers from training crawlers:",
    },
    {
      type: "table",
      content: [
        ["Crawler", "Operator", "Purpose", "If you block it"],
        ["Googlebot", "Google", "Search, including AI Overviews and AI Mode", "Pages aren't indexed, so they aren't eligible"],
        ["OAI-SearchBot", "OpenAI", "ChatGPT search results", "Your site isn't shown in ChatGPT search answers, though it may appear as a navigational link"],
        ["ChatGPT-User", "OpenAI", "Fetches pages when a user asks", "OpenAI says robots.txt rules may not apply to these requests"],
        ["GPTBot", "OpenAI", "Training data for models", "Signals your content shouldn't be used for training"],
        ["Claude-SearchBot", "Anthropic", "Indexing for Claude's search results", "May reduce your visibility and accuracy in results"],
        ["Claude-User", "Anthropic", "Retrieval when a Claude user asks", "May reduce visibility in user-directed search"],
        ["ClaudeBot", "Anthropic", "Training data collection", "Signals your content shouldn't be used for training"],
      ],
    },
    {
      type: "p",
      content: "Whether to allow training crawlers is a business decision, and you can allow search crawlers while blocking training ones. OpenAI recommends allowing OAI-SearchBot if you want to appear in ChatGPT search, and says robots.txt changes can take about 24 hours to take effect.",
    },
    {
      type: "p",
      content: "In practice, also check that a CDN or firewall isn't silently blocking these bots, that important content isn't hidden behind scripts or inside images and PDFs, and that your pages load fast on mobile. Our [Technical SEO](/services/technical-seo) and [Website SEO Audit](/services/website-seo-audit) work starts with exactly these checks.",
    },
    {
      type: "h2",
      content: "Step 2: Publish Content Worth Citing",
    },
    {
      type: "p",
      content: "Google's \"non-commodity\" idea is the most useful test we know for AI-era content. A page like \"7 Tips for Hiring a Contractor\" can be written by anyone, and AI already knows its contents. A page that explains what a real project cost, what went wrong and what you'd do differently gives an AI system something it can't get elsewhere.",
    },
    {
      type: "p",
      content: "For a business, that usually means:",
    },
    {
      type: "ul",
      content: [
        "First-hand evidence: real projects, photos, results and customer situations with context.",
        "Honest pricing guidance: what affects cost, with ranges where you can share them.",
        "Clear comparisons: including when your service isn't the right fit, which is also what builds trust.",
        "Direct answers to real questions, followed by depth. We recommend this because it helps readers, not as a trick. Google says you don't need to chunk or rewrite pages for AI.",
        "Current information: update pages when prices, services or regulations change.",
      ],
    },
    {
      type: "p",
      content: "Because AI tools break a question into related sub-questions, a strong page covers the surrounding questions too: what it costs, how long it takes, what the process looks like, what can go wrong and how to choose. Our [SEO Content Services](/services/seo-content-services) are built around this kind of useful, specific content.",
    },
    {
      type: "h2",
      content: "Step 3: Build Evidence About You Beyond Your Own Website",
    },
    {
      type: "p",
      content: "AI systems don't rely only on what you say about yourself. The strongest research we've seen points to what others say.",
    },
    {
      type: "p",
      content: "In an [Ahrefs study of 75,000 brands](https://ahrefs.com/blog/ai-brand-visibility-correlations) published in December 2025, YouTube mentions showed the strongest correlation with AI visibility (about 0.74). Branded web mentions came next, at roughly 0.66 to 0.71 depending on the platform. Ahrefs is clear that these are correlations, not proof of cause, and the study covered established brands, so the pattern may not scale down directly to a small local business. It still fits what Google says: AI features can surface what is said about products and services across blogs, videos and forums.",
    },
    {
      type: "p",
      content: "For local businesses, BrightLocal's [Local AI Visibility Study](https://www.brightlocal.com/research/local-ai-visibility-study/) analyzed about 1.9 million citations. In its [breakdown of sources](https://www.brightlocal.com/resources/ai-directory-sources/), Google Business Profile was the most-cited source, at 28.63% of citations and appearing for 94% of the businesses studied. Yelp was the most common source in ChatGPT answers. Different AI tools lean on different places, so being present on several matters.",
    },
    {
      type: "p",
      content: "Practical ways to build this evidence honestly:",
    },
    {
      type: "ul",
      content: [
        "Keep your Google Business Profile complete and accurate, and collect recent reviews there.",
        "Claim listings on the one or two review platforms your customers actually use.",
        "Earn coverage from local news, trade publications, associations, suppliers and partners.",
        "Publish helpful videos that show your work and answer common questions.",
      ],
    },
    {
      type: "p",
      content: "Don't fake any of it. Google specifically warns that inauthentic mentions aren't as helpful as they seem, and fake reviews create legal and platform risk. Our [Link Building & Digital PR](/services/link-building-digital-pr) work focuses on earning real mentions.",
    },
    {
      type: "h2",
      content: "Step 4: Make Your Business Data Consistent",
    },
    {
      type: "p",
      content: "AI systems need to be sure who you are. Use the same business name, address, phone number, hours, services and descriptions on your website, Google Business Profile, directories and social profiles. Add a clear About page with real people, credentials and your service area.",
    },
    {
      type: "p",
      content: "Structured data can help clarify this. [Google's LocalBusiness documentation](https://developers.google.com/search/docs/appearance/structured-data/local-business) explains how to describe your business details. Google says it isn't required for generative AI features and there is no special version for AI, so treat it as good hygiene, not a shortcut. Our [Local SEO](/services/local-seo) and [Google Business Profile Optimization](/services/google-business-profile-optimization) services cover this foundation.",
    },
    {
      type: "h2",
      content: "Step 5: Write for the Way People Ask AI",
    },
    {
      type: "p",
      content: "People talk to AI assistants in full sentences with context: \"Who's a reliable roofer near me that handles insurance claims?\" Pages that match this level of specificity have a better chance of being retrieved. Cover your services by situation and location, include the details a human would ask about, and answer comparison and \"should I choose\" questions honestly. This is also just good content for people, which is how Google frames it.",
    },
    {
      type: "h2",
      content: "What We Expect for 2027",
    },
    {
      type: "p",
      content: "No one can know exactly how AI search will look in 2027, so treat these as our expectations, not facts:",
    },
    {
      type: "ul",
      content: [
        "AI agents will do more than answer. Google's guide includes early guidance on agents that book reservations or compare products, and points to web.dev's [guidance on agent-friendly sites](https://web.dev/articles/ai-agent-site-ux). Google frames this as optional, but clear forms, booking flows and accessible page structure will likely matter more.",
        "Platforms will keep diverging. The low overlap between AI citations and Google rankings suggests you'll need a presence beyond your own site.",
        "Measurement will improve, but stay imperfect. Google's [AI features documentation](https://developers.google.com/search/docs/appearance/ai-features) explains how inclusion and performance reporting work, while third-party prompt trackers will remain sample-based estimates.",
        "The basics will keep winning. Accessible pages, original content, real reputation and consistent data are the common thread across every source we reviewed.",
      ],
    },
    {
      type: "h2",
      content: "How to Measure AI Visibility",
    },
    {
      type: "p",
      content: "Separate what you can measure directly from what is estimated.",
    },
    {
      type: "h3",
      content: "Directly measurable",
    },
    {
      type: "ul",
      content: [
        "Google Search Console impressions and clicks, using Google's documentation on AI features to understand what is reported",
        "GA4 referral traffic from AI assistants",
        "Server logs showing visits from crawlers like OAI-SearchBot and Claude-SearchBot",
        "Calls, form fills and booked jobs, plus \"how did you find us?\" answers that include AI assistants",
      ],
    },
    {
      type: "h3",
      content: "Estimated",
    },
    {
      type: "ul",
      content: [
        "Prompt-tracking tools that sample AI answers. They are useful for trends, but answers vary from run to run.",
        "Manual checks. Pick 15 to 25 realistic prompts, run them monthly across ChatGPT, Gemini, Perplexity, Claude and Google, and record whether you're named. Don't over-read one answer.",
      ],
    },
    {
      type: "h2",
      content: "Common Mistakes to Avoid",
    },
    {
      type: "ul",
      content: [
        "Chasing llms.txt or special schema. Google says neither is needed for its features.",
        "Blocking every AI bot without thinking. Blocking search crawlers can remove you from those platforms' answers.",
        "Chopping up or rewriting content for machines. Google says it isn't necessary.",
        "Buying mentions or reviews. It's against platform rules and can backfire.",
        "Mass-producing AI content. It adds nothing new, which is the opposite of non-commodity content.",
        "Ignoring your Google Business Profile. It is central for local visibility.",
        "Judging success from one prompt. AI answers change.",
        "Expecting guarantees. No one can promise a recommendation.",
      ],
    },
    {
      type: "h2",
      content: "A 90-Day Plan",
    },
    {
      type: "p",
      content: "This is our recommended starting point:",
    },
    {
      type: "table",
      content: [
        ["Period", "Focus", "Actions"],
        ["Days 1–30", "Access and accuracy", "Audit crawl access and indexing, fix robots.txt and blocking, correct profile and listing data, set up tracking"],
        ["Days 31–60", "Content", "Rebuild your top service pages with original evidence, add pages answering the real questions customers ask"],
        ["Days 61–90", "Reputation and review", "Build reviews and earned mentions, publish a few helpful videos, run your first manual prompt checks, then adjust"],
      ],
    },
    {
      type: "h2",
      content: "How Rizing Metrics Helps",
    },
    {
      type: "p",
      content: "At Rizing Metrics, we believe AI visibility is built on the same foundations as good SEO: accessible pages, content with real substance and a reputation others confirm. Our approach focuses on understanding your business first, then prioritizing the work that makes the biggest difference. We are a Maryland-based agency serving businesses across the United States.",
    },
    {
      type: "p",
      content: "Our [AI Visibility Optimization](/services/ai-visibility-optimization) and [Answer Engine Optimization](/services/answer-engine-optimization) services work alongside [Organic SEO Services](/services/organic-seo-services), technical fixes, local SEO, content and digital PR to make your business easier to find, understand and trust.",
    },
    {
      type: "p",
      content: "Want to see where you stand today? Run our free [AI Audit](https://www.mygrowthos.ai/) to review your website across AI visibility, on-page SEO, performance, local search and technical factors. When you're ready to build a plan, [contact us](/contact).",
    },
  ],

  // Supports /services/website-seo-audit. Target: "how to hire an SEO agency".
  //
  // Built on Google's "Do you need an SEO?" guidance (updated June 2026).
  // Timing figures are Ahrefs 2025; pricing figures are the Ahrefs (439
  // providers) and Backlinko surveys, flagged as differing samples.
  "how-to-hire-an-seo-agency": [
    {
      type: "p",
      content: "Hiring an SEO agency means trusting someone else's judgment on a channel that is slow, hard to verify and easy to oversell. You can't see most of the work, results take months, and a bad provider can do real damage before you notice.",
    },
    {
      type: "p",
      content: "Here is our direct answer on how to hire an SEO agency. Ask the questions below, in writing, to every agency you consider. The answers show how they work, how they report and whether they will be honest with you when results are slow. A good agency will welcome these questions. A weak one will dodge them.",
    },
    {
      type: "p",
      content: "We built this list around [Google's own guidance on hiring an SEO](https://developers.google.com/search/docs/fundamentals/do-i-need-seo), which Google last updated in June 2026, and added what we see businesses overlook.",
    },
    {
      type: "image",
      content: [
        "/images/how-to-hire-an-seo-agency.png",
        "A business team at a table with laptops and a growth chart, reviewing a clipboard together",
        "Ask every agency the same questions in writing, then compare the answers side by side.",
      ],
    },
    {
      type: "h2",
      content: "Do you need an SEO agency at all?",
    },
    {
      type: "p",
      content: "It's a fair question, and Google answers it plainly. Its guidance says that if you run a small local business, you can probably do much of the work yourself, and it recommends starting with its [SEO Starter Guide](https://developers.google.com/search/docs/fundamentals/seo-starter-guide). Google also says a great time to hire is during a site redesign or new site launch, the earlier the better, so the site is built to be search-friendly from the start.",
    },
    {
      type: "p",
      content: "In our view, hiring makes sense when you lack the time, when the work needs skills you don't have (technical fixes, content production, local or authority building), or when something has gone wrong, like a traffic drop or a migration. If you're only claiming your Google Business Profile and asking customers for reviews, you may not need an agency yet.",
    },
    {
      type: "h2",
      content: "What should you prepare before you talk to anyone?",
    },
    {
      type: "p",
      content: "Three preparations make every conversation more useful:",
    },
    {
      type: "ul",
      content: [
        "Define the goal in business terms. \"More booked jobs\" or \"more qualified leads\" is better than \"rank higher.\"",
        "Know your baseline. Check your Google Search Console, GA4 and Google Business Profile performance so you can judge progress later.",
        "Set a budget range and a decision-maker. It saves time on both sides.",
      ],
    },
    {
      type: "h2",
      content: "The 12 questions to ask before you sign",
    },
    {
      type: "h3",
      content: "1. What exactly will you do each month, and what will I receive?",
    },
    {
      type: "p",
      content: "SEO proposals often hide behind words like \"optimization\" and \"strategy.\" Ask for deliverables in writing: audits, technical fixes, pages, content, profile work, link outreach and reports, plus who does each.",
    },
    {
      type: "ul",
      content: [
        "A good answer: a scoped list tied to your priorities, with clear owners and timing.",
        "Red flag: vague promises, \"proprietary\" methods they can't explain, or a package that looks identical for every client.",
      ],
    },
    {
      type: "h3",
      content: "2. Do you guarantee rankings or results?",
    },
    {
      type: "p",
      content: "Google is blunt on this. Its guidance says no one can guarantee a number-one ranking and warns against SEOs who claim a \"special relationship\" with Google or advertise \"priority submit.\" It adds that if an SEO guarantees first place, you should find someone else.",
    },
    {
      type: "ul",
      content: [
        "A good answer: an honest explanation of what they can control (the quality and timing of the work) and what they can't (Google's decisions and your competitors).",
        "Red flag: guaranteed rankings, traffic or leads, or \"money-back\" terms with fine print that make them impossible to claim.",
      ],
    },
    {
      type: "h3",
      content: "3. How will you measure success, and what will you report?",
    },
    {
      type: "p",
      content: "Ask which numbers, from which sources, how often. For most businesses the right measures are leads, calls, form fills and booked jobs, backed by Search Console clicks and impressions, GA4 and Google Business Profile performance.",
    },
    {
      type: "p",
      content: "Pay attention to where data comes from. Google's guidance notes that third-party tools don't have access to Google's internal ranking data. Rank trackers and AI visibility tools can be useful, but they are estimates, so a good agency labels them that way.",
    },
    {
      type: "ul",
      content: [
        "A good answer: reporting tied to business outcomes, with measured data separated from estimates.",
        "Red flag: reports built only on keyword positions or \"traffic\" with no link to leads or revenue.",
      ],
    },
    {
      type: "h3",
      content: "4. What results should I expect, and in what timeframe?",
    },
    {
      type: "p",
      content: "This is one of Google's own suggested questions, and it exposes unrealistic sales pitches fast. SEO is slow. [Ahrefs' 2025 study](https://ahrefs.com/blog/how-long-does-it-take-to-rank/) of one million new pages found only 1.74% reached Google's top 10 within a year, though 40.82% of the pages that did got there within a month. That data covers new pages on any topic, not local results, but the lesson holds: results take months, and timelines vary with competition and your site's history.",
    },
    {
      type: "stat-row",
      content: [
        "1.74%", "Of new pages reached Google's top 10 within a year",
        "40.82%", "Of those got there within a month",
        "1M", "New pages in the Ahrefs 2025 study",
      ],
    },
    {
      type: "ul",
      content: [
        "A good answer: ranges, not promises, plus what you'll see in the first 90 days in terms of work completed, not rankings.",
        "Red flag: \"page one in 30 days.\"",
      ],
    },
    {
      type: "h3",
      content: "5. Can you show me relevant work and connect me with references?",
    },
    {
      type: "p",
      content: "Google suggests asking for examples of previous work and success stories, and checking business references. Ask past clients whether the agency was easy to work with, communicated well and produced useful results.",
    },
    {
      type: "ul",
      content: [
        "A good answer: two or three examples with context (what the goal was, what changed, over what period), and references you can call.",
        "Red flag: screenshots of rankings for obscure terms, testimonials with no names, or \"confidential\" for every client.",
      ],
    },
    {
      type: "h3",
      content: "6. What is your experience in my industry and my market?",
    },
    {
      type: "p",
      content: "Another question from Google's list. A local contractor, a multi-location clinic, an ecommerce store and a SaaS company need very different SEO. Local businesses depend heavily on Google Business Profile, reviews and local pages. Online stores depend on product and category structure.",
    },
    {
      type: "ul",
      content: [
        "A good answer: specific observations about your market after a quick look, and questions about your customers and competitors.",
        "Red flag: a generic pitch, or an audit that looks like a template.",
      ],
    },
    {
      type: "h3",
      content: "7. How do you build links and authority?",
    },
    {
      type: "p",
      content: "Google's guidance says you should never have to link to an SEO, and warns against link popularity schemes and submitting your site to thousands of search engines. It also notes that techniques violating [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) can reduce your site's presence or remove it from the index.",
    },
    {
      type: "ul",
      content: [
        "A good answer: earning relevant links and mentions through digital PR, local sponsorships, partnerships, original data or useful resources, with examples of where links came from.",
        "Red flag: link packages sold by the number, guaranteed domain-authority scores, \"private blog networks\" or bulk directory submissions.",
      ],
    },
    {
      type: "h3",
      content: "8. How do you use AI, and how do you approach AI search?",
    },
    {
      type: "p",
      content: "Ask two things. First, how AI is used in content production, and who reviews and edits it. Second, what they do for visibility in AI search, often sold as \"GEO\" or \"AEO.\"",
    },
    {
      type: "p",
      content: "Google's guidance tells you to check whether an SEO's advice on optimizing for AI experiences aligns with its [official guidance on generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), and to compare third-party audit recommendations against official documentation.",
    },
    {
      type: "ul",
      content: [
        "A good answer: human review and original input in content, advice that cites official documentation, and honesty that nobody can guarantee AI citations.",
        "Red flag: mass-produced pages, promises of guaranteed AI mentions, or \"secret\" markup that supposedly unlocks visibility.",
      ],
    },
    {
      type: "h3",
      content: "9. Who owns the accounts, content and data?",
    },
    {
      type: "p",
      content: "You should. Your Google Analytics, Search Console, Tag Manager, Google Business Profile, domain and hosting should sit in accounts under your control, with the agency added as a user.",
    },
    {
      type: "p",
      content: "Google adds a useful point for the audit stage: if an SEO offers an audit, grant only read access to Search Console at that stage, not write access. And if an SEO has FTP or similar access to your site, Google says they should be willing to explain every change they make.",
    },
    {
      type: "ul",
      content: [
        "A good answer: you keep admin access, and changes are documented.",
        "Red flag: analytics or profiles registered in the agency's name, or a site that can't be exported if you leave.",
      ],
    },
    {
      type: "h3",
      content: "10. Who will work on my account, and how will we communicate?",
    },
    {
      type: "p",
      content: "Google suggests asking how you can expect to communicate and whether the SEO will share all changes and the reasoning behind their recommendations. Also ask who does the actual work, and whether any of it is outsourced.",
    },
    {
      type: "ul",
      content: [
        "A good answer: a named contact, a regular cadence (such as a monthly report and call) and a change log.",
        "Red flag: a senior pitch followed by silence, or answers that avoid who does the work.",
      ],
    },
    {
      type: "h3",
      content: "11. What does it cost, what's included, and what are the contract terms?",
    },
    {
      type: "p",
      content: "SEO pricing varies a lot because the market does. [Ahrefs' survey of 439 SEO providers](https://ahrefs.com/blog/seo-pricing/) reported agency retainers averaging about $3,209 a month, with $501 to $2,000 the most common band, and most providers billing by monthly retainer. [Backlinko's survey](https://backlinko.com/seo-pricing) puts the typical range at $1,000 to $2,500. The two disagree because they sample different parts of the market, so use them as a sanity check, not a target.",
    },
    {
      type: "p",
      content: "Ask what's included, whether setup fees apply, whether content, link costs, tools and ad spend are separate, the minimum term, the notice needed to cancel and how scope changes are handled. This is general information, not legal advice, so have a professional review any contract.",
    },
    {
      type: "ul",
      content: [
        "A good answer: a clear scope-to-price match, and a way out if it isn't working.",
        "Red flag: a price far below the market paired with big promises, a long lock-in with no review point, or surprise add-ons.",
      ],
    },
    {
      type: "h3",
      content: "12. What do you need from us, and what happens if results stall or we part ways?",
    },
    {
      type: "p",
      content: "Good SEO needs input from you: access, approvals, expertise about your business and quick feedback. A good agency tells you what it needs and sets review points, such as a 90-day check-in.",
    },
    {
      type: "p",
      content: "Also ask what you keep if you leave: documentation, content, redirect maps and account access.",
    },
    {
      type: "ul",
      content: [
        "A good answer: a short list of what they need from you and a clear handoff plan.",
        "Red flag: no exit plan, or content and assets that stay with the agency.",
      ],
    },
    {
      type: "h2",
      content: "Red flags at a glance",
    },
    {
      type: "table",
      content: [
        ["Red flag", "Why it matters"],
        ["Guaranteed rankings or \"priority submit\"", "Google says no one can guarantee a #1 ranking"],
        ["Unsolicited cold email about your site", "Google advises the same skepticism you'd give any spam offer"],
        ["Secrecy about what they will do", "You're responsible for your agency's actions, and deceptive tactics can get a site removed from Google"],
        ["Link packages, networks or bulk directories", "These can violate Google's spam policies"],
        ["Analytics or profiles in their name", "You could lose your data if you leave"],
        ["Reports with only rankings or traffic", "They can look good while leads fall"],
        ["Price far below the market", "Scope or quality is likely cut elsewhere"],
      ],
    },
    {
      type: "h2",
      content: "How do you compare SEO agency proposals?",
    },
    {
      type: "p",
      content: "Send the same 12 questions in writing to two or three agencies and compare the answers side by side. Judge clarity and honesty as much as content, since the agency that explains things plainly is usually the one that will report plainly later.",
    },
    {
      type: "p",
      content: "If an agency offers an audit first, treat it as a low-risk way to see how they think, and keep access limited as Google advises. Be cautious about any audit that ends with a guarantee.",
    },
    {
      type: "h2",
      content: "What should the first 90 days look like?",
    },
    {
      type: "p",
      content: "This is our view of a reasonable plan, not a promise of results:",
    },
    {
      type: "ul",
      content: [
        "Month 1: baseline and plan. Tracking checked, audit completed, goals and priorities agreed.",
        "Month 2: foundations. Technical fixes, profile and listing cleanup, and the first priority pages.",
        "Month 3: build and review. Content and authority work under way, plus a review of what has been done and what the data shows.",
      ],
    },
    {
      type: "tip",
      content: "Rankings and leads may move later than this, so judge the first quarter on work delivered and transparency, not on traffic spikes.",
    },
    {
      type: "h2",
      content: "How Rizing Metrics answers these questions",
    },
    {
      type: "p",
      content: "At Rizing Metrics, we believe an agency should be able to answer every question on this list in plain language, before you sign anything. Our approach focuses on understanding your business first, then prioritizing what will move the needle and improving over time. We are a Maryland-based agency serving businesses across the United States.",
    },
    {
      type: "p",
      content: "Depending on your situation, our work can include [Organic SEO Services](/services/organic-seo-services), [Technical SEO](/services/technical-seo), [Local SEO](/services/local-seo), [SEO Content Services](/services/seo-content-services), [Link Building & Digital PR](/services/link-building-digital-pr), [Answer Engine Optimization](/services/answer-engine-optimization) and [AI Visibility Optimization](/services/ai-visibility-optimization). A [Website SEO Audit](/services/website-seo-audit) is often the best place to start.",
    },
    {
      type: "p",
      content: "Not ready to talk to anyone yet? Run our free [AI Audit](https://www.mygrowthos.ai/) to see how your website looks across AI visibility, on-page SEO, performance, local search and technical factors. When you're ready, ask us the same 12 questions. You can [contact us](/contact) or review our [pricing](/pricing) first.",
    },
  ],
  // Supports /services/local-seo. Target: "seo vs ppc for local businesses".
  //
  // Cost figures are WordStream 2026 medians (vendor data, flagged as such);
  // timing figures are Ahrefs 2025. The $1,500 comparison is labelled
  // hypothetical, not a client result.
  "seo-vs-ppc-for-local-businesses": [
    {
      type: "p",
      content: "If you run a local business and need more calls this month, the SEO-versus-PPC question comes down to timing. We hear some version of it from nearly every small business owner we talk to.",
    },
    {
      type: "p",
      content: "Here is our direct answer. PPC delivers leads faster. Ads can generate calls within days of launch, while SEO typically takes months to build momentum. But \"faster\" isn't the whole story. PPC stops the moment you stop paying, SEO keeps working after the invoice is paid, and for most local businesses the strongest plan uses both in a deliberate order.",
    },
    {
      type: "p",
      content: "This guide explains how each channel works, what the 2026 data says about speed and cost, and how to decide which one deserves your first dollar.",
    },
    {
      type: "image",
      content: [
        "/images/seo-vs-ppc-for-local-businesses.png",
        "Two business owners at a table with a laptop, calculator and paperwork comparing marketing costs",
        "The right split between SEO and PPC starts with what a customer is worth to you.",
      ],
    },
    {
      type: "h2",
      content: "What is the difference between SEO and PPC?",
    },
    {
      type: "p",
      content: "SEO (search engine optimization) is the work of earning visibility in unpaid search results, including Google's local pack, Maps, and organic listings. You don't pay Google when someone clicks. You pay for the work, such as profile optimization, content, and local authority. Our [local SEO](/services/local-seo) work falls here.",
    },
    {
      type: "p",
      content: "PPC (pay-per-click advertising) means paying for ad placements, usually on Google Ads, and being charged when someone clicks. You bid, set a budget, and show up as long as the money lasts.",
    },
    {
      type: "p",
      content: "A third option sits in between for many service businesses. Google Local Services Ads (LSAs) appear at the top of results for eligible trades and services, and Google's [help documentation](https://support.google.com/localservices/answer/7195435) says you pay for valid leads rather than clicks. You set a budget and a bid, and Google bills you per lead. Eligibility and rules vary by service category and region, and Google has been changing how these campaigns are managed, so check Google's current documentation before relying on the details.",
    },
    {
      type: "h2",
      content: "Which one delivers leads faster?",
    },
    {
      type: "p",
      content: "PPC is faster, and it isn't close. A new campaign can go live within days, and clicks can arrive the same day if your budget and bids are competitive. There is a short learning period while the campaign gets tuned, but you are visible almost immediately.",
    },
    {
      type: "p",
      content: "SEO is slower by nature. Google has to find, evaluate, and trust your pages and your profile. Ahrefs' [May 2025 study](https://ahrefs.com/blog/how-long-does-it-take-to-rank/) of one million randomly selected new URLs found that only 1.74% reached Google's top 10 within a year, down from 5.7% in an earlier 2017 study. Of the pages that did reach the top 10, 40.82% got there within a month. The study also found the average number-one page was about five years old, and 72.9% of top-10 pages were more than three years old.",
    },
    {
      type: "stat-row",
      content: [
        "1.74%", "Of new pages reached Google's top 10 within a year",
        "40.82%", "Of those got there within a month",
        "72.9%", "Of top-10 pages were more than three years old",
      ],
    },
    {
      type: "p",
      content: "A few cautions on that data. It covers new pages across all topics, not specifically local businesses. It measures page-level rankings for any keyword, not leads. And local results work differently from standard organic results. In our view, fixing a Google Business Profile, correcting inconsistent listings, or earning reviews can improve local visibility sooner than a new page can climb the organic rankings, though no one can promise a timeline. The study's real lesson for a business owner is that SEO rewards patience, and that results arrive over months, not weeks.",
    },
    {
      type: "h2",
      content: "What does each one cost per lead?",
    },
    {
      type: "p",
      content: "Speed matters less if the leads cost too much, so here is what the 2026 numbers show.",
    },
    {
      type: "p",
      content: "WordStream's [2026 Google Ads Benchmarks](https://www.wordstream.com/blog/2026-google-ads-benchmarks), published May 19, 2026, analyzed 13,474 US search campaigns run between April 2025 and March 2026. Figures are medians. [PPC Land's summary](https://ppc.land/google-ads-cpl-drops-for-first-time-since-2020-as-cpc-hits-5-42/) of the report highlights these numbers:",
    },
    {
      type: "table",
      content: [
        ["Metric", "All industries", "Notes"],
        ["Cost per click", "$5.42", "More than double the $2.32 in 2016"],
        ["Conversion rate", "8.18%", "Conversions are tracked actions, such as calls or forms"],
        ["Cost per lead", "$66.69", "First year-over-year decline in about five years"],
      ],
    },
    {
      type: "p",
      content: "The spread between industries is wide:",
    },
    {
      type: "ul",
      content: [
        "Attorneys and legal services: $9.87 per click and $131.63 per lead.",
        "Home and home improvement: $8.33 per click.",
        "Dentists and dental services: $8.00 per click.",
        "Automotive repair, service and parts: $29.96 per lead, with a 15.51% conversion rate.",
      ],
    },
    {
      type: "p",
      content: "WordStream sells advertising software, and these are platform-wide medians, not guarantees. A plumber in a major metro will pay very different amounts from one in a small town, and the averages hide that. Treat the table as a sanity check on your quotes, not a forecast.",
    },
    {
      type: "p",
      content: "SEO's cost looks different. You pay for work rather than clicks, typically through a monthly retainer. In Ahrefs' pricing survey, local SEO averaged about $1,557 per month, and WebFX's survey reports retainers from $501 to $3,000. We break down those numbers in our guide to [local SEO cost](/blog/local-seo-cost). The key point is that SEO spend doesn't buy a fixed number of leads. Over time, a page or profile that ranks can generate leads without a per-click charge, which is where SEO's economics can improve compared with ads. That payoff is not guaranteed and depends on your market.",
    },
    {
      type: "h3",
      content: "An illustrative comparison",
    },
    {
      type: "p",
      content: "This is a hypothetical example to show how the math works, not a client result or a prediction. Imagine you have $1,500 per month to spend.",
    },
    {
      type: "ul",
      content: [
        "As PPC: If your cost per lead happened to match the all-industry median of $66.69, $1,500 of ad spend would buy roughly 22 leads. Management fees, if you hire help, are usually separate, so ask. If you stop spending, the leads stop.",
        "As SEO: The same $1,500 pays for a month of local SEO work. You might see few or no new leads in the first months, while the work builds toward more calls over time. After six months, you will have spent $9,000, with an asset you may still own, but no guarantee of a result.",
      ],
    },
    {
      type: "p",
      content: "Neither version is automatically better. The right choice depends on how quickly you need leads, how long you plan to be in business, and what a customer is worth.",
    },
    {
      type: "h2",
      content: "SEO vs. PPC at a glance",
    },
    {
      type: "table",
      content: [
        ["Factor", "PPC", "Local SEO"],
        ["Time to first leads", "Days", "Typically months"],
        ["Cost structure", "Pay per click or per lead", "Pay for work, not clicks"],
        ["When you stop paying", "Leads stop", "Results may continue, but can fade without upkeep"],
        ["Control", "High: you choose keywords, budget, and timing", "Lower: Google decides what ranks"],
        ["Cost trend", "Click costs have risen over time", "Can improve as assets build"],
        ["Best for", "Urgent demand, testing, seasonal pushes", "Durable visibility and trust"],
        ["Key risk", "Paying for clicks that don't convert", "Waiting months with uncertain results"],
      ],
    },
    {
      type: "h2",
      content: "What does the long-term picture look like?",
    },
    {
      type: "p",
      content: "PPC rents attention. SEO builds an asset. When you pay for ads, you get visibility only while the budget runs. When you invest in a strong Google Business Profile, accurate listings, reviews, and useful pages, those pieces can keep attracting customers without a per-click charge, though they need ongoing care.",
    },
    {
      type: "p",
      content: "Trust is also a factor. Customers often treat ads and organic results differently, and many look at reviews and the local pack before deciding. We wouldn't claim a precise split, because the data varies by industry and study.",
    },
    {
      type: "h2",
      content: "How does AI search change the equation?",
    },
    {
      type: "p",
      content: "Search results are shifting, and both channels feel it.",
    },
    {
      type: "p",
      content: "For organic results, a Pew Research Center analysis of browsing data found that users [clicked traditional results less often](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) when an AI summary appeared, about 8% of visits versus 15% without one. That study dates from March 2025, and Google disputed its methodology.",
    },
    {
      type: "p",
      content: "For paid results, Google is placing ads inside its AI features. PPC Land's [coverage of Google Marketing Live 2026](https://ppc.land/google-marketing-live-2026-every-announcement-that-actually-matters/) reports new AI search ad formats and says appearing in AI Mode placements requires using certain automated campaign types. The specifics will keep changing, so confirm current requirements with Google or your advertising provider.",
    },
    {
      type: "p",
      content: "For local businesses, the practical takeaway is that the foundation matters in both worlds. BrightLocal's [August 2026 study](https://www.brightlocal.com/resources/ai-directory-sources/) of 1.97 million AI citations found Google Business Profile was the most-cited source for local businesses overall, and the top source for Google's own AI features. An accurate profile, consistent listings, and strong reviews help you in organic search, in AI answers, and in the quality of the traffic your ads send people to. Our [AI visibility optimization](/services/ai-visibility-optimization) work builds on the same fundamentals.",
    },
    {
      type: "h2",
      content: "When should you choose PPC first?",
    },
    {
      type: "p",
      content: "PPC or Local Services Ads is usually the right opening move when:",
    },
    {
      type: "ul",
      content: [
        "You need leads now. A slow month, a new location, or a cash-flow gap can't wait for SEO.",
        "Demand is urgent. Emergency plumbing, towing, locksmith, and similar services often win on speed of response.",
        "You're launching a new business with no reviews, authority, or ranking history.",
        "You want to test. Ads reveal which services and keywords actually generate calls before you invest in long-term pages.",
        "A promotion or season has a deadline.",
      ],
    },
    {
      type: "tip",
      content: "Be careful in expensive niches. With click costs near $10 in legal and similar categories, budgets can disappear quickly without tight targeting and strong conversion on the landing page.",
    },
    {
      type: "h2",
      content: "When should you choose SEO first?",
    },
    {
      type: "p",
      content: "Local SEO is usually the better foundation when:",
    },
    {
      type: "ul",
      content: [
        "You plan to be in business for years and want visibility that compounds.",
        "Your market's ad costs are high relative to what a customer is worth.",
        "Your profile, listings, or site are in poor shape. Ads that send people to a weak profile or a slow site waste money.",
        "You can afford to wait for results.",
        "Your customers research before they buy, and reviews and reputation weigh heavily.",
      ],
    },
    {
      type: "h2",
      content: "Why do most local businesses do best combining both?",
    },
    {
      type: "p",
      content: "In our view, the strongest plans treat the two channels as stages, not rivals.",
    },
    {
      type: "ul",
      content: [
        "Fix the foundation first. Whatever you choose, make sure your Google Business Profile, listings, and website are accurate and convert visitors. A [website SEO audit](/services/website-seo-audit) shows what's broken. Skipping this makes ads less efficient and SEO slower.",
        "Use paid for early leads. Run a modest, well-tracked campaign or Local Services Ads to bring in calls while the organic work builds.",
        "Learn from the paid data. Ads show which services, keywords, and areas actually produce customers. Feed that into your [SEO content](/services/seo-content-services) and service pages.",
        "Shift budget as organic grows. As your profile and pages start generating calls, you can reduce paid spend on terms where you rank well, and keep it where competition is fierce or demand spikes.",
      ],
    },
    {
      type: "p",
      content: "This is a framework, not a formula. The right balance depends on your market, margins, and goals.",
    },
    {
      type: "h2",
      content: "What mistakes should you avoid?",
    },
    {
      type: "ul",
      content: [
        "Choosing a channel without knowing what a customer is worth. You can't judge cost per lead without it.",
        "Judging SEO by month-two results. It needs time. Ask what's being done in the meantime.",
        "Running ads without tracking calls. Many local leads arrive by phone, so use call tracking and answer every call. A paid lead that goes to voicemail is wasted money.",
        "Sending ad traffic to a weak page. The landing page matters as much as the bid.",
        "Ignoring reviews and your profile. They influence both paid and organic conversion.",
        "Believing guarantees. No one can guarantee rankings or a specific number of leads from either channel.",
        "Locking into long contracts before you've seen how the work performs.",
      ],
    },
    {
      type: "h2",
      content: "How do you measure which one is working?",
    },
    {
      type: "p",
      content: "Compare both channels on the same definitions: charged lead, qualified inquiry, booked job, and revenue. Cost per lead alone can mislead. What matters is cost per booked job.",
    },
    {
      type: "ul",
      content: [
        "Track phone calls, forms, and booking requests by source.",
        "Use Google Business Profile insights for calls, direction requests, and website clicks.",
        "Ask new customers how they found you, and include AI assistants and Maps as answer options.",
        "Review monthly, and adjust the mix as the data comes in.",
      ],
    },
    {
      type: "h2",
      content: "How Rizing Metrics helps",
    },
    {
      type: "p",
      content: "At Rizing Metrics, we believe the right answer starts with your numbers, not a preference for one channel. Our approach focuses on organic and local search, and we'll be straightforward when a business needs a faster paid route while the foundation is built. We're a Maryland-based agency serving businesses across the United States.",
    },
    {
      type: "p",
      content: "For local businesses, our work typically begins with a [website SEO audit](/services/website-seo-audit), then builds through [Google Maps SEO](/services/google-business-profile-optimization), [local SEO](/services/local-seo), and [SEO content](/services/seo-content-services). If you're weighing your options, [contact us](/contact), or start with our [free AI audit](https://www.mygrowthos.ai/) to see where your visibility stands today.",
    },
  ],

  // Supports /services/google-business-profile-optimization. Target: "google
  // business profile optimization", angle: posts and updates.
  //
  // Ranking evidence is mixed and presented as such: Sterling Sky test (2021,
  // small), Whitespark expert survey (opinion), Localo dataset (correlation,
  // vendor). The cadence table is labelled as our guidance, not Google's.
  "google-business-profile-posts-and-updates": [
    {
      type: "p",
      content: "Your Google Business Profile is often the first version of your business a customer meets. Before they open your website, they scan your star rating, hours, photos and, if you use them, your latest posts.",
    },
    {
      type: "p",
      content: "Most advice on Google Business Profile optimization focuses on categories, reviews and photos. Posts and updates get less attention, partly because it's hard to say exactly what they do. Owners ask us the same three questions. What should we publish? How often? Do posts help us rank?",
    },
    {
      type: "p",
      content: "Here is our direct answer. Posts are worth publishing, but mainly as a conversion and trust tool. Google describes them as a way to share current information with customers, not as a ranking lever, and the research on rankings is mixed. A steady, purposeful rhythm beats frequent, thin posting.",
    },
    {
      type: "p",
      content: "This guide covers what Google says about posts, what the research shows, what to publish for each post type, how often to post, and how to measure results.",
    },
    {
      type: "image",
      content: [
        "/images/google-business-profile-posts-and-updates.png",
        "Laptop on a wooden desk showing a search engine home page, beside a coffee cup and an open notebook",
        "Posts are one of the few parts of your Business Profile you control week to week.",
      ],
    },
    {
      type: "h2",
      content: "What are Google Business Profile posts?",
    },
    {
      type: "p",
      content: "Google lets verified businesses publish short posts that appear on Search and Maps. According to [Google's post documentation](https://support.google.com/business/answer/7342169), posts can include text, photos or videos, and customers can find them in the Updates or Overview tabs on mobile, or in the \"From the owner\" section on desktop.",
    },
    {
      type: "p",
      content: "There are three post types:",
    },
    {
      type: "table",
      content: [
        ["Post type", "What it requires", "Best used for"],
        ["Update", "A description, with an optional photo, video and action button", "News, finished projects, new services, seasonal reminders"],
        ["Offer", "A title, dates and times; adds a \"View Offer\" button; optional coupon code, link and terms", "Discounts, seasonal specials, first-visit deals"],
        ["Event", "A title, start and end dates and times; optional description, photo, video and button", "Open houses, classes, community events"],
      ],
    },
    {
      type: "p",
      content: "A few details worth knowing, all from Google's documentation. Posts older than six months are archived unless a date range is set. You can schedule posts, repeat them weekly, monthly or on a custom schedule, and publish one post to several profiles. Every post is reviewed against Google's [posts content policy](https://support.google.com/business/answer/7213077), and shows as Live, Pending or Not approved.",
    },
    {
      type: "p",
      content: "\"Updates\" can also mean edits to the profile itself, like hours, services and photos. We cover those below because they often matter more than posts.",
    },
    {
      type: "h2",
      content: "Do Google Business Profile posts improve rankings?",
    },
    {
      type: "p",
      content: "[Google's local ranking guidance](https://support.google.com/business/answer/7091) says local results are based mainly on relevance, distance and prominence. Posts aren't named in that summary. Three kinds of evidence exist, and they point in slightly different directions.",
    },
    {
      type: "h3",
      content: "A controlled test found no measurable effect",
    },
    {
      type: "p",
      content: "Sterling Sky's [nine-week test](https://www.sterlingsky.ca/do-google-posts-impact-ranking/) published one post a week on three inactive small-town listings and tracked 441 keywords per location. Rankings didn't change in any measurable way. The test was small and dates from 2021, but the agency concluded that posts are for conversions, not rankings.",
    },
    {
      type: "h3",
      content: "Expert opinion ranks posts low",
    },
    {
      type: "p",
      content: "[Whitespark's 2026 Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/) surveyed 47 local SEO experts on 187 factors. Post frequency ranks 148th for local pack and Maps rankings, keywords in posts 160th and post quantity 168th. The 2026 edition also added keyword stuffing in posts as a negative factor. These experts don't have inside access to Google's algorithm, so this is informed opinion.",
    },
    {
      type: "h3",
      content: "Large-scale data shows a modest correlation",
    },
    {
      type: "p",
      content: "A [September 2026 Localo analysis](https://localo.com/blog/whitespark-localo-data) of 16,098 profiles and over 111,000 posts found that profiles with 10 or more active posts ranked in the top three 73.0% of the time, against 63.7% for profiles with none. Posting pace didn't help: profiles posting under once a month did slightly better than those posting eight or more times. Keywords in posts added at most 1.8 points. Localo cautions that correlation isn't causation, and it sells software in this space.",
    },
    {
      type: "tip",
      content: "Our takeaway: nothing shows that posting more often lifts you in the map pack. Posts signal an actively managed profile and give visitors a reason to call. Put your first ranking effort into categories, services, reviews and your website.",
    },
    {
      type: "h2",
      content: "What should you publish on your Google Business Profile?",
    },
    {
      type: "p",
      content: "The most detailed research on post content is Sterling Sky's [analysis of more than 1,000 posts](https://www.sterlingsky.ca/google-posts/) from small businesses. The data dates from about 2021, so treat it as directional.",
    },
    {
      type: "h3",
      content: "Lead with offers when you have a real one",
    },
    {
      type: "p",
      content: "Offer posts averaged 3.06 clicks against 0.76 for updates, and posts about specials or discounts drew the most clicks of any topic. Posts with a clear call to action or a sense of urgency, like same-day appointments, also did well. If you have a genuine promotion, publish it as an Offer with real dates. Google explains the setup in its [offer guidance](https://support.google.com/business/answer/18888417).",
    },
    {
      type: "h3",
      content: "Use updates to show proof",
    },
    {
      type: "p",
      content: "Updates work best when a customer can verify what you say. Good topics include:",
    },
    {
      type: "ul",
      content: [
        "A completed job with a real photo and one line on what was done and where",
        "A new service or service-area change",
        "A seasonal reminder tied to your category",
        "A short answer to a common customer question, linking to the matching page on your site",
        "Certifications, team news or community involvement",
        "Holiday or special hours (and update the hours field too)",
      ],
    },
    {
      type: "h3",
      content: "Use events only for real events",
    },
    {
      type: "p",
      content: "If you don't set start and end times, Google shows an event as lasting 24 hours on its dates. Use Events for open houses, classes or charity drives, not to fill a calendar.",
    },
    {
      type: "h3",
      content: "Build every post the same way",
    },
    {
      type: "p",
      content: "In the Sterling Sky data, posts with titles averaged 1.90 clicks against 0.99 without, and posts with original photos averaged 2.13 clicks against 0.38 for stock images. Our template is simple: a clear title, an original photo, two or three plain sentences and one relevant button.",
    },
    {
      type: "stat-row",
      content: [
        "3.06", "Average clicks on Offer posts, vs 0.76 for updates",
        "1.90", "Average clicks on posts with titles, vs 0.99 without",
        "2.13", "Average clicks with original photos, vs 0.38 for stock",
      ],
    },
    {
      type: "p",
      content: "Google's own tips add a few rules. Avoid filler and auto-generated content, link only to trusted sites, and keep phone numbers out of the description because they may be rejected. Use the call button instead. In regulated industries like alcohol, tobacco, gambling and financial services, you can post but shouldn't include content about the regulated products.",
    },
    {
      type: "tip",
      content: "Illustrative example: a plumbing company publishes an Offer titled \"Water Heater Flush: $20 Off in November.\" It uses a photo of its technician on a real job, runs through November 30 and links to its water heater page.",
    },
    {
      type: "h2",
      content: "How often should you post?",
    },
    {
      type: "p",
      content: "Google doesn't publish a recommended frequency. Its scheduling and repeat tools simply make consistency easier. The research suggests steadiness beats volume. Localo tied rankings to the total number of posts, not the pace, and Whitespark's experts rank frequency low. Sterling Sky's founder has said that when nothing is changing, she typically publishes one offer per month set to run the whole month.",
    },
    {
      type: "p",
      content: "Here is our recommendation. It is our guidance, not Google's:",
    },
    {
      type: "table",
      content: [
        ["Business situation", "Suggested cadence", "What to publish"],
        ["Little changes month to month (professional services, B2B)", "1 per month", "One dated Offer or Update"],
        ["Typical local service business (home services, auto, cleaning)", "2–4 per month", "Finished jobs, seasonal updates, one Offer"],
        ["Promotion- or event-driven (restaurants, retail, studios)", "Weekly, tied to real news", "Offers, Events, new items"],
        ["Multi-location brands", "Monthly per location", "Location-specific posts"],
      ],
    },
    {
      type: "p",
      content: "Don't post to hit a quota, because a thin post does nothing for customers. Keep a rhythm so the profile never looks abandoned. Review quarterly and keep the formats that produced calls and clicks.",
    },
    {
      type: "h2",
      content: "Which profile updates often matter more than posts?",
    },
    {
      type: "p",
      content: "Strong Google Business Profile optimization is mostly about keeping the profile accurate and complete.",
    },
    {
      type: "ul",
      content: [
        "Hours. Whitespark's experts rank \"business is open at time of search\" fifth among local pack factors. Keep regular, holiday and special hours current, and never list hours you aren't actually open.",
        "Categories and services. The primary category ranks first in the same survey, and predefined services rank 22nd. List only services you really offer.",
        "Photos. Localo's data links photo volume to higher top-three rates, while Whitespark's experts rank it lower. The sources disagree, but real, recent photos help customers either way.",
        "Reviews. Reviews feed prominence in Google's guidance. Replies may not move rankings, but they support trust and conversions.",
        "Your landing page. The page your profile links to should state your services and service area clearly. Our [Website SEO Audit](/services/website-seo-audit) and [Technical SEO](/services/technical-seo) work often start here.",
      ],
    },
    {
      type: "h2",
      content: "What mistakes should you avoid?",
    },
    {
      type: "ul",
      content: [
        "Keyword stuffing. Whitespark's experts now flag it as a negative factor, and Localo found keywords in posts add almost nothing.",
        "Stock photos. They underperformed original photos in the Sterling Sky data.",
        "Phone numbers in descriptions. They risk rejection. Use the call button.",
        "Generic AI-written filler. Google's tips warn against auto-generated content. Use AI for drafts if you like, but publish only posts with real, specific information.",
        "Stale offers and events. Edit or remove them when details change.",
        "Treating posts as a ranking shortcut. This pulls effort from categories, reviews and your website.",
        "Not measuring. Without tracking, you can't tell which posts earn calls.",
      ],
    },
    {
      type: "h2",
      content: "How do you measure whether posts are working?",
    },
    {
      type: "p",
      content: "Separate what you can measure directly from what is estimated.",
    },
    {
      type: "p",
      content: "Directly measurable: clicks to your site, by adding UTM parameters to post button links and reading them in GA4. Calls, direction requests and website clicks in your profile's Performance section. Offer redemptions, if you use a coupon code.",
    },
    {
      type: "p",
      content: "Estimated: third-party rank trackers and ranking grids model local visibility from sample points. They're useful for trends, but results vary by searcher location.",
    },
    {
      type: "p",
      content: "Set expectations realistically. Sterling Sky's research put the typical post click-through rate at about 0.5%. Compare 8–12 week windows before and after a change, and avoid judging a single post.",
    },
    {
      type: "p",
      content: "As for AI search, we haven't seen credible evidence that posts influence AI-generated answers. Accurate, consistent business information, strong reviews and clear website content are the better-supported foundations, and none guarantees citations. Our [AI Visibility Optimization](/services/ai-visibility-optimization) and [Answer Engine Optimization](/services/answer-engine-optimization) work focuses on exactly those basics.",
    },
    {
      type: "h2",
      content: "How Rizing Metrics helps",
    },
    {
      type: "p",
      content: "At Rizing Metrics, we believe your profile, website, content and local signals should work as one strategy. Our approach focuses on understanding your business before we optimize, then prioritizing what matters most. We're a Maryland-based agency serving businesses across the United States.",
    },
    {
      type: "p",
      content: "For Google Business Profile work, our [Google Maps SEO and Google Business Profile Optimization](/services/google-business-profile-optimization) service improves the accuracy, completeness and local search alignment of your profile. [Local SEO](/services/local-seo) connects it to location-based search behavior. [SEO Content Services](/services/seo-content-services) build the pages your posts can point to, and [Link Building & Digital PR](/services/link-building-digital-pr) earns the local mentions that support prominence.",
    },
    {
      type: "p",
      content: "Not sure where your profile stands? Run our free [AI Audit](https://www.mygrowthos.ai/) to see how your site looks across AI visibility, on-page SEO, performance, local search and technical factors. When you're ready to talk through a plan, [contact us](/contact).",
    },
  ],

  // Supports /services/local-seo. Target: "seo for contractors", plus "home
  // service business seo" and "local seo for contractors".
  //
  // Figures are cited to BrightLocal, Whitespark, Localo, WordStream and
  // Ahrefs (2025–2026). Vendor datasets are labelled as correlation.
  "seo-for-contractors-and-home-service-businesses": [
    {
      type: "p",
      content: "When a pipe bursts, a roof leaks or a kitchen finally has to be redone, homeowners search. They look at Google Maps, scan reviews, check a website and often call the first business that looks trustworthy. SEO for contractors is the work of making sure that business is yours.",
    },
    {
      type: "p",
      content: "Here is our direct answer. For most home service businesses, local SEO rests on four pillars: a Google Business Profile that matches how you actually work, a dedicated page for each service and area you really serve, a steady flow of recent reviews, and a website that makes calling easy. Get those right before you spend time on anything else. Paid ads can fill the calendar faster, but they stop when the budget stops.",
    },
    {
      type: "p",
      content: "This guide explains how customers find contractors today, how to build each pillar, what ads cost, how long SEO takes and where AI search fits. We note where something is Google's guidance, where it is industry research and where it is our own view.",
    },
    {
      type: "image",
      content: [
        "/images/seo-for-contractors-and-home-service-businesses.png",
        "Two colleagues at a desk studying a holographic 3D model of a building frame",
        "Homeowners compare contractors across Google, reviews and websites before they call.",
      ],
    },
    {
      type: "h2",
      content: "How do homeowners find contractors now?",
    },
    {
      type: "p",
      content: "Customers use many sources, and they double-check. BrightLocal's [2026 Local Consumer Review Survey](https://www.brightlocal.com/research/local-consumer-review-survey/) asked 1,002 US adults how they choose local businesses. It found that 97% read reviews. Google's share as a source of recommendations dropped from 83% to 71%, while AI tools like ChatGPT rose from 6% to 45%, making them the third most common source. After reading positive reviews, 54% went on to visit the business's website.",
    },
    {
      type: "stat-row",
      content: [
        "97%", "Of consumers read reviews",
        "45%", "Now use AI tools for local recommendations, up from 6%",
        "54%", "Visit the website after reading positive reviews",
      ],
    },
    {
      type: "p",
      content: "For a contractor, that means three things. Your Google profile, your reviews and your website all get checked, often in that order. Your details need to be consistent everywhere. And your site is the next stop after your reviews, so it has to close the deal.",
    },
    {
      type: "h2",
      content: "Where can contractors show up on Google?",
    },
    {
      type: "p",
      content: "There are four places a home service business can appear, and each is driven by different work:",
    },
    {
      type: "table",
      content: [
        ["Placement", "What drives it", "Speed"],
        ["Local pack and Maps", "Google Business Profile, reviews, proximity, website signals", "Weeks to months"],
        ["Organic results", "Service pages, local content, links, internal linking", "Months"],
        ["Local Services Ads and Google Ads", "Budget, reviews, response time, bids", "Days"],
        ["AI answers", "Accurate profile, listings, reviews, clear website content", "Varies; no guarantees"],
      ],
    },
    {
      type: "p",
      content: "[Whitespark's 2026 Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/) is a survey of 47 local SEO experts scoring 187 factors. It treats the local pack and organic results as two separate ranking systems. The first is led by Google Business Profile signals, the second by website signals. A strong plan works on both.",
    },
    {
      type: "h2",
      content: "Step 1: Build a Google Business Profile that fits how you work",
    },
    {
      type: "p",
      content: "Your profile is usually the first thing a homeowner sees. Several choices here matter more than most contractors expect.",
    },
    {
      type: "p",
      content: "Set up as a service-area business if you travel to customers. [Google's guidance](https://support.google.com/business/answer/9157481) says a service-area business visits or delivers to customers and doesn't serve them at its own address, with plumbers and cleaning services as examples. If you don't serve customers at your address, Google says to remove it and enter only your service area. Whitespark's 2026 survey added showing an address as a service-area business, and setting service areas larger than about a two-hour drive, as new negative factors.",
    },
    {
      type: "p",
      content: "Choose your primary category carefully. Whitespark's experts rank the primary category as the number one local pack factor. Pick the most specific option that fits your core work, such as \"Roofing contractor\" or \"Plumber,\" then add accurate secondary categories. In a [September 2026 Localo analysis](https://localo.com/blog/whitespark-localo-data) of 16,098 profiles, those with six additional categories ranked in the top three 69.1% of the time, against 47.9% for profiles with none. That is a correlation from a software vendor's dataset, not proof of cause.",
    },
    {
      type: "p",
      content: "List your services. Whitespark's experts rank predefined services 22nd among local pack factors, up sharply from earlier years. Add every service you really offer, with a short plain description.",
    },
    {
      type: "p",
      content: "Add real photos of real jobs. Before-and-after shots, crews on site and finished work build trust. Localo's data links photo volume to higher top-three rates, though Whitespark's experts rank it lower, so the evidence is mixed. Customers benefit either way.",
    },
    {
      type: "p",
      content: "Match your hours to reality. Whitespark ranks \"open at the time of search\" fifth among local pack factors. Set hours that reflect when you actually answer calls. If you offer 24/7 emergency service, only list it if a person or answering service picks up.",
    },
    {
      type: "p",
      content: "Our [Google Business Profile optimization service](/services/google-business-profile-optimization) covers each of these in detail.",
    },
    {
      type: "h2",
      content: "Step 2: Build service pages and location pages that earn their place",
    },
    {
      type: "p",
      content: "On the organic side, Whitespark's experts rank a dedicated page for each service first among local organic factors, followed by geographic relevance of the content. Internal linking across the site ranks sixth.",
    },
    {
      type: "h3",
      content: "One page per core service",
    },
    {
      type: "p",
      content: "A single \"Services\" page that lists everything gives Google and customers little to work with. Give \"roof repair\" and \"roof replacement,\" or \"drain cleaning\" and \"water heater installation,\" their own pages. Each should cover:",
    },
    {
      type: "ul",
      content: [
        "What is included, and what isn't",
        "How the process works from call to cleanup",
        "What affects the price",
        "Materials, brands or methods you use",
        "Photos of your own completed jobs",
        "Reviews that mention the service",
        "A clear call to action and the areas you serve",
      ],
    },
    {
      type: "p",
      content: "Whitespark's 2026 commentary also favors concise answers over very long pages. Answer the customer's question at the top, then give detail.",
    },
    {
      type: "h3",
      content: "City pages only when they are real",
    },
    {
      type: "p",
      content: "Pages for the towns you serve can help, but they are also where many contractors get into trouble. [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) describe doorway abuse as pages built to rank for similar queries that lead users to less useful intermediate pages, and they cite multiple pages targeted at regions or cities that funnel users to one page. A page that swaps only the city name on identical text fits that description.",
    },
    {
      type: "p",
      content: "A useful test: could you say something specific about this area? A good location page includes real projects you completed there, local conditions that affect the work, permit or inspection notes you've verified with the local authority, reviews from customers in that area and your real service-area details. If you can't write that, skip the page.",
    },
    {
      type: "tip",
      content: "Illustrative example: a roofing company writes a page for a town where it completed twelve jobs last year. It features two of those projects with photos, explains common local weather damage and links to its roof repair and roof replacement pages. That helps a customer. Fifty near-identical city pages would not.",
    },
    {
      type: "h2",
      content: "Step 3: Turn reviews into a system",
    },
    {
      type: "p",
      content: "Reviews do double duty. They influence customers directly and feed Google's prominence signals. In BrightLocal's 2026 survey:",
    },
    {
      type: "ul",
      content: [
        "47% of consumers won't use a business with fewer than 20 reviews.",
        "74% only care about reviews written in the last three months.",
        "68% will only use a business rated four stars or higher, and 31% want 4.5 or more.",
        "80% say they're more likely to use a business that responds to all its reviews, while generic replies put off 50%.",
      ],
    },
    {
      type: "p",
      content: "Localo's data shows a steep gap too: profiles with 201 to 500 reviews ranked in the top three 73.0% of the time, against 39.3% for profiles with one to five. Whitespark's experts also rank review recency 11th among local pack factors.",
    },
    {
      type: "p",
      content: "Our recommendations for contractors:",
    },
    {
      type: "ul",
      content: [
        "Ask at job completion. Send a text or email with your direct Google review link, or hand over a QR code, while the work is fresh.",
        "Ask every customer, every time. Recency matters, so aim for a steady stream, not a once-a-year push.",
        "Reply to every review, personally and promptly, including the critical ones.",
        "Never buy, fake or incentivize positive reviews. BrightLocal notes that the FTC's 2024 rule on online reviews makes fake reviews illegal, with significant fines.",
      ],
    },
    {
      type: "h2",
      content: "Step 4: Make your website convert",
    },
    {
      type: "p",
      content: "Because 54% of people check a business's website after reading positive reviews, your site decides whether that visit becomes a call. The basics are:",
    },
    {
      type: "ul",
      content: [
        "Mobile-first design with a tap-to-call button visible without scrolling",
        "Fast loading pages, especially on phones",
        "Clear proof: licenses, insurance, warranties, certifications and real project photos",
        "Consistent business information that matches your profile exactly",
        "An easy path to quote requests, with short forms",
      ],
    },
    {
      type: "p",
      content: "Structured data helps too. [Google's LocalBusiness documentation](https://developers.google.com/search/docs/appearance/structured-data/local-business) explains how to tell Google about your hours, address and other details. It's optional and doesn't guarantee better rankings, but it makes your information easier to understand. Our [Technical SEO](/services/technical-seo) and [Website SEO Audit](/services/website-seo-audit) services check these foundations.",
    },
    {
      type: "p",
      content: "Also track calls. Many leads for contractors arrive by phone, so use call tracking and review where calls come from.",
    },
    {
      type: "h2",
      content: "Step 5: Build local authority",
    },
    {
      type: "p",
      content: "Links, citations and mentions show Google and AI tools that your business is real and well regarded. Whitespark's survey ranks inbound links to your domain high for organic results, and local and industry-relevant links are valued. Citations, meaning mentions of your name, address and phone number on other sites, have a bigger role than they used to. Whitespark's author says AI search has brought them back, and that three of the top five AI visibility factors in its survey are citation factors.",
    },
    {
      type: "p",
      content: "Practical ways to build authority:",
    },
    {
      type: "ul",
      content: [
        "Claim accurate listings on major directories and relevant industry sites like Yelp, Angi, BBB and manufacturer or supplier dealer pages.",
        "Sponsor local teams or events, and ask for a link back.",
        "Join your local chamber of commerce and trade associations.",
        "Share project stories with local news outlets and community blogs.",
      ],
    },
    {
      type: "p",
      content: "Our [Link Building & Digital PR](/services/link-building-digital-pr) service focuses on earning relevant mentions of this kind.",
    },
    {
      type: "h2",
      content: "SEO vs. Local Services Ads vs. Google Ads: which should contractors use?",
    },
    {
      type: "p",
      content: "Paid options deliver leads faster, and for urgent trades that can matter. They also cost real money. [WordStream's 2026 Google Ads benchmarks](https://www.wordstream.com/blog/2026-google-ads-benchmarks), covering 13,474 US search campaigns from April 2025 to March 2026, put the Home & Home Improvement category at a median $8.33 per click and $90.92 per lead. The all-industry medians were $5.42 and $66.69. These are platform-wide medians, not forecasts. As an illustration, a $2,000 monthly budget at $90.92 per lead would buy roughly 22 leads, before counting how many turn into jobs.",
    },
    {
      type: "table",
      content: [
        ["Google Ads median (WordStream 2026)", "Cost per click", "Cost per lead"],
        ["Home & Home Improvement", "$8.33", "$90.92"],
        ["All industries", "$5.42", "$66.69"],
      ],
    },
    {
      type: "p",
      content: "Local Services Ads work differently. Google says advertisers pay for valid leads rather than clicks, and [Google is moving these campaigns into Google Ads](https://support.google.com/google-ads/answer/17213585) as Performance Max campaigns with pay-per-lead goals, beginning in August 2026 for select US home service advertisers. They still appear on Search and Maps. Whitespark's experts list budget and bidding, reviews, service selection and response times as the top factors for ranking in Local Services Ads, so reviews and fast answers help both paid and organic.",
    },
    {
      type: "p",
      content: "Our view is that the best plan treats them as stages. Fix your profile and website first. Use ads if you need leads now. Use what the ads teach you about which services and areas convert to build better pages. Shift budget as organic calls grow. Judge both by cost per booked job, not cost per lead.",
    },
    {
      type: "h2",
      content: "How long does SEO take for a contractor?",
    },
    {
      type: "p",
      content: "Nobody can promise a date. [Ahrefs' May 2025 study](https://ahrefs.com/blog/how-long-does-it-take-to-rank/) of one million new pages found only 1.74% reached Google's top 10 within a year, and 40.82% of those that did got there within a month. That data covers new pages for any topic, not local contractor results, and local rankings work differently.",
    },
    {
      type: "p",
      content: "In our view, profile fixes, listing cleanup and review momentum can improve local visibility sooner than a new page can climb organic results. Competitive metro markets take longer. Be wary of anyone who guarantees a timeline or a number of leads, and make sure you know what is being worked on in the months before results show.",
    },
    {
      type: "h2",
      content: "How does AI search affect home service businesses?",
    },
    {
      type: "p",
      content: "AI tools are now part of how homeowners shop. BrightLocal's [Local AI Visibility Study](https://www.brightlocal.com/research/local-ai-visibility-study/) analyzed 200,000 non-branded prompts and about 1.9 million citations. In its [breakdown of sources](https://www.brightlocal.com/resources/ai-directory-sources/), Google Business Profile was the most-cited source, accounting for 28.63% of citations and appearing for 94% of the businesses studied. Yelp was the most common source in ChatGPT answers.",
    },
    {
      type: "p",
      content: "The takeaway is that different AI tools lean on different sources. We recommend:",
    },
    {
      type: "ul",
      content: [
        "An accurate, complete Google Business Profile",
        "Listings on Yelp and the directories your trade uses",
        "Reviews on more than one platform",
        "Website content that clearly states your services, areas and credentials",
      ],
    },
    {
      type: "p",
      content: "Nothing guarantees that an AI tool will recommend you. Our [AI Visibility Optimization](/services/ai-visibility-optimization) and [Answer Engine Optimization](/services/answer-engine-optimization) work builds on exactly these foundations.",
    },
    {
      type: "h2",
      content: "What SEO mistakes do contractors make most often?",
    },
    {
      type: "ul",
      content: [
        "Showing a home address or using a fake one. Follow Google's service-area rules, and never use a mailbox or virtual office.",
        "One page for every service. Give each core service its own page.",
        "Copy-and-paste city pages. They can fall under Google's doorway abuse policy.",
        "Keywords in the business name. Use your real-world name only.",
        "Ignoring reviews or buying them. Recent, genuine reviews are what customers and Google look for.",
        "Paying for leads and missing the calls. An unanswered ad call is wasted money.",
        "Not tracking results. Know which source produced each booked job.",
        "Signing long contracts based on guarantees. No one can guarantee rankings.",
      ],
    },
    {
      type: "h2",
      content: "How do you measure whether it's working?",
    },
    {
      type: "p",
      content: "Measure the same things for every channel: calls, form fills, booked jobs and revenue. Cost per lead alone can mislead, so compare cost per booked job. Use call tracking, your Google Business Profile's performance data for calls, direction requests and website clicks, and a simple \"how did you find us?\" question for every new customer, including AI assistants and Maps as answer choices. Review monthly and adjust.",
    },
    {
      type: "h2",
      content: "How Rizing Metrics helps contractors and home service businesses",
    },
    {
      type: "p",
      content: "At Rizing Metrics, we believe contractors should know exactly why each piece of work is being done. Our approach focuses on understanding your market and services first, then prioritizing what will move the needle. We are a Maryland-based agency serving businesses across the United States.",
    },
    {
      type: "p",
      content: "For contractors and home service businesses, our work typically combines:",
    },
    {
      type: "ul",
      content: [
        "[Google Maps SEO and Google Business Profile Optimization](/services/google-business-profile-optimization) to set up your profile, categories, services and service area correctly",
        "[Local SEO](/services/local-seo) to build visibility in the areas you serve",
        "[SEO Content Services](/services/seo-content-services) for service pages and local pages that answer real customer questions",
        "[Organic SEO Services](/services/organic-seo-services) to tie these pieces together",
        "[Website SEO Audit](/services/website-seo-audit) to find what is holding your site back",
      ],
    },
    {
      type: "p",
      content: "Not sure where you stand? Run our free [AI Audit](https://www.mygrowthos.ai/) to see how your website looks across AI visibility, on-page SEO, performance, local search and technical factors. When you're ready to talk through a plan, [contact us](/contact) or review our [pricing](/pricing).",
    },
  ],

  // Supports /services/local-seo. Target: "local seo cost", plus "local seo
  // pricing" and "how much does local seo cost per month".
  //
  // Pricing figures are 2026 survey data (Ahrefs, WebFX), each flagged with the
  // source's commercial interest. 2027 is labelled as our outlook, not data.
  "local-seo-cost": [
    {
      type: "p",
      content: "\"How much does local SEO cost?\" is one of the most common questions we hear, and one of the hardest to answer honestly, because the number depends on your market, your competition, and what you need done. Published prices also vary enormously, which makes it hard to know whether a quote is fair.",
    },
    {
      type: "p",
      content: "So here is our direct answer. Most small businesses pay between about $500 and $3,000 per month for local SEO, and many land around $1,000 to $1,500. Below, we show where those numbers come from, what drives them up or down, what each budget level typically buys, and how to avoid overpaying.",
    },
    {
      type: "tip",
      content: "One note on the title. The pricing data in this guide comes from 2026 surveys, because that is the most recent verified data available. We haven't seen reliable published 2027 pricing yet, so where we talk about 2027, we label it as our own expectation rather than a statistic.",
    },
    {
      type: "image",
      content: [
        "/images/local-seo-cost.png",
        "Two people at home reviewing notes beside a laptop showing a map with a location pin",
        "Local SEO pricing depends on your market, your competition and your starting point.",
      ],
    },
    {
      type: "h2",
      content: "What does local SEO include?",
    },
    {
      type: "p",
      content: "Local SEO is the work of making your business easier to find in location-based searches, such as Google Maps, the local pack, and \"near me\" queries. The core pieces are:",
    },
    {
      type: "ul",
      content: [
        "Optimizing and maintaining your Google Business Profile.",
        "Keeping your name, address, and phone number consistent across directories.",
        "Building accurate listings and citations.",
        "Creating service and location pages with real local detail.",
        "Earning and responding to reviews.",
        "Building local links and mentions.",
        "Tracking calls, directions, and leads.",
      ],
    },
    {
      type: "p",
      content: "Increasingly, this work also affects whether your business is named when someone asks an AI tool for a local recommendation. We cover that in our guide to [ranking in Perplexity and Gemini](/blog/how-to-rank-in-perplexity-and-gemini).",
    },
    {
      type: "h2",
      content: "What does local SEO cost? The data",
    },
    {
      type: "p",
      content: "Two sources give the clearest picture, and both come with caveats.",
    },
    {
      type: "h3",
      content: "Ahrefs' survey of SEO providers",
    },
    {
      type: "p",
      content: "Ahrefs polled 439 SEO service providers worldwide in a survey [first published in December 2023](https://ahrefs.com/blog/seo-pricing/) and later updated. Its main findings for our purposes:",
    },
    {
      type: "ul",
      content: [
        "Local SEO averaged about $1,557 per month. Agencies averaged $1,819, and freelancers about $1,150.",
        "The most common hourly rate for local SEO was $75 to $100.",
        "Across all SEO, 78.2% of providers charge a monthly retainer, 48.9% charge per project, and 34.8% charge hourly.",
        "Providers serving local markets averaged $1,557 per month, against $3,474 for those serving worldwide markets.",
      ],
    },
    {
      type: "p",
      content: "This is a survey of what providers say they charge, from a software company, and it is a few years old at its core. The averages are also estimated from price brackets, so treat them as a benchmark, not a quote.",
    },
    {
      type: "h3",
      content: "WebFX's local SEO pricing research",
    },
    {
      type: "p",
      content: "WebFX, an agency, [surveyed 250 US-based marketing and sales professionals](https://www.webfx.com/local-seo/pricing/) and updated its page in September 2026. It reports:",
    },
    {
      type: "ul",
      content: [
        "Monthly retainers of $501 to $3,000, one-time projects of $500 to $5,000, and hourly consulting from $75 to over $200.",
        "Small businesses often spend around $1,000 per month, with larger enterprises above $5,000.",
        "Most businesses put 1% to 10% of their total marketing budget toward local SEO.",
        "96% of surveyed businesses said they were happy with their local SEO return on investment.",
      ],
    },
    {
      type: "p",
      content: "WebFX sells local SEO, so it has an interest in the topic, and the satisfaction figure comes from its own survey. WebFX also publishes a starting price for its managed local SEO of $575 per month per location, which gives you one real-world floor to compare against.",
    },
    {
      type: "p",
      content: "The pattern across both: the typical range is wide, with a cluster around $500 to $2,000 per month for a single-location small business.",
    },
    {
      type: "table",
      content: [
        ["Pricing model", "Typical range", "Source"],
        ["Monthly retainer", "$501–$3,000", "WebFX (2026)"],
        ["Average local SEO retainer", "About $1,557", "Ahrefs"],
        ["One-time project (audit, profile setup, location pages)", "$500–$5,000", "WebFX (2026)"],
        ["Hourly consulting", "$75–$200+", "WebFX (2026); Ahrefs"],
      ],
    },
    {
      type: "h2",
      content: "How does local SEO cost change by business size?",
    },
    {
      type: "p",
      content: "WebFX's survey broke monthly local SEO spending down by company size. The ranges are broad, and the percentages show how many surveyed businesses fell into each bracket:",
    },
    {
      type: "table",
      content: [
        ["Business size", "Monthly cost", "Share of surveyed businesses"],
        ["1–10 employees", "$100–$500", "43%"],
        ["11–50 employees", "$100–$500", "45%"],
        ["51–250 employees", "$100–$3,000", "81%"],
        ["251–500 employees", "$100–$1,500", "86%"],
        ["501+ employees", "$500–$5,000", "82%"],
      ],
    },
    {
      type: "p",
      content: "Note how low the numbers run for the smallest companies, which reflects many businesses doing some work in-house or buying very limited services. These are survey responses from marketing and sales professionals, not price quotes from agencies.",
    },
    {
      type: "h2",
      content: "What drives local SEO cost?",
    },
    {
      type: "p",
      content: "When we scope local SEO, these are the factors that move the price most.",
    },
    {
      type: "ul",
      content: [
        "Competition. A plumber in a small town and a personal injury lawyer in a major city face very different fights. Crowded markets need more content, more links, and more review activity to compete.",
        "Number of locations. Each location needs its own profile, listings, and pages. Costs rise with each one, though not always in a straight line.",
        "Number of services. Promoting five services takes less work than promoting twenty, because each important service typically needs its own page.",
        "Starting condition. A business with a verified profile, clean listings, and a well-built site costs less to improve than one with duplicate listings, wrong information, or a site that can't be crawled well. A [website SEO audit](/services/website-seo-audit) shows which situation you're in.",
        "Who you hire. In Ahrefs' data, agencies charged more than freelancers on average. The difference usually reflects scope, team depth, and reporting, not just hourly rate.",
        "How aggressive the plan is. Light maintenance costs less than a push to overtake established competitors.",
      ],
    },
    {
      type: "h2",
      content: "What does each budget level typically buy?",
    },
    {
      type: "p",
      content: "This is our general guide to how the surveyed ranges translate into scope. It's an illustration of what's commonly offered, not a menu of Rizing Metrics packages, and it varies by provider.",
    },
    {
      type: "ul",
      content: [
        "Under $500 per month. Usually basic profile management and listing upkeep, or limited freelancer hours. It can work for a business in a small market with little competition, and for owners who handle the rest themselves. Be cautious of very low prices promising full service. The work has to be paid for somehow.",
        "$500 to $1,000 per month. Typically Google Business Profile management, citation cleanup, review monitoring, and some on-page work for a handful of key services. This is the most common bracket in Ahrefs' retainer data and a reasonable fit for single-location businesses in moderate markets.",
        "$1,000 to $2,000 per month. Adds regular content, service and location pages, local link building, and fuller reporting. Many small businesses in competitive markets end up here, and it matches the middle of the surveys.",
        "$2,000 to $3,000+ per month. Suited to competitive metros, multiple service lines, or multiple locations. Expect more content, more outreach, and more analysis, along with closer measurement of calls and leads.",
        "Multi-location and enterprise. Budgets scale with location count and can exceed $5,000 per month in the surveys.",
      ],
    },
    {
      type: "h2",
      content: "Should you pay a monthly retainer, per project, or hourly?",
    },
    {
      type: "ul",
      content: [
        "Monthly retainer. Best when you want ongoing work. Local rankings and reviews move continuously, so most businesses need steady effort. Make sure the retainer lists specific deliverables.",
        "One-time project. Useful for a defined job: an audit, a profile cleanup, or a set of location pages. It's a good starting point if you aren't sure what you need. A project doesn't maintain the work afterward.",
        "Hourly consulting. A fit if you have someone in-house who can do the work and you want expert direction.",
        "Doing it yourself. The cost is mostly your time, plus optional software. Owners with time and patience can handle profile updates, review requests, and basic listings. The risk is inconsistency and missed opportunities.",
      ],
    },
    {
      type: "h2",
      content: "What should you expect in 2027?",
    },
    {
      type: "p",
      content: "We don't have verified 2027 price data, so this is our own outlook, not a forecast from a survey.",
    },
    {
      type: "p",
      content: "We expect the price ranges above to stay broadly steady for traditional local SEO work, with rising scope rather than rising rates. The reason is that more of the job now involves how AI tools describe and recommend your business. In BrightLocal's [August 2026 study](https://www.brightlocal.com/resources/ai-directory-sources/) of 1.97 million AI citations, Google Business Profile was the most-cited source for local businesses, followed by Yelp. That means accurate profiles and listings now serve two purposes, traditional local search and AI answers.",
    },
    {
      type: "p",
      content: "In practice, we'd budget for three possible additions in 2027: monitoring how AI tools describe your business, keeping listings accurate across more platforms, and publishing more detailed service content. Those add scope, not necessarily a higher base price. If a provider adds an \"AI visibility\" line item, ask what's actually being done and how it's measured. Our [AI visibility optimization](/services/ai-visibility-optimization) work is built on the same foundations as local SEO.",
    },
    {
      type: "h2",
      content: "Is local SEO worth the cost?",
    },
    {
      type: "p",
      content: "The honest framing is cost per customer, not cost per month. Here is a hypothetical example, not a client result:",
    },
    {
      type: "p",
      content: "Suppose you pay $1,200 per month and the work helps bring in five extra customers per month. If each customer is worth $800 in revenue, that's $4,000 in revenue against $1,200 in cost. If each is worth $150, the same activity loses money.",
    },
    {
      type: "p",
      content: "So the questions to ask are:",
    },
    {
      type: "ul",
      content: [
        "What is a new customer worth to my business?",
        "How many extra customers would make the cost worthwhile?",
        "Can I track calls, forms, and direction requests to verify it?",
      ],
    },
    {
      type: "p",
      content: "WebFX's survey reports high satisfaction, but that is self-reported, and results vary by market and provider. Nobody can promise a specific number of leads, and anyone who does should raise a flag.",
    },
    {
      type: "h2",
      content: "How long before you see results?",
    },
    {
      type: "p",
      content: "There is no reliable universal timeline. Quick fixes such as correcting wrong hours or fixing a duplicate listing can show effects within weeks. Building review volume, content, and authority takes months. Competitive markets take longer. We'd advise against signing anything that promises rankings by a fixed date.",
    },
    {
      type: "h2",
      content: "What are the red flags when comparing local SEO quotes?",
    },
    {
      type: "p",
      content: "WebFX's own list of warning signs matches what we see:",
    },
    {
      type: "ul",
      content: [
        "Guaranteed number-one rankings. No one controls Google.",
        "Prices that seem too good to be true. The work has to be paid for somehow.",
        "Vague deliverables. \"SEO services\" with no list of what's actually done.",
        "Black-hat tactics. Buying links or reviews can get your profile penalized.",
        "No reporting or access. You should be able to see what's being done and own your accounts.",
        "Long lock-in contracts with no flexibility. Ask about terms.",
        "Opaque methods. A good provider can explain what they'll do and why.",
      ],
    },
    {
      type: "p",
      content: "Also make sure you retain ownership of your Google Business Profile and your website.",
    },
    {
      type: "h2",
      content: "How do you set your local SEO budget?",
    },
    {
      type: "ul",
      content: [
        "Start from your numbers. Know what a customer is worth and what you can afford.",
        "Use a percentage as a sanity check. WebFX found most businesses spend 1% to 10% of their marketing budget on local SEO. For a $100,000 annual marketing budget, that works out to roughly $1,000 to $10,000 per year in WebFX's example, so check the math against your own situation.",
        "Start with an audit if you're unsure. It shows what's broken before you commit to ongoing spend.",
        "Ask for specifics. Request deliverables, reporting, and what happens if results lag.",
        "Review quarterly. Adjust based on calls, leads, and customer feedback.",
      ],
    },
    {
      type: "h2",
      content: "How does Rizing Metrics approach local SEO pricing?",
    },
    {
      type: "p",
      content: "At Rizing Metrics, we believe pricing should follow your situation, not a generic package. Our approach focuses on understanding your market, competition, and starting point before recommending a scope. We're a Maryland-based agency serving businesses across the United States.",
    },
    {
      type: "p",
      content: "Depending on what you need, our work can include:",
    },
    {
      type: "ul",
      content: [
        "[Local SEO](/services/local-seo) and [Google Maps SEO](/services/google-business-profile-optimization) for profile, listings, and local visibility.",
        "[SEO content services](/services/seo-content-services) for service and location pages.",
        "[Link building and digital PR](/services/link-building-digital-pr) for earned local authority.",
        "A [website SEO audit](/services/website-seo-audit) to find what's holding you back.",
      ],
    },
    {
      type: "p",
      content: "Not sure what you need? [Contact us](/contact) for a conversation about your goals, or start with our [free AI audit](https://www.mygrowthos.ai/). The most useful thing we can give you is a clear answer on what's worth paying for.",
    },
  ],

  // Supports /services/ai-visibility-optimization. Target: "what is llms.txt",
  // plus "llms.txt", "does my website need llms.txt" and "llms.txt seo".
  //
  // Evidence-led: Google's May 2026 guide, Ahrefs (June 2026, 137,210 domains)
  // and SE Ranking (November 2025, ~300,000 domains). Steers readers back to
  // crawl access, content and local signals rather than selling the file.
  "what-is-llms-txt": [
    {
      type: "p",
      content: "Over the past year, we've watched \"add an llms.txt file\" climb onto nearly every AI SEO checklist. Clients ask us about it, and so do other business owners who've been told it's the missing piece of their AI strategy.",
    },
    {
      type: "p",
      content: "So here is our straight answer. llms.txt is a proposed plain-text index file for AI tools. For most business websites, it is optional, and the evidence says it will not improve your AI search visibility. Below, we explain what it is, what Google has said, what the largest data we could find shows, and where we think your time is better spent.",
    },
    {
      type: "image",
      content: [
        "/images/what-is-llms-txt.png",
        "Humanoid robot standing at a store counter, looking over the products on display",
        "llms.txt was proposed as a curated index to help AI tools find the useful parts of a website.",
      ],
    },
    {
      type: "h2",
      content: "What is llms.txt?",
    },
    {
      type: "p",
      content: "llms.txt is a Markdown file placed at the root of a website (yourdomain.com/llms.txt) that summarizes the site and links to its most important pages, so AI tools can orient themselves without crawling everything.",
    },
    {
      type: "p",
      content: "Jeremy Howard, co-founder of Answer.AI and fast.ai, proposed it in 2024 at [llmstxt.org](https://llmstxt.org). The idea was practical: language models have limited context windows, and websites are full of navigation, scripts, and clutter. A clean, curated index could help an AI tool find the useful parts quickly.",
    },
    {
      type: "p",
      content: "A simple example, using a made-up business:",
    },
    {
      type: "code",
      content: "# Example Plumbing Co.\n\n> Family-owned plumbing company serving Annapolis, MD. Water heaters, drain cleaning, and emergency repairs.\n\n## Services\n- [Water heater replacement](https://example.com/water-heaters): Costs, timelines, and what's included\n- [Drain cleaning](https://example.com/drain-cleaning): Methods and when each applies\n\n## About\n- [Our team and service area](https://example.com/about): Licensing, neighborhoods served",
    },
    {
      type: "p",
      content: "Two things it is not:",
    },
    {
      type: "ul",
      content: [
        "It is not robots.txt. It doesn't allow or block anything. It controls nothing.",
        "It is not a sitemap. A sitemap lists URLs for search engine crawlers. An llms.txt file is a curated, human-readable summary written for language models.",
      ],
    },
    {
      type: "p",
      content: "Some sites also publish an llms-full.txt with the complete text of their documentation in one file. That is a separate, even less standardized practice.",
    },
    {
      type: "h2",
      content: "What has Google said about llms.txt?",
    },
    {
      type: "p",
      content: "This is where most of the confusion comes from, so we'll be precise.",
    },
    {
      type: "p",
      content: "Google's [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), published in May 2026, includes a \"mythbusting\" section on what site owners don't need to do. It says you don't need special machine-readable files, AI text files, or markup to appear in AI Overviews and AI Mode. In Google's framing, creating one neither helps nor hurts your Search visibility.",
    },
    {
      type: "p",
      content: "Then the picture got muddier. According to Ahrefs' June 2026 study, the Chrome team shipped an llms.txt check inside Lighthouse's experimental agentic browsing audits just days after Google's guide. Asked about the apparent contradiction, Google's John Mueller explained that the file isn't meant for search. He described it as a \"temporary crutch\" for AI coding tools reading developer documentation.",
    },
    {
      type: "p",
      content: "Our reading is that Google Search doesn't use the file, and a different team at Google is experimenting with how AI agents browse websites. Those are separate questions, and only the first one affects your rankings today.",
    },
    {
      type: "h2",
      content: "What does the data show?",
    },
    {
      type: "p",
      content: "Opinions are cheap on this topic, so we looked for measurements.",
    },
    {
      type: "p",
      content: "Ahrefs (June 15, 2026). Ahrefs analyzed server logs and live traffic for 137,210 domains that received traffic in May 2026. The headline findings:",
    },
    {
      type: "ul",
      content: [
        "About 28% of those domains published an llms.txt file. Ahrefs notes its customers skew technical, so that is likely an upper bound for the wider web.",
        "97% of those files received zero requests that month. Nothing fetched them at all.",
        "Of the requests that did arrive, 96% came from bots, and 77% of the bots weren't AI tools. Many were SEO audit tools, tech profilers, and scanners built to check for llms.txt.",
        "AI retrieval bots, the kind that fetch pages to answer live questions in tools like Perplexity and ChatGPT, accounted for just 1.1% of requests.",
        "No AI bot requested llms.txt files that didn't exist. Sites without one weren't missing a knock at the door.",
        "The most active identifiable AI visitors were training crawlers and agentic tools, including coding agents, rather than AI search bots.",
      ],
    },
    {
      type: "p",
      content: "Ahrefs sells SEO software and says its sample is limited, and it stresses that a fetch isn't proof a bot read or used the file. Its numbers are a ceiling on actual use. It measured requests, not whether the file improved anyone's citations.",
    },
    {
      type: "p",
      content: "SE Ranking (November 2025). Coverage of an SE Ranking study of roughly 300,000 domains, [summarized by 365i](https://365i.co.uk/news/2025/12/09/google-llms-discover-ai-mode-2025), found no measurable relationship between having an llms.txt file and how often a site was cited by AI systems. Adoption at that point was around 10%.",
    },
    {
      type: "p",
      content: "The two studies measure different things. Both point the same way.",
    },
    {
      type: "h2",
      content: "Does your website need an llms.txt file?",
    },
    {
      type: "p",
      content: "For most business websites, no. Here is how we'd think about it by site type.",
    },
    {
      type: "table",
      content: [
        ["Your site", "Our view"],
        ["Local service business (plumber, roofer, dentist)", "Skip it. Your effort is better spent on your Google Business Profile, reviews, and service pages."],
        ["Professional services or B2B company", "Optional. It won't hurt, but it's unlikely to move results."],
        ["E-commerce store", "Low priority. Product feeds, structured product data, and reviews matter far more."],
        ["Developer documentation, APIs, or software tools", "Worth considering. This is the audience the file was designed for, and the strongest use case in the data."],
        ["Site where AI agents act on behalf of customers", "Worth a small experiment, treated as speculative."],
      ],
    },
    {
      type: "p",
      content: "The common thread: if your customers find you by searching, asking Google, or asking an AI assistant for a local recommendation, llms.txt isn't what decides whether you're named.",
    },
    {
      type: "h2",
      content: "What is the case for and against publishing one?",
    },
    {
      type: "h3",
      content: "Reasons some sites publish it",
    },
    {
      type: "ul",
      content: [
        "It is cheap and quick to create, and some website platforms generate it automatically.",
        "Developer-documentation sites have a real audience in coding agents.",
        "If AI agents do come to mediate more search in the future, an index file could become more useful. That's speculation, and we wouldn't plan around it.",
      ],
    },
    {
      type: "h3",
      content: "Reasons we're cautious",
    },
    {
      type: "ul",
      content: [
        "The base rate is poor. Nearly all published files go unread.",
        "No major AI platform has committed to using it for search visibility.",
        "It's another file to keep accurate. A stale index that points AI tools at outdated pages works against you.",
        "Security researchers are already probing llms.txt as a possible route for prompt injection, since agents may trust the file's contents. Ahrefs flags this too. Treat the file like code if you publish one.",
      ],
    },
    {
      type: "h2",
      content: "How should you create an llms.txt file if you decide to?",
    },
    {
      type: "p",
      content: "If you've weighed the above and still want a file, here's our practical approach:",
    },
    {
      type: "ul",
      content: [
        "Write it by hand or review any automated version. Include a clear title, a one- or two-sentence description of the business, and links to your most important real pages with brief, factual descriptions.",
        "Stick to plain facts and links. Avoid anything that reads like instructions to a machine.",
        "Only link to pages you control, and keep them live.",
        "Restrict who can edit it, and review it when your site changes. Version control helps.",
        "Place it at the root: yourdomain.com/llms.txt.",
        "Check your logs after a few months. If nothing ever requests it, you've learned something useful, and nothing is lost.",
        "Don't expect rankings or citations from it.",
      ],
    },
    {
      type: "tip",
      content: "Our recommendation is to treat it as a low-priority experiment, never a strategy.",
    },
    {
      type: "h2",
      content: "What should you focus on instead?",
    },
    {
      type: "p",
      content: "If AI search visibility is the goal, the evidence points toward fundamentals. At Rizing Metrics, we put time in this order:",
    },
    {
      type: "ul",
      content: [
        "Make sure crawlers can reach your pages. Check robots.txt, your CDN, and any firewall or bot-protection settings. Nothing else matters if Googlebot and the AI search crawlers are blocked. Our [technical SEO](/services/technical-seo) reviews start here.",
        "Publish content only your business can write. Google's guide stresses unique, non-commodity content: real experience, original data, specific examples. Our [SEO content services](/services/seo-content-services) are built around this.",
        "Keep your business information accurate and consistent. Name, address, phone, hours, and services should match across your site, Google Business Profile, and major directories. For local companies, our [local SEO](/services/local-seo) work focuses on this.",
        "Earn reviews and credible mentions. Third-party confirmation of who you are carries weight with both search engines and AI tools. Our [link building and digital PR](/services/link-building-digital-pr) approach is built on earning these honestly.",
        "Answer real questions clearly. Lead with the answer, then add detail. This is the practical heart of [answer engine optimization](/services/answer-engine-optimization).",
        "Measure what you can. Track Search Console data, referral traffic, branded search, and leads. We cover this in our guide to [Google AI Overviews optimization](/blog/google-ai-overviews-optimization). Run manual prompt tests in the AI tools your customers use, and treat any third-party AI visibility score as an estimate.",
      ],
    },
    {
      type: "h2",
      content: "How does llms.txt compare with robots.txt and sitemaps?",
    },
    {
      type: "table",
      content: [
        ["File", "Purpose", "Who reads it", "Do you need it?"],
        ["robots.txt", "Tells crawlers which parts of your site they may access", "Search engines and most reputable bots", "Yes, for nearly every site"],
        ["XML sitemap", "Lists URLs you want search engines to find", "Search engines", "Yes, for most sites"],
        ["llms.txt", "Proposed curated index of your site for AI tools", "Mostly coding agents and tools, per current data", "Optional"],
      ],
    },
    {
      type: "p",
      content: "One more point on robots.txt, since it's what actually affects AI access. Perplexity's [crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) recommends allowing PerplexityBot if you want to appear in its search results, and notes that its Perplexity-User fetcher generally ignores robots.txt because a person triggered the request. Access settings change what AI tools can reach in a way llms.txt doesn't.",
    },
    {
      type: "h2",
      content: "What are the common llms.txt mistakes to avoid?",
    },
    {
      type: "ul",
      content: [
        "Treating it as an AI ranking factor. Neither Google's documentation nor the large studies support this.",
        "Paying for \"llms.txt optimization\" as a standalone service. Be wary of anyone selling it as a shortcut to AI citations.",
        "Publishing an unreviewed auto-generated file. Check what it says and links to.",
        "Letting it go stale. Outdated links and descriptions create inaccuracies.",
        "Stuffing it with promotional claims or instruction-style text. It adds risk and no benefit.",
        "Confusing it with robots.txt. It can't block or allow anything.",
        "Neglecting the basics while fiddling with files. That's the costliest mistake of all.",
      ],
    },
    {
      type: "h2",
      content: "How do we help businesses with AI search visibility?",
    },
    {
      type: "p",
      content: "At Rizing Metrics, we believe AI visibility comes from the same foundation as strong SEO: a site that can be crawled, content that shows real expertise, and business information people and machines can trust. Our approach focuses on fixing that foundation before experimenting with the newer layers.",
    },
    {
      type: "p",
      content: "If you're unsure whether your site is ready, a [Website SEO Audit](/services/website-seo-audit) is where we'd start. It shows whether crawlers can reach your pages and what's holding back your visibility. From there, our [AI Visibility Optimization](/services/ai-visibility-optimization) and [Organic SEO](/services/organic-seo-services) services help you build on it.",
    },
    {
      type: "p",
      content: "Want a clear read on where you stand? Try our [free AI audit](https://www.mygrowthos.ai/), or [contact us](/contact) to talk through a plan for your business.",
    },
  ],

  // Supports /services/local-seo. Target: "how to rank in perplexity and
  // gemini", plus "perplexity local seo" and "gemini local business".
  //
  // Separates platform documentation (Perplexity crawlers, Google Ask Maps)
  // from vendor research (BrightLocal, Insites, Yext), and flags each vendor's
  // commercial interest. llms.txt is covered in what-is-llms-txt.
  "how-to-rank-in-perplexity-and-gemini": [
    {
      type: "p",
      content: "A customer in your service area used to type \"plumber near me\" and scan ten blue links. Now more of them ask a full question in Perplexity or Gemini and get one written answer with a few businesses named in it. If yours isn't among them, that customer may never see you.",
    },
    {
      type: "p",
      content: "So how do you rank in Perplexity and Gemini? Neither platform has a rankings page, and neither has published a checklist for local businesses. What exists is a set of documented behaviors, a handful of industry studies, and some patterns that hold up across them. This guide separates what the platforms have said from what researchers have observed, then turns both into steps a local business can take. Nothing here is a guaranteed way to be recommended, and we'll say where the evidence is thin.",
    },
    {
      type: "image",
      content: [
        "/images/how-to-rank-in-perplexity-and-gemini.png",
        "Hands typing on a laptop with translucent document pages floating above the keyboard",
        "AI assistants now pick which local businesses to name, so the question is what they can see about yours.",
      ],
    },
    {
      type: "h2",
      content: "What does \"ranking\" mean in Perplexity and Gemini?",
    },
    {
      type: "p",
      content: "In AI answer engines, you don't rank. You get retrieved, cited, or recommended. The answer is generated fresh for each question, and the sources behind it can change from one prompt, user, or location to the next. Rankings still matter indirectly, because both platforms lean on search-style retrieval. But the goal shifts from \"position three\" to \"named in the answer, with accurate details.\"",
    },
    {
      type: "p",
      content: "That changes how you measure success. We'll come back to this in the measurement section.",
    },
    {
      type: "h2",
      content: "How does Perplexity find and cite local businesses?",
    },
    {
      type: "p",
      content: "Perplexity works like a search engine that writes the answer. It retrieves pages from the live web, reads them, and links the sources it used.",
    },
    {
      type: "p",
      content: "Perplexity's [crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) describes two agents:",
    },
    {
      type: "ul",
      content: [
        "PerplexityBot surfaces and links websites in Perplexity's search results. Perplexity says it is not used to collect content for training AI foundation models, and it recommends allowing it in your robots.txt file and permitting requests from its published IP ranges.",
        "Perplexity-User visits a page when a person's question calls for it, and may link to that page in the answer. Because a user triggered the fetch, Perplexity says this agent generally ignores robots.txt rules.",
      ],
    },
    {
      type: "p",
      content: "The practical consequence is simple. If a firewall, CDN, or security plugin blocks PerplexityBot, your pages may never enter the pool Perplexity draws from. Perplexity's documentation walks through [WAF settings](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) for platforms like Cloudflare and AWS, and notes that configuration changes can take up to 24 hours to take effect.",
    },
    {
      type: "p",
      content: "What Perplexity chooses to cite beyond that is not officially documented. Yext's research (covered below) found it pulls from a mix of official websites and directories. A practitioner who captured Perplexity's answer stream in a single test account reported that [local answers tied to place data](https://www.searchenginejournal.com/how-perplexity-actually-picks-sources-i-read-the-stream-not-the-answers/583769/) when Maps-style place information was available, with listicle-style pages as the fallback. That was one account and a handful of queries, so treat it as a hint rather than a rule.",
    },
    {
      type: "h2",
      content: "How does Gemini find and recommend local businesses?",
    },
    {
      type: "p",
      content: "Gemini is Google's AI assistant, and Google owns the data local businesses live in. That matters more than any Gemini-specific trick.",
    },
    {
      type: "p",
      content: "Google hasn't published how the Gemini app picks local businesses. What we do have:",
    },
    {
      type: "ul",
      content: [
        "Google's own statements about Maps. In March 2026, Google [launched Ask Maps](https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/), a Gemini-powered conversational feature in Google Maps, initially in the US and India. Search Engine Journal's coverage reports that Google says it draws on its places database and contributor reviews, but Google hasn't explained how it ranks or selects businesses.",
        "Industry analysis. Yext's June 2026 research describes Gemini as heavily grounded in Google's search index, which favors official websites and established sources. Local Falcon's June 2026 comparison reaches a similar conclusion for local queries. Both companies sell local visibility products, so weigh that accordingly.",
        "Google's guidance for Search. Google's [May 2026 guide](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) covers AI Overviews and AI Mode in Google Search, not the Gemini app. Its core message, that SEO fundamentals still apply, is a sensible baseline, but we won't claim it describes Gemini's internals.",
      ],
    },
    {
      type: "p",
      content: "Separately, Google added a [Business Profile integration to the Gemini app](https://9to5google.com/2026/06/10/gemini-google-business-profile/) in June 2026. It lets owners use Gemini to work with their own profile, such as reviews and performance data. That is a management tool for owners. It is not evidence that connecting your profile improves how Gemini recommends you.",
    },
    {
      type: "tip",
      content: "Our read: for Gemini, the closest thing to a strategy is a strong, accurate Google presence, because that is the data Google controls.",
    },
    {
      type: "h2",
      content: "What does the research say about local AI visibility?",
    },
    {
      type: "p",
      content: "Four findings matter most for local businesses.",
    },
    {
      type: "h3",
      content: "1. Google Business Profile is a leading source for Google's AI features",
    },
    {
      type: "p",
      content: "BrightLocal's August 2026 study ran localized prompts for 1,355 business locations across Google AI Overviews, AI Mode, and ChatGPT. It found [Google Business Profile accounted for 28.5% of all citations](https://www.brightlocal.com/resources/ai-directory-sources/) and was the top source for Google's own AI features. Yelp came second, and about 93% of the domains cited were individual business websites. BrightLocal did not study Perplexity or the Gemini app, so this is a signal for Google's AI surfaces, not proof for either.",
    },
    {
      type: "h3",
      content: "2. Reviews correlate strongly with visibility",
    },
    {
      type: "p",
      content: "Insites analyzed 10,000 businesses across ChatGPT and Perplexity and [published the results in May 2026](https://insites.com/blog/what-ai-uses-to-choose-local-businesses-and-what-it-ignores/). Businesses found by both platforms averaged 133 Google reviews, against 11 for businesses invisible to AI. Businesses in the Local Pack were recommended 3.5 times more often. Only 55% of the businesses AI knew about were described accurately, with wrong addresses, hours, or services. Gemini wasn't part of this study, and correlation doesn't prove causation.",
    },
    {
      type: "h3",
      content: "3. Your own website is the anchor",
    },
    {
      type: "p",
      content: "In that same study, a business's own site was the most frequently cited source. Businesses visible to AI had more than double the pages on average, and stale sites were less likely to appear. Insites also notes that AI tools read raw page content and don't execute JavaScript, so outdated copy buried in the code can shape how you're described.",
    },
    {
      type: "h3",
      content: "4. Listings are infrastructure",
    },
    {
      type: "p",
      content: "Yext analyzed 17.2 million citations across ChatGPT, Perplexity, Gemini, and Claude and [published its findings in June 2026](https://www.yext.com/blog/how-chatgpt-perplexity-gemini-claude-decide-what-to-cite). Verified, structured data such as business listings made up 54.53% of distinct citation sources. Yext sells listings software, which is worth remembering when reading that headline.",
    },
    {
      type: "p",
      content: "One caution from the Insites data: Core Web Vitals, structured data, llms.txt, and FAQ schema showed no meaningful correlation with AI visibility among those 10,000 businesses. We read that as \"technical polish doesn't separate businesses that are already crawlable,\" not \"technical SEO doesn't matter.\" A blocked or unindexable site is still invisible.",
    },
    {
      type: "h2",
      content: "How do you rank in Perplexity and Gemini, step by step?",
    },
    {
      type: "h3",
      content: "Step 1: Make sure the crawlers can reach you",
    },
    {
      type: "p",
      content: "Check your robots.txt, CDN, and firewall rules. Allow Googlebot, and allow PerplexityBot per Perplexity's documentation. If you use Cloudflare or a similar service, confirm that bot protection isn't returning errors to legitimate crawlers. Perplexity says it recommends verifying requests against its published IP lists.",
    },
    {
      type: "h3",
      content: "Step 2: Complete and verify your Google Business Profile",
    },
    {
      type: "p",
      content: "This is the highest-leverage step for Gemini and for Google's AI surfaces. Fill in every field honestly:",
    },
    {
      type: "ul",
      content: [
        "Primary and secondary categories that match what you actually do.",
        "Services and service areas.",
        "Hours, including holiday hours.",
        "A description written for customers, not keywords.",
        "Real, recent photos.",
      ],
    },
    {
      type: "p",
      content: "Our [Google Maps SEO](/services/google-business-profile-optimization) work starts here.",
    },
    {
      type: "h3",
      content: "Step 3: Make your business facts identical everywhere",
    },
    {
      type: "p",
      content: "Use one exact name, address, phone number, and set of hours across your website, Google, Yelp, Apple, Facebook, and industry directories. The Insites finding that 45% of AI-known businesses were misdescribed is mostly an inconsistency problem. When sources disagree, an answer engine has to guess.",
    },
    {
      type: "h3",
      content: "Step 4: Claim the directories that matter in your industry",
    },
    {
      type: "p",
      content: "BrightLocal's data shows Google and Yelp lead overall, with industry-specific sites appearing for specific verticals. For service businesses, look at BBB, Angi, Thumbtack, HomeAdvisor, MapQuest, and trade directories relevant to you. Prioritize accuracy over volume. Twenty accurate listings beat two hundred sloppy ones.",
    },
    {
      type: "h3",
      content: "Step 5: Earn reviews that say something useful",
    },
    {
      type: "p",
      content: "Volume matters, but content matters too. A review that mentions a specific service, a neighborhood, and a timeframe gives an AI system the context it needs to match your business to a detailed question. Ask every satisfied customer, make it easy, and respond to every review. Never buy, trade for, or fake reviews. It violates platform policies and risks your profile.",
    },
    {
      type: "h3",
      content: "Step 6: Build real service and location pages",
    },
    {
      type: "p",
      content: "Create a page for each core service, and for each area you genuinely serve, with substance that only your business has:",
    },
    {
      type: "ul",
      content: [
        "What the job involves, and what affects the price.",
        "Local details: neighborhoods, building types, regional issues.",
        "Real project examples with photos.",
        "Who does the work, with credentials.",
        "A short FAQ based on questions your customers actually ask.",
      ],
    },
    {
      type: "p",
      content: "Avoid near-duplicate city pages with only the place name swapped. Our [SEO content services](/services/seo-content-services) are built around pages like these.",
    },
    {
      type: "h3",
      content: "Step 7: Put key facts in plain HTML text",
    },
    {
      type: "p",
      content: "Since AI tools may not render JavaScript, make sure your services, service areas, hours, and contact details exist as readable text in the page's HTML rather than only inside scripts, images, or interactive widgets. This is part of our [technical SEO](/services/technical-seo) review.",
    },
    {
      type: "h3",
      content: "Step 8: Answer questions directly",
    },
    {
      type: "p",
      content: "Lead each section with a clear, specific answer, then add detail. \"A typical water heater replacement takes two to four hours\" (with your real numbers) is more useful to a reader and to a retrieval system than a paragraph of preamble. This is the practical core of what people call [answer engine optimization](/services/answer-engine-optimization).",
    },
    {
      type: "h3",
      content: "Step 9: Keep content current",
    },
    {
      type: "p",
      content: "Insites found stale sites were less likely to appear. Review your top pages on a schedule, remove discontinued services, and update prices, hours, and staff. Freshness here means accuracy, not rewording pages to look new.",
    },
    {
      type: "h3",
      content: "Step 10: Earn credible mentions",
    },
    {
      type: "p",
      content: "Local press, chamber of commerce listings, sponsorships, supplier pages, and reputable local blogs all create third-party confirmation of who you are. Our [link building and digital PR](/services/link-building-digital-pr) approach focuses on earning these honestly.",
    },
    {
      type: "h2",
      content: "What doesn't work, or isn't proven?",
    },
    {
      type: "ul",
      content: [
        "Guarantees. Nobody can promise a Perplexity citation or a Gemini recommendation. Be wary of anyone who does.",
        "llms.txt and special schema as a shortcut. Google says Search ignores llms.txt and that no special markup is needed for its AI features. We found no Perplexity documentation requiring it, and the Insites data showed no meaningful link to visibility. If you add structured data, do it for accuracy and rich results, and keep it matched to visible content. More in our guide to [what llms.txt is](/blog/what-is-llms-txt).",
        "Keyword-stuffed or mass-produced pages. They add nothing a retrieval system can't get elsewhere and can violate spam policies.",
        "Fake reviews and bought mentions. Risky and ineffective.",
        "Treating one platform as all of AI search. Perplexity, Gemini, ChatGPT, and Claude retrieve differently. Yext found the engines differ in what they favor, even though verified business data was common to all.",
      ],
    },
    {
      type: "h2",
      content: "How do you measure your visibility in Perplexity and Gemini?",
    },
    {
      type: "h3",
      content: "Directly measurable",
    },
    {
      type: "ul",
      content: [
        "Referral traffic. Look for visits from perplexity.ai in your analytics. Gemini referrals are harder to isolate, so don't rely on them alone.",
        "Google Business Profile performance. Calls, direction requests, and website clicks.",
        "Search Console and branded search. A rise in people searching for your business name can follow broader visibility.",
        "Leads and calls. The number that matters. Ask new customers how they found you, and include AI assistants as an answer option.",
      ],
    },
    {
      type: "h3",
      content: "Estimated or sampled",
    },
    {
      type: "ul",
      content: [
        "Manual prompt tests. Ask each platform the questions your customers ask, from your service area, on a few different days. Record whether you're named, whether the details are right, and which sources appear alongside you. Results vary by person, location, and time, so look at patterns rather than single answers.",
        "AI visibility tracking tools. These sample prompts at scale. Useful for direction, but their numbers are estimates.",
      ],
    },
    {
      type: "p",
      content: "Google's business dashboards don't yet break out Ask Maps appearances, so expect gaps in what you can see.",
    },
    {
      type: "h2",
      content: "Which research and sources is this guide based on?",
    },
    {
      type: "ul",
      content: [
        "Perplexity, crawler documentation. First-party documentation of PerplexityBot and Perplexity-User, including robots.txt behavior and firewall guidance. Lesson: don't block the agents you want citing you. [Read it](https://docs.perplexity.ai/docs/resources/perplexity-crawlers).",
        "Google, \"How we're reimagining Maps with Gemini\" (March 12, 2026). Announced Ask Maps, a Gemini-powered feature in Google Maps. Lesson: your Business Profile and reviews are the raw material, but Google hasn't said how selection works. [Read it](https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/).",
        "BrightLocal (August 26, 2026). About 1.97 million citations across 116,670 domains from 1,355 locations in the US, UK, and Australia. Google Business Profile led. Lesson: claim and maintain it, then fill out the major and industry directories. BrightLocal sells local SEO software. [Read it](https://www.brightlocal.com/resources/ai-directory-sources/).",
        "Insites (May 5, 2026). 10,000 businesses analyzed across ChatGPT and Perplexity. Reviews, profile completeness, and website depth correlated with visibility. Lesson: accuracy and review content matter, but this is correlation from a vendor study, and it didn't include Gemini. [Read it](https://insites.com/blog/what-ai-uses-to-choose-local-businesses-and-what-it-ignores/).",
        "Yext Research (June 15, 2026). 17.2 million citations across four AI engines. Verified, structured data such as listings was the most consistently cited type. Lesson: build a consistent, verifiable record of your business everywhere. Yext sells listings software. [Read it](https://www.yext.com/blog/how-chatgpt-perplexity-gemini-claude-decide-what-to-cite).",
      ],
    },
    {
      type: "p",
      content: "We haven't included any Rizing Metrics client results here. These studies use different methods and datasets, and AI platforms change often, so treat the numbers as directional.",
    },
    {
      type: "h2",
      content: "How does Rizing Metrics help local businesses get found in AI search?",
    },
    {
      type: "p",
      content: "At Rizing Metrics, we believe getting found in Perplexity and Gemini comes from the same foundation that makes a business easy to find everywhere: accurate information, genuine expertise, and a reputation people can verify. Our approach focuses on fixing that foundation first, then building on it. We're a Maryland-based agency serving businesses across the United States.",
    },
    {
      type: "ul",
      content: [
        "A [Website SEO Audit](/services/website-seo-audit) shows whether crawlers can reach you and where your information is inconsistent.",
        "[Local SEO](/services/local-seo) and [Google Maps SEO](/services/google-business-profile-optimization) strengthen your profile, listings, and local presence.",
        "[SEO Content Services](/services/seo-content-services) build the service and location pages that answer real customer questions.",
        "[Technical SEO](/services/technical-seo) makes sure bots can crawl your site and your key facts are readable.",
        "[Link Building & Digital PR](/services/link-building-digital-pr) earns the third-party mentions that confirm who you are.",
        "[AI Visibility Optimization](/services/ai-visibility-optimization) and [Answer Engine Optimization](/services/answer-engine-optimization) tie the pieces together for AI-powered search.",
      ],
    },
    {
      type: "p",
      content: "Not sure where you stand? Try our [free AI audit](https://www.mygrowthos.ai/), or [contact Rizing Metrics](/contact) to talk through a plan for your market. Knowing how to rank in Perplexity and Gemini starts with knowing what those platforms can see about you today.",
    },
  ],

  // Supports /services/ai-visibility-optimization. Target: "google ai overviews
  // optimization", plus "google ai overviews seo", "how to appear in google ai
  // overviews" and "how to get cited in google ai overviews".
  //
  // Separates what Google has confirmed from third-party research and from
  // agency recommendation. Format differences with featured snippets live in
  // featured-snippets-vs-ai-overviews; measurement lives in ai-visibility-metrics.
  "google-ai-overviews-optimization": [
    {
      "type": "p",
      "content": "Search has changed. For many queries, Google now writes a short answer at the top of the page and lists a handful of links beneath it. Those are AI Overviews. Google says they now have more than 2.5 billion monthly users, with AI Mode past one billion. For a business owner, being named or linked in that answer can matter as much as ranking in the blue links."
    },
    {
      "type": "p",
      "content": "That raises a practical question: what does Google AI Overviews optimization involve, and is it different from SEO? Google's own answer is more modest than much of the industry's marketing. This guide separates what Google has confirmed, what research suggests, and what is guesswork. It also covers how to improve your chances of being cited, without promising anything that can't be promised."
    },
    {
      "type": "image",
      "content": [
        "/images/google-ai-overviews-optimization.png",
        "Laptop screen showing the Google search homepage in a Chrome browser",
        "AI Overviews sit on top of the same Google Search index your pages already compete in."
      ]
    },
    {
      "type": "h2",
      "content": "What are Google AI Overviews and how do they work?"
    },
    {
      "type": "p",
      "content": "An AI Overview is an AI-generated summary at the top of some Google results pages, with links to web pages that support it. Google's documentation on [AI features and your website](https://developers.google.com/search/docs/appearance/ai-features) describes AI Overviews and AI Mode as surfaces that show relevant links alongside generated answers."
    },
    {
      "type": "p",
      "content": "Google's guide to optimizing for generative AI features, published in May 2026, explains the mechanics with two terms:"
    },
    {
      "type": "ul",
      "content": [
        "Retrieval-augmented generation (RAG). Google's ranking systems first retrieve relevant, current pages from the Search index. The AI then reads those pages and writes a response, with links to supporting sources.",
        "Query fan-out. The system may run several related searches at once. Google's example: a question about fixing a weedy lawn might trigger sub-searches about herbicides, chemical-free removal, and prevention."
      ]
    },
    {
      "type": "p",
      "content": "For a business, this means AI Overviews are built on top of Google's existing index and quality systems rather than a separate web. Our comparison of [featured snippets vs AI Overviews](/blog/featured-snippets-vs-ai-overviews) covers how the two formats choose sources."
    },
    {
      "type": "table",
      "content": [
        ["Feature", "What it is", "Where it appears"],
        ["Traditional organic results", "Ranked links to pages", "Main results page"],
        ["Featured snippet", "A short extract from one page, shown prominently", "Top of results for some queries"],
        ["AI Overview", "A generated summary with supporting links", "Above or alongside results"],
        ["AI Mode", "A conversational experience for follow-up questions and complex research", "Separate mode, reachable from AI Overviews"]
      ]
    },
    {
      "type": "h2",
      "content": "Why does Google AI Overviews optimization matter in 2026?"
    },
    {
      "type": "p",
      "content": "Three things make this worth your attention."
    },
    {
      "type": "p",
      "content": "User behavior is shifting. In a [Pew Research Center analysis](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) published July 22, 2025, researchers studied the browsing of 900 U.S. adults. Visits that included an AI summary produced a click on a traditional result about 8% of the time, versus 15% without one. Clicks on links inside the summary itself were rare, about 1% of visits. Google disputed the study's methodology, and the data is from March 2025. Google has also said that clicks from AI Overviews tend to be higher quality, meaning visitors spend more time on the site, though it hasn't published numbers."
    },
    {
      "type": "p",
      "content": "Visibility is no longer only about position. Being cited can shape which brands a customer considers before they ever click."
    },
    {
      "type": "p",
      "content": "It rewards the work you should already be doing. Google states that its generative AI features are rooted in its core ranking and quality systems. At Rizing Metrics, we treat AI visibility as an extension of organic search visibility rather than a replacement for it."
    },
    {
      "type": "h2",
      "content": "What has Google officially confirmed?"
    },
    {
      "type": "p",
      "content": "It helps to separate three kinds of information. First, what Google has confirmed:"
    },
    {
      "type": "ul",
      "content": [
        "A page must be indexed and eligible to appear in Google Search with a snippet to be shown in these features.",
        "A site must also be included in Search generative AI features in Search Console.",
        "Google says that unique, non-commodity content will likely influence your presence in these features, in the long run, more than any other suggestion in its guide.",
        "No special markup, AI text file, or schema is required."
      ]
    },
    {
      "type": "p",
      "content": "Second, industry observations: citation studies, overlap statistics, and patterns from third-party tracking tools. Third, recommendations: the practical advice from agencies, ours included."
    },
    {
      "type": "tip",
      "content": "Google also warns that meeting every requirement doesn't guarantee crawling, indexing, or serving. No tactic guarantees an AI Overview citation."
    },
    {
      "type": "h2",
      "content": "How do you get your business cited in Google AI Overviews?"
    },
    {
      "type": "h3",
      "content": "Create non-commodity content"
    },
    {
      "type": "p",
      "content": "Google defines commodity content as material built on common knowledge that anyone could have written. Its example is a generic \"7 tips for first-time homebuyers\" article. Non-commodity content draws on direct experience, such as a first-hand account of a specific decision. For a business, that means writing what only you can write:"
    },
    {
      "type": "ul",
      "content": [
        "Real project details, including what went wrong and how you fixed it.",
        "Pricing ranges and the factors that move them, from your own jobs.",
        "Original data from your customers or operations.",
        "Opinions from the people who do the work."
      ]
    },
    {
      "type": "p",
      "content": "If a page could have been produced by summarizing the top five search results, the AI has little reason to prefer yours."
    },
    {
      "type": "h3",
      "content": "Answer questions directly, then go deeper"
    },
    {
      "type": "p",
      "content": "Lead each section with a clear answer, then add context, caveats, and examples. This helps human readers first. Google says there is no need to chunk content into fragments for AI systems, and pages should be written for your audience."
    },
    {
      "type": "h3",
      "content": "Build topical coverage, not page counts"
    },
    {
      "type": "p",
      "content": "Fan-out means a single AI answer can draw on pages that match sub-questions rather than the original query. Covering a topic across its natural follow-up questions can therefore help. Google cautions against going too far: producing separate pages for every query variation mainly to manipulate results violates its [scaled content abuse policy](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content). Our rule is to publish a new page only when it serves a distinct need."
    },
    {
      "type": "h3",
      "content": "Strengthen experience and trust signals"
    },
    {
      "type": "p",
      "content": "Show who wrote the content and why they're qualified. Add real photos, credentials, and contact details. Cite your sources. Google's [helpful, reliable, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content) guidance is the best checklist."
    },
    {
      "type": "h3",
      "content": "Support content with images and video"
    },
    {
      "type": "p",
      "content": "Google notes that its AI features can pull in images and video. Following its [image](https://developers.google.com/search/docs/appearance/google-images) and [video](https://developers.google.com/search/docs/appearance/video) guidance counts as optimization for these features. This matters more than it seems: Ahrefs found YouTube was the most-cited domain in AI Overviews in its tracking (more on that below)."
    },
    {
      "type": "h3",
      "content": "Build authority honestly"
    },
    {
      "type": "p",
      "content": "Reviews, press coverage, and mentions on other sites can shape how AI features describe your brand. But Google says that seeking inauthentic mentions isn't as helpful as it might seem. What works is being worth mentioning: original research, useful tools, community involvement, and earned coverage. Our [link building and digital PR](/services/link-building-digital-pr) work starts from that principle."
    },
    {
      "type": "h3",
      "content": "Keep business information consistent"
    },
    {
      "type": "p",
      "content": "Make your name, address, phone number, services, and hours match across your website, Google Business Profile, and major directories. Inconsistency makes it harder for any system to be confident about who you are. Our guide to [NAP consistency](/blog/nap-consistency) shows how to audit it."
    },
    {
      "type": "h3",
      "content": "Maintain and update"
    },
    {
      "type": "p",
      "content": "Outdated pricing, discontinued services, and old statistics undermine trust. Review your key pages on a schedule."
    },
    {
      "type": "h2",
      "content": "Which content optimization strategies work for Google AI Overviews?"
    },
    {
      "type": "p",
      "content": "Write for intent, not keyword counts. Google says its systems understand synonyms and meaning, so you don't need to capture every long-tail variation. Use the language your customers use, cover related concepts, and stop there. Practical formats that serve readers:"
    },
    {
      "type": "ul",
      "content": [
        "Question-led headings (\"How much does a patio cover cost in Boise?\") followed by a direct answer.",
        "Comparison tables when you're comparing options with real criteria.",
        "Step-by-step explanations for processes.",
        "Expert commentary from named people.",
        "A short FAQ only when the questions are ones customers actually ask."
      ]
    },
    {
      "type": "p",
      "content": "Example of a direct-then-deep answer. A plumber's page on water heater replacement might open with: \"Most replacements take two to four hours and cost between X and Y, depending on tank size, venting, and code upgrades.\" (Use your real numbers.) Then it explains each factor, shows a photographed job, and names what can make the work take longer."
    },
    {
      "type": "p",
      "content": "If you use generative AI tools to help draft, hold the result to the same standard. Google's [guidance on AI-generated content](https://developers.google.com/search/blog/2023/02/google-search-and-ai-content) says the quality bar and spam policies are the same. Our [SEO content services](/services/seo-content-services) are built on that standard."
    },
    {
      "type": "h2",
      "content": "How does technical SEO support AI Overview visibility?"
    },
    {
      "type": "p",
      "content": "Google's guide says the way Search finds and processes your pages remains the core of how its AI systems access your data. All existing technical SEO best practices still apply."
    },
    {
      "type": "ul",
      "content": [
        "Crawlability and indexability. If a page can't be indexed, it can't be cited. Check for accidental noindex tags and blocked resources. See [crawled, currently not indexed](/blog/crawled-currently-not-indexed) for the common causes.",
        "Robots.txt and infrastructure. Make sure Googlebot isn't blocked by your robots.txt, CDN, or firewall rules. See Google's [robots.txt introduction](https://developers.google.com/search/docs/crawling-indexing/robots/intro).",
        "XML sitemaps. They help Google discover pages. Google's [sitemap overview](https://developers.google.com/search/docs/crawling-indexing/sitemaps/overview) explains how to build and submit one.",
        "Internal links. Make important pages findable through normal links on your site.",
        "Mobile usability and page experience. Pages should display well on all devices and load quickly. Read Google's [page experience guidance](https://developers.google.com/search/docs/appearance/page-experience).",
        "JavaScript. Google can process JavaScript content, but sites built on JavaScript frameworks are generally more complex to optimize. Follow [JavaScript SEO basics](https://developers.google.com/search/docs/crawling-indexing/javascript/javascript-seo-basics).",
        "Canonicalization and duplicate content. Reduce duplicates so crawling isn't wasted. See [canonicalization](https://developers.google.com/search/docs/crawling-indexing/canonicalization).",
        "HTTPS and accessibility. These are baseline trust and usability requirements.",
        "Structured data. Use it where it helps you qualify for rich results."
      ]
    },
    {
      "type": "p",
      "content": "Be clear about schema. Google states there is no special schema.org markup for generative AI search, and that structured data isn't required. It also says Google Search ignores llms.txt files and similar AI-specific files. Creating one won't help or harm your Google visibility. Any structured data you add should match visible page content and follow Google's [structured data guidelines](https://developers.google.com/search/docs/appearance/structured-data/sd-policies)."
    },
    {
      "type": "p",
      "content": "Our [technical SEO](/services/technical-seo) work focuses on these foundations first, because nothing else works without them."
    },
    {
      "type": "h2",
      "content": "What role do GEO and AEO play in Google AI Overviews optimization?"
    },
    {
      "type": "p",
      "content": "Generative Engine Optimization (GEO) refers to work aimed at improving visibility in AI-generated responses. Answer Engine Optimization (AEO) refers to structuring content so answer systems can understand and surface it. Both terms are widely used, and both span more than Google. People also try to earn mentions in ChatGPT, Perplexity, and similar tools. Our explainer on [AEO vs SEO vs GEO](/blog/aeo-vs-seo-vs-geo) sets out how the terms overlap."
    },
    {
      "type": "p",
      "content": "Google's position on its own products is direct: optimizing for generative AI search is, in its view, still SEO. It also tells site owners to evaluate third-party \"AEO\" or \"GEO\" advice carefully against its guidance."
    },
    {
      "type": "p",
      "content": "We agree with the caution, and we think the labels remain useful in one way. GEO and AEO are useful as ways of thinking, not as separate bags of tricks. They remind you to:"
    },
    {
      "type": "ul",
      "content": [
        "Answer questions clearly and completely.",
        "Make your business's identity and expertise unambiguous.",
        "Earn credible mentions beyond your own site.",
        "Check how your brand appears in AI answers, not just in rankings."
      ]
    },
    {
      "type": "p",
      "content": "A practical example: a roofing company writes a page on storm damage inspections. SEO makes the page crawlable and links it from the main service page. The AEO mindset ensures it answers \"what does an inspection cover?\" in plain language. The GEO mindset prompts the company to ask whether its reviews, directory listings, and local press mentions describe the same services the page does. All three lead to the same underlying work."
    },
    {
      "type": "p",
      "content": "Note also that Google's guidance applies to Google. Other AI assistants use different retrieval methods. Ahrefs found that only about 12% of URLs cited by ChatGPT, Gemini, and Copilot ranked in Google's top 10 for the same prompt. Whatever you do for Google, expect the results elsewhere to vary. For ChatGPT specifically, see our guide to [ChatGPT SEO](/blog/chatgpt-seo)."
    },
    {
      "type": "h2",
      "content": "How can local businesses improve their chances of appearing in AI Overviews?"
    },
    {
      "type": "p",
      "content": "For local and service businesses, the evidence points to your Google Business Profile and your own website working together. Google's guide says tools like Google Business Profiles and Merchant Center can help products and services be visible in AI responses."
    },
    {
      "type": "p",
      "content": "BrightLocal's August 2026 study of local AI citations is the most useful local data we found. It analyzed about 1.97 million citations across 116,670 domains, from 1,355 locations in the US, UK, and Australia, on Google AI Overviews, AI Mode, and ChatGPT. Key findings:"
    },
    {
      "type": "stat-row",
      "content": ["28.5%", "Of local AI citations went to Google Business Profile", "8.5%", "Went to Yelp, second overall", "93%", "Of cited domains were individual business websites"]
    },
    {
      "type": "ul",
      "content": [
        "Google Business Profile accounted for 28.5% of all citations, and was the leading source for Google's own AI features.",
        "Yelp was second overall at about 8.5%.",
        "Around 93% of the cited domains were individual business websites, so your own site matters.",
        "For service businesses specifically, Google properties made up 45% of the sector's citations."
      ]
    },
    {
      "type": "p",
      "content": "BrightLocal sells local SEO software, so treat this as industry research with a commercial interest. It is also a snapshot of what AI cited, not proof of what caused the citations. What to do with this:"
    },
    {
      "type": "ul",
      "content": [
        "Claim and complete your Google Business Profile. Accurate categories, services, hours, and service areas. Our [Google Maps SEO](/services/google-business-profile-optimization) service covers this.",
        "Make your NAP data consistent across your website, Google, and key directories.",
        "List yourself on major and industry-specific directories, such as Yelp and relevant trade sites. See [which local citations matter](/blog/local-citations).",
        "Build location and service pages with real local detail: neighborhoods served, project examples, and common local questions.",
        "Earn reviews honestly. Ask real customers, respond to every review, and never buy or fake them. Our guide on [getting more Google reviews](/blog/how-to-get-more-google-reviews) covers the rules.",
        "Earn local mentions, such as chambers of commerce, sponsorships, and local press."
      ]
    },
    {
      "type": "p",
      "content": "For more on how these pieces connect, see our [local SEO](/services/local-seo) approach."
    },
    {
      "type": "h2",
      "content": "What does the research say about AI Overview citations?"
    },
    {
      "type": "p",
      "content": "Here is what the evidence says, with sources. We haven't included any Rizing Metrics client results."
    },
    {
      "type": "h3",
      "content": "1. Google Search Central guide (May 15, 2026)"
    },
    {
      "type": "p",
      "content": "\"Optimizing your website for generative AI features on Google Search\" is Google's first consolidated guide. Its main findings: SEO fundamentals apply, non-commodity content matters most, and tactics like llms.txt, content chunking, and inauthentic mentions aren't needed. Lesson: build real expertise, not format tricks."
    },
    {
      "type": "h3",
      "content": "2. Pew Research Center (July 22, 2025)"
    },
    {
      "type": "p",
      "content": "It studied 68,879 searches from 900 U.S. adults in March 2025. About 18% of searches produced an AI summary. Click rates on traditional results fell from 15% to 8% when a summary appeared. Lesson: expect fewer clicks per impression, so measure business outcomes, not clicks alone. Google disputes the study's methodology. [Read the study](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/)."
    },
    {
      "type": "h3",
      "content": "3. Ahrefs: two studies, two very different answers"
    },
    {
      "type": "p",
      "content": "In July 2025, Ahrefs found 76.10% of cited pages ranked in the top 10 across 1.9 million citations. A March 2026 update (reported by Search Engine Journal) examined 863,000 keywords and 4 million URLs and found 38%, with 31.2% in positions 11–100 and 31.0% beyond position 100. Ahrefs says its detection improved, so the two aren't directly comparable. A separate BrightEdge analysis reported about 17% overlap using a different method."
    },
    {
      "type": "p",
      "content": "Lesson: ranking helps but doesn't settle it. Fan-out means pages can be cited for sub-questions you aren't tracking, so cover topics broadly rather than chasing a single keyword. The same reporting found YouTube to be the most-cited domain in AI Overviews in Ahrefs' tracking."
    },
    {
      "type": "h3",
      "content": "4. BrightLocal (August 26, 2026)"
    },
    {
      "type": "p",
      "content": "Described above. Lesson: for local businesses, Google Business Profile accuracy, directory presence, and your own website all feed AI answers."
    },
    {
      "type": "tip",
      "content": "The uncertainty here is real. These studies use different datasets and methods, and Google's AI features change often. Treat the numbers as directional."
    },
    {
      "type": "h2",
      "content": "What Google AI Overviews optimization mistakes should you avoid?"
    },
    {
      "type": "ul",
      "content": [
        "Keyword stuffing and rewriting for machines. Google says you needn't write in a special way for AI systems, and awkward text hurts readers.",
        "Publishing generic AI-generated content. Unreviewed, commodity content adds nothing, and mass-produced pages risk violating spam policies.",
        "Creating a page for every query variation. That is the scaled content pattern Google warns about.",
        "Chasing hacks. Google says llms.txt, chunking, and special markup aren't needed for its AI features.",
        "Over-relying on structured data or adding FAQs everywhere. Use markup where it matches visible content and serves a purpose. Check Google's current structured data documentation before assuming any FAQ markup will produce a rich result. See [FAQ schema in 2026](/blog/faq-schema).",
        "Neglecting technical SEO. A blocked or unindexed page is invisible to every Google feature.",
        "Making unsupported claims. Unverifiable statistics and \"guaranteed\" results damage trust. Be wary of anyone promising AI citations.",
        "Buying low-quality links or fake mentions. It is ineffective and risky.",
        "Never measuring or updating. Content decays, and so do assumptions."
      ]
    },
    {
      "type": "h2",
      "content": "How do you measure Google AI Overviews and AI search visibility?"
    },
    {
      "type": "h3",
      "content": "Directly measurable (first-party data)"
    },
    {
      "type": "ul",
      "content": [
        "Search Console's Generative AI performance report. Google says it covers generative AI features on Search and Discover. Google's June 2026 announcement describes impression metrics and information about which pages appear and in which countries, and says the rollout reached all sites worldwide as of August 31, 2026. Availability and metrics may keep changing, so check your own account.",
        "Standard Search Console and analytics data: impressions, clicks, branded query growth, and referral traffic.",
        "Conversions and leads: calls, form submissions, and booked jobs, tracked in your analytics. This is where AI visibility becomes a business result."
      ]
    },
    {
      "type": "h3",
      "content": "Estimated (third-party tools)"
    },
    {
      "type": "p",
      "content": "AI citation trackers and competitor visibility tools can show how often your brand appears in sampled AI answers. Their data is modeled or sampled. Google cautions that no third-party tool has access to its internal ranking or AI systems and that you should be wary of tools claiming to use internal Google metrics. Use them as directional input. Our guide to [AI visibility metrics](/blog/ai-visibility-metrics) explains which numbers to track."
    },
    {
      "type": "p",
      "content": "A note on control. Google's new Search Console control lets site owners decide whether their site appears in and helps ground generative AI responses. Sites that opt out won't receive traffic or impressions from those features. For most businesses seeking visibility, leaving the default in place is the point, but it's worth knowing the setting exists."
    },
    {
      "type": "h2",
      "content": "How does Rizing Metrics help businesses improve AI search visibility?"
    },
    {
      "type": "p",
      "content": "At Rizing Metrics, we believe AI visibility and SEO are one strategy rather than two. We're a Maryland-based agency, rooted in Southern Maryland and serving businesses across the United States. Our approach focuses on understanding your business, customers, and market before recommending anything, and on prioritizing the issues that matter instead of chasing every flagged item. Here is how our services fit together:"
    },
    {
      "type": "ul",
      "content": [
        "A [Website SEO Audit](/services/website-seo-audit) identifies technical, content, on-page, local, and off-page issues and turns them into clear priorities.",
        "[Technical SEO](/services/technical-seo) strengthens crawlability and indexability, the starting point for any Google feature.",
        "[Organic SEO Services](/services/organic-seo-services) build visibility through search intent, content, internal linking, and authority.",
        "[SEO Content Services](/services/seo-content-services) plan and write the pages and articles that answer what your customers search for.",
        "[Local SEO](/services/local-seo) and [Google Maps SEO](/services/google-business-profile-optimization) improve visibility in location-based searches and keep your Google Business Profile accurate.",
        "[Link Building & Digital PR](/services/link-building-digital-pr) builds relevant authority through editorial links and media relationships.",
        "[Answer Engine Optimization](/services/answer-engine-optimization) organizes content around questions, intent, and clear topical relationships.",
        "[AI Visibility Optimization](/services/ai-visibility-optimization) focuses on how your business, content, and digital signals are understood across AI-powered search."
      ]
    },
    {
      "type": "p",
      "content": "Not sure where to begin? Run our [free AI audit](https://audit.rizingmetrics.com) for a starting point, or [talk to Rizing Metrics](/contact) about a strategy built around your business and market. Our recommendation on Google AI Overviews optimization is to fix the foundation, publish content only you can write, keep your business information consistent, and measure what's measurable."
    }
  ],
  // Supports /services/ai-visibility-optimization. Target: "ai seo metrics"
  // and "ai visibility metrics", plus "how to measure geo success", "ai search
  // optimization metrics" and "ai seo success metrics".
  //
  // Pillar of the measurement cluster. It defines every metric and links out
  // for depth. Share of voice method lives in ai-share-of-voice; return and
  // attribution live in ai-seo-roi; the hands-on monthly prompt routine lives
  // in chatgpt-brand-mentions. This post summarises each in a paragraph and
  // links rather than repeating them.
  "ai-visibility-metrics": [
    {
      "type": "p",
      "content": "AI visibility metrics measure how often AI assistants such as ChatGPT, Gemini, Perplexity and Google's AI Overviews and AI Mode name your brand, how they describe it, which sources they rely on, and what that produces in traffic and demand. The core set is mention rate, share of voice, accuracy, cited sources, AI referral traffic and branded search lift."
    },
    {
      "type": "p",
      "content": "None of these come from a single dashboard, and some of them are easy to misread. This guide explains what each AI SEO metric tells you, how to measure it with tools you already have, how often to report it, and which numbers to ignore. Two companion guides go deeper: [how to measure AI share of voice](/blog/ai-share-of-voice) and [how to measure the ROI of AI SEO](/blog/ai-seo-roi)."
    },
    {
      "type": "h2",
      "content": "What are AI visibility metrics?"
    },
    {
      "type": "p",
      "content": "AI visibility metrics are measures of how a brand appears in AI-generated answers. They cover presence (whether you are mentioned or cited), position against competitors (share of voice), quality (whether the description is accurate and favorable) and outcomes (AI referral visits, branded searches and leads). Together they show whether AI search optimization is working."
    },
    {
      "type": "p",
      "content": "They sit alongside traditional SEO metrics, not in place of them. Rankings, impressions and organic clicks still matter, and many AI answers draw on the same pages that rank well. If you are new to the terminology, our explainer on [AEO vs SEO vs GEO](/blog/aeo-vs-seo-vs-geo) sets out how the disciplines overlap."
    },
    {
      "type": "h2",
      "content": "Why can't you measure AI search like rankings?"
    },
    {
      "type": "p",
      "content": "A ranking is a fairly stable position on a results page that a tool can check. An AI answer is generated fresh each time. The same question can return a different list of businesses depending on wording, the platform, whether it searched the web, the user's location and what was said earlier in the conversation. There is no position 1 to record."
    },
    {
      "type": "p",
      "content": "That changes the method. Instead of checking one answer, you ask a fixed set of prompts several times and measure how often something happens. It is closer to polling than to rank tracking, and it means every AI visibility metric is an estimate with some noise in it. That is fine, as long as you measure the same way each time and watch the trend."
    },
    {
      "type": "h2",
      "content": "Which AI SEO metrics matter most?"
    },
    {
      "type": "table",
      "content": [
        ["Metric", "What it tells you", "How to measure", "Cadence"],
        ["Mention rate", "How often AI answers name you at all", "Share of prompt runs where your brand appears", "Monthly"],
        ["Citation rate", "How often your own pages are linked as a source", "Share of runs that cite a URL on your domain", "Monthly"],
        ["Share of voice", "Your presence compared with named competitors", "Your mentions divided by all brand mentions in the set", "Monthly or quarterly"],
        ["Accuracy and sentiment", "Whether you are described correctly and favorably", "Review the text of brand prompts against your real facts", "Monthly"],
        ["Cited-source pages", "Which pages AI tools trust for your topic", "List every URL cited across runs and count repeats", "Quarterly"],
        ["AI referral traffic", "Visits and conversions sent by AI tools", "GA4 sessions from AI referrers and utm_source=chatgpt.com", "Monthly"],
        ["Branded search lift", "Whether more people search for you by name", "Branded queries in Google Search Console over time", "Monthly, read quarterly"]
      ]
    },
    {
      "type": "h3",
      "content": "Mention rate and citation rate"
    },
    {
      "type": "p",
      "content": "Mention rate is the share of prompt runs in which your brand is named. It is the most basic measure of AI visibility and the one to start with. Citation rate is narrower: the share of runs in which the answer links to a page on your website as a source. Perplexity, ChatGPT search, AI Overviews and AI Mode all show sources, so citation rate can be recorded for those. An answer can mention you without citing you, which usually means it learned about you from a directory, review site or article rather than your own pages."
    },
    {
      "type": "h3",
      "content": "Share of voice"
    },
    {
      "type": "p",
      "content": "Share of voice compares your mentions with those of a fixed set of competitors across the same prompts. A 40% mention rate means little on its own; it means a lot if your nearest competitor sits at 70%. Scoring can also separate a passing mention from an active recommendation. The full method, with a worked example, is in our guide to [AI share of voice](/blog/ai-share-of-voice)."
    },
    {
      "type": "h3",
      "content": "Accuracy and sentiment"
    },
    {
      "type": "p",
      "content": "Being named is only useful if the description is right. Ask brand prompts such as \"what does [your company] do\" and \"is [your company] any good\", and check the answers against reality: services, locations, prices if you publish them, opening hours, and who you serve. Record errors and the tone of the description. Wrong facts are usually traceable to an outdated listing or page, which makes this the quickest metric to improve."
    },
    {
      "type": "h3",
      "content": "Cited-source pages"
    },
    {
      "type": "p",
      "content": "Keep a running list of every URL that AI answers cite for your prompts, whether it is yours or not. After a few rounds, the same handful of pages tend to recur: a directory, a comparison article, a Reddit thread, a competitor's guide. Those pages are shaping the answers in your market. They tell you where to earn a mention and which of your own pages are doing the work."
    },
    {
      "type": "h3",
      "content": "AI referral traffic in GA4"
    },
    {
      "type": "p",
      "content": "Some AI answers send clicks, and GA4 records them as referral sessions. Filter session source for the main AI referrers:"
    },
    {
      "type": "ul",
      "content": [
        "chatgpt.com, plus any session tagged utm_source=chatgpt.com",
        "perplexity.ai",
        "gemini.google.com",
        "copilot.microsoft.com",
        "claude.ai"
      ]
    },
    {
      "type": "p",
      "content": "OpenAI's Publishers and Developers FAQ states that ChatGPT adds utm_source=chatgpt.com to referral URLs, so those visits are easy to isolate. A custom channel group in GA4 that groups these sources as \"AI assistants\" keeps the numbers in one place, and lets you see conversions as well as sessions. Treat this as a floor, not a total: many AI answers produce no click, and some clicks arrive without a referrer and land in direct traffic."
    },
    {
      "type": "h3",
      "content": "Branded search lift in Search Console"
    },
    {
      "type": "p",
      "content": "People who hear about you in an AI answer often search for your name afterwards. Filter Google Search Console's performance report to queries containing your brand name and watch impressions and clicks over time. Note what Search Console does not do: Google's documentation on AI features says traffic from AI Overviews and AI Mode is included in the overall Web search type data, not reported separately, so you cannot isolate AI Mode clicks there. Branded lift is a signal of growing awareness, not proof of where it came from."
    },
    {
      "type": "h2",
      "content": "How do you build a prompt set?"
    },
    {
      "type": "p",
      "content": "The prompt set is the foundation of every AI visibility metric, so build it once, carefully, and keep it fixed."
    },
    {
      "type": "ul",
      "content": [
        "Start from real questions: sales calls, support emails, the queries in Search Console and the questions customers ask before buying",
        "Group prompts by intent: recommendation (\"best X for Y\"), problem (\"how do I fix Z\"), comparison (\"X vs Y\") and brand (\"is X any good\")",
        "Write them the way people type into a chat, which is usually longer and more specific than a search keyword",
        "Include location or industry where it matters, since AI answers for \"in Maryland\" and \"for law firms\" differ",
        "Aim for 20 to 50 prompts for most businesses; more if you serve several markets or product lines",
        "Version the set: when you add prompts, add them as a new group so older results stay comparable"
      ]
    },
    {
      "type": "p",
      "content": "For the step-by-step routine of running and recording prompts by hand, see our guide to [tracking ChatGPT brand mentions](/blog/chatgpt-brand-mentions)."
    },
    {
      "type": "h2",
      "content": "How many times should you run each prompt?"
    },
    {
      "type": "p",
      "content": "More than once. Because answers vary from run to run, a single result can make you look better or worse than you are. Run each prompt at least three times per platform per reporting period, in a fresh chat each time, and record each run. Your mention rate is then the share of all runs that named you. Prompts that give the same answer every time are stable; prompts that flip between runs show you where the market is still open."
    },
    {
      "type": "p",
      "content": "Keep the conditions consistent. Use the same accounts or logged-out sessions, the same location settings and the same day of the month, and record whether the platform searched the web. Changing the setup between periods changes the results as much as any real shift in visibility."
    },
    {
      "type": "h2",
      "content": "How often should you report AI visibility?"
    },
    {
      "type": "p",
      "content": "Monthly reporting suits most businesses. It gives enough runs to smooth out noise and is frequent enough to catch problems such as a wrong description. Quarterly is the right interval for decisions: whether share of voice moved, which cited sources to pursue, and whether branded search and AI referrals are rising. Weekly checks are only worth it for a few weeks after a big change such as a rebrand, a launch or a press campaign."
    },
    {
      "type": "p",
      "content": "A useful monthly report fits on one page: mention rate and share of voice by platform, accuracy issues found and fixed, the top cited sources, AI referral sessions and conversions, and branded search trend. Any change should be read against the previous three months, not the previous one."
    },
    {
      "type": "h2",
      "content": "What should you not trust?"
    },
    {
      "type": "ul",
      "content": [
        "One-off screenshots. A single answer showing you first, or missing, proves nothing about how often it happens",
        "Single \"AI visibility scores\" with no method behind them. If a tool or agency cannot show the prompts, the platforms, the number of runs and how the score is calculated, the number cannot be checked or compared",
        "Results from changed prompt sets. If the prompts changed, the trend is broken",
        "API results presented as app results. Some tools query platforms through an API, which can answer differently from the apps customers use. Ask which method is used",
        "AI referral traffic as the whole story. It counts clicks, and many AI answers are read without one"
      ]
    },
    {
      "type": "tip",
      "content": "Before you buy an AI visibility report, ask to see the raw prompt list and a sample of the recorded answers. A report you cannot trace back to real answers is a vanity metric."
    },
    {
      "type": "h2",
      "content": "How do you measure GEO success?"
    },
    {
      "type": "p",
      "content": "Generative engine optimization is working when the measures move in a sensible order. First, accuracy improves and your own pages start appearing as cited sources. Then mention rate and share of voice rise across your prompt set. Finally, AI referral sessions, branded searches and leads that mention AI tools increase. If outcomes rise while mention rate is flat, look for another cause. If mention rate rises but nothing else does, check whether you are being recommended or merely listed."
    },
    {
      "type": "p",
      "content": "Set expectations by platform. Answers that search the live web, such as Perplexity, ChatGPT search and AI Overviews, can reflect changes within weeks. What a model knows without searching changes only when it is retrained. Our guide to [what AI visibility is](/blog/what-is-ai-visibility) explains the causes behind low visibility and what changes it."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Measure AI search performance with a fixed prompt set run several times a month across ChatGPT, Gemini, Perplexity and Google's AI features. Track mention rate, citation rate, share of voice, accuracy and cited sources, then connect them to AI referral traffic in GA4 and branded search in Search Console. Report monthly, decide quarterly, and ignore any number you cannot trace back to real answers. If you want the measurement and the improvements handled together, that is what our [AI visibility optimization](/services/ai-visibility-optimization) service does."
    }
  ],
  // Supports /services/ai-visibility-optimization. Target: "ai share of
  // voice", plus "seo share of voice audit" and "ai search share of voice".
  //
  // ai-visibility-metrics defines share of voice in one paragraph and links
  // here. This post owns the method: prompt set by intent, competitor set,
  // runs per prompt, scoring and calculation. It does not cover ROI (that is
  // ai-seo-roi) or the basic monthly mention routine (chatgpt-brand-mentions).
  // The worked example uses clearly labeled hypothetical numbers.
  "ai-share-of-voice": [
    {
      "type": "p",
      "content": "AI share of voice is the share of AI answers in your market that name your brand, compared with your competitors. If you and four competitors are named 50 times in total across a set of prompts, and 10 of those mentions are yours, your AI share of voice is 20%. It is the clearest single measure of where you stand in ChatGPT, Gemini, Perplexity and Google's AI answers."
    },
    {
      "type": "p",
      "content": "This guide sets out a repeatable method: how to choose prompts and competitors, how many times to run each prompt, how to score answers so a recommendation counts for more than a passing mention, and how to turn it into a share of voice audit you can repeat each quarter. For the wider set of measures it sits within, see our guide to [AI visibility metrics](/blog/ai-visibility-metrics)."
    },
    {
      "type": "h2",
      "content": "What is AI share of voice?"
    },
    {
      "type": "p",
      "content": "AI share of voice is the proportion of brand mentions within AI-generated answers that belong to your brand, measured across a fixed set of prompts and a fixed set of competitors. It adapts the traditional SEO share of voice idea, which measures your share of search visibility for a keyword set, to answers that list or recommend businesses."
    },
    {
      "type": "p",
      "content": "The difference from mention rate matters. Mention rate tells you how often you appear. Share of voice tells you how much of the conversation you hold. A mention rate can rise while your share falls, if competitors are rising faster."
    },
    {
      "type": "h2",
      "content": "How do you build the prompt set?"
    },
    {
      "type": "p",
      "content": "Group prompts by the intent behind them, because AI tools answer each kind differently and your share will vary between them."
    },
    {
      "type": "table",
      "content": [
        ["Intent", "Example prompt", "What it reveals"],
        ["Recommendation", "What are the best accounting firms for small businesses in Maryland?", "Who the AI puts on the shortlist"],
        ["Need-based", "I run a restaurant and need help with payroll and taxes, who should I talk to?", "Whether you are matched to specific needs"],
        ["Problem", "How do I fix a payroll tax mistake I made last quarter?", "Whether your content is used as a source"],
        ["Comparison", "Is [Competitor] or [Your Firm] better for a small restaurant?", "How you are positioned head to head"],
        ["Category", "What should I look for when hiring an accountant?", "Whether you are named in general advice"]
      ]
    },
    {
      "type": "p",
      "content": "Twenty to forty prompts is a workable set for most businesses, spread across these intents. Leave pure brand prompts such as \"is [your firm] any good\" out of the share of voice calculation, since they name you by design. Track those separately for accuracy."
    },
    {
      "type": "h2",
      "content": "How do you choose the competitor set?"
    },
    {
      "type": "p",
      "content": "Pick four to eight competitors and keep them fixed for the year. Include the businesses you lose deals to, not just the ones you think of as rivals. Then run your prompts once before fixing the list and note who the AI tools actually name. These are often different: a directory, a national chain or a marketplace may appear more often than any local competitor, and it belongs in the set because buyers see it."
    },
    {
      "type": "p",
      "content": "Record any other brand that appears as \"other\". If \"other\" grows over time, someone new is entering the answers and may belong in the set next year."
    },
    {
      "type": "h2",
      "content": "How many runs per prompt do you need?"
    },
    {
      "type": "p",
      "content": "At least three runs per prompt per platform, each in a fresh chat. AI answers vary between runs, so a single run can swing your share by several points by chance alone. Running each prompt three times across four platforms turns a 30-prompt set into 360 answers per round, which is enough to see a real change from one quarter to the next."
    },
    {
      "type": "p",
      "content": "Keep the setup consistent between rounds: the same platforms, the same logged-in or logged-out state, the same location settings, and roughly the same time of month. Note whether each answer searched the web, since answers with live search behave differently from those drawn only on the model's training."
    },
    {
      "type": "h2",
      "content": "How should you score each answer?"
    },
    {
      "type": "p",
      "content": "Counting mentions alone treats \"also worth considering\" the same as \"the best choice is\". A simple weighted score fixes that. Score every brand in every answer using one of three levels:"
    },
    {
      "type": "table",
      "content": [
        ["Level", "Definition", "Suggested weight"],
        ["Mentioned", "Named anywhere in the answer, including a list", "1"],
        ["Recommended", "Named as a top choice or the answer to the question", "2"],
        ["Cited", "Recommended or mentioned with a link to the brand's own website as a source", "add 1"]
      ]
    },
    {
      "type": "p",
      "content": "The weights are a convention, not a standard. What matters is that you use the same ones every round. Share of voice is then each brand's total score divided by the total score of all brands. Report the plain unweighted share alongside it, so anyone reading the audit can see both."
    },
    {
      "type": "h2",
      "content": "What does a worked example look like?"
    },
    {
      "type": "p",
      "content": "The following numbers are hypothetical, for illustration only. A regional accounting firm runs 30 prompts three times each on ChatGPT, Gemini, Perplexity and Google AI Mode, for 360 answers. Across those answers the scores add up as follows."
    },
    {
      "type": "table",
      "content": [
        ["Brand (example)", "Mentions", "Recommended", "Cited", "Weighted score", "Weighted share"],
        ["Your firm", "90", "30", "20", "140", "20%"],
        ["Competitor A", "160", "70", "40", "270", "39%"],
        ["Competitor B", "100", "40", "10", "150", "22%"],
        ["Directory site", "80", "10", "30", "120", "17%"],
        ["Other", "15", "0", "0", "15", "2%"],
        ["Total", "445", "150", "100", "695", "100%"]
      ]
    },
    {
      "type": "p",
      "content": "In this example, the weighted score for each brand is its mentions plus one extra point per recommendation plus one per citation. The firm holds a 20% weighted share against Competitor A's 39%. Its unweighted share is 90 of 445 mentions, also about 20%. The useful finding is in the detail: if Competitor A wins most of the recommendation prompts while the firm appears mostly in category prompts, the gap is in how clearly the firm is positioned for specific needs, not in whether AI tools know it exists."
    },
    {
      "type": "tip",
      "content": "Break share of voice down by platform and by intent before drawing conclusions. A brand can lead on Perplexity and barely register on Gemini, and the fix for each is different."
    },
    {
      "type": "h2",
      "content": "What goes into an SEO share of voice audit?"
    },
    {
      "type": "p",
      "content": "A full share of voice audit puts AI answers next to traditional search. For the same topics, record your share of organic visibility for a keyword set, using the visibility or share of voice report in your rank tracker, alongside your AI share of voice. Then compare the cited sources AI answers rely on with the pages that rank. Where they differ, the AI answers are drawing on third-party pages you do not yet appear on."
    },
    {
      "type": "ul",
      "content": [
        "AI share of voice, weighted and unweighted, by platform and intent",
        "Organic share of voice for the matching keyword set",
        "The ten most cited source URLs across all answers, and whether you appear on them",
        "Accuracy issues in how AI tools describe you",
        "Three to five actions, ranked by expected effect"
      ]
    },
    {
      "type": "h2",
      "content": "How often should you measure it?"
    },
    {
      "type": "p",
      "content": "Quarterly is right for a full share of voice audit. Mention tracking can run monthly in between, using the routine in our guide to [tracking ChatGPT brand mentions](/blog/chatgpt-brand-mentions). Share of voice moves slowly, and measuring it weekly mostly measures noise."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Measure AI share of voice with a fixed set of prompts grouped by intent, a fixed set of competitors, at least three runs per prompt per platform, and a consistent score for mentioned, recommended and cited. Report it by platform and intent, quarterly. Share of voice shows where you stand; to connect it to revenue, see [how to measure the ROI of AI SEO](/blog/ai-seo-roi). If you want the audit run for you and the gaps closed, that is part of our [AI visibility optimization](/services/ai-visibility-optimization) service."
    }
  ],
  // Supports /services/organic-seo-services (and links to
  // /services/ai-visibility-optimization). Target: "ai seo roi", plus "ai
  // visibility roi" and "measure roi from seo and ai search".
  //
  // ai-visibility-metrics owns the definitions of each metric and how to
  // collect them; this post only refers to them as leading indicators. It owns
  // attribution limits, the ROI formula and timeframes. how-long-does-seo-take
  // owns general SEO timelines; this post links there rather than repeating.
  // The formula example uses clearly labeled hypothetical numbers.
  "ai-seo-roi": [
    {
      "type": "p",
      "content": "The ROI of AI SEO is the revenue it produces, minus what it costs, divided by what it costs. The formula is the easy part. The hard part is the revenue figure, because AI answers often influence a buyer without sending a click, so a last-click report will undercount what AI visibility is worth."
    },
    {
      "type": "p",
      "content": "This guide covers what you can attribute directly, what you have to infer, a simple ROI calculation with a worked example, the leading indicators to watch before revenue shows up, and realistic timeframes. The measures themselves are defined in our guide to [AI visibility metrics](/blog/ai-visibility-metrics)."
    },
    {
      "type": "h2",
      "content": "What is AI SEO ROI?"
    },
    {
      "type": "p",
      "content": "AI SEO ROI is the return on work done to make a brand appear, and be recommended, in AI-generated answers from tools such as ChatGPT, Gemini, Perplexity and Google's AI features. It is calculated like any marketing ROI, but the revenue side combines directly tracked AI referrals with estimated influence on branded, direct and offline enquiries."
    },
    {
      "type": "h2",
      "content": "Why is AI visibility ROI hard to attribute?"
    },
    {
      "type": "p",
      "content": "Because the most valuable outcome often leaves no trace. A buyer asks ChatGPT for the best options, reads three names, and later searches for one of them on Google or types the address directly. Your analytics records a branded search or a direct visit. The AI answer that put you on the shortlist is invisible."
    },
    {
      "type": "ul",
      "content": [
        "Many AI answers are read without a click, so there is no session to attribute",
        "Some clicks from AI apps arrive without referrer data and are counted as direct traffic",
        "Google's documentation says AI Overviews and AI Mode traffic is included in Search Console's overall Web data, so it cannot be separated from ordinary organic clicks there",
        "Buyers often research across several tools and days before they get in touch, which spreads credit thin"
      ]
    },
    {
      "type": "p",
      "content": "None of this means AI SEO cannot be measured. It means you combine what can be tracked directly with what has to be inferred, and you are open about which is which."
    },
    {
      "type": "h2",
      "content": "What can you track directly?"
    },
    {
      "type": "ul",
      "content": [
        "AI referral sessions and conversions in GA4, from sources such as chatgpt.com, perplexity.ai, gemini.google.com and copilot.microsoft.com. OpenAI's Publishers and Developers FAQ states that ChatGPT adds utm_source=chatgpt.com to referral links, which makes ChatGPT visits easy to separate",
        "Form fills and purchases from those sessions, which you can value using average deal size or order value",
        "Calls from AI referral visits, if you use call tracking with a dynamic number shown to website visitors"
      ]
    },
    {
      "type": "p",
      "content": "Set this up before the work starts, not after. Create a custom channel group in GA4 that groups the AI referrers into one channel, mark your form submissions, calls and purchases as key events, and record at least three months of baseline data. Without a baseline, any later increase is a claim rather than a measurement. Without key events, you can count visits but not value them."
    },
    {
      "type": "p",
      "content": "This is your floor: revenue you can tie to AI with confidence. It will understate the true figure."
    },
    {
      "type": "h2",
      "content": "How do you capture the influence you cannot track?"
    },
    {
      "type": "p",
      "content": "Three methods fill most of the gap."
    },
    {
      "type": "ul",
      "content": [
        "Ask. Add a required \"How did you hear about us?\" field to forms and a question to your intake calls, with options that include ChatGPT, Gemini, Perplexity and Google's AI answers. It is self-reported and imperfect, but it is the only method that sees no-click influence",
        "Watch branded and direct lift. Compare branded search clicks in Search Console and direct traffic in GA4 against a baseline from before the work started, and look for lift that follows rising mention rate",
        "Compare against a control. If you optimize for some services or locations and not others, the difference between the two groups is a cleaner estimate than a before-and-after on everything"
      ]
    },
    {
      "type": "p",
      "content": "Count inferred revenue separately from tracked revenue, and only include leads where there is a reason to link them to AI, such as a self-reported answer. That keeps the ROI figure defensible."
    },
    {
      "type": "h2",
      "content": "How do you calculate AI SEO ROI?"
    },
    {
      "type": "p",
      "content": "Use the standard formula: ROI = (attributed revenue x gross margin - cost) / cost. Using gross profit rather than revenue stops a high-revenue, low-margin sale from overstating the return. Calculate it twice, once with tracked revenue only and once with tracked plus reported influence, and show both."
    },
    {
      "type": "p",
      "content": "The following figures are hypothetical, for illustration only. A home services company spends $675 a month on AI SEO, or $8,100 a year. Its average job is worth $4,000 at a 40% gross margin."
    },
    {
      "type": "table",
      "content": [
        ["Example line", "Conservative (tracked only)", "Including reported influence"],
        ["Jobs from AI referral sessions", "2", "2"],
        ["Jobs where the customer said they found the company via an AI tool", "0", "6"],
        ["Total jobs", "2", "8"],
        ["Revenue at $4,000 per job", "$8,000", "$32,000"],
        ["Gross profit at 40%", "$3,200", "$12,800"],
        ["Annual cost", "$8,100", "$8,100"],
        ["ROI", "-60%", "58%"]
      ]
    },
    {
      "type": "p",
      "content": "The gap between the two columns is the point. Judged on tracked clicks alone, the same work looks like a loss; once customers are asked how they found the company, it pays for itself. Neither figure is the whole truth, which is why both belong in the report. Include customer lifetime value if repeat work is common in your business, and say that you have done so."
    },
    {
      "type": "h2",
      "content": "Which leading and lagging indicators should you watch?"
    },
    {
      "type": "table",
      "content": [
        ["Leading indicators (move first)", "Lagging indicators (move later)"],
        ["Accuracy of how AI tools describe you", "AI referral conversions"],
        ["Your pages appearing as cited sources", "Leads reporting an AI tool as the source"],
        ["Mention rate across your prompt set", "Branded search and direct traffic lift"],
        ["AI share of voice against competitors", "Revenue and gross profit from those leads"]
      ]
    },
    {
      "type": "p",
      "content": "Leading indicators tell you whether the work is on track months before revenue can be measured. If they are flat after a full quarter, change the approach. If they are rising and lagging indicators have not caught up yet, give it time. Our guide to [AI share of voice](/blog/ai-share-of-voice) shows how to measure the most useful leading indicator properly."
    },
    {
      "type": "h2",
      "content": "How long does AI SEO take to show a return?"
    },
    {
      "type": "p",
      "content": "Expect leading indicators to move within one to three months, starting with accuracy and cited sources, since AI tools that search the live web can pick up corrected and new pages quickly. Lagging indicators such as leads and revenue usually take longer, and a fair ROI judgment needs six to twelve months of data, particularly for businesses with long sales cycles. Changes to what a model knows without searching depend on retraining and can take longer still. These ranges are similar to traditional SEO, covered in [how long SEO takes](/blog/how-long-does-seo-take)."
    },
    {
      "type": "h2",
      "content": "What should you ask an agency about measuring ROI?"
    },
    {
      "type": "ul",
      "content": [
        "Which prompts, platforms and run counts are behind the visibility numbers, and can you see the raw answers?",
        "How are AI referrals separated in GA4, and are conversions tracked, not just sessions?",
        "How is no-click influence estimated, and is it reported separately from tracked revenue?",
        "What baseline is used, and what leading indicators should move in the first quarter?"
      ]
    },
    {
      "type": "p",
      "content": "An agency that reports a single \"AI score\" and no revenue method is reporting activity, not return. For how pricing relates to that return, see [how much SEO services cost](/blog/how-much-do-seo-services-cost)."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Measure AI SEO ROI in two layers: revenue you can track from AI referrals, and influence you infer from self-reported sources, branded lift and controlled comparisons. Use gross profit, not revenue, show conservative and inclusive figures side by side, watch leading indicators in the first quarter and judge ROI over six to twelve months. Our [organic SEO services](/services/organic-seo-services) and [AI visibility optimization](/services/ai-visibility-optimization) work are reported this way."
    }
  ],
  // Supports /services/answer-engine-optimization. Target: "people also ask
  // optimization".
  //
  // featured-snippet-optimization covers the single answer box: the three
  // formats, eligibility from page one, finding snippet opportunities and the
  // click trade-off. This post covers the related-questions box only: how it
  // differs from a snippet, finding PAA questions, where answers go on the
  // page, the FAQ schema question and tracking. Snippet mechanics are linked,
  // not repeated.
  //
  // Facts checked October 2026: Google's featured snippets documentation
  // (snippets can appear within the related questions group, also known as
  // People Also Ask; markup cannot make a page a featured snippet), the
  // Search Central blog of August 8, 2023 (FAQ rich results limited to
  // well-known, authoritative government and health sites) and the Search
  // Central changelog (FAQ rich results no longer shown from May 7, 2026).
  // The query fan-out description is from Google's AI features documentation.
  "people-also-ask-optimization": [
    {
      "type": "p",
      "content": "People Also Ask is the box of related questions that appears in many Google results. Each question expands to show a short answer taken from a web page, with a link to the source. Getting into it means answering those questions on your page in a form Google can lift out cleanly."
    },
    {
      "type": "p",
      "content": "One box holds several questions, and each is a separate opening. That makes it one of the more accessible places to earn visibility for a topic, provided you answer what people actually ask rather than what you would like them to ask."
    },
    {
      "type": "h2",
      "content": "What is People Also Ask optimization?"
    },
    {
      "type": "p",
      "content": "People Also Ask optimization is the practice of finding the related questions Google shows for a topic and answering each one on your page in a form Google can extract: the question as a heading, followed by a self-contained answer of roughly 40 to 60 words. Each answer competes like a small featured snippet."
    },
    {
      "type": "p",
      "content": "That comparison is literal. Google's own [featured snippets documentation](https://developers.google.com/search/docs/appearance/featured-snippets) says featured snippets can appear within a related questions group, also known as People Also Ask. The answer under each question is chosen the way a snippet is, which is why our guide to [featured snippet optimization](/blog/featured-snippet-optimization) is the foundation for everything below."
    },
    {
      "type": "h2",
      "content": "How does the People Also Ask box work?"
    },
    {
      "type": "p",
      "content": "The box shows a short list of questions, collapsed. A searcher clicks one, it opens to an answer with the source page linked beneath it, and the list often grows with further related questions. A single search can therefore lead a curious reader through a chain of questions without leaving the results page."
    },
    {
      "type": "p",
      "content": "Google does not publish how it chooses which questions appear, and the set changes over time and between similar searches. What can be observed is that the questions are the follow-ups people ask after the main query, worded the way people type them. That is useful research in its own right, even before you try to win any of them."
    },
    {
      "type": "h2",
      "content": "How is PAA different from a featured snippet?"
    },
    {
      "type": "table",
      "content": [
        ["", "Featured snippet", "People Also Ask"],
        ["How many per results page", "One", "Several questions, often more as the box expands"],
        ["What it answers", "The query that was searched", "Related questions around that query"],
        ["Visibility", "Open above the results", "Collapsed until the searcher clicks a question"],
        ["What to target", "The main question your page answers", "The follow-up questions your page should also answer"]
      ]
    },
    {
      "type": "p",
      "content": "In practice, treat each PAA question as its own query. Your page needs to be a strong result for that question, not only for the main keyword, before its answer is likely to be used."
    },
    {
      "type": "h2",
      "content": "How do you find PAA questions for your topic?"
    },
    {
      "type": "ul",
      "content": [
        "Search your main keyword in a private window, record every question in the box, then expand two or three of them and record what appears",
        "Repeat for the obvious variations: the service plus your city, the problem rather than the solution, and the comparison people make",
        "In Search Console, filter queries with a custom regex such as ^(what|how|why|when|can|does|is|should) to see the questions you already appear for",
        "Use an SEO tool that exports PAA questions in bulk when the topic is large",
        "Read your own sales calls and emails. Customers ask the same questions in their own words, and those words usually match the search"
      ]
    },
    {
      "type": "p",
      "content": "Then sort what you collected. Questions that belong on the page you are writing stay. Questions that deserve a full answer of their own become separate posts. Questions your business cannot answer credibly get dropped, however tempting the volume."
    },
    {
      "type": "tip",
      "content": "Keep the exact wording Google shows. A heading that matches the question as people phrase it is easier to match than your own paraphrase of it."
    },
    {
      "type": "h2",
      "content": "How should you structure answers to get into the box?"
    },
    {
      "type": "p",
      "content": "The structure is the same one that wins snippets, applied question by question."
    },
    {
      "type": "ul",
      "content": [
        "Use the question as an H2 or H3, worded as searchers word it",
        "Answer in the first sentence beneath it, with no preamble",
        "Keep the core answer to roughly 40 to 60 words",
        "Make it self-contained. Phrases like “as mentioned above” break when the answer is lifted out alone",
        "Use a real list where the answer is steps, and a real table where it is a comparison",
        "Expand underneath for the reader who wants more"
      ]
    },
    {
      "type": "p",
      "content": "Hypothetical example: a roofing company targets “how long does a roof replacement take?” A weak answer opens with “Every roof is different, and many factors affect timing.” A strong one opens with “Most residential roof replacements take one to three days,” then names what extends it: weather, roof size and damaged decking. The second can be lifted. The first cannot."
    },
    {
      "type": "p",
      "content": "Heading hierarchy matters here too. A question at H3 should sit under an H2 it genuinely belongs to. Our [on-page SEO checklist](/blog/on-page-seo-checklist) covers headings and the rest of the page."
    },
    {
      "type": "h2",
      "content": "Where should PAA answers go on the page?"
    },
    {
      "type": "p",
      "content": "There are two good places, and the choice depends on how central the question is."
    },
    {
      "type": "ul",
      "content": [
        "In the body, as a section heading, when the question is part of the main topic. “How much does it cost?” on a service page belongs here",
        "In an FAQ section near the end, when the question is a genuine follow-up that does not need a full section",
        "Not as a page made entirely of short questions and answers. That serves extraction and nobody else, and rarely ranks for anything"
      ]
    },
    {
      "type": "p",
      "content": "An FAQ section is the natural home for the secondary questions you collected. Write each answer to the same standard as the body: direct, specific and complete on its own."
    },
    {
      "type": "h2",
      "content": "Does FAQ schema help you get into People Also Ask?"
    },
    {
      "type": "p",
      "content": "There is no evidence that it does, and Google says markup cannot make a page a featured snippet, which is what a PAA answer is. FAQ schema powered a different feature: the expandable FAQ rich result attached to your own listing."
    },
    {
      "type": "p",
      "content": "That feature is gone. In its August 8, 2023 [Search Central announcement](https://developers.google.com/search/blog/2023/08/howto-faq-changes), Google limited FAQ rich results to well-known, authoritative government and health websites. Google's [Search Central changelog](https://developers.google.com/search/updates) then recorded that the feature would no longer appear in Google Search from May 7, 2026. Our [FAQ schema guide](/blog/faq-schema) covers what the markup still does and when to keep it."
    },
    {
      "type": "p",
      "content": "What gets extracted is the visible text. A clear answer with no markup can be used. Markup wrapped around a vague answer gives Google nothing worth quoting."
    },
    {
      "type": "h2",
      "content": "How do you track PAA visibility?"
    },
    {
      "type": "p",
      "content": "Search Console has no People Also Ask filter, so tracking takes some deliberate work."
    },
    {
      "type": "ul",
      "content": [
        "Use a rank tracker that records SERP features and which URL holds each one, for your main keywords",
        "Keep a simple monthly log for your most important topics: the questions shown, and whose page answers each",
        "In Search Console, watch impressions on question-form queries for the page. Rising impressions on questions you added answers for is the signal you want",
        "Expect churn. Questions and their sources change often, so judge the trend over months, not a single check"
      ]
    },
    {
      "type": "h2",
      "content": "How does PAA connect to AI answers?"
    },
    {
      "type": "p",
      "content": "Closely. Google's [AI features documentation](https://developers.google.com/search/docs/appearance/ai-features) says AI Overviews and AI Mode may use query fan-out, issuing multiple related searches across subtopics to build a response. Those related searches look a lot like the questions in a PAA box. A page that answers the follow-up questions clearly gives Google more passages it can use."
    },
    {
      "type": "p",
      "content": "We cover how the two answer formats differ in [featured snippets vs AI Overviews](/blog/featured-snippets-vs-ai-overviews). For the wider discipline, see [what answer engine optimization is](/blog/what-is-answer-engine-optimization) and how it relates to [SEO and GEO](/blog/aeo-vs-seo-vs-geo)."
    },
    {
      "type": "h2",
      "content": "What mistakes keep pages out of the box?"
    },
    {
      "type": "ul",
      "content": [
        "Answering questions you invented instead of the ones Google shows",
        "Rewording the question so far that it no longer matches the search",
        "Opening the answer with context instead of the answer",
        "Answers that depend on the paragraph before them",
        "Expecting an answer to be used on a page that does not rank well for that question"
      ]
    },
    {
      "type": "p",
      "content": "The last one matters most. PAA work rewards pages that already rank reasonably for the topic, and the same rules for [winning position zero](/blog/featured-snippet-optimization) apply. If you want the structural work done across a whole site, our [answer engine optimization](/services/answer-engine-optimization) service starts with exactly this question research."
    }
  ],
  // Supports /services/answer-engine-optimization. Target: "featured snippets
  // vs ai overviews".
  //
  // featured-snippet-optimization explains how to win the single answer box.
  // This post compares the two answer formats: single extracted source versus
  // a generated multi-source answer, how each chooses sources, the overlap in
  // formatting, and click impact. Snippet tactics are linked, not repeated.
  //
  // Facts checked October 2026: Google's featured snippets and AI features
  // documentation (eligibility, query fan-out, preview controls, Search
  // Console reporting, the "higher quality" clicks claim, attributed to
  // Google). Pew Research Center, July 22, 2025 (8% vs 15%, 1% in-summary
  // clicks, 900 adults, 68,879 searches, March 2025). Google's response as
  // reported by Search Engine Roundtable. Ahrefs, Ryan Law, February 4, 2026
  // (58% lower position-one CTR, 300,000 keywords, correlation against a
  // forecast). No other numbers are used.
  "featured-snippets-vs-ai-overviews": [
    {
      "type": "p",
      "content": "A featured snippet quotes one page. An AI Overview writes its own answer, drawn from several pages, and links to the sources it used. That one difference changes how sources are picked, what a click is worth, and what you should optimize."
    },
    {
      "type": "p",
      "content": "The good news is that the groundwork overlaps heavily. The bad news is that the click economics of informational searches have changed, and published research shows by how much."
    },
    {
      "type": "h2",
      "content": "What is the difference between featured snippets and AI Overviews?"
    },
    {
      "type": "p",
      "content": "A featured snippet is a passage lifted from one ranking page and shown above the results with a link to it. An AI Overview is a generated summary that Google's model writes for the query, drawing on multiple pages and listing several supporting links. One quotes a source, the other synthesizes many."
    },
    {
      "type": "table",
      "content": [
        ["", "Featured snippet", "AI Overview"],
        ["Sources", "One page", "Several pages"],
        ["Text", "Taken from the page", "Written by Google's model"],
        ["Links", "One, to the quoted page", "Several supporting links"],
        ["How sources are found", "From results for the query", "Google describes related searches across subtopics, called query fan-out"],
        ["Opt-out controls", "nosnippet, data-nosnippet, max-snippet", "The same controls, plus noindex"],
        ["Search Console", "No separate filter", "Included in the Performance report under the Web search type"]
      ]
    },
    {
      "type": "p",
      "content": "The table draws on Google's documentation for [featured snippets](https://developers.google.com/search/docs/appearance/featured-snippets) and for [AI features](https://developers.google.com/search/docs/appearance/ai-features). Google decides per query which of these, if any, to show."
    },
    {
      "type": "h2",
      "content": "How does a featured snippet pick its source?"
    },
    {
      "type": "p",
      "content": "Google's documentation says its systems determine whether a page would make a good featured snippet for a search, and that you cannot mark up a page to become one. In practice the source comes from pages already ranking on the first page, and the one that answers most cleanly often wins over the one ranking highest."
    },
    {
      "type": "p",
      "content": "That makes the work narrow and precise: one question, one well-formed answer, one winner. Our guide to [featured snippet optimization](/blog/featured-snippet-optimization) covers the formats and the page structure in detail."
    },
    {
      "type": "h2",
      "content": "How does an AI Overview pick its sources?"
    },
    {
      "type": "p",
      "content": "Google says there are no additional requirements to appear in AI Overviews or AI Mode, and no special optimizations, AI text files or schema needed. A supporting page must be indexed and eligible to be shown in Google Search with a snippet. Beyond that, ordinary SEO applies."
    },
    {
      "type": "p",
      "content": "The difference is query fan-out. Google describes AI Overviews and AI Mode issuing multiple related searches across subtopics and identifying more supporting pages while the answer is generated. Our reading: a page can be cited for one part of an answer, such as a cost range or a step, without being the best result for the original query. That widens the field compared with a snippet, where one page takes everything."
    },
    {
      "type": "h2",
      "content": "What formatting helps both?"
    },
    {
      "type": "p",
      "content": "Most of it. Both formats need a passage that makes sense on its own and answers something directly."
    },
    {
      "type": "ul",
      "content": [
        "Question-form headings worded the way people search",
        "The answer in the first sentence under each heading, then the detail",
        "Self-contained passages with no reliance on the paragraph above",
        "Real HTML lists and tables rather than images of them",
        "Specific facts: a range, a timeframe, a condition, a name",
        "A clear statement of who you are and where you work, so the source is identifiable"
      ]
    },
    {
      "type": "p",
      "content": "Answering the follow-up questions matters more for AI Overviews, because fan-out searches look for subtopics. Our guide to [People Also Ask optimization](/blog/people-also-ask-optimization) covers how to find those questions. The [on-page SEO checklist](/blog/on-page-seo-checklist) covers the rest of the page."
    },
    {
      "type": "p",
      "content": "Markup is not the lever for either. Google says no special schema is needed for AI features, and FAQ rich results no longer appear at all, as our [FAQ schema guide](/blog/faq-schema) explains."
    },
    {
      "type": "h2",
      "content": "Can one page win both?"
    },
    {
      "type": "p",
      "content": "Yes, and the same page structure is how. A page with a clean answer under each question heading gives Google a passage to quote for a snippet and several passages to draw on for an AI Overview. Nothing about one format works against the other."
    },
    {
      "type": "p",
      "content": "Where the two pull apart is depth. A snippet rewards the single best answer to the main question. An AI Overview is assembled from parts, so a page that covers the main question well but ignores what people ask next leaves the other parts to other sources. Hypothetical example: an HVAC company page answers “how much does a heat pump cost?” cleanly, but says nothing about installation time, rebates or maintenance. It is a strong snippet candidate and a thin source for the overview."
    },
    {
      "type": "p",
      "content": "The fix is not a longer page for its own sake. It is answering the three or four follow-up questions customers actually ask, each in its own short section, so every part of a generated answer has something on your page to cite."
    },
    {
      "type": "h2",
      "content": "What do AI Overviews mean for clicks?"
    },
    {
      "type": "p",
      "content": "Two published studies point the same way."
    },
    {
      "type": "ul",
      "content": [
        "[Pew Research Center](https://www.pewresearch.org/short-reads/2025/07/22/google-users-are-less-likely-to-click-on-links-when-an-ai-summary-appears-in-the-results/) analyzed March 2025 browsing data from 900 US adults covering 68,879 Google searches. Users clicked a traditional result on 8% of visits to results pages with an AI summary, against 15% without one. They clicked a link inside the summary on 1% of visits",
        "[Ahrefs](https://ahrefs.com/blog/ai-overviews-reduce-clicks-update/), in a February 2026 study of 300,000 keywords, found that the presence of an AI Overview correlated with a 58% lower average clickthrough rate for the top-ranking page, compared with a forecast of what it would have been without one"
      ]
    },
    {
      "type": "p",
      "content": "Both carry caveats. Pew's is observational, and Google told [Search Engine Roundtable](https://www.seroundtable.com/pew-google-ai-overviews-39808.html) the study used a flawed methodology and a query set not representative of Search traffic. Ahrefs describes its figure as a correlation measured against a forecast. Google's own position, in its AI features documentation, is that clicks from results pages with AI Overviews are higher quality, with visitors more likely to spend more time on the site."
    },
    {
      "type": "p",
      "content": "The practical reading is the one that applies to snippets too: on informational queries, expect fewer clicks and treat the citation itself as visibility. Featured snippets already showed this trade-off, as our guide on [winning position zero](/blog/featured-snippet-optimization) explains. AI Overviews extend it to more queries."
    },
    {
      "type": "h2",
      "content": "What should you optimize for, then?"
    },
    {
      "type": "p",
      "content": "Both, with one structure. Then decide where to spend extra effort by looking at what actually appears for the queries you care about."
    },
    {
      "type": "table",
      "content": [
        ["What you see for the query", "Where to focus"],
        ["A featured snippet and no AI Overview", "The single cleanest answer on the page, aimed at the snippet"],
        ["An AI Overview", "Coverage of the follow-up questions and specific facts other sources lack"],
        ["Neither", "Ordinary ranking work. The page still needs to earn its position"],
        ["Commercial results such as ads and local listings", "Conversion and local visibility rather than answer formatting"]
      ]
    },
    {
      "type": "p",
      "content": "For a service business, the commercial searches that bring customers are less exposed than broad informational ones. That is where traffic should be measured, and where the content funnel should lead. [AEO vs SEO vs GEO](/blog/aeo-vs-seo-vs-geo) and [what answer engine optimization is](/blog/what-is-answer-engine-optimization) cover how this fits the wider strategy."
    },
    {
      "type": "h2",
      "content": "How do you measure visibility in each?"
    },
    {
      "type": "ul",
      "content": [
        "In Search Console, AI feature traffic is included in the Performance report under the Web search type, so it cannot be separated out there",
        "Use a rank tracker that records which SERP features appear and whether your URL is the snippet source or among the AI Overview links",
        "Check your most important informational queries by hand each month and log what you see",
        "Watch for impressions holding while clicks fall on informational pages. That pattern points to an answer format taking the click, not a ranking loss"
      ]
    },
    {
      "type": "p",
      "content": "If you want this structural work applied across a whole site, our [answer engine optimization](/services/answer-engine-optimization) service covers snippets, People Also Ask and AI Overviews together."
    }
  ],
  // Supports /services/organic-seo-services. Target: "on page seo checklist"
  // (4,400, KD 48).
  //
  // technical-seo-audit-checklist covers crawling, indexing and site health.
  // This checklist covers what is on each page: intent, titles, headings,
  // content, links, images and structured data. faq-schema and
  // site-architecture-seo are linked for depth rather than repeated.
  "on-page-seo-checklist": [
    {
      "type": "p",
      "content": "An on-page SEO checklist covers everything on a single page that affects how it ranks: whether it matches what searchers want, its title and headings, its content, its links, its images and its structured data. Technical SEO makes sure Google can reach the page. On-page SEO decides whether the page deserves to rank once it gets there."
    },
    {
      "type": "p",
      "content": "Use this checklist on any page you want to rank, in this order. The first section matters more than the rest combined."
    },
    {
      "type": "h2",
      "content": "1. Keyword and search intent"
    },
    {
      "type": "ul",
      "content": [
        "The page targets one main keyword, plus close variations",
        "No other page on your site targets the same keyword",
        "The page type matches what Google shows for that keyword: a service page where Google shows service pages, a guide where it shows guides",
        "The page answers the reason behind the search, not just the words in it"
      ]
    },
    {
      "type": "p",
      "content": "Search the keyword and look at the top five results before you write or edit anything. If they are all how-to guides and your page is a sales page, no amount of optimization will close the gap. Change the page type or the keyword. That is why this on-page SEO checklist puts intent first."
    },
    {
      "type": "h2",
      "content": "2. Title tag"
    },
    {
      "type": "ul",
      "content": [
        "Includes the main keyword, ideally near the start",
        "Under about 60 characters, so it is not cut off in results",
        "Unique to this page",
        "Gives a reason to click: a benefit, a number, a year or a location where relevant",
        "Ends with your brand name if there is room"
      ]
    },
    {
      "type": "h2",
      "content": "3. Meta description"
    },
    {
      "type": "ul",
      "content": [
        "Summarizes what the page offers in about 140 to 155 characters",
        "Includes the main keyword naturally, since Google bolds matching words",
        "Is unique to this page"
      ]
    },
    {
      "type": "p",
      "content": "Google often rewrites descriptions, and the description is not a ranking factor. It is still worth writing, because a good one improves the share of searchers who click."
    },
    {
      "type": "h2",
      "content": "4. URL"
    },
    {
      "type": "ul",
      "content": [
        "Short, readable and lowercase, with words separated by hyphens",
        "Includes the main keyword or a short version of it",
        "Does not change after publishing unless there is a strong reason, with a redirect if it does"
      ]
    },
    {
      "type": "h2",
      "content": "5. Headings"
    },
    {
      "type": "ul",
      "content": [
        "One H1 that states what the page is about and includes the main keyword",
        "H2s that break the page into the questions a reader has, in a logical order",
        "Question-style headings where they fit, such as \"How much does it cost?\", which helps featured snippets and AI answers",
        "H3s only under an H2, never used just for styling"
      ]
    },
    {
      "type": "h2",
      "content": "6. Content"
    },
    {
      "type": "ul",
      "content": [
        "The main keyword appears in the first paragraph, naturally",
        "The first paragraph answers the main question directly",
        "Related terms and subtopics appear because the page covers them, not because they were inserted",
        "The page covers what the top-ranking pages cover, plus something they do not, such as your own example, data or process",
        "Facts, prices and dates are current",
        "Paragraphs are short, with lists and tables where they make information easier to scan",
        "The author or business is clear, with credentials where the topic calls for expertise"
      ]
    },
    {
      "type": "tip",
      "content": "There is no ideal word count. Write as much as the topic needs and stop. A 600-word page that fully answers a simple question beats a 3,000-word page padded to look thorough."
    },
    {
      "type": "h2",
      "content": "7. Internal links"
    },
    {
      "type": "ul",
      "content": [
        "Links to the page from at least two or three related pages on your site",
        "Links from the page to related pages where they genuinely help the reader",
        "Descriptive anchor text, such as \"technical SEO services\", rather than \"click here\" or \"learn more\"",
        "Supporting articles link to the main service or product page they relate to"
      ]
    },
    {
      "type": "p",
      "content": "How internal links fit into the structure of the whole site is covered in [site architecture SEO](/blog/site-architecture-seo)."
    },
    {
      "type": "h2",
      "content": "8. Images"
    },
    {
      "type": "ul",
      "content": [
        "Descriptive file names, such as kitchen-remodel-annapolis.jpg rather than IMG_4821.jpg",
        "Alt text that describes the image for someone who cannot see it",
        "Compressed and sized correctly, in a modern format such as WebP or AVIF",
        "Width and height set, so the page does not shift as images load",
        "Real photos of your work, team or product wherever possible"
      ]
    },
    {
      "type": "h2",
      "content": "9. Structured data"
    },
    {
      "type": "ul",
      "content": [
        "Organization or LocalBusiness markup sitewide, with details matching your Google profile",
        "Service, Product or Article markup on the relevant pages",
        "BreadcrumbList markup where you use breadcrumbs",
        "Every marked-up detail is visible on the page",
        "The markup validates without errors"
      ]
    },
    {
      "type": "p",
      "content": "Some markup types no longer produce visible results in Google. FAQ rich results, for example, stopped appearing in May 2026. See [FAQ schema in 2026](/blog/faq-schema) for what that means and what to use instead."
    },
    {
      "type": "h2",
      "content": "10. Page experience"
    },
    {
      "type": "ul",
      "content": [
        "The page loads quickly on a phone and passes Core Web Vitals in field data",
        "Nothing important is hidden behind pop-ups on mobile",
        "The next step is obvious: a phone number, form or button above the fold on service pages"
      ]
    },
    {
      "type": "h2",
      "content": "How do you use this on-page SEO checklist?"
    },
    {
      "type": "p",
      "content": "Start with the pages that matter most, not the whole site. Run each key service or product page through the list, fix what fails, and note the date. Then do the same for blog posts ranking in positions 8 to 20, which are close enough to page one that on-page changes can move them. For new pages, run the list before publishing."
    },
    {
      "type": "p",
      "content": "Recheck a page two to four weeks after changing it, in Search Console, by comparing its clicks, impressions and average position with the weeks before."
    },
    {
      "type": "h2",
      "content": "What does a good fix look like?"
    },
    {
      "type": "p",
      "content": "Here is an illustrative before and after for a plumber's water heater page."
    },
    {
      "type": "table",
      "content": [
        ["Element", "Before", "After"],
        ["Title", "Services | Smith Plumbing", "Water Heater Repair in Annapolis | Smith Plumbing"],
        ["H1", "Welcome to Our Website", "Water Heater Repair and Replacement in Annapolis"],
        ["Opening", "We are a family-owned company with many years of experience...", "We repair and replace gas and electric water heaters across Annapolis, usually the same or next day."],
        ["Internal link", "Click here", "See our water heater replacement costs"]
      ]
    },
    {
      "type": "h2",
      "content": "What are the most common on-page mistakes?"
    },
    {
      "type": "ul",
      "content": [
        "The same title on every page, often the business name alone",
        "A logo or slogan used as the H1",
        "Several pages targeting the same keyword",
        "Service pages with a heading and two sentences",
        "Key information only inside images, where it cannot be read as text",
        "Keywords repeated until the text reads awkwardly"
      ]
    },
    {
      "type": "p",
      "content": "For local businesses, add one more check: the town or area you serve should appear naturally in the title, heading and content of each service page, matching what customers search."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "This on-page SEO checklist comes down to one keyword per page, matched to what searchers want, stated clearly in the title, heading and opening, supported by content better than what already ranks, and connected to the rest of your site with descriptive links. If you would like your key pages reviewed against it, that is part of our [organic SEO services](/services/organic-seo-services)."
    }
  ],
  // Supports /services/ai-visibility-optimization. Target: "chatgpt seo"
  // (1,600, KD 49).
  //
  // Crawler roles and the 24-hour robots.txt delay are quoted from OpenAI's
  // bots documentation, checked October 2026. OpenAI says ChatGPT search uses
  // third-party search providers without naming them in its help page, so
  // Bing is described as reported rather than confirmed. chatgpt-brand-mentions
  // covers tracking; what-is-ai-seo covers the concept. This post covers how
  // ChatGPT finds and chooses sources, and what to change.
  "chatgpt-seo": [
    {
      "type": "p",
      "content": "ChatGPT SEO is the work of making your business findable, understandable and recommendable in ChatGPT's answers. It overlaps heavily with ordinary SEO, but ChatGPT finds information in two different ways, and each one rewards different things."
    },
    {
      "type": "p",
      "content": "This guide explains how ChatGPT decides what to say about a business, the one technical setting that can keep you out of its search answers entirely, and the practical changes that make you more likely to be named."
    },
    {
      "type": "h2",
      "content": "How does ChatGPT find information about businesses?"
    },
    {
      "type": "table",
      "content": [
        ["", "From its training", "From searching the web"],
        ["When it is used", "General questions, when ChatGPT does not search", "Current, local or specific questions, when ChatGPT searches"],
        ["Where the information comes from", "Text the model learned from before its training cutoff", "Live web pages found at the time of the question"],
        ["How fast changes show up", "Slowly, often not until a newer model", "Within days or weeks"],
        ["Shows sources?", "No", "Yes, as links in the answer"]
      ]
    },
    {
      "type": "p",
      "content": "For local and service businesses, the search side matters most. Questions like \"best electrician in Annapolis\" usually trigger a web search, and the answer is built from the pages ChatGPT finds and cites."
    },
    {
      "type": "h2",
      "content": "Which OpenAI crawlers should you allow?"
    },
    {
      "type": "table",
      "content": [
        ["Crawler", "What OpenAI says it does", "If you block it"],
        ["OAI-SearchBot", "Crawls pages to show them in ChatGPT search results", "Your pages will not be shown in ChatGPT search answers"],
        ["GPTBot", "Crawls content that may be used to train OpenAI's models", "Your content is not used for training, with no effect on search answers"],
        ["ChatGPT-User", "Visits a page when a user asks ChatGPT to", "OpenAI notes robots.txt rules may not apply, since a person asked"]
      ]
    },
    {
      "type": "p",
      "content": "Check your robots.txt today. Some security plugins and hosting setups block AI crawlers by default, and a site that blocks OAI-SearchBot is excluded from ChatGPT search answers no matter how good its content is. OpenAI says changes take about 24 hours to take effect. Blocking GPTBot is a separate choice about training, and you can make it without affecting search."
    },
    {
      "type": "h2",
      "content": "Does ChatGPT use Google or Bing?"
    },
    {
      "type": "p",
      "content": "OpenAI says ChatGPT search uses third-party search providers alongside its own technology, without naming them in its help pages. Bing has been widely reported as one of them. In practice, this means being indexed by Bing matters. Verify your site in Bing Webmaster Tools, submit your sitemap there, and check that your key pages are indexed. Many businesses have never looked, because Bing sends little direct traffic."
    },
    {
      "type": "h2",
      "content": "What makes ChatGPT recommend a business?"
    },
    {
      "type": "p",
      "content": "When ChatGPT searches, it reads several sources and combines them. Businesses that are named tend to have three things in common."
    },
    {
      "type": "ul",
      "content": [
        "They are described clearly and consistently across sources: the same name, services, location and details on their website, maps listings and directories",
        "Other sources talk about them: reviews, local news, industry lists, comparison articles and forums",
        "Their own pages answer the question directly, in plain language near the top of the page"
      ]
    },
    {
      "type": "p",
      "content": "The second point is where most ChatGPT SEO effort pays off. If every answer about your industry cites the same few directories and articles, getting listed accurately in those sources often matters more than anything on your own website."
    },
    {
      "type": "h2",
      "content": "How is ChatGPT SEO different from Google SEO?"
    },
    {
      "type": "table",
      "content": [
        ["", "Google SEO", "ChatGPT SEO"],
        ["What you compete for", "A position in a list of results", "A mention in a written answer"],
        ["How many get shown", "Ten organic results plus the map pack", "Often three to five businesses"],
        ["Crawler to allow", "Googlebot", "OAI-SearchBot"],
        ["Index that matters", "Google's", "Third-party providers, reportedly including Bing, plus OpenAI's own"],
        ["Weight of other sites", "Important, mostly through links", "Very important, through mentions, reviews and lists"],
        ["How you measure it", "Search Console", "Prompt tracking and referral traffic"]
      ]
    },
    {
      "type": "p",
      "content": "The overlap is large. A site with clear pages, strong local signals and a good reputation tends to do well in both. The differences are mostly in what you check: Bing indexing, the OpenAI crawler and the third-party sources that ChatGPT cites."
    },
    {
      "type": "h2",
      "content": "Where do you start?"
    },
    {
      "type": "ul",
      "content": [
        "Today: check robots.txt allows OAI-SearchBot, and verify the site in Bing Webmaster Tools",
        "This week: ask ChatGPT what it knows about your business and note anything wrong",
        "This month: correct those details on your site and the listings ChatGPT cites, and rewrite the opening of each service page to state plainly what you do and where",
        "Every month after: track a fixed set of prompts and keep earning mentions on other sites"
      ]
    },
    {
      "type": "h2",
      "content": "How do you optimize your website for ChatGPT?"
    },
    {
      "type": "ul",
      "content": [
        "Allow OAI-SearchBot in robots.txt, and make sure your key pages are indexed in Bing",
        "State plainly what you do, where, and for whom, on the home page and every service page",
        "Put the direct answer to each page's main question in the first paragraph",
        "Keep your main content in the HTML, not only loaded by JavaScript, since many AI crawlers do not run scripts",
        "Give each service its own page, so there is one clear page to cite for each topic",
        "Add Organization or LocalBusiness structured data with your details and links to your official profiles",
        "Publish specifics that other pages do not have: prices, process, timelines and real examples"
      ]
    },
    {
      "type": "h2",
      "content": "How do you get mentioned on other sites?"
    },
    {
      "type": "ul",
      "content": [
        "Get listed accurately on the directories and review sites that appear in ChatGPT's answers for your industry",
        "Build a steady flow of genuine reviews on Google and the platforms your customers use",
        "Earn coverage in local and industry publications, for example through [HARO alternatives](/blog/haro-alternatives)",
        "Turn existing mentions into links and accurate descriptions with [link reclamation](/blog/link-reclamation)",
        "Fix wrong details wherever they appear, starting with [NAP consistency](/blog/nap-consistency)"
      ]
    },
    {
      "type": "h2",
      "content": "What does not work?"
    },
    {
      "type": "ul",
      "content": [
        "Hidden text or instructions aimed at AI tools, which are a manipulation attempt and a risk",
        "Mass-produced pages targeting every possible prompt",
        "Paying for placement in lists that present themselves as independent",
        "Assuming a single test answer proves anything, since answers vary between sessions"
      ]
    },
    {
      "type": "h2",
      "content": "How do you know if it is working?"
    },
    {
      "type": "p",
      "content": "Track a fixed set of customer prompts each month and record whether you are named, as described in our guide to [tracking ChatGPT brand mentions](/blog/chatgpt-brand-mentions). Also watch your analytics for visits from chatgpt.com, which ChatGPT often tags with utm_source=chatgpt.com. Rising mentions and rising referrals together are the clearest signal that ChatGPT SEO work is paying off. The full set of measures is in our guide to [AI visibility metrics](/blog/ai-visibility-metrics)."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "ChatGPT SEO starts with letting OAI-SearchBot in and being indexed in Bing, then making your business described clearly and consistently across your site and the sources ChatGPT reads. It is ordinary good SEO with more weight on third-party mentions. For the full picture, see [what AI visibility is](/blog/what-is-ai-visibility), or have it handled through our [AI visibility optimization](/services/ai-visibility-optimization) service."
    }
  ],
  // Supports /services/answer-engine-optimization. Target: "what is answer
  // engine optimization" (880, KD 42).
  //
  // aeo-vs-seo-vs-geo defines AEO in four paragraphs as part of a three-way
  // comparison and stays the page for "aeo vs seo". This post is AEO alone in
  // depth: where answers appear, how answer engines choose, a before-and-after
  // rewrite, the process and how to measure it. aeo-vs-seo-vs-geo now links
  // here from its "What is AEO?" section.
  "what-is-answer-engine-optimization": [
    {
      "type": "p",
      "content": "What is answer engine optimization? It is the practice of structuring your content so that search engines and AI tools can lift a direct answer from it and show that answer to someone who asked a question. Instead of only competing for a blue link, you compete to be the answer itself: the featured snippet, the AI Overview citation, the voice assistant response or the source ChatGPT quotes."
    },
    {
      "type": "p",
      "content": "This guide explains where answers appear, how answer engines decide which source to use, what AEO looks like on a real page, and how to measure it. For how AEO compares with SEO and GEO, see [AEO vs SEO vs GEO](/blog/aeo-vs-seo-vs-geo)."
    },
    {
      "type": "h2",
      "content": "What is an answer engine?"
    },
    {
      "type": "p",
      "content": "An answer engine is any system that responds to a question with an answer rather than a list of links. Google is partly one now. So are ChatGPT, Perplexity, Gemini, Microsoft Copilot, and voice assistants such as Siri and Alexa."
    },
    {
      "type": "table",
      "content": [
        ["Where answers appear", "What gets shown"],
        ["Featured snippets", "A short passage quoted from one page above the results"],
        ["People Also Ask", "Expandable questions, each answered from a page"],
        ["Google AI Overviews and AI Mode", "A generated summary citing several pages"],
        ["ChatGPT, Perplexity and Copilot", "A generated answer, often with source links"],
        ["Voice assistants", "One spoken answer, usually from one source"]
      ]
    },
    {
      "type": "h2",
      "content": "How do answer engines choose which source to use?"
    },
    {
      "type": "p",
      "content": "No answer engine publishes a formula, but the sources they choose have patterns in common."
    },
    {
      "type": "ul",
      "content": [
        "The page already ranks well, or is at least indexed and trusted, for the question",
        "The answer appears close to a heading that matches the question",
        "The answer is stated directly, in a sentence or two that make sense on their own",
        "The page is specific, with numbers, steps or conditions rather than general statements",
        "The source is consistent with other sources on the same facts"
      ]
    },
    {
      "type": "p",
      "content": "The first point is easy to forget. Answer engine optimization builds on SEO. A page Google does not rank or index is rarely chosen as an answer, however well it is written."
    },
    {
      "type": "h2",
      "content": "What does AEO look like on a real page?"
    },
    {
      "type": "p",
      "content": "Here is an illustrative before and after for a heating company page answering \"how long does a furnace last?\""
    },
    {
      "type": "table",
      "content": [
        ["", "Before", "After"],
        ["Heading", "Our Furnace Services", "How long does a furnace last?"],
        ["Opening", "At our company, we have been proud to serve the community for over 20 years with quality heating solutions...", "Most gas furnaces last 15 to 20 years with yearly maintenance. Electric furnaces often last longer, and furnaces that are never serviced often fail sooner."],
        ["Detail", "A paragraph about the company's values", "A short list of signs a furnace is near the end of its life, and when repair stops being worth it"],
        ["Next step", "Contact us today!", "If yours is over 15 years old and needs a major repair, get a replacement quote alongside the repair quote"]
      ]
    },
    {
      "type": "p",
      "content": "The after version answers in the first sentence, gives a condition, adds specifics and still leads to the service. It works for a reader, a featured snippet and an AI summary at the same time."
    },
    {
      "type": "h2",
      "content": "How do you do answer engine optimization?"
    },
    {
      "type": "ul",
      "content": [
        "Collect the questions customers ask: sales calls, emails, reviews, the People Also Ask box and Search Console queries that start with how, what, why or can",
        "Match each question to the page that should answer it, or create one where nothing does",
        "Use the question, or close to it, as a heading",
        "Answer in the first one or two sentences under that heading, then explain",
        "Use lists for steps, and tables for comparisons and prices",
        "Keep facts consistent across your site, your Google profile and directories",
        "Add structured data that describes your business and pages accurately"
      ]
    },
    {
      "type": "p",
      "content": "Structured data helps machines read a page, but it no longer creates some of the visible results it used to. Our guide to [FAQ schema in 2026](/blog/faq-schema) explains what changed. The writing does most of the work."
    },
    {
      "type": "h2",
      "content": "How is AEO different from writing for featured snippets?"
    },
    {
      "type": "p",
      "content": "Featured snippets are one kind of answer, and the techniques overlap, as our guide to [featured snippet optimization](/blog/featured-snippet-optimization) shows. AEO is broader. It covers AI answers that combine several sources, voice answers that read out one, and conversational tools like ChatGPT, where being mentioned depends on what other sites say about you as much as on your own page. That is why AEO increasingly includes reputation work, not only formatting."
    },
    {
      "type": "h2",
      "content": "How do you measure AEO?"
    },
    {
      "type": "table",
      "content": [
        ["Measure", "How to check it"],
        ["Featured snippets and People Also Ask", "Search your target questions, or use a rank tracker that reports them"],
        ["AI Overview citations", "Search your target questions and check which sources are cited"],
        ["ChatGPT and Perplexity mentions", "A fixed set of customer prompts, checked monthly"],
        ["Impressions for question queries", "Search Console, filtered to queries containing question words"],
        ["Visits from AI tools", "Analytics referrals from chatgpt.com, perplexity.ai and similar"]
      ]
    },
    {
      "type": "p",
      "content": "The prompt method is set out step by step in our guide to [tracking ChatGPT brand mentions](/blog/chatgpt-brand-mentions)."
    },
    {
      "type": "h2",
      "content": "Is AEO worth it for a small business?"
    },
    {
      "type": "p",
      "content": "Yes, because it costs little beyond better writing. Rewriting your key pages to answer customer questions directly helps your ordinary rankings, your conversion rate and your chances of being quoted, all at once. The risk is treating it as a separate project with its own tricks. It works best as the way you write everything."
    },
    {
      "type": "h2",
      "content": "Which pages should you optimize first?"
    },
    {
      "type": "ul",
      "content": [
        "Service pages, where a direct answer to \"what does it cost\" or \"how long does it take\" also wins leads",
        "Pages already ranking on page one or two for question searches, which are closest to being chosen",
        "Pages that answer the questions your sales team hears most",
        "Your pricing and FAQ pages, which answer engines often draw on for factual questions"
      ]
    },
    {
      "type": "h2",
      "content": "What are common AEO mistakes?"
    },
    {
      "type": "ul",
      "content": [
        "Burying the answer under several paragraphs of introduction",
        "Answers so hedged that they never actually say anything",
        "Writing a separate thin page for every small variation of a question",
        "Adding FAQ blocks to every page with the same generic questions",
        "Facts on your site that contradict your Google profile or directory listings"
      ]
    },
    {
      "type": "p",
      "content": "The last one matters more than it looks. When sources disagree, answer engines tend to use the source they trust more, or skip the fact altogether."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "What is answer engine optimization in practice? Finding the questions your customers ask, answering each one directly on the right page, keeping your facts consistent everywhere, and measuring where you are quoted. It sits on top of good SEO rather than replacing it. If you would like it applied across your site, see our [answer engine optimization services](/services/answer-engine-optimization)."
    }
  ],
  // Supports /services/ai-visibility-optimization. Target: "how to get a
  // google knowledge panel" (390, KD 32), plus "google knowledge panel"
  // (1,600, KD 45).
  //
  // Claim steps and verification profiles are from Google's knowledge panel
  // help (answer 7534902), checked October 2026. Google does not document how
  // panels are created, so that section is framed as what is known to help,
  // not as a method that guarantees one. Wikipedia and Wikidata notability is
  // stated as their own policy, without promising acceptance.
  "how-to-get-a-google-knowledge-panel": [
    {
      "type": "p",
      "content": "If you are wondering how to get a Google knowledge panel, the first thing to know is that you cannot create one directly. Google generates knowledge panels automatically when it is confident it understands an entity, such as a person, company, brand or organization. What you can do is make that understanding easy, and then claim the panel once it appears."
    },
    {
      "type": "p",
      "content": "This guide explains what a knowledge panel is, how it differs from a Google Business Profile, what helps one appear, and how to claim and correct it."
    },
    {
      "type": "h2",
      "content": "What is a Google knowledge panel?"
    },
    {
      "type": "p",
      "content": "A Google knowledge panel is the information box that appears on the right of desktop search results, or near the top on mobile, when you search for a well-known entity. It can show a description, logo or photo, founding details, key people, social profiles and related searches. It comes from Google's Knowledge Graph, its database of entities and the facts it holds about them."
    },
    {
      "type": "h2",
      "content": "Is a knowledge panel the same as a Business Profile?"
    },
    {
      "type": "table",
      "content": [
        ["", "Google Business Profile", "Knowledge panel"],
        ["Who it is for", "Businesses with a location or service area customers can use", "People, brands, companies and organizations Google recognizes as entities"],
        ["How you get it", "Create and verify it yourself", "Google generates it; you can only claim it"],
        ["Shows", "Address, hours, reviews, map, photos", "Description, logo, key facts, profiles"],
        ["Where to manage it", "Business Profile manager", "Claimed through Google Search, then feedback on each fact"]
      ]
    },
    {
      "type": "p",
      "content": "Google's own help says businesses serving customers at a location or in a service area should use a Business Profile. For most local businesses, that is the panel that matters, and a separate knowledge panel is unnecessary. Knowledge panels matter more for brands, companies operating nationally, founders and public figures."
    },
    {
      "type": "h2",
      "content": "Why do knowledge panels matter for AI search?"
    },
    {
      "type": "p",
      "content": "A knowledge panel is a visible sign that Google treats you as a distinct entity with known facts. That same clarity helps AI tools. When ChatGPT, Gemini or Perplexity describe a company, they rely on consistent facts from trusted sources, and the sources that feed knowledge panels, such as your official website, Wikipedia, Wikidata and reputable coverage, are often the same ones AI tools read."
    },
    {
      "type": "h2",
      "content": "What helps a knowledge panel appear?"
    },
    {
      "type": "p",
      "content": "Google does not publish a method, and there is no guaranteed route. These are the steps that consistently make an entity easier for Google to recognize."
    },
    {
      "type": "ul",
      "content": [
        "A clear official website, with an About page stating who you are, what you do, when you started and who runs the company",
        "Organization structured data on the home page, with your name, logo, URL and sameAs links to your official profiles",
        "Consistent official profiles on platforms such as LinkedIn, YouTube, Facebook, X and Crunchbase, all using the same name and description and linking back to your site",
        "Coverage in independent, reputable publications that describe you by name",
        "A Wikidata entry, where you meet its notability policy, with facts backed by independent sources",
        "A Wikipedia article, only where you genuinely meet Wikipedia's notability guidelines through independent coverage"
      ]
    },
    {
      "type": "tip",
      "content": "Do not write your own Wikipedia article. Wikipedia discourages editing with a conflict of interest, and articles that read as promotional or lack independent sources are often deleted. Earn the coverage that would justify one instead."
    },
    {
      "type": "h2",
      "content": "How do you claim a knowledge panel?"
    },
    {
      "type": "p",
      "content": "Once a panel appears, Google lets the person or organization it describes claim it, if a claim option is shown. Not every panel is claimable."
    },
    {
      "type": "ul",
      "content": [
        "Sign in to a Google account",
        "Search for yourself or your organization and find the panel",
        "Click Claim this knowledge panel at the bottom, or in the About section",
        "Review the details, then sign in to one of the official sites or profiles Google lists, such as YouTube, Search Console, Twitter or Facebook",
        "If Google cannot match you to an official profile, it asks for more information to verify you"
      ]
    },
    {
      "type": "p",
      "content": "Verifying through Search Console works well for businesses, since it proves you control the official website."
    },
    {
      "type": "h2",
      "content": "How do you change information in a knowledge panel?"
    },
    {
      "type": "p",
      "content": "Once verified, sign in with the same account, click Feedback below the panel, flag the fact you want changed, describe the correction and include links to sources that confirm it. Google emails a confirmation, and changes are reviewed rather than applied instantly. Corrections backed by your official site and independent sources are the most likely to be accepted."
    },
    {
      "type": "p",
      "content": "If the panel keeps showing an old fact, find where it comes from. It is usually an old version of your website, an outdated profile or a directory, and fixing the source often fixes the panel. The same logic applies to [NAP consistency](/blog/nap-consistency) for local listings."
    },
    {
      "type": "h2",
      "content": "What if the knowledge panel shows the wrong company?"
    },
    {
      "type": "p",
      "content": "This happens when another company or person shares your name, and Google mixes up the two. It is common for generic names and for businesses named after a place or a founder. The fix is the same groundwork that creates a panel, done with extra care: use your exact name the same way everywhere, describe what you do and where in the same words across your site and profiles, link your profiles to each other and to your site with sameAs markup, and use the panel's feedback option to report the mix-up with links to your official sources."
    },
    {
      "type": "h2",
      "content": "Can a founder or business owner get a personal knowledge panel?"
    },
    {
      "type": "p",
      "content": "Yes, on the same principles. A person becomes recognizable to Google through a consistent name and description across an author or team page on the company site, a complete LinkedIn profile, conference talks, interviews, bylined articles and independent coverage. For a founder, a personal panel linked to the company's panel strengthens both, and helps AI tools describe the people behind the business accurately."
    },
    {
      "type": "h2",
      "content": "What does a company knowledge panel usually include?"
    },
    {
      "type": "ul",
      "content": [
        "The company name and logo",
        "A short description, often drawn from Wikipedia or the official site",
        "Founding date, headquarters and founders, where Google knows them",
        "Links to official social profiles",
        "Related searches, such as competitors or parent companies"
      ]
    },
    {
      "type": "h2",
      "content": "How long does it take to get a knowledge panel?"
    },
    {
      "type": "p",
      "content": "There is no set timeline. Established brands with independent coverage often already have one. A newer company may need months or years of consistent profiles and genuine coverage before Google is confident enough to show one. Treat it as a result of building a recognizable brand, not a task to tick off."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "How to get a Google knowledge panel: make your identity clear and consistent on your own site and official profiles, earn independent coverage, use structured data, and claim the panel when it appears. For local businesses, the Business Profile usually matters more. Entity clarity is a core part of [AI visibility](/blog/what-is-ai-visibility) and of our [AI visibility optimization](/services/ai-visibility-optimization) service."
    }
  ],
  // Supports /services/local-seo. Target: "local citations" (5,400, KD 41).
  //
  // nap-consistency covers keeping existing listings identical and fixing
  // them; this post covers which citations to build, in what order, and how.
  // local-business-ai-seo-guide has a two-paragraph section on citations and
  // now links here.
  "local-citations": [
    {
      "type": "p",
      "content": "Local citations are listings of your business name, address and phone number on other websites: directories, maps platforms, review sites, industry associations and local organizations. They help Google, Apple, Bing and AI assistants confirm that your business is real, where it is, and what it does."
    },
    {
      "type": "p",
      "content": "Most businesses either ignore citations or pay for hundreds of listings on sites nobody visits. Neither works well. This guide covers which local citations matter, the order to build them in, how to build them, and how many you actually need."
    },
    {
      "type": "h2",
      "content": "What are local citations?"
    },
    {
      "type": "p",
      "content": "A local citation is any online mention of your business's name, address and phone number, often with your website, hours and categories. Some are structured, such as a directory listing with fields for each detail. Others are unstructured, such as a local news article or blog post that mentions your business and where it is."
    },
    {
      "type": "p",
      "content": "Citations work by agreement. When many trusted sources list the same details, search engines and AI tools can be confident in them. That is why consistency matters as much as quantity, a topic our guide to [NAP consistency](/blog/nap-consistency) covers in detail. This guide is about which citations to have in the first place."
    },
    {
      "type": "h2",
      "content": "Do local citations still matter?"
    },
    {
      "type": "p",
      "content": "Yes, but differently than they used to. Ten years ago, building more citations than competitors could move rankings on its own. Today the core citations are a baseline. Missing them, or having them wrong, holds you back, but adding a hundred more low-quality listings rarely helps."
    },
    {
      "type": "p",
      "content": "They have gained a second job, too. AI assistants answer questions about local businesses by drawing on maps platforms, directories and review sites. A business that is listed accurately on the platforms those tools read is easier for them to describe and recommend."
    },
    {
      "type": "h2",
      "content": "Which local citations matter most?"
    },
    {
      "type": "p",
      "content": "Build them in tiers, starting with the platforms that feed everything else."
    },
    {
      "type": "table",
      "content": [
        ["Tier", "Platforms", "Why"],
        ["1. Core platforms", "Google Business Profile, Apple Business Connect, Bing Places", "They power Google Maps, Apple Maps and Siri, Bing and Microsoft Copilot"],
        ["2. Data aggregators", "Data Axle, TransUnion Digital Business Profile (formerly Neustar Localeze), Foursquare", "They pass your details to many smaller directories, apps and navigation systems"],
        ["3. Major directories", "Yelp, Facebook, Better Business Bureau, Nextdoor", "Customers use them directly, and they rank for business name searches"],
        ["4. Industry directories", "Sites specific to your trade or profession", "Strong relevance signals, and often where customers compare providers"],
        ["5. Local sources", "Chamber of commerce, local business associations, community and news sites", "Local relevance, and often a valuable link as well"]
      ]
    },
    {
      "type": "p",
      "content": "Tiers one and two cover most of the value. Tiers three to five are where you pull ahead of competitors, because they are more effort and fewer businesses bother."
    },
    {
      "type": "h2",
      "content": "Which industry citations should you build?"
    },
    {
      "type": "p",
      "content": "Search Google for your main service and town, such as \"roofer Lexington Park\", and note which directories appear on the first two pages. Those are the sites Google already trusts for your industry, and customers already use them. Then check where your top three map pack competitors are listed, which a citation tool or a few manual searches will show."
    },
    {
      "type": "table",
      "content": [
        ["Industry", "Examples of citation sources"],
        ["Home services", "Angi, Houzz, Thumbtack"],
        ["Legal", "Avvo, Justia, FindLaw, your state bar directory"],
        ["Healthcare and dental", "Healthgrades, Zocdoc, WebMD, your professional association"],
        ["Restaurants", "TripAdvisor, OpenTable, local food guides"],
        ["Professional services", "Clutch, trade associations, licensing body directories"]
      ]
    },
    {
      "type": "h2",
      "content": "How do you build local citations?"
    },
    {
      "type": "ul",
      "content": [
        "Write a master record first: exact business name, address, phone, website, hours, categories, a short and a long description, logo and photos",
        "Search each platform for an existing listing before creating one, so you claim it rather than create a duplicate",
        "Claim or create the listing and verify it, usually by phone, postcard or email",
        "Fill in every field, not just the basics. Categories, services, hours and photos all help",
        "Copy details from your master record every time, never from memory",
        "Record each listing in a sheet with the URL, login, and date created"
      ]
    },
    {
      "type": "tip",
      "content": "Keep the logins. Most citation problems years later come from listings nobody can access anymore because the person who made them left."
    },
    {
      "type": "h2",
      "content": "Should you build citations yourself or use a service?"
    },
    {
      "type": "table",
      "content": [
        ["Approach", "Good for", "Watch out for"],
        ["By hand", "Single-location businesses with time to spare", "Slow, and easy to make small inconsistencies"],
        ["Aggregator submission", "Spreading correct data widely", "Changes take weeks to filter through"],
        ["Citation building service", "Saving time, especially for several locations", "Packages of hundreds of low-quality sites"],
        ["Subscription listing tools", "Businesses that change details often", "Some listings can revert if you cancel"]
      ]
    },
    {
      "type": "p",
      "content": "Whatever route you take, own the core listings yourself. Google, Apple and Bing should be claimed under your own business accounts, not an agency's."
    },
    {
      "type": "h2",
      "content": "What do local citations cost?"
    },
    {
      "type": "p",
      "content": "The core platforms, Google, Apple and Bing, are free, and so are most major directories. Some industry directories and data aggregator submissions charge a fee, and subscription listing tools charge monthly. A business can build all of its essential local citations for little or nothing by hand. What you pay a service for is time and accuracy, not access."
    },
    {
      "type": "h2",
      "content": "What are the most common citation mistakes?"
    },
    {
      "type": "ul",
      "content": [
        "Creating a new listing instead of claiming the one that already exists, which leaves a duplicate",
        "Adding keywords or a town to the business name on some listings",
        "Using a call tracking number as the main phone on directories",
        "Buying a large package of listings on sites nobody visits",
        "Letting a subscription lapse without checking which listings it controlled",
        "Never revisiting listings after a move or a phone number change"
      ]
    },
    {
      "type": "p",
      "content": "Almost every one of these comes from treating local citations as a one-time job. They are closer to records you keep, and the businesses with the cleanest citations are usually the ones that check them once a year."
    },
    {
      "type": "h2",
      "content": "How many local citations do you need?"
    },
    {
      "type": "p",
      "content": "Fewer than citation packages suggest. For most small businesses, the core platforms, the main aggregators, the major directories, five to fifteen industry and local sources, and the ones your competitors have are enough. A better benchmark than any number is the top three businesses in your map pack. Match the useful citations they have, then add the local ones they do not."
    },
    {
      "type": "h2",
      "content": "What about service-area businesses?"
    },
    {
      "type": "p",
      "content": "Many directories require a street address, which is awkward if your address is hidden on Google. Where a platform lets you hide it, do. Where it does not, use your real business address consistently and never a virtual office. Our [service area business SEO guide](/blog/service-area-business-seo) covers the rules in detail."
    },
    {
      "type": "h2",
      "content": "How do you check your citations are working?"
    },
    {
      "type": "ul",
      "content": [
        "Search your business name and check the listings that appear are correct",
        "Ask ChatGPT, Gemini and Perplexity for your address, phone and hours, and check what they say",
        "Compare your citation list with your top competitors once a year",
        "Run a [local SEO audit](/blog/local-seo-audit), which checks citations alongside your profile, reviews and website"
      ]
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Local citations confirm who and where you are. Get the core platforms and aggregators right first, then add the directories your industry and town actually use, and stop well before hundreds of low-value listings. If you would rather have it built and maintained for you, citation building is part of our [local SEO services](/services/local-seo)."
    }
  ],
  // Supports /services/website-seo-audit. Target: "content audit" (3,600,
  // KD 41).
  //
  // keyword-clustering-topical-authority has short sections on updating
  // versus writing new pages and on deleting old content. This post is the
  // full audit process: inventory, metrics, the five decisions and the
  // follow-through. It links to that post for planning new content.
  "content-audit": [
    {
      "type": "p",
      "content": "A content audit is a page-by-page review of everything on your website, ending in one decision for each page: keep it, update it, merge it, redirect it or remove it. It is the fastest way to find out which content is earning traffic and leads, which is quietly competing with your best pages, and which is just taking up space."
    },
    {
      "type": "p",
      "content": "Most sites that have been publishing for a few years have more of the last two than they expect. This guide covers how to run a content audit step by step, what data to collect, how to make each decision, and what to do afterward."
    },
    {
      "type": "h2",
      "content": "What is a content audit?"
    },
    {
      "type": "p",
      "content": "A content audit is a structured review of a website's pages that measures how each one performs and whether it still serves a purpose. Unlike a technical audit, which looks at how the site works, a content audit looks at what the site says: whether each page is accurate, useful, unique and attracting the right visitors."
    },
    {
      "type": "h2",
      "content": "When should you do a content audit?"
    },
    {
      "type": "ul",
      "content": [
        "Traffic has flattened or fallen even though you keep publishing",
        "You have more than a few dozen blog posts and no clear idea which ones matter",
        "Several pages seem to target the same topic",
        "You are planning a redesign or migration and need to know what to keep",
        "A Google core update hit the site and you need to judge quality honestly",
        "Many pages show as crawled or discovered but not indexed in Search Console"
      ]
    },
    {
      "type": "p",
      "content": "That last one is a strong signal. When Google declines to index a lot of your pages, it is often telling you the same thing a content audit will. Our guide to [crawled currently not indexed](/blog/crawled-currently-not-indexed) explains why."
    },
    {
      "type": "h2",
      "content": "Step 1: Build the inventory"
    },
    {
      "type": "p",
      "content": "List every indexable page in a spreadsheet. Crawl the site with a tool such as Screaming Frog, and add any URLs from your sitemap and from Search Console that the crawl missed. Leave out pages that are not meant to rank, such as login, cart and thank-you pages."
    },
    {
      "type": "h2",
      "content": "Step 2: Add the data"
    },
    {
      "type": "table",
      "content": [
        ["Column", "Source", "Why"],
        ["Clicks and impressions, last 12 months", "Search Console", "Shows search performance"],
        ["Main query and position", "Search Console", "Shows what Google thinks the page is about"],
        ["Sessions and conversions", "Analytics", "Shows business value"],
        ["Referring domains", "A backlink tool", "Pages with links need redirects if removed"],
        ["Word count and last updated date", "The crawl", "Flags thin and stale pages"],
        ["Topic or target keyword", "Your own notes", "Reveals overlap between pages"]
      ]
    },
    {
      "type": "p",
      "content": "Use twelve months of data, so seasonal pages are not judged on their quiet months."
    },
    {
      "type": "h2",
      "content": "Step 3: Find the overlaps"
    },
    {
      "type": "p",
      "content": "Sort the sheet by topic. Wherever two or more pages cover the same subject, or rank for the same main query, mark them. Overlapping pages split clicks, links and Google's attention between them, so neither ranks as well as one combined page would. This is usually the most valuable finding in the whole content audit."
    },
    {
      "type": "h2",
      "content": "Step 4: Decide what to do with each page"
    },
    {
      "type": "table",
      "content": [
        ["Decision", "When", "What it involves"],
        ["Keep", "Performing well, accurate and unique", "Nothing now, review next year"],
        ["Update", "Useful topic but outdated, thin or underperforming", "Rewrite, add detail, fix facts, improve the title"],
        ["Merge", "Two or more pages on the same topic", "Combine the best of each into one page and redirect the rest"],
        ["Redirect", "No longer needed but has links or traffic", "301 redirect to the most relevant current page"],
        ["Remove", "No traffic, no links, no purpose", "Delete it, and let it return a 404 or 410"]
      ]
    },
    {
      "type": "p",
      "content": "Be careful with removal. A page with zero search traffic may still be visited from emails, ads or links from your own site, and some pages, such as policies, exist for customers rather than search. Check analytics for all traffic, not just organic, before deleting anything."
    },
    {
      "type": "h2",
      "content": "Step 5: Prioritize the work"
    },
    {
      "type": "p",
      "content": "You cannot update everything at once. Start with the changes most likely to pay off quickly."
    },
    {
      "type": "ul",
      "content": [
        "Merges that combine two pages competing for a valuable keyword",
        "Updates to pages ranking in positions 8 to 20, which are close to page one",
        "Updates to pages with high impressions but few clicks, often fixed by a better title and description",
        "Updates to service and product pages, which bring in leads",
        "Redirects and removals, done in one batch"
      ]
    },
    {
      "type": "h2",
      "content": "What does a good update look like?"
    },
    {
      "type": "p",
      "content": "More than changing the date. Read the pages that currently rank above yours for the main query, and add what they cover that you do not, plus something they lack, such as your own example, data or process. Answer the main question in the first paragraph. Fix anything that is no longer true. Then update the date, because now it is honest."
    },
    {
      "type": "h2",
      "content": "What does a content audit sheet look like?"
    },
    {
      "type": "p",
      "content": "Here is an illustrative extract for a home services company. The pages and numbers are examples to show the decisions, not real data."
    },
    {
      "type": "table",
      "content": [
        ["Page", "Clicks, 12 months", "Links", "Finding", "Decision"],
        ["/water-heater-repair", "1,850", "6", "Strong, but prices are two years old", "Update"],
        ["/blog/water-heater-tips", "140", "0", "Covers the same topic as the next page", "Merge"],
        ["/blog/signs-water-heater-failing", "620", "3", "Stronger of the two", "Keep, absorb the tips post"],
        ["/blog/2019-holiday-hours", "0", "0", "No purpose", "Remove"],
        ["/old-service-area-map", "15", "4", "Replaced by the service area page", "Redirect"]
      ]
    },
    {
      "type": "h2",
      "content": "How do you measure whether the content audit worked?"
    },
    {
      "type": "p",
      "content": "Note the date you finish each batch of changes. Eight to twelve weeks later, compare clicks, impressions and positions for the updated and merged pages with the same period before, in Search Console. Merged pages should gain most of the traffic the old pages had between them, and often more. Also check the Page indexing report, where pages crawled but not indexed often fall as weak content is removed."
    },
    {
      "type": "h2",
      "content": "How often should you audit content?"
    },
    {
      "type": "p",
      "content": "A full content audit once a year suits most business sites. In between, keep a short list of your top 20 pages and check them every quarter for falling clicks or positions. Larger publishers often audit one section at a time on a rolling basis."
    },
    {
      "type": "h2",
      "content": "What comes after the audit?"
    },
    {
      "type": "p",
      "content": "Gaps. Once you know what you have, you can see what is missing, which is where new content should go. Our guide to [keyword clustering and topical authority](/blog/keyword-clustering-topical-authority) covers how to plan those pages, and [how to increase organic traffic](/blog/how-to-increase-organic-traffic) covers what to do with pages close to page one."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "A content audit lists every page, adds performance data, finds overlaps, and makes one decision per page. The merges and near-page-one updates usually pay off first. If you want it done as part of a full review of your site, our [SEO audit services](/services/website-seo-audit) include a content audit, written up in the format described in [what a good SEO audit report looks like](/blog/seo-audit-report)."
    }
  ],
  // Supports /services/website-seo-audit. Target: "how to do an seo audit"
  // (2,900, KD 38).
  //
  // Positioned as the overview that sequences a full audit and hands off to
  // the deeper posts: technical-seo-audit-checklist for the technical points,
  // content-audit, local-seo-audit, seo-audit-report for writing it up and
  // how-much-does-an-seo-audit-cost for buying one. Each area gets the checks
  // that decide the outcome rather than repeating those posts.
  "how-to-do-an-seo-audit": [
    {
      "type": "p",
      "content": "Knowing how to do an SEO audit is less about tools than about order. Most DIY audits start with a crawler, produce hundreds of warnings, and stall. A useful audit starts with what is actually happening in Google, works through six areas in a set sequence, and ends with a short list of fixes ranked by impact."
    },
    {
      "type": "p",
      "content": "This guide walks through that sequence for a small or medium business site, using mostly free tools. Each step links to a deeper guide if you need more detail."
    },
    {
      "type": "h2",
      "content": "What do you need before you start?"
    },
    {
      "type": "ul",
      "content": [
        "Google Search Console access, which is the most important tool in the whole audit",
        "Google Analytics or your analytics tool, to see which pages bring leads",
        "A crawler such as Screaming Frog, which is free for up to 500 URLs",
        "PageSpeed Insights, which is free",
        "Optionally, a backlink tool such as Ahrefs, Semrush or Moz",
        "A spreadsheet for findings"
      ]
    },
    {
      "type": "p",
      "content": "Also write down the five to ten pages that matter most to the business, usually the home page, main service or product pages and contact page. Every finding will be judged against these."
    },
    {
      "type": "h2",
      "content": "Step 1: Start with Search Console"
    },
    {
      "type": "p",
      "content": "Before crawling anything, look at what Google is already doing with the site. This tells you where to focus, and it is the step most guides on how to do an SEO audit skip."
    },
    {
      "type": "ul",
      "content": [
        "Performance: compare the last three months with the same period last year. Note pages and queries that grew or fell",
        "Pages: check how many pages are indexed, and whether any of your key pages are excluded",
        "Manual actions and security issues: confirm both are empty",
        "Core Web Vitals: note whether mobile pages are rated poor or need improvement"
      ]
    },
    {
      "type": "h2",
      "content": "Step 2: Check crawling and indexing"
    },
    {
      "type": "p",
      "content": "Crawl the site and look for anything stopping Google from reaching or indexing the key pages."
    },
    {
      "type": "ul",
      "content": [
        "Key pages returning anything other than a 200 status",
        "Noindex tags or robots.txt rules blocking pages that should rank",
        "Canonical tags pointing to the wrong URL",
        "Redirect chains and broken internal links",
        "Duplicate versions of the site, such as http and https or www and non-www, both loading"
      ]
    },
    {
      "type": "p",
      "content": "These are the blockers. Anything found here goes to the top of the list. The [technical SEO audit checklist](/blog/technical-seo-audit-checklist) covers the full set of technical points, and [crawled currently not indexed](/blog/crawled-currently-not-indexed) covers the most common indexing problem."
    },
    {
      "type": "h2",
      "content": "Step 3: Review on-page basics on key pages"
    },
    {
      "type": "p",
      "content": "For each key page, check that it targets one clear keyword and says so in the places that matter: the title tag, the main heading, the opening paragraph and the meta description. Check that no two key pages target the same keyword. Our [on-page SEO checklist](/blog/on-page-seo-checklist) has the full list."
    },
    {
      "type": "h2",
      "content": "Step 4: Assess content"
    },
    {
      "type": "ul",
      "content": [
        "Pages with almost no search traffic over the past year",
        "Several pages covering the same topic",
        "Thin pages with little content beyond a heading and a paragraph",
        "Outdated information, prices or dates",
        "Missing pages for services or questions customers search for"
      ]
    },
    {
      "type": "p",
      "content": "On a site with many pages, this step becomes a [content audit](/blog/content-audit) of its own."
    },
    {
      "type": "h2",
      "content": "Step 5: Check speed and mobile"
    },
    {
      "type": "p",
      "content": "Run your key pages through PageSpeed Insights and focus on the field data, which shows real users, rather than the lab score. Open each key page on a phone and try to do what a customer would: read the service, find the phone number, submit the form."
    },
    {
      "type": "h2",
      "content": "Step 6: Look at links and local signals"
    },
    {
      "type": "ul",
      "content": [
        "In Search Console's Links report, check which sites link to you and which pages receive links",
        "Compare your referring domains with two or three competitors in a backlink tool, if you have one",
        "For local businesses, check your Google Business Profile, reviews and main listings against the map pack competitors"
      ]
    },
    {
      "type": "p",
      "content": "Local businesses should run the full [local SEO audit](/blog/local-seo-audit) for this step."
    },
    {
      "type": "h2",
      "content": "Step 7: Check AI visibility"
    },
    {
      "type": "p",
      "content": "Confirm that robots.txt does not block the AI crawlers you want to reach you, such as OAI-SearchBot for ChatGPT search. Then ask ChatGPT, Gemini and Perplexity what they know about your business and who they recommend for your main service, and note anything wrong or missing."
    },
    {
      "type": "h2",
      "content": "Step 8: Prioritize and write it up"
    },
    {
      "type": "table",
      "content": [
        ["Priority", "What goes here"],
        ["Fix now", "Anything blocking key pages from being crawled or indexed"],
        ["Next", "On-page and content problems on key pages"],
        ["Then", "Speed and mobile problems on key pages, competing pages to merge"],
        ["Later", "Sitewide minor warnings, low-traffic pages, nice-to-haves"]
      ]
    },
    {
      "type": "p",
      "content": "Write each finding with the evidence, the pages affected and the fix, so it can be handed to whoever does the work. Our guide to [what a good SEO audit report looks like](/blog/seo-audit-report) has a template."
    },
    {
      "type": "h2",
      "content": "How long does an SEO audit take?"
    },
    {
      "type": "p",
      "content": "For a small business site of up to a few hundred pages, a focused DIY audit following these steps takes one to two days. The first time takes longer, mostly because of learning the tools. Larger sites, or audits that include a full content review and competitor analysis, take longer."
    },
    {
      "type": "h2",
      "content": "What mistakes do DIY audits usually make?"
    },
    {
      "type": "ul",
      "content": [
        "Treating every crawler warning as equally important",
        "Chasing a perfect speed score instead of real-user field data",
        "Auditing the whole site evenly instead of starting with the pages that bring in business",
        "Fixing missing alt text on old blog posts while key pages are not indexed",
        "Changing many things at once, so nobody can tell what worked",
        "Not saving a baseline before making changes"
      ]
    },
    {
      "type": "p",
      "content": "Most of these come from the same root: starting with the tool rather than the question. Learning how to do an SEO audit well is mostly learning to ask which findings affect the pages that matter, and ignore the rest for now."
    },
    {
      "type": "h2",
      "content": "What should you have at the end?"
    },
    {
      "type": "ul",
      "content": [
        "A saved baseline of clicks, impressions and positions for your key pages",
        "A short list of blockers, fixed or scheduled first",
        "A ranked list of the remaining findings, each with the pages affected and the fix",
        "A date to recheck the key pages in Search Console, usually four to eight weeks later"
      ]
    },
    {
      "type": "h2",
      "content": "When should you get a professional audit?"
    },
    {
      "type": "p",
      "content": "When traffic has dropped and you cannot find why, before a migration or redesign, or when you have found problems but cannot tell which ones matter. What a paid audit should include, and what it should cost, is covered in [how much an SEO audit costs](/blog/how-much-does-an-seo-audit-cost)."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "How to do an SEO audit in one sentence: start with Search Console, fix whatever blocks your key pages, then check on-page, content, speed, links and AI visibility in that order, and rank the findings by impact. If you would rather have it done for you, our [SEO audit services](/services/website-seo-audit) follow this same sequence in depth."
    }
  ],
  // Supports /services/organic-seo-services. Target: "b2b seo" (6,600,
  // KD 47).
  //
  // No existing post covers B2B search. what-is-ai-visibility has a short
  // section on AI visibility for B2B, linked here. No conversion statistics
  // are quoted, because none could be sourced reliably.
  "b2b-seo": [
    {
      "type": "p",
      "content": "B2B SEO is search engine optimization for businesses that sell to other businesses. The goals are the same as any SEO, but almost everything about how buyers search is different: fewer searches, longer decisions, several people involved, and a single customer worth far more than in most consumer markets."
    },
    {
      "type": "p",
      "content": "That changes which keywords are worth targeting, what content works, and how success should be measured. This guide covers how B2B SEO differs, how to choose keywords and build content for it, and how to connect it to pipeline rather than traffic."
    },
    {
      "type": "h2",
      "content": "How is B2B SEO different from B2C SEO?"
    },
    {
      "type": "table",
      "content": [
        ["", "B2C", "B2B"],
        ["Search volume", "Often high", "Usually low, sometimes tiny"],
        ["Decision time", "Minutes to days", "Weeks to months"],
        ["Who decides", "One person", "Several people, each with different questions"],
        ["Value of one customer", "Often small", "Often large"],
        ["Main goal of content", "Purchase", "A demo request, a call or a qualified lead"],
        ["Measure of success", "Sales and revenue from search", "Pipeline and closed deals from search"]
      ]
    },
    {
      "type": "p",
      "content": "The low volume trips up many B2B teams. A keyword with 50 searches a month looks worthless in a keyword tool. If those 50 searches come from people evaluating the exact kind of software or service you sell, and one customer is worth a five-figure contract, it may be the most valuable keyword you can win."
    },
    {
      "type": "h2",
      "content": "Who are you writing for?"
    },
    {
      "type": "p",
      "content": "B2B purchases usually involve several people. Each searches for different things at different stages, and good B2B SEO content serves each of them."
    },
    {
      "type": "table",
      "content": [
        ["Role", "Typical questions"],
        ["The person with the problem", "How to fix it, whether there is a better way, what tools exist"],
        ["The evaluator", "Comparisons, features, integrations, alternatives"],
        ["The budget holder", "Pricing, cost, return on investment"],
        ["IT or security", "Security, compliance, data handling, how it connects to existing systems"],
        ["The final approver", "Who else uses it, case studies, risk"]
      ]
    },
    {
      "type": "h2",
      "content": "How do you choose B2B SEO keywords?"
    },
    {
      "type": "p",
      "content": "Start at the bottom of the funnel, where buyers are closest to deciding, and work up. These keywords have lower volume but convert far better."
    },
    {
      "type": "ul",
      "content": [
        "Service and category terms: \"[service] for [industry]\", \"[category] software\"",
        "Comparison terms: \"[your product] vs [competitor]\", \"best [category] for [use case]\"",
        "Alternative terms: \"[competitor] alternatives\"",
        "Pricing terms: \"[category] pricing\", \"how much does [service] cost\"",
        "Integration and use case terms: \"[category] that integrates with [tool]\"",
        "Problem terms: the questions your sales team hears on every first call"
      ]
    },
    {
      "type": "p",
      "content": "Your sales and support teams are the best keyword source you have. Ask them what prospects ask, what objections come up, and which competitors are mentioned. Those questions rarely appear in keyword tools, and they are exactly what buyers type."
    },
    {
      "type": "h2",
      "content": "What content works for B2B SEO?"
    },
    {
      "type": "table",
      "content": [
        ["Content type", "Why it works"],
        ["Service or solution pages, one per offering", "Target the main commercial keywords"],
        ["Industry or use case pages", "Show you understand a specific buyer's situation"],
        ["Comparison and alternatives pages", "Catch buyers actively evaluating options"],
        ["Pricing page, even with ranges", "Answers a question every buyer has, and builds trust"],
        ["Case studies with real numbers", "Give the approver proof"],
        ["In-depth guides to problems you solve", "Build authority and attract earlier-stage researchers"]
      ]
    },
    {
      "type": "p",
      "content": "Be honest in comparison pages. A page that says where a competitor is the better fit is more believable, and more likely to be cited by AI assistants, than one claiming you win on every point."
    },
    {
      "type": "h2",
      "content": "Which content fits each stage of the buying process?"
    },
    {
      "type": "table",
      "content": [
        ["Stage", "What the buyer is doing", "Content that helps"],
        ["Problem aware", "Researching the problem, not vendors yet", "Guides, checklists, explainers"],
        ["Exploring solutions", "Learning which kinds of solution exist", "Category pages, approaches compared"],
        ["Shortlisting vendors", "Comparing named providers", "Comparison, alternatives and industry pages"],
        ["Justifying the choice", "Building the internal case", "Pricing, case studies, ROI explanations, security details"]
      ]
    },
    {
      "type": "p",
      "content": "Most B2B sites are full of the first row and thin on the last two, which is exactly where buyers convert. Fill the bottom rows first."
    },
    {
      "type": "h2",
      "content": "How do you write content B2B buyers trust?"
    },
    {
      "type": "ul",
      "content": [
        "Write for the expert reader, not a beginner, unless the page is clearly an introduction",
        "Use real numbers from your own work, with permission, rather than industry averages",
        "Name who wrote it and why they know, especially on technical topics",
        "Say what your product or service does not do, and who it is not for",
        "Show screenshots, process diagrams and examples rather than describing them"
      ]
    },
    {
      "type": "h2",
      "content": "What are common B2B SEO mistakes?"
    },
    {
      "type": "ul",
      "content": [
        "Ignoring keywords because the search volume looks small",
        "Hiding pricing entirely, so buyers who search for it find competitors instead",
        "Publishing only top-of-funnel blog posts that never mention the product",
        "Gating every useful resource behind a form, so search engines and AI tools cannot read it",
        "Reporting traffic to leadership instead of pipeline"
      ]
    },
    {
      "type": "h2",
      "content": "How does B2B SEO connect content to the sale?"
    },
    {
      "type": "p",
      "content": "Through internal links and clear next steps. Every guide should link to the service or solution page it relates to, and every service page should make the next step obvious, whether that is a demo, a consultation or a pricing call. Organizing content into topic clusters around each service makes this natural. Our guide to [keyword clustering and topical authority](/blog/keyword-clustering-topical-authority) explains how."
    },
    {
      "type": "h2",
      "content": "How long does B2B SEO take?"
    },
    {
      "type": "p",
      "content": "Usually longer than consumer SEO to show in revenue, because the sales cycle sits on top of the SEO timeline. A page might rank in six months, attract a prospect in month seven, and become a closed deal in month ten. Track leading indicators in the meantime, as covered in [how long SEO takes to work](/blog/how-long-does-seo-take)."
    },
    {
      "type": "h2",
      "content": "How should you measure B2B SEO?"
    },
    {
      "type": "ul",
      "content": [
        "Rankings and clicks for bottom-of-funnel keywords, more than total traffic",
        "Demo requests, consultations and contact forms from organic visits",
        "Pipeline and closed revenue from organic leads, tracked in your CRM",
        "The first page each organic lead landed on, which shows which content starts deals",
        "Self-reported attribution, such as a \"how did you hear about us\" field, which catches AI and word of mouth"
      ]
    },
    {
      "type": "p",
      "content": "That last measure matters more each year. Buyers increasingly ask ChatGPT or Perplexity for a shortlist before they ever visit a vendor site, and those recommendations do not show as search traffic. Tracking [ChatGPT brand mentions](/blog/chatgpt-brand-mentions) alongside rankings gives a fuller picture."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "B2B SEO wins by targeting low-volume, high-intent keywords, writing for every person in the buying group, and measuring pipeline rather than traffic. Start with service, comparison and pricing pages, then build guides around the problems you solve. For a B2B SEO plan built around your sales process, see our [organic SEO services](/services/organic-seo-services)."
    }
  ],
  // Supports /services/technical-seo. Target: "crawled currently not indexed"
  // (480, KD 44), plus "discovered currently not indexed" (320, KD 32) and
  // "crawled currently not indexed fix" (260, KD 46).
  //
  // Status definitions are quoted from Google's Page indexing report help
  // page, checked October 2026. technical-seo-audit-checklist mentions the
  // report in passing; this post is the full diagnosis for these two statuses.
  "crawled-currently-not-indexed": [
    {
      "type": "p",
      "content": "\"Crawled - currently not indexed\" is one of the most common and most confusing messages in Google Search Console. Google visited the page, read it, and decided not to add it to search results, at least for now. Nothing is technically broken, which is exactly why it is hard to fix."
    },
    {
      "type": "p",
      "content": "Its close relative, \"Discovered - currently not indexed\", means Google knows the page exists but has not visited it yet. This guide explains both, how to tell which pages actually matter, and the fixes that work, in the order to try them."
    },
    {
      "type": "h2",
      "content": "What does crawled currently not indexed mean?"
    },
    {
      "type": "p",
      "content": "In Google's words, the page \"was crawled by Google but not indexed. It may or may not be indexed in the future; no need to resubmit this URL for crawling.\" In plain terms, Google looked at the page and did not think it was worth storing yet. That is a judgment about the page, or about the site, rather than an error you can switch off."
    },
    {
      "type": "h2",
      "content": "What does discovered currently not indexed mean?"
    },
    {
      "type": "p",
      "content": "Google found the URL, usually through a link or your sitemap, but has not crawled it. Google says this typically happens because crawling it then \"was expected to overload the site\", so it rescheduled. That is why the last crawl date is blank for these pages."
    },
    {
      "type": "table",
      "content": [
        ["", "Crawled - currently not indexed", "Discovered - currently not indexed"],
        ["Has Google visited the page?", "Yes", "No"],
        ["What it usually signals", "Google judged the page not worth indexing yet", "Google has not prioritized crawling it"],
        ["Most common causes", "Thin, duplicate or low-value content, weak internal links", "Weak internal links, slow server, too many low-value URLs"],
        ["First thing to check", "Is this page genuinely useful and unique?", "Can Google reach this page easily from important pages?"]
      ]
    },
    {
      "type": "h2",
      "content": "Is it a problem?"
    },
    {
      "type": "p",
      "content": "Only for pages you need in search. Open the report in Search Console under Indexing, then Pages, and look at the example URLs. Many sites find the list is mostly tag archives, filtered URLs, image attachment pages, old test pages and pagination. Those can stay out of the index, and some should be removed or blocked."
    },
    {
      "type": "p",
      "content": "The problem is when your service pages, product pages or main articles appear there. Sort the URLs into two groups, pages you want indexed and pages you do not, and only work on the first."
    },
    {
      "type": "h2",
      "content": "Why does Google crawl a page and not index it?"
    },
    {
      "type": "ul",
      "content": [
        "The page is thin: little content, or content that adds nothing beyond what is already indexed",
        "It is very similar to another page on your site, such as city pages with the town name swapped",
        "It is very similar to pages elsewhere on the web, such as manufacturer descriptions copied onto product pages",
        "Few or no internal links point to it, so it looks unimportant",
        "The site overall has many low-quality pages, which lowers how much Google indexes from it",
        "It is new, and Google has not finished deciding"
      ]
    },
    {
      "type": "h2",
      "content": "How do you fix crawled currently not indexed?"
    },
    {
      "type": "p",
      "content": "Work through these in order. The first two fix most cases."
    },
    {
      "type": "ul",
      "content": [
        "Make the page worth indexing. Add what only you can say: specifics, examples, prices, photos, answers to the questions customers actually ask. If you cannot, consider whether the page should exist",
        "Merge near-duplicates. If three pages cover the same topic thinly, combine them into one strong page and redirect the others to it",
        "Link to it from important pages. A page linked from your home page, main navigation or a related service page tells Google it matters",
        "Check the canonical tag points to the page itself, not to a different URL",
        "Make sure the main content is in the HTML Google receives, not only loaded later by JavaScript",
        "Once the page is improved, use URL Inspection and request indexing. Requesting indexing on an unchanged page rarely helps"
      ]
    },
    {
      "type": "tip",
      "content": "Do not keep resubmitting the same page. Google says there is no need to resubmit, and asking again without changing anything tells it nothing new."
    },
    {
      "type": "h2",
      "content": "How do you fix discovered currently not indexed?"
    },
    {
      "type": "ul",
      "content": [
        "Add internal links to the page from pages Google already crawls often",
        "Make sure the page is in your XML sitemap, and that the sitemap does not list thousands of junk URLs alongside it",
        "Check server response times in the Crawl stats report under Settings. Slow responses make Google crawl less",
        "Reduce the number of low-value URLs Google can find, such as endless filter combinations, so crawling goes where it matters",
        "For a small number of important pages, request indexing through URL Inspection"
      ]
    },
    {
      "type": "p",
      "content": "On small sites, discovered but not indexed usually comes down to internal links. On large sites with many thousands of URLs, it is more often a sign that Google is spending its time on pages that should not be crawlable at all. How a site's structure decides what Google reaches first is covered in our guide to [site architecture for SEO](/blog/site-architecture-seo)."
    },
    {
      "type": "h2",
      "content": "What if many pages are affected at once?"
    },
    {
      "type": "p",
      "content": "A sudden jump in either status across hundreds of pages points to a sitewide cause rather than a page-level one. Check these first."
    },
    {
      "type": "ul",
      "content": [
        "A recent redesign or migration that changed URLs or templates",
        "A plugin or CMS update that generates new duplicate URLs",
        "A batch of new pages published at once with similar content",
        "Server problems or new security rules blocking or slowing Googlebot",
        "A core update that changed how Google judges quality across the site"
      ]
    },
    {
      "type": "p",
      "content": "If the jump followed a site move or redesign, our guide to [website migration SEO](/blog/website-migration-seo) covers what usually goes wrong."
    },
    {
      "type": "h2",
      "content": "How long does it take to get indexed after fixing?"
    },
    {
      "type": "p",
      "content": "Usually days to a few weeks for an important page on an established site, and longer on a new or very large one. Watch the specific URL in URL Inspection rather than the report totals, which update slowly. If an improved, well-linked page stays out for more than a couple of months, the issue is usually the site as a whole rather than the page."
    },
    {
      "type": "h2",
      "content": "How do you stop new pages ending up crawled but not indexed?"
    },
    {
      "type": "p",
      "content": "Check each new page against a short list before you publish it. Most pages that land in crawled currently not indexed fail at least one of these."
    },
    {
      "type": "ul",
      "content": [
        "It answers a question or serves a need that no other page on your site already covers",
        "It includes something specific to you: your process, your prices, your examples or your photos",
        "It is linked from at least one important, already indexed page, such as a service page or the blog index",
        "It has its own title, heading and meta description, not copies from a similar page",
        "It loads its main content without needing a user to click or scroll first"
      ]
    },
    {
      "type": "p",
      "content": "Publishing fewer, stronger pages also helps the pages you already have. A site that adds dozens of thin pages at once gives Google more reasons to index less of it overall."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Crawled currently not indexed means Google saw the page and was not convinced. Discovered currently not indexed means it has not looked yet. Ignore the pages you do not need, then make the ones you do need clearly useful, unique and well linked. The [technical SEO audit checklist](/blog/technical-seo-audit-checklist) covers the wider checks, and our [technical SEO services](/services/technical-seo) include a full indexing review when the cause is not obvious."
    }
  ],
  // Supports /services/technical-seo. Target: "website migration seo" (1,300,
  // KD 32).
  //
  // technical-seo-audit-checklist has a short section on protecting SEO
  // through a redesign. This post covers every kind of migration, the risk of
  // each, the redirect map method, and recovery. Redirect duration, the Change
  // of Address tool and processing time are from Google's site move
  // documentation, checked October 2026. link-reclamation covers fixing
  // migration losses after the fact; this post covers avoiding them.
  "website-migration-seo": [
    {
      "type": "p",
      "content": "Website migration SEO is the work that keeps your rankings intact when your site changes in a big way: a new domain, a new platform, a new URL structure or a move to HTTPS. Done well, traffic dips briefly and recovers. Done badly, a business can lose a large share of its organic traffic overnight and spend months getting it back."
    },
    {
      "type": "p",
      "content": "The difference is almost always preparation. This guide covers the types of migration and how risky each is, how to build the redirect map, what to check on launch day, and how long recovery should take."
    },
    {
      "type": "h2",
      "content": "What counts as a website migration?"
    },
    {
      "type": "p",
      "content": "Any change that alters the URLs Google has indexed, or the content and structure behind them. Some are far riskier than others."
    },
    {
      "type": "table",
      "content": [
        ["Migration", "What changes", "Risk"],
        ["HTTP to HTTPS", "Protocol only", "Low, if every URL redirects to its HTTPS version"],
        ["Redesign, same URLs", "Templates and layout", "Low to medium, depending on content and internal link changes"],
        ["Platform change", "CMS, such as WordPress to Shopify or Next.js", "Medium to high, because URLs and templates usually change too"],
        ["URL restructure", "Paths on the same domain", "Medium to high"],
        ["Domain change", "The whole address", "High"],
        ["Merging sites", "Two or more domains into one", "High"]
      ]
    },
    {
      "type": "p",
      "content": "Risk adds up. A rebrand that changes the domain, the platform and the URL structure at once is three migrations in one, and when traffic drops it is hard to tell which change caused it. Where you can, change one thing at a time."
    },
    {
      "type": "h2",
      "content": "What should you do before migrating?"
    },
    {
      "type": "ul",
      "content": [
        "Save a baseline: Search Console clicks, impressions and positions for your top pages, plus analytics traffic and conversions by landing page",
        "Crawl the current site and export every URL, with its title, status and canonical",
        "Export the pages with backlinks from a backlink tool, and the pages with traffic from analytics",
        "Build the redirect map, described below",
        "Block the staging site from search engines with a password, not only a noindex tag that might be copied to the live site",
        "Pick a quiet period for launch, not the week before your busiest season"
      ]
    },
    {
      "type": "h2",
      "content": "How do you build a redirect map?"
    },
    {
      "type": "p",
      "content": "A redirect map is a spreadsheet with every old URL in one column and its new URL in the next. It is the single most important document in any website migration SEO plan."
    },
    {
      "type": "ul",
      "content": [
        "List every old URL that has traffic, backlinks or rankings. On a small site, list them all",
        "Map each one to its closest equivalent on the new site, one to one",
        "Where a page is being removed, map it to the most relevant remaining page, not automatically to the home page",
        "Use permanent redirects, 301 or 308, set up on the server",
        "Avoid chains. Old URLs should go straight to the final new URL, not through an older redirect",
        "Update internal links on the new site to point directly to new URLs, rather than relying on redirects"
      ]
    },
    {
      "type": "p",
      "content": "Sending every old page to the home page is the most damaging shortcut in migrations. Google tends to treat a redirect to an unrelated page much like a missing page, so the rankings and links those pages had are largely lost."
    },
    {
      "type": "h2",
      "content": "What should you check on launch day?"
    },
    {
      "type": "ul",
      "content": [
        "Test a sample of old URLs, including your top pages, and confirm each redirects once to the right new page",
        "Check that robots.txt is not blocking the site and no noindex tags came over from staging",
        "Check canonical tags point to the new URLs, not the old domain or staging",
        "Submit the new XML sitemap in Search Console",
        "For a domain change, verify the new domain in Search Console and use the Change of Address tool",
        "Check that analytics and conversion tracking still fire on the new site"
      ]
    },
    {
      "type": "p",
      "content": "Google's Change of Address tool is only for moves between domains or subdomains. It is not needed for HTTP to HTTPS, switching between www and non-www, or changing paths on the same domain."
    },
    {
      "type": "h2",
      "content": "Should you migrate all at once or in stages?"
    },
    {
      "type": "p",
      "content": "For small and medium sites, all at once. Google recommends moving all URLs together rather than one section at a time, which also makes problems easier to spot. Very large sites can move in sections, which limits risk but stretches out the period of fluctuation."
    },
    {
      "type": "h2",
      "content": "How long does a migration take to recover?"
    },
    {
      "type": "p",
      "content": "Google says to expect temporary ranking fluctuation, and that a small to medium site can take a few weeks for most pages to move, with larger sites taking longer. In our experience, a well-prepared migration usually settles within one to three months. A drop that is still deepening after a month points to something wrong, usually missing redirects, blocked pages or lost content, rather than Google still processing the move."
    },
    {
      "type": "h2",
      "content": "What should you monitor afterward?"
    },
    {
      "type": "table",
      "content": [
        ["When", "Check"],
        ["Daily, first week", "404 errors in Search Console and server logs, redirects working, top pages indexed"],
        ["Weekly, first two months", "Clicks and positions compared with your baseline, page by page"],
        ["Monthly", "Backlinks still resolving, the Page indexing report, conversions by landing page"]
      ]
    },
    {
      "type": "p",
      "content": "Compare page by page, not only sitewide totals. A migration can look fine overall while your three most valuable service pages have dropped out."
    },
    {
      "type": "h2",
      "content": "What about images, PDFs and other files?"
    },
    {
      "type": "p",
      "content": "They are easy to forget and often carry links. Price lists, brochures and guides saved as PDFs are some of the most linked files on small business sites, and image URLs change whenever a new platform stores media differently. Include them in the crawl and the redirect map. Redirect important PDFs to their new location, or to an HTML page that replaces them. For images that rank in Google Images or are embedded on other sites, redirect the old file URLs where your platform allows it."
    },
    {
      "type": "h2",
      "content": "How long should you keep redirects?"
    },
    {
      "type": "p",
      "content": "Google advises keeping them as long as possible, generally at least a year. In practice, keep them permanently. Old links on other sites, bookmarks and printed materials will keep sending people to old URLs for years. For a domain change, keep renewing the old domain so the redirects keep working."
    },
    {
      "type": "h2",
      "content": "What usually goes wrong?"
    },
    {
      "type": "ul",
      "content": [
        "Missing redirects for old blog posts, images and PDFs that had links",
        "Staging noindex or robots.txt rules copied to the live site",
        "Content cut during the redesign, so pages that ranked lose what made them rank",
        "Internal links still pointing at old URLs",
        "Tracking codes missing, so the drop cannot even be measured"
      ]
    },
    {
      "type": "p",
      "content": "If a migration has already gone wrong, recovering lost links is covered in our guide to [link reclamation](/blog/link-reclamation), and the redesign section of the [technical SEO audit checklist](/blog/technical-seo-audit-checklist) covers diagnosing a post-launch traffic drop."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Website migration SEO comes down to a complete redirect map, clean launch checks and page-by-page monitoring against a saved baseline. Change as few things at once as you can, and keep the redirects forever. If you are planning a move and want it handled properly, our [technical SEO services](/services/technical-seo) include migration planning and launch support."
    }
  ],
  // Supports /services/technical-seo. Target: "site architecture seo" (1,000,
  // KD 32), plus "orphan pages seo" (320, KD 34).
  //
  // keyword-clustering-topical-authority covers grouping topics into pillar
  // and cluster pages. This post covers the structure underneath: hierarchy,
  // click depth, URLs, navigation, orphan pages and how link equity flows. It
  // links to the clustering post for content planning.
  "site-architecture-seo": [
    {
      "type": "p",
      "content": "Site architecture SEO is about how your pages are organized and linked together, and it decides more than most people expect: which pages Google finds first, which ones it treats as important, and whether a visitor can get from your home page to the right service in two clicks or seven."
    },
    {
      "type": "p",
      "content": "Good architecture is invisible. Bad architecture shows up as pages that never get indexed, important pages buried deep in the site, and orphan pages nobody links to. This guide covers how to plan the structure, check what you have, and fix it."
    },
    {
      "type": "h2",
      "content": "What is site architecture in SEO?"
    },
    {
      "type": "p",
      "content": "Site architecture is the way a website's pages are grouped and connected through navigation, internal links and URLs. In SEO it matters for two reasons. Search engines discover pages by following links, so the structure decides what they find and how often. And links pass importance, so the pages you link to most, and most prominently, are the ones Google is most likely to treat as your key pages."
    },
    {
      "type": "h2",
      "content": "What does good site architecture look like?"
    },
    {
      "type": "p",
      "content": "A shallow hierarchy, where every important page is a few clicks from the home page and sits under a clear parent."
    },
    {
      "type": "table",
      "content": [
        ["Level", "Example", "Role"],
        ["Home page", "/", "Links to every main section"],
        ["Section hub", "/services", "Introduces the section and links to every page in it"],
        ["Main page", "/services/technical-seo", "The page that should rank for the main keyword"],
        ["Supporting page", "/blog/website-migration-seo", "Answers a related question and links back to the main page"]
      ]
    },
    {
      "type": "p",
      "content": "For most small and medium business sites, every important page should be reachable within three clicks of the home page. Depth is not a ranking factor in itself, but pages buried deep tend to be crawled less and linked less, and both of those hurt."
    },
    {
      "type": "h2",
      "content": "Should URLs match the site structure?"
    },
    {
      "type": "p",
      "content": "Mostly, yes. Readable URLs that reflect the section a page belongs to, such as /services/local-seo, help people understand where they are and make reporting easier. They do not need to mirror every level. A short, stable URL is better than a long one that has to change every time you reorganize."
    },
    {
      "type": "p",
      "content": "Avoid changing URLs just to tidy them up. Every change needs a redirect, and changing many at once is a migration with all the risks covered in our guide to [website migration SEO](/blog/website-migration-seo)."
    },
    {
      "type": "h2",
      "content": "What are orphan pages?"
    },
    {
      "type": "p",
      "content": "Orphan pages are pages with no internal links pointing to them. They may be in your sitemap, or Google may know them from old links, but nothing on your site leads there. Google can still find some of them, but it has little reason to treat them as important, and visitors cannot reach them at all."
    },
    {
      "type": "p",
      "content": "Common sources are old landing pages from ad campaigns, pages removed from the menu during a redesign, blog posts that fell off the paginated archive, and pages created by plugins."
    },
    {
      "type": "h2",
      "content": "How do you find orphan pages?"
    },
    {
      "type": "ul",
      "content": [
        "Crawl your site with a tool such as Screaming Frog or Sitebulb, which follows links from the home page",
        "Export the URLs in your XML sitemap, and the URLs getting impressions in Search Console",
        "Compare the lists. Any URL in the sitemap or Search Console that the crawl did not reach is an orphan",
        "Many crawlers can do this comparison for you when connected to Search Console and analytics"
      ]
    },
    {
      "type": "p",
      "content": "Then decide what each orphan should be. If it is useful, link to it from its parent section and related pages. If it is outdated, redirect it to the closest current page. If it has no value, remove it."
    },
    {
      "type": "h2",
      "content": "How should internal links be structured?"
    },
    {
      "type": "ul",
      "content": [
        "Main navigation links to your section hubs and most important pages, not to everything",
        "Each hub links to every page in its section",
        "Supporting articles link to the main page they support, using descriptive anchor text such as \"technical SEO services\" rather than \"click here\"",
        "Related pages within a section link to each other where it genuinely helps the reader",
        "Breadcrumbs show where each page sits, and give every page a link back to its parent"
      ]
    },
    {
      "type": "p",
      "content": "This is the structure behind topic clusters. How to decide which topics belong together is covered in [keyword clustering and topical authority](/blog/keyword-clustering-topical-authority)."
    },
    {
      "type": "h2",
      "content": "How do you check your current architecture?"
    },
    {
      "type": "table",
      "content": [
        ["Check", "What good looks like"],
        ["Click depth of key pages", "Three clicks or fewer from the home page"],
        ["Internal links to key pages", "Your most important pages have the most internal links"],
        ["Orphan pages", "None among pages you want indexed"],
        ["Pages competing for one keyword", "One clear page per main keyword"],
        ["Indexing", "Key pages indexed, with few marked crawled or discovered but not indexed"]
      ]
    },
    {
      "type": "p",
      "content": "That last check connects directly to structure. Pages that are deep, weakly linked or orphaned are the ones that most often end up as [crawled currently not indexed](/blog/crawled-currently-not-indexed) in Search Console."
    },
    {
      "type": "h2",
      "content": "How do you plan site architecture for a new site?"
    },
    {
      "type": "p",
      "content": "Plan it on paper before anyone designs a page. Site architecture SEO is far easier to get right at the start than to fix after launch."
    },
    {
      "type": "ul",
      "content": [
        "List everything you sell, and every question customers ask before buying",
        "Group the list into a few sections, such as services, locations, resources and company",
        "Give each main service its own page, and note the one keyword it should rank for",
        "Check that no two pages are meant to rank for the same keyword",
        "Draw the tree: home page, section hubs, main pages, supporting pages",
        "Decide the URL for each page, keeping them short",
        "Plan which pages link to which, starting with links from supporting articles to the main pages"
      ]
    },
    {
      "type": "p",
      "content": "The finished plan doubles as a content plan. Every empty box on the tree is a page you still need to write, and every supporting page already has a clear parent to link to."
    },
    {
      "type": "h2",
      "content": "What are common site architecture mistakes?"
    },
    {
      "type": "ul",
      "content": [
        "One services page listing everything, instead of a page for each service",
        "Mega menus linking to hundreds of pages, which dilutes the signal about what matters",
        "Blog posts that never link to the services they relate to",
        "Tag and category archives generating many thin, overlapping pages",
        "Important pages only reachable through on-site search or filters"
      ]
    },
    {
      "type": "h2",
      "content": "How does site architecture affect AI search?"
    },
    {
      "type": "p",
      "content": "The same way it affects Google. AI crawlers discover pages through links and sitemaps too, and a clear structure makes it easier for them to understand what your business does and which page answers which question. A site where each service has one clear page, supported by related articles, is easier for both search engines and AI tools to describe accurately."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Site architecture SEO means a shallow, logical hierarchy, one clear page per main topic, internal links that point most strongly at your most important pages, and no orphans. Check it with a crawl and Search Console, then fix the gaps one section at a time. If you want the structure reviewed or rebuilt, our [technical SEO services](/services/technical-seo) cover it."
    }
  ],
  // Supports /services/organic-seo-services. Target: "how long does seo take
  // to work" (1,600, KD 46) and "how long does seo take" (1,300, KD 43).
  //
  // how-to-increase-organic-traffic has a short section saying there is no
  // universal timeline. The organic service FAQ answers the same question in
  // two sentences. This post gives the stage-by-stage timeline and what to
  // measure at each stage. Ranges are stated as our experience, not as data,
  // and no Google quote is used because Google's "four months to a year" line
  // is no longer on its SEO help page.
  "how-long-does-seo-take": [
    {
      "type": "p",
      "content": "How long does SEO take to work? For most small and medium businesses, early signs show within a few weeks to three months, and meaningful results in leads and sales usually take six months to a year. A new website in a competitive market can take longer. Anyone who promises page one in 30 days is either targeting keywords nobody searches or not telling you the whole story."
    },
    {
      "type": "p",
      "content": "Those ranges are only useful if you know what moves them. This guide breaks the timeline into stages, explains what speeds it up or slows it down, and shows what to measure so you can tell whether SEO is working long before the leads arrive."
    },
    {
      "type": "h2",
      "content": "Why does SEO take so long?"
    },
    {
      "type": "p",
      "content": "Because several things have to happen in sequence, and some of them are outside your control. Google has to crawl your changes, reprocess the pages, and compare them with competitors who are also improving. Links and reputation build gradually. And Google is cautious with sites it does not know well, so newer sites usually wait longer for trust than established ones."
    },
    {
      "type": "h2",
      "content": "What does the SEO timeline look like?"
    },
    {
      "type": "table",
      "content": [
        ["Stage", "Typical timing", "What happens", "What you should see"],
        ["Fixes", "Weeks 1 to 4", "Technical problems, indexing and on-page basics fixed", "More pages indexed, errors in Search Console falling"],
        ["Early movement", "Months 1 to 3", "Improved pages recrawled, new content published", "Impressions rising, positions improving for long-tail searches"],
        ["Traction", "Months 3 to 6", "Content and links start to compound", "First page rankings for less competitive keywords, more organic visits"],
        ["Results", "Months 6 to 12", "Authority builds across the site", "Rankings for main keywords, steady leads and sales from search"],
        ["Compounding", "Year 2 onward", "Each new page benefits from the authority already built", "Growth that costs less per lead each year"]
      ]
    },
    {
      "type": "p",
      "content": "These are typical ranges from the sites we work on, not guarantees. The table is most useful for spotting a problem: if month three shows no rise in impressions at all, something needs looking at."
    },
    {
      "type": "h2",
      "content": "How long does SEO take for different goals?"
    },
    {
      "type": "p",
      "content": "The answer to how long does SEO take depends heavily on what you are trying to achieve. Here are typical ranges for common goals."
    },
    {
      "type": "table",
      "content": [
        ["Goal", "Typical time"],
        ["Get existing pages indexed after fixing a technical problem", "Days to a few weeks"],
        ["Rank for specific, long-tail searches on an established site", "One to three months"],
        ["Reach the map pack in a small town with few competitors", "A few weeks to three months"],
        ["Rank for your main service keyword in a mid-sized city", "Six to twelve months"],
        ["Rank nationally for a competitive keyword", "A year or more"],
        ["Recover from a manual action or a failed migration", "Months, after the cause is fixed"]
      ]
    },
    {
      "type": "h2",
      "content": "Why can SEO look slower than it is?"
    },
    {
      "type": "p",
      "content": "Because the first results are not visits. Impressions and positions usually move weeks or months before clicks do, since a page climbing from position 40 to position 15 gets seen more but is still on page two. Owners who only watch traffic often decide nothing is happening just as the work starts to pay off."
    },
    {
      "type": "p",
      "content": "AI Overviews add another wrinkle. For some searches, Google now answers the question at the top of the page, so a page can rank well and earn fewer clicks than the same ranking used to bring. Being cited in those answers still builds visibility, which is why it is worth tracking which pages appear there, not only how many visits they get."
    },
    {
      "type": "h2",
      "content": "What makes SEO faster or slower?"
    },
    {
      "type": "table",
      "content": [
        ["Factor", "Faster", "Slower"],
        ["Website age and history", "Established domain with some links", "Brand-new domain"],
        ["Competition", "Local or niche market", "National, crowded market"],
        ["Keywords targeted", "Specific, lower-difficulty searches", "Broad, high-difficulty terms"],
        ["Starting point", "Technical problems holding back good content", "Little content and no links"],
        ["Pace of work", "Consistent monthly work", "Occasional bursts"],
        ["Past problems", "Clean history", "Penalties, spammy links or a failed migration"]
      ]
    },
    {
      "type": "p",
      "content": "The fastest wins usually come from sites that already have decent content but a technical problem stopping Google from indexing or understanding it. Fixing that can move rankings within weeks. The slowest come from new sites in competitive markets, where there is no shortcut around building authority."
    },
    {
      "type": "h2",
      "content": "How long does local SEO take?"
    },
    {
      "type": "p",
      "content": "Often less time than organic SEO for national searches. Google Business Profile changes can show within days or weeks, and a business in a small town with few competitors can reach the map pack within a few months. Competitive cities take longer, and distance from the searcher always limits how far a single location can reach. Our guide to [ranking in the Google map pack](/blog/how-to-rank-in-the-google-map-pack) covers the local side in detail."
    },
    {
      "type": "h2",
      "content": "How do you know SEO is working before the leads arrive?"
    },
    {
      "type": "p",
      "content": "Watch the leading indicators in Google Search Console, in roughly this order."
    },
    {
      "type": "ul",
      "content": [
        "Indexed pages: are the pages you care about in Google's index?",
        "Impressions: how often you appear in search results at all. This rises first",
        "Average position for your target queries, which should trend upward",
        "Number of queries you appear for, which grows as Google understands your topics",
        "Clicks, which follow once positions reach the first page",
        "Leads and sales from organic visits, the final measure"
      ]
    },
    {
      "type": "p",
      "content": "Rankings for one keyword move around day to day. Judge progress monthly, by comparing each month with the same month earlier, and by trends across many queries rather than one. Our guide on [how to increase organic traffic](/blog/how-to-increase-organic-traffic) covers what to do with these numbers."
    },
    {
      "type": "h2",
      "content": "Can you make SEO work faster?"
    },
    {
      "type": "ul",
      "content": [
        "Fix technical and indexing problems first, since nothing else works until Google can read the pages",
        "Improve pages that already rank on page two before writing new ones",
        "Target specific, lower-difficulty keywords first, and build toward broader ones",
        "Publish consistently rather than in occasional bursts",
        "Earn a few strong, relevant links rather than many weak ones"
      ]
    },
    {
      "type": "p",
      "content": "What you cannot do is skip the waiting. Bought links and mass-produced pages can produce a quick spike, but they also produce the cleanups and penalties that cost far more time than they saved."
    },
    {
      "type": "h2",
      "content": "When should you worry?"
    },
    {
      "type": "p",
      "content": "If impressions are flat after three months of real work, your important pages are not indexed, or the reports you get show activity but no movement in Search Console, ask questions. A good SEO provider should be able to show you leading indicators moving early, explain why, and tell you which keywords are expected to come next. Our guide to [what SEO services cost](/blog/how-much-do-seo-services-cost) covers what a fair engagement should include."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "How long does SEO take? Weeks for fixes to register, three to six months for traction, and six to twelve months for consistent results in most markets, longer for new sites facing heavy competition. Measure the early signs in Search Console so you can see it working before the leads arrive. If you would like a realistic timeline for your own site, our [organic SEO services](/services/organic-seo-services) start with exactly that."
    }
  ],
  // Supports /services/google-business-profile-optimization. Target: "how to
  // remove fake google reviews" (170, KD 38).
  //
  // how-to-respond-to-google-reviews has a two-line section saying report it
  // and reply anyway. This post is the full removal process. Steps and
  // statuses are from Google's Business Profile help (answer 4596773) and the
  // Maps user contributed content policy, checked October 2026. The FTC rule
  // took effect October 21, 2024. No legal advice is given beyond saying when
  // to speak to a lawyer.
  "how-to-remove-fake-google-reviews": [
    {
      "type": "p",
      "content": "If you want to know how to remove fake Google reviews, the honest answer is that you cannot delete them yourself. Only Google can, and only when a review breaks its policies. But there is a process that works far more often than the single flag most business owners try, and a few things that make the difference between a review that comes down and one that stays."
    },
    {
      "type": "p",
      "content": "This guide covers what Google will and will not remove, how to report a review the right way, how to appeal a refusal, and what to do while you wait."
    },
    {
      "type": "h2",
      "content": "Which reviews will Google remove?"
    },
    {
      "type": "p",
      "content": "Reviews that break Google's policies for user content on Maps. Reviews that are negative but genuine stay, however unfair they feel. Google states that it does not take sides in disputes between businesses and customers."
    },
    {
      "type": "table",
      "content": [
        ["Likely removed", "Usually stays"],
        ["Spam or fake engagement, such as bot or mass-posted reviews", "A real customer who had a bad experience"],
        ["Reviews from competitors trying to harm you", "A customer whose account of events you dispute"],
        ["Reviews from a conflict of interest, such as a former employee", "Harsh but non-abusive criticism"],
        ["Off-topic content, such as political rants or reviews of the wrong business", "A one-star rating with no text"],
        ["Hate speech, harassment, profanity or personal information", "A review from someone you cannot find in your records"]
      ]
    },
    {
      "type": "p",
      "content": "That last row catches many owners out. Not finding a reviewer in your customer list is not, on its own, proof the review is fake. People use nicknames, review on behalf of family members, or use a different account. Report on the policy the review breaks, not on the fact that you do not recognize the name."
    },
    {
      "type": "h2",
      "content": "How do you spot fake Google reviews?"
    },
    {
      "type": "p",
      "content": "No single sign proves a review is fake, but several together make a strong case for your report."
    },
    {
      "type": "ul",
      "content": [
        "The reviewer's profile is new, with no photo and no other reviews",
        "Several negative reviews arrive within hours or days of each other",
        "The review describes a service, product or location you do not offer",
        "The reviewer has also left glowing reviews for a direct competitor",
        "The wording is generic and could apply to any business in your industry",
        "The review mentions an employee who does not work for you, or a date when you were closed"
      ]
    },
    {
      "type": "p",
      "content": "Click the reviewer's name to see their other reviews. That profile is often the clearest evidence you will find, and it is worth a screenshot before you report. When you need to remove fake Google reviews that a first report did not take down, that record is what makes an appeal convincing."
    },
    {
      "type": "h2",
      "content": "What happens to your rating when a review is removed?"
    },
    {
      "type": "p",
      "content": "Your average rating and review count are recalculated without it. The change can take a little while to show everywhere, including in the map pack and on third-party sites that copy Google ratings. If a review you reported is still visible after Google marks it as removed, wait a few days before reporting it again."
    },
    {
      "type": "h2",
      "content": "How do you report a fake Google review?"
    },
    {
      "type": "p",
      "content": "There are two routes. Use the second one if you can, because it lets you track the outcome."
    },
    {
      "type": "ul",
      "content": [
        "From your Business Profile: open your reviews, click the report icon next to the review, choose the reason, and send the report",
        "From the Reviews Management Tool: sign in with the account that manages your profile, choose your business, select the review, report it, and pick the reason"
      ]
    },
    {
      "type": "p",
      "content": "Choose the reason carefully. \"Spam\" or \"conflict of interest\" for a competitor's review is more likely to succeed than a general complaint, because it matches a specific policy."
    },
    {
      "type": "h2",
      "content": "How do you appeal if Google refuses?"
    },
    {
      "type": "p",
      "content": "Google says evaluating a report typically takes several days. In the Reviews Management Tool, each review then shows one of three statuses: decision pending, reviewed with no policy violation, or escalated. If the status says no violation, you can submit one appeal for that review, and you can appeal up to ten reviews at a time."
    },
    {
      "type": "p",
      "content": "An appeal is your chance to add evidence. Explain briefly which policy the review breaks and why, such as a review posted by a competitor's owner, a cluster of reviews posted on the same day by new accounts, or a review describing a service you do not offer."
    },
    {
      "type": "h2",
      "content": "What if you get a wave of fake reviews?"
    },
    {
      "type": "p",
      "content": "A sudden run of one-star reviews, often with no text and from new accounts, is sometimes called a review attack. Report each review individually, note the dates and patterns, and include that pattern in your appeals. Keep screenshots of each review and the reviewer's profile before anything changes. Google has systems to catch coordinated attacks, and some are removed without any action from you, but documenting them strengthens every report."
    },
    {
      "type": "h2",
      "content": "Should you reply to a fake review?"
    },
    {
      "type": "p",
      "content": "Yes, briefly and calmly, while the report is pending. Removal is not guaranteed and can take time, and in the meantime the reply is what customers read. Say that you have no record of the reviewer, invite them to contact you directly, and leave it there. Do not accuse them of lying, and do not share customer details. Our guide on [how to respond to Google reviews](/blog/how-to-respond-to-google-reviews) has wording that works."
    },
    {
      "type": "h2",
      "content": "What should you never do?"
    },
    {
      "type": "ul",
      "content": [
        "Pay anyone who promises to delete reviews. No one outside Google can, and these services often use methods that put your profile at risk",
        "Offer the reviewer money or a discount to remove or change the review, which breaks Google's policy on incentives",
        "Threaten the reviewer. Since October 21, 2024, the FTC's rule on reviews prohibits suppressing reviews through threats or intimidation",
        "Post fake positive reviews to bury the bad ones. It breaks Google's rules and the FTC rule, and it can get your whole profile restricted or suspended"
      ]
    },
    {
      "type": "p",
      "content": "Profiles that break review policies can lose reviews, show warnings or be suspended. If that has happened, our guide to [why a Google Business Profile gets suspended](/blog/google-business-profile-suspended) covers recovery."
    },
    {
      "type": "h2",
      "content": "When should you involve a lawyer?"
    },
    {
      "type": "p",
      "content": "When a review makes false statements of fact that cause real harm, such as accusing you of a crime, and Google will not remove it. That is a question for an attorney, not a platform report. For most fake reviews, the reporting process is faster and cheaper."
    },
    {
      "type": "h2",
      "content": "What is the best long-term defense?"
    },
    {
      "type": "p",
      "content": "A steady flow of genuine reviews. A fake one-star review does real damage to a profile with eight reviews, and very little to one with two hundred recent ones. Our guide on [how to get more Google reviews](/blog/how-to-get-more-google-reviews) covers how to build that flow within Google's rules."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "To remove fake Google reviews, report each one through the Reviews Management Tool under the specific policy it breaks, appeal once with evidence if it is refused, and reply calmly in the meantime. Never pay, threaten or retaliate. If reviews are part of a wider problem with your profile, our [Google Maps SEO service](/services/google-business-profile-optimization) includes review management and policy cleanup."
    }
  ],
  // Supports /services/google-business-profile-optimization. Target: "how to
  // get more google reviews" (480, KD 44).
  //
  // No existing post covers asking for reviews; how-to-respond-to-google-reviews
  // covers replying. Policy points are from Google's Maps user contributed
  // content policy (no incentives, no review gating, no pressure on premises)
  // and the FTC rule effective October 21, 2024, checked October 2026.
  "how-to-get-more-google-reviews": [
    {
      "type": "p",
      "content": "The way to get more Google reviews is not complicated: ask every satisfied customer, at the right moment, with a direct link that takes them straight to the review box. Most businesses that struggle with reviews are not doing anything wrong. They are simply not asking consistently, or they are asking in a way that makes leaving a review harder than it needs to be."
    },
    {
      "type": "p",
      "content": "This guide covers how to get your review link, when and how to ask, scripts you can use, and the rules that keep your reviews from being removed."
    },
    {
      "type": "h2",
      "content": "Why do Google reviews matter so much?"
    },
    {
      "type": "p",
      "content": "Reviews are one of the main things customers compare in the map pack, and Google lists review count and rating among the signals of a business's prominence in local results. They also feed AI assistants, which often summarize what reviewers say when recommending a local business. A steady stream of recent reviews tells customers, Google and AI tools that you are active and trusted now, not just at some point in the past."
    },
    {
      "type": "h2",
      "content": "How do you get your Google review link?"
    },
    {
      "type": "p",
      "content": "Sign in to the Google account that manages your Business Profile, search for your business name on Google, and look for the option to ask for reviews or get more reviews in the profile management panel. Google gives you a short link that opens the review form directly, and you can create a QR code from it."
    },
    {
      "type": "p",
      "content": "Save that link somewhere everyone on your team can find it. It is the single most useful tool for getting reviews, because every extra step between the request and the review box loses people."
    },
    {
      "type": "h2",
      "content": "When is the best time to ask?"
    },
    {
      "type": "p",
      "content": "Right after the customer feels the benefit of what you did."
    },
    {
      "type": "table",
      "content": [
        ["Business type", "Best moment to ask"],
        ["Home services", "When the job is finished and the customer has seen it working"],
        ["Restaurants and retail", "With the receipt, or in a follow-up message the same day"],
        ["Professional services", "When the project is delivered or the case is closed well"],
        ["Healthcare and dental", "In a follow-up message after the visit, never in the waiting room"],
        ["Ongoing services", "After a milestone, such as the first month of results"]
      ]
    },
    {
      "type": "p",
      "content": "Ask in person when you can, then follow up with the link by text or email within a day. A spoken request makes people say yes. The link makes it easy to follow through."
    },
    {
      "type": "h2",
      "content": "What should you say when you ask?"
    },
    {
      "type": "p",
      "content": "Keep it short and personal. Here is a text message you can adapt."
    },
    {
      "type": "tip",
      "content": "\"Hi Sarah, thanks again for having us out to fix the furnace today. If you have a minute, a quick Google review would really help other people in Leonardtown find us: [link]. Thank you! - Mike, [Your Business]\""
    },
    {
      "type": "ul",
      "content": [
        "Use their name and mention the specific job",
        "Say why it helps, which is true and makes people more willing",
        "Include the direct link, never \"search for us on Google\"",
        "Sign it from the person who did the work, not from the company"
      ]
    },
    {
      "type": "p",
      "content": "You can suggest customers mention what you did and where, such as the service and their town. Do not tell them what to write or what rating to give."
    },
    {
      "type": "h2",
      "content": "What are the rules for asking for reviews?"
    },
    {
      "type": "p",
      "content": "Google's policies and US federal rules both apply, and breaking them can get reviews removed or your profile restricted."
    },
    {
      "type": "ul",
      "content": [
        "No incentives. Google does not allow discounts, gifts, free services, prize draws or payment in exchange for reviews",
        "No review gating. Do not ask only happy customers, or send people to a survey first and only show the Google link to those who score you highly",
        "No pressure on the spot. Google does not allow requiring or pressuring customers to review while on your premises, or giving staff review quotas",
        "No reviews from employees, family members or anyone with a conflict of interest",
        "No fake or purchased reviews. Since October 21, 2024, the FTC rule on reviews makes buying fake reviews a violation that can bring civil penalties"
      ]
    },
    {
      "type": "p",
      "content": "Asking every customer, happy or not, is both the rule and the right strategy. A profile with a few honest four-star reviews mixed in looks more believable than a wall of perfect scores."
    },
    {
      "type": "h2",
      "content": "How do you make asking a habit?"
    },
    {
      "type": "ul",
      "content": [
        "Add the review request to your job completion or checkout process, so it happens every time",
        "Send it automatically from your booking, invoicing or CRM software where possible",
        "Put the QR code on invoices, receipts, business cards and the counter",
        "Add the link to your email signature and follow-up emails",
        "Track reviews per month, not just the total, and look at it in team meetings"
      ]
    },
    {
      "type": "p",
      "content": "A business that gets four or five reviews every month, year after year, ends up far ahead of one that ran a big push once. Recency matters to customers, and it is one of the things to compare against competitors in a [local SEO audit](/blog/local-seo-audit)."
    },
    {
      "type": "h2",
      "content": "How do you get more Google reviews from past customers?"
    },
    {
      "type": "p",
      "content": "The quickest way to get more Google reviews without waiting for new jobs is to ask the customers you already have. Send one personal email to customers from the last year or so, thanking them for their business and including the review link. Keep it to one request, not a sequence. Many of them would have left a review at the time if anyone had asked, and a short, sincere note often gets a response months later. Do not repeat it every month, which starts to feel like pressure."
    },
    {
      "type": "h2",
      "content": "What if customers say they cannot leave a review?"
    },
    {
      "type": "p",
      "content": "The most common reason is not being signed in to a Google account, or not having one. The direct link helps, because it prompts them to sign in and then opens the review box. For customers without a Google account, thank them anyway. Do not offer to post the review for them, which counts as a review you wrote, and never ask staff to leave reviews on customers' behalf."
    },
    {
      "type": "h2",
      "content": "Can you show your Google reviews on your website?"
    },
    {
      "type": "p",
      "content": "Yes, and it is worth doing. Quoting recent reviews on your service pages, with the reviewer's first name and town, gives visitors proof at the moment they are deciding. Be aware that Google does not show review star rich results for reviews a business publishes about itself on its own site, so do this for customers rather than for stars in search results."
    },
    {
      "type": "h2",
      "content": "Should you reply to every review?"
    },
    {
      "type": "p",
      "content": "Yes. Replies show future customers that someone is paying attention, and a thoughtful reply to a negative review often reassures readers more than the review itself worries them. Our guide on [how to respond to Google reviews](/blog/how-to-respond-to-google-reviews) has examples for both."
    },
    {
      "type": "p",
      "content": "If a review is fake rather than just negative, the process is different. See [how to remove fake Google reviews](/blog/how-to-remove-fake-google-reviews)."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "To get more Google reviews, ask every customer at the moment they are happiest, send the direct review link the same day, and make the request part of your routine. Never pay for reviews, filter who you ask, or tell people what to write. For help building a review system into your profile and website, see our [Google Maps SEO](/services/google-business-profile-optimization) service."
    }
  ],
  // Supports /services/link-building-digital-pr. Target: "link reclamation"
  // (2,400, KD 17), plus "unlinked brand mentions" (320, KD 23) and "how to
  // find unlinked brand mentions" (90, KD 21).
  //
  // broken-link-building covers replacing other sites' dead links with your
  // content. This post covers recovering links that already belong to you:
  // lost links, links to your own 404s, migration losses and unlinked
  // mentions. link-building-strategies-2026 has a one-paragraph mention of
  // unlinked mentions and now links here.
  "link-reclamation": [
    {
      "type": "p",
      "content": "Link reclamation is the cheapest link building there is. You are not asking anyone to link to you for the first time. You are recovering links you already earned and lost, or that people meant to give you and never did."
    },
    {
      "type": "p",
      "content": "Most sites have more of these than they realize: links pointing at pages that no longer exist, links lost in a redesign, and articles that mention the business by name without linking. This guide covers how to find each kind and how to fix it, starting with the ones you can fix without contacting anyone."
    },
    {
      "type": "h2",
      "content": "What is link reclamation?"
    },
    {
      "type": "p",
      "content": "Link reclamation is the process of finding links to your website that are broken, lost or missing, and getting them working again. It differs from [broken link building](/blog/broken-link-building), where you find dead links on other sites that pointed to someone else and offer your page as a replacement. Reclamation only deals with links that should already be yours."
    },
    {
      "type": "h2",
      "content": "What kinds of links can you reclaim?"
    },
    {
      "type": "table",
      "content": [
        ["Type", "What happened", "Who fixes it"],
        ["Links to your 404 pages", "Someone links to a page you deleted or moved without a redirect", "You, with a redirect"],
        ["Migration losses", "A redesign, domain change or move to HTTPS broke old URLs", "You, with redirects"],
        ["Unlinked brand mentions", "A site names your business but does not link", "The site owner, after you ask"],
        ["Lost links", "A page that used to link to you removed the link or the page", "The site owner, sometimes"],
        ["Uncredited images or data", "Someone used your photo, chart or research without credit", "The site owner, after you ask"]
      ]
    },
    {
      "type": "p",
      "content": "The first two are entirely in your control and usually recover the most value, so do them first."
    },
    {
      "type": "h2",
      "content": "How do you find links pointing at your 404 pages?"
    },
    {
      "type": "p",
      "content": "In a backlink tool such as Ahrefs, Semrush or Moz, look for a report of your pages that return a 404 error and still have links pointing at them. Ahrefs calls it Best by links, filtered to 404. Sort by the number of linking websites, and you have a priority list."
    },
    {
      "type": "p",
      "content": "You can do a free version with Google Search Console. The Pages report lists URLs returning 404, and the Links report shows your most linked pages. Any URL that appears in both is a reclaimable link."
    },
    {
      "type": "p",
      "content": "The fix is a 301 redirect from the dead URL to the closest live page on the same topic. Not to the home page by default. A link to an old article about kitchen remodeling should land on your current kitchen remodeling page, because a redirect to an unrelated page is treated much like a dead end."
    },
    {
      "type": "h2",
      "content": "How do you recover links lost in a redesign?"
    },
    {
      "type": "p",
      "content": "Redesigns are where most sites lose links without noticing. The new site launches with cleaner URLs, the old ones stop working, and every link pointing at them breaks at once."
    },
    {
      "type": "ul",
      "content": [
        "Find your old URLs: an old sitemap, a crawl backup, the Wayback Machine or your analytics landing page report from before the change",
        "Check each old URL against the live site and list any that now return a 404",
        "Map each one to its closest equivalent page and add a 301 redirect",
        "Check that the redirects go straight to the final page, not through a chain of two or three redirects",
        "Confirm that HTTP and non-www versions of your domain redirect to the version you use"
      ]
    },
    {
      "type": "tip",
      "content": "If you are planning a redesign, build the redirect map before launch, not after. Recovering links later works, but traffic and rankings can dip in the meantime."
    },
    {
      "type": "h2",
      "content": "How do you find unlinked brand mentions?"
    },
    {
      "type": "p",
      "content": "Unlinked brand mentions are pages that name your business, product or people without linking to you. They are the best outreach targets there are, because the writer already knows who you are and chose to mention you."
    },
    {
      "type": "ul",
      "content": [
        "Search Google for your business name in quotes, excluding your own site: \"Your Business Name\" -site:yourdomain.com",
        "Add your town or industry to cut out unrelated results with similar names",
        "Search for your founder's or staff names alongside the business name",
        "Set up Google Alerts for your brand, so new mentions reach you as they are published",
        "Use the mentions or content explorer feature in a paid SEO tool, which can filter for pages that mention you but do not link"
      ]
    },
    {
      "type": "p",
      "content": "Open each result and check whether it links. Keep a sheet with the URL, the site, the context of the mention and the contact person."
    },
    {
      "type": "h2",
      "content": "Which unlinked mentions are worth chasing?"
    },
    {
      "type": "table",
      "content": [
        ["Worth asking", "Skip it"],
        ["Local news, industry blogs and partner sites", "Scraper sites and spammy directories"],
        ["Recent articles, from the last year or so", "Pages that are years old and clearly unmaintained"],
        ["Positive or neutral mentions", "Complaints or negative reviews"],
        ["Pages that link to other businesses they mention", "Sites with a stated policy of not linking out"]
      ]
    },
    {
      "type": "h2",
      "content": "What should you say when you ask for the link?"
    },
    {
      "type": "p",
      "content": "Keep it short and make it easy. The writer did you a favor by mentioning you, so thank them first and ask second."
    },
    {
      "type": "ul",
      "content": [
        "Thank them for the specific mention and say where it appeared",
        "Suggest the exact page to link to, which is often not your home page",
        "Explain in one sentence why the link helps their reader, such as letting them find the service mentioned",
        "Offer something useful if it fits, such as a photo, a quote or updated information",
        "Send one follow-up after a week, then let it go"
      ]
    },
    {
      "type": "p",
      "content": "Unlinked brand mentions convert to links far more often than cold outreach, because you are asking for a small edit to something the writer already decided to publish."
    },
    {
      "type": "h2",
      "content": "What about links you lost completely?"
    },
    {
      "type": "p",
      "content": "Backlink tools report lost links, but most are not worth chasing. Pages get deleted, sites close, and editors update old articles. Check the lost links report monthly and only act on the ones from strong, relevant sites. If a valuable page removed your link during an update, a polite note offering current information can bring it back. If a site closed, there is nothing to reclaim."
    },
    {
      "type": "p",
      "content": "Also check that a lost link is really lost. Sometimes the link still exists and the tool simply failed to recrawl it."
    },
    {
      "type": "h2",
      "content": "How often should you do link reclamation?"
    },
    {
      "type": "p",
      "content": "Do a full pass once, which usually takes a day or two for a small business site. After that, check for 404 pages with links monthly, review new brand mentions as alerts arrive, and repeat the full process after any redesign or URL change. It is maintenance, like checking your Search Console reports, rather than a campaign."
    },
    {
      "type": "p",
      "content": "Once the reclaimable links are back, new links are the next step. The [link building strategies that work in 2026](/blog/link-building-strategies-2026) cover where those come from, and most of them start with the same thing link reclamation relies on: being worth mentioning in the first place."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Link reclamation recovers authority you already earned: redirect the dead pages that still have links, fix what a redesign broke, and turn unlinked brand mentions into links with a short, friendly request. It comes before any new link building. Once it is done, see [how many backlinks you need to rank](/blog/how-many-backlinks-do-i-need) to set a target for the rest, or let our [link building services](/services/link-building-digital-pr) handle both."
    }
  ],
  // Supports /services/local-seo. Target: "service area business seo" (590,
  // KD 16), plus "service area business google" (90, KD 41).
  //
  // Google's rules are quoted from the Business Profile guidelines (support
  // answer 3038177), checked October 2026. google-business-profile-suspended
  // covers what happens when an address is shown wrongly; this post covers how
  // to set up and grow a service-area business correctly, and links there.
  // Building the area pages themselves is left to multiple-location-seo.
  "service-area-business-seo": [
    {
      "type": "p",
      "content": "Service area business SEO works differently from SEO for a shop or office. You do not have a storefront customers visit, so your address is hidden, your map pin is invisible, and Google has less to go on when deciding who is near the searcher."
    },
    {
      "type": "p",
      "content": "That does not put plumbers, cleaners, roofers or mobile mechanics at a disadvantage, but it does change what works. This guide covers Google's rules for service-area businesses, how to set the profile up, and the website and review work that makes up for having no storefront."
    },
    {
      "type": "h2",
      "content": "What is a service-area business?"
    },
    {
      "type": "p",
      "content": "A service-area business is one that serves customers at their location rather than at its own. Google treats it differently in three ways: the address is hidden on the Business Profile, the profile shows a service area instead, and the business cannot use a storefront address it does not actually operate from."
    },
    {
      "type": "p",
      "content": "Some businesses are both. An auto repair shop with a garage that also offers roadside help is what Google calls a hybrid. It can show its address and a service area, as long as the location is staffed and open to customers during its listed hours."
    },
    {
      "type": "h2",
      "content": "What are Google's rules for service-area businesses?"
    },
    {
      "type": "table",
      "content": [
        ["Rule", "What it means for you"],
        ["Hide the address if customers do not visit", "If you work from home or a yard customers never come to, the address must not show"],
        ["Service area within about 2 hours' drive", "Google says the area should not extend much farther than about two hours of driving time from your base"],
        ["No P.O. boxes or remote mailboxes", "The address you verify with has to be where the business is actually run"],
        ["No virtual offices unless staffed", "A rented address only counts if your staff work there during business hours"],
        ["One profile for one service area", "Separate profiles are only allowed where you have separate staffed locations"]
      ]
    },
    {
      "type": "p",
      "content": "Breaking these rules is the most common reason service businesses get suspended. If that has already happened to you, start with [why a Google Business Profile gets suspended](/blog/google-business-profile-suspended)."
    },
    {
      "type": "h2",
      "content": "How do you set up the profile properly?"
    },
    {
      "type": "ul",
      "content": [
        "Verify with your real business address, then turn off the option to show it to customers",
        "Add your service area as the cities, counties or ZIP codes you actually serve, not the whole state",
        "Choose the most specific primary category, using the [guide to Google Business Profile categories](/blog/google-business-profile-categories)",
        "List every service you offer in the Services section, with short descriptions",
        "Add photos of real jobs, your vehicles and your team, since customers cannot see a storefront",
        "Use a local phone number, the same one that appears on your website"
      ]
    },
    {
      "type": "p",
      "content": "The rest of the profile, from the description to photos and posts, is covered field by field in our [Google Business Profile optimization guide](/blog/google-business-profile-optimization-guide)."
    },
    {
      "type": "h2",
      "content": "Does setting a bigger service area help you rank in more places?"
    },
    {
      "type": "p",
      "content": "No. This is the most common misunderstanding about service area business SEO. The service area you set tells customers where you go. It does not make Google rank you in those places. Rankings still depend heavily on where your business is based, along with relevance and prominence."
    },
    {
      "type": "p",
      "content": "In practice, a service-area business usually ranks well in the map pack close to its base and much less well farther out. Setting a huge area does not change that, and listing towns you never visit can make the profile look less relevant, not more."
    },
    {
      "type": "h2",
      "content": "How do you get found outside your home town?"
    },
    {
      "type": "p",
      "content": "Through your website and organic search, not the map pack. Google's regular results are less tied to distance than the map pack is, so a strong page about your service in a specific town can rank there even when your profile does not."
    },
    {
      "type": "ul",
      "content": [
        "Create a page for each main town you serve, with real information about working there: jobs completed, local conditions, response times and reviews from customers in that area",
        "Avoid copying one page and swapping the town name, which gives Google dozens of near-identical pages and none worth ranking",
        "Link each town page from your service pages and your footer or service area page",
        "Earn links and mentions from that town: local news, sponsorships, community groups and suppliers there"
      ]
    },
    {
      "type": "p",
      "content": "How to plan and write those pages so each one earns its place is covered in our guide to [multiple location SEO and location pages](/blog/multiple-location-seo)."
    },
    {
      "type": "h2",
      "content": "Why do reviews matter more without a storefront?"
    },
    {
      "type": "p",
      "content": "Because a customer cannot walk past your premises, reviews do the job a shopfront would. They show you are real, active and trusted. Ask every satisfied customer, and ask them to mention the job and the town, such as \"replaced our water heater in Leonardtown.\" That gives both Google and the next customer a reason to connect you with that work in that place."
    },
    {
      "type": "p",
      "content": "Reply to every review, including the negative ones. For a business people only meet at their own front door, how you handle a complaint in public is part of the reputation."
    },
    {
      "type": "h2",
      "content": "What should a service-area business website include?"
    },
    {
      "type": "p",
      "content": "Your website has to do the reassuring a storefront would. Customers are letting you into their home or onto their property, so they look for proof that you are real, qualified and nearby."
    },
    {
      "type": "ul",
      "content": [
        "A page for each main service, explaining what is included, typical timing and what affects the price",
        "A service area page listing the towns and counties you cover, with a simple map",
        "License numbers, insurance and any trade memberships, stated plainly",
        "Photos of real jobs, ideally before and after, with the town named",
        "A tap-to-call number at the top of every page on mobile",
        "LocalBusiness structured data that lists your service area with the areaServed property, and leaves out the street address if it is hidden on your profile"
      ]
    },
    {
      "type": "p",
      "content": "These pages also give your Google Business Profile somewhere useful to send people. Link the profile to your home page or main service page, not a contact form, so a customer who clicks lands on proof rather than a request for their details."
    },
    {
      "type": "h2",
      "content": "Do listings on other sites still matter?"
    },
    {
      "type": "p",
      "content": "Yes, and they need care. Most directories ask for a street address. Where a site lets you hide it, do. Where it does not, decide once whether you will use your real address, and then keep your name, phone and that address identical everywhere. Mismatched details across sites are a bigger problem for businesses with no storefront to confirm them. Our guide to [NAP consistency](/blog/nap-consistency) covers how to check and fix this."
    },
    {
      "type": "h2",
      "content": "What mistakes hold service-area businesses back?"
    },
    {
      "type": "ul",
      "content": [
        "Showing a home address that customers do not visit",
        "Renting a virtual office address in a bigger town to rank there",
        "Adding a keyword or town to the business name on the profile",
        "Setting a service area far bigger than the business really covers",
        "Having one services page for everything, instead of a page for each main service",
        "Using a different phone number on the profile, the website and directories"
      ]
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Service area business SEO comes down to following Google's address rules exactly, describing your services and area honestly, and using your website and reviews to reach the towns your profile alone cannot. To see how your business compares with the competition right now, run a [local SEO audit](/blog/local-seo-audit), or talk to us about our [local SEO services](/services/local-seo) for service businesses in Southern Maryland and beyond."
    }
  ],
  // Supports /services/local-seo. Target: "nap consistency" (590, KD 17),
  // plus "nap citations" (1,900, KD 32), "what is nap in seo" (110, KD 45),
  // "what is nap in local seo" (90) and "what is nap syndication" (50, KD 8).
  // Headings and FAQs come from the Semrush Questions export for "nap
  // consistency".
  //
  // Many posts mention keeping name, address and phone identical in one line.
  // This is the full how-to. A later post on "local citations" (5,400) will
  // cover where to get listed; this one covers keeping existing listings
  // consistent. Aggregator names checked October 2026: Neustar Localeze now
  // trades as TransUnion Digital Business Profile.
  "nap-consistency": [
    {
      "type": "p",
      "content": "NAP consistency means your business name, address and phone number appear exactly the same everywhere they are listed online. It sounds like housekeeping, and it is, but it is housekeeping that decides whether Google, Apple Maps, Bing and AI assistants can confidently tell that every listing is the same business."
    },
    {
      "type": "p",
      "content": "This guide explains what NAP means in SEO, why consistency matters, how to check yours, and how to fix the listings that are wrong, including the ones that keep changing back."
    },
    {
      "type": "h2",
      "content": "What does NAP stand for in SEO?"
    },
    {
      "type": "p",
      "content": "NAP stands for name, address and phone number. In local SEO it refers to the set of details that identifies your business. Many people now add a W for website, since your URL is part of the same identity. A listing of your NAP on another site, such as a directory or review platform, is called a citation, and NAP citations are among the signals Google uses to confirm a business is real and where it says it is."
    },
    {
      "type": "h2",
      "content": "Why does NAP consistency matter?"
    },
    {
      "type": "p",
      "content": "Google, Apple, Bing and AI tools all build their picture of your business by comparing what different sources say. When the sources agree, they can trust the details. When they disagree, they have to guess."
    },
    {
      "type": "ul",
      "content": [
        "Search engines can be less confident showing you in local results when your details conflict",
        "Customers call old numbers and drive to old addresses",
        "AI assistants repeat whichever version of your details they found, right or wrong",
        "Duplicate listings appear when a directory cannot match new details to your existing entry"
      ]
    },
    {
      "type": "p",
      "content": "Be realistic about its weight. NAP consistency is not a ranking trick that lifts you above competitors on its own. It is a foundation. Inconsistent details hold a business back, and fixing them removes the drag."
    },
    {
      "type": "h2",
      "content": "What causes NAP inconsistencies?"
    },
    {
      "type": "p",
      "content": "Almost never carelessness. Most businesses end up with mismatched details because something about the business changed and the internet did not keep up."
    },
    {
      "type": "ul",
      "content": [
        "Moving premises, even down the street or into a new suite",
        "Changing phone numbers, or switching from a cell number to a business line",
        "Rebranding, or adding or dropping words like \"Inc.\" or \"& Sons\"",
        "Call tracking numbers added to some listings for advertising",
        "Staff or past agencies creating listings nobody kept a record of",
        "Directories copying old data from aggregators or other directories",
        "Suggested edits from the public changing your details on maps platforms"
      ]
    },
    {
      "type": "p",
      "content": "Knowing the cause tells you where to look. A business that moved in 2021 should search its old address first. One that has used three agencies should search for the old phone numbers each of them may have set up."
    },
    {
      "type": "h2",
      "content": "Does NAP consistency affect AI assistants?"
    },
    {
      "type": "p",
      "content": "Yes, and arguably more than it affects Google. ChatGPT, Gemini, Perplexity and Copilot answer questions about local businesses from what they can find across the web: your website, maps platforms, directories and reviews. When those sources disagree, an assistant may give a customer your old number or old address, or describe you vaguely because it cannot confirm the details. Consistent details are one of the simplest ways to make sure AI tools describe your business correctly."
    },
    {
      "type": "h2",
      "content": "What exactly has to match?"
    },
    {
      "type": "table",
      "content": [
        ["Detail", "Matters", "Does not matter much"],
        ["Business name", "The same legal or trading name everywhere, with no added keywords", "Ampersand versus \"and\" if you use it consistently"],
        ["Address", "Same street number, street, suite and ZIP code", "\"Street\" versus \"St.\", which systems usually treat as the same"],
        ["Phone", "One main local number used everywhere", "Formatting, such as dashes versus spaces"],
        ["Website", "The same URL, ideally your home page or location page", "A trailing slash"]
      ]
    },
    {
      "type": "p",
      "content": "Pick one format for each detail, ideally matching your Google Business Profile, write it down, and use it every time. The US Postal Service format is a sensible standard for the address, since many data providers use it."
    },
    {
      "type": "h2",
      "content": "How do you check your NAP consistency?"
    },
    {
      "type": "ul",
      "content": [
        "Write your correct NAP in one document. That is your master record",
        "Search your business name, your phone number and your old phone numbers separately in Google",
        "Search for any previous addresses or business names you have used",
        "Check the major platforms directly: Google Business Profile, Apple Business Connect, Bing Places, Yelp, Facebook and the Better Business Bureau",
        "Check the directories specific to your industry and town",
        "Record each listing in a sheet: site, URL, name, address, phone, correct or not"
      ]
    },
    {
      "type": "p",
      "content": "Searching your old phone number is the step most people skip and the one that finds the most problems. Every old listing still showing it is sending customers to a dead line. Paid citation tools can automate the scan, which saves time if you have moved more than once or run several locations."
    },
    {
      "type": "h2",
      "content": "How do you fix inconsistent listings?"
    },
    {
      "type": "p",
      "content": "Start with the sources other sites copy from, then work down."
    },
    {
      "type": "table",
      "content": [
        ["Order", "Where", "Why first"],
        ["1", "Google Business Profile and your website", "Everything else should match these"],
        ["2", "Apple Business Connect and Bing Places", "They feed Apple Maps, Siri, Bing and Microsoft Copilot"],
        ["3", "Data aggregators", "They pass business data on to many other directories"],
        ["4", "Major directories such as Yelp, Facebook and BBB", "High visibility to customers"],
        ["5", "Industry and local directories", "Smaller reach, but relevant"]
      ]
    },
    {
      "type": "p",
      "content": "Claim each listing where you can, so you control it, and update it to your master record. Where a listing is a duplicate, ask the platform to merge or remove it rather than leaving two versions live."
    },
    {
      "type": "h2",
      "content": "What is NAP syndication?"
    },
    {
      "type": "p",
      "content": "NAP syndication is how your business details spread from a few central data providers to many smaller directories, apps and navigation systems. In the US, the main providers are Data Axle, TransUnion Digital Business Profile, which was formerly Neustar Localeze, and Foursquare."
    },
    {
      "type": "p",
      "content": "Syndication explains a frustrating pattern: you fix a listing, and weeks later the old details come back. That usually means an aggregator still holds the old record and keeps sending it out. Correct it at the source, with the aggregator, and the copies downstream gradually follow."
    },
    {
      "type": "h2",
      "content": "Should your NAP be on your website?"
    },
    {
      "type": "p",
      "content": "Yes. Put your name, address and phone number in the footer of every page, in plain text rather than an image, and on your contact page. Add LocalBusiness structured data with the same details. If you are a service-area business with a hidden address, show your name, phone and service area instead, and keep the address off the site too. The [service area business SEO guide](/blog/service-area-business-seo) covers how to handle that."
    },
    {
      "type": "h2",
      "content": "How many directories do you need?"
    },
    {
      "type": "p",
      "content": "Fewer than most citation packages suggest. The core platforms, the main aggregators and the few directories your customers actually use cover most of the value. Hundreds of low-quality directory listings add little, and every extra listing is one more place your details can go out of date."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "NAP consistency is about having one version of your business details and making every listing match it, starting with Google and the sources other sites copy from. It is the groundwork that the rest of local SEO, and increasingly AI visibility, is built on. A [local SEO audit](/blog/local-seo-audit) will show where yours stands, and our [local SEO services](/services/local-seo) include a full citation cleanup."
    }
  ],
  // Supports /services/local-seo. Target: "multiple location seo" (880, KD
  // 15), plus "location pages" (390, KD 21), "location landing pages" (170,
  // KD 32) and "city pages seo" (50, KD 6).
  //
  // keyword-clustering-topical-authority mentions location pages in two
  // sentences. This post is the full method. service-area-business-seo links
  // here for building town pages, so the page-building detail lives only here.
  "multiple-location-seo": [
    {
      "type": "p",
      "content": "Multiple location SEO is about one problem: getting each of your locations found by people near it, without your website turning into dozens of nearly identical pages that Google ignores. Most businesses with several branches get one half right. They either build every location page from a template, or they skip location pages altogether."
    },
    {
      "type": "p",
      "content": "This guide covers how to structure a multi-location site, what each location page needs, how to handle Google Business Profiles for each branch, and how to keep it all manageable as you grow."
    },
    {
      "type": "h2",
      "content": "What is multiple location SEO?"
    },
    {
      "type": "p",
      "content": "Multiple location SEO is local SEO for a business with more than one physical location, such as a dental group, a franchise or a contractor with several branches. Each location needs its own Google Business Profile, its own page on the website, and its own local reputation, while the brand stays consistent across all of them."
    },
    {
      "type": "h2",
      "content": "How should a multi-location website be structured?"
    },
    {
      "type": "p",
      "content": "Give every location one dedicated page, grouped under a single locations hub."
    },
    {
      "type": "table",
      "content": [
        ["Page", "Example URL", "Purpose"],
        ["Locations hub", "/locations", "Lists every location with a link to each"],
        ["Location page", "/locations/annapolis", "Everything about that branch"],
        ["Service in a location", "/locations/annapolis/teeth-whitening", "Only where demand justifies it"]
      ]
    },
    {
      "type": "p",
      "content": "Keep URLs short and predictable. Avoid subdomains for each location, and avoid building separate websites for each branch, which splits your authority across several sites that each have to earn links on their own."
    },
    {
      "type": "h2",
      "content": "What should a location page include?"
    },
    {
      "type": "ul",
      "content": [
        "The location's exact name, address and phone number, matching its Google Business Profile",
        "Opening hours, including holiday changes",
        "An embedded map and directions from nearby landmarks or main roads",
        "The services offered at that location, which may differ from other branches",
        "Photos of that location, its team and its work",
        "Reviews from customers of that location",
        "Parking, accessibility and anything a first-time visitor needs to know",
        "LocalBusiness structured data for that location"
      ]
    },
    {
      "type": "p",
      "content": "That list is the minimum. What makes a location page rank is the part no other branch could have: the local team, the local projects, the local questions. A dental office near a university might answer questions about student insurance. A roofer's coastal branch might explain storm damage claims. That is the difference between a location page and a city page with the name swapped."
    },
    {
      "type": "h2",
      "content": "Why do templated city pages fail?"
    },
    {
      "type": "p",
      "content": "Because they offer nothing new. A site with 40 city pages that share the same paragraphs, with only the town name changed, is publishing one page 40 times. Google's spam policies describe this pattern, pages created to rank for specific places that funnel users to the same content, as doorway pages. At best they get ignored. At worst they drag down how Google sees the whole site."
    },
    {
      "type": "p",
      "content": "A useful test: if you deleted the town name from the page, could a reader tell which location it describes? If not, the page needs real local content before it goes live."
    },
    {
      "type": "h2",
      "content": "How do you get unique content for every location?"
    },
    {
      "type": "p",
      "content": "Ask the people who work there. Writing ten location pages from a head office desk produces ten versions of the same page. A short questionnaire sent to each branch manager produces ten different ones."
    },
    {
      "type": "ul",
      "content": [
        "What do customers at this location ask most often that other branches do not hear?",
        "Which neighborhoods, landmarks or businesses are nearby, and how do people usually get here?",
        "What jobs or projects has this team done recently that they are proud of?",
        "Who works here, and how long have they been with the business?",
        "Does this location offer anything the others do not, or have different hours or services?",
        "Which recent reviews mention this location by name?"
      ]
    },
    {
      "type": "p",
      "content": "The answers become the page. They also keep it fresh, because the same questions asked again in six months will produce new projects, new reviews and new team members worth adding."
    },
    {
      "type": "h2",
      "content": "How should location pages link to each other?"
    },
    {
      "type": "p",
      "content": "Through the locations hub, and sparingly between neighbors. Link every location page from the hub, link the hub from your main navigation or footer, and link each location page to its own service pages. Where two branches are close, a short line such as \"Also near you: our Bowie office\" helps customers and connects the pages naturally. Avoid a footer listing every town on every page, which adds the same block of links sitewide and tells Google little."
    },
    {
      "type": "h2",
      "content": "How do you handle Google Business Profiles for each location?"
    },
    {
      "type": "ul",
      "content": [
        "Create one profile per real, staffed location that serves customers in person",
        "Use the same brand name on every profile, without adding the town or keywords",
        "Link each profile to its own location page, not the home page",
        "Give each location its own local phone number",
        "Manage them together in a business group, so access and updates stay in one place",
        "Ask each location's customers for reviews on that location's profile"
      ]
    },
    {
      "type": "p",
      "content": "Linking each profile to its own page is one of the most common gaps we find. When every profile points to the home page, Google loses the clearest connection between each branch and the content about it. Choosing categories per location matters too, since branches may not offer the same services. See [how Google Business Profile categories work](/blog/google-business-profile-categories)."
    },
    {
      "type": "h2",
      "content": "What about businesses that travel to customers?"
    },
    {
      "type": "p",
      "content": "If you have one base and serve several towns, you are a service-area business, not a multi-location one, and Google does not allow separate profiles for each town. You can still create town pages on your website, held to the same standard of real local content. The [service area business SEO guide](/blog/service-area-business-seo) covers how the rules differ."
    },
    {
      "type": "h2",
      "content": "How do you keep details consistent across many locations?"
    },
    {
      "type": "p",
      "content": "With one master record per location, kept by one person. Every branch's name, address, phone, hours and website link should live in a single sheet, and every listing, profile and page should be updated from it. When a branch moves or changes its number, update the sheet first and everything else from there. Inconsistent details multiply fast across many locations. Our guide to [NAP consistency](/blog/nap-consistency) covers how to audit and fix them."
    },
    {
      "type": "h2",
      "content": "How do you measure multiple location SEO?"
    },
    {
      "type": "table",
      "content": [
        ["Measure", "Where to find it"],
        ["Map pack rankings per location", "A grid rank tracker, checked from around each branch"],
        ["Profile calls, direction requests and clicks", "Each location's Google Business Profile performance view"],
        ["Organic traffic to each location page", "Search Console, filtered by page"],
        ["Reviews per location per month", "Each profile, or a review management tool"]
      ]
    },
    {
      "type": "p",
      "content": "Compare locations against each other. A branch that lags the rest usually has a specific gap, such as fewer reviews, a thinner page or a profile in the wrong category, and a [local SEO audit](/blog/local-seo-audit) run on that branch will find it."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Multiple location SEO works when each location has a real page, a profile linked to that page, consistent details and its own reviews, all under one brand and one website. Location pages earn rankings by saying things only that location could say. For help planning or fixing a multi-location setup, see our [local SEO services](/services/local-seo)."
    }
  ],
  // Supports /services/ai-visibility-optimization. Target: "chatgpt brand
  // mentions" (480, KD 20), plus "ai brand monitoring" (1,000, KD 38),
  // "track brand mentions in chatgpt" (170, KD 10) and "perplexity brand
  // monitoring" (110, KD 10).
  //
  // what-is-ai-visibility has a one-answer FAQ on checking ChatGPT. This post
  // is the full tracking method: prompt sets, cadence, what to record, and
  // where tools fit. No tool is ranked, and no prices are given, because the
  // market changes monthly.
  "chatgpt-brand-mentions": [
    {
      "type": "p",
      "content": "ChatGPT brand mentions are now something you can measure, even though ChatGPT does not report them to you. When a customer asks it to recommend a business like yours, it either names you or it does not, and that answer is shaping decisions you never see in your analytics."
    },
    {
      "type": "p",
      "content": "This guide shows how to track whether ChatGPT, Gemini, Perplexity and Google's AI Overviews mention your brand, what to record, how to read the results without fooling yourself, and when a paid AI brand monitoring tool is worth it."
    },
    {
      "type": "h2",
      "content": "Why is tracking AI brand mentions hard?"
    },
    {
      "type": "p",
      "content": "Three reasons. There is no equivalent of Search Console for ChatGPT, so nobody hands you a report. Answers change between sessions, users and days, so one check proves little. And the same question asked in slightly different words can produce a different list of businesses."
    },
    {
      "type": "p",
      "content": "None of that makes it impossible. It means you track a sample, the same way a poll measures opinion, and look for patterns over time rather than reacting to a single answer."
    },
    {
      "type": "h2",
      "content": "How do you track brand mentions in ChatGPT by hand?"
    },
    {
      "type": "p",
      "content": "Start with a fixed list of prompts, and ask them the same way every month."
    },
    {
      "type": "ul",
      "content": [
        "Write 10 to 20 prompts a real customer would type, such as \"best roofer in Lexington Park\" or \"who should I hire for local SEO in Maryland\"",
        "Mix recommendation prompts, comparison prompts that name a competitor, and questions about a problem you solve",
        "Include two or three prompts that use your brand name, such as \"is Your Business Name any good\", to check what the AI says about you",
        "Run each prompt in a fresh chat, ideally logged out or in a temporary chat, so past conversations do not shape the answer",
        "Ask each prompt in ChatGPT, Gemini, Perplexity and Google, since each draws on different sources"
      ]
    },
    {
      "type": "h2",
      "content": "What should you record each time?"
    },
    {
      "type": "table",
      "content": [
        ["Field", "Why it matters"],
        ["Mentioned: yes or no", "The core measure, tracked as a share of prompts"],
        ["Position in the list", "First named is worth far more than fifth"],
        ["How you are described", "Wrong services, old details or a weak description need fixing"],
        ["Competitors named", "Shows who the AI sees as your alternatives"],
        ["Sources cited", "Perplexity, ChatGPT search and AI Overviews show links, which tells you where the answer came from"],
        ["Date and platform", "So you can compare like with like"]
      ]
    },
    {
      "type": "p",
      "content": "After a few months, the useful number is your mention rate: the share of prompts, across platforms, where you are named. That trend tells you more than any single answer."
    },
    {
      "type": "h2",
      "content": "What does a good prompt set look like?"
    },
    {
      "type": "p",
      "content": "Here is an illustrative set for a family dental practice in Annapolis. Swap in your own services and towns."
    },
    {
      "type": "table",
      "content": [
        ["Type", "Example prompt"],
        ["Recommendation", "Who is the best family dentist in Annapolis?"],
        ["Need-based", "I need a dentist in Annapolis who sees kids and takes weekend appointments"],
        ["Problem", "My tooth cracked and I am in Annapolis, where can I get seen today?"],
        ["Comparison", "Is [Competitor Practice] or [Your Practice] better for families?"],
        ["Brand", "What do people say about [Your Practice] in Annapolis?"],
        ["Brand facts", "What are [Your Practice]'s opening hours and does it take my insurance?"]
      ]
    },
    {
      "type": "p",
      "content": "The brand facts prompts are the quickest win. If ChatGPT brand mentions of your business carry the wrong hours, an old address or services you stopped offering, that points straight to the listings and pages that need correcting."
    },
    {
      "type": "h2",
      "content": "How often should you check?"
    },
    {
      "type": "p",
      "content": "Monthly is enough for most businesses, on the same day each month. Check more often for a few weeks after a big change, such as a rebrand, a new location or a press campaign, to see how quickly AI answers pick it up. Answers that draw on live web search, as Perplexity, ChatGPT search and AI Overviews do, can change within weeks. Answers from a model's built-in knowledge change far more slowly."
    },
    {
      "type": "h2",
      "content": "How do you read the results without fooling yourself?"
    },
    {
      "type": "ul",
      "content": [
        "Do not judge from one run. Repeat important prompts two or three times and record the majority result",
        "Do not compare months where you changed the prompts. Keep the set fixed and add new prompts as a separate group",
        "Separate brand prompts from discovery prompts. Being described well when someone names you is different from being recommended when they do not",
        "Watch the sources. If every answer cites the same directory or article, that page matters more to your AI visibility than your own website"
      ]
    },
    {
      "type": "h2",
      "content": "Where else can you see AI mentions?"
    },
    {
      "type": "p",
      "content": "Check your analytics for referral traffic from chatgpt.com, perplexity.ai, gemini.google.com and copilot.microsoft.com. When ChatGPT links to a site, it often adds utm_source=chatgpt.com to the link, which makes those visits easy to separate. Rising AI referrals are a direct sign you are being recommended, even though they will not show every mention."
    },
    {
      "type": "p",
      "content": "Google's AI Overviews and AI Mode appear inside ordinary Google results, and their clicks are counted in Search Console's web performance data rather than in a separate report."
    },
    {
      "type": "h2",
      "content": "When is an AI brand monitoring tool worth paying for?"
    },
    {
      "type": "p",
      "content": "Manual tracking works well up to around 20 prompts a month. Beyond that, or if you need daily data, competitor share of voice or several brands, an AI brand monitoring tool saves real time. Dedicated trackers such as Otterly.ai and Peec AI run your prompts automatically across platforms, and the big SEO suites, including Semrush and Ahrefs, now include AI visibility reports."
    },
    {
      "type": "table",
      "content": [
        ["Manual tracking is enough when", "A tool is worth it when"],
        ["You serve one town or region", "You compete nationally or in many markets"],
        ["You track 20 prompts or fewer", "You need hundreds of prompts tracked"],
        ["Monthly checks are enough", "You want daily or weekly trends"],
        ["You only watch your own brand", "You need competitor share of voice"]
      ]
    },
    {
      "type": "p",
      "content": "Whichever you choose, check how a tool collects answers. Some query the platforms' APIs, which can answer differently from the apps customers use. Perplexity brand monitoring is the easiest to verify by hand, since every answer shows its sources."
    },
    {
      "type": "h2",
      "content": "What do you do when ChatGPT does not mention you?"
    },
    {
      "type": "p",
      "content": "Look at what it says instead, and where that came from. AI tools recommend businesses that are described clearly and consistently across sources they trust: your website, your Google Business Profile, directories, reviews and mentions in articles. Our guide to [what AI visibility is and how to fix it](/blog/what-is-ai-visibility) covers the causes, and [how local businesses get found in AI search](/blog/how-local-businesses-get-found-in-ai-search) covers the local version. Earning mentions in publications, for example through [HARO alternatives](/blog/haro-alternatives), adds the third-party sources these tools draw on."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Tracking ChatGPT brand mentions means asking a fixed set of real customer prompts across ChatGPT, Gemini, Perplexity and Google every month, recording who gets named and why, and watching the trend. Start by hand, and move to a monitoring tool when the prompt list outgrows a spreadsheet. If you would rather have the tracking and the fixes handled together, that is the core of our [AI visibility optimization](/services/ai-visibility-optimization) work."
    }
  ],
  // Supports /services/website-seo-audit. Target: "seo audit report" (2,900,
  // KD 6 in Semrush US).
  //
  // Checked against how-much-does-an-seo-audit-cost before writing: that post
  // lists the areas a report should cover and the red flags of a tool export.
  // This one covers the structure of the document itself, how a single
  // finding should be written, and how to turn the report into a plan. It
  // links to the cost post for the coverage list rather than repeating it.
  "seo-audit-report": [
    {
      "type": "p",
      "content": "An SEO audit report is only as good as the decisions it lets you make. Most reports run to dozens of pages, open with a score, and leave you with two hundred warnings and no idea which five to fix this month."
    },
    {
      "type": "p",
      "content": "This guide shows what a useful report looks like section by section, how each finding should be written, and how to turn the whole thing into a 90-day plan. If you are still deciding which kind of audit to buy and what it should cover, start with [what an SEO audit costs and includes](/blog/how-much-does-an-seo-audit-cost)."
    },
    {
      "type": "h2",
      "content": "What is an SEO audit report?"
    },
    {
      "type": "p",
      "content": "An SEO audit report is the written record of a website review. It explains what is stopping the site from ranking, which pages are affected, how much each problem matters, and what to do about it, in order. The crawl data is the raw material. The report is the judgment applied to it."
    },
    {
      "type": "p",
      "content": "That distinction is why two reports built from the same crawl can be worth very different amounts. One lists what the tool flagged. The other tells you which of those flags are costing you customers."
    },
    {
      "type": "h2",
      "content": "What are the sections of a good SEO audit report?"
    },
    {
      "type": "p",
      "content": "Five sections, in this order. If a report you have been handed is missing one, that tells you where to push back."
    },
    {
      "type": "table",
      "content": [
        ["Section", "What it should contain", "Who reads it"],
        ["1. Summary", "One page: the three problems that matter most, which pages they affect, and what fixing them should change", "Owner or manager"],
        ["2. Scope and data", "Pages crawled, crawl date, tools used, and whether Search Console and analytics data were included", "Anyone checking the findings"],
        ["3. Findings", "Each issue with evidence, affected pages, impact and fix, grouped by area", "Whoever does the work"],
        ["4. Action plan", "The findings ranked by impact and effort, with an owner and a rough timeline for each", "Owner and the person fixing"],
        ["5. Appendix", "Raw exports, full URL lists and screenshots, kept out of the main report", "Developer or SEO"]
      ]
    },
    {
      "type": "p",
      "content": "The summary is the section most often skipped and the one most often read. If the person who signs off on the budget cannot understand page one, the rest of the report rarely gets acted on."
    },
    {
      "type": "p",
      "content": "The scope section matters for a different reason. A report built without Search Console access is describing what a crawler saw, not what Google actually did with your pages. Both are useful, but you should know which one you are reading."
    },
    {
      "type": "h2",
      "content": "How should each finding be written?"
    },
    {
      "type": "p",
      "content": "A finding is useful when someone could act on it without calling the person who wrote it. That takes seven parts."
    },
    {
      "type": "ul",
      "content": [
        "The issue, in plain words",
        "The evidence: the data or screenshot that shows it",
        "The affected pages, listed or linked, not just counted",
        "Why it matters for this business specifically",
        "The fix, specific enough to hand to a developer",
        "The effort: hours, days or a project",
        "The owner: you, your developer, your content writer or the agency"
      ]
    },
    {
      "type": "p",
      "content": "Here is the difference in practice, using an example of the kind we see often on service business sites."
    },
    {
      "type": "table",
      "content": [
        ["", "Weak finding", "Useful finding"],
        ["Issue", "132 pages have duplicate meta descriptions", "Your 12 service pages share one meta description, so Google often writes its own snippet for them"],
        ["Evidence", "Tool warning count", "Crawl export plus three live search results showing the rewritten snippets"],
        ["Why it matters", "Not stated", "These are the pages that generate calls. Generic snippets lower the chance a searcher picks you"],
        ["Fix", "Add unique meta descriptions", "One description per service page, under 155 characters, naming the service and the area served. Drafts are in the appendix"],
        ["Effort and owner", "Not stated", "Two hours, content writer"]
      ]
    },
    {
      "type": "p",
      "content": "Notice that the useful version ignores most of the 132 pages. Blog tag archives and old event pages with duplicate descriptions do not matter. Saying so is part of the job."
    },
    {
      "type": "h2",
      "content": "How do you prioritize the findings?"
    },
    {
      "type": "p",
      "content": "By impact and effort, and impact should be judged against the pages that bring in business, not against the whole site. A good report sorts every finding into one of four groups."
    },
    {
      "type": "table",
      "content": [
        ["Group", "Impact", "Effort", "What to do"],
        ["Fix now", "High", "Low", "This month. Usually indexing blocks, broken redirects and weak titles on key pages"],
        ["Plan", "High", "High", "Schedule it. Site structure changes, new service pages, content rewrites"],
        ["Batch", "Low", "Low", "Group them and clear them in one session"],
        ["Skip", "Low", "High", "Leave them, and say why in the report"]
      ]
    },
    {
      "type": "tip",
      "content": "Anything that stops Google from crawling or indexing an important page goes to the top regardless of effort. Nothing else in the report can work until that page is in the index."
    },
    {
      "type": "h2",
      "content": "What should you ask when someone hands you a report?"
    },
    {
      "type": "p",
      "content": "Five questions will tell you quickly whether the report was written for your business or for any business."
    },
    {
      "type": "ul",
      "content": [
        "If we could only fix three things this quarter, which three, and why those?",
        "Which of these findings affect the pages that bring in leads or sales?",
        "What data is each finding based on: a crawl, Search Console, analytics or manual review?",
        "Which findings can we safely ignore?",
        "How will we know in 90 days whether the fixes worked?"
      ]
    },
    {
      "type": "p",
      "content": "Clear answers to the first and fourth questions are the best sign you are dealing with someone who reviewed the site rather than exported it."
    },
    {
      "type": "h2",
      "content": "How do you turn an SEO audit report into a plan?"
    },
    {
      "type": "p",
      "content": "Split the action plan into three blocks and measure before you start, so you have something to compare against."
    },
    {
      "type": "table",
      "content": [
        ["Weeks", "Focus", "Typical work"],
        ["1 to 2", "Blockers", "Indexing problems, noindex tags on live pages, broken redirects, robots.txt errors"],
        ["3 to 6", "Pages that earn money", "Titles, headings, internal links and content on service and product pages"],
        ["7 to 12", "Growth", "Content gaps, local signals, links and AI visibility"]
      ]
    },
    {
      "type": "p",
      "content": "Before week one, save a Search Console export of clicks, impressions and average position for your key pages. At the end of week twelve, export the same view and recrawl the site. The report was worth what it cost if the important numbers moved and the critical findings are closed."
    },
    {
      "type": "p",
      "content": "If you want to run the technical checks yourself before paying anyone, the [technical SEO audit checklist](/blog/technical-seo-audit-checklist) walks through them in order."
    },
    {
      "type": "h2",
      "content": "A simple SEO audit report template"
    },
    {
      "type": "p",
      "content": "Whether you write the report yourself or brief an agency, this outline keeps it focused."
    },
    {
      "type": "ul",
      "content": [
        "Summary: top three problems, pages affected, expected result of fixing them",
        "Scope: site, crawl date, page count, tools, data sources",
        "Technical findings: crawling, indexing, redirects, speed, mobile",
        "On-page findings: titles, headings, keyword targeting, duplicate or competing pages",
        "Content findings: thin pages, gaps, outdated information",
        "Local and off-site findings: Google Business Profile, citations, backlinks",
        "AI visibility findings: crawler access, structured data, how AI tools describe you",
        "Action plan: every finding grouped as fix now, plan, batch or skip",
        "Appendix: exports and full URL lists"
      ]
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "A good SEO audit report reads like advice, not like a tool export. It names your pages, ranks the problems, says what to ignore, and ends with a plan someone can start on Monday. Our [SEO audit services](/services/website-seo-audit) are delivered in exactly this format, with every finding tied to the pages that matter for your business. To see where your site stands first, [run the free AI audit](https://audit.rizingmetrics.com)."
    }
  ],
  // Supports /services/local-seo, and links to /services/website-seo-audit.
  // Target: "local seo audit" (3,600, KD 11 in Semrush US).
  //
  // Checked against why-is-my-business-not-showing-up-on-google (diagnoses
  // total invisibility by cause) and how-to-rank-in-the-google-map-pack (the
  // ranking factors and fixes). This post is the audit procedure: measuring
  // rank across an area, benchmarking against the map pack competitors, and
  // scoring each area. It links to those two posts for the fixes.
  "local-seo-audit": [
    {
      "type": "p",
      "content": "A local SEO audit answers one question: why do the businesses above you in Google Maps rank there, and what would it take to pass them? Searching your own name and seeing yourself near the top tells you almost nothing, because Google ranks local results partly on where the searcher is standing."
    },
    {
      "type": "p",
      "content": "This guide is the procedure we follow, step by step, with a scorecard at the end. You can run it yourself in an afternoon. If your business does not show up anywhere at all, start with [why your business is not showing up on Google](/blog/why-is-my-business-not-showing-up-on-google) instead, because that is a different problem."
    },
    {
      "type": "h2",
      "content": "What is a local SEO audit?"
    },
    {
      "type": "p",
      "content": "A local SEO audit is a review of everything that affects how a business ranks in Google Maps, the map pack and location-based searches. It covers your Google Business Profile, reviews, listings on other sites, your website's local signals and local links, and compares each one against the businesses that currently outrank you."
    },
    {
      "type": "p",
      "content": "The comparison is the point. A profile with 40 reviews is strong in one town and weak in another. You only know which by looking at who you are up against."
    },
    {
      "type": "h2",
      "content": "What do you need before you start?"
    },
    {
      "type": "ul",
      "content": [
        "Access to your Google Business Profile and Google Search Console",
        "Five to ten searches customers actually use, such as \"roofer near me\" or \"emergency plumber Lexington Park\"",
        "The three businesses that appear most often in the map pack for those searches",
        "A spreadsheet with one column for you and one for each competitor"
      ]
    },
    {
      "type": "h2",
      "content": "Step 1: Measure where you actually rank"
    },
    {
      "type": "p",
      "content": "Check rankings from several points across your service area, not from your office. A business can sit first for searches made a mile away and not appear at all for the same search made ten miles out. That spread is normal, and it is the thing you are trying to improve."
    },
    {
      "type": "p",
      "content": "Grid rank trackers do this automatically by plotting your position for one keyword across a map. If you do not have one, search from a private browser window with the location set in the query, such as \"dentist in Prince Frederick\", for each town you serve, and record the results. It is rougher, but it shows the pattern."
    },
    {
      "type": "h2",
      "content": "Step 2: Audit your Google Business Profile against the top three"
    },
    {
      "type": "p",
      "content": "Fill in the same fields for your profile and each competitor's. The gaps usually jump out within ten minutes. How to fix each field is covered in our [Google Business Profile optimization guide](/blog/google-business-profile-optimization-guide)."
    },
    {
      "type": "table",
      "content": [
        ["Field", "What to check"],
        ["Primary category", "Is it the most specific one available, and does it match what the top results use?"],
        ["Secondary categories", "Are there relevant ones you have not added?"],
        ["Services", "Is every service you sell listed, in the words customers use?"],
        ["Business description", "Does it say what you do and where, without keyword stuffing?"],
        ["Photos", "Recent, real photos of your work, team and premises, compared with competitors"],
        ["Hours", "Accurate, including holiday hours"],
        ["Website link", "Does it point to the most relevant page, and does that page load fast on a phone?"]
      ]
    },
    {
      "type": "p",
      "content": "Categories are where most of the ranking difference hides. If two competitors outranking you share a primary category you are not using, that is the first thing to test. [How Google Business Profile categories work](/blog/google-business-profile-categories) covers how to choose them."
    },
    {
      "type": "h2",
      "content": "Step 3: Compare your reviews"
    },
    {
      "type": "p",
      "content": "Total count is only one of five numbers worth recording. The others often explain more."
    },
    {
      "type": "table",
      "content": [
        ["Measure", "Why it matters"],
        ["Total reviews", "The baseline people notice first"],
        ["Average rating", "A rating clearly below the businesses next to you is the first thing a customer compares"],
        ["Reviews in the last 90 days", "Shows the business is active now, not three years ago"],
        ["Share of reviews answered", "Signals that someone is paying attention"],
        ["Services mentioned in reviews", "Reviews that name the job done help you show up for that service"]
      ]
    },
    {
      "type": "p",
      "content": "A competitor with fewer reviews but a steady stream of recent ones is often harder to beat than one with a big, stale total. If your replies are thin or missing, [how to respond to Google reviews](/blog/how-to-respond-to-google-reviews) has examples for good and bad ones."
    },
    {
      "type": "h2",
      "content": "Step 4: Check your listings on other sites"
    },
    {
      "type": "p",
      "content": "Search for your business name on the platforms that feed maps, voice assistants and AI tools, and note whether each listing exists and whether your name, address and phone number match your Google profile exactly."
    },
    {
      "type": "ul",
      "content": [
        "Apple Business Connect, which feeds Apple Maps and Siri",
        "Bing Places, which feeds Bing and Microsoft Copilot",
        "Yelp, Facebook and the Better Business Bureau",
        "The two or three directories specific to your industry"
      ]
    },
    {
      "type": "p",
      "content": "An old phone number on one directory will not sink you. The same wrong number repeated across a dozen sites will confuse anyone, or any system, trying to confirm who you are."
    },
    {
      "type": "h2",
      "content": "Step 5: Review your website's local signals"
    },
    {
      "type": "ul",
      "content": [
        "One page for each main service, rather than one page listing everything",
        "Clear mention of the towns or counties you serve, on pages that are actually useful to people there",
        "Name, address and phone in the footer, matching your profile",
        "LocalBusiness structured data with the same details",
        "A tap-to-call phone number on mobile",
        "Search Console showing your service pages indexed and getting impressions for local searches"
      ]
    },
    {
      "type": "h2",
      "content": "Step 6: Look at local links and mentions"
    },
    {
      "type": "p",
      "content": "Check which local sites link to each competitor: the chamber of commerce, local news, sponsorships, suppliers and community groups. These links are hard to fake, which is why they carry weight. Note each one a competitor has that you could realistically get too."
    },
    {
      "type": "h2",
      "content": "Step 7: Make sure you can measure the result"
    },
    {
      "type": "p",
      "content": "Add a UTM tag to the website link on your Google profile, such as ?utm_source=google&utm_medium=organic&utm_campaign=gbp, so visits from the profile show separately in analytics. Without it, those visits get mixed in with ordinary search traffic, and you cannot tell whether the profile work paid off."
    },
    {
      "type": "h2",
      "content": "Local SEO audit scorecard"
    },
    {
      "type": "table",
      "content": [
        ["Area", "Question", "Priority if it fails"],
        ["Rankings", "Do you appear in the top three across most of your service area?", "Measure only"],
        ["Profile", "Do your categories and services match or beat the top three?", "High"],
        ["Reviews", "Are your recent reviews keeping pace with competitors?", "High"],
        ["Listings", "Are your details identical on the main platforms?", "Medium"],
        ["Website", "Does each main service have its own indexed page?", "High"],
        ["Links", "Do you have at least some of the local links competitors have?", "Medium"],
        ["Tracking", "Can you see visits and calls from the profile?", "Fix now, it takes minutes"]
      ]
    },
    {
      "type": "p",
      "content": "Fix the profile and website gaps first, then reviews, then listings and links. For what each fix involves, see [how to rank in the Google map pack](/blog/how-to-rank-in-the-google-map-pack)."
    },
    {
      "type": "h2",
      "content": "What does a local SEO audit usually find?"
    },
    {
      "type": "p",
      "content": "For the small service businesses we audit in Southern Maryland, the same few gaps come up again and again: a primary category that is too broad, one services page trying to rank for everything, reviews that stopped coming in a year or two ago, and no listing at all on Apple Maps or Bing. None of these is hard to fix. They just stay invisible until someone lines your business up next to the three above it."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "A local SEO audit is a side-by-side comparison with the businesses beating you, run from where your customers are, not from your desk. Do it once properly and the priorities usually become obvious. If you would rather have it done for you, our [local SEO services in Maryland](/services/local-seo) start with this audit, and our [SEO audit services](/services/website-seo-audit) cover the rest of the site alongside it."
    }
  ],
  // Supports /services/answer-engine-optimization. Target: "faq schema"
  // (2,400, KD 22), plus "faq schema seo" (210) and "does faq schema still
  // work".
  //
  // Facts checked October 2026 against Google's FAQPage documentation
  // changelog: FAQ rich results limited to authoritative government and health
  // sites in 2023, no longer shown in Google Search from May 7, 2026, with the
  // report and Rich Results Test support removed in June 2026. The Bing
  // statement is Fabrice Canel at SMX Munich, March 2025, as reported by
  // Search Engine Land. No claim is made that the markup alone earns AI
  // citations, because nobody has shown that.
  "faq-schema": [
    {
      "type": "p",
      "content": "FAQ schema used to be one of the easiest wins in SEO. Add a few lines of markup, and your search result grew a set of expandable questions that pushed competitors down the page. That is over. Google stopped showing FAQ rich results entirely in May 2026."
    },
    {
      "type": "p",
      "content": "So is FAQ schema still worth adding? Sometimes, for different reasons than before. This guide covers what changed, what the markup still does, when to bother with it, and how to write the FAQ content itself, which now matters far more than the code around it."
    },
    {
      "type": "h2",
      "content": "What is FAQ schema?"
    },
    {
      "type": "p",
      "content": "FAQ schema is structured data, usually written in JSON-LD, that labels a list of questions and answers on a page. It uses the schema.org FAQPage type, with each pair marked as a Question and its acceptedAnswer. It tells machines \"this is a question, and this is its answer\", rather than leaving them to work it out from the layout."
    },
    {
      "type": "h2",
      "content": "What happened to FAQ rich results?"
    },
    {
      "type": "p",
      "content": "Google wound the feature down in two steps."
    },
    {
      "type": "table",
      "content": [
        ["When", "What changed"],
        ["2023", "Google limited FAQ rich results to well-known, authoritative government and health websites. Everyone else lost them"],
        ["May 7, 2026", "FAQ rich results stopped appearing in Google Search altogether, for every site"],
        ["June 2026", "Google removed the FAQ search appearance report, Rich Results Test support and the documentation"]
      ]
    },
    {
      "type": "p",
      "content": "If you added FAQ markup to win a bigger search listing, that reason no longer exists. If an SEO tool or plugin still flags missing FAQ schema as a problem, it is working from an outdated rulebook."
    },
    {
      "type": "h2",
      "content": "Does FAQ schema still do anything?"
    },
    {
      "type": "p",
      "content": "Less than it used to, but it is not dead code. Here is what is known, and what is only claimed."
    },
    {
      "type": "ul",
      "content": [
        "Bing: Microsoft's Fabrice Canel said in March 2025 that Bing uses schema markup to help its large language models understand content. That covers Bing search and Microsoft Copilot",
        "Google: FAQPage is still valid schema.org markup, and Google has said there is no need to remove it. It no longer produces a visible result, and Google has not said it uses it for AI Overviews",
        "ChatGPT, Perplexity and Gemini: there is no public confirmation either way. Anyone telling you FAQ schema gets you cited by ChatGPT is guessing"
      ]
    },
    {
      "type": "p",
      "content": "What is clear is that the questions and answers themselves, the visible text on the page, are what AI tools quote. A page with a well-written FAQ section and no markup is more useful than a page with perfect markup wrapped around vague answers."
    },
    {
      "type": "h2",
      "content": "Should you remove FAQ schema you already have?"
    },
    {
      "type": "p",
      "content": "No. It does no harm, it costs nothing to keep, and it may still help Bing and Copilot read the page. Remove it only where it is wrong: where the marked-up questions do not appear on the page, or where the same FAQ block is repeated across dozens of pages."
    },
    {
      "type": "h2",
      "content": "When is FAQ schema worth adding?"
    },
    {
      "type": "table",
      "content": [
        ["Worth adding", "Not worth it"],
        ["The page has a real FAQ section answering questions customers ask", "The questions exist only to fit keywords in"],
        ["Each answer is specific to that page", "The same five questions appear on every page of the site"],
        ["Your CMS or plugin generates it from the visible FAQ automatically", "Someone has to hand-code and maintain it separately"],
        ["The answers are factual and stable", "The answers are sales copy"]
      ]
    },
    {
      "type": "p",
      "content": "The pattern is simple. If maintaining the markup takes real effort, put that effort into the answers instead."
    },
    {
      "type": "h2",
      "content": "How do you add FAQ schema correctly?"
    },
    {
      "type": "p",
      "content": "If you do add it, the rules that applied before still describe good practice."
    },
    {
      "type": "ul",
      "content": [
        "Mark up only questions and answers that are visible on the page, word for word",
        "Use one FAQPage block per page, listing every question in it",
        "Keep advertising out of the answers",
        "Generate the markup from the same source as the visible FAQ, so the two cannot drift apart",
        "Validate it with the Schema Markup Validator at validator.schema.org, since Google's Rich Results Test no longer checks FAQ markup"
      ]
    },
    {
      "type": "p",
      "content": "The structure is short. Each entry in the mainEntity list is a Question with a name, which is the question text, and an acceptedAnswer, which is an Answer with a text property holding the answer."
    },
    {
      "type": "h2",
      "content": "How do you write FAQ answers that get quoted?"
    },
    {
      "type": "p",
      "content": "This is the part that still pays off, in Google's featured snippets, in AI answers and with readers."
    },
    {
      "type": "ul",
      "content": [
        "Answer in the first sentence. \"Yes, usually within two weeks\" beats a paragraph of context",
        "Make each answer stand alone, so it still makes sense when lifted out of the page",
        "Keep most answers between 40 and 80 words",
        "Use the question as customers phrase it, taken from calls, emails and the People Also Ask box",
        "Include one specific detail, a number, a time frame or a condition, that a generic answer would not have"
      ]
    },
    {
      "type": "p",
      "content": "The same principles drive [featured snippet optimization](/blog/featured-snippet-optimization), and they are a large part of why [AEO, SEO and GEO](/blog/aeo-vs-seo-vs-geo) overlap more than the acronyms suggest."
    },
    {
      "type": "h2",
      "content": "Where do you find questions worth answering?"
    },
    {
      "type": "p",
      "content": "Not from a keyword tool alone. The best FAQ questions come from people who have already tried to buy from you."
    },
    {
      "type": "ul",
      "content": [
        "Phone calls and emails: write down every question a customer asks twice",
        "Search Console: in the Performance report, filter queries containing words like how, what, why, can and does to see the questions you already appear for",
        "The People Also Ask box in Google for your main service keywords",
        "Sales objections: the reasons people give for not going ahead",
        "Your competitors' reviews, where customers say what they wish they had known"
      ]
    },
    {
      "type": "p",
      "content": "Five real questions answered well beat twenty invented ones. Each answer should tell a reader something they could not have guessed."
    },
    {
      "type": "h2",
      "content": "Which pages should have an FAQ section?"
    },
    {
      "type": "table",
      "content": [
        ["Page type", "Good FAQ topics"],
        ["Service pages", "Cost, timing, what is included, who it suits"],
        ["Pricing page", "What changes the price, contracts, cancellation"],
        ["Product pages", "Sizing, compatibility, shipping, returns"],
        ["Guides and articles", "Follow-up questions the article raises but does not cover in depth"],
        ["Location pages", "Questions specific to that area, not the same ones as every other location"]
      ]
    },
    {
      "type": "p",
      "content": "Keep each FAQ specific to its page. Repeating one block sitewide adds the same text to dozens of URLs, which helps nobody and makes it harder for search engines and AI tools to tell your pages apart."
    },
    {
      "type": "h2",
      "content": "Which schema matters more now than FAQ schema?"
    },
    {
      "type": "p",
      "content": "With FAQ rich results gone, structured data earns its keep by describing who you are and what you offer, consistently. For most businesses that means Organization or LocalBusiness markup with your name, address, phone, logo and profiles on other sites, Service or Product markup on the pages that sell, and Article markup with accurate publish and update dates on content. These help search engines and AI tools connect your pages to one clear business, which is a bigger lever for AI visibility than any FAQ block."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "FAQ schema no longer changes how you look in Google. Keep it where it is accurate, add it where it is automatic, and spend the effort on answers worth quoting. The questions at the end of this article are marked up exactly that way, generated from the same text you are reading. For help structuring your own pages, see our [answer engine optimization services](/services/answer-engine-optimization)."
    }
  ],
  // Supports /services/link-building-digital-pr. Target: "how many backlinks
  // do i need" (590, KD 16) and "how many backlinks do i need to rank" (590,
  // KD 17).
  //
  // link-building-strategies-2026 has a one-line FAQ saying there is no
  // universal number. This post is the method for working out your own, which
  // that post does not cover. The worked example is labeled as illustrative
  // because no client data is used.
  "how-many-backlinks-do-i-need": [
    {
      "type": "p",
      "content": "How many backlinks do I need to rank? There is no universal number, and anyone who gives you one without looking at your keyword is guessing. But you can work out a realistic target for your own keyword in about half an hour, using the pages that already rank for it."
    },
    {
      "type": "p",
      "content": "This guide shows the method, explains why you should count linking websites rather than links, and covers the cases where more links will not help at all."
    },
    {
      "type": "h2",
      "content": "Why is there no single answer?"
    },
    {
      "type": "p",
      "content": "Because links are relative. You do not need a set number of links. You need enough to compete with the pages Google is already choosing for that search. For a plumber in a small town, that might be a handful of local links. For a national software comparison, it could be hundreds of websites."
    },
    {
      "type": "p",
      "content": "Links are also only one input. Relevance, content quality, search intent and internal linking all matter, which is why a page with fewer links sometimes outranks one with many more."
    },
    {
      "type": "h2",
      "content": "Should you count backlinks or referring domains?"
    },
    {
      "type": "p",
      "content": "Referring domains, meaning the number of different websites linking to you. One site linking to you from 500 footer links is still one site's vote. Ten separate, relevant websites linking once each is a much stronger signal. When you see a backlink count in a tool, look for the referring domains figure next to it and use that."
    },
    {
      "type": "h2",
      "content": "How do you work out your number?"
    },
    {
      "type": "p",
      "content": "Five steps, using any backlink tool such as Ahrefs, Semrush or Moz."
    },
    {
      "type": "ul",
      "content": [
        "Pick one keyword, the one your target page is meant to rank for",
        "Search it and list the top ten organic results, skipping ads and the map pack",
        "Remove results you are not really competing with: Wikipedia, big marketplaces and national directories",
        "For each remaining page, record the referring domains to that specific page, not to the whole website",
        "Take the median of those numbers. That is your rough target for the page"
      ]
    },
    {
      "type": "p",
      "content": "Use the median, not the average. One outlier with thousands of links will drag the average up and make the target look impossible when it is not."
    },
    {
      "type": "p",
      "content": "Here is an illustrative example for a mid-competition local service keyword. The figures are made up to show the method, not taken from a real search."
    },
    {
      "type": "table",
      "content": [
        ["Result", "Referring domains to the page", "Keep?"],
        ["National directory listing", "1,200", "No, not a real competitor"],
        ["Competitor A service page", "14", "Yes"],
        ["Competitor B service page", "22", "Yes"],
        ["Competitor C home page", "9", "Yes"],
        ["Industry blog article", "31", "Yes"],
        ["Competitor D service page", "6", "Yes"]
      ]
    },
    {
      "type": "p",
      "content": "Sorting the five kept results gives 6, 9, 14, 22 and 31, so the median is 14. A realistic plan is to earn around 14 relevant referring domains to the page over time, while making sure the page itself is as good as the best of them."
    },
    {
      "type": "h2",
      "content": "Do page links or site authority matter more?"
    },
    {
      "type": "p",
      "content": "Both, in different ways. Links to the page itself help it rank for its keyword. Links to the website as a whole build general authority that every page benefits from through internal links. A new page on a strong website can rank with very few links of its own. A strong page on a brand-new website usually cannot, however good it is."
    },
    {
      "type": "p",
      "content": "That is why checking the domain figures matters too. If every ranking page sits on a website far stronger than yours, your target needs to be higher, or you need an easier keyword first."
    },
    {
      "type": "h2",
      "content": "How do you check how many backlinks you already have?"
    },
    {
      "type": "p",
      "content": "Start with Google Search Console, which is free. The Links report shows your top linked pages and the sites linking to you, taken from Google's own data. It undercounts compared with paid tools, but it only shows links Google has actually found, which makes it a good reality check."
    },
    {
      "type": "p",
      "content": "Paid tools such as Ahrefs, Semrush and Moz each run their own crawlers, so their numbers will differ from each other and from Google. That is fine. Pick one tool and use it for both your site and your competitors, so you are comparing like with like. Working out how many backlinks you need only makes sense if both sides of the comparison come from the same source."
    },
    {
      "type": "h2",
      "content": "What changes the number you need?"
    },
    {
      "type": "table",
      "content": [
        ["Factor", "Effect on links needed"],
        ["Local search with few competitors", "Lower. Local relevance and Google Business Profile carry more weight"],
        ["High keyword difficulty", "Higher. Difficulty scores are largely based on the links of ranking pages"],
        ["Your page matches search intent better", "Lower. Google rewards the right kind of page"],
        ["Strong internal links to the page", "Lower. You pass authority from your own site"],
        ["Links from relevant, editorial sites", "Fewer needed than with low-quality or unrelated links"]
      ]
    },
    {
      "type": "h2",
      "content": "When will more backlinks not help?"
    },
    {
      "type": "p",
      "content": "More often than people expect. Check these before building anything."
    },
    {
      "type": "ul",
      "content": [
        "The page is not indexed. Check it in Search Console first",
        "You already have more referring domains than the pages above you. The gap is content or intent, not links",
        "Google shows guides for the keyword and you are pushing a sales page, or the reverse",
        "Two of your own pages target the same keyword and split the signals between them",
        "The page is slow, thin or harder to use than the competition"
      ]
    },
    {
      "type": "h2",
      "content": "How fast should you build links?"
    },
    {
      "type": "p",
      "content": "At a pace that looks like real interest. A sudden jump from five referring domains to two hundred in a month, with no news or campaign to explain it, is what bought links look like. That is the pattern behind most of the cleanups in our guide to [toxic backlinks and disavowing them](/blog/toxic-backlinks-disavow). Steady, relevant links earned through useful content and outreach are slower and far safer."
    },
    {
      "type": "p",
      "content": "For ways to earn them, see [link building strategies that work in 2026](/blog/link-building-strategies-2026), including the [broken link building](/blog/broken-link-building) method."
    },
    {
      "type": "h2",
      "content": "How long do new backlinks take to work?"
    },
    {
      "type": "p",
      "content": "Usually weeks to a few months. Google first has to find the linking page, which can be quick for a busy news site and slow for a small blog. Then the link has to be counted alongside everything else about your page. Judge a link campaign over a quarter, not a week, and watch the target page's average position in Search Console rather than daily rank checks."
    },
    {
      "type": "h2",
      "content": "What counts as a relevant link for a small business?"
    },
    {
      "type": "ul",
      "content": [
        "A site in your industry, such as a trade association or supplier",
        "A site in your area, such as local news, the chamber of commerce or a community group",
        "A site your customers read, even if it is not about your industry directly",
        "A page whose topic matches the page it links to"
      ]
    },
    {
      "type": "p",
      "content": "A plumber linked from a regional home improvement blog and the county business association has two strong, relevant links. The same plumber linked from fifty unrelated directories has mostly noise."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "How many backlinks do you need? Roughly the median number of referring domains pointing at the pages you are competing with, from sites at least as relevant as theirs, after you have made sure links are really what is holding you back. If you would like that analysis done for your own keywords and a plan to close the gap, our [link building services](/services/link-building-digital-pr) start there."
    }
  ],
  // Supports /services/link-building-digital-pr, linked as "digital PR
  // services". Target: "haro alternatives" (480, KD 15).
  //
  // Facts checked October 2026: Cision rebranded HARO as Connectively and shut
  // it down in December 2024; Featured.com bought the HARO brand and relaunched
  // it free in April 2025; Featured revived Connectively as a separate platform
  // in May 2026. Prices are left out because they change often.
  //
  // link-building-strategies-2026 has a short "become a source for
  // journalists" section. This post is the platform comparison and pitching
  // method that section does not go into.
  "haro-alternatives": [
    {
      "type": "p",
      "content": "If you are looking for HARO alternatives, you have probably heard that HARO shut down. That was true for a few months. It has since come back, under new ownership. But it is no longer the only place journalists ask for expert sources, and relying on one newsletter means competing with everyone else reading it."
    },
    {
      "type": "p",
      "content": "This guide explains what happened to HARO, compares the main alternatives, and covers how to write a pitch that actually gets used, which matters more than which platform you choose."
    },
    {
      "type": "h2",
      "content": "What happened to HARO?"
    },
    {
      "type": "table",
      "content": [
        ["When", "What happened"],
        ["2024", "Cision, which owned HARO, rebranded it as Connectively"],
        ["December 2024", "Cision shut Connectively down"],
        ["April 2025", "Featured.com bought the HARO brand and relaunched it as a free newsletter"],
        ["May 2026", "Featured revived Connectively as a separate platform alongside HARO"]
      ]
    },
    {
      "type": "p",
      "content": "Today, HARO is a free email sent three times a day with journalist requests, and Connectively is its sister platform with filtering and response tracking. If you read an article telling you HARO is gone, it predates April 2025."
    },
    {
      "type": "h2",
      "content": "Do you still need a HARO alternative?"
    },
    {
      "type": "p",
      "content": "Yes, for two reasons. Each platform attracts a different set of journalists, so using only one means missing requests that never appear there. And the most popular platforms draw the most pitches per request, so a smaller platform where fewer experts respond can produce more placements for the same effort."
    },
    {
      "type": "h2",
      "content": "What are the best HARO alternatives?"
    },
    {
      "type": "table",
      "content": [
        ["Platform", "How requests arrive", "Best for", "Cost model"],
        ["HARO (Featured)", "Email, three times a day", "Broad consumer and business topics", "Free"],
        ["Connectively (Featured)", "Web platform with filters and tracking", "Sources who want to manage many pitches", "Check current plans"],
        ["Qwoted", "Web platform and email alerts", "Business, finance and tech experts", "Free tier with limits, paid plans"],
        ["Source of Sources", "Curated email newsletter", "Anyone who liked the original HARO format", "Free"],
        ["Help a B2B Writer", "Web platform", "B2B and SaaS expertise", "Free"],
        ["SourceBottle", "Email alerts and website", "Lifestyle, small business and Australian and UK media", "Free for sources"],
        ["#journorequest on X and Bluesky", "Public posts from journalists", "Fast-moving requests, often UK-based", "Free"]
      ]
    },
    {
      "type": "p",
      "content": "Prices and plans change often, so check each platform before committing. Most experts get the best results from two or three of these HARO alternatives used consistently, rather than all of them used occasionally."
    },
    {
      "type": "h2",
      "content": "How do you set up to respond quickly?"
    },
    {
      "type": "p",
      "content": "Speed matters as much as quality, so do the slow parts once, before any request arrives."
    },
    {
      "type": "ul",
      "content": [
        "Write a two-line bio with your name, role, company and the one thing you know best",
        "Keep a current headshot and your website and LinkedIn links ready to paste",
        "Set up filters or keyword alerts for your topics, so relevant requests reach you and the rest do not",
        "Block 15 minutes after each newsletter arrives, rather than checking whenever you remember",
        "Keep a short file of your own numbers and stories that you can draw on for answers"
      ]
    },
    {
      "type": "p",
      "content": "Never reuse a whole answer. Reuse the facts, and write each pitch fresh for the question asked."
    },
    {
      "type": "h2",
      "content": "What gets pitches ignored or accounts banned?"
    },
    {
      "type": "ul",
      "content": [
        "Answering requests outside your expertise just to get a link",
        "Sending attachments, which many journalists will not open",
        "Following up repeatedly when a journalist has not replied",
        "Pasting AI-written answers with no personal detail",
        "Asking for a link or a review of the article before it runs",
        "Ignoring the journalist's stated requirements, such as location or credentials"
      ]
    },
    {
      "type": "p",
      "content": "Platforms remove sources who abuse them, and journalists remember names. One careless pitch can cost you every future request from that writer."
    },
    {
      "type": "h2",
      "content": "Which platform suits which business?"
    },
    {
      "type": "ul",
      "content": [
        "Local service businesses: HARO and Source of Sources for consumer questions, plus direct contact with local reporters",
        "B2B and software companies: Help a B2B Writer and Qwoted, where the writers cover your buyers",
        "Professional services such as legal, finance and health: Qwoted and HARO, and only answer inside your actual expertise",
        "Businesses selling into the UK or Australia: SourceBottle and #journorequest"
      ]
    },
    {
      "type": "h2",
      "content": "How do you write a pitch journalists actually use?"
    },
    {
      "type": "p",
      "content": "Journalists on deadline skim dozens of responses to each request. Yours has a few seconds to prove it answers the question better than the rest."
    },
    {
      "type": "ul",
      "content": [
        "Answer the question in your first sentence. No greeting paragraph, no company history",
        "Add one line on why you are qualified: your role and years doing this specific thing",
        "Include something only you could say: a number from your own work, a real example or a clear opinion",
        "Keep it under 200 words, written so it can be quoted as is",
        "Reply within a few hours. Many requests are filled the same day",
        "Answer exactly what was asked, and skip requests outside your field"
      ]
    },
    {
      "type": "tip",
      "content": "Journalists now receive a flood of pitches written by AI tools, and most can spot them. Generic advice that anyone could have written gets ignored. A specific detail from your own experience is the strongest signal that a real expert is responding."
    },
    {
      "type": "h2",
      "content": "What results should you expect?"
    },
    {
      "type": "p",
      "content": "Most pitches will not be used, and that is normal. Some placements will include a link and some will mention your name without one. Some links will be marked nofollow. All of them still have value, because a credible mention in a real publication tells both readers and AI tools that you are a known expert. That is part of how businesses build [AI visibility](/services/ai-visibility-optimization), not only rankings."
    },
    {
      "type": "p",
      "content": "Track every pitch in a simple sheet: date, platform, outlet, whether it was used and whether it linked. After a couple of months you will know which platforms are worth your time."
    },
    {
      "type": "h2",
      "content": "Should you pay for guaranteed placements?"
    },
    {
      "type": "p",
      "content": "Be careful. Alongside the request platforms, there are services that sell guaranteed mentions in roundup articles for a fee. Some are open about it and some are not. Google's spam policies treat links that are paid for as link schemes unless they are marked with rel=\"sponsored\" or rel=\"nofollow\", and the roundup sites that sell spots tend to be the ones search engines and readers trust least."
    },
    {
      "type": "p",
      "content": "Paying for a platform subscription that shows you more requests is different, and fine. You are paying for access, and the journalist still chooses whether to quote you. The test is simple: if the money decides whether you appear, it is advertising, not earned coverage, and it will not build the authority you are after."
    },
    {
      "type": "h2",
      "content": "Is there something better than these platforms?"
    },
    {
      "type": "p",
      "content": "Direct relationships. A local reporter who knows you answer quickly and accurately will come to you before posting a request anywhere. Platforms are a good way to start those relationships. Being a source for journalists is one of the [link building strategies that work in 2026](/blog/link-building-strategies-2026), and it builds the kind of expertise signals covered in our [E-E-A-T guide](/blog/eeat-guide-google-rankings)."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "The best HARO alternatives are the two or three platforms where journalists covering your field actually post, used consistently, with pitches that answer first and include something only you know. HARO itself is back and free, so it belongs on the list too. If you would rather have the pitching handled for you, our [digital PR services](/services/link-building-digital-pr) cover journalist outreach as part of earning links and mentions."
    }
  ],
  // Was a 195-word filler page with a generic H2 about AI citations, no body
  // entry and no FAQs. Its excerpt also called LCP, CLS and INP "confirmed
  // Google ranking factors", which overstates Google's own wording.
  // Target: "core web vitals optimization" (390, KD 36). Scope is metric by
  // metric, leaving the service and its sequence to
  // site-speed-optimization-service. Thresholds and phase breakdowns come from
  // web.dev; ranking statements use Google's published wording.
  "fix-core-web-vitals-2025": [
    {
      "type": "p",
      "content": "Three metrics decide whether Google considers a page a good experience. Most guides list them, quote the thresholds and stop, which leaves you knowing you failed without knowing which part failed."
    },
    {
      "type": "p",
      "content": "Each of the three breaks into phases, and the fix depends entirely on which phase is slow. A page failing Largest Contentful Paint because the server took 900 milliseconds to respond needs nothing done to its images."
    },
    {
      "type": "p",
      "content": "This guide goes metric by metric. The service itself, how the work is sequenced and what it cannot fix, is covered in [site speed optimization](/blog/site-speed-optimization-service)."
    },
    {
      "type": "h2",
      "content": "What Are Core Web Vitals?"
    },
    {
      "type": "p",
      "content": "Core Web Vitals are three metrics Google uses to measure page experience: Largest Contentful Paint for loading, Interaction to Next Paint for responsiveness, and Cumulative Layout Shift for visual stability. Each has a published good threshold, assessed at the 75th percentile of real page loads."
    },
    {
      "type": "ul",
      "content": [
        "Largest Contentful Paint should occur within 2.5 seconds.",
        "Interaction to Next Paint should be 200 milliseconds or less.",
        "Cumulative Layout Shift should be 0.1 or less."
      ]
    },
    {
      "type": "p",
      "content": "The 75th percentile matters more than people expect. Passing means three quarters of real visits met the threshold, so a fast experience for most users still fails if a quarter of your traffic is on slower devices or connections."
    },
    {
      "type": "p",
      "content": "Interaction to Next Paint replaced First Input Delay and became a stable metric in 2024. Any audit still reporting FID is working from a retired metric."
    },
    {
      "type": "h2",
      "content": "Does Fixing Core Web Vitals Improve Rankings?"
    },
    {
      "type": "p",
      "content": "Google states that Core Web Vitals are used by its ranking systems. Google also states there is no single page experience signal, describing instead a variety of signals its core ranking systems consider, and adds that beyond Core Web Vitals, other page experience aspects do not directly help a page rank higher."
    },
    {
      "type": "p",
      "content": "Read plainly, that makes speed one input among many rather than the deciding one. A fast page with weak content does not outrank a slow page that answers the question better."
    },
    {
      "type": "p",
      "content": "Ranking is also the smaller half of the argument. Core Web Vitals sit underneath everything else, the way foundations sit underneath a building. A page that takes four seconds to show anything, shifts under the reader's thumb, or ignores a tap has lost the visitor before the content, the keywords or the structured data get a chance to work. None of that other work becomes wrong. It simply cannot be collected on."
    },
    {
      "type": "p",
      "content": "That is the honest case for doing this work. Not that Google rewards a fast page, but that a slow one quietly wastes everything built on top of it."
    },
    {
      "type": "tip",
      "content": "Treat a failing page as a cracked foundation rather than a missing feature. Once all three thresholds pass, further effort buys a better score and little else, so the work has a clear finish line."
    },
    {
      "type": "h2",
      "content": "Largest Contentful Paint"
    },
    {
      "type": "p",
      "content": "LCP measures how long the largest visible element takes to render. Usually a hero image, sometimes a block of text or a video poster frame."
    },
    {
      "type": "h3",
      "content": "The four phases of LCP"
    },
    {
      "type": "p",
      "content": "LCP breaks into four parts that add up to the total, and web.dev publishes rough guidelines for how the time should distribute:"
    },
    {
      "type": "ul",
      "content": [
        "Time to First Byte, roughly 40 percent. Measured from when the user starts loading the page to when the browser receives the first byte.",
        "Resource load delay, under 10 percent. Covers the gap between that first byte and the browser starting to load the LCP resource.",
        "Resource load duration, roughly 40 percent. The download time of the image or font itself.",
        "Element render delay, under 10 percent. Covers the gap between the resource finishing its download and the element appearing."
      ]
    },
    {
      "type": "p",
      "content": "Those are guidelines rather than strict rules, and the point of knowing them is diagnostic. A page where render delay is 50 percent of LCP has a main-thread problem, not an image problem, and compressing the image will change nothing."
    },
    {
      "type": "h3",
      "content": "Why LCP is slow"
    },
    {
      "type": "ul",
      "content": [
        "High Time to First Byte, caused by server redirects, visitors far from the server, poor networks or uncacheable URL parameters.",
        "Late discovery of the LCP resource, which happens when the image is injected by JavaScript, hidden in a data attribute or set as a CSS background image.",
        "Lazy-loading the LCP image. Never do this, since it guarantees the browser finds the most important image last.",
        "Render-blocking resources, meaning large stylesheets or synchronous scripts in the document head.",
        "Main-thread blocking, where long JavaScript tasks delay rendering even after the image has finished downloading.",
        "Oversized resources or network contention from too many competing high-priority requests."
      ]
    },
    {
      "type": "h3",
      "content": "How to fix LCP"
    },
    {
      "type": "p",
      "content": "Fix in phase order, because the phases are sequential and an early one puts a floor under everything after it."
    },
    {
      "type": "ul",
      "content": [
        "Cut TTFB first through caching, a content delivery network and removing redirect chains. Nothing on the front end compensates for a slow first byte.",
        "Make the LCP resource discoverable in the HTML itself, then preload it so the browser finds it immediately.",
        "Serve the image at the dimensions it actually displays at, in a modern format, compressed.",
        "Defer scripts and stylesheets that the first screen does not need, and inline only the small amount of CSS it does."
      ]
    },
    {
      "type": "p",
      "content": "Load duration tends not to be the real bottleneck on most sites, which is worth knowing before spending a day on image compression."
    },
    {
      "type": "h2",
      "content": "Interaction to Next Paint"
    },
    {
      "type": "p",
      "content": "INP measures how long the page takes to respond visibly after a user interacts with it. A click, a tap or a key press, measured through to the frame that shows the result."
    },
    {
      "type": "h3",
      "content": "The three phases of an interaction"
    },
    {
      "type": "ul",
      "content": [
        "Input delay, which starts when the user initiates the interaction and ends when the event callbacks begin to run.",
        "Processing duration, which is how long those event callbacks take to run to completion.",
        "Presentation delay, which is how long the browser then takes to present the next frame containing the visual result."
      ]
    },
    {
      "type": "p",
      "content": "Google does not publish which phase usually dominates, so measure rather than assume. All three add to total interaction latency."
    },
    {
      "type": "h3",
      "content": "Why INP is poor"
    },
    {
      "type": "ul",
      "content": [
        "Main-thread activity during input delay, from script loading, parsing and compiling, plus fetch handling, timers and overlapping interactions.",
        "Heavy event callbacks, where complex interaction logic runs long and one long task blocks every other interaction.",
        "Layout thrashing, caused by updating styles and then reading them back in the same task, which forces synchronous layout.",
        "Large DOMs, which make rendering updates very expensive.",
        "Client-side HTML rendering, where generating large amounts of markup in JavaScript delays the next frame."
      ]
    },
    {
      "type": "h3",
      "content": "How to fix INP"
    },
    {
      "type": "ul",
      "content": [
        "Reduce long tasks during page load, particularly script evaluation, since that is what holds up input delay.",
        "Keep event callbacks light and yield to the main thread to break up work.",
        "Run only the work needed for the next visual update inside the callback, and defer the rest.",
        "Stop reading styles immediately after changing them, which removes the forced synchronous layout.",
        "Reduce DOM size, and use content-visibility so off-screen elements render lazily."
      ]
    },
    {
      "type": "p",
      "content": "Third-party scripts deserve special mention here. Chat widgets, heat maps and tracking pixels each run code you did not write on the main thread, and they are the most frequent cause of a failing INP on otherwise well-built sites. The honest fix is usually removal, which makes it a commercial decision rather than a technical one."
    },
    {
      "type": "h2",
      "content": "Cumulative Layout Shift"
    },
    {
      "type": "p",
      "content": "CLS measures how much visible content moves around unexpectedly while the page loads. Unlike the other two it is not a time, it is a score, and 0.1 or less passes."
    },
    {
      "type": "h3",
      "content": "What causes layout shift"
    },
    {
      "type": "ul",
      "content": [
        "Images and video without width and height attributes, so the browser cannot reserve space before the file arrives.",
        "Ads, embeds and iframes injected into a space nobody reserved.",
        "Web fonts that swap after load, reflowing every line of text around them.",
        "Content inserted above existing content, such as a cookie banner or a promotional bar that appears late."
      ]
    },
    {
      "type": "h3",
      "content": "How to fix CLS"
    },
    {
      "type": "ul",
      "content": [
        "Set explicit width and height, or a CSS aspect ratio, on every image and video. This single change fixes most CLS problems.",
        "Reserve a fixed container for anything injected later, including ads and embeds, so late arrival changes nothing.",
        "Preload the fonts used on the first screen and set a sensible font-display behavior.",
        "Render banners and notification bars in reserved space, or overlay them rather than pushing content down."
      ]
    },
    {
      "type": "p",
      "content": "CLS is usually the cheapest of the three to fix and the most commonly left broken, because it costs nothing in page weight and shows up in no bandwidth report."
    },
    {
      "type": "h2",
      "content": "Where to Measure"
    },
    {
      "type": "p",
      "content": "Two kinds of data exist and they routinely disagree."
    },
    {
      "type": "ul",
      "content": [
        "Lab data, from Lighthouse and the score in PageSpeed Insights, simulates one load under fixed conditions. Useful for diagnosis because it is repeatable and names specific causes.",
        "Field data, from the Chrome User Experience Report, comes from real Chrome users on real devices. Slower to update because it reflects a rolling window, and far more honest."
      ]
    },
    {
      "type": "p",
      "content": "Search Console reports field data. A fix that improves your Lighthouse score while field data stays flat has not worked, and that outcome is common enough to check for rather than assume away."
    },
    {
      "type": "tip",
      "content": "Field data lags the work by weeks. Expect the engineering to finish well before Search Console confirms it, and do not re-fix something that is already fixed because the report has not caught up."
    },
    {
      "type": "h2",
      "content": "The Bottom Line"
    },
    {
      "type": "p",
      "content": "Core Web Vitals optimization is worth doing when a page fails the thresholds, because a failing page undermines every other thing you have built on it, and carries a smaller ranking handicap on top. Worth much less once a page passes."
    },
    {
      "type": "p",
      "content": "Diagnose by phase before changing anything. The three metrics fail for different reasons, and within each metric the phases fail for different reasons again, which is why generic recommendation lists produce so little movement. An [SEO audit](/services/website-seo-audit) finds which phase is at fault across a whole site, and [technical SEO](/services/technical-seo) covers the implementation work itself."
    }
  ],
  // Article 10 of the October set. Target: "site speed optimization service"
  // (140, KD 13). Supports /services/technical-seo, which had one supporting
  // article. Scope is the service and its sequence, not the metrics, to stay
  // clear of the existing Core Web Vitals page. Ranking claims use Google's
  // own wording and go no further.
  "site-speed-optimization-service": [
    {
      "type": "p",
      "content": "A site speed optimization service is usually sold as a number. Ninety plus on PageSpeed Insights, green across the board, a before-and-after screenshot in the proposal."
    },
    {
      "type": "p",
      "content": "The number is achievable and often not worth what it costs. A score is lab data from a single simulated page load on a single simulated device. Real visitors arrive on their own hardware, their own connection and their own browser, and the measurement that reflects them is a different one."
    },
    {
      "type": "p",
      "content": "Work that moves the score without moving what real users experience is common, and it is why some sites report a dramatic speed improvement that nobody can feel."
    },
    {
      "type": "h2",
      "content": "What Is Site Speed Optimization?"
    },
    {
      "type": "p",
      "content": "Site speed optimization is the work of reducing how long a page takes to become visible and usable for real visitors. Modern practice measures that through three metrics: Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift. A service covers measurement, diagnosis, the fixes themselves and verification afterwards."
    },
    {
      "type": "p",
      "content": "Those three are the Core Web Vitals. The published good thresholds are an LCP within 2.5 seconds, an INP of 200 milliseconds or less, and a CLS of 0.1 or less, each assessed at the 75th percentile of page loads. Interaction to Next Paint replaced First Input Delay and became a stable metric in 2024, so any provider still quoting FID is working from an outdated playbook."
    },
    {
      "type": "h2",
      "content": "Why the Score Is Not the Goal"
    },
    {
      "type": "p",
      "content": "Two kinds of data exist, and confusing them wastes money."
    },
    {
      "type": "h3",
      "content": "Lab data"
    },
    {
      "type": "p",
      "content": "Lighthouse and the score inside PageSpeed Insights simulate one load under fixed conditions. Useful for diagnosis, because it is repeatable and it points at specific causes. Not a measure of what your visitors get."
    },
    {
      "type": "h3",
      "content": "Field data"
    },
    {
      "type": "p",
      "content": "The Chrome User Experience Report collects measurements from actual Chrome users on real devices. Slower, because it reflects a rolling window rather than today, and far more honest. Search Console reports field data, not your Lighthouse score."
    },
    {
      "type": "p",
      "content": "A service that reports only the score is reporting the easier number. Ask for field data before and after, and accept that it lags the work by weeks."
    },
    {
      "type": "h2",
      "content": "What a Site Speed Optimization Service Involves"
    },
    {
      "type": "p",
      "content": "Order matters here more than in most technical work, because several of these fixes interact and two of them can undo each other."
    },
    {
      "type": "h3",
      "content": "Measurement and diagnosis first"
    },
    {
      "type": "p",
      "content": "Nothing gets changed until the slow part is identified, which is where our [technical SEO](/services/technical-seo) work starts on any site. The useful output is not a score but a named cause: the LCP element is a hero image loaded at full resolution, or the main thread is blocked for 600 milliseconds by a third-party tag. Providers who skip this step apply a standard list of fixes and bill for all of them regardless of relevance."
    },
    {
      "type": "h3",
      "content": "Images"
    },
    {
      "type": "p",
      "content": "Usually the largest single win and almost always the first real fix. Correct format, correct dimensions for the space the image occupies, compression, and explicit width and height so the browser reserves the space before the file arrives. That last detail is a layout shift fix rather than a speed fix, which is why it is easy to miss."
    },
    {
      "type": "h3",
      "content": "Render-blocking resources"
    },
    {
      "type": "p",
      "content": "CSS and JavaScript loaded in the document head stop the page from painting until they finish. The fix is deferring what is not needed for the first screen and inlining the small amount of CSS that is. Done carelessly, this produces a flash of unstyled content, which looks worse than the delay it removed."
    },
    {
      "type": "h3",
      "content": "Fonts"
    },
    {
      "type": "p",
      "content": "Web fonts block text from appearing or cause it to reflow once they load. Preloading the fonts actually used on the first screen, limiting weights, and setting a sensible display behavior fixes both problems. Most sites load several weights they never use."
    },
    {
      "type": "h3",
      "content": "Third-party scripts"
    },
    {
      "type": "p",
      "content": "Analytics, chat widgets, heat maps, pixels, embedded video. Each one runs code you did not write on the main thread, and this is the most frequent cause of a bad INP. The honest fix is usually removal rather than optimization, which makes it a commercial decision rather than a technical one. A provider cannot delete your marketing team's tracking pixel on their own authority."
    },
    {
      "type": "h3",
      "content": "Server response and caching"
    },
    {
      "type": "p",
      "content": "A slow server puts a floor under everything else. Nothing on the front end compensates for a response that takes 800 milliseconds to begin. Caching, a content delivery network and sometimes a different host are the levers, and this is where the work stops being code and starts being infrastructure."
    },
    {
      "type": "h3",
      "content": "Verification"
    },
    {
      "type": "p",
      "content": "Re-measure, confirm the named cause is gone, and watch field data over the following weeks. A regular [technical SEO audit](/blog/technical-seo-audit-checklist) is how a regression gets caught before it costs rankings. A fix that improves lab numbers while field numbers stay flat has not worked, and that outcome is common enough to be worth checking for rather than assuming."
    },
    {
      "type": "h2",
      "content": "Does Site Speed Affect Google Rankings?"
    },
    {
      "type": "p",
      "content": "Google states that Core Web Vitals are used by its ranking systems, and also that there is no single page experience signal, describing instead a variety of signals its core ranking systems consider. Its documentation adds that beyond Core Web Vitals, other page experience aspects do not directly help a page rank higher."
    },
    {
      "type": "p",
      "content": "Read plainly, that means speed counts and counts modestly. Speed rarely decides a result on its own. It decides between pages that are otherwise evenly matched, and it decides how many visitors stay long enough to read what won them, which is not a ranking question at all."
    },
    {
      "type": "tip",
      "content": "Treat speed work as removing a handicap rather than gaining an advantage. A page failing all three thresholds is carrying a penalty. A page passing all three has no further gain available from this work."
    },
    {
      "type": "h2",
      "content": "What Site Speed Optimization Cannot Fix"
    },
    {
      "type": "ul",
      "content": [
        "Content that does not answer the query. Speed changes nothing about relevance.",
        "Pages search engines cannot crawl or index. An invisible page loads very quickly and ranks nowhere.",
        "A slow checkout or form on someone else's platform. Hosted third-party flows are outside your control.",
        "A theme or plugin stack built without performance in mind. Optimization can improve it, but there is a ceiling, and past that point the honest recommendation is a rebuild.",
        "Thin content made to load faster. The underlying problem is unchanged."
      ]
    },
    {
      "type": "p",
      "content": "The fourth of those is where most disagreements start. A provider who says the platform is the limit is often correct and is rarely believed, because the alternative recommendation costs considerably more. An independent [SEO audit](/services/website-seo-audit) is the cheapest way to settle that argument."
    },
    {
      "type": "h2",
      "content": "How Long Does the Work Take?"
    },
    {
      "type": "p",
      "content": "Images, fonts and render-blocking resources are days of work on most sites. Third-party script reduction depends on who has to agree to the removals, which turns a technical task into a scheduling one. Server and hosting changes depend on the stack."
    },
    {
      "type": "p",
      "content": "Field data is the slow part. The Chrome User Experience Report reflects a rolling window, so even a fix that worked takes weeks to show up in Search Console. Expect the engineering to finish well before the reporting confirms it."
    },
    {
      "type": "h2",
      "content": "What You Should Receive"
    },
    {
      "type": "p",
      "content": "A named cause per issue rather than a list of generic recommendations. Field-data readings for LCP, INP and CLS taken before and after the work, not only lab scores. A record of what changed, so a later regression can be traced. And a plain statement of what was left undone and why, which is usually the third-party scripts nobody would approve removing."
    },
    {
      "type": "h2",
      "content": "The Bottom Line"
    },
    {
      "type": "p",
      "content": "Site speed optimization is worth doing when a page is failing the published thresholds, because failing pages carry a real handicap in both ranking and conversion. Worth much less once a page passes, where further effort buys a higher score and little else."
    },
    {
      "type": "p",
      "content": "Buy the service on diagnosis quality and field-data reporting. A provider leading with a promised score is selling the number, and the number is the easiest part to move."
    }
  ],
  // Article 9 of the October set. Target: "seo content services" (2,400, KD 30).
  // Buyer-evaluation angle on purpose, to avoid overlapping the four existing
  // Content Strategy articles, which cover clustering, traffic strategy, E-E-A-T
  // and pricing respectively.
  "seo-content-services": [
    {
      "type": "p",
      "content": "Most SEO content services are priced by the article. Four posts a month, eight posts a month, a per-word rate, and [what SEO services actually cost](/blog/how-much-do-seo-services-cost) varies more by scope than by that unit. The unit is easy to quote and easy to compare, which is exactly why it is used."
    },
    {
      "type": "p",
      "content": "It also tells you almost nothing about whether the work will bring you anything."
    },
    {
      "type": "p",
      "content": "Two providers can deliver the same four articles at the same price, and one set ranks while the other sits unseen. The difference is rarely writing quality. The difference is everything that happens before and after the writing, which is the part that does not appear on the quote."
    },
    {
      "type": "h2",
      "content": "What Are SEO Content Services?"
    },
    {
      "type": "p",
      "content": "SEO content services are the research, planning, writing and optimization work that produces content built to rank. A full service covers keyword and intent research, content briefs, writing, on-page optimization, internal linking and periodic refreshes of pages already published. Writing alone is copywriting, not an SEO content service."
    },
    {
      "type": "p",
      "content": "That distinction matters because the market uses the two terms interchangeably. A freelance writer who takes your keyword and returns 1,500 words is doing one of the six tasks above. Whether the remaining five get done, and by whom, determines the result."
    },
    {
      "type": "h2",
      "content": "What SEO Content Services Actually Include"
    },
    {
      "type": "p",
      "content": "Six components make up the full scope. A provider may own all six, or may own two and leave you the rest, which is a reasonable arrangement as long as both sides know which is which."
    },
    {
      "type": "h3",
      "content": "Keyword and intent research"
    },
    {
      "type": "p",
      "content": "Selection comes first and matters more than anything that follows, which is why it is the first step of our [SEO content services](/services/seo-content-services). A well-written article targeting a keyword with no search volume earns nothing. A well-written article targeting a keyword your site cannot realistically compete for earns nothing either, at least not for years."
    },
    {
      "type": "p",
      "content": "Real research produces a keyword with measured volume, a difficulty score weighed against your own site's authority, and a clear read on intent. Intent is the part most often skipped. Someone searching a commercial term wants to compare providers, and a 2,000-word explainer answers a question they never asked."
    },
    {
      "type": "h3",
      "content": "Content briefs"
    },
    {
      "type": "p",
      "content": "A brief sits between research and writing. It names the target keyword, the questions the page has to answer, the headings, the internal links to include, the length the competing results justify, and the angle that makes the page different from what already ranks."
    },
    {
      "type": "p",
      "content": "Ask any provider whether briefs are included and who writes them. A writer handed only a keyword will produce whatever the top three results already say, which is how duplicate-feeling content gets made by people with no intention of copying anyone."
    },
    {
      "type": "h3",
      "content": "Writing"
    },
    {
      "type": "p",
      "content": "The writing itself is the most visible component and the least differentiating. Competent writing is widely available. What separates useful content is whether the writer had enough information to say something the competing pages do not, which comes back to the brief and to access to someone who genuinely knows the subject."
    },
    {
      "type": "h3",
      "content": "On-page optimization"
    },
    {
      "type": "p",
      "content": "Title tag, meta description, heading structure, image alt text, and schema markup where it applies. Mechanical work, quick to do, and routinely left undone. An audit of our own eight most recent articles found six missing the exact target keyword from the title or description, which is the sort of thing nobody notices until every page is checked against its keyword."
    },
    {
      "type": "h3",
      "content": "Internal linking"
    },
    {
      "type": "p",
      "content": "New content has to be linked from pages that already carry authority, and it has to link onward to the service page it supports. An article published with no inbound internal links is harder for search engines to find and passes nothing to the page you actually want to rank."
    },
    {
      "type": "p",
      "content": "The linking plan is where content stops being a pile of articles and becomes a structure, which is the subject of [keyword clustering and topical authority](/blog/keyword-clustering-topical-authority). Each supporting article points at the service page, the service page points back, and the cluster accumulates relevance for the topic as a whole."
    },
    {
      "type": "h3",
      "content": "Refreshing published pages"
    },
    {
      "type": "p",
      "content": "Content decays. A guide written two years ago cites tools that changed, thresholds that moved and interfaces that no longer look like that. Refreshing existing pages is frequently a better use of budget than publishing new ones, because a page already sitting in positions four to ten needs less work to reach the top three than a new page needs to reach page one."
    },
    {
      "type": "tip",
      "content": "Ask a prospective provider what share of their monthly hours goes to refreshing rather than publishing. An answer of zero means you are buying volume."
    },
    {
      "type": "h2",
      "content": "What SEO Content Services Do Not Include"
    },
    {
      "type": "p",
      "content": "Scope confusion causes most of the disappointment in this category, so the boundaries are worth stating plainly."
    },
    {
      "type": "ul",
      "content": [
        "Technical fixes. A page search engines cannot crawl will not rank regardless of how good the content is. Crawlability, indexation and site speed are technical SEO work, not content work.",
        "Link building. Content can earn links, and good content earns more of them, but an SEO content service does not include outreach unless it says so.",
        "Design and development. Content arrives as text and structure. Someone still has to build the page.",
        "Conversion copywriting. Ranking an article and converting a reader are different jobs needing different writing. A provider who does both well is selling two services."
      ]
    },
    {
      "type": "p",
      "content": "None of these are failings. They are different work, and a provider who claims all of it for one article price is either subcontracting it or skipping it."
    },
    {
      "type": "h2",
      "content": "How to Judge an SEO Content Service Before You Buy"
    },
    {
      "type": "p",
      "content": "Five questions separate a provider doing the full job from one selling word count. Every one of them has an easy answer if the work is real."
    },
    {
      "type": "ul",
      "content": [
        "Which keyword is each article targeting, and what are its volume and difficulty? A provider who cannot answer this per article is choosing topics by instinct.",
        "Who writes the brief, and can I see one? A sample brief reveals more about a provider than a sample article does.",
        "How will each article link to the rest of my site? The answer should name specific pages rather than describe internal linking as a concept.",
        "What happens to this article three months after publication? Silence here means publish and forget.",
        "What will you not do? A provider who claims everything has not thought about scope."
      ]
    },
    {
      "type": "p",
      "content": "None of those ask about writing quality, because writing quality is visible in a sample. The five above stay invisible until six months of invoices have been paid."
    },
    {
      "type": "h2",
      "content": "The Deliverables You Should Receive"
    },
    {
      "type": "p",
      "content": "Each piece should arrive with the draft, the target keyword and its volume and difficulty, the brief it was written against, the title tag and meta description, the internal links placed inside it, and the pages linking to it."
    },
    {
      "type": "p",
      "content": "Monthly, you should receive a list of what was published, what was refreshed, and ranking positions for keywords targeted in previous months. That last item is the one that matters and the one most commonly missing, because it is the only report capable of showing the work is not landing."
    },
    {
      "type": "h2",
      "content": "How Do SEO Content Services Differ From Hiring a Writer?"
    },
    {
      "type": "p",
      "content": "A writer produces text. An SEO content service decides what text to produce, structures it to rank, places it in the site, and maintains it afterwards. Hiring a writer costs less and works well when someone on your side already handles research, briefing and internal linking. Lacking that, you are paying for one sixth of the job."
    },
    {
      "type": "p",
      "content": "Plenty of businesses are better served by hiring a strong writer and buying strategy separately, particularly if they publish often. The combination that fails is a writer with no brief and nobody owning the structure."
    },
    {
      "type": "h2",
      "content": "How Long Before Content Earns Traffic?"
    },
    {
      "type": "p",
      "content": "Three to six months for a new article to settle into a stable position, assuming the keyword was realistic and the page is internally linked. Refreshed pages move faster, sometimes within weeks, because the page already has history and the search engine already trusts it."
    },
    {
      "type": "p",
      "content": "Anyone promising faster than that on a new page is describing something other than organic search, or targeting keywords with so little competition that ranking first brings no visitors."
    },
    {
      "type": "h2",
      "content": "Signs You Are Paying for Volume Instead of Results"
    },
    {
      "type": "ul",
      "content": [
        "Articles arrive on topics nobody chose, usually variations of terms the site already ranks for.",
        "No brief exists, or the brief is a keyword and a word count.",
        "Nothing published more than three months ago has been touched since.",
        "Reports show words published and articles delivered, never positions.",
        "Every article links to the homepage and nothing else.",
        "The same handful of sources appears in every piece, because the writer researched by reading the top results."
      ]
    },
    {
      "type": "p",
      "content": "One of these is a gap worth raising. Four together describe a content mill, and the remedy is not a conversation about writing quality."
    },
    {
      "type": "h2",
      "content": "The Bottom Line"
    },
    {
      "type": "p",
      "content": "SEO content services are worth buying when the provider owns research, briefing, optimization, linking and maintenance alongside the writing. Bought as writing alone, the work produces pages that read well and rank nowhere, which is the most common outcome in this category and the reason the service carries a mixed reputation."
    },
    {
      "type": "p",
      "content": "Judge a provider on the five questions above rather than on a writing sample. The sample will almost always be good. The answers often are not."
    }
  ],
  // Supports /services/link-building-digital-pr. Targets "toxic backlinks" /
  // "how to disavow backlinks" (volume not yet checked in Semrush).
  //
  // Checked against link-building-strategies-2026 and broken-link-building:
  // both cover earning links, neither covers auditing or disavowing them.
  //
  // The case uses only the facts already published in
  // how-much-do-seo-services-cost (165 domains, 161 paid-link signals, the
  // anchor text, zero authority). No recovery figures are claimed because
  // none have been measured for publication.
  "toxic-backlinks-disavow": [
    {
      "type": "p",
      "content": "Most bad backlinks do nothing. Google says its systems already ignore most spammy links, and that most sites never need the disavow tool. That is true, and it is also why the sites that do need it often find out late."
    },
    {
      "type": "p",
      "content": "This guide covers how to tell the difference: which links are worth worrying about, how to check your own profile, and how to disavow safely when you have to. It uses a cleanup we did for a client whose link profile was almost entirely bought."
    },
    {
      "type": "h2",
      "content": "What are toxic backlinks?"
    },
    {
      "type": "p",
      "content": "\"Toxic\" is a word SEO tools use, not Google. It describes links that look like an attempt to manipulate rankings: paid links, links from private blog networks, link exchanges at scale, and links stuffed with exact-match anchor text."
    },
    {
      "type": "p",
      "content": "Google's term is unnatural links. The distinction matters, because a tool's toxicity score is an estimate made by that tool. Google does not see it, and a high score is not proof of a problem."
    },
    {
      "type": "h2",
      "content": "Do toxic backlinks actually hurt your rankings?"
    },
    {
      "type": "p",
      "content": "Usually not. Random low-quality links, such as scraper sites copying your content or spam directories nobody built on purpose, are typically ignored. They earn you nothing and cost you nothing."
    },
    {
      "type": "p",
      "content": "The risk is a pattern that looks deliberate. A profile made up mostly of paid links, with the same commercial anchor text repeated across dozens of domains, is the kind of thing that leads to a manual action. Even without a penalty, links Google discounts give the site no authority to rank with."
    },
    {
      "type": "table",
      "content": [
        [
          "Kind of link",
          "Usually a problem?"
        ],
        [
          "Scraper sites copying your content",
          "No, ignore them"
        ],
        [
          "Old, low-quality directory listings",
          "Rarely, unless there are hundreds"
        ],
        [
          "Spam links you did not build",
          "Rarely. Google ignores most of them"
        ],
        [
          "Links bought from a network or package",
          "Yes, especially at volume"
        ],
        [
          "Exact-match commercial anchors repeated across many domains",
          "Yes. This is the clearest signal of a link scheme"
        ],
        [
          "Links from sites hacked to insert them",
          "Yes, if there are many"
        ]
      ]
    },
    {
      "type": "h2",
      "content": "What does a toxic link profile look like in practice?"
    },
    {
      "type": "p",
      "content": "A client site we took over had 165 referring domains. 161 of them carried paid-link signals. They shared one anchor text, \"Buy Backlinks Online Cheap\", every one pointed at the homepage, and every linking domain had zero authority."
    },
    {
      "type": "p",
      "content": "The links came from an inexpensive previous provider. The low fee was not the real cost. Every keyword the site targeted was held back by a profile Google had every reason to distrust."
    },
    {
      "type": "p",
      "content": "Three things gave it away, and they are the same three to look for in any profile:"
    },
    {
      "type": "ul",
      "content": [
        "Proportion: almost every referring domain was suspect, not a handful among many good ones",
        "Anchor text: one commercial phrase repeated across the profile, unrelated to the business",
        "Source quality: no linking domain had traffic, authority or real content of its own"
      ]
    },
    {
      "type": "p",
      "content": "Any one of those on its own can be noise. All three together are a link scheme, and the fix had to happen before any new SEO work could start counting."
    },
    {
      "type": "h2",
      "content": "How do you find toxic backlinks?"
    },
    {
      "type": "p",
      "content": "Start with the free data and only pay for a tool if the free data suggests a problem."
    },
    {
      "type": "ul",
      "content": [
        "Open the Links report in Google Search Console and export the top linking sites. This is Google's own list, so it is the one to trust first",
        "Check Manual actions in Search Console. A notice about unnatural links settles the question immediately",
        "Sort the linking sites and look for domains you have never heard of that have nothing to do with your industry or location",
        "Review the anchor text. Repeated commercial phrases, especially ones you would never use yourself, are the strongest signal",
        "If the profile is large, use a backlink tool such as Semrush or Ahrefs to speed up the review, then check its flags by hand"
      ]
    },
    {
      "type": "tip",
      "content": "Never disavow from a tool's toxic list without opening the sites. Tools flag legitimate local directories, foreign-language news sites and new blogs alongside real spam. Disavowing good links throws away authority you cannot get back quickly."
    },
    {
      "type": "h2",
      "content": "Should you remove links or disavow them?"
    },
    {
      "type": "p",
      "content": "Remove them where you can, and disavow what is left. Removal is the cleaner fix, because the link stops existing rather than being discounted."
    },
    {
      "type": "p",
      "content": "In practice, removal only works when someone controls the linking site. If a previous provider placed the links, ask them for the list and ask them to take the links down. Network sites built to sell links rarely answer removal requests, which is when the disavow tool earns its place."
    },
    {
      "type": "h2",
      "content": "When should you use Google's disavow tool?"
    },
    {
      "type": "p",
      "content": "Google recommends disavowing only when both of these are true: you have a significant number of spammy, artificial or low-quality links pointing to your site, and those links have caused a manual action or are likely to."
    },
    {
      "type": "ul",
      "content": [
        "Use it when you have a manual action for unnatural links",
        "Use it when you know, or find, that links were bought or built through a scheme on your behalf",
        "Do not use it for a few odd links that appeared on their own",
        "Do not use it because a tool score went up",
        "Do not use it to try to explain a traffic drop you have not diagnosed"
      ]
    },
    {
      "type": "p",
      "content": "The client case met the first test easily. 161 of 165 domains is not stray spam. It is a bought profile, and leaving it in place would have meant building new links on top of a foundation Google already distrusted."
    },
    {
      "type": "h2",
      "content": "How do you create and submit a disavow file?"
    },
    {
      "type": "p",
      "content": "The file is a plain text list. Getting the format right matters, because the tool does not explain what it ignored."
    },
    {
      "type": "ul",
      "content": [
        "Save it as a .txt file in UTF-8 or 7-bit ASCII",
        "Put one entry per line: either a full URL or a whole domain written as domain:example.com",
        "Prefer domain-level entries for network sites, since they often link from many pages",
        "Add notes on lines starting with #, so whoever handles it next knows why each entry is there",
        "Upload it through the disavow links tool for the correct Search Console property",
        "Remember that a new upload replaces the old file completely, so always add to the existing list rather than starting over"
      ]
    },
    {
      "type": "p",
      "content": "Keep a copy of every version you upload. If a good link is ever disavowed by mistake, removing it from the file and uploading again is how you undo it."
    },
    {
      "type": "h2",
      "content": "How long does a disavow take to work?"
    },
    {
      "type": "p",
      "content": "Weeks, not days. Google applies the file as it recrawls the linking pages, and network sites with little traffic are crawled infrequently. If you have a manual action, submit a reconsideration request after the cleanup and explain what you removed and what you disavowed."
    },
    {
      "type": "p",
      "content": "A disavow also does not add anything. It stops bad links counting against you. The site still needs genuine links to rank, which is what the [link building strategies that work in 2026](/blog/link-building-strategies-2026) and [broken link building](/blog/broken-link-building) cover."
    },
    {
      "type": "h2",
      "content": "How do you stop it happening again?"
    },
    {
      "type": "p",
      "content": "Most toxic profiles were bought, not attacked. The prevention is mostly about who you hire."
    },
    {
      "type": "ul",
      "content": [
        "Ask any SEO provider for examples of links built in the last six months, and open them",
        "Treat link packages priced per link as a warning, because they almost always come from networks",
        "Keep ownership of your own Search Console property, so you can see new links as they appear",
        "Review your linking sites every quarter, which takes minutes when nothing is wrong"
      ]
    },
    {
      "type": "p",
      "content": "Our [link building and digital PR service](/services/link-building-digital-pr) starts with a review of your existing backlink profile before building anything new. To check where your site stands first, [run the free AI audit](https://audit.rizingmetrics.com)."
    }
  ],
  // Supports /services/website-seo-audit. Targets "seo audit cost" / "how
  // much does an seo audit cost" (volume not yet checked in Semrush).
  //
  // Checked against technical-seo-audit-checklist before writing: that post
  // covers how to run an audit, this one covers what buying one gets you.
  // how-much-do-seo-services-cost covers retainers, not audits.
  //
  // No dollar figures by the owner's instruction. Tiers are described by
  // what they contain, and the free AI audit is the stated starting point.
  "how-much-does-an-seo-audit-cost": [
    {
      "type": "p",
      "content": "An SEO audit can cost nothing or several thousand dollars, and both prices can be fair. The figure on its own tells you very little. What matters is what the audit looks at, who interprets the findings, and whether you come away knowing what to fix first."
    },
    {
      "type": "p",
      "content": "This guide covers the different kinds of audit, what each one should include, and the signs that you are paying for a tool export with a logo on it. If you want to run the checks yourself, [how to do an SEO audit](/blog/how-to-do-an-seo-audit) sets out the order, and the [technical SEO audit checklist](/blog/technical-seo-audit-checklist) covers the technical points."
    },
    {
      "type": "h2",
      "content": "How much does an SEO audit cost?"
    },
    {
      "type": "p",
      "content": "It depends on which of five kinds of audit you are buying. They are often sold under the same name, which is why quotes for \"an SEO audit\" can differ by a factor of ten."
    },
    {
      "type": "table",
      "content": [
        [
          "Type of audit",
          "What you get",
          "Relative cost"
        ],
        [
          "Free automated scan",
          "A tool checks the site against a fixed list of rules and returns a score",
          "Free"
        ],
        [
          "Tool report resold",
          "The same kind of scan, run through a paid tool and sent as a branded PDF",
          "Low"
        ],
        [
          "Focused manual audit",
          "A specialist reviews one area in depth, such as technical health or local listings",
          "Moderate"
        ],
        [
          "Comprehensive audit",
          "Technical, content, on-page, local, backlinks and AI visibility, reviewed by a person and prioritized",
          "Higher"
        ],
        [
          "Audit plus implementation",
          "A comprehensive audit, followed by the fixes being made and checked",
          "Highest, usually quoted as a project or folded into a retainer"
        ]
      ]
    },
    {
      "type": "p",
      "content": "The jump between the second and third rows is the one that matters. Below it, a machine decides what is a problem. Above it, a person decides which problems matter for your business."
    },
    {
      "type": "h2",
      "content": "Why do SEO audit prices vary so much?"
    },
    {
      "type": "p",
      "content": "Running the crawl is the cheap part. Most of the cost is the time a person spends working out what the crawl means. These are the things that change how much of that time is needed."
    },
    {
      "type": "table",
      "content": [
        [
          "Factor",
          "Why it changes the price"
        ],
        [
          "Size of the site",
          "Twenty pages and twenty thousand pages are different jobs, especially for indexing and duplicate content"
        ],
        [
          "How the site is built",
          "JavaScript-heavy sites need rendering checks that a simple brochure site does not"
        ],
        [
          "Areas covered",
          "Each area added, such as backlinks, local listings or AI visibility, is another set of checks and another section of findings"
        ],
        [
          "Depth of manual review",
          "Reading pages and judging intent takes longer than counting missing tags"
        ],
        [
          "Competitor comparison",
          "Benchmarking against the sites outranking you is separate research"
        ],
        [
          "Access to your data",
          "With Search Console and analytics access, an audit can show what actually happened. Without it, findings are educated guesses"
        ]
      ]
    },
    {
      "type": "p",
      "content": "When two quotes look far apart, ask each provider which of these rows it covers. The gap usually lies in the last three."
    },
    {
      "type": "h2",
      "content": "What is the difference between a free and a paid SEO audit?"
    },
    {
      "type": "p",
      "content": "A free audit tells you what is visibly wrong. A paid audit should tell you why, which issues are worth your money, and in what order to fix them."
    },
    {
      "type": "p",
      "content": "Free tools are good at finding missing title tags, broken links, slow pages and absent structured data. They cannot tell whether a page targets the wrong search intent, whether two of your pages are competing for the same keyword, or whether a warning affects pages that bring in customers or pages nobody visits."
    },
    {
      "type": "p",
      "content": "A free audit is therefore a starting point, not a lesser product. It is the sensible first step, because it shows whether there is enough wrong to justify paying someone to go deeper."
    },
    {
      "type": "tip",
      "content": "Start with the free one. The [Rizing AI Audit](https://audit.rizingmetrics.com) checks your website across AI visibility, on-page SEO, performance, local search and technical factors, and returns a report you can read in minutes. If it shows little wrong, you may not need a paid audit at all."
    },
    {
      "type": "h2",
      "content": "What should a proper SEO audit report include?"
    },
    {
      "type": "p",
      "content": "Whatever you pay, a report worth having covers these areas and ends with a plan rather than a list."
    },
    {
      "type": "ul",
      "content": [
        "Technical health: crawling, indexing, redirects, canonical tags, sitemaps, robots.txt, mobile rendering and Core Web Vitals",
        "On-page optimization: titles, descriptions, headings and whether each important page targets one clear keyword",
        "Content: thin or duplicate pages, pages competing with each other, and gaps where customers search but you have nothing",
        "Internal linking and site structure: whether your most important pages receive the most links",
        "Local signals, for businesses that serve an area: Google Business Profile and consistency of name, address and phone across directories",
        "Backlink profile: where links come from and whether any of them are doing harm",
        "AI visibility: whether AI crawlers can reach the site and whether AI answers mention the business",
        "A prioritized action list, ranked by impact and effort, with the reason for each item"
      ]
    },
    {
      "type": "p",
      "content": "The last item is the one most often missing. Two hundred findings with equal weight are not an audit. They are homework. For how each finding should be written and ranked, see [what a good SEO audit report looks like](/blog/seo-audit-report)."
    },
    {
      "type": "h2",
      "content": "Red flags: when you are paying for a tool export"
    },
    {
      "type": "p",
      "content": "Most of these can be spotted in the first few pages of the report, or before you buy by asking for a sample."
    },
    {
      "type": "ul",
      "content": [
        "The report opens with a single score out of 100 and organizes everything around raising it",
        "Findings are listed as tool warnings, such as \"47 images missing alt text\", with no note on which pages matter",
        "Nothing in it mentions your business, your customers or your competitors by name",
        "Every issue is marked high priority, or the priorities match the tool's default severity labels",
        "It was delivered within hours of payment, with no request for Search Console or analytics access",
        "The recommended next step is always the provider's own monthly plan"
      ]
    },
    {
      "type": "p",
      "content": "None of these alone proves the audit is worthless. Three or more usually means the provider ran the same tool you could have run yourself."
    },
    {
      "type": "h2",
      "content": "Should you buy a one-off audit or an audit with implementation?"
    },
    {
      "type": "p",
      "content": "An audit on its own does not change rankings. Fixing what it finds does. The right choice depends on who will do that fixing."
    },
    {
      "type": "table",
      "content": [
        [
          "Your situation",
          "Better fit"
        ],
        [
          "You have a developer or in-house marketer with time to implement",
          "A one-off audit with a clear, prioritized action list"
        ],
        [
          "You are about to redesign or migrate the site",
          "A one-off audit before the work starts, so nothing that ranks today is lost"
        ],
        [
          "Nobody on your team can make technical changes",
          "Audit plus implementation, otherwise the report goes unread"
        ],
        [
          "Traffic has dropped and you do not know why",
          "A diagnostic audit first, then decide on implementation once the cause is known"
        ]
      ]
    },
    {
      "type": "p",
      "content": "If you are weighing an audit against an ongoing program, [how much SEO services cost](/blog/how-much-do-seo-services-cost) covers what monthly work includes and how it is priced."
    },
    {
      "type": "h2",
      "content": "How do you choose an SEO audit provider?"
    },
    {
      "type": "p",
      "content": "Ask these before you pay. A provider who answers them clearly is selling judgment, not a crawl."
    },
    {
      "type": "ul",
      "content": [
        "Can I see a sample report, with the client details removed?",
        "Which areas does the audit cover, and which does it leave out?",
        "Will you need access to Search Console and analytics?",
        "How do you decide which findings come first?",
        "Will a person walk me through the findings, or is the report the whole deliverable?",
        "If I have the fixes made elsewhere, will you check them afterwards?"
      ]
    },
    {
      "type": "p",
      "content": "Our [website SEO audit service](/services/website-seo-audit) covers technical, content, on-page, local and off-page factors, reviewed by a person and organized into clear priorities. If you are not sure you need one yet, [run the free AI audit](https://audit.rizingmetrics.com) first and see what it finds."
    }
  ],
  // Supports the /services hub and /services/organic-seo-services.
  // Targets "seo services pricing" (3,600/mo, KD 41) and "seo marketing
  // cost" (1,600/mo, KD 47) in Semrush US.
  // 
  // Nothing else on the blog covers pricing, so there is no overlap.
  // 
  // The article publishes the real plan prices rather than hiding behind
  // ranges. Of twelve agencies audited for the "best AI SEO agencies"
  // article, not one published a number. Publishing is the differentiator.
  // It also separates the two cases the owner was clear about: local
  // service plans are productised, while a business needing the SEO
  // foundation built from scratch is scoped and quoted separately.
  "how-much-do-seo-services-cost": [
    {
      "type": "p",
      "content": "Ask an agency what SEO costs and most will not answer until you are on a call. We audited twelve agencies ranking for AI SEO terms while researching a separate article. Not one published a price."
    },
    {
      "type": "p",
      "content": "There is a reason for it, and it is not always cynical. Scope genuinely varies. But the effect is that a business trying to budget has nothing to work from, so here are real numbers, including ours."
    },
    {
      "type": "h2",
      "content": "How much do SEO services cost?"
    },
    {
      "type": "p",
      "content": "Monthly retainers for small businesses commonly run from a few hundred dollars to several thousand, depending on scope and market. Productised plans for local service businesses sit at the lower end. Custom programs for competitive national markets sit considerably higher, because the work and the competition are both larger."
    },
    {
      "type": "p",
      "content": "Two numbers matter more than any average: what is included, and what condition your site starts in. A quote without both is a guess."
    },
    {
      "type": "h2",
      "content": "What makes one quote three times another?"
    },
    {
      "type": "table",
      "content": [
        [
          "Factor",
          "Why it moves the price"
        ],
        [
          "Competition in your market",
          "Four local competitors is a different job from four hundred national ones"
        ],
        [
          "Starting condition",
          "A site with clean technical health and consistent listings needs far less remediation"
        ],
        [
          "Whether content is included",
          "Writing is the largest single cost in most programs"
        ],
        [
          "Whether link building is included",
          "Genuine editorial links are slow and expensive. Cheap ones are neither"
        ],
        [
          "Number of locations or services",
          "Each one is another page, another set of signals, another thing to maintain"
        ],
        [
          "Reporting and measurement",
          "Doing it properly takes hours every month and is frequently omitted"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Two quotes differing by a factor of three usually differ on the last three rows. Ask which of them are included before comparing anything."
    },
    {
      "type": "h2",
      "content": "The three ways SEO is priced"
    },
    {
      "type": "table",
      "content": [
        [
          "Model",
          "How it works",
          "Suits"
        ],
        [
          "Monthly retainer",
          "Ongoing work, reported monthly",
          "Most businesses. SEO is continuous rather than a project"
        ],
        [
          "One-off project",
          "Audit, fixes or a build, delivered once",
          "A specific problem, or a team that implements in-house"
        ],
        [
          "Hourly",
          "Billed by time",
          "Consulting and advice rather than delivery"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Retainers dominate because the work compounds. An audit alone rarely changes rankings, since the value is in implementing it, which is where most one-off engagements stop."
    },
    {
      "type": "h2",
      "content": "Why cheap SEO usually costs more"
    },
    {
      "type": "p",
      "content": "This is worth being specific about, because we have cleaned up the result of it."
    },
    {
      "type": "p",
      "content": "A client site we took over had 165 referring domains. 161 of them carried paid-link signals, with anchor text reading “Buy Backlinks Online Cheap” pointing at the homepage. Every one had zero authority. The previous provider had been inexpensive."
    },
    {
      "type": "p",
      "content": "The cost of that was not the fee. It was that every keyword the site targeted was suppressed, the links had to be identified and disavowed, and the recovery takes months before any new work begins to count. The cheap option bought negative progress and a cleanup bill."
    },
    {
      "type": "ul",
      "content": [
        "Below roughly $300 a month, most of the budget goes on reporting rather than work",
        "Link packages priced per link are almost always from networks, which is the problem above",
        "Content at volume pricing is written to a word count rather than to a question anybody asked",
        "Agencies with no measurement are cheaper because measurement is the expensive part"
      ]
    },
    {
      "type": "tip",
      "content": "Ask what the agency does in month one. An honest answer describes an audit, a baseline measurement and a prioritized fix list. A vague answer means the engagement has not been planned, and you are buying hours rather than outcomes."
    },
    {
      "type": "h2",
      "content": "What we charge"
    },
    {
      "type": "p",
      "content": "Our plans for local service businesses are published rather than quoted, because the scope for that kind of business is predictable enough to productise."
    },
    {
      "type": "table",
      "content": [
        [
          "Plan",
          "Monthly",
          "Built for"
        ],
        [
          "Starter Growth",
          "$257",
          "Getting found, trusted and chosen on Google"
        ],
        [
          "Growth Pro",
          "$425",
          "Outranking local competition and converting visitors into calls"
        ],
        [
          "Growth Elite",
          "$675",
          "Aggressive, market-leading local growth"
        ]
      ]
    },
    {
      "type": "p",
      "content": "All three are monthly rolling with no lock-in, and annual billing saves roughly 20 percent. Full details are on our [pricing page](/pricing)."
    },
    {
      "type": "p",
      "content": "Those plans are built for roofers, HVAC companies, plumbers, remodelers and other home service businesses competing on local search. The scope is predictable because the job is similar from one to the next."
    },
    {
      "type": "h2",
      "content": "When the price is different"
    },
    {
      "type": "p",
      "content": "Two situations fall outside those plans, and both are quoted after scoping rather than priced from a list."
    },
    {
      "type": "ul",
      "content": [
        "A business that needs the SEO foundation built from scratch. AI visibility sits on top of ordinary SEO rather than replacing it, so a site with technical problems, thin content and inconsistent business information has to have those fixed first. That is more work than a maintenance plan covers",
        "A business competing nationally rather than locally. The local market is a different problem. Competing across the United States means more competitors, harder keywords and a longer timeline, and pricing that reflects it"
      ]
    },
    {
      "type": "p",
      "content": "We scope both before quoting, because quoting either from a list would be a guess. [AI SEO](/blog/what-is-ai-seo) explains why the foundation has to exist before the AI visibility work counts for anything."
    },
    {
      "type": "h2",
      "content": "What should be included at any price?"
    },
    {
      "type": "p",
      "content": "Regardless of budget, these are not extras."
    },
    {
      "type": "ul",
      "content": [
        "A written baseline, so progress can be measured rather than claimed",
        "A named set of keywords being tracked, agreed with you",
        "A monthly report showing what moved, what did not, and what was done",
        "Access to your own accounts, including Search Console and Google Business Profile",
        "A clear statement of what is not included"
      ]
    },
    {
      "type": "p",
      "content": "An agency unwilling to provide the first three is selling activity. The fourth matters more than it sounds: a business that does not own its own Search Console property cannot verify anything it is told."
    },
    {
      "type": "h2",
      "content": "How should you judge a quote?"
    },
    {
      "type": "p",
      "content": "Five questions. The answers separate a considered proposal from a template."
    },
    {
      "type": "ul",
      "content": [
        "What will you do in the first 30 days, specifically?",
        "Which keywords will you track, and what is my position on them today?",
        "Is content writing included, and how much?",
        "How do you build links, and can you show me examples from the last six months?",
        "What is not included in this price?"
      ]
    },
    {
      "type": "p",
      "content": "The fourth is the one that matters most. An agency that cannot show recent, genuine links either is not building them or is building the kind that need disavowing later."
    },
    {
      "type": "h2",
      "content": "Is SEO worth the money?"
    },
    {
      "type": "p",
      "content": "It depends on whether customers search for what you sell, and whether you can wait. SEO compounds, which means it is poor value in month two and good value in month twelve. A business needing inquiries next week should spend on advertising instead, and we will say so."
    },
    {
      "type": "p",
      "content": "Where customers do search and the timeline allows, the cost per inquiry falls over time in a way paid channels do not, because the work keeps producing after the spending stops. [The benefits of local SEO](/blog/local-seo-benefits) covers when that trade is worth making and when it is not."
    }
  ],
  // Supports /services/answer-engine-optimization. Targets "featured
  // snippet optimization" (390/mo, KD 38 in Semrush US).
  // 
  // Checked against aeo-vs-seo-vs-geo before writing: that article covers
  // the disciplines and never addresses snippet mechanics, so this stays
  // narrow and practical rather than repeating the AEO explainer.
  "featured-snippet-optimization": [
    {
      "type": "p",
      "content": "A featured snippet is the answer box above the ordinary results, with text lifted directly from a page. It is often called position zero, because it sits above the first result and frequently answers the question without anyone clicking."
    },
    {
      "type": "p",
      "content": "The useful thing to understand first is that Google does not award snippets to the best page. It extracts them from pages already appearing in the results for that query, and practitioners consistently observe that this means the first page. That single point determines the entire approach."
    },
    {
      "type": "h2",
      "content": "What is featured snippet optimization?"
    },
    {
      "type": "p",
      "content": "Featured snippet optimization is structuring content so Google can lift a clean answer from it for the answer box above the search results. Google selects snippets from pages already appearing in the results rather than evaluating pages independently, which in practice means a page has to rank on the first page before it is a candidate."
    },
    {
      "type": "p",
      "content": "The work is therefore formatting and clarity rather than authority. A page at position six with a well-formed answer regularly takes the snippet from the page at position one."
    },
    {
      "type": "h2",
      "content": "What formats does Google use?"
    },
    {
      "type": "table",
      "content": [
        [
          "Format",
          "When it appears",
          "What to write"
        ],
        [
          "Paragraph",
          "Definitions and direct questions",
          "40 to 60 words, answering in the first sentence"
        ],
        [
          "List",
          "Steps, rankings, or anything sequential",
          "A genuine ordered or unordered list under a clear heading"
        ],
        [
          "Table",
          "Comparisons, prices, specifications",
          "A real HTML table, not an image of one"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Paragraph snippets are the most common and the easiest to target deliberately. Tables are the least contested, because most pages present comparisons as prose or as images, neither of which can be extracted."
    },
    {
      "type": "h2",
      "content": "How do you structure a page to win one?"
    },
    {
      "type": "p",
      "content": "The pattern is consistent enough to be mechanical."
    },
    {
      "type": "ul",
      "content": [
        "Put the question in a heading, worded the way people search it",
        "Answer immediately beneath, in 40 to 60 words, with the answer in the first sentence",
        "Avoid opening with preamble. “There are several factors to consider” cannot be extracted as an answer",
        "Keep the answer self-contained, so it makes sense lifted out of the page",
        "Then expand underneath for the reader who wants more"
      ]
    },
    {
      "type": "p",
      "content": "That last point matters commercially. A snippet-ready paragraph followed by genuine depth serves both the extraction and the reader. A page that is only short answers ranks for nothing."
    },
    {
      "type": "tip",
      "content": "Read your answer paragraph on its own, with the heading, and nothing else. If it does not make sense in isolation, Google cannot use it."
    },
    {
      "type": "h2",
      "content": "How do you find snippets worth targeting?"
    },
    {
      "type": "p",
      "content": "Only pages already on page one are eligible, so the opportunity list is short and specific."
    },
    {
      "type": "ul",
      "content": [
        "Pull your Search Console queries where the page ranks between positions two and ten",
        "Search those queries and check whether a snippet is displayed",
        "Where one exists and a competitor holds it, read theirs and judge whether yours answers the question more directly",
        "Where no snippet exists, Google may not show one for that query, so do not force it"
      ]
    },
    {
      "type": "p",
      "content": "Queries phrased as questions, and those beginning with what, how, why or when, show snippets far more often than commercial queries. A search for a product rarely produces one."
    },
    {
      "type": "h2",
      "content": "Why does winning a snippet sometimes reduce traffic?"
    },
    {
      "type": "p",
      "content": "Because the answer is now on the results page. A searcher who wanted a definition has it, and does not click."
    },
    {
      "type": "p",
      "content": "That is not always a loss. Snippet exposure builds recognition, and for a business selling a service the searcher who needed a quick definition was rarely going to become a customer. A publisher paid by page views carries a genuine cost."
    },
    {
      "type": "p",
      "content": "The practical rule: answer the question completely enough to win the snippet, but structure the page so the next question is answered below. Readers who need more will click."
    },
    {
      "type": "h2",
      "content": "How do snippets relate to AI answers?"
    },
    {
      "type": "p",
      "content": "The same structure feeds both. A question-form heading with a short, self-contained answer beneath it is what Google extracts for a snippet and what AI tools quote when they assemble an answer. Our comparison of [featured snippets vs AI Overviews](/blog/featured-snippets-vs-ai-overviews) covers where the two formats differ, and the same answers also feed the related questions box, covered in [People Also Ask optimization](/blog/people-also-ask-optimization)."
    },
    {
      "type": "p",
      "content": "That overlap is why the work is worth doing even where snippets are scarce. [AEO vs SEO vs GEO](/blog/aeo-vs-seo-vs-geo) covers how the disciplines fit together, and our [answer engine optimization](/services/answer-engine-optimization) service applies the same structural work across a whole site."
    },
    {
      "type": "h2",
      "content": "What goes wrong most often?"
    },
    {
      "type": "ul",
      "content": [
        "Targeting queries the page does not rank for. Nothing below the first page is eligible",
        "Burying the answer under an introduction",
        "Answers that only make sense with the paragraph above them",
        "Presenting a comparison as an image, which cannot be extracted",
        "Marking up [FAQ schema](/blog/faq-schema) for questions that do not appear visibly on the page, which breaches Google's guidelines"
      ]
    },
    {
      "type": "p",
      "content": "The first is the most common by a distance. Snippet optimization on a page ranking at position thirty is wasted effort, and the ranking work has to come first."
    }
  ],
  // Supports /services/link-building-digital-pr. Targets "broken link
  // building" (2,400/mo, KD 34 in Semrush US).
  // 
  // Checked against link-building-strategies-2026 before writing: that
  // article lists nine tactics and broken link building is not one of
  // them, so there is no overlap. Digital PR and journalist sourcing were
  // dropped as article topics because that article already covers both.
  "broken-link-building": [
    {
      "type": "p",
      "content": "Somebody linked to a useful page five years ago. The page no longer exists. Their article still carries the link, and anyone clicking it hits a 404. They almost certainly do not know."
    },
    {
      "type": "p",
      "content": "Broken link building is telling them, and offering your page as the replacement. The reason it outperforms most outreach is simple: you are reporting a problem on their site rather than asking them for a favor."
    },
    {
      "type": "h2",
      "content": "What is broken link building?"
    },
    {
      "type": "p",
      "content": "Broken link building is the practice of finding dead outbound links on other websites, then contacting the owner to report the broken link and suggest your own page as a replacement. It works because the email is useful to the recipient before it asks for anything, which is unusual in link outreach."
    },
    {
      "type": "p",
      "content": "It also requires that you already have, or are prepared to build, a page genuinely equivalent to what was lost. That requirement is where most attempts quietly fail."
    },
    {
      "type": "h2",
      "content": "Why does it work better than ordinary outreach?"
    },
    {
      "type": "p",
      "content": "A typical outreach email asks a stranger to do unpaid work for the sender's benefit. Reply rates reflect that. A broken link email leads with something the recipient wants to know, because a page full of dead links reflects badly on them and costs them nothing to fix."
    },
    {
      "type": "table",
      "content": [
        [
          "",
          "Standard outreach",
          "Broken link outreach"
        ],
        [
          "Opening",
          "A request",
          "A problem on their site"
        ],
        [
          "Benefit to them",
          "None, usually",
          "A fixed page"
        ],
        [
          "Typical reply rate",
          "Low single digits",
          "Noticeably higher, still modest"
        ],
        [
          "Effort per link",
          "Low",
          "High, because of the research"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Worth saying plainly: higher than very low is still not high. Expect most emails to go unanswered, and judge the tactic on links earned per hour rather than on reply rate."
    },
    {
      "type": "h2",
      "content": "How do you find broken links worth pursuing?"
    },
    {
      "type": "p",
      "content": "Three approaches, in rough order of how well they work."
    },
    {
      "type": "ul",
      "content": [
        "Find a resource page in your industry, run it through a link checker, and look for dead outbound links. Resource pages exist to link out, so the owner has an active interest in keeping them working",
        "Find a competitor or industry site that shut down, then look at who linked to it. Every one of those links is now broken and every one needs replacing",
        "Check the backlink profile of a page that moved without a redirect. The links still point at the old URL"
      ]
    },
    {
      "type": "p",
      "content": "The second is the most productive and the least used. When a well-linked site in your sector disappears, it leaves dozens or hundreds of broken links behind, all pointing at content somebody once judged worth citing."
    },
    {
      "type": "tip",
      "content": "Check whether the dead page is on the Wayback Machine before contacting anyone. Reading what it actually said is the difference between offering a genuine replacement and offering something vaguely related, which is the difference between a reply and silence."
    },
    {
      "type": "h2",
      "content": "What should the email say?"
    },
    {
      "type": "p",
      "content": "Short, specific, and useful before it is self-interested. Four sentences is usually enough."
    },
    {
      "type": "ul",
      "content": [
        "Name the exact page of theirs that has the problem, with the URL",
        "Quote the broken link and the anchor text it sits behind",
        "Mention your replacement in one line, without a pitch",
        "Stop. No paragraph about your company, no follow-up sequence of five emails"
      ]
    },
    {
      "type": "p",
      "content": "The most common failure is making the email about yourself. A recipient who can see in three seconds that something on their site is broken will usually check it. A recipient who has to read two paragraphs about your agency first will not."
    },
    {
      "type": "h2",
      "content": "When does broken link building not work?"
    },
    {
      "type": "p",
      "content": "Four situations where the time is better spent elsewhere. Most guides omit these, which is why the tactic has a reputation for being more effective than it usually is."
    },
    {
      "type": "ul",
      "content": [
        "You have nothing equivalent to offer. Suggesting a loosely related page instead of a genuine replacement is ignored, and writing a whole replacement article for one link rarely pays",
        "The broken link is old and the page is abandoned. Nobody is maintaining it, so nobody will fix it",
        "The site is large enough to have a process. Big publishers rarely act on an email from a stranger about one dead link",
        "The link is to something you cannot credibly replace, such as original research or a proprietary tool"
      ]
    },
    {
      "type": "p",
      "content": "There is also a volume problem. Finding, verifying and writing a genuinely personalized email takes real time, and the yield is a small fraction of what is sent. It suits a focused campaign rather than an ongoing program."
    },
    {
      "type": "h2",
      "content": "How does it compare with other link tactics?"
    },
    {
      "type": "p",
      "content": "Broken link building is slow, honest and reliable at small scale. It will not build a link profile on its own, and anyone presenting it as a primary strategy is selling effort rather than results."
    },
    {
      "type": "p",
      "content": "Our [link building and digital PR](/services/link-building-digital-pr) work treats it as one tactic among several, and [nine white-hat link building strategies](/blog/link-building-strategies-2026) covers the others, including digital PR and becoming a source for journalists."
    },
    {
      "type": "h2",
      "content": "What does a realistic campaign look like?"
    },
    {
      "type": "p",
      "content": "Numbers, so the expectation is set before the work starts rather than after."
    },
    {
      "type": "table",
      "content": [
        [
          "Stage",
          "Typical volume",
          "Note"
        ],
        [
          "Opportunities found",
          "100",
          "Dead links on relevant pages"
        ],
        [
          "Worth contacting",
          "30 to 40",
          "Remaining once the page is confirmed maintained and a genuine replacement exists"
        ],
        [
          "Emails sent",
          "30 to 40",
          "Each written individually"
        ],
        [
          "Replies",
          "A handful",
          "Most never respond"
        ],
        [
          "Links earned",
          "A few",
          "Good campaigns do better, many do worse"
        ]
      ]
    },
    {
      "type": "p",
      "content": "That is a realistic shape for a focused effort. Anyone quoting a conversion rate that makes this look easy is describing a campaign they have not run."
    },
    {
      "type": "h2",
      "content": "Is it worth doing?"
    },
    {
      "type": "p",
      "content": "A business with few referring domains should do it, because the alternative tactics are slower still and the links earned are genuinely editorial. A site already building links steadily should treat it as a supplement rather than a priority."
    },
    {
      "type": "p",
      "content": "The honest summary: a reliable way to earn a small number of real links, worth the time when the alternative is buying links, and not a strategy on its own."
    }
  ],
  // Supports /services/google-business-profile-optimization. Targets
  // "google business profile categories" (140/mo, KD 19 in Semrush US).
  // 
  // Small volume, very low difficulty, and the primary category is the
  // strongest single relevance signal in a profile, so it earns its place.
  "google-business-profile-categories": [
    {
      "type": "p",
      "content": "Categories decide which searches a Google Business Profile is eligible for. Not which it ranks highly for, which it is considered for at all. A profile in the wrong primary category is invisible for the searches that matter regardless of how complete the rest of it is."
    },
    {
      "type": "p",
      "content": "It is also the setting most often chosen carelessly, usually at signup, by somebody picking whichever option sounded broadest."
    },
    {
      "type": "h2",
      "content": "What are Google Business Profile categories?"
    },
    {
      "type": "p",
      "content": "Categories are the labels describing what a business does, chosen from a fixed list Google maintains. Every profile has one primary category and may add up to nine secondary ones. The primary category carries far more weight than the rest combined and determines which searches the profile can appear for."
    },
    {
      "type": "p",
      "content": "The list is fixed and Google states plainly that you cannot create your own. The set changes periodically as Google adds and retires options, so a category unavailable last year may exist now."
    },
    {
      "type": "h2",
      "content": "How do you choose the primary category?"
    },
    {
      "type": "p",
      "content": "Google publishes four rules for this, and they are worth following literally rather than interpreting. Select a primary category that best describes the business. Choose a specific category from the list rather than a broad one, so a nail salon selects Nail Salon rather than Salon. Choose the fewest categories needed to describe the core business. And select categories completing the statement \"this business IS a\" rather than \"this business HAS a\"."
    },
    {
      "type": "ul",
      "content": [
        "A plumber who also fits bathrooms is a Plumber, not a Bathroom Remodeler",
        "A marketing agency doing mostly SEO is still a Marketing Agency, even though narrower categories exist and sound more precise",
        "A restaurant that also does takeaway is a Restaurant, because that is the primary trade"
      ]
    },
    {
      "type": "p",
      "content": "Two useful checks. Look at what the businesses already ranking for your main search use, since Google is telling you what it considers relevant. And ask what a customer would call you, because categories map to how people search rather than to how businesses describe themselves."
    },
    {
      "type": "p",
      "content": "A category can be technically accurate and still attract the wrong people. We set our own profile to Internet Marketing Service, which describes the work correctly, and began receiving inquiries from people looking for broadband and home internet connections. The category was right about the service and wrong about the intent behind the search."
    },
    {
      "type": "p",
      "content": "Marketing Agency produced fewer inquiries and far more relevant ones. That is the trade worth making, and it is why the real test is what a customer would type rather than which label describes the work most precisely."
    },
    {
      "type": "tip",
      "content": "Two mistakes pull in opposite directions. Choosing a broader category to cover more searches usually produces fewer appearances, because broad categories are more competitive. Choosing a narrower one that sounds precise can attract entirely the wrong audience, as Internet Marketing Service did for us."
    },
    {
      "type": "h2",
      "content": "What if no category fits your business?"
    },
    {
      "type": "p",
      "content": "Google's instruction is direct: if the specific category you want is not available, select a general category that describes the business. You cannot create your own, and Google's documentation describes no process for requesting a new one."
    },
    {
      "type": "p",
      "content": "That leaves three things to do with the gap. Use the nearest general category as primary. Put the specifics in the services section, which accepts free text and is where a narrower description belongs. And make sure the website says plainly what the business does, since Google reads it alongside the profile."
    },
    {
      "type": "p",
      "content": "Check again periodically. Google adds categories as industries change, and a business that settled for a general option two years ago may now have a better match available."
    },
    {
      "type": "h2",
      "content": "How many secondary categories should you add?"
    },
    {
      "type": "p",
      "content": "Only the ones genuinely describing services you provide. Adding every plausible option dilutes relevance rather than widening reach."
    },
    {
      "type": "p",
      "content": "Three to five is typical for a focused business. A profile with nine unrelated categories signals uncertainty about what the business is, and Google treats uncertain profiles as weaker candidates."
    },
    {
      "type": "ul",
      "content": [
        "Add a secondary category only if you would be happy receiving that inquiry",
        "Each should correspond to something on your website, so the profile and site agree",
        "Review them when services change, since old categories linger"
      ]
    },
    {
      "type": "h2",
      "content": "Should you change your primary category?"
    },
    {
      "type": "p",
      "content": "Sometimes, and carefully. A wrong primary category is worth correcting, because it caps everything else. But category changes are among the edits most likely to trigger a review, and occasionally a suspension."
    },
    {
      "type": "ul",
      "content": [
        "Change one thing at a time, and nothing else for a week or two either side",
        "Make sure the website supports the new category before changing it",
        "Expect a short period of ranking movement while Google reassesses",
        "Keep the old category as a secondary if it still describes something you do"
      ]
    },
    {
      "type": "p",
      "content": "[Why a Google Business Profile gets suspended](/blog/google-business-profile-suspended) covers what to do if an edit triggers one."
    },
    {
      "type": "h2",
      "content": "How do categories interact with services and the website?"
    },
    {
      "type": "p",
      "content": "Categories make a profile eligible. Services, the description and the website decide how well it competes once eligible."
    },
    {
      "type": "p",
      "content": "A profile categorized as Plumber, listing emergency leak repair among its services, linked to a website with a page about emergency leak repair, is a far stronger candidate for that search than a profile with the right category alone. The three have to agree."
    },
    {
      "type": "p",
      "content": "That alignment is most of what our [Google Maps SEO work](/services/google-business-profile-optimization) does, and it is why the profile and the website are treated as one job rather than two."
    },
    {
      "type": "h2",
      "content": "What goes wrong most often?"
    },
    {
      "type": "ul",
      "content": [
        "A primary category chosen at signup and never revisited, often broader than the business actually is",
        "Nine categories added in the belief that more means wider reach",
        "Categories describing services the website never mentions",
        "A category left behind after the business changed what it does",
        "Two locations of the same business using different primary categories without reason"
      ]
    },
    {
      "type": "p",
      "content": "All five are quick to fix and all five cap performance until they are."
    }
  ],
  // Supports /services/google-business-profile-optimization. Targets
  // "how to respond to google reviews" (880/mo, KD 29 in Semrush US).
  // 
  // Includes the negative-review response structure, which is what people
  // are actually looking for when they search this.
  "how-to-respond-to-google-reviews": [
    {
      "type": "p",
      "content": "Most businesses reply to reviews as though they are writing to the reviewer. They are not. The reviewer has already formed their opinion and left. The reply is read by the next customer, who is deciding whether to call."
    },
    {
      "type": "p",
      "content": "That single shift changes what a good reply looks like, and it matters most on the reviews you least want to answer."
    },
    {
      "type": "h2",
      "content": "How should you respond to Google reviews?"
    },
    {
      "type": "p",
      "content": "Reply to every review within a few days, keep it short, and write for the customer reading it rather than the one who left it. Thank positive reviewers by name and mention the specific service. Answer negative reviews calmly with a correction of fact and an offer to resolve it, never with an argument."
    },
    {
      "type": "p",
      "content": "Google documents that review count and positive ratings help local ranking. It does not say the same about replying, describing replies instead as showing customers you value their feedback and helping a business stand out. Replying is reputation work that supports review volume rather than a ranking factor in itself."
    },
    {
      "type": "h2",
      "content": "Responding to positive reviews"
    },
    {
      "type": "p",
      "content": "Short, specific, and not identical to the last twelve. A wall of “Thank you for your feedback!” replies reads as automated, which undermines the reviews themselves."
    },
    {
      "type": "ul",
      "content": [
        "Use the reviewer's first name",
        "Mention the specific job or service, which also puts natural service language on the profile",
        "Keep it to two sentences",
        "Vary the wording, because the replies are read as a group"
      ]
    },
    {
      "type": "p",
      "content": "Worth knowing: review replies are indexed. Mentioning the service and the area naturally is legitimate, and stuffing keywords into replies is obvious and counterproductive."
    },
    {
      "type": "h2",
      "content": "Responding to negative reviews"
    },
    {
      "type": "p",
      "content": "This is the part worth getting right, because a well-handled complaint persuades more effectively than a five-star review. Readers expect some unhappy customers. What they are judging is how the business behaves."
    },
    {
      "type": "p",
      "content": "A structure that works, in four short parts:"
    },
    {
      "type": "table",
      "content": [
        [
          "Part",
          "What it does",
          "Example"
        ],
        [
          "Acknowledge",
          "Shows the complaint was read",
          "Thank you for raising this, and I am sorry the visit did not go as planned."
        ],
        [
          "Correct, if needed",
          "Gives readers the facts without arguing",
          "Our records show the appointment was booked for the Tuesday rather than the Monday."
        ],
        [
          "Take it offline",
          "Shows willingness without litigating in public",
          "I would like to sort this out. Please call us on the number on our profile."
        ],
        [
          "Sign off",
          "Puts a person behind the business",
          "Charlotte, Rizing Metrics"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Four sentences, no defensiveness, no long explanation. Length reads as guilt even when the business is in the right."
    },
    {
      "type": "h2",
      "content": "What should you avoid?"
    },
    {
      "type": "ul",
      "content": [
        "Arguing. Nobody reading a public argument concludes the business won it",
        "Writing more than the reviewer did. A long rebuttal makes a small complaint look significant",
        "Mentioning private details such as what was paid or what was discussed. Some sectors treat this as a legal problem as well as a presentational one",
        "Copying the same reply to every review",
        "Asking the reviewer to take the review down inside the reply itself",
        "Waiting weeks. A reply added months later reads as damage control"
      ]
    },
    {
      "type": "tip",
      "content": "Write the reply, then leave it an hour before posting. Almost every reply that caused a problem was written within ten minutes of reading the review."
    },
    {
      "type": "h2",
      "content": "What about reviews you believe are fake?"
    },
    {
      "type": "p",
      "content": "Report it, then reply anyway. Removal is slow and frequently refused, and in the meantime the reply is what readers see. The full reporting and appeal process is in [how to remove fake Google reviews](/blog/how-to-remove-fake-google-reviews)."
    },
    {
      "type": "ul",
      "content": [
        "Flag the review through the Google Business Profile interface, selecting the policy you believe it breaches",
        "Reply calmly, stating that you have no record of this customer and inviting them to contact you directly",
        "Keep any evidence, such as booking records showing no matching appointment",
        "Never accuse the reviewer of being a competitor in public, even when you are confident"
      ]
    },
    {
      "type": "p",
      "content": "A measured reply to an unfair review is unusually persuasive, because readers can usually tell. The business that stays calm against an obviously unfair complaint gains more than it lost."
    },
    {
      "type": "h2",
      "content": "How does replying affect rankings?"
    },
    {
      "type": "p",
      "content": "Google lists prominence as one of three local ranking factors, and states that more reviews and positive ratings can help local ranking. Replying is not named as a ranking factor. What it does is encourage more reviews, and those do count."
    },
    {
      "type": "p",
      "content": "The effect is indirect. A business that replies consistently tends to accumulate more reviews, and review volume is documented as a ranking input. Replies alone will not overcome a weak profile. [How to rank in the Google map pack](/blog/how-to-rank-in-the-google-map-pack) covers how the rest of it is decided."
    },
    {
      "type": "h2",
      "content": "How quickly should you reply?"
    },
    {
      "type": "p",
      "content": "Two to three days is the right window. Fast enough to look attentive, slow enough to have calmed down about the difficult ones."
    },
    {
      "type": "p",
      "content": "Set a recurring reminder rather than relying on notifications, which are easy to miss. Our [Google Maps SEO service](/services/google-business-profile-optimization) includes review monitoring for exactly this reason: the businesses that fall behind are rarely unwilling, they simply stop noticing."
    }
  ],
  // Supports /services/google-business-profile-optimization. Targets
  // "google business profile suspended" (320/mo, KD 26 in Semrush US).
  // 
  // Written as a recovery procedure rather than an explainer, because
  // somebody searching this has a profile down right now and needs steps.
  "google-business-profile-suspended": [
    {
      "type": "p",
      "content": "A suspension removes your business from Google Maps and from local search results immediately. Customers searching for you by name may still find the website, but the listing with the phone number, the hours and the reviews is gone, and so is every call that came through it."
    },
    {
      "type": "p",
      "content": "Google sends a one-line notice and no explanation. The work is therefore diagnostic before it is procedural: you have to establish which rule was triggered before an appeal has any chance."
    },
    {
      "type": "h2",
      "content": "Why is my Google Business Profile suspended?"
    },
    {
      "type": "p",
      "content": "Most suspensions come from a small number of causes: an address that cannot be verified, a business name containing keywords, a category that does not match what the business does, recent edits that looked suspicious, or a business type Google does not allow at a residential address. Google rarely states which one applies."
    },
    {
      "type": "p",
      "content": "Suspensions also arrive in two forms, and the difference matters."
    },
    {
      "type": "table",
      "content": [
        [
          "Type",
          "What happens",
          "What it means"
        ],
        [
          "Soft suspension",
          "The listing stays visible but you lose the ability to manage it",
          "Usually an edit or ownership issue"
        ],
        [
          "Hard suspension",
          "The listing disappears from Maps and local results entirely",
          "A guideline violation, and reviews are removed with it"
        ]
      ]
    },
    {
      "type": "p",
      "content": "A hard suspension also takes the reviews down. They return if the profile is reinstated, which is one reason appealing matters more than starting a new listing."
    },
    {
      "type": "h2",
      "content": "What causes most suspensions?"
    },
    {
      "type": "p",
      "content": "Ordered roughly by how often each turns out to be the cause."
    },
    {
      "type": "ul",
      "content": [
        "Keywords in the business name. “Smith Plumbing Lexington Park Emergency Repair” when the registered name is “Smith Plumbing”. This is the most common cause by a wide margin",
        "An address that cannot be verified, including virtual offices, coworking desks and mail forwarding addresses",
        "A service-area business displaying a street address when it should be hidden",
        "A category that does not match the business, often chosen because it seemed to carry more search volume",
        "Several edits made in quick succession, particularly to the name, address or category together",
        "A business type with extra scrutiny, such as locksmiths, towing, legal services and some home services",
        "Multiple listings for the same business at the same address"
      ]
    },
    {
      "type": "tip",
      "content": "Check your business name against the name on your signage, your invoices and your registration documents. If the profile name contains anything those do not, that is almost certainly the cause."
    },
    {
      "type": "h2",
      "content": "What should you do first?"
    },
    {
      "type": "p",
      "content": "Creating a new listing is the wrong move. A second profile for the same business is itself a guideline violation, and it removes the possibility of recovering the original along with its reviews."
    },
    {
      "type": "ul",
      "content": [
        "Take screenshots of the profile as it stands, including the name, address, categories and hours",
        "Check your email for the suspension notice, which occasionally names the policy",
        "Compare the profile name against your registration documents and signage",
        "Confirm the address matches what appears on your utility bill or lease",
        "List every change made in the last 30 days, since a recent edit is often the trigger"
      ]
    },
    {
      "type": "p",
      "content": "Fix the obvious problem before appealing. An appeal submitted while the profile still breaches a guideline is refused, and repeated refusals make the next one harder."
    },
    {
      "type": "h2",
      "content": "How does reinstatement work?"
    },
    {
      "type": "p",
      "content": "Submit a reinstatement request through the Google Business Profile help page, selecting the suspended profile and describing the business honestly. The form asks for evidence, and the evidence is what decides the outcome."
    },
    {
      "type": "ul",
      "content": [
        "A photograph of permanent signage showing the business name at the address",
        "A utility bill or lease in the business name at that address",
        "Business registration or license documents",
        "Photographs of the premises, including the exterior and any vehicles with branding"
      ]
    },
    {
      "type": "p",
      "content": "Google publishes no timeline for reinstatement. Reported experience generally runs from a few days to a couple of weeks. A refusal can be appealed again, but only with something new: resubmitting the same request unchanged almost never succeeds."
    },
    {
      "type": "h2",
      "content": "What if the appeal is refused?"
    },
    {
      "type": "p",
      "content": "A refusal means Google was not satisfied by the evidence, not that the case is closed. The productive response is to work out what was missing rather than to resubmit."
    },
    {
      "type": "ul",
      "content": [
        "Signage is the most common gap. A business with no visible permanent sign struggles to prove a physical presence",
        "Documents that disagree with the profile, usually an old address or a slightly different legal name",
        "A business type requiring additional license documentation, such as locksmiths or legal services",
        "A category that still does not match the evidence submitted"
      ]
    },
    {
      "type": "p",
      "content": "Where the business genuinely operates from a home address without signage, a service-area profile with the address hidden is the correct structure, and reinstatement is usually possible once it is set up that way. The [service area business SEO guide](/blog/service-area-business-seo) covers that setup."
    },
    {
      "type": "h2",
      "content": "How do you avoid it happening again?"
    },
    {
      "type": "p",
      "content": "Suspensions are preventable, and the preventive work is the same work that improves ranking."
    },
    {
      "type": "ul",
      "content": [
        "Use the registered business name exactly, with no added keywords or locations",
        "Keep the name, address and phone number identical across the profile, the website and every directory",
        "Change one thing at a time, and leave a few days between edits",
        "Hide the street address if you serve customers at their location rather than yours",
        "Keep registration documents, a utility bill and a photograph of signage ready, so an appeal takes hours rather than days"
      ]
    },
    {
      "type": "p",
      "content": "Keyword stuffing the business name is worth singling out. It occasionally produces a short-term ranking gain, which is why people do it, and it is the single most common reason profiles are suspended. Our [Google Maps SEO](/services/google-business-profile-optimization) work never touches it for that reason."
    },
    {
      "type": "h2",
      "content": "Does a suspension affect anything else?"
    },
    {
      "type": "p",
      "content": "The website is unaffected, and organic rankings continue as before. What disappears is map pack visibility, which for most local businesses is where the calls come from. [How to rank in the Google map pack](/blog/how-to-rank-in-the-google-map-pack) covers what that block is worth."
    },
    {
      "type": "p",
      "content": "Reviews are widely reported to return with a reinstated profile rather than being lost permanently, though Google does not document this. Either way, a new listing starts with none, which is the strongest argument for appealing rather than abandoning the original."
    }
  ],
  // Supports /services/local-seo. Targets "local seo benefits" (880/mo,
  // KD 30) and "why is local seo important" (880/mo, KD 43). The bigger
  // terms were rejected on difficulty: "local seo" is KD 84 and "what is
  // local seo" is KD 63, neither reachable at the current backlink profile.
  //
  // The differentiator is the section naming when local SEO is a poor
  // investment. Every competing article lists benefits and none say that.
  "local-seo-benefits": [
    {
      "type": "p",
      "content": "Every article about local SEO lists the same benefits. More visibility, more calls, more customers. All true, all useless, because none of them tell you whether it is worth the money for your business specifically."
    },
    {
      "type": "p",
      "content": "This one covers what local SEO actually changes, with the mechanism behind each benefit, and then the cases where it is a poor investment. The second half is the part nobody writes, and it is the part that makes the first half worth reading."
    },
    {
      "type": "h2",
      "content": "What are the benefits of local SEO?"
    },
    {
      "type": "p",
      "content": "Local SEO improves visibility for customers searching nearby, which produces higher-intent inquiries than most marketing channels. The main benefits are appearing in the map pack above ordinary results, reaching people at the moment they need a service, and compounding returns, because the work keeps producing after the spending stops."
    },
    {
      "type": "p",
      "content": "Each of those is explained below, along with what has to be true for it to apply to you."
    },
    {
      "type": "h2",
      "content": "The inquiries arrive with higher intent"
    },
    {
      "type": "p",
      "content": "Somebody searching for a plumber in their town has a problem now. They are not researching, comparing or browsing. That is a different person from the one who clicked a display advert, and they convert at a rate that makes the comparison awkward for other channels."
    },
    {
      "type": "p",
      "content": "This is the benefit that matters most and the one least often measured properly. Ten calls from local search are usually worth more than a hundred visits from broad content, and businesses that judge local SEO on traffic volume consistently undervalue it."
    },
    {
      "type": "h2",
      "content": "The map pack sits above everything else"
    },
    {
      "type": "p",
      "content": "Three businesses appear with a map above the ordinary search results, carrying the phone number, hours and reviews. That block frequently fills a phone screen before a single organic result appears."
    },
    {
      "type": "p",
      "content": "A customer who calls from the map pack never scrolls to the organic list, which means the business ranking first organically loses that inquiry entirely. We cover how that block is chosen in [how to rank in the Google map pack](/blog/how-to-rank-in-the-google-map-pack)."
    },
    {
      "type": "h2",
      "content": "The returns compound rather than stopping"
    },
    {
      "type": "p",
      "content": "Paid advertising stops the moment the budget stops. Local SEO behaves differently, because reviews accumulate, citations stay built, and a Google Business Profile that has been active for two years carries weight a new one does not."
    },
    {
      "type": "p",
      "content": "That is also why it is slow at the start. The compounding works both directions, and the first three months rarely look impressive."
    },
    {
      "type": "table",
      "content": [
        [
          "",
          "Paid search",
          "Local SEO"
        ],
        [
          "Results begin",
          "Immediately",
          "Weeks to months"
        ],
        [
          "Results stop",
          "When spending stops",
          "Decays slowly"
        ],
        [
          "Cost per inquiry over time",
          "Roughly flat",
          "Falls"
        ],
        [
          "Competitor can copy it",
          "Instantly, by outbidding",
          "Slowly, by doing the work"
        ]
      ]
    },
    {
      "type": "h2",
      "content": "It builds trust before anyone visits your website"
    },
    {
      "type": "p",
      "content": "A complete profile with recent reviews, correct hours and photographs is itself a credential. Most customers form a judgment from that block alone, and a business with eleven reviews from last year loses to one with sixty from last month before either website is opened."
    },
    {
      "type": "p",
      "content": "This benefit is invisible in analytics. Nobody records the customer who chose a competitor because the hours looked outdated, which is why it is persistently underrated."
    },
    {
      "type": "h2",
      "content": "It feeds AI answers as well as search results"
    },
    {
      "type": "p",
      "content": "AI tools answering a question about local businesses assemble the answer from several sources at once, including the business profile, directory listings and reviews. The consistency work that improves local search is the same work that decides whether an AI tool names you."
    },
    {
      "type": "p",
      "content": "That overlap is genuine rather than a marketing claim. A business with contradictory information across directories is a weak candidate for both, and fixing it improves both at the same time. Our [local SEO services in Maryland](/services/local-seo) treat them as one job for that reason."
    },
    {
      "type": "h2",
      "content": "When local SEO is not worth the money"
    },
    {
      "type": "p",
      "content": "Four situations where the honest answer is to spend elsewhere. Any agency that cannot name these is selling rather than advising."
    },
    {
      "type": "ul",
      "content": [
        "Your customers are not nearby. A business selling nationally online gains little from local search, because the map pack only reaches people in your area. Organic and AI visibility matter far more",
        "You already dominate a small market. A town with three competitors where your profile already appears first leaves little remaining gain. Money is better spent on conversion or on reaching a wider area",
        "The business is too new to have anything to optimize. No reviews, no history, no completed profile. Spend the first months getting customers and asking them for reviews, then start",
        "You cannot answer the phone. Local SEO produces calls. A business that misses them is paying to generate inquiries for its competitors, and that is a staffing problem rather than a marketing one"
      ]
    },
    {
      "type": "tip",
      "content": "The fourth is more common than it sounds. Work out what happens to a call arriving at four on a Friday afternoon before spending anything on local visibility."
    },
    {
      "type": "h2",
      "content": "How long before the benefits appear?"
    },
    {
      "type": "p",
      "content": "A business with a verified profile, correct categories and consistent information can see movement within weeks. Starting from an unverified profile, inconsistent listings and no reviews usually takes several months, because the foundation has to exist before anything compounds."
    },
    {
      "type": "p",
      "content": "Market density matters as much as the work. A town with four competitors behaves differently from a city with four hundred, and the honest answer in a dense market is that it takes longer and may never reach the top three."
    },
    {
      "type": "h2",
      "content": "How should the benefits be measured?"
    },
    {
      "type": "p",
      "content": "Not by traffic. Local SEO frequently produces calls rather than visits, so a business judging it on sessions will conclude it is not working while the phone rings more than it used to."
    },
    {
      "type": "ul",
      "content": [
        "Discovery searches in Google Business Profile insights, meaning people who found you without knowing your name",
        "Calls and direction requests from the profile",
        "Position for a fixed set of queries, measured from points across your service area rather than from your own phone",
        "Review count and ratings, which Google documents as contributing to local ranking"
      ]
    },
    {
      "type": "p",
      "content": "Branded search rising on its own usually means something else is working. Discovery searches rising is the number that shows local visibility improving."
    },
    {
      "type": "h2",
      "content": "The short version"
    },
    {
      "type": "p",
      "content": "Local SEO earns its place when customers are nearby, when the phone gets answered, and when the business is prepared to wait a few months before judging it. Where those three hold, the inquiries are higher intent and cheaper over time than almost anything else available."
    },
    {
      "type": "p",
      "content": "Where they do not hold, say so and spend the money somewhere it works. [Why a business disappears from Google](/blog/why-is-my-business-not-showing-up-on-google) covers the diagnostic side if visibility has dropped rather than never existed."
    }
  ],
  // Supports /services/local-seo. Primary keyword "google map pack"
  // (720/mo, KD 15 in Semrush US), with "how to rank in map pack" (50/mo,
  // KD 6) as a secondary. Both are the softest local keywords available.
  //
  // The article states plainly that distance cannot be optimized, which is
  // the thing competitor pages avoid. That honesty is the differentiator,
  // and it is consistent with what the rest of the blog argues.
  "how-to-rank-in-the-google-map-pack": [
    {
      "type": "p",
      "content": "Three businesses appear above the ordinary search results when somebody searches for a local service. That block is the map pack, and for most local businesses it matters more than anything below it. It sits higher on the page, it carries the phone number and the reviews, and on a phone it frequently fills the screen before a single organic result appears."
    },
    {
      "type": "p",
      "content": "The businesses in that block are not chosen the way organic results are. Understanding the difference is what separates local SEO work that moves the needle from local SEO work that produces activity reports."
    },
    {
      "type": "h2",
      "content": "What is the Google map pack?"
    },
    {
      "type": "p",
      "content": "The Google map pack is the group of three local businesses shown with a map above the ordinary search results. Appearing there usually matters more than ranking first in the organic list, because it sits higher on the page and carries the phone number, opening hours and reviews a customer is looking for."
    },
    {
      "type": "p",
      "content": "Google also calls it the local pack. Some search results show a slightly different version with more listings, and clicking through opens the full Google Maps results, where the ranking is calculated the same way."
    },
    {
      "type": "p",
      "content": "The critical point is that the map pack draws from Google Business Profiles rather than from websites. Your website still matters, as explained below, but the listing itself is what appears."
    },
    {
      "type": "h2",
      "content": "How does Google decide who appears in the map pack?"
    },
    {
      "type": "p",
      "content": "Google states three factors: distance, relevance and prominence. Distance is how close the business is to the searcher, relevance is how well it matches what was asked, and prominence is how well known and well regarded the business appears to be across the web."
    },
    {
      "type": "table",
      "content": [
        [
          "Factor",
          "What it means",
          "How much control you have"
        ],
        [
          "Distance",
          "How close your business is to the person searching",
          "None. This is the one that cannot be optimized"
        ],
        [
          "Relevance",
          "How well your profile and website match the search",
          "High. Categories, services, content"
        ],
        [
          "Prominence",
          "Reviews, citations, links and overall reputation",
          "High, but it takes time to build"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Distance being unchangeable is the single most important thing to understand about local search, and it is the thing most agencies avoid saying. A business in Lexington Park will not appear in the map pack for somebody searching in Baltimore, no matter how good its SEO is. The work is about being the strongest candidate within your own service area."
    },
    {
      "type": "tip",
      "content": "Any agency promising map pack rankings across a whole state is either misunderstanding how local search works or hoping you do not. Ask them to explain how distance is handled before signing anything."
    },
    {
      "type": "h2",
      "content": "Why do map pack results change depending on where you are standing?"
    },
    {
      "type": "p",
      "content": "Because the search is resolved against the searcher's location rather than against a fixed list. The same query typed in two neighbourhoods returns two different sets of businesses."
    },
    {
      "type": "p",
      "content": "This is why checking your own ranking by searching on your phone is misleading. You are standing at your business, so you see yourself. A customer three miles away sees something different, and a customer searching from a different town sees a different list entirely."
    },
    {
      "type": "p",
      "content": "It is also why “near me” searches cannot be ranked for nationally. The phrase resolves to wherever the person is, so the realistic question is not whether you rank for “local seo services near me” but whether you appear for people near you."
    },
    {
      "type": "h2",
      "content": "What should you fix first?"
    },
    {
      "type": "p",
      "content": "The order below reflects what usually produces the largest change for the least work. Most businesses skip straight to the fifth item and wonder why nothing moves."
    },
    {
      "type": "ul",
      "content": [
        "Claim and verify the Google Business Profile. An unverified profile cannot rank, and a surprising number of businesses have a profile someone else created years ago",
        "Choose the correct primary category. This is the single strongest relevance signal in the profile, and the wrong choice caps everything that follows",
        "Make the name, address and phone number identical everywhere they appear. Not similar. Identical",
        "Fill in services, hours, service area and description properly, using the words customers actually use",
        "Build reviews steadily, because Google documents that more reviews and positive ratings help local ranking. Reply to them as well, which encourages more. See [how to get more Google reviews](/blog/how-to-get-more-google-reviews)",
        "Add local relevance to the website, so the pages support what the profile claims"
      ]
    },
    {
      "type": "h2",
      "content": "Does the website still matter if the map pack comes from the profile?"
    },
    {
      "type": "p",
      "content": "Yes, considerably. Google reads the website to decide whether the profile is telling the truth. A profile claiming six services, linked to a site that mentions two, is a weaker candidate than a profile whose website confirms everything it says."
    },
    {
      "type": "p",
      "content": "The website also carries the relevance signals for the specific services someone searched for. A plumber whose site has a page about emergency leak repair is a better match for that search than one with a single page listing twelve services as bullet points."
    },
    {
      "type": "p",
      "content": "That is why our [local SEO services in Maryland](/services/local-seo) treat the profile and the website as one job rather than two."
    },
    {
      "type": "h2",
      "content": "How long does it take to appear in the map pack?"
    },
    {
      "type": "p",
      "content": "A business with a verified profile, correct categories and consistent information can move within weeks. A business starting with an unverified profile, inconsistent listings across directories and no reviews should expect several months, because the foundation has to exist before anything else counts."
    },
    {
      "type": "p",
      "content": "Competitiveness matters as much as the work. A town with four plumbers behaves differently from a city with four hundred, and the honest answer in a dense market is that it takes longer and may not reach the top three at all."
    },
    {
      "type": "h2",
      "content": "What actually stops businesses appearing?"
    },
    {
      "type": "p",
      "content": "These are the causes we find most often, roughly in order of how frequently they turn out to be the problem."
    },
    {
      "type": "ul",
      "content": [
        "Unverified profile, or a duplicate profile competing with the real one",
        "Wrong primary category, usually something broader than the business actually does",
        "Business information that disagrees across directories, most often an old phone number or a former address",
        "Too few reviews, or a long gap since the last one",
        "Service area set far wider than the business realistically serves, which dilutes relevance rather than extending reach",
        "A website that does not confirm what the profile claims"
      ]
    },
    {
      "type": "p",
      "content": "Notice that only the last one is a website problem. Most map pack failures are profile and consistency problems, which is why work that focuses only on the site often changes nothing."
    },
    {
      "type": "h2",
      "content": "How should you measure map pack performance?"
    },
    {
      "type": "p",
      "content": "Not by searching for yourself. Your location, your search history and your logged-in account all distort what you see, and you will consistently see a better result than your customers do. The [local SEO audit](/blog/local-seo-audit) shows how to check rankings across your whole service area instead."
    },
    {
      "type": "p",
      "content": "Use a location-based rank tracker that reports position from specific points across your service area, or at minimum check Google Business Profile insights for how many people found you through discovery searches rather than by name. The second number is the one that grows when local SEO is working."
    },
    {
      "type": "tip",
      "content": "A rising count of discovery searches, where somebody found you without knowing your name, is the clearest sign that local visibility is improving. Branded searches rising on their own usually means marketing elsewhere is working."
    },
    {
      "type": "h2",
      "content": "Is the map pack worth prioritising over organic rankings?"
    },
    {
      "type": "p",
      "content": "Businesses that depend on nearby customers should treat it as the priority. The map pack appears above the organic results, carries the phone number, and on mobile often occupies the entire first screen. A customer who calls from it never reaches the organic list at all."
    },
    {
      "type": "p",
      "content": "Businesses serving customers nationally face a different balance, because the map pack only reaches people near you. Most local service businesses need both, with the profile carrying urgent nearby searches and the website carrying everything else."
    },
    {
      "type": "p",
      "content": "Rizing Metrics works on both as one program. You can see how that breaks down on our [local SEO services](/services/local-seo) page, and [why a business disappears from Google](/blog/why-is-my-business-not-showing-up-on-google) covers the diagnostic side in more detail."
    }
  ],
  // Commercial-intent cluster validated in Semrush (US): best ai seo agencies
  // 320/mo KD 18, best ai seo agency 260/mo KD 20, top ai seo agencies 140/mo
  // KD 11, best aeo agency 90/mo KD 9, best geo agency 90/mo KD 12, plus
  // smaller variants. 1,010/mo combined at an average CPC near $29.
  //
  // Every page-one competitor is an agency-written list that ranks itself
  // first using an unexplained score. The differentiator here is published
  // criteria, disclosed self-inclusion and tests the reader can repeat.
  // Findings recorded 28 September 2026 and dated in the copy, because the
  // sites audited can change what they implement at any time.
  "best-ai-seo-agencies": [
    {
      "type": "p",
      "content": "Search for the best AI SEO agency and you will find a dozen ranked lists. Read them closely and a pattern appears. Almost every list was written by an agency, and almost every agency placed itself first."
    },
    {
      "type": "p",
      "content": "One list scores its author 97 out of 100, then ranks four competitors at 94, 91, 88 and 85. No method is published. Nothing explains what those numbers measure. Another agency calls itself the number one AI SEO agency on its own website. A third says it is ranked first, on a page it wrote."
    },
    {
      "type": "p",
      "content": "This article takes a different approach. We published our criteria before we looked, applied the same tests to every agency including our own, and recorded what we actually found. Where a test could not be run, we say so."
    },
    {
      "type": "tip",
      "content": "Disclosure: Rizing Metrics is our own agency. We have included it in this comparison and applied exactly the same tests. You can verify every result yourself, and the section below explains how in about two minutes per site."
    },
    {
      "type": "h2",
      "content": "What makes an AI SEO agency worth hiring?"
    },
    {
      "type": "p",
      "content": "An agency worth hiring can name the queries it will track, show you where you stand on them today, and report the change on a schedule. Everything else is presentation. An agency that cannot describe its measurement method is selling you activity rather than outcomes, however confident the marketing sounds."
    },
    {
      "type": "p",
      "content": "That principle produced the four tests below. Each one is objective, each one takes minutes to run, and none of them depends on trusting what an agency says about itself."
    },
    {
      "type": "h3",
      "content": "Why the usual signals fail here"
    },
    {
      "type": "p",
      "content": "Choosing a traditional SEO agency is hard enough. Choosing an AI SEO agency is harder, because the field is roughly two years old and almost nobody has multi-year results to point at. Case studies are thin everywhere, including here. Awards mean nothing yet. Client lists prove that somebody paid, not that the work succeeded."
    },
    {
      "type": "p",
      "content": "Team size tells you little, since a three-person team with a clear method will outperform a thirty-person team applying templates. Price tells you less than people assume, because the cheapest offers are templated and the most expensive are often traditional SEO with new labels on the invoice."
    },
    {
      "type": "p",
      "content": "That leaves evidence you can verify yourself, which is what this comparison is built on."
    },
    {
      "type": "h2",
      "content": "How we compared them"
    },
    {
      "type": "p",
      "content": "Four checks, applied to every agency on 28 September 2026."
    },
    {
      "type": "table",
      "content": [
        [
          "Test",
          "What it shows",
          "How it is checked"
        ],
        [
          "Structured data on their own site",
          "Whether they implement the markup they sell",
          "View page source, search for application/ld+json"
        ],
        [
          "AI crawler access in robots.txt",
          "Whether AI systems are allowed to read them",
          "Visit their domain followed by /robots.txt"
        ],
        [
          "An llms.txt file",
          "Whether they publish a machine-readable summary",
          "Visit their domain followed by /llms.txt"
        ],
        [
          "Published measurement method",
          "Whether success is defined or implied",
          "Read their service page"
        ]
      ]
    },
    {
      "type": "p",
      "content": "These tests do not measure how good an agency is at its job. A brilliant practitioner can have a neglected website. What the tests do measure is whether an agency applies its own advice to itself, which is the only thing a prospective client can verify without becoming a client first."
    },
    {
      "type": "h2",
      "content": "How AI search actually picks which businesses to name"
    },
    {
      "type": "p",
      "content": "Understanding the mechanism makes the tests below make sense, and it takes two minutes to explain."
    },
    {
      "type": "p",
      "content": "An AI system answering a question about businesses does two distinct things. First it retrieves candidate sources, usually through a search index. Bing supplies Copilot. Google supplies its own AI Overviews. Perplexity and ChatGPT run their own retrieval over a search layer. Second it synthesises what it retrieved into a single answer, choosing which businesses to name and how to describe them."
    },
    {
      "type": "p",
      "content": "Both steps can go wrong for a business, and they fail differently."
    },
    {
      "type": "table",
      "content": [
        [
          "Step",
          "What goes wrong",
          "What fixes it"
        ],
        [
          "Retrieval",
          "Your pages are never fetched as candidates",
          "Crawler access, technical health, content that matches the question"
        ],
        [
          "Synthesis",
          "Your pages are fetched but you are not named",
          "Clear claims, structured data, corroboration from other sources"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Most agencies work only on the second step, because it looks like content marketing and content marketing is what they already sell. The first step is where blocked crawlers, missing structured data and inconsistent business information quietly remove a company from consideration before any content is ever judged."
    },
    {
      "type": "p",
      "content": "That is why an agency blocking AI crawlers on its own website is worth noticing. It suggests the first step is not part of how they think."
    },
    {
      "type": "h2",
      "content": "What we found"
    },
    {
      "type": "p",
      "content": "Results as recorded on 28 September 2026. Any of these can change, and several probably will once this article is published."
    },
    {
      "type": "table",
      "content": [
        [
          "Agency",
          "Structured data",
          "FAQ markup",
          "llms.txt",
          "AI crawlers"
        ],
        [
          "Searchbloom",
          "Extensive, including ItemList",
          "Yes",
          "Yes",
          "Allowed"
        ],
        [
          "Percepture",
          "Extensive, including ItemList",
          "Yes",
          "Yes",
          "Allowed"
        ],
        [
          "Rizing Metrics",
          "ProfessionalService, WebSite, FAQPage",
          "Yes",
          "Yes",
          "24 agents named and allowed"
        ],
        [
          "Victorious SEO",
          "Organization, FAQPage",
          "Yes",
          "No",
          "Allowed"
        ],
        [
          "ZipTie.ai",
          "Article, Organization, Person",
          "No",
          "No",
          "Allowed"
        ],
        [
          "OuterBox",
          "WebPage, Organization, Place",
          "No",
          "Yes",
          "Allowed"
        ],
        [
          "Onely",
          "WebPage, Organization",
          "No",
          "Yes",
          "Several blocked"
        ],
        [
          "Directive Consulting",
          "WebPage, WebSite",
          "No",
          "Yes",
          "Allowed"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Four further agencies returned a 403 response and could not be inspected. We list them separately below rather than scoring them on evidence we do not have."
    },
    {
      "type": "h2",
      "content": "The result that surprised us"
    },
    {
      "type": "p",
      "content": "Onely publishes a headline on its homepage reading “Be seen by customers in AI search”. Its robots.txt file blocks GPTBot, ClaudeBot, anthropic-ai and CCBot."
    },
    {
      "type": "p",
      "content": "Context matters here, and the nuance is worth understanding because almost nobody explains it. AI companies run two different kinds of crawler. Training crawlers gather text to train future models. Search crawlers fetch pages in real time when a user asks a question. Blocking the first while allowing the second is a legitimate editorial position, and Onely does allow ChatGPT-User, which is a search-time agent."
    },
    {
      "type": "p",
      "content": "Blocking ClaudeBot is more consequential, because that agent serves search as well as training. The wider point stands regardless: an agency selling AI search visibility has made deliberate choices about which AI systems may read it, and most visitors would never think to check."
    },
    {
      "type": "tip",
      "content": "Run this check on any agency you are considering. Type their domain followed by /robots.txt into your browser. Look for GPTBot, ClaudeBot, PerplexityBot, OAI-SearchBot and Google-Extended. A Disallow under any of those names means that system is being told to stay out."
    },
    {
      "type": "h2",
      "content": "Best AI SEO agency overall"
    },
    {
      "type": "p",
      "content": "Searchbloom and Percepture score highest on evidence. Both implement extensive structured data including ItemList markup, both publish FAQ markup, both maintain an llms.txt file, and both leave AI crawlers unrestricted. Their own pages are built the way an AI-optimized page should be built."
    },
    {
      "type": "p",
      "content": "Neither publishes a measurement method, which is the gap shared by every agency we checked. Ask them which queries they track and what your baseline is before you sign."
    },
    {
      "type": "p",
      "content": "Look at what those two get right, because it is repeatable rather than mysterious. ItemList markup tells a machine that a page contains a ranked set and what is in it. FAQ markup pairs questions with answers in a form that can be lifted directly. An llms.txt file gives a model a plain summary of what the site is and where the important pages sit. None of that is exotic, and most agencies simply have not done it."
    },
    {
      "type": "p",
      "content": "What neither publishes is a measurement method. No named queries, no baseline, no reporting schedule. That gap is universal across every agency we checked, including the ones that could not be inspected, and it is the single most useful thing to press on during a sales call."
    },
    {
      "type": "h2",
      "content": "Best AEO agency"
    },
    {
      "type": "p",
      "content": "Answer Engine Optimization depends on question-form content paired with FAQ markup, so the test is direct. Does the agency implement FAQPage schema on its own site?"
    },
    {
      "type": "p",
      "content": "Four do: Searchbloom, Percepture, Victorious SEO and Rizing Metrics. Four do not, including two that sell answer engine optimization as a named service. An agency selling answer optimization that has not marked up its own answers has not implemented what it is proposing to sell you."
    },
    {
      "type": "p",
      "content": "Worth being precise about what FAQ markup does, since it is the most misunderstood item on this list. It does not make you rank. What it does is state, in a format that requires no interpretation, that a specific question has a specific answer on your page. An answer engine looking for something to quote finds a labeled pair rather than having to infer one from prose."
    },
    {
      "type": "p",
      "content": "Visible content and markup must match. Marking up questions that do not appear on the page violates Google structured data guidelines and can produce a manual action. Any agency proposing to add FAQ schema without adding the visible questions is proposing something that can get you penalised."
    },
    {
      "type": "p",
      "content": "Ask a prospective AEO agency two things. Which questions will you add, and where will they appear on the page? Vague answers here usually mean schema is being bolted on rather than content being written."
    },
    {
      "type": "h2",
      "content": "Best GEO agency"
    },
    {
      "type": "p",
      "content": "Generative Engine Optimization is about being cited inside AI-generated answers. Research published at ACM SIGKDD in 2024 tested nine content methods and found the three most effective were adding quotations from credible sources, adding statistics in place of qualitative claims, and citing sources, improving visibility by 41, 32 and 28 percent respectively."
    },
    {
      "type": "p",
      "content": "Judged on whether their own content follows that pattern, ZipTie.ai and Searchbloom stand out. Both publish long, heavily evidenced articles that cite their sources. ZipTie carries no FAQ markup, which costs it on the AEO test, but its content is written the way the research says generative engines reward."
    },
    {
      "type": "p",
      "content": "One finding from that same research deserves attention if you are not the biggest name in your market. Citing sources improved visibility by 115 percent for websites at position five, while reducing it by 30 percent for sources already ranked first. Evidence-led content helps challengers considerably more than it helps incumbents."
    },
    {
      "type": "p",
      "content": "The practical takeaway from that research is unusually actionable. Content built on specific, attributed claims outperforms content built on confident assertion. An article saying that most businesses see results in three to six months, with no source, gives a model nothing to work with. An article citing a study, naming it, and stating what it measured gives a model something quotable."
    },
    {
      "type": "p",
      "content": "This is also why thin content fails in AI search even when it ranks acceptably in traditional search. A three-hundred-word page can rank for a long-tail query. It rarely contains anything a generative engine wants to quote."
    },
    {
      "type": "h2",
      "content": "Best for local businesses"
    },
    {
      "type": "p",
      "content": "Local AI visibility depends on entity consistency rather than content volume. The business name, address and phone number must agree across every source a model might read, and the Google Business Profile must be complete and active."
    },
    {
      "type": "p",
      "content": "Most agencies on this list are national or enterprise-focused and do not treat local entity work as a distinct discipline. Rizing Metrics does, which is our own bias and worth stating plainly. If you run a local service business, the question to ask any agency is how it handles inconsistent business information across directories, because that is the work that decides whether an AI tool names you."
    },
    {
      "type": "p",
      "content": "Local AI visibility has one failure mode that dominates all others, and it is worth understanding before you hire anyone to fix it."
    },
    {
      "type": "p",
      "content": "A model asked to recommend a plumber in a specific town assembles its answer from several sources at once. Your website, your Google Business Profile, directory listings, review platforms and local citations all contribute. When those sources disagree, even slightly, the model has a problem. Two different phone numbers, an old suite number, a business name that appears three ways, an address that moved two years ago and still appears in four directories."
    },
    {
      "type": "p",
      "content": "Faced with contradiction a model does one of two things. It hedges, describing you vaguely, or it omits you and names a business whose details are consistent. Neither outcome is caused by weak content."
    },
    {
      "type": "p",
      "content": "The work that fixes it is unglamorous. Find every place your business appears, record what each one says, correct the ones that disagree, and keep them aligned afterwards. Ask any local-focused agency how it does that, and whether it audits directories it does not control."
    },
    {
      "type": "h2",
      "content": "Best for B2B"
    },
    {
      "type": "p",
      "content": "B2B buyers use AI tools early in the process, while building a shortlist rather than while making a purchase. A company never named at that stage never enters the evaluation."
    },
    {
      "type": "p",
      "content": "Directive Consulting is explicitly B2B positioned. Its own site carries minimal structured data, which is a real gap, though its B2B specialism is genuine and its content addresses buyer-committee dynamics that generalist agencies overlook."
    },
    {
      "type": "p",
      "content": "B2B has a second characteristic that changes the work. Buying decisions involve several people, and they ask different questions. A technical evaluator asks about integration and implementation. A finance approver asks about cost and contract terms. An executive sponsor asks about risk and outcomes."
    },
    {
      "type": "p",
      "content": "Each of those is a different query, and each can be answered on a different page. A B2B AI visibility program that only targets the phrases a marketing lead would type covers one member of a committee that may have five."
    },
    {
      "type": "h2",
      "content": "The agencies we could not verify"
    },
    {
      "type": "p",
      "content": "Four agencies returned a 403 response to an automated request, which prevented inspection. They are Thrive Agency, Coalition Technologies, Commerce Pundit and Intero Digital."
    },
    {
      "type": "p",
      "content": "Blocking automated traffic is a normal security measure and carries no implication about quality. It does mean we cannot confirm or refute their claims, and several of those claims are substantial. One describes itself as the number one AI SEO agency and cites more than 800 case studies. Ask to see them."
    },
    {
      "type": "h2",
      "content": "How to run this comparison yourself"
    },
    {
      "type": "p",
      "content": "Every test in this article takes about two minutes per agency and needs no tools beyond a browser."
    },
    {
      "type": "ul",
      "content": [
        "Open the agency homepage, right-click, choose View Page Source, then search the page for application/ld+json. No result means no structured data",
        "Search the same source for FAQPage. An agency selling answer optimization should have it",
        "Type their domain followed by /robots.txt and look for Disallow rules under GPTBot, ClaudeBot, PerplexityBot or OAI-SearchBot",
        "Type their domain followed by /llms.txt and see whether anything loads",
        "Ask three AI tools what the agency does and compare the answers against each other"
      ]
    },
    {
      "type": "p",
      "content": "That last check is the most revealing. An agency that cannot get AI tools to describe it consistently is unlikely to achieve that for you."
    },
    {
      "type": "h3",
      "content": "A worked example"
    },
    {
      "type": "p",
      "content": "Take any agency you are considering and spend two minutes on it before reading a word of their sales page."
    },
    {
      "type": "p",
      "content": "Open the homepage and view the page source. Search for application/ld+json. If nothing appears, that agency publishes no structured data, which means it has not implemented the most basic machine-readability measure on the one website it fully controls. Search the same source for FAQPage. Absence is not fatal, but an agency selling answer optimization should have it."
    },
    {
      "type": "p",
      "content": "Now type the domain followed by /robots.txt. Read the user-agent blocks. A line reading Disallow with a forward slash beneath GPTBot means OpenAI crawlers are told not to read that site. Then try the domain followed by /llms.txt. Most sites return a 404, and a file appearing there tells you the agency is at least tracking emerging standards."
    },
    {
      "type": "p",
      "content": "Finally, open ChatGPT, Gemini and Perplexity and ask each one what the agency does. Compare the three answers. Inconsistent descriptions, confusion with a similarly named company, or a model that cannot describe them at all, all point at the same underlying problem, and it is the problem they are proposing to solve for you."
    },
    {
      "type": "h2",
      "content": "Questions to ask before you sign"
    },
    {
      "type": "p",
      "content": "Five questions separate practitioners from rebranded generalists."
    },
    {
      "type": "ul",
      "content": [
        "Which specific queries will you track, and how often? A real answer names queries and a schedule",
        "What is my baseline today? An agency that has not measured your starting point cannot demonstrate progress later",
        "What does your own AI visibility look like? Ask them to show you, not tell you",
        "What can you not promise? An honest answer names the limits of attribution and platform variability",
        "What happens when a platform changes how it selects sources? Strengthening fundamentals is the correct answer. A proprietary trick is not"
      ]
    },
    {
      "type": "p",
      "content": "Six claims should end the conversation:"
    },
    {
      "type": "ul",
      "content": [
        "Guaranteed ChatGPT rankings or guaranteed AI recommendations",
        "Any offer to place your business inside an AI model training data",
        "Research statistics presented as their own client results",
        "A proprietary visibility score with no published calculation",
        "No named queries, no baseline, no reporting schedule",
        "No verifiable clients, case studies or reviews"
      ]
    },
    {
      "type": "h2",
      "content": "What does the work cost and how is it priced?"
    },
    {
      "type": "p",
      "content": "Most agencies on this list publish no pricing, which makes comparison difficult and is itself worth noticing. Three structures are common, and the structure matters more than the figure."
    },
    {
      "type": "table",
      "content": [
        [
          "Structure",
          "How it works",
          "Suits"
        ],
        [
          "Monthly retainer",
          "Continuous work, reported on a cycle",
          "Most businesses, since this work is ongoing"
        ],
        [
          "One-off audit",
          "Assessment and roadmap, implemented by you",
          "Teams with in-house capacity"
        ],
        [
          "Audit then retainer",
          "Paid assessment first, retainer if you continue",
          "Testing an agency before a long commitment"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Four variables drive what you pay. How much of the foundation already exists, since a site with clean structured data and consistent business information needs far less remediation. How many locations and services require coverage. Whether content production is included or supplied by you. Whether ongoing measurement is included, which is labor-intensive when done properly and frequently omitted when it is not."
    },
    {
      "type": "p",
      "content": "Offers priced far below the market are almost always templated, meaning the same page structure with your city dropped into it. Premium pricing is only justified by measurement, so an agency charging enterprise rates should be able to name the queries it tracks and state your baseline. An agency that cannot is charging for positioning rather than work."
    },
    {
      "type": "tip",
      "content": "One question settles more than any pricing table. Ask what the first thirty days include. A credible answer describes an audit, a baseline measurement and a prioritized list of fixes. A vague answer means the engagement has not been planned."
    },
    {
      "type": "h2",
      "content": "What should you expect in the first ninety days?"
    },
    {
      "type": "p",
      "content": "Timelines in this field are quoted loosely, so it helps to know what is actually happening in each phase and what evidence should exist at the end of it."
    },
    {
      "type": "table",
      "content": [
        [
          "Period",
          "Work",
          "Evidence you should see"
        ],
        [
          "Weeks 1 to 4",
          "Audit, baseline measurement, technical and crawler fixes",
          "A written baseline and a prioritized fix list"
        ],
        [
          "Weeks 5 to 8",
          "Structured data, entity corrections, first content",
          "Corrected listings, markup live, pages published"
        ],
        [
          "Weeks 9 to 12",
          "Content depth, third-party corroboration",
          "First measurable movement in mention rate"
        ]
      ]
    },
    {
      "type": "p",
      "content": "A business starting with accurate information, reasonable authority and a healthy website can see change within the first weeks. A business starting with inconsistent listings, a thin backlink profile or blocked crawlers should expect several months, because the foundation has to exist before content can do anything."
    },
    {
      "type": "p",
      "content": "Any agency promising visible AI results in the first fortnight is either describing a business that was already close, or describing something that will not happen."
    },
    {
      "type": "h2",
      "content": "What this comparison cannot tell you"
    },
    {
      "type": "p",
      "content": "Four tests on a public website do not measure competence. They measure whether an agency applies its own advice to itself, which is a useful signal and a limited one."
    },
    {
      "type": "p",
      "content": "What we could not assess includes client results, retention, the quality of strategic thinking, and whether an agency is a good fit for a particular business. None of that is visible from outside, and any list claiming to rank it from public data is guessing."
    },
    {
      "type": "p",
      "content": "We also cannot measure revenue attribution, and neither can anyone else. When an AI tool names a business, the customer usually searches the brand directly or simply calls. No referrer is passed and no click is recorded. Any agency claiming to prove that a specific sale came from a ChatGPT mention is describing attribution that does not exist."
    },
    {
      "type": "h2",
      "content": "How to use this list"
    },
    {
      "type": "p",
      "content": "Shortlist three agencies. Run the four checks on each one, which takes under ten minutes in total. Then ask all three the same five questions and compare the answers rather than the proposals."
    },
    {
      "type": "p",
      "content": "The agency that names its queries, shows your baseline and commits to a reporting schedule is the one doing the work. Scores out of 100 tell you nothing that you cannot verify better yourself in two minutes."
    },
    {
      "type": "p",
      "content": "Rizing Metrics is an [AI SEO agency](/) working on answer engine optimization, generative engine optimization and entity consistency as a single scope. We have included ourselves in this comparison and applied the same tests, and you are welcome to run them again. Our [answer engine optimization service](/services/answer-engine-optimization) explains how the work breaks down, and [AEO vs GEO vs LLM SEO agencies](/blog/aeo-agency-vs-geo-agency-vs-llm-seo-agency) covers what the different labels actually mean."
    }
  ],
  // Targets the agency-label cluster validated in Semrush (US): generative
  // engine optimization agency 1,300/mo KD 25, aeo agency 1,000/mo KD 26,
  // geo agency 590/mo KD 36, llm seo agency 390/mo KD 16. Deliberately does
  // NOT target "ai seo agency" itself - that belongs to the homepage, and
  // this post links up to it rather than competing with it.
  //
  // Kept distinct from aeo-vs-seo-vs-geo: that post defines the disciplines,
  // this one is about hiring and judging an agency.
  "aeo-agency-vs-geo-agency-vs-llm-seo-agency": [
    {
      "type": "p",
      "content": "You decide your business needs to appear when customers ask AI tools for recommendations. You start looking for help. Ten minutes later you have found an AEO agency, a GEO agency, an LLM SEO agency, an AI SEO agency and an “answer engine specialist”. Every one of them describes what looks like the same service, and every one of them quotes a different price."
    },
    {
      "type": "p",
      "content": "None of them explain how they differ from each other. Several imply that the others are already obsolete."
    },
    {
      "type": "p",
      "content": "This article gives you the honest version: what each term means, where the differences are real, where they are marketing, what the work costs, and how to judge an agency before you sign anything."
    },
    {
      "type": "h2",
      "content": "What is the difference between an AEO agency, a GEO agency and an LLM SEO agency?"
    },
    {
      "type": "p",
      "content": "Very little separates them in practice. AEO focuses on winning direct answers, GEO focuses on being cited inside AI-generated responses, and LLM SEO focuses on how language models understand and describe your business. The underlying work stays largely the same, because all three depend on accurate information, structured data and credible sources. The labels describe emphasis rather than separate disciplines."
    },
    {
      "type": "p",
      "content": "That is the answer most agency websites will not give you, because the overlap is inconvenient to sell. The differences are real, yet they are differences of focus rather than of method. Here is what each term genuinely means."
    },
    {
      "type": "h2",
      "content": "What does an AEO agency do?"
    },
    {
      "type": "p",
      "content": "AEO stands for Answer Engine Optimization. It is the oldest of the three terms and predates generative AI entirely."
    },
    {
      "type": "p",
      "content": "It grew out of a shift that began years before ChatGPT. Google started answering questions directly on the results page through featured snippets, People Also Ask boxes and knowledge panels, and voice assistants began reading a single answer aloud instead of offering a list of links. The goal of AEO is to be the answer rather than a result."
    },
    {
      "type": "p",
      "content": "An agency describing itself as an AEO agency is usually strongest on content structure and on-page markup. The work looks like this:"
    },
    {
      "type": "ul",
      "content": [
        "Content structured as questions with short, direct answers beneath them",
        "FAQ and structured data markup so machines can parse the question and the answer as a pair",
        "Concise definitions written to be extracted, not only read",
        "Targeting featured snippets and People Also Ask placements"
      ]
    },
    {
      "type": "p",
      "content": "We cover how these disciplines differ from traditional search work separately in [AEO vs SEO vs GEO](/blog/aeo-vs-seo-vs-geo)."
    },
    {
      "type": "h2",
      "content": "What does a GEO agency do?"
    },
    {
      "type": "p",
      "content": "GEO stands for Generative Engine Optimization. Unlike the other two terms, it has a documented origin and measured results behind it."
    },
    {
      "type": "p",
      "content": "Researchers introduced the term in a November 2023 paper from IIT Delhi, Princeton, Georgia Tech and the Allen Institute for AI, later published at ACM SIGKDD 2024. They modelled a generative engine as two parts. Retrieval finds the sources, and synthesis writes the answer. They then built a benchmark and tested nine content optimization methods against it."
    },
    {
      "type": "p",
      "content": "Three methods stood out:"
    },
    {
      "type": "table",
      "content": [
        [
          "Method tested",
          "Visibility improvement"
        ],
        [
          "Adding quotations from credible sources",
          "41 percent"
        ],
        [
          "Adding statistics in place of qualitative claims",
          "32 percent"
        ],
        [
          "Citing sources",
          "28 percent"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Keyword stuffing, the traditional SEO instinct, was among the nine methods tested and did not reach the top three."
    },
    {
      "type": "p",
      "content": "One finding from that paper deserves far more attention than it receives, particularly for a business that is not already the best-known name in its market. Citing sources improved visibility by 115 percent for websites sitting at position five, while reducing visibility by 30 percent for sources that were already top-ranked. The same technique that lifts a challenger can suppress a leader."
    },
    {
      "type": "p",
      "content": "That finding gives a smaller business the strongest available argument for doing this work at all. Traditional search rewards accumulated authority, which means the established name keeps winning. Generative search behaves differently, because well-evidenced content from a lesser-known source can outperform a bigger name that asserts things without support."
    },
    {
      "type": "tip",
      "content": "The 40 percent improvement figure quoted on many agency websites comes from this published benchmark rather than from that agency’s own client results. Any agency presenting it as its own outcome is misrepresenting published research."
    },
    {
      "type": "image",
      "content": [
        "/images/ai-seo-agency-types-comparison.png",
        "Comparison of AEO, GEO and LLM SEO agencies showing their focus, core work and how each measures success",
        "The three labels describe different emphases within largely the same work. Six of the nine core activities are shared by all three."
      ]
    },
    {
      "type": "h2",
      "content": "What does an LLM SEO agency do?"
    },
    {
      "type": "p",
      "content": "LLM SEO is the newest of these terms and the least standardized. No founding paper exists, no agreed definition exists, and no consensus exists on what the work includes. That absence of definition is precisely why these offers deserve the closest reading."
    },
    {
      "type": "p",
      "content": "AEO asks whether you will be the answer. GEO asks whether you will be cited. LLM SEO asks a different question altogether: does the model actually know what you are?"
    },
    {
      "type": "h3",
      "content": "The three layers, and what you can influence"
    },
    {
      "type": "table",
      "content": [
        [
          "Layer",
          "What it is",
          "Can you influence it?"
        ],
        [
          "Training data",
          "Text the model learned from, fixed at training time",
          "No. Not by any means, at any price"
        ],
        [
          "Retrieval",
          "Sources the model fetches live when it searches",
          "Yes. This is where the work happens"
        ],
        [
          "Representation",
          "How the model describes your business when asked",
          "Indirectly, by controlling what your sources say"
        ]
      ]
    },
    {
      "type": "p",
      "content": "That first row deserves a direct statement. Training data is assembled before a model ships, from sources you do not control, and it cannot be edited afterwards. Any agency offering to place your business inside an AI model’s training data is either confused about how these systems work or dishonest about what it can deliver. That offer is the clearest disqualifying signal in this category."
    },
    {
      "type": "h3",
      "content": "What the legitimate work looks like"
    },
    {
      "type": "ul",
      "content": [
        "Entity consistency, meaning one description of your business, with the same name, address, phone number and services, across your website, your profiles, directories and citations. Models synthesise across sources, and contradictions make them hedge or leave you out",
        "Explicit self-description in structured data, stating plainly what you are, where you operate and what you offer, in a format that requires no inference",
        "Correcting third-party inaccuracies, because outdated addresses, old phone numbers and former business names persist in the sources models read long after you have corrected your own site",
        "Monitoring representation rather than mentions alone. Being named is one thing. Being described correctly is another, and only the second one wins you customers"
      ]
    },
    {
      "type": "h3",
      "content": "How to test your own representation today"
    },
    {
      "type": "p",
      "content": "Ask three different AI tools the same question: what does your business do? Then check three things:"
    },
    {
      "type": "ul",
      "content": [
        "Do they describe you accurately?",
        "Do they agree with each other?",
        "Do they confuse you with a similarly named company?"
      ]
    },
    {
      "type": "p",
      "content": "Inconsistent answers point to an entity problem, and no amount of content production fixes that until the underlying information agrees with itself."
    },
    {
      "type": "h2",
      "content": "Where do the three actually overlap?"
    },
    {
      "type": "table",
      "content": [
        [
          "Work",
          "AEO",
          "GEO",
          "LLM SEO"
        ],
        [
          "Accurate, consistent business information",
          "Yes",
          "Yes",
          "Yes"
        ],
        [
          "Structured data and schema markup",
          "Yes",
          "Yes",
          "Yes"
        ],
        [
          "Question-form content with direct answers",
          "Core",
          "Yes",
          "Yes"
        ],
        [
          "Quotable statistics and cited sources",
          "Yes",
          "Core",
          "Yes"
        ],
        [
          "Third-party mentions and reviews",
          "Yes",
          "Yes",
          "Yes"
        ],
        [
          "Crawlability for AI user agents",
          "Yes",
          "Yes",
          "Yes"
        ],
        [
          "Featured snippet targeting",
          "Core",
          "No",
          "No"
        ],
        [
          "Entity consistency across the web",
          "Yes",
          "Yes",
          "Core"
        ],
        [
          "Monitoring what each platform says about you",
          "Yes",
          "Yes",
          "Yes"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Six of the nine activities are shared by all three. The distinctions sit in the emphasis, and in what gets measured."
    },
    {
      "type": "h2",
      "content": "Are these actually different services?"
    },
    {
      "type": "p",
      "content": "Mostly they are not. The foundation is shared, because all three depend on clear information, structured data, content that answers real questions, and credible third-party sources. Genuine differences appear only in emphasis and measurement, meaning which platforms get tracked and whether success counts as a snippet, a citation or an accurate description."
    },
    {
      "type": "p",
      "content": "An agency doing any one of these properly is already doing most of the other two. An agency telling you that these are three separate products requiring three separate retainers is selling you the same work three times."
    },
    {
      "type": "h2",
      "content": "What we found when we audited the agencies ranking for these terms"
    },
    {
      "type": "p",
      "content": "Rather than take anyone’s word for it, we checked the structured data on three agency websites currently ranking on page one for AI SEO terms in our market."
    },
    {
      "type": "table",
      "content": [
        [
          "Site",
          "Word count",
          "FAQ schema",
          "Sells AEO or AI search services"
        ],
        [
          "Agency A",
          "942",
          "None",
          "Yes"
        ],
        [
          "Agency B",
          "694",
          "No schema at all",
          "Yes"
        ],
        [
          "Agency C",
          "796",
          "Yes",
          "Yes"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Two of the three sell answer engine optimization while implementing none of the markup that makes an answer machine-readable. One of them had published nine FAQ questions on the page and marked up none of them."
    },
    {
      "type": "p",
      "content": "This is the most practical test you can run before hiring anyone, and it takes two minutes:"
    },
    {
      "type": "ul",
      "content": [
        "Open the agency’s own homepage",
        "Right-click and choose View Page Source",
        "Search the source for application/ld+json"
      ]
    },
    {
      "type": "p",
      "content": "An agency selling AI visibility that has not structured its own data has not done this work before. You would be its experiment."
    },
    {
      "type": "h2",
      "content": "Why does the industry use so many different names?"
    },
    {
      "type": "p",
      "content": "Three reasons explain it, and only one of them is about you."
    },
    {
      "type": "ul",
      "content": [
        "The terms were coined independently. AEO came out of search marketing around voice and featured snippets, GEO came out of academic research, and LLM SEO emerged from practitioners. They were never designed as a coherent set",
        "No standards body governs this vocabulary. Any agency can define these terms however suits its offer, and many do",
        "A new name is easier to sell than a track record. Almost nobody in a field this young has multi-year results, and naming the category yourself is a way to appear to lead it"
      ]
    },
    {
      "type": "p",
      "content": "That last reason is worth remembering when you compare proposals."
    },
    {
      "type": "h2",
      "content": "What does this work cost, and how is it priced?"
    },
    {
      "type": "p",
      "content": "Three models exist, and the structure tells you more than the number does."
    },
    {
      "type": "table",
      "content": [
        [
          "Model",
          "How it works",
          "Best for"
        ],
        [
          "Monthly retainer",
          "Ongoing work, reported monthly",
          "Most businesses, since this is genuinely ongoing work"
        ],
        [
          "One-off audit",
          "Assessment and roadmap, which you implement",
          "Businesses with an in-house team"
        ],
        [
          "Audit then retainer",
          "Paid audit first, retainer if you proceed",
          "Testing an agency before committing"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Four factors drive the price:"
    },
    {
      "type": "ul",
      "content": [
        "How much of the foundation already exists, because a site with clean structured data and consistent business information needs far less remediation",
        "How many locations and services need covering",
        "Whether content production is included or you supply it",
        "Whether ongoing measurement across platforms is included, which is labor-intensive when done properly"
      ]
    },
    {
      "type": "p",
      "content": "Offers priced well below the market are almost always templated, using the same page structure with your city dropped into it. Premium pricing, meanwhile, is only justified by measurement. Any agency charging enterprise rates should be able to tell you which queries it tracks and what your baseline is. An agency that cannot is charging you for positioning rather than for work."
    },
    {
      "type": "tip",
      "content": "One question settles it: ask what the first thirty days include. A credible answer describes an audit, a baseline measurement and a prioritized fix list. A vague answer means your engagement has not been planned yet."
    },
    {
      "type": "h2",
      "content": "Which type of agency do you actually need?"
    },
    {
      "type": "p",
      "content": "Work backwards from your goal rather than from the label."
    },
    {
      "type": "table",
      "content": [
        [
          "Your goal",
          "What to prioritize"
        ],
        [
          "Appear in Google’s AI Overviews and featured snippets",
          "AEO emphasis, covering content structure and markup"
        ],
        [
          "Be named by ChatGPT, Perplexity or Claude",
          "GEO emphasis, covering quotable and well-evidenced content"
        ],
        [
          "Be described accurately by AI tools",
          "Entity work, meaning consistency across every source"
        ],
        [
          "Still be found in ordinary Google search",
          "Traditional SEO, which underpins all of it"
        ],
        [
          "All of the above",
          "A single AI SEO agency covering the full scope"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Most businesses land on the last row, and for a practical reason. Splitting this work means several agencies editing the same pages, the same schema and the same business information. Inconsistency is the exact problem this work exists to solve, and dividing the work is how inconsistency gets introduced."
    },
    {
      "type": "h3",
      "content": "When splitting genuinely is the right call"
    },
    {
      "type": "ul",
      "content": [
        "You already have a capable SEO agency you trust. Do not replace them. Add a specialist for AI visibility and entity work, and make sure both teams agree on who owns your structured data",
        "You are an enterprise with an in-house SEO team. Keep the foundation internal and bring in a specialist for the AI-specific layer",
        "You operate in a regulated industry where content needs compliance review regardless, so a separate content partner may already be non-negotiable"
      ]
    },
    {
      "type": "p",
      "content": "Each of those cases still requires one team to own the structured data and the business information. Split the strategy if you must. Never split the entity."
    },
    {
      "type": "h2",
      "content": "What should you ask before hiring any of them?"
    },
    {
      "type": "p",
      "content": "Five questions separate genuine practitioners from rebranded ones."
    },
    {
      "type": "ul",
      "content": [
        "Which platforms will you measure, and how? A real answer names specific tools and a repeatable set of queries. A vague answer means nothing is being measured",
        "What does my baseline look like today? An agency that has not measured where you currently stand cannot show improvement later",
        "Can you show me a before and after on your own website? An agency that cannot make itself visible in AI search has not done this before",
        "What are you doing that traditional SEO does not already cover? An agency that cannot answer specifically is charging a premium for standard SEO",
        "What happens when a platform changes how it selects sources? The honest answer involves strengthening fundamentals, not a proprietary trick"
      ]
    },
    {
      "type": "p",
      "content": "Six red flags are worth watching for, in rough order of seriousness:"
    },
    {
      "type": "ul",
      "content": [
        "Guaranteed ChatGPT rankings or guaranteed AI recommendations",
        "Any offer to place your business inside an AI model’s training data",
        "AI named as a buzzword with no described method behind it",
        "No measurement approach at all",
        "Statistics from published research presented as their own client results",
        "No verifiable clients, case studies or reviews"
      ]
    },
    {
      "type": "h2",
      "content": "How do you know whether any of it is working?"
    },
    {
      "type": "p",
      "content": "Track mention rate rather than position. Build a fixed set of questions a customer would realistically ask, run them across each platform on a schedule, and record how often your business is named. One query checked once proves nothing, because AI answers vary between sessions, accounts and locations."
    },
    {
      "type": "p",
      "content": "Two free sources are worth using:"
    },
    {
      "type": "ul",
      "content": [
        "Bing Webmaster Tools reports AI performance data, including Copilot activity. The Bing index feeds Copilot, which makes this the most direct free signal available",
        "Google Search Console shows impressions and average position, though Google does not fully separate AI Overview appearances from ordinary results, so treat it as directional"
      ]
    },
    {
      "type": "p",
      "content": "Manual tracking against a fixed query set on a fixed schedule remains the most reliable method available. Anyone offering a precise AI visibility score should be asked exactly how that score is calculated."
    },
    {
      "type": "h2",
      "content": "The label matters less than the method"
    },
    {
      "type": "p",
      "content": "AEO, GEO, LLM SEO and AI SEO are four names for largely overlapping work. The vocabulary will settle eventually, and some of these terms will not survive."
    },
    {
      "type": "p",
      "content": "What will not change is the thing that actually makes a business appear in AI answers: information a machine can read without ambiguity, content that answers real questions directly, and enough credible third-party evidence that a model is confident naming you."
    },
    {
      "type": "p",
      "content": "Judge an agency on whether it does that work and can measure it, rather than on which acronym it chose. Rizing Metrics is an [AI SEO agency](/) covering answer engine optimization, generative engine optimization and entity work as a single scope, because in practice they are one job. Our [answer engine optimization service](/services/answer-engine-optimization) shows how that breaks down."
    }
  ],
  // Pillar for the homepage cluster. Targets "what is ai seo" (100-1K/mo,
  // low competition, +900% year on year in Keyword Planner). Deliberately
  // carries no geographic phrase except the closing line: the term is
  // national and growing, and adding "Maryland" to the body would narrow it.
  // The Maryland signal reaches the homepage through the anchor text instead.
  "what-is-ai-seo": [
    { type: "p", content: "AI SEO is the work of getting your business named inside the answers AI tools give, rather than only ranked on a page of Google results. It covers how your business is described across the web, whether your content can be quoted, and whether the sources these tools read say the same thing about you. It does not replace SEO. It sits on top of it." },

    { type: "h2", content: "Why does the term exist at all?" },
    { type: "p", content: "For twenty years, being found meant one thing: appearing in a list of links. The work had a name, search engine optimization, and everyone knew roughly what it involved." },
    { type: "p", content: "Then people started asking ChatGPT, Gemini, Perplexity and Google's own AI Overviews to recommend a business. Those tools do not return a list. They return a sentence, and that sentence names two or three companies." },
    { type: "p", content: "That is a different competition, so it acquired a different name. You will also hear it called AI visibility, answer engine optimization or generative engine optimization. The labels overlap, and we explain the distinctions in [AEO vs SEO vs GEO](/blog/aeo-vs-seo-vs-geo). The underlying question is the same: when a machine answers on your behalf, does it say your name?" },

    { type: "h2", content: "How does AI SEO work?" },
    { type: "p", content: "It works by changing what the web says about you, not by changing where you rank." },
    { type: "p", content: "When an AI tool is asked to recommend a business, it draws on what it has already read: your website, your Google Business Profile, review sites, directories, industry listings, press coverage. It looks for agreement. When several independent sources describe your business the same way, the tool can answer with confidence. When they disagree, or when there is almost nothing to read, naming a competitor is safer." },
    { type: "ul", content: [
      "Being described consistently: the same name, location and services everywhere you appear",
      "Being quotable: pages that answer real questions directly, in the first two sentences",
      "Being machine-readable: structured data that states plainly what the business is",
      "Being present where these tools look: reviews, directories, local listings, genuine coverage",
    ] },
    { type: "p", content: "None of that requires a new website. Most of it happens outside your website entirely." },

    { type: "h2", content: "What is the difference between AI SEO and traditional SEO?" },
    { type: "image", content: ["/images/what-is-ai-seo-comparison.png", "Three columns comparing traditional SEO, the shared foundation both depend on, and what AI SEO adds: consistent identity, direct answers, structured data, presence in AI sources and monitoring", "The two overlap more than they differ. The competition is what changes."] },
    { type: "p", content: "Traditional SEO aims at a page with room for ten businesses plus a map. AI SEO aims at an answer with room for three names. There is no second page and no position eleven." },
    { type: "p", content: "The foundations are shared: accurate business information, content that answers real questions, technical health, genuine reviews, credible mentions. Neglect those and neither works. What AI SEO adds is everything to do with being understood as an entity rather than ranked as a page." },

    { type: "h2", content: "Does any of this change who gets recommended?" },
    { type: "p", content: "We tested it rather than assuming. On one day we asked ChatGPT, Gemini, Perplexity and Claude the same question: who is the best roofer near Leonardtown, Maryland. The four tools named thirteen different companies, and not one appeared on all four lists." },
    { type: "table", content: [
      ["Tool", "What it cited as its reason"],
      ["ChatGPT", "Review counts, license numbers, manufacturer certifications"],
      ["Gemini", "Google Business Profile fields: ratings, price ranges, hours"],
      ["Perplexity", "Company web pages, and a press release"],
      ["Claude", "Dedicated pages about the town, and third-party review sites"],
    ] },
    { type: "p", content: "One company was recommended specifically because it publishes a local blog. Another, the only one named by three tools, was cited through a press release. The full results are in our study of [how local businesses get found in AI search](/blog/how-local-businesses-get-found-in-ai-search). Two conclusions follow: AI SEO is real work with visible causes, and no single fix gets you named everywhere. For ChatGPT specifically, see [ChatGPT SEO](/blog/chatgpt-seo)." },

    { type: "h2", content: "Is AI SEO worth doing yet?" },
    { type: "p", content: "That depends on where your customers ask their questions. Whitespark tested 540 local business queries across six industries and found AI Overviews appearing for 15 percent of purely local searches such as \"plumber near me\", but for 92 percent of informational searches and 97 percent of hybrid ones." },
    { type: "p", content: "So the moment of intent still mostly returns a map. The research that happens first, when a customer is deciding who is worth calling, now usually returns an AI answer. If you sell anything a customer researches before buying, you are already affected." },

    { type: "h2", content: "What AI SEO is not" },
    { type: "p", content: "It is not paid placement. There is no advertising slot inside an organic AI recommendation, and any company selling guaranteed placement is not describing how these systems work." },
    { type: "p", content: "It is not a replacement for SEO. Google still drives most local traffic, and a business that abandons search fundamentals to chase AI answers will lose more than it gains." },
    { type: "p", content: "It is not a one-time project. These systems update continually, and answers shift without anything on your website changing." },
    { type: "p", content: "It is not guaranteed. Nobody can promise that a given tool will name you, and results vary by platform, phrasing, location and date." },

    { type: "h2", content: "What should you fix first?" },
    { type: "table", content: [
      ["Fix", "Effort"],
      ["Complete your Google Business Profile: category, services, hours, service area", "1 hour"],
      ["Put license numbers and certifications on your website", "30 minutes"],
      ["Make your business details identical everywhere they appear", "1 afternoon"],
      ["Answer your real customer questions on your site, answer first", "Ongoing"],
      ["Get listed where these tools read: Bing, Apple, industry directories", "2 hours"],
      ["Ask every customer for a review, every month", "Ongoing"],
    ] },
    { type: "p", content: "Only one of those six involves writing new pages, and none involve redesigning a website. In our four-platform test, no tool mentioned how a website looked. They quoted what the sites said." },

    { type: "h2", content: "How do you know if it is working?" },
    { type: "p", content: "Ask the tools directly, in the words your customers use, and repeat it monthly. Note which platforms name you, which name competitors, and what reason each gives. That reason is usually the instruction for what to fix next." },
    { type: "p", content: "Rankings and traffic still matter, and Search Console still reports those. AI visibility needs its own check, because nothing in your analytics reports a conversation that happened inside ChatGPT. You can [run a free AI visibility audit](https://audit.rizingmetrics.com) to see where your business stands across Google and the major AI platforms." },

    { type: "h2", content: "Who should be doing this work?" },
    { type: "p", content: "If someone already handles your SEO, this belongs with them, because the foundations are shared and splitting them across two suppliers creates contradictions in exactly the information these tools compare." },
    { type: "p", content: "If you are doing it yourself, work through the six fixes above in order. Most of the value sits in the first three, and none of them need a developer." },
    { type: "p", content: "If you want it handled, that is what our [AI visibility optimization](/services/ai-visibility-optimization) service covers. Rizing Metrics is an [AI SEO agency in Maryland](/) working with businesses across St. Mary's, Calvert and Charles counties and with companies throughout the United States." },
  ],

  // Title and slug target "why is my business not showing up on google"
  // (100-1K/mo, low competition in Keyword Planner). The phrasings originally
  // drafted for this piece ("how customers find local businesses" and
  // variants) all returned no data, so they were dropped rather than written.
  "why-is-my-business-not-showing-up-on-google": [
    { type: "p", content: "Usually one of six reasons: your Google Business Profile is unverified or in the wrong category, you are outside the map radius for that search, your reviews have gone stale, your website is not indexed, your pages are too generic to match a specific search, or you are searching in a way that hides your own result. Each has a different fix, and the first one takes ten minutes to rule out." },

    { type: "h2", content: "Are you actually invisible, or just looking in the wrong way?" },
    { type: "p", content: "Check this before changing anything. Google personalises results. Searching your own business while signed in, from your own office, on a browser that has visited your website a hundred times, does not show what a customer sees." },
    { type: "ul", content: [
      "Open a private or incognito window",
      "Search the way a customer would: the service plus the town",
      "Try again on mobile data rather than your office wifi",
    ] },
    { type: "p", content: "If you appear there, you are not invisible. You may be ranking lower than you would like, which is a different problem with different fixes." },

    { type: "h2", content: "Missing from the map, or missing from the results?" },
    { type: "p", content: "These look identical to a business owner and have almost nothing in common." },
    { type: "image", content: ["/images/business-not-showing-google-diagnosis.png", "Diagnostic chart showing two separate problems: missing from the map pack, caused by profile issues, distance or reviews, and missing from the blue links, caused by indexing, domain age or generic pages", "Work out which column you are in before you change anything."] },
    { type: "table", content: [
      ["What is missing", "What controls it"],
      ["The map pack, three businesses with pins", "Your Google Business Profile"],
      ["The blue links below it", "Your website"],
    ] },
    { type: "p", content: "Most local businesses want the map pack and spend their money on the website." },

    { type: "h2", content: "Why your business is not showing on Google Maps" },
    { type: "p", content: "Five causes, in the order they usually apply." },
    { type: "p", content: "Your profile is not verified. An unverified profile does not appear at all. Check your dashboard for a verification prompt." },
    { type: "p", content: "Your primary category is wrong. Google matches searches against your primary category far more than your description. Choose something adjacent to what you do and you will appear for searches you do not want, and vanish from the ones you do. We have seen a business rank first for \"internet near me\" and receive no calls, because the category described an internet service provider rather than a marketing agency." },
    { type: "p", content: "You are too far away. The map pack is distance-weighted from your registered address, even when that address is hidden. You will rank easily near home and struggle at the edge of your service area. No amount of website work changes this." },
    { type: "p", content: "Your reviews stopped. A profile whose newest review is two years old reads as inactive to customers and to Google." },
    { type: "p", content: "The profile is half filled in. No services, no hours, no photos, no description. Completeness is a ranking factor and it is free." },
    { type: "p", content: "All five are profile work rather than website work, which is what [Google Maps SEO](/services/google-business-profile-optimization) covers. Our [step-by-step Google Business Profile optimization guide](/blog/google-business-profile-optimization-guide) walks through each field." },

    { type: "h2", content: "Why your website is not showing in search results" },
    { type: "p", content: "It may not be indexed. Search site:yourdomain.com in Google. If nothing comes back, Google has not stored your pages at all." },
    { type: "p", content: "It may be too new. A domain registered three months ago competes against sites that have existed for a decade. Time fixes this and nothing else does." },
    { type: "p", content: "Your pages may be too generic. A services page listing twelve services in three sentences each gives Google nothing specific to match against a specific search. The businesses above you usually have a page about the exact thing the customer typed." },
    { type: "p", content: "It may be blocked. Rare, but worth ruling out. A noindex tag left over from when the site was built will keep pages out of Google permanently." },

    { type: "h2", content: "Being found on Google is only part of it" },
    { type: "p", content: "A customer moves through several stages before calling anyone, and you can be invisible at any of them." },
    { type: "image", content: ["/images/customer-path-to-phone-call.png", "The seven stages before a phone call: asking around, asking an AI tool, searching Google, checking the map, reading reviews, visiting the website, and calling", "Stage 2 is the newest, and most businesses have no presence there at all."] },
    { type: "p", content: "Stage 2, asking an AI tool, did not exist a few years ago. We asked four AI platforms to recommend a roofer in one Maryland town on the same day. They named thirteen companies, and none appeared on all four lists. The reasons they gave had little to do with Google rankings: review counts, license numbers, profile fields, a press release, and pages about the town. The full results are in our study of [how local businesses get found in AI search](/blog/how-local-businesses-get-found-in-ai-search)." },
    { type: "p", content: "Stage 5, reading reviews, decides more than most owners expect. Customers do not compare 4.8 against 4.9. They check whether anyone wrote one recently." },

    { type: "h2", content: "The six causes, ranked by how often they are the problem" },
    { type: "table", content: [
      ["Cause", "How to check", "Effort"],
      ["Profile unverified, incomplete or wrong category", "Read your profile as a stranger would", "1 hour"],
      ["Too far from the searcher", "Search from the town in question", "Cannot fix, work around it"],
      ["Reviews stale or too few", "Look at the date of your newest review", "Ongoing"],
      ["Website not indexed", "Search site:yourdomain.com", "Minutes to request, weeks to take effect"],
      ["Pages too generic", "Compare your page with whoever ranks first", "Ongoing"],
      ["Checking while signed in", "Use an incognito window", "Instant"],
    ] },

    { type: "h2", content: "What should you fix first?" },
    { type: "p", content: "The profile. One hour, no cost, and it affects the map pack, the AI tools that read profile data, and anyone checking a recommendation they were given." },
    { type: "p", content: "Then reviews. Every customer, the same way, every month. Not twenty at once, which looks artificial. A steady few." },
    { type: "p", content: "Then the website, one page at a time, starting with the service you most want more of. Most businesses do this in reverse, spending months on a redesign while an unverified profile with the wrong category sits untouched." },

    { type: "h2", content: "What does this look like in Southern Maryland?" },
    { type: "p", content: "The pattern here is consistent. Across St. Mary's, Calvert and Charles counties, most trade businesses have a Google Business Profile and very little else: no Bing or Apple Maps listing, no directory profiles, a handful of old reviews, and a website with one services page." },
    { type: "p", content: "That is genuinely good news if you are one of them, because the bar to clear is low. In our four-platform test, the businesses that got recommended were not the closest ones. They were the ones with something published for a machine to read: a license number, a page about the town, recent reviews. Two were twenty minutes away, and one was across the Patuxent in another county. In a bigger market that would not be enough. Here it often is." },

    { type: "h2", content: "How long before anything changes?" },
    { type: "p", content: "Profile changes can show within days or a few weeks, since Google recrawls profiles often. Website changes take longer, usually weeks to months, and a new domain longer still. Nobody can give you a date, and any agency that promises one is guessing. What you can do is check the same way each month, from an incognito window, so you are comparing like with like." },

    { type: "h2", content: "What if AI tools do not name you either?" },
    { type: "p", content: "Then the same underlying problem exists in a second place, and the fixes overlap: complete profile, consistent details everywhere, real reviews, and pages that answer real questions." },
    { type: "p", content: "[Run a free AI visibility audit](https://audit.rizingmetrics.com) to see where your business stands across Google and the major AI platforms. It takes about two minutes and needs no login. If you would rather have someone work through it with you, that is what our [local SEO services](/services/local-seo) are for. Rizing Metrics is an [AI SEO agency in Maryland](/) working across St. Mary's, Calvert and Charles counties and with businesses throughout the United States." },
  ],

  // Original research, run 22 September 2026 from Southern Maryland. Every
  // business name, review count and credential below is what the tool itself
  // returned that day, not a figure verified independently, and the article
  // says so in the method note. Keep it that way if this is ever updated.
  "how-local-businesses-get-found-in-ai-search": [
    { type: "p", content: "We asked four AI tools the same question on the same day: who is the best roofer near Leonardtown, Maryland. Between them they named thirteen companies, and not one company appeared on all four lists. What decided each recommendation was not location or size. It was what each tool could read about the business, and every tool read something different." },

    { type: "image", content: ["/images/ai-search-study-cover.png", "Summary of the study: four AI platforms asked, thirteen roofers named, none appearing on all four lists", "Leonardtown, Maryland, 22 September 2026."] },

    { type: "tip", content: "Method: one question, asked once per platform on 22 September 2026, in a fresh session, from a single location in Southern Maryland. ChatGPT, Gemini, Perplexity and Claude. Everything below is what the tools returned that day. Review counts and credentials are the figures the tools cited, not numbers we verified independently." },

    { type: "h2", content: "What came back" },
    { type: "image", content: ["/images/ai-search-platform-overlap.png", "Matrix of thirteen Southern Maryland roofers and which AI tools recommended each. One Vision Roofing appeared on three of four lists and no company appeared on all four", "Which roofers each tool named when asked the same question on the same day."] },
    { type: "table", content: [
      ["Roofer", "ChatGPT", "Gemini", "Perplexity", "Claude"],
      ["One Vision Roofing", "Yes", "Yes", "Yes", "No"],
      ["Jerry Lewis Roofing", "Yes", "Yes", "No", "No"],
      ["Golden Eagle Roofing", "Yes", "Yes", "No", "No"],
      ["JDH Remodeling", "Yes", "No", "No", "Yes"],
      ["Priddy Roofing", "No", "No", "Yes", "Yes"],
      ["TruHome Exteriors", "Yes", "No", "No", "No"],
      ["Roof Pro and Home Improvement", "Yes", "No", "No", "No"],
      ["St. Mary's Roofing", "No", "Yes", "No", "No"],
      ["Southern Maryland Roofing", "No", "Yes", "No", "No"],
      ["Roofing By George", "No", "No", "Yes", "No"],
      ["Guardian Roofing Pros", "No", "No", "Yes", "No"],
      ["Crossroads Contracting", "No", "No", "Yes", "No"],
      ["Southernwood Roofing", "No", "No", "No", "Yes"],
    ] },
    { type: "p", content: "Thirteen businesses. One appeared on three lists. None appeared on all four." },

    { type: "h2", content: "Why do the lists barely overlap?" },
    { type: "p", content: "Because each tool was reading a different part of the web. A business that has done well in one of those places gets named by one tool and ignored by the other three." },
    { type: "image", content: ["/images/ai-search-evidence-by-tool.png", "Evidence each AI tool cited: ChatGPT used reviews and licenses, Gemini used Google Business Profile fields, Perplexity used websites and a press release, Claude used dedicated town service pages", "The reason each tool gave for its own recommendations."] },
    { type: "table", content: [
      ["Tool", "What it cited as its reason"],
      ["ChatGPT", "Review counts from 54 to 461, MHIC license numbers, GAF and HAAG certifications"],
      ["Gemini", "Star ratings, price ranges, opening hours, business category, themes from review text"],
      ["Perplexity", "The companies' own web pages, and a press release"],
      ["Claude", "Dedicated Leonardtown service pages, certifications, years in business, third-party review sites"],
    ] },
    { type: "p", content: "Gemini's answer arrived with a map, and the ratings, price ranges and opening hours it quoted are all Google Business Profile fields. Two of its five picks advertise 24-hour availability, which is a profile setting most contractors leave blank." },

    { type: "h2", content: "Was the closest business the one recommended?" },
    { type: "p", content: "No. The map panel showed businesses in Mechanicsville, Oakville, Clements and St Leonard. Not one of the pinned businesses was in Leonardtown itself, and St Leonard sits across the Patuxent River in another county, roughly forty minutes away." },
    { type: "p", content: "This is the first thing most owners get wrong about AI recommendations. They assume being closest wins. It does not. A roofer twenty minutes away with a clear published record beats a roofer in town with nothing to read." },

    { type: "h2", content: "What earned a recommendation?" },
    { type: "h3", content: "A service page for the town" },
    { type: "p", content: "All three of Claude's picks have a dedicated Leonardtown page, and Claude cited those exact addresses as its reason. Not review counts. A page about the town." },
    { type: "h3", content: "A press release" },
    { type: "p", content: "One Vision Roofing was the only company named by three tools. Perplexity's citation for it was a press release titled \"Best Flat Roofing Companies in Mechanicsville MD 2026\", published on a PR wire. That is digital PR doing exactly what it is supposed to do, and the citation makes it visible. This is the practical case for [link building and digital PR](/services/link-building-digital-pr)." },
    { type: "h3", content: "A blog" },
    { type: "p", content: "Perplexity recommended Guardian Roofing Pros with this reason: it positions itself as a local specialist with a blog focused on roofing tips for Leonardtown and nearby communities. No review count was mentioned. A blog about the local area was enough to be named beside companies with hundreds of reviews." },

    { type: "h2", content: "Does this replace Google and the map pack?" },
    { type: "p", content: "No. Most customers still search Google and still tap the map results, and local search still drives the calls today. What has changed is the research that happens first." },
    { type: "image", content: ["/images/ai-overviews-by-intent.png", "AI Overviews appeared for 97 percent of hybrid queries, 92 percent of informational queries and 15 percent of purely local queries", "Share of searches returning an AI Overview, by what the customer typed. Source: Whitespark, May 2025."] },
    { type: "p", content: "Whitespark tested 540 local business queries across six industries in three US cities and found AI Overviews appearing for an average of 68 percent of them. Purely local searches such as \"roofer near me\" returned one only 15 percent of the time, but informational questions returned one 92 percent of the time and hybrid questions 97 percent of the time." },
    { type: "p", content: "So \"near me\" still mostly returns a map. The questions people ask before they are ready to call almost always produce an AI answer now, and that is where the shortlist gets built. Ahrefs found click-through rates fall by an average of 34.5 percent when an AI Overview is present, as cited in that same study. The searches still happen. Fewer of them reach a website. This is the practical difference between [SEO, answer engine optimization and generative engine optimization](/blog/aeo-vs-seo-vs-geo)." },

    { type: "h2", content: "What should a local business fix first?" },
    { type: "table", content: [
      ["Fix", "Mainly affects", "Effort"],
      ["Complete the Google Business Profile: category, services, hours, price range, service area", "Gemini", "1 hour"],
      ["Put your license number and certifications on the website", "ChatGPT, Claude", "30 minutes"],
      ["Build a real page for each town you serve, describing actual work there", "Claude, Perplexity", "Ongoing"],
      ["Ask every customer for a review, every month", "ChatGPT, Gemini", "Ongoing"],
      ["Get listed on third-party sites: Angi, BBB, HomeAdvisor, Houzz, Bing, Apple", "Claude", "2 hours"],
    ] },
    { type: "p", content: "Note what is missing from that list: a website redesign. Not one tool mentioned how a site looked. They quoted what it said." },
    { type: "tip", content: "A warning on town pages. A real page about a town you genuinely serve, with local detail, earns citations. Twenty near-identical pages with the town name swapped are treated as doorway pages and can be penalised. The difference is whether the page says anything true and specific." },

    { type: "h2", content: "How long does it take to appear in AI answers?" },
    { type: "p", content: "There is no fixed timeline, and any company promising one is guessing. These systems refresh at different rates, and answers vary by platform, by phrasing and by where the customer is. Honestly: businesses that fix their information and build genuine mentions tend to see change over months rather than weeks. Nothing here works overnight, and nothing here can be guaranteed." },

    { type: "h2", content: "What does this look like in Maryland?" },
    { type: "p", content: "The opportunity across Southern Maryland is unusually good, because so few businesses have done any of this." },
    { type: "p", content: "In St. Mary's, Calvert and Charles counties, most trade companies have a Google Business Profile and very little else. No town pages, no third-party listings, no recent reviews, no published anything. When a tool is asked to recommend a plumber near California, Maryland, or an electrician near Prince Frederick, it has almost nothing to choose from." },
    { type: "p", content: "That is why a Mechanicsville roofer with a press release got named by three tools, and why a company with a local blog got named at all. The bar here is low. In Houston or Phoenix, the businesses in this test would not make any list." },
    { type: "p", content: "Rizing Metrics is an [AI SEO agency in Maryland](/) working with businesses across these three counties and with companies throughout the United States." },

    { type: "h2", content: "How can you check your own business?" },
    { type: "p", content: "Ask all four tools the same question, in the words your customers use: who is the best roofer near your town. Then ask it two or three other ways, because phrasing changes the answer more than most people expect." },
    { type: "ul", content: [
      "Are you named at all, on any platform?",
      "If you are named, what reason does the tool give?",
      "Who is named instead of you, and what do they have published that you do not?",
    ] },
    { type: "p", content: "That third question usually answers itself within a few minutes. You can also [run a free AI visibility audit](https://audit.rizingmetrics.com), which checks your business across Google and the major AI platforms in about two minutes. There is more on the subject in our guide to [AI visibility](/blog/what-is-ai-visibility)." },

    { type: "h2", content: "Method and limitations" },
    { type: "p", content: "One question, asked once on each of four platforms on 22 September 2026, from a single location in Southern Maryland, with no follow-up prompts. Thirteen businesses were named in total. This is a snapshot, not a controlled study: results vary by phrasing, by location, by account history and by date. The review counts, licenses and certifications quoted are the ones each tool cited, and were not independently verified. Business names are reproduced as they appeared in the answers." },

    { type: "h2", content: "Sources" },
    { type: "ul", content: [
      "Whitespark, The Prevalence of AI Overviews in Local Search, May 2025. 540 queries across six industries in three US cities.",
      "Ahrefs, click-through rate impact of AI Overviews, cited within the Whitespark study.",
    ] },
  ],

  "how-to-increase-organic-traffic": [
    { type: "p", content: "Getting more visitors from Google sounds simple until you actually try to do it." },
    { type: "p", content: "You publish an article, optimize a few pages, add keywords, and wait. Sometimes traffic grows. More often, the site sits on page two, impressions increase without clicks, or old pages slowly lose the traffic they once had." },
    { type: "p", content: "The problem is usually not a lack of effort. It is the strategy behind that effort." },
    { type: "p", content: "Increasing organic traffic requires more than publishing more content. You need to target searches your business can realistically compete for, understand what people want from those searches, improve the pages you already have, remove technical barriers, build authority, and measure what is actually working." },
    { type: "p", content: "This guide walks through a practical SEO strategy for increasing organic traffic in 2026." },

    { type: "h2", content: "What Is Organic Traffic?" },
    { type: "p", content: "Organic traffic is the traffic a website receives from unpaid search engine results." },
    { type: "p", content: "When someone searches Google and clicks a non-paid result that leads to your website, that visit is organic traffic." },
    { type: "p", content: "For example, someone searches \"best accounting software for small businesses\" and clicks an unpaid result from your website. That visit is part of your organic search traffic." },
    { type: "p", content: "Organic traffic can come from different types of searches, including informational searches, commercial research, local searches, branded searches, and product or service queries." },
    { type: "p", content: "The important part is that you are not paying for each click through an advertising platform." },

    { type: "h2", content: "Why Isn't My Website Getting Enough Organic Traffic?" },
    { type: "p", content: "Before creating another 50 blog posts, find out why your current website isn't getting the traffic you want." },
    { type: "p", content: "There are several common reasons." },

    { type: "h3", content: "You're targeting keywords that are too competitive" },
    { type: "p", content: "A new or relatively small website trying to rank immediately for a highly competitive keyword can spend months creating content without seeing meaningful results." },
    { type: "p", content: "Search volume alone doesn't tell you whether a keyword is a good target." },
    { type: "p", content: "A keyword with 10,000 searches per month may be less useful than one with 100 searches if the first keyword is dominated by sites with far greater authority and the second one has a realistic path to page one." },

    { type: "h3", content: "You're targeting the wrong search intent" },
    { type: "p", content: "Search intent is what the person actually wants when they perform a search." },
    { type: "p", content: "Someone searching \"what is organic traffic\" probably wants an explanation." },
    { type: "p", content: "Someone searching \"SEO agency Maryland\" has a very different intent." },
    { type: "p", content: "If you create a sales page for an informational query, or a generic blog post for someone ready to hire a service, the page may struggle even if the keyword appears throughout the content." },

    { type: "h3", content: "Your existing pages are underperforming" },
    { type: "p", content: "This is one of the biggest opportunities on established websites." },
    { type: "p", content: "You may already have pages receiving impressions for valuable searches but ranking on positions 8, 12, 18, or 25." },
    { type: "p", content: "Those pages don't necessarily need to be replaced." },
    { type: "p", content: "They may need better content, stronger internal links, clearer intent matching, improved titles, updated information, or more authority." },

    { type: "h3", content: "Search engines can't properly access or understand your website" },
    { type: "p", content: "Technical problems can limit organic visibility." },
    { type: "p", content: "Common examples include:" },
    { type: "ul", content: [
      "Important pages blocked from crawling",
      "Accidental noindex directives",
      "Broken internal links",
      "Poor site architecture",
      "Duplicate pages",
      "Incorrect canonical tags",
      "Slow or unstable pages",
      "JavaScript rendering problems",
      "Poor mobile usability",
      "Orphaned pages",
    ] },
    { type: "p", content: "Technical SEO isn't about making a website perfect." },
    { type: "p", content: "It is about removing problems that can prevent search engines from accessing, understanding, and indexing useful content." },

    { type: "h2", content: "How to Increase Organic Traffic" },
    { type: "p", content: "There is no single tactic that works for every website." },
    { type: "p", content: "A better approach is to work through the following process." },

    { type: "h3", content: "1. Start With the Keywords You Already Rank For" },
    { type: "p", content: "Before researching hundreds of new keywords, look at what Google is already showing your website for." },
    { type: "p", content: "Google Search Console is one of the most useful places to start." },
    { type: "p", content: "Look for queries where your pages are:" },
    { type: "ul", content: [
      "Getting impressions but few clicks",
      "Ranking on page two",
      "Ranking between positions 4 and 10",
      "Receiving clicks but not converting",
      "Showing up for related searches you didn't intentionally target",
    ] },
    { type: "p", content: "These queries reveal how Google already understands your website." },
    { type: "p", content: "They can also uncover opportunities you would never find through traditional keyword research alone." },
    { type: "p", content: "For example, a page targeting \"local SEO services\" might also receive impressions for searches related to Google Business Profile optimization, local citations, or Google Maps rankings." },
    { type: "p", content: "Those related queries can help you improve the existing page or identify useful supporting content." },

    { type: "h3", content: "2. Find Keywords You Can Actually Compete For" },
    { type: "p", content: "Good keyword research isn't about finding the biggest number." },
    { type: "p", content: "It is about finding the right opportunity." },
    { type: "p", content: "Start by looking for keywords that have:" },
    { type: "ul", content: [
      "Clear relevance to your business",
      "Real search demand",
      "A reasonable level of competition",
      "Search intent you can satisfy",
      "Commercial value where appropriate",
    ] },
    { type: "p", content: "For example, terms such as \"improve organic traffic\" and \"improve organic search traffic\" may have lower search volume than the broad term \"organic traffic,\" but they tell you much more about what the searcher wants." },
    { type: "p", content: "That makes them valuable supporting targets." },

    { type: "h3", content: "Look beyond exact keyword volume" },
    { type: "p", content: "Search engines don't need your page to repeat the same phrase over and over." },
    { type: "p", content: "A comprehensive page about increasing organic traffic will naturally discuss:" },
    { type: "ul", content: [
      "SEO strategy",
      "Search intent",
      "Keyword research",
      "Content strategy",
      "Internal linking",
      "Technical SEO",
      "Backlinks",
      "Organic search",
      "Google Search Console",
      "Content updates",
      "Topical authority",
    ] },
    { type: "p", content: "These concepts help establish the subject of the page without awkward repetition." },

    { type: "h3", content: "3. Match the Content to Search Intent" },
    { type: "p", content: "Once you've found a keyword, search it yourself." },
    { type: "p", content: "Look at the pages appearing in the results." },
    { type: "p", content: "Ask:" },
    { type: "p", content: "What are people being given as answers?" },
    { type: "p", content: "If the results are mostly guides, create a useful guide." },
    { type: "p", content: "If they are service pages, a blog post may not be the right format." },
    { type: "p", content: "If Google is showing comparison pages, create a comparison." },
    { type: "p", content: "If people are asking specific questions, answer those questions directly." },
    { type: "p", content: "The search results are useful because they show you what Google currently considers relevant for that query." },
    { type: "p", content: "Don't copy the results." },
    { type: "p", content: "Study the intent they reveal, then create something more useful." },

    { type: "h3", content: "4. Improve Existing Pages Before Publishing More Content" },
    { type: "p", content: "More content isn't automatically more traffic." },
    { type: "p", content: "Sometimes the fastest way to grow organic traffic is to improve pages that already have visibility." },
    { type: "p", content: "Look for pages that:" },
    { type: "ul", content: [
      "Rank between positions 5 and 20",
      "Have impressions but a low click-through rate",
      "Have outdated information",
      "Don't fully answer the query",
      "Have weak internal links",
      "Target overlapping keywords",
      "Have thin or incomplete sections",
    ] },
    { type: "p", content: "Then improve them." },
    { type: "p", content: "You might:" },
    { type: "ul", content: [
      "Rewrite the introduction",
      "Add missing information",
      "Improve headings",
      "Answer related questions",
      "Add useful examples",
      "Update outdated statistics",
      "Improve internal links",
      "Strengthen the title and description",
      "Consolidate competing pages",
    ] },
    { type: "p", content: "Don't update a page just because it is old." },
    { type: "p", content: "Update it when there is a clear reason to make it more useful or more relevant." },

    { type: "h3", content: "5. Build Topic Clusters Instead of Random Blog Posts" },
    { type: "p", content: "One of the easiest ways to create a messy SEO strategy is to publish whatever keyword looks interesting that week." },
    { type: "p", content: "A better approach is to build around topics." },
    { type: "p", content: "For example, if your main topic is organic traffic, you could create supporting content around:" },
    { type: "ul", content: [
      "How to increase organic traffic",
      "Technical SEO",
      "Keyword research",
      "Search intent",
      "SEO content strategy",
      "Internal linking",
      "Topical authority",
      "Link building",
      "Google Search Console",
      "SEO audits",
      "Content optimization",
    ] },
    { type: "p", content: "These topics are connected." },
    { type: "p", content: "A strong website should make those relationships clear through its content and internal linking." },
    { type: "p", content: "This is what creates a stronger topical structure than publishing unrelated articles simply because they have search volume." },

    { type: "h3", content: "6. Create Content That Actually Answers the Search" },
    { type: "p", content: "A page doesn't become useful because it is 3,000 words long." },
    { type: "p", content: "If a reader has to work through 20 paragraphs before getting a simple answer, the content needs improvement." },
    { type: "p", content: "Start sections with the answer." },
    { type: "p", content: "Then explain it." },
    { type: "p", content: "For example:" },
    { type: "p", content: "How do you increase organic traffic?" },
    { type: "p", content: "You increase organic traffic by improving the pages that already have search visibility, targeting relevant keywords with realistic competition, creating content that matches search intent, fixing technical SEO problems, strengthening internal links, and building authority through useful content and relevant mentions or links." },
    { type: "p", content: "Then explain each part." },
    { type: "p", content: "This structure works well for readers and makes the content easier to understand." },

    { type: "h3", content: "7. Strengthen Your Internal Linking" },
    { type: "p", content: "Internal links are one of the simplest SEO improvements many websites overlook." },
    { type: "p", content: "When you publish a new article, don't just add it to your blog archive and move on." },
    { type: "p", content: "Find relevant pages on your website and link to the new content." },
    { type: "p", content: "Then look for existing articles that should link back to it." },
    { type: "p", content: "For example, an article about technical SEO could naturally link to:" },
    { type: "ul", content: [
      "[SEO Services](/services/organic-seo-services)",
      "[Website SEO Audit](/services/website-seo-audit)",
      "Organic Traffic Strategy",
      "Content Strategy",
    ] },
    { type: "p", content: "The links should make sense to the reader." },
    { type: "p", content: "Avoid turning every paragraph into a collection of keyword-rich internal links." },

    { type: "h3", content: "8. Fix Technical SEO Problems" },
    { type: "p", content: "Content can't perform properly if important technical problems are holding the website back." },
    { type: "p", content: "A technical SEO review should look at areas such as:" },
    { type: "ul", content: [
      "Crawling",
      "Indexing",
      "Robots.txt",
      "XML sitemaps",
      "Canonicalization",
      "Redirects",
      "HTTP status codes",
      "HTTPS",
      "Mobile usability",
      "Core Web Vitals",
      "Structured data",
      "JavaScript rendering",
      "Internal links",
      "URL structure",
    ] },
    { type: "p", content: "You don't need to chase every technical recommendation you see in an SEO tool." },
    { type: "p", content: "Prioritize issues that affect important pages or prevent search engines from accessing and understanding your content." },

    { type: "h3", content: "9. Build Topical Authority" },
    { type: "p", content: "Publishing one article about a subject doesn't make a website authoritative on it." },
    { type: "p", content: "Authority develops as a site consistently demonstrates useful knowledge around a subject." },
    { type: "p", content: "Suppose you want your website to become known for SEO." },
    { type: "p", content: "One article about SEO isn't enough." },
    { type: "p", content: "You could build related resources around:" },
    { type: "ul", content: [
      "Technical SEO",
      "Local SEO",
      "SEO audits",
      "Keyword research",
      "Content strategy",
      "Internal linking",
      "Link building",
      "Search intent",
      "Google Search Console",
      "Organic traffic",
      "SEO measurement",
    ] },
    { type: "p", content: "Each piece can serve a different search intent while contributing to the same broader topic." },
    { type: "p", content: "That gives users more useful resources and gives search engines more context about your expertise." },

    { type: "h3", content: "10. Earn Relevant Backlinks" },
    { type: "p", content: "Backlinks still matter because links can help search engines discover pages and understand the broader web relationships around a site." },
    { type: "p", content: "But link building shouldn't become a numbers game." },
    { type: "p", content: "A hundred irrelevant links aren't necessarily better than a few genuinely relevant mentions." },
    { type: "p", content: "Look for opportunities such as:" },
    { type: "ul", content: [
      "Industry publications",
      "Expert contributions",
      "Digital PR",
      "Relevant directories",
      "Partnerships",
      "Original research",
      "Data-driven content",
      "Useful resources that others naturally want to reference",
    ] },
    { type: "p", content: "The best link-building strategy starts with something worth linking to." },

    { type: "h3", content: "11. Optimize for Clicks, Not Just Rankings" },
    { type: "p", content: "Ranking isn't the same thing as getting traffic." },
    { type: "p", content: "You can rank on the first page and still receive fewer clicks than expected." },
    { type: "p", content: "Your title is one of the first things a searcher sees." },
    { type: "p", content: "Compare:" },
    { type: "p", content: "SEO Tips" },
    { type: "p", content: "with:" },
    { type: "p", content: "How to Increase Organic Traffic in 2026: A Practical SEO Strategy" },
    { type: "p", content: "The second title tells the searcher exactly what they will get." },
    { type: "p", content: "Your title should accurately communicate the value of the page without becoming clickbait." },
    { type: "p", content: "The same applies to your meta description." },
    { type: "p", content: "Use it to explain what the page covers and why someone should consider clicking." },

    { type: "h3", content: "12. Optimize for People Also Ask and Related Questions" },
    { type: "p", content: "Your keyword research already shows that many organic traffic queries trigger People Also Ask, AI Overviews, videos, and related searches." },
    { type: "p", content: "That creates opportunities beyond the traditional blue links." },
    { type: "p", content: "Look at the questions appearing around your target query." },
    { type: "p", content: "Then answer relevant questions directly within your article." },
    { type: "p", content: "For example:" },
    { type: "ul", content: [
      "What is organic traffic?",
      "How do I get organic traffic?",
      "How long does it take to increase organic traffic?",
      "How do I improve organic search traffic?",
      "What is the difference between organic and paid traffic?",
    ] },
    { type: "p", content: "Don't create a separate section for every possible question." },
    { type: "p", content: "Include questions that genuinely help the reader understand the topic." },

    { type: "h3", content: "13. Consider AI Overviews and AI Search" },
    { type: "p", content: "Search behavior is changing." },
    { type: "p", content: "Google now provides AI-generated answers for many searches, while people are also using conversational systems to research businesses, products, services, and questions." },
    { type: "p", content: "That doesn't mean traditional SEO is obsolete." },
    { type: "p", content: "The fundamentals still matter." },
    { type: "p", content: "Your pages need to be accessible, useful, well-structured, and relevant to the searches you want to appear for." },
    { type: "p", content: "Make important information easy to understand." },
    { type: "p", content: "Use descriptive headings." },
    { type: "p", content: "Answer questions directly." },
    { type: "p", content: "Support claims with credible information." },
    { type: "p", content: "Keep business and organization information accurate." },
    { type: "p", content: "And don't create pages purely for the purpose of trying to manipulate an AI system." },
    { type: "p", content: "The better objective is to build a website that search engines and people can understand." },

    { type: "h3", content: "14. Use Google Search Console to Find New Opportunities" },
    { type: "p", content: "Search Console isn't just a reporting tool." },
    { type: "p", content: "It can become part of your content strategy." },
    { type: "p", content: "Review:" },
    { type: "p", content: "Queries" },
    { type: "p", content: "Which searches are generating impressions?" },
    { type: "p", content: "Pages" },
    { type: "p", content: "Which URLs are receiving organic visibility?" },
    { type: "p", content: "Average position" },
    { type: "p", content: "Which pages are close to moving into stronger positions?" },
    { type: "p", content: "CTR" },
    { type: "p", content: "Which pages receive impressions but relatively few clicks?" },
    { type: "p", content: "Countries" },
    { type: "p", content: "Where are your visitors coming from?" },
    { type: "p", content: "Look for patterns." },
    { type: "p", content: "If one page is receiving impressions for 20 related searches, you may have found a larger topic worth developing." },

    { type: "h3", content: "15. Don't Ignore Conversion Data" },
    { type: "p", content: "More organic traffic isn't automatically more business." },
    { type: "p", content: "Imagine two websites." },
    { type: "p", content: "Website A gets 10,000 organic visits and generates five leads." },
    { type: "p", content: "Website B gets 2,000 organic visits and generates 30 leads." },
    { type: "p", content: "Website B may have the better SEO strategy from a business perspective." },
    { type: "p", content: "That's why organic traffic should eventually be connected to meaningful actions such as:" },
    { type: "ul", content: [
      "Leads",
      "Calls",
      "Form submissions",
      "Demo requests",
      "Purchases",
      "Bookings",
      "Revenue",
    ] },
    { type: "p", content: "Traffic is useful." },
    { type: "p", content: "Qualified traffic is better." },

    { type: "h2", content: "A Practical 90-Day Organic Traffic Strategy" },
    { type: "p", content: "You don't need to rebuild an entire website in one week." },
    { type: "p", content: "A focused 90-day plan is often more realistic." },

    { type: "h3", content: "Days 1 to 30: Find and fix the biggest opportunities" },
    { type: "p", content: "Start with an SEO audit." },
    { type: "p", content: "Review:" },
    { type: "ul", content: [
      "Indexing",
      "Technical issues",
      "Existing rankings",
      "Search Console data",
      "Content quality",
      "Internal links",
      "Keyword targeting",
      "Page performance",
    ] },
    { type: "p", content: "Identify your highest-value pages and the biggest obstacles." },
    { type: "p", content: "Then fix the fundamentals." },

    { type: "h3", content: "Days 31 to 60: Build and improve content" },
    { type: "p", content: "Improve existing pages that already have search visibility." },
    { type: "p", content: "Create new content around keyword opportunities you can realistically compete for." },
    { type: "p", content: "Build related articles around your most important topics." },
    { type: "p", content: "Connect them with internal links." },

    { type: "h3", content: "Days 61 to 90: Build authority and measure results" },
    { type: "p", content: "Start earning relevant links and mentions." },
    { type: "p", content: "Continue improving pages based on Search Console data." },
    { type: "p", content: "Review rankings, impressions, clicks, CTR, and conversions." },
    { type: "p", content: "Then use the data to decide what to improve next." },
    { type: "p", content: "SEO becomes much easier to manage when each month builds on what you learned the previous month." },

    { type: "h2", content: "Common Organic Traffic Mistakes" },

    { type: "h3", content: "Publishing content without keyword research" },
    { type: "p", content: "A well-written article can receive almost no traffic if nobody searches for the topic or if the competition is far beyond the site's current authority." },

    { type: "h3", content: "Chasing only high-volume keywords" },
    { type: "p", content: "High volume is attractive." },
    { type: "p", content: "It isn't always achievable." },
    { type: "p", content: "A collection of lower-volume keywords with strong relevance can produce more business than one extremely competitive keyword." },

    { type: "h3", content: "Keyword stuffing" },
    { type: "p", content: "Repeating the same phrase in every heading and paragraph doesn't make content better." },
    { type: "p", content: "Write naturally and cover the subject thoroughly." },

    { type: "h3", content: "Ignoring existing pages" },
    { type: "p", content: "Your next traffic opportunity may already exist on your website." },
    { type: "p", content: "Look at the pages receiving impressions before assuming you need another article." },

    { type: "h3", content: "Creating hundreds of similar location pages" },
    { type: "p", content: "If you're targeting local searches, don't create thin pages for every city you can think of." },
    { type: "p", content: "Location pages should provide useful, unique information and reflect areas where you genuinely operate. See [multiple location SEO](/blog/multiple-location-seo) for what each one needs." },

    { type: "h3", content: "Measuring only rankings" },
    { type: "p", content: "Rankings matter, but they are not the final objective." },
    { type: "p", content: "Track organic clicks, qualified traffic, leads, calls, and other business outcomes." },

    { type: "h2", content: "How Long Does It Take to Increase Organic Traffic?" },
    { type: "p", content: "There is no universal timeline." },
    { type: "p", content: "A website with strong authority and an established content base may see improvements faster than a new domain with little history." },
    { type: "p", content: "Competition, technical health, content quality, search intent, authority, and the amount of work required all influence the timeline." },
    { type: "p", content: "Instead of asking only \"When will I rank?\" track progress through several indicators." },
    { type: "p", content: "Look for:" },
    { type: "ul", content: [
      "Increasing impressions",
      "More ranking keywords",
      "Movement toward page one",
      "Higher organic clicks",
      "Improved CTR",
      "More qualified visitors",
      "More conversions",
    ] },
    { type: "p", content: "These signals help show whether the strategy is moving in the right direction. For a stage-by-stage timeline, see [how long SEO takes to work](/blog/how-long-does-seo-take)." },

    { type: "h2", content: "How to Measure Organic Traffic Growth" },
    { type: "p", content: "Google Analytics can help you understand what visitors do after arriving on your website." },
    { type: "p", content: "Google Search Console can show how your website performs in Google Search." },
    { type: "p", content: "Together, they provide a much better picture than a ranking tracker alone." },
    { type: "p", content: "Monitor:" },
    { type: "p", content: "Organic sessions" },
    { type: "p", content: "How much search traffic reaches your website?" },
    { type: "p", content: "Organic clicks" },
    { type: "p", content: "How many people click your pages from search?" },
    { type: "p", content: "Impressions" },
    { type: "p", content: "How often are your pages appearing?" },
    { type: "p", content: "CTR" },
    { type: "p", content: "How frequently do searchers click after seeing your result?" },
    { type: "p", content: "Conversions" },
    { type: "p", content: "Are organic visitors taking actions that matter to the business?" },
    { type: "p", content: "Landing pages" },
    { type: "p", content: "Which pages are actually bringing people through search?" },
    { type: "p", content: "Over time, these numbers tell you which parts of your SEO strategy deserve more investment." },

    { type: "h2", content: "The Bottom Line" },
    { type: "p", content: "Increasing organic traffic isn't about finding one secret SEO tactic." },
    { type: "p", content: "It comes from getting several fundamentals right at the same time." },
    { type: "p", content: "Find realistic keyword opportunities." },
    { type: "p", content: "Understand the intent behind them." },
    { type: "p", content: "Improve pages that already have potential." },
    { type: "p", content: "Create useful content around connected topics." },
    { type: "p", content: "Fix technical SEO problems." },
    { type: "p", content: "Build strong internal links." },
    { type: "p", content: "Earn relevant authority." },
    { type: "p", content: "Measure what happens after the click." },
    { type: "p", content: "And keep improving based on actual search data." },
    { type: "p", content: "The websites that grow consistently aren't necessarily the ones publishing the most content." },
    { type: "p", content: "They're the ones that understand what their audience is searching for and build a better answer." },

    { type: "h2", content: "Final Takeaway" },
    { type: "p", content: "Organic traffic is built over time." },
    { type: "p", content: "The strongest strategy isn't to publish as much as possible or chase every keyword with a high search volume." },
    { type: "p", content: "It is to identify where your website already has potential, understand what your audience wants, create better resources, improve the technical foundation, and build enough authority for search engines to trust those resources." },
    { type: "p", content: "Start with the pages and keywords you already have." },
    { type: "p", content: "Then build from there." },
    { type: "p", content: "Rizing Metrics helps businesses improve organic search visibility through [technical SEO](/services/technical-seo), content strategy, [local SEO](/services/local-seo), and broader search optimization." },
  ],
  "link-building-strategies-2026": [
    {
      "type": "p",
      "content": "A strong website is not built on backlinks alone. Your technical SEO needs to be solid, your content needs to be useful, your business information needs to be consistent, and other reputable websites need a reason to mention your company. That last part is where link building comes in."
    },
    {
      "type": "p",
      "content": "A backlink is simply a link from another website to yours. But not every backlink has the same value. A relevant editorial mention from a respected industry publication can be far more meaningful than hundreds of links from unrelated directories, low-quality blogs, or websites created primarily for SEO."
    },
    {
      "type": "p",
      "content": "Modern link building is therefore less about collecting links and more about earning recognition. For businesses competing in Maryland and across the United States, that distinction matters - a strong authority strategy establishes your company within its industry, strengthens important service pages, and supports visibility across both traditional search and [AI-powered search](/services/ai-visibility-optimization)."
    },
    {
      "type": "h2",
      "content": "What is link building?"
    },
    {
      "type": "p",
      "content": "Link building is the process of earning links from external websites to pages on your own. Search engines use links as part of how they discover pages and understand relationships between websites and content."
    },
    {
      "type": "p",
      "content": "But it should not be treated as a numbers game. A website with 500 irrelevant backlinks is not necessarily more authoritative than one with 50 highly relevant editorial links. Context matters - a link from a Maryland business publication to a Maryland SEO agency is far more relevant than a random link from a site with no relationship to marketing, technology, or the region."
    },
    {
      "type": "h2",
      "content": "Are backlinks still important in 2026?"
    },
    {
      "type": "p",
      "content": "Yes, but how you approach them matters. Search engines have become significantly better at identifying manipulative linking patterns, which makes strategies based on buying large quantities of low-quality links, automated networks, or irrelevant placements increasingly difficult to justify as sustainable."
    },
    {
      "type": "p",
      "content": "A useful test: would this link still make sense if search engines did not exist? If a publication links to your research because its readers would find the information useful, that is a real reason for the link to exist. If a website links to you only because you paid for a placement with no editorial value, the situation is very different. Good link building creates a reason for another website to reference you."
    },
    {
      "type": "h2",
      "content": "What makes a good backlink?"
    },
    {
      "type": "p",
      "content": "There is no single metric. Look at the overall context - a strong backlink usually comes from a website that is relevant to your industry, location or expertise; credible, with a legitimate audience and reputation; editorial, because the publisher considers your content useful; contextual, appearing naturally within relevant content; and useful, pointing at a page that gives readers something worthwhile."
    },
    {
      "type": "p",
      "content": "If a Maryland business publication writes about how local companies are adapting to AI-powered search and references a research report your agency published, that mention has a clear editorial reason. That is the type of authority worth building."
    },
    {
      "type": "h2",
      "content": "1. Publish original research"
    },
    {
      "type": "p",
      "content": "Original research gives journalists, bloggers and industry publications something they cannot simply copy from another website. For an SEO and AI visibility agency, that might be AI search visibility among Maryland businesses, local SEO trends across the state, how frequently businesses appear in AI-generated recommendations, or the common technical problems found on local business websites."
    },
    {
      "type": "p",
      "content": "The research does not have to be enormous. A well-designed study with a clearly defined sample can produce useful findings. What matters is transparency: explain how the data was collected, what was measured, the sample size, the timeframe, any limitations, and what the findings actually show. Then make it easy for others to reference."
    },
    {
      "type": "h2",
      "content": "2. Create link-worthy resources"
    },
    {
      "type": "p",
      "content": "Some pages naturally attract more links than ordinary service pages - industry reports, original studies, statistics pages, research libraries, comprehensive guides, checklists, templates, calculators, free tools and data visualizations."
    },
    {
      "type": "p",
      "content": "A page titled “SEO Services” has a commercial purpose. A well-researched “Maryland Local SEO Statistics and Search Trends” resource gives other websites something to cite. Both have value, but they serve different purposes. If your objective is editorial links, build resources designed to be referenced."
    },
    {
      "type": "h2",
      "content": "3. Use digital PR"
    },
    {
      "type": "p",
      "content": "Digital PR combines public relations with SEO and online visibility. Instead of asking hundreds of websites for backlinks, you create something newsworthy and give journalists a reason to write about it - new research into AI search visibility, changes in how consumers discover local businesses, adoption trends among small businesses, or expert commentary on major changes in search."
    },
    {
      "type": "p",
      "content": "The question is not “how can we get a link?” It is “what information can we provide that a publication's audience would actually care about?” The link follows from the coverage. That is the core of our [digital PR and link building service](/services/link-building-digital-pr)."
    },
    {
      "type": "h2",
      "content": "4. Build Maryland-specific authority"
    },
    {
      "type": "p",
      "content": "If your goal is to rank for searches related to SEO in Maryland, national link building alone is not enough. Your website needs a meaningful connection with the Maryland market."
    },
    {
      "type": "ul",
      "content": [
        "Maryland business publications and regional press",
        "Local business organizations and chambers of commerce",
        "Maryland technology communities and industry associations",
        "Local events, universities and research communities",
        "Relevant Maryland organizations and quality local directories"
      ]
    },
    {
      "type": "p",
      "content": "The goal is not to obtain every local link available. It is to build genuine relationships and earn relevant mentions. If your agency publishes research about AI search adoption among Maryland businesses, a local publication has a legitimate reason to reference it - which is far stronger than submitting your website to dozens of unrelated directories. This works alongside [local SEO](/services/local-seo) rather than separately from it."
    },
    {
      "type": "h2",
      "content": "5. Become a source for journalists"
    },
    {
      "type": "p",
      "content": "Journalists regularly need expert opinions. If you have genuine expertise in SEO, search marketing, technical SEO or AI visibility, make it available - commentary on algorithm changes, AI search, local search, search behavior, or industry trends."
    },
    {
      "type": "p",
      "content": "A journalist may quote you and link to your website or a relevant resource. Even without a link, a credible brand mention contributes to your broader online presence. The important part is providing actual expertise; generic responses that could have been written by anyone rarely get used. Our guide to [HARO alternatives](/blog/haro-alternatives) compares the platforms where journalists post requests and shows how to pitch them."
    },
    {
      "type": "h2",
      "content": "6. Create expert contributions"
    },
    {
      "type": "p",
      "content": "Industry publications often accept expert contributions, interviews or guest articles. That is worthwhile when the publication has a genuine audience, editorial standards, a clear connection to your industry, and relevant subject matter."
    },
    {
      "type": "p",
      "content": "Contribute something genuinely useful. Do not write a thousand words whose only purpose is placing an anchor-text link back to your homepage. Provide strong information and link only where the reference actually helps the reader. Quality matters more than volume."
    },
    {
      "type": "h2",
      "content": "7. Reclaim unlinked brand mentions"
    },
    {
      "type": "p",
      "content": "Sometimes websites already mention your business without linking to it - an article might say “Rizing Metrics, a Maryland-based AI SEO agency, recommends…” with no hyperlink."
    },
    {
      "type": "p",
      "content": "If the mention is legitimate and the publisher controls the page, you can politely ask whether they would consider linking the company name to the relevant page. This is one of the simplest opportunities available, because the website has already decided your brand is worth mentioning. You are only asking whether the citation can be made more useful to readers. Our guide to [link reclamation](/blog/link-reclamation) covers how to find these mentions and what to say."
    },
    {
      "type": "h2",
      "content": "8. Strengthen relationships with relevant businesses"
    },
    {
      "type": "p",
      "content": "Not every useful backlink comes from a major publication. Businesses that naturally interact with your target market matter too - web development companies, branding agencies, business consultants, technology companies, local business organizations, marketing associations and industry partners."
    },
    {
      "type": "p",
      "content": "A web development partner might publish a resource explaining how development and SEO work together, and reference your [technical SEO](/services/technical-seo) expertise. That is a natural relationship: the link exists because both businesses provide complementary value."
    },
    {
      "type": "h2",
      "content": "9. Improve your existing assets before building more links"
    },
    {
      "type": "p",
      "content": "Link building does not start with outreach. It starts with the page you want people to link to. Before promoting a resource, ask whether you would personally link to it. If the answer is no, improve it first - original information, examples, research, visual explanations, data, references, structure, readability and accuracy."
    },
    {
      "type": "tip",
      "content": "A great resource gives outreach a much better chance of succeeding. A weak resource forces you to rely on increasingly aggressive tactics to obtain links, which is how businesses end up in trouble."
    },
    {
      "type": "h2",
      "content": "Does guest posting still work?"
    },
    {
      "type": "p",
      "content": "It can, when done correctly. The problem is not writing an article for another website - it is publishing low-quality articles on websites created primarily to sell backlinks."
    },
    {
      "type": "p",
      "content": "Before contributing, evaluate whether the website is legitimate, has a real audience, publishes useful content, covers a relevant subject, selects contributors for expertise, and maintains reasonable editorial standards. If yes, contributing genuine expertise is worthwhile. If the entire business model appears to be selling SEO links, move on."
    },
    {
      "type": "h2",
      "content": "How much do Domain Rating and Domain Authority matter?"
    },
    {
      "type": "p",
      "content": "Metrics like Domain Rating and Domain Authority are useful for competitive research, but they should not become the objective of a campaign. A link from a site with a high third-party score is not automatically valuable. To set a realistic target from the pages you compete with, see [how many backlinks you need to rank](/blog/how-many-backlinks-do-i-need)."
    },
    {
      "type": "p",
      "content": "Look at relevance, editorial quality, audience, traffic, context, reputation and link placement instead. Third-party metrics are estimates - useful for analysis, not a substitute for judgment."
    },
    {
      "type": "h2",
      "content": "How should anchor text be handled?"
    },
    {
      "type": "p",
      "content": "Anchor text is the clickable text used for a hyperlink. A common mistake is forcing exact-match keywords into every backlink. If every external website links to you using exactly the same commercial keyword, the pattern looks unnatural."
    },
    {
      "type": "p",
      "content": "A healthy profile usually contains a natural mix of brand names, bare URLs, generic phrases, descriptive phrases and partial keyword references. Let publishers use language that makes sense in their article - you do not need to control every word."
    },
    {
      "type": "h2",
      "content": "Should you buy backlinks?"
    },
    {
      "type": "p",
      "content": "Be extremely careful. Paying for advertising or sponsorship is different from paying for links intended to manipulate search rankings, and sponsored placements should be treated appropriately and disclosed where required."
    },
    {
      "type": "p",
      "content": "The safest long-term approach is to invest in assets, relationships, research and publicity that earn legitimate references. You are building an online reputation, not a backlink count."
    },
    {
      "type": "h2",
      "content": "How does link building relate to AI search?"
    },
    {
      "type": "p",
      "content": "When someone asks an AI system for a recommendation, the answer may be influenced by information gathered from many sources: your website, industry publications, business directories, reviews, professional profiles, news coverage, local organizations and other authoritative sites."
    },
    {
      "type": "p",
      "content": "That does not mean a backlink automatically causes an AI system to recommend you. There is no formula where ten backlinks produce one AI citation - different systems use different retrieval and ranking approaches, and their behavior changes. The better strategy is a strong, consistent digital presence that establishes who your business is, what it does, where it operates, and why it is credible. That is the same argument made in our [AI visibility guide](/blog/what-is-ai-visibility)."
    },
    {
      "type": "h2",
      "content": "What does this look like for a Maryland agency?"
    },
    {
      "type": "p",
      "content": "If you are targeting searches like “SEO agency Maryland” or “AI search optimization Maryland”, your link-building strategy should support that positioning. Start with the basics: your website should clearly communicate your company name, Maryland location, services, areas served, team expertise, contact information, case studies, original research and relevant industry experience."
    },
    {
      "type": "p",
      "content": "Then build external recognition around those same themes. A study about AI search visibility among Maryland businesses, coverage from relevant Maryland publications, and mentions by industry organizations discussing AI search all reinforce the relationship between the company, its expertise and its market. That is considerably stronger than acquiring links containing the phrase “AI SEO agency Maryland”."
    },
    {
      "type": "h2",
      "content": "What does a practical workflow look like?"
    },
    {
      "type": "table",
      "content": [
        [
          "Stage",
          "What happens"
        ],
        [
          "1. Research",
          "Competitor backlinks, industry and local publications, relevant organizations, journalists, potential partners, unlinked brand mentions"
        ],
        [
          "2. Build assets",
          "Research, reports, guides, statistics, case studies and tools worth referencing"
        ],
        [
          "3. Outreach",
          "Contact relevant publications with a specific reason - not the same generic email to 500 websites"
        ],
        [
          "4. Earn coverage",
          "Pitch useful information, expert commentary or research, and let the publisher decide"
        ],
        [
          "5. Measure",
          "Referring domains, relevant backlinks, referral traffic, brand mentions, organic visibility, rankings, leads and conversions"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Do not judge a campaign only by the number of links acquired. A [website audit](/services/website-seo-audit) is usually where stage one starts, because it surfaces the existing profile before you add to it."
    },
    {
      "type": "h2",
      "content": "How do you measure link-building success?"
    },
    {
      "type": "p",
      "content": "Monitor referring domains, whether those websites are relevant to your industry and market, referral traffic, organic visibility on important pages, rankings for target searches, brand mentions from reputable websites, and leads generated."
    },
    {
      "type": "p",
      "content": "That last one is usually the most important. A backlink that produces qualified business can be worth more than dozens that produce no meaningful traffic or recognition."
    },
    {
      "type": "h2",
      "content": "What are the most common mistakes?"
    },
    {
      "type": "ul",
      "content": [
        "Buying large quantities of low-quality links, on the assumption that more links create more authority",
        "Focusing only on DR and DA rather than relevance and editorial quality",
        "Using the same exact-match anchor text everywhere",
        "Ignoring relevance - a link should make sense in context",
        "Creating content nobody wants to reference, which makes outreach far harder",
        "Sending mass identical outreach instead of personalized, relevant pitches",
        "Building links only to the homepage, when service and resource pages can earn them too"
      ]
    },
    {
      "type": "h2",
      "content": "What does a 90-day plan look like?"
    },
    {
      "type": "table",
      "content": [
        [
          "Month",
          "Focus",
          "What to do"
        ],
        [
          "Month 1",
          "Foundation",
          "Audit the existing backlink profile: strong links, weak links, competitor opportunities, unlinked mentions, local opportunities and relevant publications. Then create one or two genuinely useful assets worth promoting."
        ],
        [
          "Month 2",
          "Outreach",
          "Contact journalists, industry publications, local organizations, partners and business communities - pitching useful information rather than requesting links."
        ],
        [
          "Month 3",
          "Expansion",
          "Build on what worked: more resources, deeper publisher relationships, promoted research, new local and industry opportunities, and measurement of what actually produced results."
        ]
      ]
    },
    {
      "type": "h2",
      "content": "What is the final takeaway?"
    },
    {
      "type": "p",
      "content": "Effective link building in 2026 is not about finding a website willing to give you a link. It is about becoming the business other websites have a reason to reference. Create useful research, publish original information, share genuine expertise, build relationships, earn relevant coverage, and strengthen your presence in the communities and industries you serve."
    },
    {
      "type": "p",
      "content": "For a Maryland-based agency, that means building authority around both AI search optimization and the Maryland business market. The objective is not simply to acquire backlinks - it is to build a reputation strong enough that customers, publishers, search engines and AI systems can consistently understand who you are and why your business deserves attention. That is also what makes [E-E-A-T](/blog/eeat-guide-google-rankings) demonstrable rather than merely claimed."
    },
    {
      "type": "tip",
      "content": "Your website should not depend on hundreds of artificial links to compete. [Request a free visibility audit](https://audit.rizingmetrics.com) to find the authority gaps holding your site back, or [book a strategy call](/contact) to talk through the opportunities that matter to your business."
    }
  ],
  "keyword-clustering-topical-authority": [
    {
      "type": "p",
      "content": "Ranking a single webpage for a competitive keyword is becoming increasingly difficult. Not because individual pages no longer matter, but because search engines have become much better at understanding topics, relationships between concepts, search intent, and the overall quality of a website."
    },
    {
      "type": "p",
      "content": "A business that publishes one page targeting “local SEO” will struggle against a website that has built an entire resource covering local rankings, Google Business Profile optimization, citations, reviews, local content, location pages, local links, and measurement."
    },
    {
      "type": "p",
      "content": "This is where keyword clustering and topical authority matter. Instead of treating every keyword as a separate target, you organize related searches into meaningful groups and build content that covers the subject comprehensively. The result is a website that is easier for users to navigate and easier for search engines to understand."
    },
    {
      "type": "h2",
      "content": "What is keyword clustering?"
    },
    {
      "type": "p",
      "content": "Keyword clustering is the process of grouping closely related search queries based on their topic, intent, and relationship to one another. A business targeting local SEO might find queries like “local SEO services”, “local SEO for small businesses”, “how does local SEO work”, “Google Maps SEO”, “local citations” and “local SEO checklist”."
    },
    {
      "type": "p",
      "content": "Instead of creating a separate page for every variation, you analyze which queries belong together and decide what genuinely deserves its own page. The goal is not to create more URLs. It is to create better coverage of a topic."
    },
    {
      "type": "h2",
      "content": "Why does keyword clustering matter?"
    },
    {
      "type": "p",
      "content": "Search engines do not only look at individual keywords. They need to understand what a page is about and how it relates to the rest of your website. Compare a site with one article about technical SEO against a site with an organized collection covering crawlability, indexation, XML sitemaps, robots.txt, canonical tags, internal linking, Core Web Vitals, JavaScript SEO, structured data and website architecture."
    },
    {
      "type": "p",
      "content": "The second has created much stronger topical coverage. That does not mean it automatically outranks the first - SEO never works from one factor alone. But comprehensive coverage creates a clearer relationship between your website, your content, and the topics you want to be known for. It is the same principle behind how we structure [technical SEO](/services/technical-seo) and [local SEO](/services/local-seo) as distinct disciplines."
    },
    {
      "type": "h2",
      "content": "What is topical authority?"
    },
    {
      "type": "p",
      "content": "Topical authority is the concept of establishing depth and relevance around a particular subject. A website becomes more topically comprehensive by consistently publishing useful, relevant content covering the important aspects of a subject."
    },
    {
      "type": "p",
      "content": "For a company specializing in local SEO, a strong structure might use a pillar page on local SEO supported by articles on Google Business Profile, local citations, reviews, local keyword research, location pages, local link building, Google Maps visibility, reporting, and variations for service and multi-location businesses. Each supporting article addresses a specific aspect, and internal links connect them. That is a content hub."
    },
    {
      "type": "h2",
      "content": "Is topical authority a score?"
    },
    {
      "type": "p",
      "content": "No. Google does not assign every website a public “topical authority score”. It is a strategic concept describing how comprehensively and credibly a website covers a subject."
    },
    {
      "type": "p",
      "content": "So avoid thinking “I need 50 articles to achieve topical authority”. There is no magic number, and one excellent resource can be worth more than ten weak ones. The right amount depends on your industry, competition, audience, search demand, topic complexity, existing authority, business goals, and content quality."
    },
    {
      "type": "h2",
      "content": "How do keyword clusters differ from individual keywords?"
    },
    {
      "type": "p",
      "content": "Traditional keyword research often starts with a list - local seo, local seo services, local seo agency, local seo company, local seo for small business - and creates a page for every phrase. That causes problems, because several of those represent essentially the same intent, and five nearly identical pages produce duplication and a confusing structure."
    },
    {
      "type": "p",
      "content": "Clustering asks a better question: which queries can be served by the same useful page, and which represent a genuinely different intent that deserves its own? That distinction matters far more than counting keywords."
    },
    {
      "type": "h2",
      "content": "Why does search intent come before clustering?"
    },
    {
      "type": "p",
      "content": "Before grouping keywords, understand why people are searching. The same keyword can sometimes carry multiple interpretations, which is why intent should be analyzed alongside volume."
    },
    {
      "type": "table",
      "content": [
        [
          "Intent",
          "What the searcher wants",
          "Example"
        ],
        [
          "Informational",
          "To learn something",
          "“What is local SEO?”"
        ],
        [
          "Commercial investigation",
          "To compare options",
          "“Best local SEO agencies for small businesses”"
        ],
        [
          "Transactional",
          "To take action",
          "“Hire local SEO agency”"
        ],
        [
          "Navigational",
          "A specific company or destination",
          "“Rizing Metrics local SEO”"
        ]
      ]
    },
    {
      "type": "h2",
      "content": "How do you build a keyword cluster?"
    },
    {
      "type": "h3",
      "content": "Choose a core topic"
    },
    {
      "type": "p",
      "content": "Start with a broad subject directly connected to your business. For an agency that might be technical SEO, local SEO, content SEO, AI visibility, AEO or link building. Choose topics with genuine business relevance - do not build topical authority around subjects you have no reason to cover."
    },
    {
      "type": "h3",
      "content": "Collect related keywords"
    },
    {
      "type": "p",
      "content": "Use keyword tools, but also Google Search itself, Search Console, Google Trends, People Also Ask, competitor research, Reddit, industry forums, customer questions and sales conversations. Do not rely entirely on keyword tools - your customers use language keyword databases do not capture well."
    },
    {
      "type": "h3",
      "content": "Group keywords by intent"
    },
    {
      "type": "p",
      "content": "Look at the search results for each keyword. If Google returns substantially similar pages for several queries, those searches probably belong to the same cluster. “Local SEO agency”, “local SEO company” and “local SEO services” often overlap heavily - so determine whether one strong service page can satisfy all three rather than automatically building three."
    },
    {
      "type": "h3",
      "content": "Decide which pages actually need to exist"
    },
    {
      "type": "p",
      "content": "Not every keyword deserves a dedicated page. Create one when the search intent, audience, or information need is meaningfully different. “What is local SEO?” and “Local SEO services” serve different purposes - the first informational, the second commercial - so they may deserve separate pages."
    },
    {
      "type": "h2",
      "content": "What is a pillar page?"
    },
    {
      "type": "p",
      "content": "A pillar page is a comprehensive resource covering the main aspects of a broad topic. A complete local SEO guide might cover what local SEO is, Google Business Profile, local rankings, reviews, citations, location pages, local links, local content and measurement. It provides the broad overview; supporting pages then explore individual subjects in depth."
    },
    {
      "type": "h2",
      "content": "How does internal linking connect a cluster?"
    },
    {
      "type": "p",
      "content": "Internal linking is one of the most important parts of a content hub. The pillar page should link to relevant supporting pages, supporting pages should link back to the pillar where appropriate, and related supporting pages can link to one another where the connection genuinely helps. How that fits into the structure of the whole site is covered in [site architecture SEO](/blog/site-architecture-seo)."
    },
    {
      "type": "tip",
      "content": "Do not add links simply to increase the number of internal links. Every link should help the reader move to relevant information - that is the test, not the count."
    },
    {
      "type": "h2",
      "content": "What does a cluster look like in practice?"
    },
    {
      "type": "p",
      "content": "Imagine a dental clinic building visibility around dental implants. Research might surface dental implants, implant cost, implant procedure, implant recovery, how long implants last, aftercare, dental implants Maryland, and implant dentist Maryland."
    },
    {
      "type": "p",
      "content": "Those do not all belong on one page. A pillar covering the complete guide to dental implants, supporting articles on cost, surgery, recovery and lifespan, and a separate commercial page for implant services in Maryland would serve the different intents properly. The exact structure should follow the search results, customer intent, competition, and the clinic's actual services."
    },
    {
      "type": "h2",
      "content": "Should you create content just to fill a cluster?"
    },
    {
      "type": "p",
      "content": "No, and this is one of the biggest mistakes in modern content SEO. Once marketers learn about topical authority, they often try to publish dozens of articles as quickly as possible. That produces thin content, repetitive articles, keyword cannibalization, generic AI-written pages, a poor user experience, and unnecessary URLs."
    },
    {
      "type": "p",
      "content": "More content does not create more authority. The objective is useful coverage, not volume."
    },
    {
      "type": "h2",
      "content": "How do you avoid keyword cannibalization?"
    },
    {
      "type": "p",
      "content": "Cannibalization happens when multiple pages compete for substantially the same search intent - “Best Local SEO Services”, “Local SEO Services”, “Local SEO Agency” and “Local SEO Company” all containing near-identical information for the same audience. You are then competing against yourself."
    },
    {
      "type": "p",
      "content": "Before creating a new page, ask whether an existing page already satisfies that intent. If it does, improve it rather than adding another. A [website audit](/services/website-seo-audit) will surface cannibalization you did not know you had."
    },
    {
      "type": "h2",
      "content": "How do you use keyword tools for clustering?"
    },
    {
      "type": "p",
      "content": "Start with a keyword overview for your primary topic, reviewing volume, difficulty, intent, related keywords, variations and questions. Then expand the topic and collect relevant terms, filtering by intent, volume, difficulty and question format. Do not export everything - focus on terms genuinely relevant to your business."
    },
    {
      "type": "p",
      "content": "Use competitor research to identify the topics they cover, the pages generating their organic traffic, the keywords they rank for, and the content gaps or subtopics you have missed."
    },
    {
      "type": "h3",
      "content": "Analyze the actual search results"
    },
    {
      "type": "p",
      "content": "This step matters more than any tool output. If the same pages repeatedly rank across several keywords, those keywords likely belong to the same intent cluster. If completely different types of pages appear, you probably need separate content."
    },
    {
      "type": "h2",
      "content": "What can Google Search Console tell you?"
    },
    {
      "type": "p",
      "content": "Your own search data is often more valuable than a generic keyword list. Search Console shows the queries generating impressions and clicks, which pages receive them, average position, and click-through rate."
    },
    {
      "type": "p",
      "content": "Look for queries where a page receives impressions even though you were not targeting that phrase - those reveal topics the page is already associated with. From there you can improve an existing section, add a useful FAQ, strengthen internal links, create a supporting article, or fix an intent mismatch."
    },
    {
      "type": "h2",
      "content": "How do content clusters relate to AI search?"
    },
    {
      "type": "p",
      "content": "When an AI system answers a question, it needs information that clearly explains the subject. Well-organized content gives both users and search systems a clearer understanding of what the business does, which topics it specializes in, which services it provides, which questions it answers, and how the pieces relate."
    },
    {
      "type": "p",
      "content": "But do not assume more articles equal more AI citations. There is no formula like that - AI systems use many different sources and signals. The reliable approach is to create genuinely useful resources and make your expertise easy to understand, which is the same foundation behind [AI visibility](/blog/what-is-ai-visibility) and [answer engine optimization](/services/answer-engine-optimization)."
    },
    {
      "type": "h2",
      "content": "How does topical authority relate to E-E-A-T?"
    },
    {
      "type": "p",
      "content": "Clustering should not exist separately from credibility. Imagine two websites covering the same topic. Website A publishes 100 generic articles. Website B publishes 25 detailed resources written by people with relevant experience, supported by original examples, accurate references and useful internal linking."
    },
    {
      "type": "p",
      "content": "Website B has the stronger strategy despite fewer pages. Topical coverage and [E-E-A-T](/blog/eeat-guide-google-rankings) complement one another: the objective is not to demonstrate that you have written about a subject, but that you understand it."
    },
    {
      "type": "h2",
      "content": "What does a topical authority strategy look like?"
    },
    {
      "type": "ul",
      "content": [
        "Define your core expertise - the subjects your business genuinely understands",
        "Identify the topics directly connected to your products or services",
        "Research the questions customers ask before contacting you",
        "Build topic clusters by grouping related searches and questions",
        "Map search intent for each topic",
        "Create a page because there is a useful information need, not because a keyword exists",
        "Connect related pages with logical internal links",
        "Strengthen content with original experience, examples, research and expert insight",
        "Measure rankings, impressions, click-through rate, conversions, engagement and new queries",
        "Keep improving - content strategy does not end at publication"
      ]
    },
    {
      "type": "p",
      "content": "That is broadly how we approach [content and organic SEO](/services/organic-seo-services) for clients."
    },
    {
      "type": "h2",
      "content": "How many articles do you actually need?"
    },
    {
      "type": "p",
      "content": "There is no universal number. A small local business might need only a handful of excellent supporting resources. A national ecommerce company may need hundreds across multiple product categories. The right amount depends on the complexity of your market."
    },
    {
      "type": "p",
      "content": "Instead of asking how many articles to publish, ask which important questions your customers are asking that your website currently does not answer well. That produces a far better content strategy."
    },
    {
      "type": "h2",
      "content": "When should you update a page instead of writing a new one?"
    },
    {
      "type": "p",
      "content": "Creating a new article is not always the right move. Improve an existing page when it already ranks for related searches, has relevant backlinks, receives impressions, covers the same intent, contains outdated information, or could answer the question more completely."
    },
    {
      "type": "p",
      "content": "Sometimes the fastest content win is not publishing something new. It is making an existing page significantly better."
    },
    {
      "type": "h2",
      "content": "What is the difference between topical coverage and content sprawl?"
    },
    {
      "type": "p",
      "content": "A strong content hub feels organized. Content sprawl happens when a website publishes articles with no clear relationship between them - ten about SEO, five about social media, three about email marketing, seven about AI, four about web design, and no structure connecting any of it."
    },
    {
      "type": "p",
      "content": "A visitor cannot tell what the company specializes in, and search engines receive weaker contextual signals about its primary areas of expertise. A focused strategy is easier to manage and easier for users to understand."
    },
    {
      "type": "h2",
      "content": "Should you delete old content?"
    },
    {
      "type": "p",
      "content": "Sometimes. If a page is completely outdated, thin, redundant, irrelevant to your business, competing with a stronger page, or providing no meaningful value, evaluate whether to update it, merge it, redirect it, or remove it. A [content audit](/blog/content-audit) makes that decision for every page in one pass."
    },
    {
      "type": "p",
      "content": "But do not delete pages simply because traffic is low. A page can have low traffic and still serve an important purpose. Review its search visibility, backlinks, conversions, internal links and strategic relevance first."
    },
    {
      "type": "h2",
      "content": "What does a 90-day plan look like?"
    },
    {
      "type": "table",
      "content": [
        [
          "Phase",
          "Focus",
          "What to do"
        ],
        [
          "Days 1–30",
          "Research",
          "Identify core topics, customer questions, competitor content, existing rankings, keyword groups, intent and gaps. Build a content map before publishing anything."
        ],
        [
          "Days 31–60",
          "Build",
          "Create your most important pillar pages and supporting content, giving every article a clear purpose and connecting related pages with internal links."
        ],
        [
          "Days 61–90",
          "Strengthen",
          "Review new rankings, Search Console queries, organic traffic, internal link opportunities, gaps and conversions. Update based on what you learn, then expand where there is genuine opportunity."
        ]
      ]
    },
    {
      "type": "h2",
      "content": "What are the biggest clustering mistakes?"
    },
    {
      "type": "ul",
      "content": [
        "Treating every keyword as a separate page when similar intent belongs on one",
        "Ignoring the search results - tools give data, but the SERP shows what Google currently considers relevant",
        "Publishing too much and mistaking volume for authority",
        "Creating generic AI content without meaningful expertise, which makes a site less useful rather than more authoritative",
        "Forgetting internal links, so a cluster never becomes a usable structure",
        "Chasing search volume - 10,000 monthly searches is not automatically worth more than 100 from a highly qualified buyer",
        "Ignoring business relevance, and building traffic around topics you do not sell into"
      ]
    },
    {
      "type": "h2",
      "content": "What is the final takeaway?"
    },
    {
      "type": "p",
      "content": "Modern content SEO is not about creating one page per keyword. It is about understanding the subjects your customers care about and building useful resources around them. Clustering organizes related searches. Intent decides what each page should accomplish. Pillar pages provide breadth, supporting content provides depth, internal links connect it, and original experience makes it valuable."
    },
    {
      "type": "p",
      "content": "The objective is not to publish the most content. It is to build the most useful and credible resource for the topics that matter to your business."
    },
    {
      "type": "tip",
      "content": "Your website should not be a collection of disconnected blog posts. [Request a free visibility audit](https://audit.rizingmetrics.com) to find which topics your business should own and where competitors have an advantage, or [book a strategy call](/contact)."
    }
  ],
  "eeat-guide-google-rankings": [
    {
      "type": "p",
      "content": "If you want your website to perform well in search, publishing more content is not enough. You can target the right keywords, optimize your title tags, improve internal linking, and publish every week. But if visitors cannot tell who created your content, whether your business is legitimate, or why they should trust your advice, your website will struggle against more established competitors."
    },
    {
      "type": "p",
      "content": "E-E-A-T stands for Experience, Expertise, Authoritativeness and Trustworthiness. Google uses these concepts in its Search Quality Rater Guidelines to help human evaluators assess the quality of search results."
    },
    {
      "type": "p",
      "content": "It is not a checklist, and it is not a single ranking factor with a score Google assigns to every website. It is a useful way to think about whether your website demonstrates genuine knowledge, experience, authority and trust. That distinction matters in crowded search results, and it matters in [AI-powered search](/services/ai-visibility-optimization), where businesses need clear, credible information that can be evaluated alongside everyone else's."
    },
    {
      "type": "h2",
      "content": "What is E-E-A-T?"
    },
    {
      "type": "p",
      "content": "The four concepts are related, but each answers a different question. Experience: has the creator or business actually done the thing? Expertise: do they demonstrate appropriate knowledge or skill? Authoritativeness: is the creator or organization recognized as credible on the subject? Trustworthiness: can users trust the information, the website, and the people behind it?"
    },
    {
      "type": "p",
      "content": "Trust matters most, because a page can demonstrate expertise while still giving users reasons not to trust it. An online store might have excellent product knowledge but no clear contact information, unclear return policies, and no indication of who operates the business. Good information alone does not create trust."
    },
    {
      "type": "h2",
      "content": "Is E-E-A-T a Google ranking factor?"
    },
    {
      "type": "p",
      "content": "No, and this is the most common misunderstanding. There is no public Google metric where you enter a website and receive an “E-E-A-T score”. The Search Quality Rater Guidelines use these concepts to help human raters evaluate search results."
    },
    {
      "type": "p",
      "content": "So do not approach it as a technical checkbox. You cannot add an “Experience” section to a page and expect rankings to rise. It is better understood as a framework for evaluating the credibility of your website - and many of the activities that strengthen it happen to align with good SEO anyway: genuinely useful content, demonstrated first-hand experience, identified authors, accurate business information, supported claims, relevant authority, reputable mentions, transparent company details, and content kept up to date."
    },
    {
      "type": "h2",
      "content": "Why does E-E-A-T matter for SEO?"
    },
    {
      "type": "p",
      "content": "Search engines need to determine which information is useful and trustworthy enough to show users. That becomes especially important for topics where inaccurate information can cause real harm - what Google calls YMYL, meaning “Your Money or Your Life”: health, finance, safety, legal matters, major purchases, and civic information."
    },
    {
      "type": "p",
      "content": "But E-E-A-T is not irrelevant elsewhere. If someone is looking for a lawyer, dentist, financial adviser, contractor, software provider or marketing agency, they still want to know whether the company is legitimate and whether what they are reading is reliable. Trust matters everywhere."
    },
    {
      "type": "h2",
      "content": "What counts as experience?"
    },
    {
      "type": "p",
      "content": "Experience is first-hand involvement with the subject. Imagine two articles about renovating a kitchen. The first is written by someone who has never done one and summarizes other websites. The second is written by a contractor who has spent fifteen years managing renovations and explains the problems that actually come up. The second has something genuinely useful to add."
    },
    {
      "type": "ul",
      "content": [
        "Original photographs, project examples and before-and-after documentation",
        "Case studies and customer stories",
        "First-hand observations and product testing",
        "Practical lessons and real-world processes",
        "Original research"
      ]
    },
    {
      "type": "p",
      "content": "You do not need to announce that you have experience. Show it. Instead of “We are highly experienced SEO professionals”, explain what you actually learned: “During technical audits we frequently find businesses with thousands of indexed URL variations created by filters, tracking parameters, or outdated pages, which creates unnecessary crawl and indexing complexity.” The second demonstrates practical knowledge. The first only claims it."
    },
    {
      "type": "h3",
      "content": "Publish original case studies"
    },
    {
      "type": "p",
      "content": "Case studies are one of the strongest ways to demonstrate first-hand experience. Explain what problem existed, what was changed, why that approach was selected, what happened afterwards, and what you learned. Do not manufacture results - if a campaign did not produce a dramatic increase, do not pretend it did. Honest documentation is more credible than impressive numbers without context."
    },
    {
      "type": "h3",
      "content": "Show your work"
    },
    {
      "type": "p",
      "content": "Depending on your industry this could be project photographs, screenshots, research, testing methodology, process documentation, demonstrations, or original data. The format depends on the subject; the principle does not."
    },
    {
      "type": "h2",
      "content": "How do you demonstrate expertise?"
    },
    {
      "type": "p",
      "content": "Expertise is knowledge and skill, and it is not the same as experience. A business owner may have ten years running a restaurant without being an expert in commercial refrigeration engineering. Good content makes the author's actual area of expertise clear."
    },
    {
      "type": "h3",
      "content": "Use real authors"
    },
    {
      "type": "p",
      "content": "Do not publish every article under “Admin”. Identify the person responsible, with their name, relevant role, professional background, areas of expertise, and credentials where appropriate. An author profile should give readers enough to understand why that person is qualified to write about the subject."
    },
    {
      "type": "h3",
      "content": "Explain complex topics clearly"
    },
    {
      "type": "p",
      "content": "Expertise is not complicated vocabulary. The best experts usually explain difficult subjects simply. If you are writing about [technical SEO](/services/technical-seo), explain what the issue means for a business owner. Write for the person who needs the information, not for an algorithm."
    },
    {
      "type": "h3",
      "content": "Reference reliable sources"
    },
    {
      "type": "p",
      "content": "When making important factual claims, cite credible sources - government sources, academic research, industry organizations, official documentation, original research, or reputable publications. The goal is not to add citations so an article looks authoritative. Use sources where they genuinely help the reader verify a claim."
    },
    {
      "type": "h2",
      "content": "What is authoritativeness, and how do you build it?"
    },
    {
      "type": "p",
      "content": "Expertise describes what you know. Authority is about how that expertise is recognized. A business can publish excellent content and still have limited authority if nobody outside its own website knows who it is."
    },
    {
      "type": "p",
      "content": "Signals include relevant backlinks, industry mentions, expert contributions, media coverage, professional organizations, industry publications, citations, partnerships, reviews and original research. The important word is relevant - a thousand unrelated backlinks do not make a business an authority, while a handful of strong references from respected sources can."
    },
    {
      "type": "ul",
      "content": [
        "Create resources other websites genuinely want to reference: original research, industry studies, useful tools, data reports, detailed guides, unique case studies",
        "Earn legitimate mentions through expert commentary, data-driven stories, interviews, podcasts and news contributions",
        "Build depth around the subjects your business actually understands, rather than publishing about everything"
      ]
    },
    {
      "type": "p",
      "content": "That is the work behind [digital PR and link building](/services/link-building-digital-pr): genuine visibility rather than simply acquiring a link."
    },
    {
      "type": "h2",
      "content": "How do you build trust on your website?"
    },
    {
      "type": "p",
      "content": "Trust is the most important part of E-E-A-T. Look at your website from the perspective of someone who has never heard of your company. Would they know who operates the business, how to contact you, where you are located, what you actually provide, what happens after they submit an inquiry, how their information is handled, what your policies are, and whether your claims can be verified? If not, you have a trust problem."
    },
    {
      "type": "h3",
      "content": "Make your business identity clear"
    },
    {
      "type": "p",
      "content": "Include your company name, physical location where relevant, contact information, an About page, team information, business registration details where appropriate, and service information. Do not make users hunt through the website to discover who is behind it. A clear identity is also what helps Google show a [knowledge panel](/blog/how-to-get-a-google-knowledge-panel) for brands and companies."
    },
    {
      "type": "h3",
      "content": "Create a strong About page"
    },
    {
      "type": "p",
      "content": "It should explain who you are, what your company does, who you serve, where you operate, what experience your team has, and why the company exists. Avoid filling it with statements like “We are passionate about delivering world-class solutions”. Tell people something useful instead."
    },
    {
      "type": "h3",
      "content": "Be transparent about your services"
    },
    {
      "type": "p",
      "content": "Explain what customers receive. If pricing varies, explain why. If a consultation is required, say so. If there are limitations, make them clear. For ecommerce and other transactional websites, keep privacy, terms, refund, shipping, cancellation and returns policies easy to find. Transparency builds trust."
    },
    {
      "type": "h2",
      "content": "How does E-E-A-T relate to AI search?"
    },
    {
      "type": "p",
      "content": "It is increasingly relevant to [AI visibility](/blog/what-is-ai-visibility), but the relationship needs to be understood correctly. AI platforms do not check whether a webpage contains an “E-E-A-T score”, and different systems use different technologies and sources."
    },
    {
      "type": "p",
      "content": "Businesses still benefit from producing information that is accurate, clear, useful, well-supported, authoritative, consistent, and written or reviewed by people with relevant knowledge. If you are building visibility across AI-powered search, ask a simple question: what independent evidence exists that our business actually knows what it is talking about? Original research, expert authors, case studies, reviews, industry mentions, relevant links, professional profiles and media coverage all answer it. AI Visibility is not separate from credibility - credibility is the foundation."
    },
    {
      "type": "h2",
      "content": "What does E-E-A-T look like for a local business?"
    },
    {
      "type": "p",
      "content": "Local businesses have a real advantage here, because first-hand evidence is easy to produce. Instead of generic articles about roofing, a roofing company could publish local project case studies, storm damage examples, roof inspection guides, photos of completed work, customer reviews, information about the areas it serves, common problems in its region, and details of the materials it actually uses."
    },
    {
      "type": "p",
      "content": "That gives potential customers far more evidence than a claim about being “the best roofing company”. The same applies to dentists, law firms, accountants, HVAC companies, plumbers, contractors, real estate professionals, marketing agencies and healthcare providers. Show what you know, show what you have done, and make it easy to verify who you are - which is also the foundation of [local SEO](/services/local-seo)."
    },
    {
      "type": "h2",
      "content": "What about ecommerce websites?"
    },
    {
      "type": "p",
      "content": "Customers want to know who sells the product, whether the company is legitimate, what exactly they are buying, how much it costs, when it will arrive, whether they can return it, and what happens if there is a problem."
    },
    {
      "type": "p",
      "content": "Product pages should contain accurate information rather than exaggerated marketing claims: specifications, dimensions, materials, compatibility, usage instructions, shipping and return information, and genuine customer reviews. Trust should be visible before the customer reaches checkout."
    },
    {
      "type": "h2",
      "content": "How should YMYL topics be handled?"
    },
    {
      "type": "p",
      "content": "YMYL means Your Money or Your Life - topics where inaccurate information can cause significant harm: health, medical information, financial advice, legal information, safety, and major financial decisions."
    },
    {
      "type": "p",
      "content": "For these subjects, accuracy matters more than anything else. Content should be created or reviewed by people with appropriate knowledge, important claims should be supported by reliable sources, and medical, financial or legal information should not be presented as professional advice unless an appropriate professional is actually providing it."
    },
    {
      "type": "tip",
      "content": "Do not use generic AI-generated content to fill a website with high-stakes advice. The consequences of inaccurate information are too significant to treat as a content-volume exercise."
    },
    {
      "type": "h2",
      "content": "How do you audit your website for E-E-A-T?"
    },
    {
      "type": "p",
      "content": "Four questions, one per element. For experience: does this content demonstrate first-hand knowledge - examples, case studies, original images, practical observations, testing, real project experience? For expertise: is it clear why the author or company understands this topic - author information, qualifications, professional experience, content accuracy?"
    },
    {
      "type": "p",
      "content": "For authoritativeness: do independent sources recognize this business or author - relevant backlinks, industry mentions, media coverage, professional organizations, expert contributions? For trustworthiness: would a new visitor feel comfortable relying on this website - contact information, About page, company details, policies, reviews, security, transparency, accuracy? A [comprehensive website audit](/services/website-seo-audit) covers these alongside the technical picture."
    },
    {
      "type": "h2",
      "content": "What is a practical E-E-A-T checklist?"
    },
    {
      "type": "table",
      "content": [
        [
          "Element",
          "What to check for"
        ],
        [
          "Experience",
          "First-hand examples, original case studies, real project work, original photographs, practical insights"
        ],
        [
          "Expertise",
          "Identifiable authors, author profiles, relevant qualifications, accurate content, reliable sources, expert review"
        ],
        [
          "Authoritativeness",
          "Relevant backlinks, industry mentions, digital PR, professional profiles, expert contributions, original research"
        ],
        [
          "Trustworthiness",
          "Clear About page, contact information, business identity, transparent services, accurate claims, reviews, policies, secure site, maintained content"
        ]
      ]
    },
    {
      "type": "h2",
      "content": "What is E-E-A-T not?"
    },
    {
      "type": "ul",
      "content": [
        "It is not a score - there is no public Google metric to optimize from 60 to 90",
        "It is not just author bios - adding a biography does not establish expertise if the content does not demonstrate it",
        "It is not about accumulating backlinks - authority depends on relevance and context, not volume",
        "It is not a shortcut - you cannot add an About page today and expect a ranking increase tomorrow",
        "It is not only for big brands - first-hand knowledge is often a small business's biggest advantage"
      ]
    },
    {
      "type": "h2",
      "content": "Does updating old content improve E-E-A-T?"
    },
    {
      "type": "p",
      "content": "Updating content improves its usefulness when the underlying information has changed. But do not change the publication date simply to make an old article look new. A meaningful update reviews statistics, links, screenshots, examples, product information, regulations, industry developments and outdated recommendations."
    },
    {
      "type": "p",
      "content": "If something is no longer accurate, fix it. If an article no longer provides value, rewrite or remove it. Content quality matters more than appearing fresh for its own sake."
    },
    {
      "type": "h2",
      "content": "How do you build E-E-A-T over 90 days?"
    },
    {
      "type": "p",
      "content": "You do not need to rebuild your website overnight. Start with the pages that matter most and work in order."
    },
    {
      "type": "table",
      "content": [
        [
          "Month",
          "Focus",
          "What to do"
        ],
        [
          "Month 1",
          "Trust",
          "Review About, contact, team pages, business information, policies and service pages until it is obvious who you are"
        ],
        [
          "Month 2",
          "Experience",
          "Create case studies, project examples, original research, first-hand guides and expert commentary; replace generic claims with evidence"
        ],
        [
          "Month 3",
          "Authority",
          "Work on digital PR, relevant backlinks, industry mentions, partnerships, expert contributions and research distribution"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Keep improving existing content throughout. E-E-A-T is not a three-month project that ends after ninety days - it is an ongoing process."
    },
    {
      "type": "h2",
      "content": "How does Rizing Metrics approach E-E-A-T?"
    },
    {
      "type": "p",
      "content": "We treat it as part of a broader search and AI visibility strategy rather than a standalone deliverable. That spans [content and organic SEO](/services/organic-seo-services), [technical SEO](/services/technical-seo) so the site is accessible and properly structured, entity work that makes your business, people and services easier to understand consistently, [digital PR and link building](/services/link-building-digital-pr) for legitimate authority, [local SEO](/services/local-seo) for business information, reviews and citations, and [AI Visibility monitoring](/services/ai-visibility-optimization) to see how your expertise is actually represented."
    },
    {
      "type": "p",
      "content": "The goal is not to manufacture authority. It is to make the authority and experience your business already has easier to understand and verify. You can see how those disciplines fit together on our [services overview](/services)."
    },
    {
      "type": "h2",
      "content": "What is the final takeaway?"
    },
    {
      "type": "p",
      "content": "E-E-A-T is not an SEO trick. It is a framework for asking whether your website gives people enough reason to trust the information and the business behind it. If you want stronger E-E-A-T, do not start by asking what SEO element to add. Start with why someone should trust you - then prove it."
    },
    {
      "type": "p",
      "content": "Show your experience. Identify your experts. Publish useful information. Support important claims. Earn relevant recognition. Make your business transparent. Keep your information accurate. Give customers enough evidence to make an informed decision. Those improvements strengthen more than your SEO - they improve the entire experience of discovering and evaluating your business."
    },
    {
      "type": "tip",
      "content": "Your website should do more than rank for keywords; it should demonstrate why customers should trust you. [Request a free AI visibility audit](https://audit.rizingmetrics.com) to find the gaps in your current search presence, or [book a strategy call](/contact)."
    }
  ],
  "aeo-vs-seo-vs-geo": [
    {
      "type": "p",
      "content": "Search is changing, but that does not mean SEO is going away. People still use Google to find businesses, compare products, research services, and make purchasing decisions. At the same time, AI-powered platforms such as ChatGPT, Google Gemini, and Perplexity have created another way for people to discover information."
    },
    {
      "type": "p",
      "content": "That has introduced new terminology into digital marketing. You may have heard of SEO, AEO, GEO, AI SEO, and AI Visibility. The problem is that these terms are often used interchangeably, even though they describe different ideas."
    },
    {
      "type": "p",
      "content": "SEO focuses primarily on visibility in traditional search engines. AEO focuses on making information useful and accessible for answer-driven search experiences. GEO is commonly used to describe optimization for generative search experiences. And [AI Visibility](/services/ai-visibility-optimization) describes the broader outcome: how visible and accurately represented your business is across AI-powered search environments."
    },
    {
      "type": "p",
      "content": "These strategies overlap, but they are not identical. This guide explains what each one means, how they work together, and what businesses should actually prioritize in 2026."
    },
    {
      "type": "h2",
      "content": "What is SEO?"
    },
    {
      "type": "p",
      "content": "SEO stands for Search Engine Optimization. It is the practice of improving a website and its broader online presence so that search engines can discover, understand, and rank its content for relevant searches. A Maryland business offering accounting services might want to appear for “accounting firm in Maryland” or “small business accountant near me”."
    },
    {
      "type": "ul",
      "content": [
        "Keyword research and search intent analysis",
        "Technical SEO and website architecture",
        "Content optimization and internal linking",
        "Backlink acquisition and digital PR",
        "Local SEO and Google Business Profile optimization",
        "Structured data and page performance"
      ]
    },
    {
      "type": "p",
      "content": "The objective is to make the business more visible when potential customers use search engines. SEO remains the foundation of a strong organic search strategy, and it is where our [organic SEO services](/services/organic-seo-services) start."
    },
    {
      "type": "h2",
      "content": "What is AEO?"
    },
    {
      "type": "p",
      "content": "AEO stands for Answer Engine Optimization. The term generally refers to optimizing information so that answer-oriented search systems can understand and use it when responding to questions."
    },
    {
      "type": "p",
      "content": "Instead of thinking only about what keyword a page should rank for, AEO encourages businesses to ask what question the customer has, and whether their content provides the clearest answer to it."
    },
    {
      "type": "p",
      "content": "Take a customer searching “How much does local SEO cost for a small business?” A useful AEO-focused page would not simply repeat the phrase “local SEO cost”. It would explain what local SEO includes, what affects pricing, what a small business should expect, which services are typically included, how agencies structure pricing, and what results should realistically be measured."
    },
    {
      "type": "p",
      "content": "The focus is on providing useful answers rather than matching keywords. That is the substance of [Answer Engine Optimization](/services/answer-engine-optimization) as a discipline. For AEO on its own, with a worked example, see [what is answer engine optimization](/blog/what-is-answer-engine-optimization)."
    },
    {
      "type": "h2",
      "content": "What is GEO?"
    },
    {
      "type": "p",
      "content": "GEO stands for Generative Engine Optimization. The term describes optimization for generative search experiences, where AI systems generate answers rather than presenting a traditional list of results."
    },
    {
      "type": "p",
      "content": "A customer could ask “What are the best SEO agencies for a small business in Maryland?” Instead of manually comparing dozens of webpages, an AI platform may provide a summarized response and mention several businesses. GEO therefore involves thinking about how a business and its information may be discovered, interpreted, referenced, and represented within those experiences."
    },
    {
      "type": "p",
      "content": "This draws on many of the same fundamentals as SEO: high-quality content, technical accessibility, clear information architecture, relevant authority, structured information, entity clarity, brand mentions, local search signals, and third-party references."
    },
    {
      "type": "tip",
      "content": "GEO is not a magic formula for getting a business mentioned by AI. There is no universal checklist that guarantees a recommendation. The underlying objective is to make your business easier to understand and evaluate."
    },
    {
      "type": "h2",
      "content": "What is the difference between AEO, SEO and GEO?"
    },
    {
      "type": "p",
      "content": "The easiest way to understand the three is to look at the search experience each is designed around."
    },
    {
      "type": "table",
      "content": [
        [
          "Strategy",
          "Primary focus",
          "Example"
        ],
        [
          "SEO",
          "Traditional search visibility",
          "Ranking on Google"
        ],
        [
          "AEO",
          "Direct answers and question-based search",
          "Providing a clear answer to a customer question"
        ],
        [
          "GEO",
          "Generative search experiences",
          "Being represented in AI-generated responses"
        ]
      ]
    },
    {
      "type": "p",
      "content": "There is significant overlap. A technically strong website helps all three. High-quality content helps all three. Relevant authority helps all three. Clear business information helps all three. The difference is mainly how you think about the search experience and the outcome you want."
    },
    {
      "type": "h2",
      "content": "Is SEO still the foundation?"
    },
    {
      "type": "p",
      "content": "Yes. One of the biggest misconceptions about AI search is that businesses should abandon traditional SEO. That would be a mistake. Search engines still provide an enormous amount of information to customers, and many AI-powered search experiences depend on information that exists across the web."
    },
    {
      "type": "p",
      "content": "Technical accessibility, useful content, relevant authority, internal linking, structured information, and strong website architecture all remain important. If your website is difficult to crawl, poorly structured, thin, outdated, or confusing, adding an AI-focused layer will not fix the underlying problem. Start with a strong foundation - a [technical SEO](/services/technical-seo) pass and a [full website audit](/services/website-seo-audit) are usually where that begins - and build from there."
    },
    {
      "type": "h2",
      "content": "How does AEO change the way you create content?"
    },
    {
      "type": "p",
      "content": "Traditional SEO has often encouraged businesses to think in terms of keywords. AEO pushes the thinking toward questions and answers. Instead of creating a page around “Local SEO Maryland”, understand the questions behind that search."
    },
    {
      "type": "ul",
      "content": [
        "What does local SEO include?",
        "How long does local SEO take?",
        "How much does local SEO cost?",
        "Does Google Business Profile affect local rankings?",
        "How can a local business improve Google Maps visibility?"
      ]
    },
    {
      "type": "p",
      "content": "A strong page can answer all of these while still targeting the main topic. That creates a better experience for users and gives search systems clearer information to work with. Our [local SEO service](/services/local-seo) page is structured this way deliberately."
    },
    {
      "type": "h2",
      "content": "How does GEO expand the optimization problem?"
    },
    {
      "type": "p",
      "content": "Generative search introduces another layer. Imagine someone asks “I'm starting a small business in Maryland. Which SEO agency should I hire?” The answer involves more than a webpage ranking for “SEO agency Maryland”."
    },
    {
      "type": "ul",
      "content": [
        "Which companies actually provide SEO, and which serve Maryland",
        "Which companies appear credible, and which specialize in small businesses",
        "What customers say about them, and what other websites say about them",
        "Whether their business information is consistent",
        "Whether there is evidence supporting their expertise"
      ]
    },
    {
      "type": "p",
      "content": "This is where GEO overlaps with entity optimization, brand authority, local SEO, content, reviews, and [digital PR](/services/link-building-digital-pr)."
    },
    {
      "type": "h2",
      "content": "How do SEO, AEO and GEO work together?"
    },
    {
      "type": "p",
      "content": "They are not three separate marketing campaigns. They are connected layers. SEO makes your website and content discoverable through traditional search. AEO makes your content easier to use when people are looking for direct answers. GEO extends that thinking into generative search experiences. AI Visibility measures the broader representation of your business across AI-powered search."
    },
    {
      "type": "p",
      "content": "A modern search strategy therefore runs roughly in this order: technical SEO, then high-quality content, then clear answers, then strong entity signals, then local and brand authority, then third-party references, then ongoing AI search monitoring."
    },
    {
      "type": "h2",
      "content": "What does AEO optimization actually involve?"
    },
    {
      "type": "p",
      "content": "There is no single technique that guarantees your content will appear as an answer. Focus instead on making information genuinely useful."
    },
    {
      "type": "h3",
      "content": "Create clear answers"
    },
    {
      "type": "p",
      "content": "Important pages should directly address the questions customers ask. Do not make the reader search through five paragraphs to find a basic answer. Give the answer first, then explain the details."
    },
    {
      "type": "h3",
      "content": "Organize information clearly"
    },
    {
      "type": "p",
      "content": "Use descriptive headings and logical sections - what a service is, how it works, what it costs, what a campaign includes. Clear organization benefits both users and search systems."
    },
    {
      "type": "h3",
      "content": "Build comprehensive topic coverage"
    },
    {
      "type": "p",
      "content": "Do not create separate pages for every tiny variation of the same question. Build useful resources that cover the subject properly. A strong article about local SEO might cover Google Business Profile, local rankings, reviews, citations, local content, links, service areas, and measurement - creating real depth around the topic."
    },
    {
      "type": "h2",
      "content": "What does GEO optimization actually involve?"
    },
    {
      "type": "p",
      "content": "GEO should not be treated as a collection of tricks designed to manipulate AI responses. A stronger approach is to improve the signals surrounding the business."
    },
    {
      "type": "h3",
      "content": "Make your business easy to understand"
    },
    {
      "type": "p",
      "content": "Clearly explain what you do, who you serve, where you operate, which services you provide, which industries you specialize in, and what makes your business different."
    },
    {
      "type": "h3",
      "content": "Build consistent business information"
    },
    {
      "type": "p",
      "content": "Your website, [Google Business Profile](/blog/google-business-profile-optimization-guide), directories, social profiles, and other important sources should all contain accurate, matching information."
    },
    {
      "type": "h3",
      "content": "Build real authority"
    },
    {
      "type": "p",
      "content": "Earn relevant mentions from industry publications, local organizations, professional websites, news publications, industry directories, interviews, podcasts, and other credible sources."
    },
    {
      "type": "h3",
      "content": "Create evidence"
    },
    {
      "type": "p",
      "content": "Case studies, original research, reviews, expert commentary, and documented results provide stronger evidence than generic marketing claims."
    },
    {
      "type": "h3",
      "content": "Monitor AI search"
    },
    {
      "type": "p",
      "content": "Track relevant customer prompts across different AI platforms: whether your brand appears, which competitors appear, how your company is described, which sources are referenced, whether the information is accurate, and how visibility changes over time."
    },
    {
      "type": "h2",
      "content": "Does schema markup matter for AEO and GEO?"
    },
    {
      "type": "p",
      "content": "Structured data can help search engines understand information represented on a webpage. Depending on the page and business, that can include Organization, LocalBusiness, Service, Article, Breadcrumb, Product, and Person markup."
    },
    {
      "type": "p",
      "content": "But schema should not be treated as an AI ranking switch. Adding it does not guarantee that ChatGPT, Gemini, or another platform will recommend your business. The information should be accurate, supported by visible page content, and implemented according to relevant search engine guidelines."
    },
    {
      "type": "h2",
      "content": "Does Google Business Profile matter for GEO?"
    },
    {
      "type": "p",
      "content": "For local businesses it is an important part of the overall search ecosystem. A complete and accurate profile supports local visibility: correct business information, appropriate categories, services, reviews, photos, website, location or service area, and an accurate business description."
    },
    {
      "type": "p",
      "content": "However, profile optimization alone does not guarantee AI recommendations. Think of it as one part of your broader digital presence."
    },
    {
      "type": "h2",
      "content": "Do backlinks still matter for AI search?"
    },
    {
      "type": "p",
      "content": "Authority still matters. But businesses should stop thinking about backlinks only as numbers. A relevant mention from a respected industry publication can be more meaningful than dozens of unrelated links."
    },
    {
      "type": "p",
      "content": "The goal is to build a reputation that exists beyond your own website - relevant backlinks, industry mentions, digital PR, expert interviews, local publications, business organizations, professional profiles, and genuine reviews. The question is not how many backlinks you have. It is what independent evidence exists that your business is credible and relevant."
    },
    {
      "type": "h2",
      "content": "Do reviews matter for AI visibility?"
    },
    {
      "type": "p",
      "content": "Reviews are particularly important for businesses that depend on local customers, because they provide real-world feedback about the customer experience. A business with strong reviews across legitimate platforms has more reputation information available than one with little or no customer feedback."
    },
    {
      "type": "tip",
      "content": "Reviews should be genuine. Do not manufacture them, do not ask customers to use unnatural keyword-heavy language, and do not treat them as a guaranteed route to an AI mention. They are one part of a broader reputation system."
    },
    {
      "type": "h2",
      "content": "Can you guarantee a ChatGPT or Gemini ranking?"
    },
    {
      "type": "p",
      "content": "No. This is one of the most important points businesses should understand. AI-generated responses vary based on platform, query, location, date, browsing configuration, available information, and how the question is phrased. There is no position such as “you are #3 in ChatGPT”."
    },
    {
      "type": "p",
      "content": "A responsible strategy measures trends across a meaningful set of prompts rather than promising permanent placement. Be cautious of any agency guaranteeing that your company will appear in ChatGPT within a specific number of days."
    },
    {
      "type": "h2",
      "content": "Should businesses invest in SEO, AEO or GEO?"
    },
    {
      "type": "p",
      "content": "For most businesses the answer is not to choose one. Start with the fundamentals and work on whichever gap is largest."
    },
    {
      "type": "ul",
      "content": [
        "Technical problems on the website - fix the SEO foundation first",
        "Content that does not answer customer questions - improve the answer strategy",
        "Weak local visibility - invest in local SEO and Google Business Profile optimization",
        "Little authority outside your own website - work on digital PR, relevant links, reviews and third-party mentions",
        "No idea how you appear in AI search - start monitoring AI visibility"
      ]
    },
    {
      "type": "p",
      "content": "The right priorities depend on where the business currently has the biggest gap. You can see how we group these on the [services overview](/services)."
    },
    {
      "type": "h2",
      "content": "What should you actually do in 2026?"
    },
    {
      "type": "p",
      "content": "Instead of chasing every new marketing acronym, build a strategy around the customer journey. A customer might discover your business through Google, check your Google Business Profile, read reviews, visit your website, ask ChatGPT for alternatives, compare you with two competitors, and then return to Google before deciding."
    },
    {
      "type": "p",
      "content": "Those are not isolated behaviors. They are part of the same discovery process. Your goal is a digital presence that remains credible throughout it."
    },
    {
      "type": "h2",
      "content": "Is the future of search Google versus AI?"
    },
    {
      "type": "p",
      "content": "The question is not whether Google will disappear. It is whether businesses will continue to depend on a single discovery channel. Customers now use Google Search, Google Maps, ChatGPT, Gemini, Perplexity, YouTube, Reddit, review platforms, social media, industry directories, and local publications."
    },
    {
      "type": "p",
      "content": "Businesses need to understand where their customers search and how their brand is represented across those environments. That is the bigger opportunity behind AI Visibility."
    },
    {
      "type": "h2",
      "content": "How does Rizing Metrics approach SEO, AEO and GEO?"
    },
    {
      "type": "p",
      "content": "We do not treat them as separate services. [SEO](/services/organic-seo-services) covers technical optimization, content strategy, internal linking, authority building and search intent. [Local SEO](/services/local-seo) covers Google Business Profile optimization, citations, reviews, location pages and local authority. [AEO](/services/answer-engine-optimization) covers clear answers, structured content and information architecture built around customer intent. [AI Visibility Optimization](/services/ai-visibility-optimization) covers entity clarity, brand authority, third-party mentions and ongoing AI search monitoring."
    },
    {
      "type": "p",
      "content": "The objective is not to chase a new acronym every time search changes. It is to make your business easier to find, understand, trust, and choose."
    },
    {
      "type": "h2",
      "content": "What is the final takeaway?"
    },
    {
      "type": "p",
      "content": "SEO, AEO, and GEO are not three competing replacements for one another. They are different ways of thinking about search visibility. SEO helps your website compete in traditional search. AEO focuses on providing clear and useful answers. GEO focuses on visibility within generative search experiences. AI Visibility brings the broader picture together."
    },
    {
      "type": "p",
      "content": "The businesses that adapt best will not necessarily be those publishing the most content or chasing every new AI tactic. They will be the ones with useful websites, strong technical foundations, clear information, a strong local presence, genuine reviews, relevant authority, consistent business information, recognizable expertise, useful answers, and a reputation that exists beyond their own website. That is what creates durable visibility."
    },
    {
      "type": "tip",
      "content": "Want to know how your business is represented when customers ask AI platforms for recommendations? [Request a free AI visibility audit](https://audit.rizingmetrics.com), or [book a strategy call](/contact) to talk through where your biggest gap is."
    }
  ],

  // ─────────────────────────────────────────────────────────────────────────
  "what-is-ai-visibility": [
    {
      "type": "p",
      "content": "If a customer asked ChatGPT, Gemini, or Perplexity to recommend a business in your industry, would your company be mentioned? That question is becoming increasingly important for businesses that depend on online discovery."
    },
    {
      "type": "p",
      "content": "People still use Google to find businesses, products, services, and information. But search behavior is expanding. Customers can now ask AI platforms questions such as “Who are the best SEO agencies in Maryland?”, “Can you recommend a reliable plumber in Phoenix?”, or “What are the best accounting firms for a small business?”"
    },
    {
      "type": "p",
      "content": "Instead of giving the user a long list of websites to research, an AI platform may summarize information and recommend a small selection of businesses. If your business is rarely mentioned, poorly represented, or missing from these conversations, you may have an AI visibility problem."
    },
    {
      "type": "h2",
      "content": "What is AI Visibility?"
    },
    {
      "type": "p",
      "content": "AI visibility means how often, and how accurately, an AI tool like ChatGPT, Gemini, Perplexity, or Google’s AI Overviews mentions your business when someone asks it a question you should be the answer to. It is the AI equivalent of ranking, measured in mentions rather than positions."
    },
    {
      "type": "p",
      "content": "AI Visibility is the ability of a business, brand, product, or service to be discovered, understood, and accurately represented across AI-powered search and conversational platforms. Traditional SEO is largely focused on helping your website appear in search engine results. AI Visibility looks at a broader question: can AI systems understand what your business does, who you serve, where you operate, and why your business is relevant to a particular customer?"
    },
    {
      "type": "p",
      "content": "That understanding can be influenced by information found across your online presence - your website, business profiles, reviews, directories, industry publications, third-party mentions, local citations, and other trustworthy sources."
    },
    {
      "type": "p",
      "content": "AI Visibility is therefore not about finding one secret technique that makes ChatGPT recommend your company. It is about building a strong digital presence that gives search and AI systems enough clear, consistent, and credible information to understand your business. That is the work our [AI Visibility Optimization service](/services/ai-visibility-optimization) is built around."
    },
    {
      "type": "h3",
      "content": "What is AI visibility for B2B?"
    },
    {
      "type": "p",
      "content": "For a B2B company, AI visibility means being named when a buyer asks an AI tool to shortlist vendors, compare providers, or explain a category. The question is rarely “near me”. It is usually “best X for a company like mine”, and the answer names three or four firms. The search side of this is covered in our guide to [B2B SEO](/blog/b2b-seo)."
    },
    {
      "type": "p",
      "content": "That changes what the work looks like. B2B buying cycles are long and research-heavy, so AI tools get used early - to build the shortlist, not to make the purchase. A business that is never named at that stage never enters the evaluation, however strong its sales process is."
    },
    {
      "type": "h2",
      "content": "How is AI search different from Google search?"
    },
    {
      "type": "p",
      "content": "Google and AI-powered search can serve similar purposes, but the experience is different. When someone searches Google for “best SEO agency in Maryland”, they may see organic results, local businesses, advertisements, maps, directories, and review sites. The user can compare multiple results and decide which websites to visit."
    },
    {
      "type": "p",
      "content": "An AI platform may approach the same question differently. A user might ask “Which SEO agencies in Maryland would you recommend for a small business?” and the platform can combine information from several sources into a single conversational answer."
    },
    {
      "type": "p",
      "content": "This changes how businesses need to think about search visibility. It is no longer enough to ask what keyword your website ranks for. You should also ask how your business is represented across the sources that customers and search systems use to evaluate businesses."
    },
    {
      "type": "p",
      "content": "That does not mean Google SEO is becoming irrelevant. Strong technical SEO, useful content, authority, and local search optimization remain the foundations. AI Visibility builds on them rather than replacing them."
    },
    {
      "type": "h2",
      "content": "How do AI platforms understand businesses?"
    },
    {
      "type": "p",
      "content": "AI platforms do not all work in exactly the same way, and their systems continue to evolve. Depending on the platform, query, and search experience, an AI-generated answer may draw on information from websites and other sources across the internet. For a business, several pieces of information matter."
    },
    {
      "type": "ul",
      "content": [
        "What the company is, and which products or services it provides",
        "Which industries it serves and where it operates",
        "Who is associated with the company",
        "What customers say about it, and what other websites say about it",
        "Whether information about the company is consistent across sources",
        "Whether the website provides useful and relevant information"
      ]
    },
    {
      "type": "p",
      "content": "Think of it this way. If your website says one thing, your Google Business Profile says something slightly different, your directories contain outdated information, and very few independent websites mention your company, there is less consistent information available to understand your business. A clear and trustworthy digital footprint gives search systems more context."
    },
    {
      "type": "h2",
      "content": "Why might your business not appear in AI search?"
    },
    {
      "type": "p",
      "content": "There is no single reason a business may be missing from AI-generated recommendations. AI platforms can produce different results for different queries, locations, dates, and search experiences. However, several common problems can limit how clearly a business is understood online."
    },
    {
      "type": "h3",
      "content": "Your business information is unclear"
    },
    {
      "type": "p",
      "content": "Your website should make the basic facts obvious: what your company does, which services you provide, who they are for, where you operate, and what makes you different."
    },
    {
      "type": "p",
      "content": "Consider the difference between “We provide innovative digital solutions that help businesses grow online” and “Rizing Metrics provides SEO, Local SEO, AI Visibility Optimization, AEO, GEO, and technical SEO services for businesses in Maryland and across the United States.” The first sounds polished but tells the reader very little. The second is clear for people, search engines, and systems trying to understand the company. You can see how we describe each discipline on our [services overview](/services)."
    },
    {
      "type": "h3",
      "content": "Your business information is inconsistent"
    },
    {
      "type": "p",
      "content": "Local businesses have another challenge: information needs to remain accurate across important platforms. Your business name, address, phone number, website, category, and service area should be kept accurate wherever they are published."
    },
    {
      "type": "p",
      "content": "If your company has moved but several important directories still display the old address, you are creating unnecessary confusion. One incorrect directory does not automatically make a business invisible - but businesses should treat their online information as an ecosystem rather than managing each profile independently. This is a core part of [local SEO](/services/local-seo)."
    },
    {
      "type": "h3",
      "content": "Your website does not answer customer questions"
    },
    {
      "type": "p",
      "content": "Many business websites focus heavily on marketing language without providing enough useful information. A potential customer wants to know what the service includes, who it is suitable for, how the process works, how long it takes, what to expect, and how the company differs from competitors."
    },
    {
      "type": "p",
      "content": "Your most important pages should answer these questions clearly. A service page should not exist simply to target a keyword - it should help a potential customer make a decision. Structuring content this way is the substance of [Answer Engine Optimization](/services/answer-engine-optimization)."
    },
    {
      "type": "h3",
      "content": "Your website has technical problems"
    },
    {
      "type": "p",
      "content": "A technically weak website creates problems long before AI search enters the conversation. Crawlability, indexability, internal linking, XML sitemaps, canonical URLs, robots directives, mobile usability, page performance, JavaScript rendering, structured data, Core Web Vitals, and security all matter."
    },
    {
      "type": "p",
      "content": "Structured data can help search engines interpret information about your organization, services, and products. But it is not a shortcut to AI recommendations - it should accurately describe information already supported by the content on your website. Our [technical SEO service](/services/technical-seo) covers this ground, and a [comprehensive website audit](/services/website-seo-audit) is usually the fastest way to find out what is broken."
    },
    {
      "type": "h3",
      "content": "Your business has very little third-party evidence"
    },
    {
      "type": "p",
      "content": "Your website tells people what your business says about itself. Third-party sources provide another layer of context: customer reviews, industry directories, local business organizations, relevant publications, news websites, interviews, podcasts, and professional profiles."
    },
    {
      "type": "p",
      "content": "An established local business might have years of reviews, mentions in local publications, and references from other websites. A new company with only a website has much less external evidence available. Building that kind of authority takes time, which is why [link building and digital PR](/services/link-building-digital-pr) is a long-term strategy rather than a technical checklist."
    },
    {
      "type": "h2",
      "content": "What is AI Visibility Optimization?"
    },
    {
      "type": "p",
      "content": "AI Visibility Optimization is the process of improving the information, structure, authority, and online signals that help a business become easier to discover and understand across AI-powered search experiences. It overlaps heavily with SEO, local SEO, content marketing, technical SEO, digital PR, and brand building."
    },
    {
      "type": "h3",
      "content": "Entity optimization"
    },
    {
      "type": "p",
      "content": "An entity is a distinct thing that search systems can identify and understand. For a business, this means establishing a consistent identity around your business name, services, locations, people, brands, products, industries, and relationships. The goal is to make it clear that information found across different sources refers to the same business - your website, business profiles, social accounts, directory listings, and publications should all reinforce the same basic identity."
    },
    {
      "type": "h3",
      "content": "Content optimization"
    },
    {
      "type": "p",
      "content": "Good content answers the questions your customers actually ask: service explanations, FAQs, definitions, comparisons, how-to guides, industry research, case studies, original data, and location-specific information."
    },
    {
      "type": "p",
      "content": "The objective is not to write content specifically for ChatGPT. It is to create useful information that is clear for people and understandable to search systems. A well-written article should still be valuable if the reader never uses an AI platform. That is a useful quality test."
    },
    {
      "type": "h3",
      "content": "Technical SEO"
    },
    {
      "type": "p",
      "content": "Technical SEO provides the foundation. A website should be easy for search engines to crawl, understand, and index - site architecture, broken links, internal linking, canonical URLs, XML sitemaps, robots.txt, page performance, indexing problems, appropriate structured data, and mobile usability. Technical SEO does not guarantee AI visibility, but technical problems make it harder for your content and business information to be discovered at all."
    },
    {
      "type": "h2",
      "content": "How do local SEO and AI Visibility connect?"
    },
    {
      "type": "p",
      "content": "For local businesses they are closely connected. Imagine someone asks “Who is a good dentist near me?” A local business needs more than a website containing the word “dentist” - it needs a credible local presence."
    },
    {
      "type": "ul",
      "content": [
        "An accurate Google Business Profile",
        "Consistent business information across platforms",
        "Genuine customer reviews",
        "Relevant local citations",
        "Location-specific website content",
        "Local links and mentions, and strong reputation signals"
      ]
    },
    {
      "type": "p",
      "content": "Your Google Business Profile is particularly important for local search, which is why we treat [Google Maps SEO](/services/google-business-profile-optimization) as its own discipline. However, optimizing a profile does not guarantee that ChatGPT, Gemini, or Perplexity will recommend your business. It is one component of a much larger ecosystem."
    },
    {
      "type": "h2",
      "content": "Does SEO help AI Visibility?"
    },
    {
      "type": "p",
      "content": "Yes - but SEO alone does not guarantee AI visibility. High-quality content, search intent alignment, technical accessibility, internal linking, relevant backlinks, strong information architecture, author expertise, useful service pages, and local search optimization all support both."
    },
    {
      "type": "p",
      "content": "The difference is that AI Visibility also requires thinking about how your brand and business entity are represented beyond your own website. A strong strategy considers both. Our [organic SEO services](/services/organic-seo-services) handle the first half; AI Visibility Optimization handles the second."
    },
    {
      "type": "h2",
      "content": "What are AEO and GEO?"
    },
    {
      "type": "p",
      "content": "You may have seen the terms AEO and GEO used alongside AI SEO. They overlap, but they are not identical."
    },
    {
      "type": "h3",
      "content": "AEO: Answer Engine Optimization"
    },
    {
      "type": "p",
      "content": "Answer Engine Optimization focuses on improving information so that systems designed to provide direct answers can understand and use it effectively. This includes clear explanations, well-structured content, FAQs, and information that directly addresses user questions."
    },
    {
      "type": "h3",
      "content": "GEO: Generative Engine Optimization"
    },
    {
      "type": "p",
      "content": "Generative Engine Optimization describes optimization for generative search experiences. It focuses on how information and brands may be represented in AI-generated answers."
    },
    {
      "type": "p",
      "content": "AI Visibility is the broader outcome. SEO improves visibility in traditional search, AEO focuses on answer-oriented experiences, GEO focuses on generative experiences, and AI Visibility describes how visible and accurately represented your business is across all of them. The terminology is still evolving, so focus on the underlying strategy rather than whichever acronym becomes popular next."
    },
    {
      "type": "h2",
      "content": "How do you measure AI Visibility?"
    },
    {
      "type": "p",
      "content": "If you cannot measure your visibility, it is difficult to know whether your strategy is working. Start by creating a list of questions real customers might ask - for example “best SEO agency in Maryland”, “best local SEO company in Maryland”, “who can help my business appear in ChatGPT?”, or “best SEO company in St. Mary's County”. Then test those queries across relevant AI platforms. Our guide to [tracking ChatGPT brand mentions](/blog/chatgpt-brand-mentions) sets out the full monthly method."
    },
    {
      "type": "ul",
      "content": [
        "Whether your business appears, and which competitors appear",
        "How often your business is mentioned",
        "How the business is described",
        "Which sources are referenced",
        "Whether your business information is accurate",
        "Which competitors are consistently recommended"
      ]
    },
    {
      "type": "tip",
      "content": "Do not judge your entire AI visibility on a single query. AI-generated answers change based on the platform, query, location, date, and browsing configuration. Monitor a collection of relevant prompts over time instead."
    },
    {
      "type": "h2",
      "content": "How long does AI Visibility take?"
    },
    {
      "type": "p",
      "content": "There is no universal timeline. Some technical improvements can be implemented quickly. Building authority, content, reviews, citations, links, brand mentions, and a strong online reputation generally takes longer, and AI platforms also change how they retrieve and present information."
    },
    {
      "type": "p",
      "content": "For that reason, a responsible agency should not promise that your business will appear in ChatGPT within thirty days. A better approach is to establish a baseline, identify the biggest gaps, implement improvements, and monitor changes over time. AI Visibility is a process, not a guaranteed ranking position."
    },
    {
      "type": "h2",
      "content": "How can you check your AI Visibility today?"
    },
    {
      "type": "p",
      "content": "You can run a simple test yourself. Start with your most important service and location, then search “Best [your service] in [your city]”, “Top [your service] companies in [your city]”, and “Who should I hire for [specific problem] in [your city]?” across multiple AI platforms."
    },
    {
      "type": "p",
      "content": "Write down your business, the competitors named, the recommendations and descriptions given, the sources referenced, any reputation information mentioned, and anything incorrect. If competitors consistently appear while your business rarely does, that is worth investigating. It does not necessarily mean your business is invisible - it means there may be an opportunity to improve how it is represented. If you would rather have it done for you, [request a free AI visibility audit](https://audit.rizingmetrics.com)."
    },
    {
      "type": "h2",
      "content": "What are the most common AI Visibility mistakes?"
    },
    {
      "type": "h3",
      "content": "Treating AI Visibility like a shortcut"
    },
    {
      "type": "p",
      "content": "There is no single file, tag, prompt, or piece of code that guarantees AI recommendations. Be cautious of anyone promising otherwise."
    },
    {
      "type": "h3",
      "content": "Publishing large amounts of generic content"
    },
    {
      "type": "p",
      "content": "Publishing hundreds of low-value articles does not create authority. A smaller collection of useful, original, well-researched content is considerably more valuable."
    },
    {
      "type": "h3",
      "content": "Ignoring local SEO"
    },
    {
      "type": "p",
      "content": "If you serve a specific geographic area, your local presence matters. Your website should not be disconnected from your Google Business Profile, reviews, citations, and local reputation."
    },
    {
      "type": "h3",
      "content": "Ignoring your reputation"
    },
    {
      "type": "p",
      "content": "Customers and third-party sources contribute to the broader picture of your business. Reviews and independent mentions strengthen that picture."
    },
    {
      "type": "h3",
      "content": "Measuring a single AI query"
    },
    {
      "type": "p",
      "content": "AI responses change. One search is not enough to measure visibility. Use a collection of commercially relevant prompts and monitor them over time."
    },
    {
      "type": "h3",
      "content": "Making unsupported claims"
    },
    {
      "type": "p",
      "content": "This matters particularly for companies working in AI search. If you publish statistics about AI usage, search behavior, or platform performance, support those claims with reliable sources. Good AI Visibility work starts with trustworthy information."
    },
    {
      "type": "h2",
      "content": "Is search becoming multichannel?"
    },
    {
      "type": "p",
      "content": "The future of search is not necessarily one platform replacing another. Customers can discover businesses through Google Search, Google Maps, ChatGPT, Gemini, Perplexity, YouTube, Reddit, social platforms, review websites, industry directories, and local publications."
    },
    {
      "type": "p",
      "content": "The important question is not whether to stop focusing on Google. It is whether customers can discover and understand your business wherever they are researching their next purchase. Google SEO remains important. Local SEO remains important. Reputation and content remain important. AI search adds another layer to that ecosystem."
    },
    {
      "type": "h2",
      "content": "Why is AI Visibility more than an SEO problem?"
    },
    {
      "type": "p",
      "content": "A business can have a beautiful website and still have weak AI visibility. It can rank for hundreds of keywords and still rarely appear when customers ask AI for recommendations. It can publish excellent content while having inconsistent business information across the web."
    },
    {
      "type": "p",
      "content": "That is why AI Visibility should not be treated as a replacement for SEO. It is better understood as an extension of modern search strategy, drawing on SEO, local search, content, technical SEO, brand authority, entity optimization, reviews, digital PR, third-party mentions, and ongoing AI search monitoring. These pieces work together."
    },
    {
      "type": "h2",
      "content": "How does Rizing Metrics approach AI Visibility?"
    },
    {
      "type": "p",
      "content": "We look at AI Visibility as part of the entire search ecosystem, combining [SEO](/services/organic-seo-services), [local SEO](/services/local-seo), [AI Visibility Optimization](/services/ai-visibility-optimization), [Answer Engine Optimization](/services/answer-engine-optimization), [technical SEO](/services/technical-seo), [Google Maps SEO](/services/google-business-profile-optimization), [link building and digital PR](/services/link-building-digital-pr), and [website audits](/services/website-seo-audit)."
    },
    {
      "type": "p",
      "content": "The goal is not to promise that a business will appear in every AI response - that is neither realistic nor responsible. The goal is to build the underlying signals that make your business easier to discover, understand, evaluate, and accurately represent across modern search experiences."
    },
    {
      "type": "tip",
      "content": "Not sure how your business appears when customers ask AI platforms for recommendations? [Request a free AI visibility audit](https://audit.rizingmetrics.com) to see how you are represented across modern search, or [book a strategy call](/contact) to talk it through."
    }
  ],

  // ─────────────────────────────────────────────────────────────────────────
  "local-business-ai-seo-guide": [
    {
      "type": "p",
      "content": "If you run a local business, your next customer may not find you by searching Google in the traditional way. They might ask ChatGPT “Who is the best dentist near me?”, ask Gemini “Can you recommend a reliable HVAC company in Maryland?”, or use an AI-powered search experience to compare several businesses before deciding who to contact."
    },
    {
      "type": "p",
      "content": "This creates a new opportunity for local businesses. But there is an important distinction to understand: you cannot simply add a few lines of code to your website and guarantee that ChatGPT, Gemini, or another AI platform will recommend your business. AI search is more complicated than that."
    },
    {
      "type": "p",
      "content": "Your business needs a strong and consistent digital presence that helps search engines and AI systems understand who you are, what you do, where you operate, and why customers should consider you. That starts with [local SEO](/services/local-seo)."
    },
    {
      "type": "h2",
      "content": "What is Local Business AI SEO?"
    },
    {
      "type": "p",
      "content": "Local Business AI SEO is the process of improving a local company's website, business information, reputation, content, and online presence so that it can be discovered across traditional search and AI-powered search experiences. It combines established local SEO practices with strategies designed to improve how a business is understood and represented in AI search."
    },
    {
      "type": "ul",
      "content": [
        "Google Business Profile optimization and local keyword research",
        "Location and service pages",
        "Technical SEO and structured data",
        "Local citations and reviews",
        "Internal linking and relevant backlinks",
        "Local content, digital PR, and consistent business information"
      ]
    },
    {
      "type": "p",
      "content": "The AI-focused layer adds another question: how does your business appear when someone asks an AI platform to recommend a local provider? That question is becoming increasingly important for service businesses, and it is what [AI Visibility Optimization](/services/ai-visibility-optimization) sets out to answer."
    },
    {
      "type": "h2",
      "content": "Why does local SEO still matter in AI search?"
    },
    {
      "type": "p",
      "content": "It can be tempting to think AI search means traditional local SEO no longer matters. It does. A local business still needs a strong digital foundation."
    },
    {
      "type": "p",
      "content": "Consider a company providing emergency plumbing services. Its website should clearly explain what services it provides, which locations it serves, whether emergency appointments are available, how customers can contact the business, what problems it handles, and why customers choose it. Its Google Business Profile should accurately represent the business, customers should be able to find genuine reviews and consistent information, and relevant local websites may also mention the company."
    },
    {
      "type": "p",
      "content": "These signals do not guarantee an AI recommendation. But together they create a much stronger digital footprint than a business with a thin website and incomplete profiles."
    },
    {
      "type": "h2",
      "content": "How do AI platforms find local businesses?"
    },
    {
      "type": "p",
      "content": "There is no single universal process used by ChatGPT, Gemini, and Perplexity. Different platforms use different models, search systems, indexes, data sources, and retrieval methods. Responses can also change depending on the wording of the question, location, date, and whether the platform has access to live web information."
    },
    {
      "type": "p",
      "content": "For businesses, this means you should not focus on one supposed “AI ranking factor”. Instead, focus on making important information about your company clear, accurate, consistent, useful, relevant, and supported by credible sources. Your goal is an online presence that accurately communicates what your business is and why it is relevant to local customers."
    },
    {
      "type": "h2",
      "content": "How should you optimize your Google Business Profile?"
    },
    {
      "type": "p",
      "content": "For a local business, this should be one of the first places you review. Check the business name, primary category, additional categories, address, service area, phone number, website, hours, services, description, photos, and reviews."
    },
    {
      "type": "p",
      "content": "Choose the most accurate primary category rather than selecting one because you think it has more search volume. Your description should explain what you actually do and where you operate - avoid stuffing city names and keywords into every sentence. Write for customers first. Our [Google Business Profile optimization guide](/blog/google-business-profile-optimization-guide) covers each field, and our [Google Maps SEO service](/services/google-business-profile-optimization) handles it for you."
    },
    {
      "type": "h2",
      "content": "Does your website explain your business clearly?"
    },
    {
      "type": "p",
      "content": "Your website should answer basic questions quickly: what does this business do, where does it operate, who does it serve, what services does it provide, how can I contact it, and why should I choose it. This sounds obvious, but many local websites make visitors work too hard to find basic information."
    },
    {
      "type": "p",
      "content": "A generic statement such as “We provide innovative solutions designed to help businesses succeed” does not tell a customer much. “We provide commercial HVAC installation, repair, and maintenance services for businesses throughout Baltimore and surrounding Maryland communities” immediately communicates the service, customer type, and location. Clarity is good SEO, and it is also good business communication."
    },
    {
      "type": "h2",
      "content": "How should you structure service pages?"
    },
    {
      "type": "p",
      "content": "Do not put every service on one generic page. If your business provides several important services, create dedicated pages where appropriate. A dental clinic might have general dentistry, dental implants, emergency dentistry, teeth whitening and Invisalign. A roofing company might have roof repair, roof replacement, commercial roofing and storm damage repair."
    },
    {
      "type": "ul",
      "content": [
        "What the service is, and who needs it",
        "The problems it solves and what the process involves",
        "Common customer questions",
        "Areas served and relevant evidence",
        "How to contact the business"
      ]
    },
    {
      "type": "tip",
      "content": "Do not create dozens of nearly identical pages simply to target every city variation. Pages should exist because they provide useful information."
    },
    {
      "type": "h2",
      "content": "What makes good location content?"
    },
    {
      "type": "p",
      "content": "Location matters enormously for local businesses, but there is a difference between useful location content and city-name spam. A weak strategy creates dozens of pages - plumber in Baltimore, plumber in Columbia, plumber in Annapolis - with almost identical content. That adds little value."
    },
    {
      "type": "p",
      "content": "A better location page contains genuinely useful information about serving customers in that area: services available there, relevant local considerations, neighborhoods served, local customer questions, travel or service information, relevant projects, and genuine local experience. Only create location pages when you can provide something useful and specific."
    },
    {
      "type": "h2",
      "content": "Why does consistent business information matter?"
    },
    {
      "type": "p",
      "content": "Your business name, address, phone number, website, and other important information should be accurate across Google Business Profile, Bing Places, business and industry directories, professional organizations, social profiles, review platforms, and your own website."
    },
    {
      "type": "p",
      "content": "If your business has changed its phone number or address, update important listings rather than letting old information remain online indefinitely. Consistency is particularly important for local businesses because search systems need to distinguish one business from another."
    },
    {
      "type": "h2",
      "content": "Which local citations are worth building?"
    },
    {
      "type": "p",
      "content": "A citation is a mention of your business's basic information on another website or directory - local directories, industry directories, chambers of commerce, professional associations, review platforms, and local business organizations."
    },
    {
      "type": "p",
      "content": "Not every directory is worth submitting to. You do not need hundreds of low-quality listings. Focus on sources relevant to your industry, location, and customers. A small number of high-quality, relevant references is more useful than a large collection of irrelevant ones. Our guide to [local citations](/blog/local-citations) lists which ones matter, in order."
    },
    {
      "type": "h2",
      "content": "How should you earn reviews?"
    },
    {
      "type": "p",
      "content": "Reviews are an important part of local reputation. Ask genuine customers to share their experiences on relevant platforms. Do not buy reviews, do not create fake ones, and do not ask customers to copy a scripted paragraph full of keywords."
    },
    {
      "type": "p",
      "content": "A better approach is simple: provide a good customer experience and make it easy for satisfied customers to leave honest feedback. Reviews help potential customers evaluate your business while contributing to the broader reputation information surrounding your company."
    },
    {
      "type": "h2",
      "content": "What structured data should a local business add?"
    },
    {
      "type": "p",
      "content": "Structured data helps search engines interpret information on your website. For local businesses, relevant types may include LocalBusiness, Organization, Service, Breadcrumb, Article, and FAQ where appropriate. The exact implementation depends on the business and page."
    },
    {
      "type": "p",
      "content": "Structured data should accurately represent information that is visible and supported on the page. It should not be used to create claims that are not present or true. And it is important to understand what schema does not do: adding LocalBusiness markup does not guarantee that your company will appear in ChatGPT. It is one part of a technically sound website, which our [technical SEO service](/services/technical-seo) addresses in full."
    },
    {
      "type": "h2",
      "content": "Are your important pages easy to crawl?"
    },
    {
      "type": "p",
      "content": "Search visibility starts with accessibility. Review your website for problems involving robots.txt, noindex directives, XML sitemaps, canonical URLs, broken links, redirects, JavaScript rendering, mobile usability, page speed, and internal linking."
    },
    {
      "type": "p",
      "content": "You should also understand which automated crawlers your website permits, and whether any configuration unintentionally prevents important search systems from accessing your content. Do not blindly allow every crawler - review your technical requirements, security considerations, and the documentation of the platforms you actually care about. A [comprehensive website audit](/services/website-seo-audit) is the fastest way to find these."
    },
    {
      "type": "h2",
      "content": "What content should a local business create?"
    },
    {
      "type": "p",
      "content": "This is where local SEO and [answer engine optimization](/services/answer-engine-optimization) work together. Do not write articles simply because a keyword tool says a phrase has search volume. Look at what customers actually want to know."
    },
    {
      "type": "p",
      "content": "A roofing company might answer how often a roof should be inspected in Maryland, what roof replacement involves, what to do after storm damage, and when to repair rather than replace. A dental practice might answer how long a dental implant procedure takes, what to expect afterwards, and when to see an emergency dentist. These topics are useful because they address real customer concerns."
    },
    {
      "type": "h2",
      "content": "How do you build authority beyond your website?"
    },
    {
      "type": "p",
      "content": "One of the biggest mistakes local businesses make is treating their website as the entire online presence. Your website is important, but your reputation does not have to exist only on your own domain."
    },
    {
      "type": "p",
      "content": "Look for legitimate opportunities to earn relevant mentions through local publications, industry websites, business associations, community organizations, interviews, podcasts, expert commentary, local sponsorships, and partnerships. The objective is not simply to collect backlinks - it is to build a reputation that exists independently of your own marketing claims, which is what [digital PR and link building](/services/link-building-digital-pr) is for."
    },
    {
      "type": "h2",
      "content": "How do you monitor the way AI describes your business?"
    },
    {
      "type": "p",
      "content": "This is where AI Visibility becomes measurable. Create a list of questions potential customers could realistically ask - “Best HVAC companies in Maryland”, “Who should I hire for emergency plumbing in Baltimore?”, “Best dentists for dental implants near me” - and run them across multiple AI platforms."
    },
    {
      "type": "ul",
      "content": [
        "Whether your business appears, and which competitors appear",
        "How your company is described",
        "Which services are associated with your business",
        "Whether your location is correct and the information accurate",
        "Which sources are referenced"
      ]
    },
    {
      "type": "p",
      "content": "Do not judge your entire AI visibility on one response. AI-generated answers change. Track a broader set of commercially relevant questions over time."
    },
    {
      "type": "h2",
      "content": "Do you need AI answer blocks on every page?"
    },
    {
      "type": "p",
      "content": "You may have heard recommendations to add short “AI answer blocks” to every page. There is value in providing clear answers - if a page asks what local SEO is, give a concise definition before the detailed explanation, because it makes the page easier to scan."
    },
    {
      "type": "p",
      "content": "But there is no universal requirement that every page contain a specific 40-word or 60-word answer for AI systems. Do not turn content into a formula. Write clear answers because they are useful, not because someone claims an exact word count guarantees AI citations."
    },
    {
      "type": "h2",
      "content": "Should you create an llms.txt file?"
    },
    {
      "type": "p",
      "content": "You may see recommendations to create an llms.txt file, providing AI systems with guidance about important website content. It is an interesting development, but businesses should be careful about treating it as a required ranking factor."
    },
    {
      "type": "p",
      "content": "It should not replace technical SEO, good content, crawlability, internal linking, structured data, local SEO, reviews, or authority building. If you implement emerging AI-related technical standards, treat them as an additional layer rather than the foundation of your strategy."
    },
    {
      "type": "h2",
      "content": "How do local SEO and AI SEO compare?"
    },
    {
      "type": "table",
      "content": [
        [
          "Local SEO",
          "AI-focused optimization"
        ],
        [
          "Google Business Profile",
          "AI search monitoring"
        ],
        [
          "Local rankings",
          "AI-generated recommendations"
        ],
        [
          "Local citations",
          "Entity consistency"
        ],
        [
          "Reviews",
          "Broader reputation signals"
        ],
        [
          "Location pages",
          "Clear business information"
        ],
        [
          "Local links",
          "Relevant third-party mentions"
        ],
        [
          "Technical SEO",
          "Search accessibility"
        ],
        [
          "Service pages",
          "Direct answers to customer questions"
        ]
      ]
    },
    {
      "type": "p",
      "content": "The strongest strategy combines both. Do not sacrifice Google visibility in an attempt to optimize for AI, and do not ignore AI search simply because traditional SEO is still important."
    },
    {
      "type": "h2",
      "content": "What are the most common local AI SEO mistakes?"
    },
    {
      "type": "h3",
      "content": "Creating fake location pages"
    },
    {
      "type": "p",
      "content": "Do not create hundreds of nearly identical pages with different city names. Build location content only where you can provide genuine value."
    },
    {
      "type": "h3",
      "content": "Keyword stuffing"
    },
    {
      "type": "p",
      "content": "Repeating your city and service keywords throughout a page does not make your business more authoritative. Write naturally."
    },
    {
      "type": "h3",
      "content": "Buying fake reviews"
    },
    {
      "type": "p",
      "content": "Fake reviews damage trust and create serious reputation problems. Build genuine customer feedback instead."
    },
    {
      "type": "h3",
      "content": "Chasing every AI tactic"
    },
    {
      "type": "p",
      "content": "New AI search techniques will keep appearing, and not all of them will become meaningful signals. Prioritize fundamentals before experimenting."
    },
    {
      "type": "h3",
      "content": "Ignoring traditional SEO"
    },
    {
      "type": "p",
      "content": "AI search does not eliminate technical SEO, content quality, local optimization, or authority. These remain the foundations."
    },
    {
      "type": "h3",
      "content": "Measuring only one prompt"
    },
    {
      "type": "p",
      "content": "One AI answer is not a reliable visibility metric. Track a meaningful collection of queries."
    },
    {
      "type": "h2",
      "content": "How long does local AI SEO take?"
    },
    {
      "type": "p",
      "content": "There is no guaranteed timeline. Some technical issues can be fixed quickly, and updating business information can be relatively fast. But building local authority, reviews, useful content, relevant links, and a strong reputation takes time. AI-generated results also change as platforms update their systems and sources."
    },
    {
      "type": "p",
      "content": "A realistic strategy focuses on continuous improvement and measurement rather than promises such as “your business will appear in ChatGPT within 30 days”. No legitimate agency can guarantee that outcome."
    },
    {
      "type": "h2",
      "content": "How do you check your local AI visibility?"
    },
    {
      "type": "p",
      "content": "You can start today. Choose five to ten questions your customers might ask - “Best [service] in [city]”, “Top [service] companies near [city]”, “Who should I hire for [problem] in [city]?” - and run them across relevant AI platforms. Record the results in a simple tracking sheet."
    },
    {
      "type": "table",
      "content": [
        [
          "Prompt",
          "Your business",
          "Competitors",
          "Description accurate?",
          "Sources"
        ],
        [
          "Best SEO agency in Maryland",
          "Yes / No",
          "Competitor names",
          "Yes / No",
          "Sources cited"
        ],
        [
          "Best local SEO company",
          "Yes / No",
          "Competitor names",
          "Yes / No",
          "Sources cited"
        ],
        [
          "SEO agency for small business",
          "Yes / No",
          "Competitor names",
          "Yes / No",
          "Sources cited"
        ]
      ]
    },
    {
      "type": "p",
      "content": "Repeat the test regularly. Over time you will have something far more useful than a screenshot of one AI answer - you will have a visibility baseline."
    },
    {
      "type": "h2",
      "content": "Should you try to “hack” AI search?"
    },
    {
      "type": "p",
      "content": "No, and this is perhaps the most important point. AI search optimization should not be about manipulating a system into saying your business is the best. If your company is genuinely excellent, your digital presence should make that easy to understand."
    },
    {
      "type": "ul",
      "content": [
        "Your website should explain what you do",
        "Your business profiles should be accurate",
        "Your customers should be able to leave genuine reviews",
        "Your content should demonstrate expertise",
        "Your business should have relevant third-party references",
        "Your technical foundation should be sound and your local presence consistent",
        "Your claims should be supported by evidence"
      ]
    },
    {
      "type": "p",
      "content": "That is a far more sustainable strategy than trying to find the latest AI ranking trick."
    },
    {
      "type": "h2",
      "content": "What should local businesses prioritize in 2026?"
    },
    {
      "type": "p",
      "content": "If you do not know where to start, do not try to implement everything at once. Work in this order."
    },
    {
      "type": "ul",
      "content": [
        "Fix your technical foundation so search engines can access and understand your website",
        "Optimize your Google Business Profile until the information is complete and accurate",
        "Improve your important service pages so they explain what you offer and who you serve",
        "Strengthen your local presence with relevant citations, reviews, links and references",
        "Create genuinely useful content that answers the questions customers actually ask",
        "Make your business entity clear by keeping information consistent across the web",
        "Start monitoring AI search and how your business appears in relevant responses"
      ]
    },
    {
      "type": "p",
      "content": "That gives you a much stronger foundation for long-term visibility. You can see how we group these disciplines on our [services overview](/services)."
    },
    {
      "type": "h2",
      "content": "How does Rizing Metrics help local businesses?"
    },
    {
      "type": "p",
      "content": "We approach AI Visibility as an extension of a strong search strategy rather than a replacement for local SEO. That work spans [local SEO](/services/local-seo), [technical SEO](/services/technical-seo), [AI Visibility Optimization](/services/ai-visibility-optimization), [answer engine optimization](/services/answer-engine-optimization), [digital PR and link building](/services/link-building-digital-pr), [organic SEO](/services/organic-seo-services), and [website audits](/services/website-seo-audit) that identify the technical, content and local gaps limiting growth."
    },
    {
      "type": "p",
      "content": "The goal is simple: make your business easier to find, easier to understand, and easier to trust."
    },
    {
      "type": "h2",
      "content": "What is the final takeaway?"
    },
    {
      "type": "p",
      "content": "Local businesses do not need to choose between Google and AI search. They need a stronger presence across both. Traditional local SEO gives you the foundation. Useful content answers customer questions. Technical SEO makes your website easier to discover. Reviews and third-party mentions strengthen your reputation. Entity consistency connects information about your business across the web. AI Visibility monitoring shows how you are actually being represented."
    },
    {
      "type": "p",
      "content": "There is no single piece of code that guarantees a ChatGPT recommendation, no exact word count that guarantees an AI citation, and no legitimate shortcut that replaces building a credible business. The businesses most likely to benefit from the evolution of search are the ones building a strong digital presence now."
    },
    {
      "type": "tip",
      "content": "Not sure how your business appears when customers ask AI platforms for local recommendations? [Request a free AI visibility audit](https://audit.rizingmetrics.com), or [book a strategy call](/contact) to talk through where your biggest gap is."
    }
  ],

  // ─────────────────────────────────────────────────────────────────────────
  "google-business-profile-optimization-guide": [
    { type: "p", content: "If your business depends on customers finding you in a specific city or service area, your Google Business Profile is one of the most important local search assets you have." },
    { type: "p", content: "A well-optimized profile can help your business appear when people search for services nearby, explore Google Maps, or compare local businesses. But filling out the profile once and leaving it alone is not a local SEO strategy." },
    { type: "p", content: "Your business information needs to be accurate. Your website needs to support what your profile says. Your reviews, local mentions, links, and other signals all contribute to how Google understands your business." },
    { type: "p", content: "This guide explains how Google Maps rankings work in 2026 and what you can actually do to improve your local search visibility." },

    { type: "h2", content: "How Does Google Decide Which Businesses Appear on Google Maps?" },
    { type: "p", content: "Google says local results are mainly based on three factors:" },
    { type: "ul", content: ["Relevance", "Distance", "Prominence"] },
    { type: "p", content: "These three factors work together." },

    { type: "h3", content: "1. Relevance" },
    { type: "p", content: "Relevance is about how closely your business matches what the person searched for." },
    { type: "p", content: "For example, if someone searches for \"family dentist,\" Google needs to determine which local businesses actually provide that service." },
    { type: "p", content: "This is why your Google Business Profile categories, services, business information, and website content need to describe what your business actually does." },
    { type: "p", content: "A complete profile gives Google more useful information to work with." },

    { type: "h3", content: "2. Distance" },
    { type: "p", content: "Distance is straightforward but often misunderstood." },
    { type: "p", content: "Google considers how far a business is from the person searching. The location of the searcher can therefore change which businesses appear in local results." },
    { type: "p", content: "A business that ranks well for one neighborhood may not appear in the same position for someone searching from another part of the city." },
    { type: "p", content: "You cannot optimize your way around physical distance." },
    { type: "p", content: "This is especially important for service-area businesses. If you serve customers across several cities, you should accurately define the areas you serve rather than creating fake locations to try to rank everywhere." },

    { type: "h3", content: "3. Prominence" },
    { type: "p", content: "Prominence refers to how well known and established a business appears to be." },
    { type: "p", content: "Google can use signals such as reviews and information from websites that link to the business when determining prominence." },
    { type: "p", content: "This is where local SEO extends beyond your Google Business Profile." },
    { type: "p", content: "Your website, reviews, local mentions, links, and overall online presence can all contribute to how Google understands the business." },

    { type: "h2", content: "Why Is Your Google Business Profile Not Ranking?" },
    { type: "p", content: "There isn't one universal reason a Business Profile fails to appear prominently." },
    { type: "p", content: "Start with the basics." },

    { type: "h3", content: "Your profile isn't verified" },
    { type: "p", content: "A business needs to claim and verify its Google Business Profile before it can properly manage its presence on Google Search and Maps." },

    { type: "h3", content: "Your business information is incomplete" },
    { type: "p", content: "Make sure the important information is accurate and complete, including:" },
    { type: "ul", content: ["Business name", "Primary category", "Relevant secondary categories", "Address or service area", "Phone number", "Website", "Business hours", "Services", "Attributes", "Business description"] },
    { type: "p", content: "Don't add information simply because you think it contains a useful keyword. Every field should accurately represent the business." },

    { type: "h3", content: "Your primary category is wrong" },
    { type: "p", content: "Your primary category helps Google understand what your business is." },
    { type: "p", content: "Choose the category that most accurately represents the core business, not a list of keywords you want to rank for." },
    { type: "p", content: "Secondary categories can be useful when they genuinely describe additional services or business functions." },

    { type: "h3", content: "Your business is too far from the searcher" },
    { type: "p", content: "This one cannot be fixed through profile optimization." },
    { type: "p", content: "If a customer is searching from one city and your business is located much farther away, a competitor closer to that customer may have an advantage." },
    { type: "p", content: "That is one reason local SEO should be built around realistic service areas instead of trying to rank for every city in a state." },

    { type: "h3", content: "Your local authority is weak" },
    { type: "p", content: "A complete Business Profile is only part of the picture." },
    { type: "p", content: "If competitors have stronger reviews, more relevant local mentions, better links, and a stronger website presence, they may have greater prominence." },
    { type: "p", content: "That is where a broader local SEO strategy becomes important." },

    { type: "h2", content: "Google Business Profile Optimization Checklist" },
    { type: "p", content: "A strong Google Business Profile should give customers and search engines a clear picture of what your business does, where it operates, and how customers can contact it." },
    { type: "p", content: "Here are the areas worth reviewing." },

    { type: "h3", content: "1. Use the Correct Business Name" },
    { type: "p", content: "Use the real-world business name." },
    { type: "p", content: "Don't add extra keywords such as: Best Plumber in Dallas | 24/7 Emergency Plumbing if that isn't the actual name of the company." },
    { type: "p", content: "Keyword stuffing your business name can create policy problems and doesn't turn a legitimate business into a more relevant one." },
    { type: "p", content: "Keep the profile consistent with how the business is actually represented in the real world." },

    { type: "h3", content: "2. Choose the Right Primary Category" },
    { type: "p", content: "Your primary category should describe the main business." },
    { type: "p", content: "For example, a digital marketing company should not choose a category simply because it contains a keyword with higher search volume." },
    { type: "p", content: "Look at the actual services you provide and select the most accurate available category." },
    { type: "p", content: "Then add secondary categories only when they genuinely apply." },

    { type: "h3", content: "3. Complete Your Business Information" },
    { type: "p", content: "Fill out every relevant field you can accurately provide." },
    { type: "p", content: "This includes your:" },
    { type: "ul", content: ["Address", "Phone number", "Website", "Hours", "Holiday hours", "Service area", "Services", "Attributes"] },
    { type: "p", content: "Incomplete information can make it harder for customers to understand what you offer and where you operate." },

    { type: "h3", content: "4. Write a Useful Google Business Profile Description" },
    { type: "p", content: "Your business description should explain:" },
    { type: "ul", content: ["What the business does", "Who it serves", "What makes it different", "Where it operates", "How long it has been operating, where relevant"] },
    { type: "p", content: "Don't turn the description into a block of keywords." },
    { type: "p", content: "For example, instead of: SEO Maryland SEO agency Maryland local SEO Maryland Google Maps SEO Maryland... write naturally about the services and market you actually serve." },
    { type: "p", content: "The description field has a 750-character limit, so use the available space carefully." },

    { type: "h3", content: "5. Add Your Services" },
    { type: "p", content: "Your services section gives Google and potential customers more context about what you offer." },
    { type: "p", content: "Don't simply add every possible service." },
    { type: "p", content: "Add the services you actually provide and describe them clearly." },
    { type: "p", content: "For example, a local marketing agency might include:" },
    { type: "ul", content: ["Local SEO", "Google Business Profile optimization", "Technical SEO", "SEO audits", "Link building", "Content strategy"] },
    { type: "p", content: "The services should match the website and the actual business." },

    { type: "h3", content: "6. Add Relevant Attributes" },
    { type: "p", content: "Attributes can provide additional information about the business." },
    { type: "p", content: "Depending on the category, these may include features, accessibility information, payment options, amenities, or other factual characteristics." },
    { type: "p", content: "Only select attributes that are accurate." },

    { type: "h3", content: "7. Use Real Photos and Videos" },
    { type: "p", content: "Photos help customers understand what they will encounter when they choose your business." },
    { type: "p", content: "Depending on the business type, useful images can include:" },
    { type: "ul", content: ["Exterior photos", "Interior photos", "Products", "Team members", "Completed work", "Services in progress", "Equipment", "Before-and-after work"] },
    { type: "p", content: "Don't upload stock photos and present them as your actual business." },
    { type: "p", content: "The purpose is to make the profile more useful and trustworthy." },

    { type: "h3", content: "8. Build a Genuine Review Process" },
    { type: "p", content: "Reviews matter for both customer trust and local visibility." },
    { type: "p", content: "Google says that more reviews and positive ratings can help a business's local ranking." },
    { type: "p", content: "The important word is genuine." },
    { type: "p", content: "Don't buy reviews." },
    { type: "p", content: "Don't create reviews for your own business." },
    { type: "p", content: "Don't ask employees to pretend to be customers." },
    { type: "p", content: "Instead, create a simple process for asking real customers for feedback after a completed service or purchase." },
    { type: "p", content: "Then respond to the reviews you receive." },
    { type: "p", content: "A thoughtful response to a negative review can also show future customers that the business pays attention." },

    { type: "h2", content: "Do Local Citations Still Matter?" },
    { type: "p", content: "Yes, but don't treat citations as a magic ranking button." },
    { type: "p", content: "A local citation is a mention of your business information on another website or directory." },
    { type: "p", content: "This might include your:" },
    { type: "ul", content: ["Business name", "Address", "Phone number", "Website", "Business category"] },
    { type: "p", content: "The bigger goal is consistency and credibility." },
    { type: "p", content: "If your business is listed as: Rizing Metrics Lexington Park, Maryland on one site and appears with a completely different name, address, or phone number elsewhere, that inconsistency can create unnecessary confusion." },
    { type: "p", content: "Focus on relevant and trustworthy directories rather than submitting your business to hundreds of low-quality websites." },
    { type: "p", content: "Local citations are also a useful topic to build content around because the keyword \"local citations\" has meaningful U.S. search demand while being considerably less competitive than the broad \"local SEO\" term." },

    { type: "h2", content: "Your Website Supports Your Local SEO" },
    { type: "p", content: "Your Google Business Profile shouldn't exist separately from your website." },
    { type: "p", content: "The website should reinforce the same business information and services." },
    { type: "p", content: "If your profile says you provide local SEO services in Maryland but your website barely mentions local SEO or Maryland, Google has less context to work with." },
    { type: "p", content: "A strong local website structure can include:" },

    { type: "h3", content: "A dedicated service page" },
    { type: "p", content: "Create a useful page for your main service." },
    { type: "p", content: "For example:" },
    { type: "p", content: "Local SEO Services" },

    { type: "h3", content: "Location-specific pages where they make sense" },
    { type: "p", content: "If you genuinely serve multiple locations, location pages can help explain what you offer in each market." },
    { type: "p", content: "But don't create dozens of pages that are essentially identical except for the city name." },
    { type: "p", content: "A page for Baltimore, Maryland should contain useful information about serving Baltimore, not the same paragraph copied from a page for Waldorf or Lexington Park." },

    { type: "h3", content: "Internal links" },
    { type: "p", content: "Connect related pages naturally." },
    { type: "p", content: "Your local SEO service page might link to:" },
    { type: "ul", content: [
      "[Google Maps SEO](/services/google-business-profile-optimization)",
      "[Technical SEO](/services/technical-seo)",
      "[SEO services](/services/organic-seo-services)",
      "[Link building](/services/link-building-digital-pr)",
      "Local SEO resources",
    ] },
    { type: "p", content: "This helps users navigate the site and gives search engines additional context about the relationship between your pages." },

    { type: "h2", content: "How to Build Local Authority" },
    { type: "p", content: "Once your profile and website are technically sound, work on the signals that can strengthen your local presence." },

    { type: "h3", content: "Earn Relevant Local Links" },
    { type: "p", content: "Look for legitimate opportunities such as:" },
    { type: "ul", content: ["Local business organizations", "Chambers of commerce", "Industry associations", "Local publications", "Community organizations", "Partnerships", "Sponsorships", "Relevant local events"] },
    { type: "p", content: "The goal isn't to collect hundreds of random backlinks." },
    { type: "p", content: "A relevant mention from a trusted local organization can be much more useful than dozens of unrelated directory links." },

    { type: "h3", content: "Create Content Around Real Local Questions" },
    { type: "p", content: "Local content shouldn't simply be a city name inserted into a generic article." },
    { type: "p", content: "Answer questions customers in your market actually have." },
    { type: "p", content: "For example:" },
    { type: "ul", content: ["How much does local SEO cost in Maryland?", "How does Google Business Profile optimization work?", "What does a local SEO audit include?", "How can a service-area business rank on Google Maps?", "What should a Maryland business know before hiring an SEO agency?"] },
    { type: "p", content: "This creates useful entry points into your website while supporting your broader topical authority." },

    { type: "h2", content: "What About Service-Area Businesses?" },
    { type: "p", content: "You don't necessarily need a public storefront to have a Google Business Profile." },
    { type: "p", content: "Businesses that travel to customers can operate as service-area businesses when they meet Google's eligibility requirements." },
    { type: "p", content: "If you don't serve customers at your address, you can hide the public street address and define the areas you genuinely serve." },
    { type: "p", content: "But don't use a virtual office, fake address, or another location where you don't actually operate simply to rank in another city." },
    { type: "p", content: "That approach creates risk rather than a sustainable local SEO advantage." },

    { type: "h2", content: "How Should You Track Google Maps Rankings?" },
    { type: "p", content: "One of the biggest mistakes in local SEO is checking Google Maps once and assuming that is your ranking." },
    { type: "p", content: "Local results can vary based on the searcher's location." },
    { type: "p", content: "Instead, track a group of important searches across the areas you actually care about." },
    { type: "p", content: "For example:" },
    { type: "ul", content: ["Primary service + city", "Primary service + neighborhood", "Secondary service + city", "Business category + city", "Brand searches"] },
    { type: "p", content: "Also monitor your Google Business Profile performance." },
    { type: "p", content: "Google provides data showing how people discover your profile through Search and Maps, including searches, views, and customer actions." },
    { type: "p", content: "This gives you a much better picture than looking at one ranking position." },
    { type: "p", content: "Track:" },
    { type: "ul", content: ["Profile views", "Search queries", "Website clicks", "Phone calls", "Direction requests", "Other available customer actions"] },
    { type: "p", content: "Then compare those numbers over time." },

    { type: "h2", content: "Google Maps SEO and AI Search in 2026" },
    { type: "p", content: "Local search is no longer limited to the traditional Google Maps interface." },
    { type: "p", content: "Search engines and AI systems increasingly present information about businesses in conversational formats." },
    { type: "p", content: "Google can also generate summaries for local listings using information from multiple sources, including reviews and other available information." },
    { type: "p", content: "That makes accurate business information even more important." },
    { type: "p", content: "Your goal should not be to create separate content for every AI system." },
    { type: "p", content: "Instead, build a strong underlying presence:" },
    { type: "ul", content: ["Accurate Business Profile information", "Consistent business details", "A useful website", "Clear service information", "Genuine reviews", "Relevant local mentions", "Strong local authority", "Structured and accessible content"] },
    { type: "p", content: "These are the fundamentals that help search systems understand what your business is, what it offers, and where it operates." },

    { type: "h2", content: "A Practical 90-Day Local SEO Plan" },
    { type: "p", content: "You don't need to change everything at once." },

    { type: "h3", content: "Days 1 to 14: Fix the foundation" },
    { type: "p", content: "Audit your Google Business Profile." },
    { type: "p", content: "Check:" },
    { type: "ul", content: ["Verification", "Business name", "Primary category", "Secondary categories", "Address", "Service area", "Phone", "Website", "Hours", "Services", "Description", "Attributes", "Photos"] },
    { type: "p", content: "Fix inaccurate or incomplete information first." },

    { type: "h3", content: "Days 15 to 30: Improve the website" },
    { type: "p", content: "Review your local service pages." },
    { type: "p", content: "Make sure your website clearly communicates:" },
    { type: "ul", content: ["What you do", "Where you operate", "Who you serve", "Which services you provide", "How customers can contact you"] },
    { type: "p", content: "Fix important technical and on-page SEO problems at the same time." },

    { type: "h3", content: "Days 31 to 60: Build trust and prominence" },
    { type: "p", content: "Start a genuine review acquisition process." },
    { type: "p", content: "Clean up important local citations." },
    { type: "p", content: "Look for relevant local partnerships and link opportunities." },
    { type: "p", content: "Publish useful content that answers questions your customers actually ask." },

    { type: "h3", content: "Days 61 to 90: Measure and refine" },
    { type: "p", content: "Review Google Business Profile performance." },
    { type: "p", content: "Look at the searches bringing people to your profile." },
    { type: "p", content: "Monitor calls, website visits, direction requests, and other available actions." },
    { type: "p", content: "Compare local visibility across your target locations." },
    { type: "p", content: "Then decide where the next round of effort should go." },

    { type: "h2", content: "Final Takeaway" },
    { type: "p", content: "Google Maps rankings aren't controlled by one optimization trick." },
    { type: "p", content: "A strong local presence starts with the basics: an accurate Google Business Profile, the right category, complete business information, genuine reviews, a useful website, consistent local information, and credible local authority." },
    { type: "p", content: "Then keep improving." },
    { type: "p", content: "For businesses in Maryland, that may mean building stronger visibility across specific communities such as St. Mary's, Calvert, and Charles counties rather than trying to rank everywhere at once." },
    { type: "p", content: "For businesses serving customers across the United States, the same principle applies. Build local relevance where you genuinely operate, create useful pages for the services you actually provide, and give Google consistent information across your online presence." },
    { type: "p", content: "Local SEO works best when the entire business presence tells the same story." },
    { type: "p", content: "Rizing Metrics helps businesses improve their visibility across Google Search, Google Maps, and AI search experiences." },
    { type: "p", content: "If you're unsure why your business isn't appearing where customers are searching, start with a local visibility assessment and identify the gaps before investing in more content or links." },
  ],

  // ─────────────────────────────────────────────────────────────────────────
  "technical-seo-audit-checklist": [
    {
      type: "p",
      content:
        "A technical audit used to answer one question: can search engines crawl, render, and index this site properly? That question hasn't gone away - indexation, crawl directives, Core Web Vitals, redirects, structured data, mobile rendering, and AI crawler access are still the baseline any audit rules out first, and content and links cannot compensate for a technical block underneath them. But ruling those out is now where a real diagnosis starts, not where it ends. A growing share of sites pass every one of those checks cleanly and still watch organic traffic slide, because a large part of search behavior now gets decided before a ranking is ever tested by a click.",
    },
    {
      type: "h2",
      content: "Why a Clean Checklist Doesn't Guarantee Stable Traffic",
    },
    {
      type: "p",
      content:
        "Passing every item above doesn't mean traffic will hold. Query after query now surfaces an AI Overview, an AI Mode conversation, or an expanded set of search-result features before a single blue link appears - before a click is even possible. A page can hold the exact position it held a year ago and still receive a fraction of the clicks, because the position itself now means something different than it used to. AI Overviews and AI Mode have expanded to cover a much wider range of queries than when they first launched, including plenty of commercial and service-related searches, not just broad informational ones.",
    },
    {
      type: "p",
      content:
        "None of this means rankings stopped mattering - they're still largely what these features draw from. It means a query can behave very differently in the results than it did a year ago, while your position on the underlying ranking barely moves. A dashboard showing \"organic sessions down 22%\" doesn't tell you which of those changes actually happened. Finding out requires a more specific question than \"why is traffic down.\"",
    },
    {
      type: "h2",
      content: "Three Problems That Produce the Same Graph",
    },
    {
      type: "p",
      content:
        "When organic traffic falls, it's tempting to reach straight for a fix - rewrite the page, chase a new backlink, rerun the checklist above. But a falling line on a traffic chart is a symptom with at least three distinct underlying causes, and treating the wrong one wastes weeks.",
    },
    {
      type: "h3",
      content: "You Actually Lost Rankings",
    },
    {
      type: "p",
      content:
        "This is the classic case: your position for the queries that matter dropped, whether because of a core update, a competitor publishing something more thorough, or your own content becoming stale relative to what's now ranking above it. It's the most familiar cause and the one most SEO advice defaults to - but it's also the easiest to rule in or out, which is exactly why it shouldn't be the only thing you check.",
    },
    {
      type: "h3",
      content: "You Kept the Ranking but Lost the Click",
    },
    {
      type: "p",
      content:
        "This is far more common than it was even two years ago. Your listing still holds position two or three. Search Console still shows roughly the same number of impressions. But an AI Overview, a featured snippet, or another search-result feature now sits above it and answers the query directly, and a meaningful share of users never scroll past it. Your ranking didn't fail. The value of that ranking changed.",
    },
    {
      type: "h3",
      content: "The Query Itself Moved",
    },
    {
      type: "p",
      content:
        "Sometimes neither ranking nor SERP layout is the cause - the underlying search demand shifted. People phrase questions differently when typing into a conversational AI Mode box than when typing three keywords into classic search, seasonal interest genuinely faded, or the audience searching for that topic moved to a different phrasing entirely. Impressions drop because fewer people are searching that way, not because you're being shown less often to the people who are.",
    },
    {
      type: "h2",
      content: "How to Tell Which One You're Dealing With",
    },
    {
      type: "p",
      content:
        "Each of these three causes leaves a different fingerprint in data you likely already have access to. The diagnosis doesn't require new tools - it requires checking things in the right order.",
    },
    {
      type: "h3",
      content: "Start With Position, Not Traffic",
    },
    {
      type: "p",
      content:
        "In Search Console's Performance report, filter to the queries and pages that mattered most before the drop, and look at average position and impressions before touching the click numbers. If position has genuinely fallen for those queries, you're looking at a real ranking loss, and the fix belongs in content and relevance work - not in the checklist above, which you've likely already passed.",
    },
    {
      type: "h3",
      content: "If Position Held, Check What's Sitting Above You",
    },
    {
      type: "p",
      content:
        "If average position is essentially unchanged but clicks and CTR have fallen, the next step isn't in Search Console - it's a manual look at the actual search results page for your top queries. Check whether an AI Overview, a new People Also Ask block, or a competitor's rich result now occupies the space above where your listing sits. Search Console does have a dedicated report for how often a page appears inside AI Overviews and AI Mode, but it's impressions-only and broken down by page, country, and device rather than by individual query - useful for confirming a page shows up in AI features at all, not a substitute for checking the specific query's results page by hand.",
    },
    {
      type: "h3",
      content: "If Impressions Dropped With Position Steady, Check Demand",
    },
    {
      type: "p",
      content:
        "If impressions themselves fell for a query while your position for it stayed flat, the query is simply being searched less, or being searched differently. Compare against a tool like Google Trends for the exact phrasing, and check Search Console's query list for new phrasings gaining impressions that resemble your old top queries - often the traffic didn't vanish, it moved to a slightly different question.",
    },
    {
      type: "h3",
      content: "Cross-Check Against Analytics Before You Conclude Anything",
    },
    {
      type: "p",
      content:
        "Search Console and your analytics platform will rarely agree exactly, and that gap is informative rather than a nuisance to explain away. If Search Console clicks are flat but GA4 organic sessions to that page dropped, check whether the destination URL changed, whether a redirect is quietly losing UTM or referrer data, or whether bot and crawler traffic that used to inflate the analytics number was recently filtered out. Diagnosing a drop from trend data in only one source is a common way to chase a problem that's actually a measurement artifact.",
    },
    {
      type: "h2",
      content: "Building a Monitoring Habit, Not Waiting for the Next Audit",
    },
    {
      type: "p",
      content:
        "The checklist above is built to catch structural faults - a broken canonical, a missing redirect, a noindex tag that shouldn't be there. It isn't built to catch a new AI Overview appearing on your highest-value query last Tuesday, or a slow three-week CTR decline on a page whose ranking never moved. Those need a monitoring habit, not an annual pass.",
    },
    {
      type: "ul",
      content: [
        "Weekly - CTR and impressions for your 20–30 highest-value queries, watched as a trend rather than a single week's number",
        "Weekly - a manual SERP check on your five or six highest-value queries, to see whether a new AI Overview, snippet, or other feature has appeared above you",
        "Monthly - the Coverage report for new indexing exclusions, and crawl stats for unexplained changes in how often your key pages are being crawled",
        "Quarterly - a content relevance pass on pages that are stable in position but declining in clicks, since the content may need to change even though nothing is technically broken",
      ],
    },
    {
      type: "p",
      content:
        "The goal isn't more dashboards. It's catching a click-loss or demand-shift problem while it's still a two-week trend on one query cluster, rather than discovering it as a quarterly drop across the whole site.",
    },
    {
      type: "h2",
      content: "Where Real Technical and Content Problems Still Belong",
    },
    {
      type: "p",
      content:
        "None of this replaces genuine technical and content work - it reorders when you reach for it. If the diagnostic steps above point to an actual ranking loss, that's where a content gap analysis, a link audit, or a closer look at what's now outranking you belongs. A page can still lose visibility for straightforward reasons: it got thinner during a content refresh, a competitor covered the same topic more completely, or the page simply stopped being the best answer to the query. The point of diagnosing first is spending that effort on the pages actually losing ground, instead of rewriting a page whose real problem is that an AI Overview now sits above every result on that query - technically flawless competitors included.",
    },
    {
      type: "h2",
      content: "A Worked Example",
    },
    {
      type: "p",
      content:
        "Picture a service page ranking third for its main commercial query, roughly steady for a year. Traffic to that page drops 30% over six weeks. Every item on the checklist above comes back clean - no crawl errors, canonical intact, Core Web Vitals fine. Search Console shows the average position for that query barely moved, from 3.1 to 3.4. Impressions are flat. Clicks and CTR, though, have fallen by almost a third.",
    },
    {
      type: "p",
      content:
        "That pattern rules out a ranking problem - position didn't meaningfully change - and rules out a demand problem, since impressions held steady. A manual search for the query shows why: an AI Overview now answers the core question directly, pulling from a competitor's page, and the organic results - including this one - sit further down the visible page than they used to. The fix here isn't a rewrite of the page for relevance. It's assessing whether the page's information can be restructured to be the source an AI Overview is more likely to cite - the same discipline behind [claiming a featured snippet or Position Zero](/services/answer-engine-optimization) - and whether the query is still worth the same organic investment given how much of its value is now being intercepted before a click happens at all.",
    },
    {
      type: "tip",
      content:
        "This example is illustrative, not a real client result - the point is the diagnostic pattern, not the specific numbers. The same steady position, flat impressions, falling CTR signature shows up whenever a search-result feature, not a ranking change, is absorbing the click.",
    },
    {
      type: "h2",
      content: "Protecting SEO Through a Website Redesign",
    },
    {
      type: "p",
      content:
        "A redesign is the one event that can undo a clean technical audit almost overnight - not because Google penalises new designs, but because dozens of the checks above (URLs, redirects, indexation, canonicals, structured data, rendering) change all at once. Search engines rank individual URLs, and they build up trust in those URLs over time. A redesign disrupts that trust in a few concrete ways: URLs shift under a new CMS or folder structure even when nobody intended that; pages get merged or shortened because \"nobody was using that page\" without checking whether it was quietly earning search traffic; internal links that told search engines which pages mattered most no longer exist in the same form; and a new front-end framework or hosting setup can change how easily the site gets crawled and rendered, even if it looks identical to a visitor.",
    },
    {
      type: "p",
      content:
        "None of this means a redesign will hurt rankings - plenty launch with no measurable SEO impact at all. It means the outcome is determined by execution, not luck.",
    },
    {
      type: "h3",
      content: "Before Launch: Baseline, Redirects, and Staging Settings",
    },
    {
      type: "p",
      content:
        "Before a single page changes, export every URL that earns organic traffic from Search Console's Performance report and your analytics platform, going back at least 12 months to catch seasonal pages. For each one, note the ranking keywords, traffic level, and any backlinks pointing at it - this list is what you check against after launch, and it's the source list for your redirect map.",
    },
    {
      type: "p",
      content:
        "Every old URL with value - traffic, backlinks, or both - needs a 301 redirect to its closest equivalent on the new site, mapped one-to-one while the new site is still in development. A blanket redirect of everything to the homepage preserves almost none of the original page's relevance and tells search engines the content simply doesn't exist anymore. If pages are being merged or cut, cross-reference them against the baseline first - a page that looks redundant internally can still be the highest-traffic page on the site - and make sure the new navigation, footer, and related-content links still give your most important pages real prominence, not just a mention in the sitemap. For domain, platform and URL changes, the full process is in [website migration SEO](/blog/website-migration-seo).",
    },
    {
      type: "tip",
      content:
        "Staging environments are almost always set to noindex or blocked in robots.txt while the site is being built. The most common redesign failure is that same setting quietly going live with the new site. Add a specific step to the launch checklist that verifies noindex and robots.txt in the actual deployed production code - not in a staging preview.",
    },
    {
      type: "h3",
      content: "At Launch and in the First 72 Hours",
    },
    {
      type: "p",
      content:
        "The moment the new site is live, spot-check that redirects fire correctly on your highest-value old URLs, canonical tags point to the correct live version, the new XML sitemap reflects the live URL structure and is submitted in Search Console, structured data was carried over to the new templates, and mobile rendering matches desktop. If the site relies on JavaScript, check what a renderer actually sees through the URL Inspection tool rather than trusting the browser view.",
    },
    {
      type: "p",
      content:
        "Over the next few days, use URL Inspection to request indexing for priority pages, and check the Coverage report daily for a spike in \"Not found\" or \"Redirect error\" entries - that usually means gaps in the redirect map. Compare indexed-page counts before and after launch, and watch Core Web Vitals in Search Console and PageSpeed Insights; a rebuild frequently introduces new performance regressions that are far easier to fix while the cause is still fresh.",
    },
    {
      type: "h3",
      content: "Diagnosing a Traffic Drop After Launch",
    },
    {
      type: "p",
      content:
        "If traffic drops after a redesign, work through causes in order of how checkable they are rather than guessing, starting with the same Coverage-report check described above to rule out indexing exclusions before anything else. What's specifically different after a redesign is the redirect map: manually test it on your top-traffic URLs, looking for chains, irrelevant destinations, and anything missed entirely. If a page was shortened or merged with different content, it may no longer match its old query as closely - that's a content decision, not a technical fix. And keep the timeline in mind: some fluctuation in the first two to four weeks while search engines recrawl the site is normal; a decline still accelerating a month later is not.",
    },
    {
      type: "p",
      content:
        "Most redesign SEO problems trace back to the same root cause: treating SEO as a final check rather than a constraint the design and development process works within from the start. Redirecting everything to the homepage instead of a proper URL map, leaving staging's noindex tag in production, and cutting pages on internal opinion without checking their search traffic first are the mistakes we see most often - and every one of them is caught by the sequence above if it happens before launch, not after.",
    },
    {
      type: "p",
      content:
        "If traffic has dropped and the checklist above isn't explaining why, that's usually a sign the cause sits in how the search results page is being served, not in how the site is built. [Rizing Metrics](/contact) works with businesses through exactly this kind of diagnosis - separating a real ranking loss from a click lost to an AI Overview, a redesign misstep, or a genuine shift in search demand - and helps set up the ongoing monitoring that catches the next one early. If you want a second set of eyes on a drop you can't explain, our team can walk through the Search Console and SERP data with you, or start with a [comprehensive website audit](/services/website-seo-audit) to rule out the technical side first.",
    },
  ],

  // Supports /services/ai-visibility-optimization. Target: "GEO optimization services for
  // junk removal companies". Source: client-supplied copy (Google Doc, 2026-11-23).
  // Statistics cite BrightLocal (August 2026 AI citation study), Insites (May 2026),
  // and a 2026 Scorpion study reported by Contractor Magazine.
  "geo-for-junk-removal-companies": [
    {
      type: "p",
      content: "A homeowner is staring at a garage full of old furniture. A few years ago, they typed \"junk removal near me\" into Google and picked from the map. Today, more of them ask an AI assistant a full question: \"Who can haul away a couch and a mattress tomorrow in my area, and what will it cost?\"",
    },
    {
      type: "p",
      content: "If your company is not named in that answer, or the answer gets your details wrong, you lose the job before the phone rings. That is the problem our GEO services for junk removal companies are built to solve.",
    },
    {
      type: "p",
      content: "GEO, or Generative Engine Optimization, is the work of making your business easy for AI tools to find, understand and trust, so you are more likely to be named when someone asks for a recommendation. It covers platforms like ChatGPT, Gemini, Perplexity, and Google's AI Overviews and AI Mode.",
    },
    {
      type: "tip",
      content: "No one can guarantee that an AI tool will recommend your business. Anyone who promises that is guessing. What we can do is strengthen the things these tools draw on, and measure honestly whether it is working.",
    },
    {
      type: "h2",
      content: "Why Junk Removal Is a Strong Fit for GEO",
    },
    {
      type: "p",
      content: "Junk removal is local, urgent and question-driven, which is exactly how people use AI assistants. A customer might ask:",
    },
    {
      type: "ul",
      content: [
        "\"Who does same-day junk removal near me?\"",
        "\"How much does it cost to remove a hot tub?\"",
        "\"Can junk haulers take paint cans or old TVs?\"",
        "\"Do any companies donate or recycle what they pick up?\"",
        "\"What's the difference between hiring a hauler and renting a dumpster?\"",
      ],
    },
    {
      type: "p",
      content: "AI tools answer questions like these by pulling from your Google Business Profile, your website, your reviews and listings across the web. If those sources are thin, outdated or inconsistent, you will be skipped or misdescribed.",
    },
    {
      type: "p",
      content: "The shift is already visible. A 2026 Scorpion study, [reported by Contractor Magazine](https://www.contractormag.com/management/best-practices/article/55378932/how-ai-search-is-changing-how-homeowners-find-contractors), found that 22% of homeowners now go to ChatGPT first rather than Google when they need a contractor. Most of this research covers home and local services broadly, not junk removal alone, but the buying behavior is the same: a homeowner with a problem, a short window and a question.",
    },
    {
      type: "h2",
      content: "What the Research Says About Local AI Visibility",
    },
    {
      type: "p",
      content: "We build our work on evidence rather than hype. BrightLocal's [August 2026 study](https://www.brightlocal.com/resources/ai-directory-sources/) analyzed about 1.97 million AI citations across Google AI Overviews, AI Mode and ChatGPT for 1,355 local business locations. It found that Google Business Profile accounted for 28.5% of all citations and was the top source for Google's own AI features, with Yelp second at about 8.5%. About 93% of cited domains were individual business websites, and for service businesses, Google properties made up 45% of the sector's citations.",
    },
    {
      type: "p",
      content: "Insites' [May 2026 analysis](https://insites.com/blog/what-ai-uses-to-choose-local-businesses-and-what-it-ignores/) of 10,000 businesses found that those visible to both ChatGPT and Perplexity averaged 133 Google reviews, versus 11 for businesses invisible to AI, and that only 55% of the businesses AI knew about were described accurately.",
    },
    {
      type: "p",
      content: "Google's own [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) says the SEO fundamentals still apply, that unique, original content matters most over the long run, and that you do not need special files or markup to appear in its AI features.",
    },
    {
      type: "p",
      content: "Put together, the message is consistent. Accurate business information, real reviews, a useful website and credible mentions matter far more than any trick.",
    },
    {
      type: "h2",
      content: "What AI Needs to Know About Your Junk Removal Company",
    },
    {
      type: "p",
      content: "AI tools can only recommend what they can clearly understand. For a junk removal company, that means being unambiguous about:",
    },
    {
      type: "ul",
      content: [
        "What you remove, and what you do not. Furniture, appliances, yard waste, construction debris, estate and property cleanouts, and which items you cannot take, such as hazardous materials.",
        "How you price. Many companies price by volume or truckload. Explaining your method, and what moves the price, helps customers and AI alike.",
        "Where you work. The cities, counties and neighborhoods you actually serve.",
        "When you are available, including same-day and next-day service and your hours.",
        "What happens to the items. If you donate, recycle or sort, say so, but only what is true.",
        "Who you are. Licensing, insurance and the people behind the company.",
      ],
    },
    {
      type: "p",
      content: "If your website, profile and directory listings tell the same story on every one of these points, AI has a clear picture. If they conflict, it guesses.",
    },
    {
      type: "h2",
      content: "Our GEO Services for Junk Removal Companies",
    },
    {
      type: "p",
      content: "Our approach focuses on fixing the foundation first, then building on it. Here is how our work breaks down.",
    },
    {
      type: "h3",
      content: "1. AI Visibility and Website Audit",
    },
    {
      type: "p",
      content: "We start by checking how you appear today. That includes testing real customer questions across ChatGPT, Gemini, Perplexity and Google's AI features from your service area, and reviewing your site, profile and listings with a [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit). We note which sources are cited, where you are missing and where your details are wrong. Results vary by user, location and day, so we look for patterns, not single answers. Our [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) service builds on this.",
    },
    {
      type: "h3",
      content: "2. Google Business Profile and Local Foundation",
    },
    {
      type: "p",
      content: "Your profile is among the most important sources for local AI answers. Our [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) work covers categories, services, service areas, hours, photos and ongoing upkeep. Most junk removal companies are service-area businesses, and Google's [guidelines](https://support.google.com/business/answer/3038177) say a service-area business should have one profile for its central location with a designated service area. We follow those rules, since creating extra profiles for areas where you have no staffed location can put your listing at risk.",
    },
    {
      type: "h3",
      content: "3. Listings and Business Information Consistency",
    },
    {
      type: "p",
      content: "We make sure your name, phone, address or service area, hours and services match across your website and the directories your customers and AI tools use, such as Yelp, the BBB and home-service platforms where you are listed. This is part of our [local SEO](https://www.rizingmetrics.com/services/local-seo) work.",
    },
    {
      type: "h3",
      content: "4. Content Built Around Customer Questions",
    },
    {
      type: "p",
      content: "We create service and location pages with real substance, designed to answer what customers ask. That might include how junk removal pricing works, what you will and will not take, how a same-day pickup runs, and how cleanouts for estates, move-outs and renovations differ. We lead with a clear answer and then add detail, a format that serves readers first. Our [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) handle the planning and writing, and our [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) work shapes how those answers are structured.",
    },
    {
      type: "p",
      content: "We do not build near-duplicate city pages. Google's [spam policies](https://developers.google.com/search/docs/essentials/spam-policies#doorways) warn against pages created mainly to capture search traffic, and they do not help customers either.",
    },
    {
      type: "h3",
      content: "5. Review Strategy",
    },
    {
      type: "p",
      content: "Reviews do heavy lifting. We help you ask every happy customer, make it easy, and respond to each review. We encourage specifics, such as the type of job, the neighborhood and how the crew handled it, since detailed reviews give AI more context. We never buy, trade or fabricate reviews.",
    },
    {
      type: "h3",
      content: "6. Local Authority and Mentions",
    },
    {
      type: "p",
      content: "Third-party confirmation of who you are carries weight. Through our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) work, we pursue relevant local mentions, such as real estate and property management partners, contractors, nonprofits you donate to, community sponsorships and local press.",
    },
    {
      type: "h3",
      content: "7. Technical SEO and Crawler Access",
    },
    {
      type: "p",
      content: "If crawlers cannot reach your site, nothing else matters. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) work checks that Googlebot and AI search crawlers are not blocked by your robots.txt, CDN or firewall. For example, Perplexity's [crawler documentation](https://docs.perplexity.ai/docs/resources/perplexity-crawlers) recommends allowing PerplexityBot if you want to appear in its results. We also make sure key facts like services, areas and hours are readable text on the page, not buried in images or scripts.",
    },
    {
      type: "h3",
      content: "8. Measurement",
    },
    {
      type: "p",
      content: "We track what matters to a junk removal business: calls, quote requests, direction requests and booked jobs. We use Google Business Profile insights, analytics and regular prompt tests. Where we use AI visibility tracking tools, we are clear that their scores are estimates, not exact measurements.",
    },
    {
      type: "h2",
      content: "What We Do Not Do",
    },
    {
      type: "ul",
      content: [
        "We do not promise AI recommendations or rankings.",
        "We do not sell llms.txt files as a shortcut. Google says its Search systems do not need them.",
        "We do not create fake reviews, fake profiles or doorway pages.",
        "We do not claim results we cannot support.",
      ],
    },
    {
      type: "h2",
      content: "GEO, SEO, and AEO: How They Fit Together",
    },
    {
      type: "p",
      content: "SEO builds the foundation that makes your site and profile findable. AEO shapes content so it answers questions clearly. GEO looks at the bigger picture of how AI tools discover and describe your business. Google itself describes optimizing for its generative AI features as an extension of SEO, and we agree. For a junk removal company, the three overlap heavily, which is why our work covers all of them together. For a deeper look, see our guides to [Google AI Overviews optimization](https://www.rizingmetrics.com/blog/google-ai-overviews-optimization) and [ranking in Perplexity and Gemini](https://www.rizingmetrics.com/blog/how-to-rank-in-perplexity-and-gemini).",
    },
    {
      type: "h2",
      content: "How Long Does It Take?",
    },
    {
      type: "p",
      content: "There is no fixed timeline. Correcting inconsistent listings and fixing profile errors can show effects sooner, while review growth, content and authority take months. Competitive markets take longer. We will set honest expectations at the start and show you what is being measured along the way. For a sense of what local work typically costs, see our guide to [local SEO cost](https://www.rizingmetrics.com/blog/local-seo-cost).",
    },
    {
      type: "h2",
      content: "Common Mistakes Junk Removal Companies Make",
    },
    {
      type: "ul",
      content: [
        "Inconsistent details across the website, profile and directories.",
        "Extra profiles or fake addresses for cities where there is no real location.",
        "Thin service pages that do not explain pricing, accepted items or service areas.",
        "Ignoring reviews, or only collecting generic five-star ratings with no detail.",
        "Blocking crawlers by accident.",
        "Chasing AI hacks while neglecting the basics.",
        "Not tracking calls, so no one knows what is working.",
      ],
    },
    {
      type: "h2",
      content: "Get Found When Customers Ask AI",
    },
    {
      type: "p",
      content: "At Rizing Metrics, we believe getting recommended starts with being easy to understand and easy to trust. We are a Maryland-based SEO and AI visibility agency serving businesses across the United States.",
    },
    {
      type: "tip",
      content: "If you run a junk removal company and want to know how you show up today, [contact us](https://www.rizingmetrics.com/contact) or start with our [free AI audit](https://www.mygrowthos.ai/). We will give you a clear picture and a plan you can act on.",
    },
  ],
  // Supports /services/local-seo. Target: "local SEO agency for SaaS companies".
  // Source: client-supplied copy (Google Doc, 2026-11-23). Statistics cite G2 (April and
  // July 2026 research) and 6sense (2026 B2B Buyer Experience Report).
  "local-seo-for-saas-software-companies": [
    {
      type: "p",
      content: "Most SaaS marketing advice is about going national: product-led growth, category pages and comparison content. So why would a software company need a local SEO agency?",
    },
    {
      type: "p",
      content: "We will answer that honestly, because it is not true for everyone. Local SEO matters when your software business has a real-world footprint: an office, a local client base, a regional market, or a team you are recruiting. If you are a fully remote, global self-serve product with no physical presence, local SEO is probably not your first move. In that case we would point you toward [organic SEO](https://www.rizingmetrics.com/services/organic-seo-services) and [AI visibility](https://www.rizingmetrics.com/services/ai-visibility-optimization) instead.",
    },
    {
      type: "p",
      content: "At Rizing Metrics, we would rather tell you that up front than sell you the wrong service. Below, we explain who benefits from local SEO in the software world, what the work involves, and how it fits alongside the rest of your search strategy.",
    },
    {
      type: "h2",
      content: "Which Software Companies Benefit From Local SEO?",
    },
    {
      type: "h3",
      content: "Custom software development firms and dev shops",
    },
    {
      type: "p",
      content: "Buyers searching for a development partner often want a team in their city or region, or at least one that appears local and accountable. \"Software development company near me\" and city-specific searches are classic local intent.",
    },
    {
      type: "h3",
      content: "IT services, managed service providers and software consultancies",
    },
    {
      type: "p",
      content: "If you implement, support or integrate software for businesses in your area, you compete in the local pack and Maps like any other service provider.",
    },
    {
      type: "h3",
      content: "Vertical SaaS that sells to local businesses",
    },
    {
      type: "p",
      content: "Software for dentists, contractors, restaurants, property managers or clinics sells to people who often search by location and trust local references. These companies can benefit from region-specific content and local partnerships, even if the product is delivered online.",
    },
    {
      type: "h3",
      content: "Software companies with offices, labs or training centers",
    },
    {
      type: "p",
      content: "If customers visit, you hire locally, or you host events, your location is part of your brand and deserves to be represented accurately online.",
    },
    {
      type: "h3",
      content: "Regional and enterprise-focused vendors",
    },
    {
      type: "p",
      content: "Companies targeting accounts in a particular state or metro, such as government contractors or healthcare IT providers, often benefit from strong local authority.",
    },
    {
      type: "tip",
      content: "Who probably does not need it: a fully remote SaaS company with no office and customers worldwide. For you, the better investments are product-led content, technical SEO, comparison pages and visibility in AI answers.",
    },
    {
      type: "h2",
      content: "An Important Caveat About Google Business Profiles",
    },
    {
      type: "p",
      content: "Many software companies assume a Google Business Profile is available to anyone. It is not, and getting this wrong can get a profile suspended. Google's [business eligibility rules](https://support.google.com/business/answer/13763036) say a business must make in-person contact with customers during its stated hours to qualify. Google's [guidelines for representing your business](https://support.google.com/business/answer/3038177) also say a rented mailing address that is not a real operating location, often called a virtual office, is not eligible. Co-working space offices are allowed only under strict conditions, including clear signage, being staffed during business hours, and receiving customers there. Online-only businesses generally do not qualify.",
    },
    {
      type: "p",
      content: "So for a software company, the first question is whether you have a legitimate, staffed location where clients or candidates can actually meet you. If you do, a profile can be a valuable asset. If you do not, we will tell you, and we will focus your local effort elsewhere. We will not recommend a profile that puts your brand at risk.",
    },
    {
      type: "h2",
      content: "What Local SEO for a Software Company Includes",
    },
    {
      type: "p",
      content: "Our [local SEO](https://www.rizingmetrics.com/services/local-seo) work for software and technology companies is built around a few core pieces.",
    },
    {
      type: "ul",
      content: [
        "A verified, accurate Google profile, where eligible. Correct categories, services, hours and descriptions, kept current. See our [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) service for how we approach it.",
        "Consistent business information everywhere. Your name, address and phone number should match across your site, Google and business directories. For software companies, \"everywhere\" also includes the software review and listing sites your buyers use, such as G2, Capterra and industry directories.",
        "Location and service pages built to be useful. If you serve multiple regions or offer services in specific cities, each page needs real local substance, such as local case context, team details and region-specific questions. Google's [spam policies on doorway pages](https://developers.google.com/search/docs/essentials/spam-policies#doorways) warn against near-duplicate pages made to funnel searches, so we do not build city pages by swapping place names.",
        "Local authority and mentions. Chambers of commerce, university and tech-community partnerships, local press, sponsorships and regional industry associations. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) approach focuses on earning these honestly.",
        "Reviews and reputation. Client reviews on Google (where eligible) and on software review platforms, plus a process for asking for them and responding well.",
        "Content that answers buyer questions. Pages that address what local and regional buyers actually ask about cost, implementation, support, security and fit. This is where our [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) come in.",
      ],
    },
    {
      type: "h2",
      content: "Why It Matters More in the Age of AI Search",
    },
    {
      type: "p",
      content: "Software buying has changed quickly, and the shift affects how any vendor, local or not, gets found. G2's [April 2026 research](https://www.prnewswire.com/news-releases/new-g2-research-half-of-b2b-software-buyers-now-start-their-research-with-ai-chatbots-302742807.html), based on a March 2026 survey of 1,076 software buyers, found that 51% now start research with an AI chatbot more often than with Google, up from 29% the year before. It also found that AI chatbots were the top source influencing which vendors make a shortlist. G2's [July 2026 follow-up](https://www.prnewswire.com/news-releases/ai-is-making-software-easier-to-find-and-harder-to-buy-according-to-new-g2-research-302831346.html) found that review sites, at 38%, edged past AI chatbots, at 37%, as the top shortlist influence.",
    },
    {
      type: "p",
      content: "The picture is not uniform. 6sense's 2026 B2B Buyer Experience Report, covering more than 4,600 recent purchase journeys and [discussed by Inc.](https://www.inc.com/robert-gillespie/chatgpt-20-percent-google-search-b2b-buyers-vendors/91435784), found that 81% of buyers used an AI model somewhere in their evaluation, down from 94% a year earlier, and that only 26% used one to find new vendors.",
    },
    {
      type: "p",
      content: "What does this mean for you? Buyers increasingly check AI tools and review sites, and those sources reward clear, consistent, trustworthy information about who you are, where you operate and what clients say about you. That is exactly what good local SEO builds. We cover the same foundations in our guides to [Google AI Overviews optimization](https://www.rizingmetrics.com/blog/google-ai-overviews-optimization) and [ranking in Perplexity and Gemini](https://www.rizingmetrics.com/blog/how-to-rank-in-perplexity-and-gemini).",
    },
    {
      type: "h2",
      content: "Our Approach",
    },
    {
      type: "p",
      content: "Our approach focuses on fit first, then foundation, then growth.",
    },
    {
      type: "ul",
      content: [
        "Fit assessment. We start by asking whether local SEO is right for you at all. We look at your business model, your locations, who you sell to and how your buyers search.",
        "Audit. A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) shows where your site, profiles and listings stand, including technical issues that hold back visibility. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) work covers crawlability, indexing and site structure.",
        "Foundation. We clean up profiles, listings and business information so every platform tells the same story.",
        "Content and pages. We plan location, service and question-led pages with real substance, aligned with your product and positioning.",
        "Authority. We pursue relevant local and industry mentions, links and review growth.",
        "Measurement. We track what matters to a software business: demo requests, contact forms, calls, branded search and qualified leads, not just rankings. Where AI visibility is part of the goal, we explain which numbers are directly measurable and which are estimates.",
      ],
    },
    {
      type: "p",
      content: "We do not promise rankings, a specific number of leads or a timeline. Nobody honestly can, and be cautious of any agency that does.",
    },
    {
      type: "h2",
      content: "How Local SEO Fits With the Rest of Your SEO",
    },
    {
      type: "p",
      content: "Local SEO does not replace the SEO a software company normally needs. It sits alongside it.",
    },
    {
      type: "ul",
      content: [
        "Organic and technical SEO build the national and category visibility that most SaaS products depend on.",
        "Answer engine optimization structures your content so AI tools can understand and cite it. See our [AEO service](https://www.rizingmetrics.com/services/answer-engine-optimization).",
        "Local SEO adds geographic credibility, local discovery and region-specific trust.",
      ],
    },
    {
      type: "p",
      content: "For some clients, local work is the main event. For others, it is a smaller layer on top of a national program. We will recommend the mix that suits your goals.",
    },
    {
      type: "h2",
      content: "Common Mistakes We See",
    },
    {
      type: "ul",
      content: [
        "Using a virtual office or mailbox for a Google profile. It risks suspension.",
        "Mass-producing city pages with only the location name changed.",
        "Ignoring software review sites. For software, they are part of your local and national footprint.",
        "Inconsistent company details across your site, directories and listings.",
        "Buying reviews or low-quality links.",
        "Treating local SEO as a replacement for product, comparison and use-case content.",
        "Skipping measurement, so nobody can tell whether the work is producing qualified leads.",
      ],
    },
    {
      type: "h2",
      content: "Work With Rizing Metrics",
    },
    {
      type: "p",
      content: "We are a Maryland-based SEO and AI visibility agency serving businesses across the United States. If you run a software company with a real local or regional dimension, we would like to look at it with you and give you a straight answer on whether local SEO is worth your budget.",
    },
    {
      type: "tip",
      content: "[Contact us](https://www.rizingmetrics.com/contact) to talk through your situation, or start with our [free AI audit](https://www.mygrowthos.ai/) to see how your business currently appears in search and AI tools.",
    },
  ],
  // Supports /services/local-seo. Target: "local SEO services for junk removal companies".
  // Source: client-supplied copy (Google Doc, 2026-11-23). Statistics are cited to
  // BrightLocal (2026 Local Consumer Review Survey), Whitespark (2026 Local Search
  // Ranking Factors), WordStream (2026 benchmarks), and Ahrefs (2025 study).
  "local-seo-for-junk-removal-companies": [
    {
      type: "p",
      content: "Nobody plans to search for junk removal. A garage fills up, a tenant moves out, a renovation leaves a pile of debris, or a family faces the hard job of clearing a house. The customer opens Google, looks at the map, compares a few companies by their reviews and calls one. Often that happens the same day.",
    },
    {
      type: "p",
      content: "Rizing Metrics is a Maryland-based SEO agency that helps junk removal companies across the United States show up in that moment. We work on your Google Business Profile, service pages, reviews, local authority and visibility in AI search, so more of those calls go to you. Every engagement starts with a free audit, and we do not guarantee rankings because no honest agency can.",
    },
    {
      type: "p",
      content: "[Run the Free AI Audit](https://www.mygrowthos.ai/) | [Talk to Rizing Metrics](https://www.rizingmetrics.com/contact)",
    },
    {
      type: "h2",
      content: "Who We Help",
    },
    {
      type: "p",
      content: "We work with locally owned junk removal and hauling businesses, including:",
    },
    {
      type: "ul",
      content: [
        "Owner-operators with one truck who want a steadier flow of jobs",
        "Multi-truck local companies growing into new service areas",
        "Cleanout specialists handling estates, move-outs and property turnovers",
        "Haulers focused on construction debris, appliances, yard waste or hot tub and shed removal",
      ],
    },
    {
      type: "p",
      content: "If customers call you to take something away, local SEO for junk removal can bring you more of those calls.",
    },
    {
      type: "h2",
      content: "Why Local SEO Matters for Junk Removal",
    },
    {
      type: "p",
      content: "Customers decide quickly, and they compare few. BrightLocal's [2026 Local Consumer Review Survey](https://www.brightlocal.com/research/local-consumer-review-survey/) found that 97% of consumers read reviews. 47% will not use a business with fewer than 20, and 74% only care about reviews from the last three months. After reading positive reviews, 54% went on to visit the business's website. In a market where people want help today, your map listing, review count and website all get checked in a few minutes.",
    },
    {
      type: "p",
      content: "The map decides who gets seen. For service businesses, the local pack is often the first thing a customer sees. Whitespark's [2026 Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/) survey of local SEO experts ranks the primary category as the top local pack factor, and a dedicated page for each service as the top factor for local organic results.",
    },
    {
      type: "p",
      content: "Paid leads cost real money. Junk removal is an eligible category for [Google Local Services Ads](https://support.google.com/localservices/answer/6224841), where you pay per lead, depending on your area. Google is also [moving these campaigns into Google Ads](https://support.google.com/google-ads/answer/17213585) as pay-per-lead campaigns. For a rough sense of cost, [WordStream's 2026 benchmarks](https://www.wordstream.com/blog/2026-google-ads-benchmarks) put the broader Home & Home Improvement category at a median $8.33 per click and $90.92 per lead. Junk removal costs vary by market, so treat that as a guide. Ads can work well, but they stop when the budget does. SEO builds visibility that keeps working.",
    },
    {
      type: "p",
      content: "Big brands have a head start, but local proof wins. National franchise brands have large websites and strong name recognition. In our view, locally owned companies compete best on what a franchise page cannot fake: real reviews from your neighbors, photos of your own trucks and jobs, clear pricing, and genuine knowledge of your towns and neighborhoods.",
    },
    {
      type: "h2",
      content: "What We Do for Junk Removal Companies",
    },
    {
      type: "h3",
      content: "Google Business Profile Optimization",
    },
    {
      type: "p",
      content: "Your profile is your most valuable local asset. We set it up the way [Google's service-area guidance](https://support.google.com/business/answer/9157481) describes for businesses that travel to customers: remove your address if you do not serve customers there, and enter the areas you actually cover. We choose accurate categories, list the services you really offer, add real job photos and build a steady review process. See our [Google Maps SEO service](https://www.rizingmetrics.com/services/google-business-profile-optimization).",
    },
    {
      type: "h3",
      content: "Local SEO",
    },
    {
      type: "p",
      content: "We make sure customers find you when they search for junk removal in the towns and neighborhoods you serve, and that your business details are consistent across directories and listings. See [Local SEO](https://www.rizingmetrics.com/services/local-seo).",
    },
    {
      type: "h3",
      content: "Service Pages That Match Real Jobs",
    },
    {
      type: "p",
      content: "Customers search by situation, not by industry label. We plan and write a page for each type of job you want, such as:",
    },
    {
      type: "ul",
      content: [
        "Furniture and mattress removal",
        "Appliance removal",
        "Garage, basement and attic cleanouts",
        "Estate and move-out cleanouts",
        "Construction and renovation debris",
        "Yard waste and storm debris",
        "Hot tub, shed and deck removal",
      ],
    },
    {
      type: "p",
      content: "Each page explains what you take, how pricing works, what you cannot take, how fast you can come out and how to book. We build location pages only for areas you genuinely serve and can write something specific about. [Google's spam policies](https://developers.google.com/search/docs/essentials/spam-policies) warn against near-duplicate pages aimed at cities. See [SEO Content Services](https://www.rizingmetrics.com/services/seo-content-services).",
    },
    {
      type: "h3",
      content: "A Pricing Page That Builds Trust",
    },
    {
      type: "p",
      content: "Customers worry about surprise fees. A clear page that explains how you price (by volume, by load or by item), what affects the cost and when you give a free estimate answers the question customers ask most, and it gives search and AI tools something concrete to cite.",
    },
    {
      type: "h3",
      content: "Technical SEO and Lead Capture",
    },
    {
      type: "p",
      content: "Most junk removal leads arrive on a phone. We make sure your site loads fast on mobile, has a visible tap-to-call button and offers an easy way to request a quote, including uploading photos of the items. See [Technical SEO](https://www.rizingmetrics.com/services/technical-seo).",
    },
    {
      type: "h3",
      content: "Local Authority and Digital PR",
    },
    {
      type: "p",
      content: "Realtors, property managers, estate attorneys, moving companies, contractors, charities and community groups are all natural referral sources, and links and mentions from them help your visibility. We focus on earning relevant mentions, not buying links. See [Link Building & Digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr).",
    },
    {
      type: "h3",
      content: "AI Visibility",
    },
    {
      type: "p",
      content: "People now ask ChatGPT, Gemini and Perplexity for \"a junk removal company near me.\" The answers draw on reviews, listings, consistent business details and pages that state plainly what you do and where. We work on those signals alongside your rankings. See [AI Visibility Optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) and [Answer Engine Optimization](https://www.rizingmetrics.com/services/answer-engine-optimization).",
    },
    {
      type: "h3",
      content: "Website SEO Audit",
    },
    {
      type: "p",
      content: "Not sure what to fix first? Our [Website SEO Audit](https://www.rizingmetrics.com/services/website-seo-audit) turns technical, content, local and off-page issues into clear priorities.",
    },
    {
      type: "h2",
      content: "Content That Wins Junk Removal Jobs",
    },
    {
      type: "p",
      content: "The best pages answer the questions customers are actually asking:",
    },
    {
      type: "ul",
      content: [
        "How much does junk removal cost, and what changes the price?",
        "What do you take, and what can't you take?",
        "Can you come today or tomorrow?",
        "How does an estate or whole-house cleanout work?",
        "What happens to my items: donation, recycling or disposal?",
        "Do you work with landlords, property managers and real estate agents?",
      ],
    },
    {
      type: "p",
      content: "Estate cleanouts deserve special care. 1-800-GOT-JUNK? says roughly 25% of its North American bookings between 2021 and 2025 were tied to a loss, inheritance or estate cleanout, according to [research it commissioned](https://www.finanznachrichten.de/nachrichten-2026-08/69212183-1-800-got-junk-nobody-wants-your-stuff-296.htm). That is one company's data, but it shows why a page for families in a hard moment should be clear, calm and respectful, with plain answers on timing, pricing and what happens to belongings.",
    },
    {
      type: "h2",
      content: "Our Approach",
    },
    {
      type: "ul",
      content: [
        "Understand before we optimize. We look at your trucks, services, service area, competitors, reviews and website before recommending anything.",
        "Prioritize what matters. SEO tools flag hundreds of issues. We focus on the few that affect calls and booked jobs.",
        "Build the foundation. Profile, service pages, technical health, reviews and local authority come before surface-level metrics.",
        "Improve over time. We use data to decide what to do next, and you will always know what is being done and why.",
      ],
    },
    {
      type: "h2",
      content: "Common Problems We See on Junk Removal Websites",
    },
    {
      type: "ul",
      content: [
        "One \"Services\" page for everything",
        "Copy-and-paste city pages that only change the town name",
        "A profile that shows a home address, or lists service areas far beyond where you actually go",
        "A profile or site that mixes up junk removal and dumpster rental, so you attract the wrong searches",
        "Too few recent reviews, or reviews left unanswered",
        "No pricing information, which pushes customers to a competitor",
        "Slow mobile pages and no easy photo quote request",
        "No call tracking, so no one knows which marketing works",
      ],
    },
    {
      type: "p",
      content: "Most of these can be fixed, and fixing them improves any ads you run too.",
    },
    {
      type: "h2",
      content: "What to Expect",
    },
    {
      type: "p",
      content: "SEO takes time. [Ahrefs' 2025 study](https://ahrefs.com/blog/how-long-does-it-take-to-rank/) of one million new pages found only 1.74% reached Google's top 10 within a year. That covers new pages on any topic, not local service results, but it shows why we avoid promising dates. In our experience, profile, review and listing improvements can show effects sooner than a new page can climb organic rankings, and competitive metros take longer.",
    },
    {
      type: "p",
      content: "We measure success by what matters to your business: calls, quote requests, booked jobs and revenue per job. That includes call tracking, your Google Business Profile performance and a simple \"how did you find us?\" question for every new customer, with AI assistants and Maps as answer choices. We compare channels by cost per booked job, not cost per lead alone. Plans start at $257 a month with no lock-in contract. See our [pricing page](https://www.rizingmetrics.com/pricing).",
    },
    {
      type: "h2",
      content: "Serving Junk Removal Companies Across the USA",
    },
    {
      type: "p",
      content: "We are based in Lexington Park, Maryland, and we work with local businesses in markets across the United States. Whether you serve one metro or several, we plan your service areas, pages and profile around where you actually operate. Learn more about [our work across the USA](https://www.rizingmetrics.com/usa) or [about us](https://www.rizingmetrics.com/about).",
    },
    {
      type: "h2",
      content: "Ready to Get More Junk Removal Leads?",
    },
    {
      type: "p",
      content: "Start by seeing where your business stands today. Our free AI audit reviews your website across AI visibility, on-page SEO, performance, local search and technical factors, with no login required.",
    },
    {
      type: "tip",
      content: "[Run the Free AI Audit](https://www.mygrowthos.ai/) or [talk to Rizing Metrics](https://www.rizingmetrics.com/contact) to see where your junk removal business stands today.",
    },
  ],
  ...articleBodies,
};
