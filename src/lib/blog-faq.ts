// Post-level FAQs, keyed by slug.
//
// These render visibly at the end of the article AND emit FAQPage schema from
// blog/[slug]/page.tsx. Both read from this file, so the two cannot drift —
// schema without matching on-page content violates Google's structured data
// guidelines.
//
// Answers are written to stand alone when quoted. That is what an answer engine
// lifts, and it is why each one opens with the answer rather than a preamble.

export interface PostFaq {
  q: string;
  a: string;
}

import { articleFaqs } from "@/lib/blog-articles";

export const postFaqs: Record<string, PostFaq[]> = {
  "how-to-get-recommended-by-ai-search-engines": [
    {
      q: "How do I get recommended by AI search engines?",
      a: "Make sure AI crawlers can access your site, publish original content with real substance, build consistent third-party evidence like reviews, mentions and listings, and keep your business data accurate. No one can guarantee a recommendation.",
    },
    {
      q: "Is optimizing for AI search different from SEO?",
      a: "For Google, no. Its May 2026 guide says optimizing for generative AI search is still SEO. Other platforms like ChatGPT may weigh signals differently, so a presence beyond your own site matters too.",
    },
    {
      q: "Do I need an llms.txt file?",
      a: "Google says you don't need llms.txt or other special machine-readable files to appear in its generative AI features. We wouldn't make it a priority.",
    },
    {
      q: "Should I block or allow AI crawlers?",
      a: "It depends on your goals. Search crawlers like OAI-SearchBot and Claude-SearchBot affect whether you can appear in those platforms' answers. Training crawlers like GPTBot and ClaudeBot are separate, so you can allow search access while opting out of training.",
    },
    {
      q: "Does schema markup help AI recommend my business?",
      a: "Google says structured data isn't required for generative AI features and there is no special markup for them. It still helps with rich results and clarity, so keep it accurate.",
    },
    {
      q: "Do reviews matter for AI recommendations?",
      a: "They matter for customers, and the review platforms and Google Business Profile are heavily cited sources in local AI answers, according to BrightLocal's research. Collect real, recent reviews on Google and the platforms your customers use.",
    },
    {
      q: "Do I need to rank in Google's top 10 to be cited?",
      a: "Not always. Ahrefs found only about 12% of AI-cited URLs ranked in Google's top 10 on average. Google's own AI Overviews have leaned more on top results, so ranking still helps.",
    },
    {
      q: "How long does it take to get recommended by AI?",
      a: "There's no fixed timeline. Access fixes can take effect within days (OpenAI says about 24 hours for robots.txt changes). Content, reviews and mentions typically take months to build.",
    },
    {
      q: "Can local businesses get recommended by AI search engines?",
      a: "Yes. A complete Google Business Profile, consistent listings, recent reviews and location-specific content are the main levers, and BrightLocal found Google Business Profile was the most-cited local source.",
    },
    {
      q: "How can I track my AI visibility?",
      a: "Use Search Console, GA4 referrals from AI assistants, server logs and lead tracking. Add a monthly manual check of 15 to 25 prompts across platforms. Treat prompt-tracking tools as estimates.",
    },
    {
      q: "Can anyone guarantee AI recommendations?",
      a: "No. Google's own guidance on hiring an SEO warns against anyone guaranteeing rankings or claiming a special relationship with Google, and the same skepticism applies to AI.",
    },
    {
      q: "Where should I start?",
      a: "Check that your key pages are indexed and accessible to search crawlers, then fix your Google Business Profile and listings. Those steps are quick and create the foundation for everything else.",
    },
  ],
  "how-to-hire-an-seo-agency": [
    {
      q: "How do I choose an SEO agency?",
      a: "Compare two or three agencies using the same written questions about scope, measurement, expected timeline, references, link building, AI use, account ownership, communication and contract terms. Prefer the one that answers plainly and avoids guarantees.",
    },
    {
      q: "How much does an SEO agency cost?",
      a: "It varies by market and scope. Ahrefs' survey of 439 providers found agency retainers averaging about $3,209 a month, with $501 to $2,000 the most common band. Backlinko's survey puts the typical range at $1,000 to $2,500. See our pricing page for ours.",
    },
    {
      q: "What questions should I ask an SEO company before hiring?",
      a: "Ask what they'll do each month, whether they guarantee results, how they measure success, what timeline to expect, who they've worked with, how they build links, how they use AI, who owns the accounts, who does the work, what it costs and what happens if you leave.",
    },
    {
      q: "How long does SEO take to show results?",
      a: "There's no fixed timeline. Ahrefs found only 1.74% of new pages reached Google's top 10 within a year. Local profile and listing fixes can show effects sooner, but competitive markets take longer. Be wary of anyone promising results by a set date.",
    },
    {
      q: "Can anyone guarantee first-page rankings?",
      a: "No. Google says no one can guarantee a #1 ranking and warns against SEOs claiming a special relationship with Google or offering \"priority submit.\"",
    },
    {
      q: "What access should I give an SEO agency?",
      a: "Early on, during an audit, Google advises read-only access to Search Console. Once you've hired them, give the access they need to do the work, but keep your accounts in your own name and ask them to document every change.",
    },
    {
      q: "Should I sign a long-term SEO contract?",
      a: "Look closely at minimum terms, notice periods and what you keep if you leave. SEO needs months to work, so some commitment is normal, but you should have a clear review point and a way out. Have a professional review the contract.",
    },
    {
      q: "What are the red flags of a bad SEO agency?",
      a: "Guaranteed rankings, secrecy about methods, link packages or bulk directory submissions, accounts held in the agency's name, reports without lead data, unsolicited cold emails and prices far below the market.",
    },
    {
      q: "Is it worth hiring an SEO agency for a small local business?",
      a: "Sometimes. Google says small local businesses can do much of the work themselves. An agency helps when you need technical fixes, service pages, content and authority building, and tracking, and don't have the time or skills in-house.",
    },
    {
      q: "How do I know if my SEO agency is doing a good job?",
      a: "Look for clear reports tied to calls, leads and booked jobs, a change log of the work done, regular communication and progress against the milestones you agreed. Judge the first months on work delivered, then on results.",
    },
    {
      q: "What's the difference between an SEO agency, a consultant and a freelancer?",
      a: "Agencies offer a team across technical, content and authority work. Consultants usually advise and direct. Freelancers often handle specific tasks. In Ahrefs' survey, average monthly retainers were about $3,209 for agencies, $3,250 for consultants and $1,348 for freelancers, but quality and scope matter more than the label.",
    },
    {
      q: "What should I do if I think an SEO deceived me?",
      a: "Google's guidance says that in the United States, the Federal Trade Commission handles complaints about deceptive or unfair business practices, which you can file on the FTC website or by calling 1-877-FTC-HELP.",
    },
  ],
  "seo-vs-ppc-for-local-businesses": [
    {
      q: "Is SEO or PPC better for local businesses?",
      a: "Neither is better in every case. PPC is faster, SEO builds longer-lasting visibility, and many local businesses do best using paid ads for early leads while organic work builds.",
    },
    {
      q: "Which delivers leads faster, SEO or PPC?",
      a: "PPC. Ads can produce calls within days of launching. Ahrefs' 2025 study found only 1.74% of new pages reached Google's top 10 within a year, so SEO typically takes months.",
    },
    {
      q: "How long does local SEO take?",
      a: "There is no fixed timeline. Profile and listing fixes can show effects sooner than new pages climbing the rankings, but competitive markets take longer. Be wary of anyone promising results by a set date.",
    },
    {
      q: "How much does PPC cost for a local business?",
      a: "It depends on your industry and market. WordStream's 2026 benchmarks report a median cost per click of $5.42 and cost per lead of $66.69 across industries, ranging from $29.96 per lead in automotive repair to $131.63 in legal services.",
    },
    {
      q: "Are Google Local Services Ads worth it?",
      a: "They can be, for eligible service businesses. Google says you pay for valid leads rather than clicks, which can suit trades and services where phone calls drive revenue. Costs vary by category and location, and you need to answer calls quickly.",
    },
    {
      q: "Does SEO cost less than PPC over time?",
      a: "It can, because ranking pages and profiles can generate leads without per-click charges. But SEO results aren't guaranteed, and your market's competition matters. Compare cost per booked job, not just monthly spend.",
    },
    {
      q: "What happens when I stop paying for PPC?",
      a: "Your ads stop showing, and the leads from them stop. SEO work can keep producing results after you stop paying, though rankings can decline without upkeep.",
    },
    {
      q: "Should a new business start with SEO or PPC?",
      a: "Many start with a mix. Ads can bring early calls while you build reviews, a verified profile, and accurate listings, which give SEO a base to grow from.",
    },
    {
      q: "Do AI search results affect SEO and PPC?",
      a: "Yes. Pew's research found fewer clicks on traditional results when an AI summary appeared, and Google is adding ad formats to its AI features. A strong, accurate Google Business Profile helps in both organic and AI-driven discovery.",
    },
    {
      q: "How do I know which channel is working?",
      a: "Track calls, forms, and bookings by source, and compare cost per booked job. Use call tracking, Business Profile insights, and \"how did you find us?\" questions.",
    },
    {
      q: "Can I do both SEO and PPC?",
      a: "Yes, and many local businesses should. Fix your profile and website first, use ads for early leads, learn from the ad data, and shift budget as organic results grow.",
    },
  ],
  "google-business-profile-posts-and-updates": [
    {
      q: "What are Google Business Profile posts?",
      a: "They are short updates, offers and events that a verified business publishes to its profile. Customers see them on Search and Maps.",
    },
    {
      q: "How often should I post on my Google Business Profile?",
      a: "Google doesn't set a frequency. We suggest one post a month for businesses with little news, two to four a month for most local service businesses, and weekly only when you have real offers or events.",
    },
    {
      q: "Do Google Business Profile posts help local rankings?",
      a: "No source we reviewed shows that posts directly improve rankings. A controlled test found no measurable effect, and expert surveys rank post factors low. One large dataset shows a modest correlation, which doesn't prove cause.",
    },
    {
      q: "What should I post on my Google Business Profile?",
      a: "Real information: dated offers, finished jobs with original photos, new services, seasonal reminders, short answers to common questions and genuine events.",
    },
    {
      q: "How long do Google Business Profile posts last?",
      a: "Google says posts older than six months are archived unless a date range is set. Offers and events follow the dates you enter.",
    },
    {
      q: "Can I schedule Google Business Profile posts?",
      a: "Yes. You can schedule a post for later, make it repeat weekly, monthly or on a custom schedule, and publish it to multiple profiles.",
    },
    {
      q: "Why was my post not approved?",
      a: "Google reviews posts against its content policy. Common causes are phone numbers in the description, regulated-product content, low-quality or misleading content and untrusted links.",
    },
    {
      q: "Should I put keywords in my posts?",
      a: "Write naturally. Keyword stuffing in posts is flagged as a negative factor in Whitespark's 2026 survey, and keywords add little benefit.",
    },
    {
      q: "Do posts affect AI search visibility?",
      a: "We haven't seen credible evidence that they do. Accurate profile information, consistent listings and clear website content are better-supported foundations.",
    },
    {
      q: "Can an SEO agency manage my Google Business Profile?",
      a: "Yes. An agency can audit your profile, align it with your website and local strategy, plan posts and track results. See our Google Business Profile Optimization service or contact us.",
    },
  ],
  "seo-for-contractors-and-home-service-businesses": [
    {
      q: "What is SEO for contractors?",
      a: "It is the work of helping a contracting or home service business appear when local customers search, in Google Maps, the local pack, organic results and increasingly AI answers. It combines your Google Business Profile, service pages, reviews and website.",
    },
    {
      q: "How long does SEO take for a contractor?",
      a: "There's no fixed timeline. Profile and listing fixes can show effects sooner than new pages climbing the rankings, and competitive metro markets take longer. Ahrefs found only 1.74% of new pages reached Google's top 10 within a year, so be wary of promises.",
    },
    {
      q: "Should I start with SEO or ads?",
      a: "It depends on how fast you need leads. Ads and Local Services Ads can produce calls within days but stop when you stop paying. SEO builds visibility over months. Many contractors do best fixing their profile and website first, then using ads for early leads while organic grows.",
    },
    {
      q: "How much does SEO cost for a home service business?",
      a: "Pricing depends on your market, competition and scope. SEO typically costs a monthly fee for work, not per click or lead. See our pricing page or contact us for a quote based on your situation.",
    },
    {
      q: "Do I need a page for every city I serve?",
      a: "Only for places you genuinely serve and can write something specific about, such as local projects, conditions and reviews. Google's spam policies warn against near-duplicate pages aimed at cities that funnel users to one page.",
    },
    {
      q: "Should I hide my address on Google Business Profile?",
      a: "If you travel to customers and don't serve them at your address, Google says to remove the address and set a service area. If customers visit your location, you can show it.",
    },
    {
      q: "How many reviews does a contractor need?",
      a: "There is no magic number. BrightLocal's 2026 survey found 47% of consumers won't use a business with fewer than 20 reviews, and 74% only care about reviews from the last three months. Aim for a steady stream of recent, genuine reviews.",
    },
    {
      q: "Which matters more, my Google Business Profile or my website?",
      a: "Both. Whitespark's expert survey shows Google Business Profile signals leading for local pack rankings, while website signals lead for organic results. Customers also visit your site after reading reviews.",
    },
    {
      q: "Are Local Services Ads worth it?",
      a: "They can be for eligible trades. Google says you pay for valid leads rather than clicks, but results depend on your market, reviews and how quickly you answer. Google is also moving these campaigns into Google Ads as pay-per-lead Performance Max campaigns.",
    },
    {
      q: "Can a small contractor outrank bigger competitors?",
      a: "Often in specific services and neighborhoods, yes. Specific service pages, strong recent reviews and an accurate profile can compete well locally, but no one can guarantee a ranking.",
    },
    {
      q: "Does AI search matter for contractors?",
      a: "Increasingly. BrightLocal's 2026 survey found AI tools rose from 6% to 45% of local recommendation sources in a year. Accurate listings, reviews and clear website content support visibility, and nothing guarantees an AI recommendation.",
    },
    {
      q: "Can I do contractor SEO myself, or should I hire an agency?",
      a: "You can handle the basics yourself, like claiming your profile, asking for reviews and fixing your hours. An agency helps when you need service pages, technical fixes, local authority building and tracking. See our Local SEO service or contact us.",
    },
  ],
  "local-seo-cost": [
    {
      q: "How much does local SEO cost per month?",
      a: "Most small businesses pay roughly $500 to $3,000 per month, with many around $1,000 to $1,500. Ahrefs' survey put the average local SEO retainer at about $1,557, and WebFX's survey reports retainers from $501 to $3,000.",
    },
    {
      q: "Is local SEO a one-time or monthly cost?",
      a: "Either. A one-time project, such as an audit or profile setup, typically runs $500 to $5,000 in WebFX's survey. Ongoing work, which most businesses need because rankings and reviews keep changing, is usually a monthly retainer.",
    },
    {
      q: "Why do local SEO prices vary so much?",
      a: "Competition, number of locations, number of services, your starting condition, and who you hire all change the workload. A small-town business with a clean profile needs far less than a multi-location company in a crowded metro.",
    },
    {
      q: "How much should a small business spend on local SEO?",
      a: "It depends on what a customer is worth to you. WebFX found most businesses spend 1% to 10% of their marketing budget on local SEO. Start by working out how many extra customers would make a given cost worthwhile.",
    },
    {
      q: "Is cheap local SEO worth it?",
      a: "Sometimes, for narrow tasks like profile cleanup or listing fixes. Be cautious of very low monthly prices promising full service, since real work takes time. Ask exactly what's included.",
    },
    {
      q: "What's included in a local SEO package?",
      a: "Commonly Google Business Profile management, citation and listing management, review monitoring, on-page optimization for local terms, and reporting. Higher tiers add content, link building, and call tracking.",
    },
    {
      q: "How long does local SEO take to work?",
      a: "There's no universal timeline. Simple fixes can show effects in weeks, while review growth, content, and authority take months. Be wary of fixed-date ranking promises.",
    },
    {
      q: "Can I do local SEO myself?",
      a: "Yes, for the basics: claiming your profile, keeping information consistent, asking for reviews, and writing useful service pages. The tradeoff is time, consistency, and the expertise needed in competitive markets.",
    },
    {
      q: "Does local SEO help with AI search results?",
      a: "It helps. Business profiles, listings, and reviews are among the sources AI tools draw on. BrightLocal's 2026 study found Google Business Profile was the top cited source for Google's AI features. No tactic guarantees a recommendation.",
    },
    {
      q: "How do I know if a local SEO quote is fair?",
      a: "Compare it against the survey ranges above, ask for specific deliverables and reporting, and watch for red flags like guaranteed rankings or vague scope. An audit first can show what you actually need.",
    },
  ],
  "what-is-llms-txt": [
    {
      q: "What is llms.txt?",
      a: "llms.txt is a proposed Markdown file placed at a website's root that summarizes the site and links to its key pages for AI tools. Jeremy Howard proposed it in 2024. It controls nothing and blocks nothing.",
    },
    {
      q: "Does llms.txt help SEO?",
      a: "No evidence says it does. Google says its Search systems don't need such files and that adding one neither helps nor hurts. An SE Ranking study of about 300,000 domains found no measurable effect on AI citations.",
    },
    {
      q: "Does llms.txt help me appear in ChatGPT, Perplexity, or Google AI Overviews?",
      a: "There's no confirmation that it does. Ahrefs' 2026 analysis found 97% of files received zero requests, and AI retrieval bots made up only about 1% of requests. No AI bot requested files that didn't exist.",
    },
    {
      q: "Is llms.txt the same as robots.txt?",
      a: "No. robots.txt tells crawlers which areas they may access. llms.txt is an optional summary file for AI tools. It can't allow or block anything.",
    },
    {
      q: "Do I need an llms.txt file?",
      a: "Most business websites don't. It makes more sense for developer documentation, APIs, and software tools, where coding agents are a real audience.",
    },
    {
      q: "Can an llms.txt file hurt my website?",
      a: "It's unlikely to affect rankings, but it carries risks. A stale file spreads outdated information, and security researchers have probed these files for prompt injection. Keep it accurate and tightly controlled.",
    },
    {
      q: "What should I put in an llms.txt file?",
      a: "A clear title, a short factual description of your business, and links to your most important live pages with brief descriptions. Avoid promotional claims and instruction-like text.",
    },
    {
      q: "What is llms-full.txt?",
      a: "A companion file some sites use to put the full text of their documentation in one place. It's even less standardized than llms.txt, and the same cautions apply.",
    },
    {
      q: "Do AI crawlers respect robots.txt?",
      a: "Mostly, with exceptions. Perplexity says PerplexityBot follows it, while Perplexity-User generally ignores it for user-initiated fetches. Check each platform's documentation before assuming.",
    },
    {
      q: "What should I do instead to improve AI search visibility?",
      a: "Make sure crawlers can reach your site, publish original and useful content, keep business information consistent everywhere, earn reviews and credible mentions, and measure results. These are the same fundamentals that drive strong organic search visibility.",
    },
    {
      q: "Can an SEO agency help with AI search visibility?",
      a: "An agency can strengthen the foundations: technical health, content, local signals, and authority. No one can guarantee AI citations, and you should be skeptical of anyone who promises them.",
    },
  ],
  "how-to-rank-in-perplexity-and-gemini": [
    {
      q: "Can a local business really rank in Perplexity and Gemini?",
      a: "Yes, in the sense of being cited or recommended. Neither platform publishes rankings, and results vary by question, location, and user. Your goal is to be accurately described and named, not to hold a fixed position.",
    },
    {
      q: "How does Perplexity choose which sources to cite?",
      a: "Perplexity hasn't published its selection criteria. Its documentation says PerplexityBot surfaces and links websites in results, and Perplexity-User fetches pages in response to questions. Yext's research found a mix of official websites and directories.",
    },
    {
      q: "Do I need to allow PerplexityBot?",
      a: "If you want to be eligible for Perplexity search results, Perplexity recommends allowing it in robots.txt and permitting its published IP ranges. Perplexity says it is not used to train foundation models.",
    },
    {
      q: "How does Gemini decide which local businesses to recommend?",
      a: "Google hasn't published this for the Gemini app. Google says Ask Maps draws on its places database and contributor reviews, and industry analyses describe Gemini as grounded in Google's index. A complete, accurate Google Business Profile is the safest bet.",
    },
    {
      q: "Is optimizing for Gemini different from regular local SEO?",
      a: "Mostly no. Gemini relies on Google-owned data, so strong local SEO fundamentals carry over. The main addition is checking how Gemini describes you and fixing inaccuracies at their source.",
    },
    {
      q: "Does schema markup or llms.txt help?",
      a: "Google says no special markup or llms.txt is needed for its AI features in Search. In Insites' study of 10,000 businesses, structured data and llms.txt showed no meaningful correlation with AI visibility. Use structured data where it serves rich results, and don't expect it to earn citations.",
    },
    {
      q: "How important are reviews?",
      a: "They appear to matter a lot. Insites found businesses visible to AI averaged 133 Google reviews versus 11 for invisible ones, though correlation isn't causation. Reviews that mention specific services and locations give AI more context.",
    },
    {
      q: "How long does it take to see results?",
      a: "There is no reliable timeline. Fixing crawl access and listing errors can show effects in weeks, while review volume and authority build over months. Expect gradual improvement, and track it.",
    },
    {
      q: "How can I track whether I'm appearing?",
      a: "Check analytics for perplexity.ai referrals, monitor Business Profile performance, and run regular manual prompt tests from your service area. AI visibility tools can add sampled estimates, but they aren't exact.",
    },
    {
      q: "Do I need separate strategies for each AI platform?",
      a: "Not entirely. Accurate business data, strong reviews, and useful local content help everywhere. Yext found the engines differ in emphasis, so monitor each one rather than assuming results transfer.",
    },
    {
      q: "Can an SEO agency help?",
      a: "An agency can fix the foundations: crawl access, listings, profile quality, content, and authority. It cannot guarantee citations, and you should be skeptical of anyone who says it can.",
    },
  ],
  "google-ai-overviews-optimization": [
    {
      q: "What is Google AI Overviews optimization?",
      a: "It is the work of making your website and business information easy for Google to find, understand, and trust, so your pages are eligible to be linked in AI-generated answers. Google says this is still SEO, grounded in its core ranking and quality systems.",
    },
    {
      q: "How can my business appear in Google AI Overviews?",
      a: "Make sure your pages are indexed and eligible to show with a snippet, your site is included in Search generative AI features in Search Console, and your content is original and genuinely useful. No tactic guarantees inclusion.",
    },
    {
      q: "Does traditional SEO help with Google AI Overviews?",
      a: "Yes. Google states that SEO best practices remain relevant because these features rely on its core ranking systems and Search index.",
    },
    {
      q: "How do I get my website cited in Google's AI-generated answers?",
      a: "Publish non-commodity content based on real experience, answer specific questions clearly, cover related subtopics, keep technical SEO healthy, and build genuine external reputation. Google decides what to cite, so nobody can promise a citation.",
    },
    {
      q: "Does Google AI Overviews use websites that rank organically?",
      a: "Often, but not only. Ahrefs found 76% of cited pages ranked in the top 10 in a July 2025 study, and 38% in a larger March 2026 study (with a changed methodology). Fan-out queries mean pages can be cited without ranking for your exact keyword.",
    },
    {
      q: "How long does it take to improve AI search visibility?",
      a: "There is no reliable timeline. Google says indexing and serving aren't guaranteed even when a page meets every requirement. Technical fixes can be picked up in days or weeks, while authority and content depth take longer. We'd plan in months and measure steadily.",
    },
    {
      q: "Is GEO different from traditional SEO?",
      a: "Google says that for its own AI features, optimizing for generative AI search is still SEO. GEO is a useful label for broader AI visibility work, such as brand mentions and other AI assistants, but the fundamentals overlap heavily.",
    },
    {
      q: "Does schema markup help with Google AI Overviews?",
      a: "Google says structured data isn't required and that there is no special schema for generative AI search. It still recommends structured data where it helps with rich results, so use it accurately and for those purposes.",
    },
    {
      q: "Can local businesses appear in Google AI Overviews?",
      a: "Yes. Google says Business Profiles can help local businesses be visible in AI responses. BrightLocal's 2026 study found Google Business Profile was the leading cited source for Google's AI features, with business websites also cited widely.",
    },
    {
      q: "How can I track my website's AI Overview visibility?",
      a: "Use the Generative AI performance report in Search Console, plus standard Search Console and analytics data. Third-party AI citation trackers can add directional insight, but their data is sampled or estimated.",
    },
    {
      q: "Does publishing AI-generated content affect AI search visibility?",
      a: "Using AI tools isn't prohibited, but Google's standards and spam policies apply either way. Generic content adds little value, and mass-produced pages risk violating its scaled content abuse policy. Human expertise and editing make the difference.",
    },
    {
      q: "Can an SEO agency help improve Google AI Overviews visibility?",
      a: "A good agency can improve the foundations that influence visibility: technical health, content quality, local signals, and authority. It cannot guarantee an AI citation, and Google advises evaluating third-party advice against its official guidance.",
    },
  ],
  "ai-visibility-metrics": [
    {
      q: "What are the most important AI SEO metrics?",
      a: "Mention rate, share of voice and accuracy are the core three: how often AI answers name you, how that compares with competitors, and whether they describe you correctly. Add citation rate and cited-source pages to see where answers come from, and AI referral traffic in GA4 plus branded search in Search Console to connect visibility to outcomes.",
    },
    {
      q: "Can Google Search Console show AI Overviews or AI Mode traffic?",
      a: "Not separately. Google's documentation says traffic from AI features such as AI Overviews and AI Mode is included in Search Console's overall Web search type data. You can see total clicks and impressions, and branded query trends, but you cannot filter to AI Mode alone.",
    },
    {
      q: "How do you measure GEO success?",
      a: "Run a fixed set of customer prompts several times a month across ChatGPT, Gemini, Perplexity and Google's AI features, and track mention rate, share of voice, accuracy and cited sources. Then check whether AI referral sessions, branded searches and leads that name an AI tool rise in the months that follow. Success is the whole chain moving, not one screenshot.",
    },
  ],
  "ai-share-of-voice": [
    {
      q: "How do you calculate AI share of voice?",
      a: "Run a fixed set of prompts several times on each AI platform, count every mention of your brand and a fixed set of competitors, and divide your mentions by the total. A weighted version scores recommendations and citations higher than plain mentions. Keep the prompts, competitors and scoring the same each round so results are comparable.",
    },
    {
      q: "What is a good AI share of voice?",
      a: "There is no universal benchmark, because it depends on how many competitors you track and how crowded your market is. The useful comparisons are against your largest competitor in the same prompt set and against your own share last quarter. Holding a rising share on recommendation prompts matters more than any absolute number.",
    },
    {
      q: "How is AI share of voice different from SEO share of voice?",
      a: "SEO share of voice measures your share of search visibility across a keyword set, based on rankings and estimated clicks. AI share of voice measures your share of brand mentions inside AI-generated answers across a prompt set. They often differ, because AI answers lean on third-party sources such as directories and articles as well as ranking pages.",
    },
  ],
  "ai-seo-roi": [
    {
      q: "How do you measure ROI from SEO and AI search?",
      a: "Combine tracked revenue from organic and AI referral sessions in GA4 with inferred influence from \"how did you hear about us\" answers, branded search lift and call tracking. Calculate ROI on gross profit rather than revenue, and show a conservative tracked-only figure next to one that includes reported influence.",
    },
    {
      q: "Why does AI SEO look weak in last-click reports?",
      a: "Because many AI answers are read without a click. A buyer who finds you in ChatGPT often searches your name later or visits directly, so analytics credits branded search or direct traffic. Some AI app clicks also arrive without referrer data. Self-reported source questions are the most direct way to see that influence.",
    },
    {
      q: "How long does AI SEO take to pay off?",
      a: "Leading indicators such as accuracy, cited sources and mention rate usually move within one to three months. Leads and revenue take longer, and a fair ROI judgment needs six to twelve months of data, more for businesses with long sales cycles. Answers that search the live web respond fastest.",
    },
  ],
  "people-also-ask-optimization": [
    {
      q: "How do you get into the People Also Ask box?",
      a: "Rank well for the related question, put that question in a heading worded the way Google shows it, and answer it in the first sentence beneath, in roughly 40 to 60 words that make sense on their own. Google's documentation says featured snippets can appear within People Also Ask, so the same extraction rules apply.",
    },
    {
      q: "Does FAQ schema help with People Also Ask?",
      a: "There is no evidence that it does. Google says markup cannot make a page a featured snippet, which is what a PAA answer is. FAQ schema powered a separate rich result, which Google limited to authoritative government and health sites in 2023 and stopped showing from May 7, 2026.",
    },
    {
      q: "How long should a People Also Ask answer be?",
      a: "Roughly 40 to 60 words for the core answer, with the answer itself in the first sentence. Use a real list for steps and a real table for comparisons. Add more detail underneath for readers who want it, but keep the opening answer complete on its own.",
    },
  ],
  "featured-snippets-vs-ai-overviews": [
    {
      q: "What is the difference between a featured snippet and an AI Overview?",
      a: "A featured snippet is a passage lifted from one ranking page and shown above the results with a link to it. An AI Overview is a summary Google's model writes for the query, drawing on several pages and listing supporting links. One quotes a single source, the other synthesizes many.",
    },
    {
      q: "Do you need special optimization for AI Overviews?",
      a: "No. Google says there are no additional requirements or special optimizations to appear in AI Overviews, and no special schema is needed. A page must be indexed and eligible to show with a snippet. Clear, self-contained answers that cover follow-up questions help with both AI Overviews and featured snippets.",
    },
    {
      q: "Do AI Overviews reduce clicks?",
      a: "Published studies say they do on informational searches. Pew Research Center found users clicked a traditional result on 8% of visits with an AI summary versus 15% without. Ahrefs found a 58% lower click rate for the top result where an AI Overview appeared. Google disputes the Pew methodology.",
    },
  ],
  "local-citations": [
    {
      q: "What is the difference between a citation and a backlink?",
      a: "A citation is a mention of your business name, address and phone number, with or without a link. A backlink is a link from another site to yours, with or without your address. Many directory listings are both, but a citation helps confirm who and where you are, while a backlink passes authority to your website.",
    },
    {
      q: "Are paid citation services worth it?",
      a: "They can save time, especially for businesses with several locations, if they focus on the core platforms, aggregators and relevant directories. Avoid packages that promise hundreds of listings on obscure sites, and make sure your Google, Apple and Bing listings are owned under your own accounts.",
    },
    {
      q: "How long do local citations take to work?",
      a: "Core listings such as Apple Business Connect and Bing Places usually go live within days to a few weeks of verification. Changes sent through data aggregators can take several weeks to reach every directory they supply. The effect on rankings is gradual and works alongside your profile, reviews and website.",
    },
  ],
  "content-audit": [
    {
      q: "How long does a content audit take?",
      a: "For a site with up to a few hundred pages, building the inventory and making decisions usually takes a few days. Carrying out the updates, merges and redirects takes longer, often weeks, because rewriting pages is the slow part.",
    },
    {
      q: "Does deleting content help SEO?",
      a: "Sometimes. Removing pages with no traffic, no links and no purpose can help Google focus on your useful pages. Merging overlapping pages into one stronger page usually helps more than deleting. Always redirect removed pages that have links or traffic to the most relevant current page.",
    },
    {
      q: "What tools do you need for a content audit?",
      a: "Google Search Console and your analytics tool provide most of the data. A crawler such as Screaming Frog builds the page inventory, and a backlink tool shows which pages have links. A spreadsheet ties it all together.",
    },
  ],
  "how-to-do-an-seo-audit": [
    {
      q: "Can I do an SEO audit myself?",
      a: "Yes. With Google Search Console, your analytics, a free crawler and PageSpeed Insights, a small business can find most important problems in a day or two by following a set order. A professional audit adds judgment about which problems matter and deeper checks on content, links and competitors.",
    },
    {
      q: "What is the most important part of an SEO audit?",
      a: "Checking that your key pages can be crawled and indexed. If Google cannot reach or store the pages that bring you business, nothing else in the audit can help them. That is why the audit starts in Search Console and treats indexing problems as the top priority.",
    },
    {
      q: "How often should you do an SEO audit?",
      a: "A full audit once a year suits most small business sites, plus one before any redesign or migration. Between audits, a monthly look at Search Console catches indexing errors and traffic drops as they happen.",
    },
  ],
  "b2b-seo": [
    {
      q: "Is SEO worth it for B2B companies?",
      a: "Usually, yes. B2B buyers research online before contacting vendors, and a single customer is often worth a lot, so even a few qualified leads a month from search can justify the investment. The key is targeting high-intent keywords and measuring pipeline rather than traffic.",
    },
    {
      q: "What keywords should a B2B company target?",
      a: "Start with bottom-of-funnel terms: your services or category, comparisons with competitors, alternatives to competitors, pricing, integrations and specific use cases. These have lower search volume than broad terms but far higher intent. Then add guides answering the problems your buyers research earlier.",
    },
    {
      q: "How is B2B SEO measured?",
      a: "By demo requests, consultations and qualified leads from organic search, and ultimately by pipeline and revenue tracked in your CRM. Traffic and rankings are leading indicators. Adding a \"how did you hear about us\" field also captures buyers who found you through AI tools or word of mouth.",
    },
  ],
  "on-page-seo-checklist": [
    {
      q: "What is the most important on-page SEO factor?",
      a: "Matching search intent. A page that is the wrong type for what searchers want, such as a sales page where Google shows guides, will struggle no matter how well its title and headings are optimized. Check what currently ranks before changing anything else.",
    },
    {
      q: "How many times should a keyword appear on a page?",
      a: "There is no target number. Use the main keyword in the title, the main heading and the first paragraph, then write naturally. Covering the related subtopics a reader expects matters far more than repeating the exact phrase.",
    },
    {
      q: "What is the difference between on-page and technical SEO?",
      a: "Technical SEO makes sure search engines can crawl, render and index your site, and covers things like redirects, speed and sitemaps. On-page SEO covers what is on each page: its content, title, headings, internal links, images and structured data.",
    },
  ],
  "chatgpt-seo": [
    {
      q: "Does blocking GPTBot remove my site from ChatGPT?",
      a: "No. GPTBot crawls content for training OpenAI's models. ChatGPT search uses a different crawler, OAI-SearchBot. You can block GPTBot to opt out of training and still allow OAI-SearchBot so your pages can appear in ChatGPT search answers.",
    },
    {
      q: "Can you pay to appear in ChatGPT answers?",
      a: "Not through OpenAI for organic answers. Being named depends on what ChatGPT finds on your site and on other sources. Be wary of services selling guaranteed placement in lists presented as independent, which can damage trust with both readers and AI tools.",
    },
    {
      q: "How long does ChatGPT SEO take?",
      a: "Changes that affect ChatGPT search, such as allowing its crawler or updating your pages and listings, can show within days or weeks. Changes to what the model knows from training appear only when a newer model is released, which is slower and outside your control.",
    },
  ],
  "what-is-answer-engine-optimization": [
    {
      q: "Is AEO the same as SEO?",
      a: "No, but it builds on SEO. SEO aims to rank pages in search results. AEO aims to have your content used as the answer itself, in featured snippets, AI Overviews, voice assistants and tools like ChatGPT. A page usually needs to rank or be indexed and trusted before it can be chosen as an answer.",
    },
    {
      q: "Does AEO replace keyword research?",
      a: "No. It shifts the focus from single keywords to the questions behind them. Keyword research still shows what people search and how often. AEO adds the work of answering each question directly and clearly on the right page.",
    },
    {
      q: "What is an example of answer engine optimization?",
      a: "Rewriting a page section so its heading is the customer's question, such as \"How long does a furnace last?\", and its first sentence is the direct answer, such as \"Most gas furnaces last 15 to 20 years with yearly maintenance\", followed by specifics. That makes the passage easy to quote in a snippet or AI answer.",
    },
  ],
  "how-to-get-a-google-knowledge-panel": [
    {
      q: "Can you request a Google knowledge panel?",
      a: "No. Google generates knowledge panels automatically when it is confident it understands an entity. You can make that more likely with a clear official website, consistent profiles, structured data and independent coverage, and you can claim a panel once it appears.",
    },
    {
      q: "Does a local business need a knowledge panel?",
      a: "Usually not. Google says businesses serving customers at a location or in a service area should use a Google Business Profile, which shows address, hours, reviews and a map. Knowledge panels matter more for brands, national companies, founders and public figures.",
    },
    {
      q: "How do you verify a knowledge panel?",
      a: "Search for the entity, click Claim this knowledge panel, review the details, and sign in to one of the official sites or profiles Google lists, such as YouTube, Search Console, Twitter or Facebook. If Google cannot match you to one, it asks for more information.",
    },
  ],
  "crawled-currently-not-indexed": [
    {
      q: "Is crawled currently not indexed an error?",
      a: "No. It means Google crawled the page and chose not to index it yet. For pages you do not need in search, such as tag archives or filtered URLs, it is fine. For important pages, it usually means Google does not see enough value or importance in the page, which you fix by improving the content and internal links.",
    },
    {
      q: "Should I request indexing for crawled currently not indexed pages?",
      a: "Only after improving the page. Google says there is no need to resubmit these URLs. Requesting indexing on an unchanged page rarely helps, but requesting it after you have added useful content and internal links can speed up a recrawl.",
    },
    {
      q: "What is the difference between crawled and discovered currently not indexed?",
      a: "Crawled currently not indexed means Google visited the page and decided not to index it. Discovered currently not indexed means Google knows the URL exists but has not crawled it yet, often because it chose not to crawl the site more at that time. The first is usually a content problem, the second a crawling and internal linking problem.",
    },
  ],
  "website-migration-seo": [
    {
      q: "Will I lose rankings when I migrate my website?",
      a: "Expect a temporary dip, which Google itself warns about during site moves. With complete redirects and no content lost, rankings usually recover within one to three months. Large or lasting losses almost always come from missing redirects, blocked pages or content removed during the migration.",
    },
    {
      q: "Do I need to use Google's Change of Address tool?",
      a: "Only when moving from one domain or subdomain to another. It is not needed for moving from HTTP to HTTPS, switching between www and non-www, or changing URL paths on the same domain. Redirects are required in every case.",
    },
    {
      q: "Should I use 301 or 302 redirects for a migration?",
      a: "Use permanent redirects, 301 or 308, for any URL that has moved for good. A 302 is a temporary redirect and is meant for short-term changes. Set redirects up on the server rather than with JavaScript or meta refresh.",
    },
  ],
  "site-architecture-seo": [
    {
      q: "How many clicks from the home page should a page be?",
      a: "For most small and medium sites, keep every important page within three clicks of the home page. Click depth is not a ranking factor on its own, but deeply buried pages tend to receive fewer internal links and get crawled less often.",
    },
    {
      q: "Are orphan pages bad for SEO?",
      a: "Orphan pages you want to rank are a problem, because without internal links Google has little reason to treat them as important and visitors cannot reach them. Link useful orphans from their section, redirect outdated ones, and remove pages with no value.",
    },
    {
      q: "Does URL structure affect SEO?",
      a: "A little. Short, readable URLs that reflect where a page sits help users and make reporting easier. They matter far less than internal links and content, so avoid changing existing URLs just to tidy them, because every change needs a redirect.",
    },
  ],
  "how-long-does-seo-take": [
    {
      q: "Can SEO work in one month?",
      a: "Some parts can. Fixing a technical problem that stopped Google indexing your pages can lift rankings within weeks, and long-tail searches can move quickly. Consistent results for your main keywords, and the leads that come with them, usually take six months or more.",
    },
    {
      q: "Why does SEO take longer for a new website?",
      a: "A new domain has no links, no history and no track record with Google, so it has to earn trust that established sites already have. New sites in competitive markets often take a year or more to rank for their main keywords, which is why starting with specific, lower-difficulty searches matters.",
    },
    {
      q: "How long should you try SEO before deciding it does not work?",
      a: "Give consistent work at least six months before judging results in leads, but watch Search Console from the first month. If impressions and positions show no movement after three months of real work, the strategy or the execution needs reviewing.",
    },
  ],
  "how-to-remove-fake-google-reviews": [
    {
      q: "Can a business delete Google reviews?",
      a: "No. Businesses cannot delete reviews on their own Google Business Profile. You can report a review that breaks Google's policies, and Google decides whether to remove it. You can also reply publicly to any review.",
    },
    {
      q: "How long does Google take to remove a reported review?",
      a: "Google says evaluating a report typically takes several days. You can follow the status in the Reviews Management Tool. If the review is found not to break policy, you can submit one appeal, which can take longer.",
    },
    {
      q: "Is it illegal to post fake reviews?",
      a: "In the US, the FTC rule on consumer reviews, in effect since October 21, 2024, prohibits businesses from creating, buying or selling fake reviews and from suppressing reviews through threats or intimidation, with civil penalties for knowing violations. Fake reviews also break Google's policies.",
    },
  ],
  "how-to-get-more-google-reviews": [
    {
      q: "Can you offer a discount for a Google review?",
      a: "No. Google's policies do not allow offering any incentive for reviews, including discounts, gifts, free services, prize draws or payment, whether the review is positive or not. Incentivized reviews can be removed and the profile can be restricted.",
    },
    {
      q: "Is it okay to ask only happy customers for reviews?",
      a: "No. Selectively asking satisfied customers, known as review gating, is against Google's policies. Ask every customer. A mix of genuine ratings looks more believable to readers than a perfect score.",
    },
    {
      q: "How many Google reviews does a business need?",
      a: "There is no fixed number. What matters is how you compare with the businesses you compete with in the map pack, and how recent your reviews are. A steady few reviews every month usually matters more than a large total collected years ago.",
    },
  ],
  "link-reclamation": [
    {
      q: "What is the difference between link reclamation and link building?",
      a: "Link building earns new links from sites that have never linked to you. Link reclamation recovers links you already earned: links pointing at pages you deleted, links broken by a redesign, and mentions of your business that never included a link. Reclamation is usually faster, because the other site has already chosen to reference you.",
    },
    {
      q: "Should you redirect every 404 page?",
      a: "No. Redirect 404 pages that still have links or traffic to the closest live page on the same topic. Pages with no links and no visits can return a 404 and be left alone. Redirecting everything to the home page is treated much like a dead end and wastes the link.",
    },
    {
      q: "How do you ask for a link from an unlinked brand mention?",
      a: "Send a short, friendly email to the writer or editor. Thank them for the mention, point to where it appears, suggest the exact page to link to, and explain in one sentence how the link helps their reader. Follow up once after a week and then let it go.",
    },
  ],
  "service-area-business-seo": [
    {
      q: "Should a service-area business hide its address on Google?",
      a: "Yes, if customers do not visit you. Google's guidelines say a service-area business should hide its address from customers. If you also serve customers at a staffed location during your listed hours, you are a hybrid business and can show the address alongside your service area.",
    },
    {
      q: "How far can a service area extend on Google Business Profile?",
      a: "Google says a service area should not extend farther than about two hours of driving time from where the business is based, although larger areas may suit some businesses. Setting a bigger area does not make you rank in more places. It only tells customers where you travel.",
    },
    {
      q: "Can a service-area business have more than one Google Business Profile?",
      a: "Only if it has separate locations with their own staff. A business that travels to customers from one base gets one service-area profile. Creating extra profiles with virtual offices or addresses you do not work from breaks Google's rules and is a common cause of suspension.",
    },
  ],
  "nap-consistency": [
    {
      q: "What does NAP stand for in local SEO?",
      a: "NAP stands for name, address and phone number, the details that identify a business online. Some people add a W for website. In local SEO, NAP consistency means those details appear exactly the same on your website, your Google Business Profile and every directory that lists you.",
    },
    {
      q: "Do call tracking numbers break NAP consistency?",
      a: "They can if they replace your main number everywhere. Keep one local number as your primary listing on your profile, website and directories. If you use a tracking number on your Google profile, add your main number as an additional phone so both are tied to the business.",
    },
    {
      q: "Does a suite number need to match exactly?",
      a: "Yes, include it the same way on every listing. Abbreviation differences such as Suite versus Ste. are usually understood, but a suite number that appears on some listings and not others can look like a different address. Choose one format and use it everywhere.",
    },
    {
      q: "What if a directory will not update my details?",
      a: "First claim the listing, which usually gives you edit access. If you cannot claim it, use the site's correction or support form. If the old details keep coming back after you fix them, the site is probably pulling data from an aggregator, so correct your record with the aggregator too.",
    },
  ],
  "multiple-location-seo": [
    {
      q: "Do you need a separate page for each location?",
      a: "Yes. Each physical location should have its own page with its exact address, phone, hours, services, photos and reviews, and its Google Business Profile should link to that page. One page listing every branch cannot rank well for searches near each of them.",
    },
    {
      q: "Are city pages bad for SEO?",
      a: "Templated city pages are. Pages that repeat the same text with only the town name changed are what Google calls doorway pages, and they tend to be ignored or to weaken the site. City pages with real local content, such as local projects, team members and customer questions, can rank well.",
    },
    {
      q: "Should each location have its own website?",
      a: "Usually not. One website with a page per location keeps all your authority in one place, so every location benefits from links to the brand. Separate websites have to earn links individually and are harder to keep consistent.",
    },
  ],
  "chatgpt-brand-mentions": [
    {
      q: "Can you see how often ChatGPT mentions your brand?",
      a: "Not directly. OpenAI does not provide brand mention reports. You can measure it by asking a fixed set of customer prompts each month and recording whether you are named, or by using an AI brand monitoring tool that runs the prompts automatically. Referral visits from chatgpt.com in your analytics show part of the picture too.",
    },
    {
      q: "How many prompts should you track?",
      a: "Ten to twenty is enough for most small and local businesses, covering recommendation, comparison and problem questions plus a few that use your brand name. Keep the set fixed so results are comparable month to month, and add new prompts as a separate group.",
    },
    {
      q: "Why does ChatGPT give different answers each time?",
      a: "Its answers are generated fresh for each conversation, and they vary with wording, location, memory and whether it searches the web. That is why tracking works as a sample over time. One answer proves little, but a mention rate measured monthly shows a real trend.",
    },
  ],
  "seo-audit-report": [
    {
      q: "How long should an SEO audit report be?",
      a: "As long as the findings need, with a one-page summary at the front. For a small business site, a focused report is often 15 to 30 pages plus an appendix of exports. Length is not a quality signal: a 90-page report full of tool warnings is less useful than a short one that ranks the problems and names the pages affected.",
    },
    {
      q: "What is the difference between an SEO audit report and a monthly SEO report?",
      a: "An SEO audit report is a one-time diagnosis of what is holding a site back and what to fix, in order. A monthly SEO report tracks results over time, such as rankings, traffic and leads. You need the audit to decide the work, and the monthly report to see whether the work is paying off.",
    },
    {
      q: "Who should read an SEO audit report?",
      a: "The business owner or manager should read the summary and action plan, since they decide budget and priorities. The developer, content writer or SEO doing the work should read the findings. A well-built report is written so each of them can find their part without reading everything.",
    },
  ],
  "local-seo-audit": [
    {
      q: "How often should you do a local SEO audit?",
      a: "A full local SEO audit once or twice a year suits most businesses, plus a quick check whenever rankings drop, a new competitor opens nearby, or you move or change your phone number. Reviews and profile accuracy are worth checking monthly, because they change faster than anything else.",
    },
    {
      q: "Can I do a local SEO audit for free?",
      a: "Yes. Everything in a basic local SEO audit can be checked by hand with free tools: Google Business Profile, Search Console, private browser searches from different towns, and a spreadsheet. Paid grid rank trackers make the ranking step faster and more precise, but they are not required to find the main gaps.",
    },
    {
      q: "How is a local SEO audit different from a regular SEO audit?",
      a: "A regular SEO audit reviews a website's technical health, content and links. A local SEO audit adds what drives Google Maps and the map pack: your Business Profile, reviews, listings on other sites, local links, and rankings measured across your service area rather than from one location.",
    },
  ],
  "faq-schema": [
    {
      q: "Does FAQ schema still work in 2026?",
      a: "Not for Google rich results. Google stopped showing FAQ rich results on May 7, 2026, after limiting them to government and health sites in 2023. The markup is still valid, Google says there is no need to remove it, and Microsoft has said Bing uses schema to help its AI models understand content.",
    },
    {
      q: "Should I remove FAQ schema from my website?",
      a: "No, unless it is inaccurate. FAQ schema does no harm and costs nothing to keep. Remove it only where the marked-up questions are not visible on the page, or where the same FAQ block is repeated across many pages.",
    },
    {
      q: "Does FAQ schema help you appear in ChatGPT?",
      a: "There is no public evidence that it does. OpenAI has not said whether ChatGPT reads schema markup. What AI tools quote is the visible text, so clear, specific answers on the page matter far more than the markup around them.",
    },
  ],
  "how-many-backlinks-do-i-need": [
    {
      q: "How many backlinks per month is safe?",
      a: "There is no safe number, only a natural pattern. Links that arrive steadily from relevant sites, with spikes that match real events like a launch or press coverage, look earned. A sudden jump with nothing to explain it looks bought, whatever the total.",
    },
    {
      q: "Do I need backlinks to rank locally?",
      a: "Fewer than for national searches, but usually some. In the map pack, your Google Business Profile, reviews and distance matter most. For local organic results, a few links from local sites such as your chamber of commerce, local news and community groups often make the difference between page two and page one.",
    },
    {
      q: "Is it better to have more backlinks or more referring domains?",
      a: "More referring domains. Ten different relevant websites linking to you once each is a stronger signal than one website linking to you hundreds of times, because each separate site is an independent vote.",
    },
  ],
  "haro-alternatives": [
    {
      q: "Is HARO still free?",
      a: "Yes. Featured.com relaunched HARO as a free newsletter in April 2025, sent three times a day. Connectively, its sister platform with filtering and response tracking, is run separately by the same company.",
    },
    {
      q: "Do HARO-style placements give dofollow links?",
      a: "Some do and many do not. It depends on the publication's linking policy, and some outlets mention your name without linking at all. The mention still has value, because credible coverage builds the expertise and brand signals that search engines and AI tools look for.",
    },
    {
      q: "How long does it take to get quoted from a HARO alternative?",
      a: "It varies widely by field and pitch quality. Experts who reply quickly, answer exactly what was asked and add a specific detail from their own work tend to land placements within the first few weeks of consistent pitching. Sending generic answers to every request rarely works at all.",
    },
  ],
  "fix-core-web-vitals-2025": [
    {
      q: "What are the Core Web Vitals and their thresholds?",
      a: "Three metrics: Largest Contentful Paint within 2.5 seconds, Interaction to Next Paint at 200 milliseconds or less, and Cumulative Layout Shift at 0.1 or less. Each is assessed at the 75th percentile of real page loads, so three quarters of visits must meet the threshold.",
    },
    {
      q: "Did INP replace FID?",
      a: "Yes. Interaction to Next Paint replaced First Input Delay and became a stable metric in 2024. An audit still reporting FID is using a retired metric.",
    },
    {
      q: "Do Core Web Vitals affect Google rankings?",
      a: "Google states that Core Web Vitals are used by its ranking systems, while also saying there is no single page experience signal. Speed counts, modestly. The stronger reason to fix it is that these metrics sit underneath everything else: a page that loads slowly or shifts while being read loses the visitor before the content, keywords or structured data get a chance to work.",
    },
    {
      q: "What is the most common cause of a slow LCP?",
      a: "High Time to First Byte, which typically accounts for around 40 percent of LCP. Server redirects, distant hosting, poor caching and uncacheable URL parameters all contribute. No front-end work compensates for a slow first byte.",
    },
    {
      q: "Why is my INP bad when my page loads fast?",
      a: "Loading and responsiveness are different problems. INP measures what happens after a user interacts, and the usual culprit is third-party JavaScript such as chat widgets, heat maps and tracking pixels running long tasks on the main thread.",
    },
    {
      q: "What is the quickest CLS fix?",
      a: "Set explicit width and height, or a CSS aspect ratio, on every image and video so the browser reserves space before the file arrives. That single change resolves most layout shift.",
    },
    {
      q: "Why does PageSpeed Insights disagree with Search Console?",
      a: "They report different data. PageSpeed Insights shows a lab score from one simulated load, while Search Console shows field data from real Chrome users over a rolling window. Field data is the one that counts, and it lags any fix by weeks.",
    },
  ],
  "site-speed-optimization-service": [
    {
      q: "What is a site speed optimization service?",
      a: "Work that reduces how long a page takes to become visible and usable for real visitors, measured through Largest Contentful Paint, Interaction to Next Paint and Cumulative Layout Shift. A full service covers measurement, diagnosis, the fixes and verification against field data afterwards.",
    },
    {
      q: "What are the Core Web Vitals thresholds?",
      a: "An LCP within 2.5 seconds, an INP of 200 milliseconds or less, and a CLS of 0.1 or less, each assessed at the 75th percentile of page loads. Interaction to Next Paint replaced First Input Delay and became a stable metric in 2024.",
    },
    {
      q: "Does page speed affect Google rankings?",
      a: "Google states that Core Web Vitals are used by its ranking systems, while also saying there is no single page experience signal. Speed counts, modestly. A fast page with weak content will not outrank a slower page that answers the question better.",
    },
    {
      q: "Is a 100 PageSpeed score worth chasing?",
      a: "No. That score is lab data from one simulated load. Search Console reports field data from real Chrome users instead, and the two frequently disagree. Passing the three thresholds in field data is the goal; a perfect score adds nothing beyond it.",
    },
    {
      q: "What usually makes a website slow?",
      a: "Oversized images, render-blocking CSS and JavaScript, unused web font weights, third-party scripts such as chat widgets and tracking pixels, and a slow server response. Third-party scripts are the most common cause of poor interaction responsiveness.",
    },
    {
      q: "How long does site speed optimization take to show results?",
      a: "The engineering is often days. The reporting is slower, because the Chrome User Experience Report reflects a rolling window, so Search Console can take weeks to confirm a fix that already works.",
    },
    {
      q: "Can site speed optimization fix a slow theme or plugin stack?",
      a: "Only up to a point. Optimization improves a poorly built stack but cannot remove its ceiling. Past that point a rebuild is the honest recommendation, even though it costs more.",
    },
  ],
  "seo-content-services": [
    {
      q: "What are SEO content services?",
      a: "The research, planning, writing and optimization work that produces content built to rank. A full service covers keyword and intent research, content briefs, writing, on-page optimization, internal linking and refreshing pages already published. Writing on its own is copywriting rather than an SEO content service.",
    },
    {
      q: "What is included in SEO content services?",
      a: "Six components: keyword and intent research, a content brief for each piece, the writing, on-page optimization covering titles, descriptions, headings and schema, internal linking into and out of the page, and periodic refreshes of older content. Providers differ in how many of the six they actually own.",
    },
    {
      q: "Are SEO content services the same as content marketing?",
      a: "No. Content marketing is broader and covers email, social, video and lead nurture. SEO content services target organic search specifically, which changes how topics get chosen and how pages are structured.",
    },
    {
      q: "Do SEO content services include link building?",
      a: "Not usually. Good content earns links over time, but outreach is a separate service. Assume link building is excluded unless the scope says otherwise in writing.",
    },
    {
      q: "How many articles per month do I need?",
      a: "The number matters less than whether each article targets a researched keyword and links into an existing structure. Four well-targeted articles supporting one service page will outperform twelve chosen at random, and refreshing existing pages often beats publishing new ones.",
    },
    {
      q: "How long before SEO content starts working?",
      a: "Three to six months for a new article to reach a stable position, provided the keyword was realistic and the page is internally linked. Refreshed pages can move within weeks because they already carry history.",
    },
    {
      q: "Who owns the content I pay for?",
      a: "You should, in full, on payment. Confirm that in the agreement before work starts rather than afterwards.",
    },
  ],
  "toxic-backlinks-disavow": [
    {
      q: "What are toxic backlinks?",
      a: "Links that look like an attempt to manipulate rankings, such as paid links, private blog network links and repeated exact-match anchor text. \"Toxic\" is a term used by SEO tools. Google calls them unnatural links.",
    },
    {
      q: "Do toxic backlinks hurt SEO?",
      a: "Usually not. Google ignores most random spam links. The risk comes from a deliberate-looking pattern, such as a profile made up mostly of paid links with the same commercial anchor text, which can lead to a manual action.",
    },
    {
      q: "Should I disavow toxic backlinks?",
      a: "Only if you have a significant number of spammy or artificial links and they have caused a manual action or are likely to. Do not disavow because a tool score went up, and check each site by hand before adding it to the file.",
    },
    {
      q: "How long does a disavow take to work?",
      a: "Weeks. Google applies the file as it recrawls the linking pages, and low-traffic network sites are crawled infrequently. A disavow stops bad links counting against you but does not add authority, so the site still needs genuine links.",
    },
    {
      q: "Can I undo a disavow?",
      a: "Yes. Remove the entry from your disavow file and upload the file again. Each upload replaces the previous one, so always keep a copy of the full list.",
    },
  ],
  "how-much-does-an-seo-audit-cost": [
    {
      q: "Is a free SEO audit worth it?",
      a: "Yes, as a starting point. A free audit finds visible problems such as missing tags, broken links and slow pages. It cannot judge search intent, keyword overlap between your own pages, or which issues affect the pages that bring in customers. Use it to decide whether a paid audit is worth buying.",
    },
    {
      q: "How long does an SEO audit take?",
      a: "An automated scan takes minutes. A manual audit of a small business website usually takes days, and a comprehensive audit of a large site can take weeks. An audit delivered within hours of payment, with no request for your data, is almost always a tool export.",
    },
    {
      q: "How often should you audit a website?",
      a: "A full audit once a year suits most small business sites, plus one before any redesign or migration. Between audits, check Search Console monthly, so that indexing errors and traffic drops are caught when they happen rather than at the next audit.",
    },
    {
      q: "Can I audit my own website?",
      a: "You can audit the technical basics yourself with Search Console, PageSpeed Insights and a free crawler. Working out which findings matter, and spotting intent and content problems that tools miss, is where an experienced reviewer adds value.",
    },
  ],
  "how-much-do-seo-services-cost": [
    {
      q: "How much do SEO services cost per month?",
      a: "Monthly retainers for small businesses commonly run from a few hundred dollars to several thousand, depending on scope, competition and the condition of the site. Our published plans for local service businesses start at $257 a month.",
    },
    {
      q: "Why do SEO quotes vary so much?",
      a: "Three things usually account for it: whether content writing is included, whether link building is included, and whether proper measurement and reporting are included. Those are the expensive parts, and they are the parts most often left out of a cheap quote.",
    },
    {
      q: "Why is cheap SEO a problem?",
      a: "Below roughly $300 a month, most of the budget goes on reporting rather than work, and link building at that price usually means paid networks. We took over a site with 161 spam referring domains from a cheap provider, and the cleanup took months before new work could count.",
    },
    {
      q: "Do you publish your prices?",
      a: "Yes. Plans for local service businesses are published on our pricing page, starting at $257 a month with no lock-in. Of twelve agencies we audited while researching a separate article, none published a price.",
    },
    {
      q: "Why would my quote be different from the published plans?",
      a: "Two reasons. A business needing the SEO foundation built from scratch requires more than a maintenance plan covers, since AI visibility sits on top of ordinary SEO rather than replacing it. And competing nationally rather than locally is a larger problem with a longer timeline.",
    },
    {
      q: "What should be included at any price?",
      a: "A written baseline, a named set of tracked keywords, a monthly report showing what moved, access to your own Search Console and Google Business Profile, and a clear statement of what is not included. An agency unwilling to provide the first three is selling activity.",
    },
  ],
  "featured-snippet-optimization": [
    {
      q: "What is a featured snippet?",
      a: "The answer box above the ordinary search results, with text lifted directly from a page. It is often called position zero. Google extracts it from pages already appearing in the results rather than awarding it independently, which in practice means ranking on the first page first.",
    },
    {
      q: "How do I get a featured snippet?",
      a: "Rank on the first page for the query, put the question in a heading worded the way people search it, and answer immediately beneath in 40 to 60 words with the answer in the first sentence. The answer must make sense lifted out of the page.",
    },
    {
      q: "Can any page win a featured snippet?",
      a: "No. Google selects snippets from results already on the first page, usually the top ten. A page at position six with a well-formed answer frequently takes the snippet from the page at position one, but a page at thirty is not eligible.",
    },
    {
      q: "Does winning a featured snippet reduce clicks?",
      a: "Sometimes. The searcher has the answer without clicking. For a service business that is rarely a loss, since someone wanting a definition was unlikely to convert. For a publisher paid by page views it is a real cost.",
    },
    {
      q: "Which format should I target?",
      a: "Paragraph snippets are the most common and the easiest to target deliberately. Tables are the least contested, because most pages present comparisons as prose or as images, neither of which Google can extract.",
    },
    {
      q: "Do featured snippets help with AI search?",
      a: "Yes. The same structure feeds both. A question-form heading with a short self-contained answer is what Google extracts for a snippet and what AI tools quote when assembling an answer.",
    },
  ],
  "broken-link-building": [
    {
      q: "What is broken link building?",
      a: "Finding dead outbound links on other websites, reporting them to the owner, and suggesting your own page as the replacement. It works better than ordinary outreach because the email reports a problem on their site before it asks for anything.",
    },
    {
      q: "How do I find broken links?",
      a: "Run industry resource pages through a link checker, look at who linked to sites that have shut down, or check the backlink profile of pages that moved without a redirect. The shut-down approach is the most productive and the least used.",
    },
    {
      q: "What reply rate should I expect?",
      a: "Higher than standard outreach, which is still modest. Most emails go unanswered. Judge the tactic on links earned per hour of work rather than on reply rate, because the research takes longer than the writing.",
    },
    {
      q: "When does broken link building not work?",
      a: "When you have nothing genuinely equivalent to offer, when the page is abandoned, when the site is large enough to have a process that ignores individual emails, or when the dead link pointed at original research you cannot replace.",
    },
    {
      q: "What should the outreach email say?",
      a: "Name their page with the URL, quote the broken link and its anchor text, mention your replacement in one line, and stop. Four sentences. Making the email about your company is the most common reason it is ignored.",
    },
    {
      q: "Is broken link building enough on its own?",
      a: "No. It reliably earns a small number of genuine links and suits a focused campaign, but it will not build a link profile by itself. Treat it as one tactic alongside digital PR and earned coverage.",
    },
  ],
  "google-business-profile-categories": [
    {
      q: "How many categories can a Google Business Profile have?",
      a: "One primary category and up to nine secondary ones. The primary carries far more weight than all the secondaries combined and determines which searches the profile is eligible for.",
    },
    {
      q: "How do I choose the right primary category?",
      a: "Google says to pick a specific category rather than a broad one, choose the fewest that describe the core business, and select categories completing the statement \"this business IS a\" rather than \"this business HAS a\". One caveat from our own profile: a specific category whose name reads as a different industry can attract entirely the wrong inquiries.",
    },
    {
      q: "Should I add as many secondary categories as possible?",
      a: "No. Add only those describing services you genuinely provide and would be happy to receive inquiries for. Nine unrelated categories signal uncertainty about what the business is, and that weakens the profile.",
    },
    {
      q: "Can I change my primary category?",
      a: "Yes, carefully. A wrong primary category caps everything else, so it is worth correcting. Category changes are among the edits most likely to trigger a review, so change one thing at a time and make sure the website supports the new category first.",
    },
    {
      q: "Do categories affect map pack rankings?",
      a: "They decide eligibility rather than position. A profile in the wrong category is not considered for the search at all, however complete the rest of it is. Services, description and website then decide how well it competes.",
    },
    {
      q: "What if no category fits my business?",
      a: "Google states that if the specific category you want is not available, select a general category that describes the business. You cannot create your own, and Google documents no process for requesting one. Put the specifics in the services section instead, and check again periodically because Google adds categories over time.",
    },
  ],
  "how-to-respond-to-google-reviews": [
    {
      q: "Should I respond to every Google review?",
      a: "Yes, positive and negative. Google describes replies as showing customers you value their feedback rather than as a ranking factor, but replies are read by prospective customers deciding whether to call, and they encourage more reviews, which Google does document as helping ranking. Two sentences is usually enough.",
    },
    {
      q: "How do I respond to a negative review?",
      a: "Acknowledge it, correct any factual error without arguing, offer to resolve it by phone, and sign off with a name. Four sentences. Writing more than the reviewer did makes a small complaint look larger than it is.",
    },
    {
      q: "What should I do about a fake review?",
      a: "Report it through the Google Business Profile interface, then reply calmly anyway. Removal is slow and often refused, so the reply is what customers see in the meantime. Do not accuse the reviewer publicly.",
    },
    {
      q: "Do review replies affect rankings?",
      a: "Indirectly. Google states that more reviews and positive ratings can help local ranking, and lists prominence as one of three local ranking factors. Replying is not named as a factor, but it encourages more reviews, and those do count.",
    },
    {
      q: "How quickly should I reply to reviews?",
      a: "Within two or three days. Fast enough to appear attentive, and slow enough that difficult replies are written calmly rather than minutes after reading the review.",
    },
    {
      q: "Can I ask a customer to remove a review?",
      a: "Not inside the public reply, which reads badly to everyone else. Resolve the problem privately first, and the customer may update it themselves. Many do once the issue is actually fixed.",
    },
  ],
  "google-business-profile-suspended": [
    {
      q: "Why was my Google Business Profile suspended?",
      a: "Most suspensions come from keywords in the business name, an address that cannot be verified, a category that does not match the business, or several edits made in quick succession. Google sends a notice without naming the cause, so the first task is working out which guideline was triggered.",
    },
    {
      q: "Should I create a new profile instead of appealing?",
      a: "No. A second listing for the same business is itself a guideline violation, and it removes any chance of recovering the original profile along with its reviews. Appeal the existing one.",
    },
    {
      q: "How long does reinstatement take?",
      a: "Google publishes no official timeline. Reported experience generally runs from a few days to a couple of weeks. A refusal can be appealed again, but only with new evidence. Resubmitting the same request unchanged almost never succeeds.",
    },
    {
      q: "Do I lose my reviews?",
      a: "Reviews are widely reported to return with a reinstated profile rather than being lost, though Google does not document this. A new listing certainly starts with none, which is the strongest reason to appeal rather than start again.",
    },
    {
      q: "What evidence do I need for the appeal?",
      a: "A photograph of permanent signage at the address, a utility bill or lease in the business name, registration or license documents, and photographs of the premises. Signage is the most common gap in refused appeals.",
    },
    {
      q: "Does a suspension affect my website rankings?",
      a: "No. The website and organic rankings continue as before. What you lose is map pack and Google Maps visibility, which for most local businesses is where the phone calls come from.",
    },
  ],
  "local-seo-benefits": [
    {
      q: "What are the main benefits of local SEO?",
      a: "Higher-intent inquiries from people searching nearby, visibility in the map pack above ordinary results, trust built before anyone opens your website, and returns that compound rather than stopping when spending stops. The same work also improves how AI tools describe your business.",
    },
    {
      q: "Is local SEO worth it for a small business?",
      a: "Usually yes, provided customers are nearby and calls get answered. A small business competing locally benefits more than a large one competing nationally, because the map pack is decided partly on distance rather than on budget.",
    },
    {
      q: "How long before local SEO shows results?",
      a: "A business with a verified profile and consistent information can see movement within weeks. Starting from an unverified profile, inconsistent directory listings and no reviews usually takes several months, because the foundation has to exist before anything compounds.",
    },
    {
      q: "When is local SEO not worth doing?",
      a: "When customers are not nearby, when you already dominate a small market, when the business is too new to have reviews or history, or when calls go unanswered. That last one means paying to generate inquiries for competitors.",
    },
    {
      q: "How do I measure whether local SEO is working?",
      a: "Track discovery searches in Google Business Profile insights, calls and direction requests, position for a fixed query set measured across your service area, and review count and ratings. Traffic is the wrong measure, because local SEO often produces calls rather than website visits.",
    },
    {
      q: "Is local SEO better than paid advertising?",
      a: "They behave differently rather than one being better. Paid search works immediately and stops when spending stops. Local SEO is slow at first and decays slowly afterwards, so cost per inquiry falls over time. Most local businesses benefit from both.",
    },
  ],
  "how-to-rank-in-the-google-map-pack": [
    {
      q: "What is the Google map pack?",
      a: "The Google map pack is the group of three local businesses shown with a map above the ordinary search results. It draws from Google Business Profiles rather than from websites, and it carries the phone number, hours and reviews, which is why it often matters more than ranking first organically.",
    },
    {
      q: "How do I rank in the map pack?",
      a: "Verify the Google Business Profile, choose the correct primary category, make the business name, address and phone number identical everywhere they appear, complete the services and description properly, and build reviews steadily. Distance to the searcher cannot be changed, so the aim is to be the strongest candidate within your service area.",
    },
    {
      q: "Why do I see my business but customers do not?",
      a: "Because you are standing at your business and searching while logged in. Google resolves local results against the searcher's location and personal history, so you consistently see a better result than your customers do. Use a location-based rank tracker rather than searching for yourself.",
    },
    {
      q: "How long does it take to get into the map pack?",
      a: "A business with a verified profile, correct categories and consistent information can move within weeks. Starting from an unverified profile, inconsistent directory listings and no reviews usually takes several months, because the foundation has to exist before anything else counts.",
    },
    {
      q: "Can I rank in the map pack outside my area?",
      a: "No. Distance between your business and the searcher is one of the three factors Google uses, and it is the one nobody can change. Any agency promising map pack visibility across a whole state is describing something that does not work that way.",
    },
    {
      q: "Does my website affect map pack rankings?",
      a: "Yes. Google reads the website to judge whether the profile is accurate. A profile claiming services the website never mentions is a weaker candidate than one the website confirms, and service-specific pages improve relevance for the searches that matter.",
    },
  ],
  "best-ai-seo-agencies": [
    {
      q: "Who is the best AI SEO agency?",
      a: "No single agency is best for every business. Judged on published evidence, Searchbloom and Percepture score highest because both implement extensive structured data, publish FAQ markup and an llms.txt file, and allow AI crawlers. The right choice depends on whether your priority is local visibility, B2B shortlisting or ecommerce.",
    },
    {
      q: "How do I check whether an AI SEO agency practises what it sells?",
      a: "Open their homepage, right-click, choose View Page Source and search for application/ld+json. Then visit their domain followed by /robots.txt and look for blocked AI crawlers. An agency selling AI visibility that implements neither has not done this work on its own site.",
    },
    {
      q: "What is the difference between an AEO agency and a GEO agency?",
      a: "AEO focuses on winning direct answers such as featured snippets. GEO focuses on being cited inside AI-generated responses. The underlying work overlaps heavily, and the labels describe emphasis rather than separate disciplines.",
    },
    {
      q: "Should I trust agency ranking lists?",
      a: "Read them with care. Most lists ranking AI SEO agencies were written by agencies that placed themselves first, using scores with no published method. A list is only as good as its stated criteria, and criteria you can verify yourself are worth more than a number out of 100.",
    },
    {
      q: "How much does an AI SEO agency cost?",
      a: "Pricing varies widely and most agencies publish nothing. What matters more than the number is the structure. Ask what the first thirty days include. A credible answer describes an audit, a baseline measurement and a prioritized list of fixes.",
    },
    {
      q: "Can any agency guarantee that ChatGPT will recommend my business?",
      a: "No. AI responses vary by platform, phrasing, account and date, and no agency controls how a model selects its sources. A credible agency improves the underlying signals and measures visibility across many queries over time.",
    },
  ],
  "aeo-agency-vs-geo-agency-vs-llm-seo-agency": [
    {
      q: "Is AEO the same as GEO?",
      a: "Not exactly, though they overlap heavily. AEO focuses on winning direct answers such as featured snippets and voice results. GEO focuses on being cited inside AI-generated responses. The underlying work is largely shared, and the difference is which surface each one measures success on.",
    },
    {
      q: "What does GEO stand for?",
      a: "GEO stands for Generative Engine Optimization. The term was introduced in a 2023 research paper later published at ACM SIGKDD 2024, which defined a generative engine as a system that retrieves sources and synthesises them into an answer, then tested which content changes improved a source's visibility in those answers.",
    },
    {
      q: "Is LLM SEO a real discipline or just a new name?",
      a: "Both descriptions apply. The underlying concern is real, because how AI models understand and describe your business matters. The term itself has no agreed definition, however, and some offers sold under it are standard SEO with new wording. Judge the method described rather than the name.",
    },
    {
      q: "Do I need a separate agency for AI search?",
      a: "Usually not. The work shares a foundation with traditional SEO: accurate information, technical health, credible content and third-party evidence. Splitting it across multiple agencies risks inconsistent business information, which is the exact problem AI visibility work is meant to fix.",
    },
    {
      q: "Can an agency put my business into ChatGPT's training data?",
      a: "No. Training data is assembled before a model is released, from sources the agency does not control, and it cannot be edited afterwards. What can be influenced is what a model retrieves when it searches and what those sources say about you. Any offer to place you in training data is a reason not to hire.",
    },
    {
      q: "Can an agency guarantee ChatGPT will recommend my business?",
      a: "No. AI responses vary by platform, phrasing, account and date, and no agency controls how a model selects sources. Any guarantee of a specific AI recommendation should be treated as a warning. A credible agency improves the underlying signals and measures visibility across many queries over time.",
    },
  ],
  "what-is-ai-seo": [
    {
      q: "Is AI SEO the same as SEO?",
      a: "No, though they overlap heavily. SEO works to place your website in a list of results. AI SEO works to get your business named inside an answer. Both depend on accurate information, useful content and genuine authority, so most AI SEO work also helps traditional rankings.",
    },
    {
      q: "Can I pay to appear in ChatGPT or Gemini recommendations?",
      a: "No. There is no advertising slot inside an organic AI answer. Anyone selling guaranteed placement in AI recommendations is describing something that does not exist.",
    },
    {
      q: "How long does AI SEO take to work?",
      a: "There is no fixed timeline. These systems refresh at different rates and answers vary by platform and phrasing. Businesses that fix their information and build genuine mentions tend to see change over months rather than weeks, and nothing can be guaranteed.",
    },
    {
      q: "Do I need AI SEO if I already rank well on Google?",
      a: "Possibly. Ranking well does not mean being named in AI answers. In our four-platform test, recommendations were driven by review counts, license numbers, profile fields, pages about the town and a press release, none of which are ranking positions.",
    },
    {
      q: "Does AI SEO work for small local businesses?",
      a: "Often better than for large ones, because so few local businesses have done any of it. In smaller markets the bar to clear is low, and a complete profile with consistent details and recent reviews can be enough to become the obvious answer.",
    },
    {
      q: "What is the difference between AI SEO, AEO and GEO?",
      a: "They describe overlapping work with different emphases. Answer engine optimization focuses on being quotable, generative engine optimization on presence across the sources AI models draw from, and AI SEO is often used as the umbrella term for both alongside traditional search work.",
    },
  ],

  "why-is-my-business-not-showing-up-on-google": [
    {
      q: "Why can I see my business on Google but my customers cannot?",
      a: "Google personalises results using your location, your search history and whether you are signed in. Check from an incognito window, and ideally from the town the customer is in. This alone explains a large share of reports that a business has disappeared.",
    },
    {
      q: "How long does it take for a new business to show up on Google?",
      a: "A verified Google Business Profile can appear within days. A new website usually takes weeks to be indexed and months to rank for competitive searches. There is no fixed timeline, and it depends on the competition in your area.",
    },
    {
      q: "Why does my competitor rank above me when I have better reviews?",
      a: "Reviews are one factor among several. Distance from the searcher, primary category, profile completeness and the relevance of their website pages all count. A closer competitor with a complete profile often outranks a better-reviewed business further away.",
    },
    {
      q: "Does my website affect whether I appear in the Google map pack?",
      a: "Indirectly. The map pack runs mostly on your Google Business Profile, though Google does look at the website linked from it. Fixing the profile matters more and takes far less time than rebuilding a website.",
    },
    {
      q: "My business disappeared from Google after I made changes. What happened?",
      a: "Edits to categories, business name or service areas can send a profile back into review, and it can drop out temporarily. Avoid making several significant changes at once, and check your dashboard for a suspension notice.",
    },
    {
      q: "Do I need to pay Google to show up in search results?",
      a: "No. Ads are separate from both the map pack and organic results, and paying for ads does not improve either. Anyone telling you otherwise is not describing how Google works.",
    },
  ],

  "how-local-businesses-get-found-in-ai-search": [
    {
      q: "Why did the four AI tools give such different answers?",
      a: "Because they read different sources. ChatGPT leaned on reviews and credentials, Gemini on Google Business Profile fields, Perplexity on company websites and published PR, and Claude on dedicated service pages and third-party review sites. A business that is strong in one area gets named by one tool and missed by the rest.",
    },
    {
      q: "Does being the closest business matter in AI recommendations?",
      a: "Less than most owners expect. In this test only one of the businesses shown on the map was in the town that was asked about, and one recommendation was roughly forty minutes away in another county. Published signals mattered more than distance.",
    },
    {
      q: "Can a business pay to be recommended by ChatGPT or Gemini?",
      a: "No. There is no advertising slot inside an organic AI answer. Any company selling guaranteed placement in AI recommendations is not describing how these systems work.",
    },
    {
      q: "Do reviews still matter if AI tools are reading websites?",
      a: "Yes. Review counts were the most cited evidence in ChatGPT's answer, and review themes appeared in Gemini's. Reviews are not sufficient on their own, which is what this test shows, but they remain one of the strongest signals.",
    },
    {
      q: "Is a blog worth it for a roofing or plumbing company?",
      a: "On this evidence it can be. Perplexity named one company specifically because it publishes local roofing advice, and did not mention its review count at all. That is one data point rather than a rule, but the cost of testing it is low.",
    },
    {
      q: "How often should a business check where it stands in AI answers?",
      a: "Once a month is enough for most businesses. These systems update continually, the wording customers use changes over time, and answers can shift without anything on your own website changing.",
    },
  ],

  "google-business-profile-optimization-guide": [
    {
      q: "What is Google Business Profile optimization?",
      a: "Google Business Profile optimization is the process of improving and maintaining your business information on Google so customers can better understand what you offer, where you operate, and how to contact you. It includes categories, services, business information, hours, photos, reviews, attributes, and other profile details.",
    },
    {
      q: "How do I rank higher on Google Maps?",
      a: "Start with accurate and complete Business Profile information. Make sure your primary category and services accurately describe the business. Build genuine reviews, improve your website, maintain consistent local business information, and develop relevant local authority. Google says local rankings are primarily influenced by relevance, distance, and prominence.",
    },
    {
      q: "Does Google Business Profile help SEO?",
      a: "Yes. A Business Profile gives your business a presence on Google Search and Maps and can help customers discover and interact with your business. However, optimizing your profile should be part of a broader local SEO strategy rather than treated as a standalone solution.",
    },
    {
      q: "How important is the Google Business Profile category?",
      a: "The category helps Google understand what your business is and how relevant it may be to searches. Choose the category that most accurately represents your core business. Don't add unrelated categories simply because you want to rank for those keywords.",
    },
    {
      q: "Do local citations help SEO?",
      a: "Relevant and accurate local citations can support your overall local presence and help maintain consistent business information across the web. Focus on quality and relevance rather than building hundreds of low-quality listings.",
    },
    {
      q: "How many Google reviews do I need?",
      a: "There isn't a universal number that guarantees higher rankings. The better approach is to consistently earn genuine reviews from real customers and respond to them professionally. Quality, relevance, customer trust, and overall prominence matter more than chasing an arbitrary review count.",
    },
    {
      q: "Do Google Business Profile posts improve rankings?",
      a: "Don't build your local SEO strategy around the assumption that posting on your Business Profile is a direct ranking factor. Use posts when they provide useful information to customers, but prioritize your core profile information, reviews, website, local authority, and customer experience.",
    },
    {
      q: "Can a service-area business rank on Google Maps?",
      a: "Yes, eligible service-area businesses can have a Google Business Profile. However, you shouldn't create fake addresses or pretend to have locations where you don't operate. Your service area should reflect where you genuinely provide services.",
    },
    {
      q: "Can I rank in another city?",
      a: "Possibly, but distance matters. A business may rank beyond its immediate location for some searches, particularly when it has strong relevance and prominence. But you cannot assume that creating a city page or changing a keyword will overcome a major geographic disadvantage.",
    },
    {
      q: "How long does local SEO take?",
      a: "There is no guaranteed timeline. The starting point, competition, business location, profile quality, website authority, reviews, and other factors all affect how quickly visibility changes. Measure progress through rankings, profile searches, calls, website visits, and other meaningful customer actions rather than expecting an immediate jump.",
    },
  ],
  "how-to-increase-organic-traffic": [
    {
      q: "What is the fastest way to increase organic traffic?",
      a: "Start with pages that already receive impressions but aren't generating enough clicks or ranking strongly. Improving those pages can be more efficient than starting from zero with hundreds of new articles.",
    },
    {
      q: "How do I get organic traffic to my website?",
      a: "Target relevant search terms, create content that matches search intent, optimize existing pages, improve technical SEO, strengthen internal links, and build relevant authority through useful content and legitimate mentions.",
    },
    {
      q: "How do I improve organic search traffic?",
      a: "Analyze your existing Google Search Console data, identify underperforming pages, improve their content and search intent alignment, target realistic keywords, strengthen internal links, and address technical SEO problems.",
    },
    {
      q: "How long does it take to get organic traffic?",
      a: "It depends on the website, competition, authority, technical condition, content quality, and search terms being targeted. There is no guaranteed timeframe. Track impressions, rankings, clicks, and conversions to measure progress.",
    },
    {
      q: "Is organic traffic better than paid traffic?",
      a: "Neither is automatically better. Paid traffic can provide immediate visibility while organic traffic can build a longer-term source of visitors without paying for every click. The right mix depends on the business, budget, competition, and goals.",
    },
    {
      q: "How much organic traffic should a website get?",
      a: "There is no universal target. A local service business may generate fewer visitors but significantly more qualified leads than a large informational website. Focus on the quality and business value of the traffic rather than chasing an arbitrary visitor number.",
    },
    {
      q: "Does blogging increase organic traffic?",
      a: "Blogging can increase organic traffic when the content targets relevant searches and genuinely satisfies them. Publishing articles without a clear search or business purpose doesn't guarantee traffic.",
    },
    {
      q: "Do backlinks increase organic traffic?",
      a: "Relevant backlinks can contribute to a website's authority and help pages become more discoverable. The value depends on the quality and relevance of the links, not simply the number of links acquired.",
    },
    {
      q: "Can technical SEO increase organic traffic?",
      a: "Yes, especially when technical problems prevent important pages from being crawled, indexed, rendered, or properly understood. Technical SEO works best alongside content and authority improvements rather than replacing them.",
    },
    {
      q: "How can I increase organic traffic without paying for ads?",
      a: "Organic SEO itself doesn't require paying for each visitor. You can increase search traffic through keyword research, content optimization, technical SEO, internal linking, local SEO, and earning relevant links and mentions. That doesn't mean SEO has no cost. Creating and maintaining quality content and doing SEO work requires time, expertise, or both.",
    },
  ],
  "link-building-strategies-2026": [
    {
      q: "What is white-hat link building?",
      a: "White-hat link building focuses on earning relevant, legitimate links through useful content, relationships, research, digital PR, and genuine editorial coverage rather than manipulating search rankings with spam or artificial link schemes.",
    },
    {
      q: "Are backlinks still important for SEO in 2026?",
      a: "Backlinks remain part of the broader SEO landscape, but their value depends on context, relevance, quality, and how naturally they were earned. Link quantity alone is not a reliable measure of authority.",
    },
    {
      q: "How many backlinks does a website need?",
      a: "There is no universal number. The right target depends on your industry, competitors, website authority, content, and market. Focus on earning relevant links rather than reaching an arbitrary number.",
    },
    {
      q: "Are high-DR backlinks better?",
      a: "Not necessarily. Domain Rating and similar metrics are third-party estimates. A relevant link from a smaller but legitimate industry publication may be more useful than an irrelevant link from a site with a higher metric.",
    },
    {
      q: "Does link building improve AI search visibility?",
      a: "There is no guaranteed relationship between a specific backlink and an AI citation. However, relevant external mentions can contribute to the broader online authority and recognition of a business, which are important considerations when building an AI Visibility strategy.",
    },
    {
      q: "Should local businesses build local backlinks?",
      a: "Yes, when those links are genuinely relevant. Local publications, organizations, business communities, and industry associations can help establish a business within its geographic and professional context.",
    },
    {
      q: "Can guest posting still work?",
      a: "Guest contributions can be useful when they are published on legitimate, relevant websites and provide genuine value to the publication's audience. Avoid websites that exist primarily to sell backlinks.",
    },
    {
      q: "How long does link building take?",
      a: "Results vary significantly. Some links can be earned quickly through existing relationships or unlinked mentions, while digital PR, original research, and authority building can take considerably longer.",
    },
    {
      q: "What is the safest link-building strategy?",
      a: "Build things worth referencing and earn recognition from relevant websites. Original research, useful resources, expert contributions, digital PR, partnerships, and legitimate local relationships are strong foundations for a sustainable strategy.",
    },
  ],

  "keyword-clustering-topical-authority": [
    {
      q: "What is keyword clustering in SEO?",
      a: "Keyword clustering is the process of grouping related search queries according to their topic and search intent. It helps determine which keywords can be targeted by the same page and which deserve separate content.",
    },
    {
      q: "What is topical authority?",
      a: "Topical authority describes the depth, relevance, and credibility a website develops around a particular subject through useful and comprehensive content.",
    },
    {
      q: "How many keywords should one page target?",
      a: "There is no fixed number. A page should target the search intent and topic it can satisfy comprehensively. Related keyword variations can naturally be covered without creating a separate page for every phrase.",
    },
    {
      q: "Is topical authority a Google ranking factor?",
      a: "Topical authority is not a single publicly measurable Google ranking factor. It is an SEO concept describing comprehensive and credible coverage of a subject.",
    },
    {
      q: "Does keyword clustering improve rankings?",
      a: "Keyword clustering can help create a clearer website structure and prevent unnecessary duplicate or competing pages. It does not guarantee higher rankings, but it can support a more effective content strategy.",
    },
    {
      q: "Does AI-generated content hurt topical authority?",
      a: "Using AI to assist with research or drafting does not automatically determine whether content will perform well. The important question is whether the finished content is useful, accurate, original where appropriate, and demonstrates genuine expertise. Generic, repetitive content created primarily to manipulate search rankings can create quality problems.",
    },
    {
      q: "How do I know whether two keywords should use the same page?",
      a: "Compare the search intent and actual search results. If the same types of pages consistently rank for both queries, they may belong on the same page. If the search results and information needs are substantially different, separate pages may be appropriate.",
    },
    {
      q: "Does internal linking create topical authority?",
      a: "Internal linking helps search engines and users discover relationships between pages. It can support a well-organized content structure, but internal links alone do not create authority.",
    },
    {
      q: "Should every business build content clusters?",
      a: "Not necessarily. The size and complexity of your content strategy should reflect your market, audience, business goals, and available resources. A small business may benefit more from a focused set of excellent resources than from hundreds of articles.",
    },
  ],

  "eeat-guide-google-rankings": [
    {
      q: "What does E-E-A-T stand for?",
      a: "E-E-A-T stands for Experience, Expertise, Authoritativeness, and Trustworthiness. Google uses these concepts in its Search Quality Rater Guidelines to help human evaluators assess the quality of search results.",
    },
    {
      q: "Is E-E-A-T a Google ranking factor?",
      a: "E-E-A-T is not a single ranking factor with a publicly measurable score. It is a framework used in Google's search quality guidance. Many practices associated with strong E-E-A-T also align with creating useful, trustworthy websites.",
    },
    {
      q: "Which part of E-E-A-T is most important?",
      a: "Trustworthiness is particularly important. A page can demonstrate expertise but still be problematic if the information is inaccurate, misleading, or the website itself is not trustworthy.",
    },
    {
      q: "How can a small business improve E-E-A-T?",
      a: "Start by making your business identity clear, identifying authors and experts, publishing first-hand knowledge, creating case studies, collecting genuine reviews, earning relevant mentions, and providing accurate and transparent information about your company.",
    },
    {
      q: "Does E-E-A-T help with AI search?",
      a: "Strong experience, expertise, authority, and trust can support the quality and credibility of a business's online presence. However, AI platforms use different systems and information sources, so E-E-A-T should not be treated as a direct AI ranking formula.",
    },
    {
      q: "Does an author bio improve SEO?",
      a: "An author bio by itself does not guarantee better rankings. Its value comes from helping readers understand who created the content and what relevant experience or expertise they have.",
    },
    {
      q: "Do backlinks improve E-E-A-T?",
      a: "Relevant, authoritative backlinks and mentions can contribute to a website's broader authority. However, the quality and relevance of references matter more than simply accumulating large numbers of links.",
    },
    {
      q: "How long does it take to build E-E-A-T?",
      a: "There is no fixed timeline. Improving transparency and content quality can happen relatively quickly, while building reputation, authority, reviews, relevant mentions, and recognition generally takes longer.",
    },
    {
      q: "Should I add an author to every blog post?",
      a: "For informational content, identifying the person responsible for the article can improve transparency. The author should have relevant knowledge or experience with the topic, particularly for specialized or high-stakes subjects.",
    },
  ],

  "local-business-ai-seo-guide": [
    {
      q: "Can local businesses appear in ChatGPT?",
      a: "Yes, businesses can be mentioned in AI-generated responses, but there is no guarantee that a particular business will appear for a specific query. Visibility can vary depending on the platform, query, location, date, and information available to the system.",
    },
    {
      q: "How do I get my business recommended by ChatGPT?",
      a: "There is no guaranteed method. Start by building a strong online presence through local SEO, accurate business information, useful content, genuine reviews, relevant authority, technical SEO, and consistent third-party references. Then monitor relevant AI search queries to understand how your business is represented.",
    },
    {
      q: "Does Google Business Profile affect AI search?",
      a: "Google Business Profile is an important part of local search and your broader business presence. It should be complete and accurate, but optimizing it does not guarantee recommendations in ChatGPT, Gemini, or other AI platforms.",
    },
    {
      q: "Does local schema help AI visibility?",
      a: "Accurate structured data can help search engines interpret information on your website. However, schema is one technical component of a broader strategy and does not guarantee AI-generated recommendations.",
    },
    {
      q: "Should I create an llms.txt file?",
      a: "Businesses may experiment with emerging AI-related standards such as llms.txt, but it should not be treated as a replacement for technical SEO, quality content, local SEO, or authority building. The usefulness and adoption of emerging standards can change over time.",
    },
    {
      q: "How important are local citations?",
      a: "Relevant and accurate citations can help establish consistent information about a local business. Focus on quality and relevance rather than submitting your business to hundreds of low-quality directories.",
    },
    {
      q: "Do reviews help with AI visibility?",
      a: "Genuine customer reviews contribute to your online reputation and help potential customers evaluate a business. They are one part of the broader information available about your company and should not be treated as a guaranteed AI ranking factor.",
    },
    {
      q: "How often should I check my AI visibility?",
      a: "There is no universal schedule, but businesses actively working on AI Visibility should establish a baseline and monitor a consistent set of relevant customer prompts over time. This is more useful than checking one query occasionally.",
    },
  ],

  "aeo-vs-seo-vs-geo": [
    {
      q: "Is AEO replacing SEO?",
      a: "No. AEO should be viewed as complementary to SEO rather than a replacement. Traditional SEO remains important for helping search engines discover, understand, and rank your website, while AEO focuses more heavily on questions and direct-answer experiences.",
    },
    {
      q: "Is GEO the same as AI SEO?",
      a: "The terms overlap, but they are not necessarily identical. AI SEO is often used as a broad term for optimizing visibility in AI-powered search, while GEO specifically refers to Generative Engine Optimization. Terminology is still evolving across the industry.",
    },
    {
      q: "Does GEO guarantee that my business will appear in ChatGPT?",
      a: "No. There is no reliable technique that guarantees a business will be recommended in every AI-generated response. Results can vary by platform, query, location, date, and other factors.",
    },
    {
      q: "Does schema improve AI visibility?",
      a: "Accurate structured data can help search engines understand information on your website. However, schema is only one part of a broader SEO and AI visibility strategy and does not guarantee AI recommendations.",
    },
    {
      q: "Do backlinks matter for GEO?",
      a: "Relevant authority and third-party references can contribute to the broader credibility of a business. The quality and relevance of those references are more important than simply accumulating large numbers of links.",
    },
    {
      q: "Does Google Business Profile help GEO?",
      a: "A strong Google Business Profile is important for local search and contributes to your broader online presence. It should be combined with a well-optimized website, accurate business information, genuine reviews, relevant citations, and other authority signals.",
    },
    {
      q: "How can I measure AI Visibility?",
      a: "Create a set of customer-focused prompts relevant to your business, location, and services. Test them across multiple AI platforms and record whether your business appears, how it is described, which competitors are mentioned, and which sources are referenced. Repeat the process regularly to identify trends.",
    },
    {
      q: "Should a small business invest in GEO?",
      a: "If your customers increasingly use AI-powered search to research products or services, GEO can be worth exploring. However, small businesses should first make sure their technical SEO, website content, local SEO, Google Business Profile, reviews, and overall online presence are in good shape.",
    },
  ],

  "what-is-ai-visibility": [
    {
      q: "What is AI Visibility?",
      a: "AI Visibility is the ability of a business, brand, product, or service to be discovered, understood, and accurately represented across AI-powered search and conversational platforms such as ChatGPT, Gemini, and Perplexity.",
    },
    {
      q: "How is AI Visibility different from SEO?",
      a: "SEO primarily focuses on improving visibility in traditional search engines. AI Visibility considers a broader range of signals, including website content, technical SEO, local search, business information, reviews, third-party mentions, brand authority, and how the business is represented across AI-powered search experiences.",
    },
    {
      q: "How can I check whether my business appears in ChatGPT?",
      a: "Ask ChatGPT relevant customer questions such as “What are the best [service] companies in [city]?” and variations based on your industry and location. Repeat the process across multiple relevant prompts and AI platforms, because individual responses can vary.",
    },
    {
      q: "Does SEO improve AI Visibility?",
      a: "SEO provides many of the foundations that support AI Visibility, including useful content, technical accessibility, internal linking, authority, and search intent alignment. However, strong SEO does not guarantee that a business will be recommended by an AI platform.",
    },
    {
      q: "Does Google Business Profile help AI Visibility?",
      a: "Google Business Profile is an important part of local search visibility and your broader online business presence. Keeping your profile accurate, complete, and supported by genuine reviews is valuable for local businesses. It should be combined with other SEO and reputation-building efforts.",
    },
    {
      q: "What is GEO?",
      a: "GEO stands for Generative Engine Optimization. The term is commonly used to describe optimization strategies intended to improve visibility within generative search and AI-generated answer experiences.",
    },
    {
      q: "What is AEO?",
      a: "AEO stands for Answer Engine Optimization. It generally focuses on making information clear, structured, and useful for systems that provide direct answers to user questions.",
    },
    {
      q: "How long does AI Visibility take?",
      a: "There is no fixed timeline. Technical improvements may happen relatively quickly, while building content authority, reviews, relevant mentions, citations, and brand recognition generally takes longer. AI platforms also continually change how they retrieve and present information.",
    },
    {
      q: "Can an SEO agency guarantee ChatGPT rankings?",
      a: "No reputable agency should guarantee a specific ChatGPT or AI recommendation. AI-generated responses can vary based on the platform, query, location, date, and other factors. A responsible strategy focuses on improving the underlying signals and measuring visibility across a meaningful set of queries over time.",
    },
    {
      q: "What is AI visibility for B2B?",
      a: "For a B2B company, AI visibility means being named when a buyer asks an AI tool to shortlist or compare vendors. B2B buyers use these tools early, while building a shortlist rather than making a purchase, so a company that is never mentioned at that stage is never evaluated.",
    },
  ],
  "geo-for-junk-removal-companies": [
    {
      q: "What are GEO optimization services for junk removal companies?",
      a: "They make your junk removal business easier for AI tools like ChatGPT, Gemini, Perplexity and Google's AI features to find, understand and recommend. They cover your profile, website, listings, reviews and mentions.",
    },
    {
      q: "Can you guarantee my company will be recommended by AI?",
      a: "No. No one can guarantee a citation or recommendation. We strengthen the information AI draws on and measure the results honestly.",
    },
    {
      q: "Is GEO different from local SEO?",
      a: "They overlap heavily. Google describes optimizing for its AI features as an extension of SEO. GEO adds attention to how AI tools describe your business and where they get their information.",
    },
    {
      q: "How important is my Google Business Profile for AI search?",
      a: "Very. BrightLocal's August 2026 study found it was the top citation source for Google's AI features and the largest single source overall. Keep it complete, accurate and current.",
    },
    {
      q: "Do reviews affect whether AI recommends a junk removal company?",
      a: "They appear to. Insites found that businesses visible to AI averaged far more Google reviews than invisible ones, though that shows correlation, not proof of cause. Detailed, genuine reviews help most.",
    },
    {
      q: "Do I need an llms.txt file?",
      a: "Google says its Search systems do not need one and that adding one neither helps nor hurts. We treat it as optional, not a strategy.",
    },
    {
      q: "Can I create a Google profile for every city I serve?",
      a: "Not without a real, staffed location in each one. Google's guidelines say a service-area business should have one profile for its central location with a designated service area.",
    },
    {
      q: "How long does it take to improve AI visibility?",
      a: "There is no universal timeline. Listing and profile fixes can show effects in weeks, while reviews, content and authority take months.",
    },
    {
      q: "How will I know if it is working?",
      a: "We track calls, quote requests, direction requests and booked jobs, along with regular prompt tests across AI tools. AI visibility tracking tools give estimates, and we explain the difference.",
    },
    {
      q: "Do you work with multi-location or franchise junk removal companies?",
      a: "Yes. We work within any brand rules your franchise sets for profiles and pages, and we plan location by location.",
    },
  ],
  "local-seo-for-saas-software-companies": [
    {
      q: "Does a SaaS company need local SEO?",
      a: "Not always. It helps when you have a real office, serve local or regional clients, sell to local businesses, or recruit locally. A fully remote, global self-serve product usually benefits more from organic SEO and AI visibility work.",
    },
    {
      q: "Can a software company have a Google Business Profile?",
      a: "Only if it qualifies. Google requires in-person contact with customers during stated hours, and virtual offices are not eligible. Co-working spaces are allowed only with signage, staff on site, and customers received there.",
    },
    {
      q: "What is the difference between local SEO and regular SEO for a software company?",
      a: "Regular SEO builds visibility for topics, products and categories across a wide market. Local SEO builds visibility for a specific place, through profiles, listings, location pages and local authority. Many software companies need both in different proportions.",
    },
    {
      q: "Which software companies benefit most from local SEO?",
      a: "Custom development firms, IT and managed service providers, consultancies, vertical SaaS serving local businesses, and vendors with offices or regional enterprise targets.",
    },
    {
      q: "Do software review sites like G2 matter for local SEO?",
      a: "They matter for discovery and trust. G2's July 2026 research found review sites were the top source influencing buyer shortlists, narrowly ahead of AI chatbots. Keeping those profiles accurate supports the consistency that local SEO relies on.",
    },
    {
      q: "Will local SEO help me appear in AI search answers?",
      a: "It can help, because accurate, consistent information about your business is part of what AI tools draw on. No agency can guarantee a mention or citation.",
    },
    {
      q: "Is it okay to create a page for every city we serve?",
      a: "Only if each page offers genuine local value. Near-duplicate pages created mainly to capture searches can run afoul of Google's doorway page policies.",
    },
    {
      q: "How long does local SEO take?",
      a: "There is no fixed timeline. Profile and listing fixes can show effects sooner than content and authority building, and competitive markets take longer. We do not promise results by a certain date.",
    },
    {
      q: "How much does local SEO cost for a software company?",
      a: "It depends on your market, number of locations and starting point. Our guide to local SEO cost walks through typical ranges and what drives them.",
    },
    {
      q: "Can Rizing Metrics help if we are not sure local SEO is right for us?",
      a: "Yes. We begin with a fit assessment and will tell you plainly if another approach would serve you better.",
    },
  ],
  "local-seo-for-junk-removal-companies": [
    {
      q: "How much does local SEO cost for a junk removal company?",
      a: "It depends on your market, competition and scope. Our plans start at $257 a month with no lock-in contract. See our pricing page or contact us for a recommendation based on your free audit.",
    },
    {
      q: "How long does local SEO take?",
      a: "There is no fixed timeline. Profile and listing improvements can show effects sooner, while new pages and authority take months, especially in large metros. Be cautious of anyone who promises results by a set date.",
    },
    {
      q: "Do you guarantee rankings or leads?",
      a: "No. No honest agency can. We focus on the work that improves your chances and report on what it produces.",
    },
    {
      q: "Should I use local SEO, Local Services Ads or Google Ads?",
      a: "Many junk removal companies use a mix. Ads, including Local Services Ads where available in your area, can bring calls quickly. Local SEO builds visibility that does not stop when the budget does. We will help you decide based on your numbers.",
    },
    {
      q: "Can a small owner-operator compete with national franchise brands?",
      a: "Often, yes, especially in the neighborhoods you actually serve. Local reviews, real job photos, clear pricing and strong local pages can compete well, though no one can guarantee a ranking.",
    },
    {
      q: "How should I set up my Google Business Profile if I travel to customers?",
      a: "Google says service-area businesses that do not serve customers at their address should remove it and enter the areas they serve. We handle this in our Google Maps SEO service.",
    },
    {
      q: "Do I need a page for every city I serve?",
      a: "Only for places you genuinely serve and can write something specific about, such as local jobs and reviews. Near-identical pages with different town names can fall under Google's doorway abuse policy.",
    },
    {
      q: "How many reviews do I need?",
      a: "There is no magic number. BrightLocal's 2026 survey found 47% of consumers will not use a business with fewer than 20 reviews, and 74% only care about recent ones. Aim for a steady stream of genuine reviews.",
    },
    {
      q: "Does AI search matter for junk removal?",
      a: "Increasingly. BrightLocal's 2026 survey found AI tools rose from 6% to 45% of sources consumers use to find local businesses. Accurate profiles, listings, reviews and clear website content support visibility in Google and AI assistants, though nothing guarantees a recommendation.",
    },
    {
      q: "Do you only work with Maryland companies?",
      a: "No. We are based in Maryland and serve junk removal and other local businesses across the United States.",
    },
    {
      q: "What do you need from me to get started?",
      a: "Your website address and a few minutes. We start with the free audit, then talk through what we find and what to fix first.",
    },
  ],
  ...articleFaqs,
};
