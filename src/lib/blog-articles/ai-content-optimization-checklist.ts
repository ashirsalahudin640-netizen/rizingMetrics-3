import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "When someone asks ChatGPT, Gemini, or Perplexity a question, the tool doesn't read your page the way a person does. It retrieves candidate pages, pulls out the passages that seem to answer the question, and assembles a response. Your page can be accurate, well written, and still get passed over if the answer is buried, vague, or hard to separate from the surrounding text.",
  },
  {
    type: "p",
    content: "That's the problem AI content optimization is meant to solve. It's the practice of structuring and writing pages so that people and AI systems can quickly understand what you're saying and trust it enough to quote it. We use the checklist below on our own pages and on client work. It's built from Google's guidance and the best published research we could find, and we've marked where the evidence is strong and where it's only suggestive.",
  },
  {
    type: "p",
    content: "One thing up front: no formatting pattern guarantees a citation. What the checklist does is remove avoidable obstacles and make good content easier to use.",
  },
  {
    type: "image",
    content: [
      "/images/ai-content-optimization-checklist.png",
      "A writer in a knit sweater taking notes in a notebook beside an open laptop",
      "A well-structured page makes its key answer easy to find, read and quote.",
    ],
  },
  {
    type: "h2",
    content: "What Google Says About Structuring Content for AI",
  },
  {
    type: "p",
    content: "Google's [guide to optimizing for generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide), published in May 2026, is clear on a few points that shape how we apply everything below:",
  },
  {
    type: "ul",
    content: [
      "SEO best practices remain relevant, because Google's generative AI features are rooted in its core ranking and quality systems.",
      "Unique, non-commodity content will likely influence your presence in these features more than any other suggestion in the guide.",
      "You don't need special markup, AI-specific files, or content chunked into fragments for machines.",
    ],
  },
  {
    type: "p",
    content: "That last point matters. When we talk about structure, we mean clear writing for readers, not formatting built to game a system. The research suggests the two overlap heavily: pages that are easy for people to scan are generally easier for retrieval systems to use too. But the order of priority is readers first, then retrieval.",
  },
  {
    type: "h2",
    content: "What the Research Suggests About Citable Content",
  },
  {
    type: "p",
    content: "Several studies have looked at what the pages AI tools cite have in common. They use different methods and datasets, so treat the findings as directional, not as rules.",
  },
  {
    type: "ul",
    content: [
      "Position in the text. Kevin Indig's analysis for Search Engine Journal found that [44.2% of ChatGPT citations came from the first 30% of a page's text](https://www.searchenginejournal.com/the-science-of-how-ai-pays-attention/561306/). The accompanying write-up also cautions that you don't need to force the answer into the first sentence of every paragraph. The practical lesson is to put your key insight early.",
      "Headings that match the question. An AirOps study of 16,851 queries, [covered by Search Engine Land](https://searchengineland.com/chatgpt-citations-ranking-precision-length-study-474538), found that pages earning ChatGPT citations usually ranked well, used headings that closely matched the query, and stayed focused on answering it.",
      "Clean heading hierarchy. In AirOps' [analysis of structuring content for LLMs](https://www.airops.com/report/structuring-content-for-llms), sequential heading structures (H1 then H2 then H3) were nearly three times as likely in ChatGPT-cited content, and 87% of cited pages had a single H1 compared with 64% of Google's page-one results.",
      "Retrieval comes first. AirOps also found that [retrieval rank was the strongest predictor of citation](https://www.airops.com/research/the-fan-out-effect-what-happens-between-a-query-and-a-citation) in ChatGPT, with a top-ranked page far more likely to be cited than one at position ten. In other words, structure helps once you're in the pool, but you still have to be in the pool.",
      "Answer-first, expert, structured pages. [Semrush's study](https://semrush.com/blog/content-optimization-ai-search-study) of what separates cited pages found that content leading with clear answers, showing expertise, and using structured formatting was cited more often, and that promotional tone counted against a page.",
    ],
  },
  {
    type: "p",
    content: "The pattern across these is consistent. Early, direct answers, headings that mirror real questions, a tidy hierarchy, and a focused scope tend to go with citations. It's correlation, not proof of cause, and we wouldn't claim more than that.",
  },
  {
    type: "h2",
    content: "The AI Content Optimization Checklist",
  },
  {
    type: "p",
    content: "We've organized the checklist in the order we'd work through a page.",
  },
  {
    type: "h3",
    content: "Part 1: Start with the question, not the keyword",
  },
  {
    type: "ul",
    content: [
      "Identify the specific question the page answers. Pages that try to answer everything tend to be quoted for nothing. Write down the one question, or the small cluster of closely related questions, the page exists to answer. The AirOps findings above point the same way: tightly focused pages outperformed broad ones.",
      "Collect the real phrasing customers use. Pull questions from sales calls, support emails, reviews, Search Console queries, and People Also Ask boxes. Using the language customers actually use makes it easier for both readers and retrieval systems to match your page to a question. This is the practical core of an effective AI content strategy: plan around questions, then build pages to answer them.",
      "Map related sub-questions. Google's guide explains that AI features can use query fan-out, meaning the system may search several related questions to compose one answer. Cover the natural follow-ups on the page or in closely linked pages. If your page answers \"how much does a roof replacement cost,\" consider whether it also addresses what changes the price, how long it takes, and what the process involves.",
    ],
  },
  {
    type: "h3",
    content: "Part 2: Structure the page for scanning",
  },
  {
    type: "ul",
    content: [
      "Use one H1 and a logical heading hierarchy. One H1 that states the page topic, H2s for major sections, and H3s for subsections beneath them. Don't skip levels or use headings for styling. This helps screen readers, search engines, and AI systems alike.",
      "Write headings that describe or ask. \"Pricing\" tells a reader little. \"How Much Does a Roof Replacement Cost in Baltimore?\" tells them, and any system parsing the page, exactly what the section answers. A question heading, or a clear descriptive one, followed by an answer is the most reliable structure we know of.",
      "Keep sections self-contained. Assume a passage may be lifted out of context. Each section should make sense on its own: name the subject instead of leaning on \"this\" or \"it\" from the previous paragraph, and define terms where you use them. This is writing discipline that also helps human readers who jump to a section from search.",
      "Use short paragraphs. Two to four sentences is a good target. Dense walls of text are hard for readers and harder to extract from.",
      "Use lists and tables where the content is actually a list or a comparison. Steps belong in a numbered list. Comparisons across several criteria belong in a table. Don't force prose into bullets, and don't turn every paragraph into a list. Excess formatting makes pages harder to read.",
    ],
  },
  {
    type: "h3",
    content: "Part 3: Write answers that can be quoted",
  },
  {
    type: "ul",
    content: [
      "Lead with the answer, then explain. Open each major section with a direct, complete answer in one to three sentences, then add context, caveats, and examples. This is the single habit with the strongest support across the research. It's also what readers want.",
    ],
  },
  {
    type: "p",
    content: "For example, a service page might open a section like this: \"A typical water heater replacement takes two to four hours and costs between $X and $Y, depending on tank size, venting, and local code requirements.\" Use your real numbers. The paragraphs that follow explain each factor.",
  },
  {
    type: "ul",
    content: [
      "Put the most important information early on the page. Given that so many citations in Indig's analysis came from the first part of the text, don't make readers or retrieval systems wade through a long preamble. State what the page covers and give the core answer in the opening.",
      "Use definite, specific language. \"Many homeowners may sometimes see higher costs\" says nothing. \"Replacement costs rise when the old unit needs venting changes\" says something. Hedge where the evidence is uncertain, but be precise where you're sure. Vague writing is difficult to quote.",
      "Define key terms in a sentence. When you introduce a concept, define it plainly: \"Answer engine optimization is the practice of structuring content so answer-driven systems can understand and surface it.\" Definitions are easy to quote and useful to beginners.",
      "Keep the tone informative, not promotional. Semrush's analysis associated promotional tone with fewer citations. Even if that's partly an artifact of how pages were scored, it matches what we'd advise anyway: save the sales pitch for the end, and make the body genuinely informative.",
    ],
  },
  {
    type: "h3",
    content: "Part 4: Give the page something worth quoting",
  },
  {
    type: "ul",
    content: [
      "Add original information. This is where we'd spend the most effort. Google's guide stresses unique, non-commodity content: material that goes beyond common knowledge. Real project details, pricing ranges from your own work, results from your own data, and first-hand observations all qualify. A page that merely restates the top five search results gives an AI tool no reason to prefer yours.",
      "Support claims with specific, sourced facts. Where you cite a statistic, name the source, the date, and link to it. If you can't verify a number, leave it out. Accuracy is non-negotiable, and fabricated or unsourced figures damage trust with readers and any system evaluating your page.",
      "Show who wrote it and why they're qualified. Add a byline, a short bio, credentials, and contact information. Link to real author or team pages. This supports the experience and trust signals Google asks sites to demonstrate in its [guidance on helpful, people-first content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content).",
      "Include real examples. A photographed job, a described scenario, or a worked calculation gives readers and AI tools something concrete to hold onto. Label hypothetical examples as hypothetical.",
      "Add images and video where they help. Google's guide notes that its AI features can bring in images and video, and that following its image and video SEO guidance counts as optimizing for these features. Use descriptive file names, accurate alt text, and captions.",
    ],
  },
  {
    type: "h3",
    content: "Part 5: Make the page technically reachable",
  },
  {
    type: "ul",
    content: [
      "Confirm the page is indexable and crawlable. Check for accidental noindex tags and make sure robots.txt, your CDN, and firewall rules aren't blocking legitimate crawlers. Google says a page must be indexed and eligible to appear with a snippet, and that your site must be included in Search generative AI features in Search Console. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) reviews start here.",
      "Keep key content in plain HTML text. Services, prices, hours, and answers hidden inside images, scripts, tabs that don't load without interaction, or widgets may not be read by every crawler. If it matters, make it readable text on the page.",
      "Link the page into your site logically. Use descriptive internal links from related pages so crawlers and readers can find it. Orphaned pages are easy to miss.",
      "Use structured data accurately, and don't expect miracles. Add schema where it matches visible content and serves a purpose, such as Article, Organization, or LocalBusiness. Google says no special markup is required for generative AI features, and structured data isn't a shortcut to a citation. Treat it as a way to help search engines read the page correctly.",
      "Keep the page fast and mobile-friendly. Good page experience supports readers and crawling, though speed alone won't earn a citation.",
    ],
  },
  {
    type: "h3",
    content: "Part 6: Maintain and measure",
  },
  {
    type: "ul",
    content: [
      "Review and update on a schedule. Outdated prices, discontinued services, and old statistics undermine trust. Put your key pages on a review calendar, and update the visible text when facts change.",
      "Test your pages in the AI tools. Ask ChatGPT, Gemini, Perplexity, and Google's AI features the questions your page answers. Record whether you're cited, how you're described, and which competitors appear. Results vary by person, location, and day, so repeat the tests over several weeks and look for patterns.",
      "Track outcomes that matter. Watch Search Console impressions and clicks, referral traffic from AI tools, branded search, and most of all conversions: calls, forms, and booked work. Treat third-party AI visibility scores as estimates.",
    ],
  },
  {
    type: "h2",
    content: "Quick Reference: Structure Elements and Why They Matter",
  },
  {
    type: "table",
    content: [
      ["Element", "What to do", "Why it helps"],
      ["H1", "One, stating the page topic", "Clear hierarchy for readers and parsers"],
      ["H2/H3 headings", "Descriptive or question-based", "Matches how people phrase questions"],
      ["Opening answer", "Direct answer in one to three sentences", "Easy to quote; serves readers who skim"],
      ["Paragraphs", "Short and self-contained", "Passages make sense out of context"],
      ["Tables and lists", "Use for real comparisons and steps", "Clear structure where content has structure"],
      ["Original data and examples", "Add specifics only you can provide", "Differentiates from commodity content"],
      ["Author and sources", "Name them and link to evidence", "Builds trust and verifiability"],
      ["Technical access", "Allow crawling and indexing", "Pages that can't be reached can't be cited"],
    ],
  },
  {
    type: "h2",
    content: "Common Mistakes in AI Content Optimization",
  },
  {
    type: "ul",
    content: [
      "Writing for machines instead of readers. Stilted, over-formatted text hurts the people who become customers. Google says you don't need to write in a special way for AI systems.",
      "Chunking content into fragments. Google's guide says this isn't necessary. Write complete, well-organized pages.",
      "Turning everything into FAQs. Add an FAQ only when the questions are ones customers really ask, and answer them with substance.",
      "Publishing generic AI-written pages. Google's guidance on AI-generated content says the same quality standards and spam policies apply no matter how content is produced. Unedited, commodity text adds nothing.",
      "Creating near-duplicate pages for every query variation. This is the scaled content pattern Google's spam policies warn against.",
      "Chasing special files and hidden markup. Google has said such tactics aren't needed for its AI features. Put the effort into the content.",
      "Ignoring the basics. Retrieval rank still matters. A well-structured page that nobody can find or index won't be quoted.",
      "Expecting guarantees. Nobody controls what an AI tool cites.",
    ],
  },
  {
    type: "h2",
    content: "How This Fits Into a Larger AI Content Strategy",
  },
  {
    type: "p",
    content: "A checklist improves individual pages. A strategy decides which pages to build and why. At Rizing Metrics, we pair page-level optimization with a plan that covers the customer journey, from early questions through comparison to decision, and we explain how in our guide to building a full-funnel AI content strategy. The two work together: strategy tells you what to publish, and the checklist tells you how to make each page useful.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Can Help",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe AI content optimization starts with genuine expertise, presented clearly. Our approach focuses on building pages that answer real customer questions, sit on a technically sound site, and stay accurate over time.",
  },
  {
    type: "p",
    content: "Depending on your needs, we can help with:",
  },
  {
    type: "ul",
    content: [
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) to find crawl, content, and structure problems.",
      "[SEO content services](https://www.rizingmetrics.com/services/seo-content-services) to plan, write, and update pages built around customer questions.",
      "[Answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) and [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) to improve how AI tools understand and describe your business.",
      "[Technical SEO](https://www.rizingmetrics.com/services/technical-seo) to make sure your pages can be crawled, indexed, and read.",
    ],
  },
  {
    type: "p",
    content: "For related reading, see our guides on Google AI Overviews optimization and what llms.txt is and whether you need one.",
  },
  {
    type: "p",
    content: "Want a second set of eyes on your key pages? Try our free AI audit or contact us to talk through where your content stands. We'll tell you plainly what to fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What is AI content optimization?",
    a: "AI content optimization is the practice of structuring and writing pages so that people and AI systems can easily understand, trust, and quote them. It combines clear answers, logical headings, original information, and technical accessibility. No technique guarantees a citation.",
  },
  {
    q: "How do I structure a page so LLMs quote it?",
    a: "Use one H1 and a logical heading hierarchy, write headings that describe or ask, lead each section with a direct answer, keep paragraphs short and self-contained, and add original, sourced information. Make sure the page is indexable and readable as plain text.",
  },
  {
    q: "What is answer engine optimization?",
    a: "Answer engine optimization (AEO) is the practice of organizing content so answer-driven systems, such as AI Overviews, ChatGPT, and Perplexity, can understand and surface it. Google describes optimizing for its generative AI features as still being SEO, so the two overlap heavily.",
  },
  {
    q: "Does answer-first writing really help?",
    a: "Research suggests it correlates with citations. Kevin Indig's analysis found 44.2% of ChatGPT citations came from the first 30% of text, and Semrush found pages leading with clear answers were cited more often. It also helps readers, which is reason enough to do it.",
  },
  {
    q: "Should I break my content into small chunks for AI?",
    a: "No. Google's guide says content doesn't need to be chunked into fragments for AI systems. Write complete pages for your audience, with clear sections and self-contained paragraphs.",
  },
  {
    q: "Do headings affect whether AI tools cite my page?",
    a: "They appear to. AirOps found sequential heading structures were nearly three times as likely in ChatGPT-cited content, and headings that closely matched the query were common on cited pages. Clear headings also help readers and search engines.",
  },
  {
    q: "Does schema markup help AI tools quote my content?",
    a: "Google says no special schema is needed for its generative AI features. Structured data is still useful when it accurately matches visible content, because it helps search engines read the page. Don't expect it to earn citations by itself.",
  },
  {
    q: "Should I add an FAQ section to every page?",
    a: "No. Add FAQs when they answer questions customers genuinely ask, and give each a substantive answer. Unnecessary FAQs add clutter without value.",
  },
  {
    q: "Can I use AI to write content that AI tools will cite?",
    a: "You can use AI tools to help, but Google says its quality standards and spam policies apply either way. Add real expertise, fact-check everything, and have a person edit. Generic output rarely offers anything worth quoting.",
  },
  {
    q: "How often should I update pages?",
    a: "Review your key pages on a regular schedule, and update them whenever prices, services, hours, or facts change. Freshness means accuracy, not rewording content to look new.",
  },
  {
    q: "How do I know if AI tools are quoting my pages?",
    a: "Ask the AI tools the questions your pages answer and record the results over time. Combine that with Search Console data, AI referral traffic in your analytics, and conversion tracking. AI visibility tools add sampled estimates, not exact counts.",
  },
  {
    q: "Can an SEO agency help with AI content optimization?",
    a: "An agency can improve the foundations: content planning, page structure, technical health, and authority. It can't guarantee that any AI tool will quote you, and you should be cautious of anyone who promises it.",
  },
];
