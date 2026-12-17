import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "A customer opens ChatGPT and types, \"Who's a good electrician near me who does panel upgrades?\" A few seconds later, they have a short list of names. Maybe yours is on it. Maybe it isn't. Maybe a competitor is, with details that are out of date.",
  },
  {
    type: "p",
    content: "If you've tried that search for your own business and felt uneasy, you're in good company. Customers are doing it. BrightLocal's 2026 Local Consumer Review Survey of 1,002 US adults, as [reported by DesignRush](https://news.designrush.com/ai-local-business-discovery-website-strategy), found 45% had used ChatGPT or other generative AI tools to find local businesses in the past year, up from 6% the year before. Most still cross-checked a recommendation before contacting a business, which means the decision is shaped by what ChatGPT says and by what customers find when they verify it.",
  },
  {
    type: "p",
    content: "This guide is a practical, step-by-step process for getting your business recommended by ChatGPT, written for owners and marketing managers, not just SEOs. We'll tell you plainly what's known and what isn't. OpenAI hasn't published how ChatGPT chooses which businesses to recommend, and nobody, including us, can guarantee a recommendation. What we can give you is a sequence of steps, grounded in documentation and research, that improves your odds and makes your business easier to find and describe correctly.",
  },
  {
    type: "image",
    content: [
      "/images/get-business-recommended-by-chatgpt.png",
      "Two small business owners in aprons holding a 'Yes, we're open' sign outside their shop",
      "Being reachable, consistent, credible and clear is what gets a business recommended.",
    ],
  },
  {
    type: "h2",
    content: "The Short Answer",
  },
  {
    type: "p",
    content: "You can't apply to be in ChatGPT, and you can't pay to be organically recommended. ChatGPT searches the web and draws on sources it can reach and trust, so the way to get recommended is to be:",
  },
  {
    type: "ul",
    content: [
      "Reachable. Its crawler can access your site.",
      "Consistent. Your business details match everywhere.",
      "Credible. You have reviews, mentions, and proof that others confirm.",
      "Clear. Your pages answer the questions customers ask, directly.",
    ],
  },
  {
    type: "p",
    content: "Everything in this guide serves one of those four goals.",
  },
  {
    type: "h2",
    content: "What We Know About How ChatGPT Chooses Businesses",
  },
  {
    type: "p",
    content: "Here's the evidence, kept in three buckets.",
  },
  {
    type: "p",
    content: "What OpenAI has documented. OpenAI's [crawler documentation](https://developers.openai.com/api/docs/bots) says OAI-SearchBot is used to surface websites in ChatGPT's search features, and that sites opted out of it won't be shown in ChatGPT search answers. OpenAI recommends allowing it in robots.txt. It does not describe how ChatGPT ranks or recommends businesses.",
  },
  {
    type: "p",
    content: "What researchers have observed:",
  },
  {
    type: "ul",
    content: [
      "BrightLocal's [study of ChatGPT search sources](https://www.brightlocal.com/research/uncovering-chatgpt-search-sources/), based on 800 local searches, found 58% of sources were business websites, 27% business mentions, and 15% directories.",
      "Insites' [2026 AI Visibility Report](https://insites.com/blog/what-ai-uses-to-choose-local-businesses-and-what-it-ignores/) of 10,000 businesses found a business's own website was the most frequently cited source.",
      "BrightLocal's [local AI visibility study](https://www.brightlocal.com/research/local-ai-visibility-study/) found ChatGPT returns more than four businesses per prompt on average.",
      "The 8ight.AI study, [reported by PPC Land](https://ppc.land/chatgpt-names-3-4-of-tested-local-firms-with-under-25-reviews-8ight-finds/), found ChatGPT named only 3.4% of tested local firms with fewer than 25 reviews.",
      "SOCi's 2026 Local Visibility Index, as [summarized by the Cannabis Industry Journal](https://cannabisindustryjournal.com/tag/chatgpt/), found ChatGPT recommended about 1.2% of the 350,000 locations analyzed, a reminder of how selective these answers are.",
    ],
  },
  {
    type: "p",
    content: "What's still unknown. The exact signals, their weights, and the data partners behind local recommendations. WebFX reports that Yelp has [licensed its data to OpenAI](https://www.webfx.com/blog/ai/yelp-chatgpt/), though it also notes that OpenAI hasn't published how it ranks local businesses and that its own spot check found no visible Yelp citations. We treat that as a possible signal, not a confirmed one.",
  },
  {
    type: "p",
    content: "The studies are correlations from different datasets, so treat them as directional. They do point the same way: websites, consistency, reviews, and third-party presence.",
  },
  {
    type: "h2",
    content: "Step 1: Find Out What ChatGPT Says About You Today",
  },
  {
    type: "p",
    content: "Before changing anything, take a baseline. It takes about an hour and shows you where to focus.",
  },
  {
    type: "p",
    content: "Build a prompt set of 15 to 20 questions your customers might ask. Mix four types:",
  },
  {
    type: "table",
    content: [
      ["Prompt type", "Examples"],
      ["Category", "\"Best [service] in [city]\" / \"Who should I call for [problem] in [area]?\""],
      ["Qualification", "\"How do I choose a [provider type]?\" / \"What should [service] cost in [city]?\""],
      ["Comparison", "\"[Your business] vs. [competitor]\""],
      ["Brand", "\"What is [your business] known for?\" / \"Is [your business] reputable?\""],
    ],
  },
  {
    type: "p",
    content: "Run each prompt several times on different days, in a logged-out or fresh session where you can, and note:",
  },
  {
    type: "ul",
    content: [
      "Were you named? Where in the answer?",
      "Were the details correct: services, address, hours, phone, area served?",
      "Which sources were cited?",
      "Which competitors appeared, and how were they described?",
    ],
  },
  {
    type: "p",
    content: "Results vary from run to run. SparkToro's research with Gumshoe.ai found AI tools [rarely returned the same brand list twice](https://www.searchenginejournal.com/ai-recommendations-change-with-nearly-every-query-sparktoro/), so a single answer proves little. Look for patterns across many runs. Our guide to measuring AI chatbot visibility explains the method in more detail.",
  },
  {
    type: "p",
    content: "Save this baseline. It's your before picture, and it's how you'll know whether anything worked.",
  },
  {
    type: "h2",
    content: "Step 2: Make Sure ChatGPT's Crawler Can Reach Your Site",
  },
  {
    type: "p",
    content: "This is the most concrete step OpenAI itself recommends. Ask whoever manages your website to check three things:",
  },
  {
    type: "ul",
    content: [
      "robots.txt allows OAI-SearchBot.",
      "Your firewall, CDN, or security plugin isn't blocking or throwing errors at OpenAI's published IP ranges.",
      "Your key pages are indexable and load as readable text.",
    ],
  },
  {
    type: "p",
    content: "OpenAI notes that changes can take about 24 hours to register. Note that GPTBot, which relates to training, is a separate setting from OAI-SearchBot, which relates to search, so you can decide each deliberately. We cover the technical details in our guide to ChatGPT SEO optimization.",
  },
  {
    type: "h2",
    content: "Step 3: Make Your Business Details Identical Everywhere",
  },
  {
    type: "p",
    content: "When ChatGPT combines several sources and they disagree, it may describe you wrongly or leave you out. In Insites' data, a large share of businesses AI tools knew about were described inaccurately, with wrong addresses, hours, or services.",
  },
  {
    type: "p",
    content: "Create a one-page reference with your exact:",
  },
  {
    type: "ul",
    content: [
      "Business name (as it appears on your signage and legal documents)",
      "Address, or service area if you don't serve customers at a location",
      "Phone number and website URL",
      "Hours, including holidays",
      "Primary services, in the wording you want repeated",
      "A one-sentence description",
    ],
  },
  {
    type: "p",
    content: "Then check every place your business appears and make them match: your website, Google Business Profile, Yelp, Facebook, Apple Maps, Bing Places, BBB, and your industry directories. Fix duplicates and remove old listings with outdated information. This is tedious, and it's among the highest-return tasks on this list.",
  },
  {
    type: "h2",
    content: "Step 4: Complete and Maintain Your Google Business Profile",
  },
  {
    type: "p",
    content: "Even though OpenAI hasn't confirmed how it uses Google data, your profile is one of the most visible descriptions of your business on the web, and it feeds other tools too. Fill in every field honestly:",
  },
  {
    type: "ul",
    content: [
      "Primary and secondary categories that match what you actually do.",
      "Services, with short descriptions.",
      "Service areas (or your address, if customers visit you).",
      "Hours, including holiday hours.",
      "A customer-focused description.",
      "Recent, real photos.",
    ],
  },
  {
    type: "p",
    content: "Respond to every review. Our [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) work begins with this profile.",
  },
  {
    type: "h2",
    content: "Step 5: Claim the Platforms That Describe You",
  },
  {
    type: "p",
    content: "Beyond Google, AI tools draw on directories and review platforms. BrightLocal's [directory research](https://www.brightlocal.com/resources/ai-directory-sources/) identified 415 directories used as sources when an AI tool looks up a local business, so the landscape is broad and varies by industry. Start with the essentials:",
  },
  {
    type: "ul",
    content: [
      "Yelp and Facebook, if they apply to your business.",
      "Apple Maps and Bing Places.",
      "BBB.",
      "The major directories in your trade, such as Angi, Thumbtack, or professional associations for home services, or the relevant medical, legal, or industry directories for other fields.",
    ],
  },
  {
    type: "p",
    content: "Prioritize accuracy over volume. Twenty accurate profiles beat two hundred inconsistent ones. If you want to be recommended when someone asks ChatGPT for options in your area, this is the closest thing to \"getting listed\" there is: being present, correct, and complete on the sources it reads.",
  },
  {
    type: "h2",
    content: "Step 6: Build a Review System, Not a Review Request",
  },
  {
    type: "p",
    content: "Reviews appear in both the research and in customers' own verification habits. Insites found businesses visible to AI averaged 133 Google reviews versus 11 for businesses AI tools couldn't see, and the 8ight.AI study found ChatGPT named few firms with fewer than 25 reviews. Both are correlations, not proof, but the direction is consistent.",
  },
  {
    type: "p",
    content: "A system works better than occasional asks:",
  },
  {
    type: "ul",
    content: [
      "Ask at the right moment. Right after a successful job or visit, while the experience is fresh.",
      "Make it effortless. A direct link or QR code to your review page.",
      "Invite detail. Suggest customers mention what service they received and where. Reviews that say \"replaced our water heater in Towson in one afternoon\" give both people and AI tools more to work with than \"great service.\"",
      "Respond to every review. Thank people, and address problems professionally.",
      "Never buy, trade, or fake reviews. It violates platform policies, risks your profile, and erodes the trust AI tools are trying to measure.",
    ],
  },
  {
    type: "h2",
    content: "Step 7: Write Pages That Answer Recommendation-Style Questions",
  },
  {
    type: "p",
    content: "Since business websites were the largest source in the research, your site is where you control the story. Look at your baseline prompts from Step 1 and make sure you have a clear page for each question a customer might ask:",
  },
  {
    type: "ul",
    content: [
      "Service pages: one per core service, covering what's included, who it's for, what affects price, how long it takes, and what happens first.",
      "Location or service-area pages: for each area you genuinely serve, with real local detail, not a template with the city name swapped.",
      "A \"how to choose\" page: an honest guide to what to look for in a provider in your field, including credentials, questions to ask, and red flags. Pages like this are exactly what people ask AI tools about.",
      "A pricing page or guide: ranges and the factors that move them, using your own real numbers.",
      "An About page: who you are, how long you've operated, your licenses, insurance, and team.",
    ],
  },
  {
    type: "p",
    content: "Put the answer first, use descriptive headings, keep paragraphs short, and put key facts in plain page text, not only in images or scripts. Studies suggest early content and headings that match the question get cited most. Our AI content optimization checklist covers the details.",
  },
  {
    type: "h2",
    content: "Step 8: Add Proof That Others Can Verify",
  },
  {
    type: "p",
    content: "ChatGPT is more likely to describe a business confidently if there's evidence to point to. Add:",
  },
  {
    type: "ul",
    content: [
      "Licenses, certifications, insurance, and memberships, with numbers or links where appropriate.",
      "Real project photos and short descriptions.",
      "Named team members with bios.",
      "Awards, but only genuine ones, linked to the source.",
      "Case-style descriptions of real jobs, with permission, and no invented results.",
    ],
  },
  {
    type: "p",
    content: "Avoid vague superlatives. \"Best in the city\" can't be verified, while \"family-owned since 2009, licensed in Maryland, 4.8 stars across 212 reviews\" can. Update those numbers regularly.",
  },
  {
    type: "h2",
    content: "Step 9: Earn Mentions From Other Websites",
  },
  {
    type: "p",
    content: "In BrightLocal's ChatGPT source study, business mentions were more than a quarter of sources. Third-party confirmation of who you are matters:",
  },
  {
    type: "ul",
    content: [
      "Local news and community publications.",
      "Chamber of commerce and business association pages.",
      "Sponsorships and charity involvement.",
      "Supplier, manufacturer, and partner pages that list you.",
      "Industry blogs and podcasts where you contribute expertise.",
      "Reputable local roundups, where you've been chosen on the merits.",
    ],
  },
  {
    type: "p",
    content: "Earn these honestly. Google specifically says seeking inauthentic mentions isn't as helpful as it might seem, and manufactured coverage is easy for readers to spot. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) work focuses on earning coverage that's worth having, and our guide to AI citation and brand mentions optimization explains why mentions matter alongside links.",
  },
  {
    type: "h2",
    content: "Step 10: Monitor, Fix, and Repeat",
  },
  {
    type: "p",
    content: "Rerun your prompt set monthly and compare to your baseline. When ChatGPT says something wrong, trace it to its source, such as an old directory listing, a stale page, or a conflicting profile, and fix it there. You can't edit ChatGPT's answer directly, but you can fix what it reads. Keep a simple log:",
  },
  {
    type: "table",
    content: [
      ["Month", "Mention rate", "Details correct?", "New sources cited", "Calls/leads from AI", "Actions taken"],
      ["Baseline", "", "", "", "", ""],
      ["Month 1", "", "", "", "", ""],
      ["Month 2", "", "", "", "", ""],
    ],
  },
  {
    type: "p",
    content: "Also add one question to your intake form or phone script: \"How did you hear about us?\" with \"ChatGPT or another AI assistant\" as an option. That tells you more about real impact than any dashboard.",
  },
  {
    type: "h2",
    content: "A 90-Day Plan",
  },
  {
    type: "p",
    content: "This is our suggested sequence, not a promised timeline.",
  },
  {
    type: "table",
    content: [
      ["Period", "Focus", "Key tasks"],
      ["Days 1 to 14", "Baseline and access", "Run the prompt set, check OAI-SearchBot access, build your one-page fact sheet"],
      ["Days 15 to 45", "Fix and consolidate", "Correct inconsistent listings, complete your Google profile, claim key platforms, start a review system"],
      ["Days 46 to 75", "Build", "Publish or improve your service, location, pricing, and \"how to choose\" pages; add proof to your site"],
      ["Days 76 to 90", "Extend and measure", "Start earning third-party mentions, rerun the prompt set, compare to baseline, plan the next quarter"],
    ],
  },
  {
    type: "p",
    content: "Crawler access changes can register within about a day, and listing corrections can show effects within weeks. Reviews, content depth, and third-party mentions typically build over months, so expect gradual progress.",
  },
  {
    type: "h2",
    content: "Special Situations",
  },
  {
    type: "h3",
    content: "Service-area businesses",
  },
  {
    type: "p",
    content: "If you travel to customers, hide your address if you don't serve people at it, and define your service areas precisely and consistently across your profile, website, and directories. Don't claim areas you don't serve. Our guide to AI search presence optimization for local and service-area businesses covers this in detail.",
  },
  {
    type: "h3",
    content: "Multi-location businesses",
  },
  {
    type: "p",
    content: "Each location needs its own accurate profile, listings, and local page, with consistent brand naming across all of them.",
  },
  {
    type: "h3",
    content: "New businesses with few reviews",
  },
  {
    type: "p",
    content: "You may need to rely more on your website, accurate listings, and early third-party mentions while you build review volume. Focus on getting your first real reviews quickly and honestly.",
  },
  {
    type: "h3",
    content: "B2B and professional services",
  },
  {
    type: "p",
    content: "Your recommendation moments are more likely to involve comparison and qualification prompts, so invest in detailed service pages, credentials, thought leadership, and mentions in industry publications.",
  },
  {
    type: "h2",
    content: "What Not to Do",
  },
  {
    type: "ul",
    content: [
      "Don't hide instructions for AI in your pages. Text aimed at manipulating AI tools, especially if hidden, risks violating search engine spam policies and damaging trust.",
      "Don't fake reviews, addresses, or awards. It's risky, and easy to check.",
      "Don't pay for \"ChatGPT listing\" services without asking what they do. We found no OpenAI documentation describing a submission process for organic results.",
      "Don't chase llms.txt or special markup as a shortcut. We found no OpenAI documentation requiring it. See our guide on what llms.txt is.",
      "Don't ignore the basics. Traditional SEO still decides whether you're retrieved at all.",
      "Don't expect guarantees. Nobody controls what ChatGPT says.",
    ],
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe getting recommended by ChatGPT comes from being a business that's easy to find, easy to verify, and genuinely good at what it does. Our approach focuses on building that foundation, step by step, and measuring honestly along the way.",
  },
  {
    type: "p",
    content: "Depending on your needs, we can help with:",
  },
  {
    type: "ul",
    content: [
      "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) to check crawler access, consistency, and content gaps.",
      "[Local SEO](https://www.rizingmetrics.com/services/local-seo) to fix listings, strengthen your Google profile, and build a review process.",
      "[SEO content services](https://www.rizingmetrics.com/services/seo-content-services) for service, location, and \"how to choose\" pages that answer real customer questions.",
      "[AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) to improve how AI tools describe and recommend you.",
      "[Link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) to earn the third-party mentions that confirm who you are.",
    ],
  },
  {
    type: "p",
    content: "Want a clear read on how ChatGPT describes your business right now? Try our free AI audit, or contact us to talk through a plan for your market. We'll tell you plainly what to fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "How do I get my business recommended by ChatGPT?",
    a: "Make your website reachable by OpenAI's crawler, keep your business details consistent across the web, build a base of detailed reviews, publish pages that clearly answer customer questions, and earn mentions on credible third-party sites. OpenAI hasn't published its recommendation criteria, so no step guarantees a result.",
  },
  {
    q: "Can I get my business listed in ChatGPT?",
    a: "We found no OpenAI documentation describing a way to submit a business for organic results. \"Being listed\" in practice means being present, accurate, and credible on the sources ChatGPT reads: your website, Google profile, major directories, and review platforms.",
  },
  {
    q: "Can I pay to be recommended by ChatGPT?",
    a: "OpenAI's documentation mentions advertising on ChatGPT, which is a separate channel with its own rules. We found nothing suggesting that advertising influences organic recommendations.",
  },
  {
    q: "Why doesn't ChatGPT mention my business?",
    a: "Common causes include a blocked crawler, inconsistent or incomplete listings, few reviews, thin website content, and a weak third-party footprint. A baseline prompt test and a site audit usually reveal which applies.",
  },
  {
    q: "How many reviews do I need?",
    a: "There's no published threshold. One study found ChatGPT named only 3.4% of tested local firms with fewer than 25 reviews, and another found businesses visible to AI averaged 133 Google reviews versus 11 for those that weren't. These are correlations, so focus on steady, honest, detailed reviews.",
  },
  {
    q: "Does my website matter, or just my Google profile?",
    a: "Both. Research suggests business websites are among the most frequently cited sources, and your Google profile is one of the most visible descriptions of your business. Make sure they agree.",
  },
  {
    q: "What is ChatGPT visibility optimization?",
    a: "It is the work of improving how often and how accurately ChatGPT mentions, cites, and describes your business. It combines crawler access, consistent information, reviews, clear content, and third-party mentions.",
  },
  {
    q: "Should I allow OAI-SearchBot?",
    a: "If you want your site to appear in ChatGPT search results, OpenAI recommends allowing OAI-SearchBot in robots.txt and permitting requests from its published IP ranges. Sites that opt out won't be shown in ChatGPT search answers.",
  },
  {
    q: "How do I check whether ChatGPT is recommending me?",
    a: "Run a set of realistic prompts several times on different days and record how often you're named, whether the details are correct, and which sources appear. Add a \"how did you hear about us?\" option for AI assistants. Track patterns, not single answers.",
  },
  {
    q: "How long does it take to get recommended by ChatGPT?",
    a: "There's no reliable timeline. Crawler access and listing corrections can show effects within days to weeks, while reviews, content, and mentions build over months. Measure monthly.",
  },
  {
    q: "What if ChatGPT says something wrong about my business?",
    a: "Find where the wrong detail comes from, such as an outdated listing, an old page, or a conflicting profile, and correct it at the source. You can't edit ChatGPT's answer directly, but you can fix what it reads.",
  },
  {
    q: "Can an SEO agency guarantee ChatGPT recommendations?",
    a: "No. An agency can fix your foundations, build content and listings, earn mentions, and set up honest measurement, but nobody controls what ChatGPT recommends. Be cautious of anyone who promises placement.",
  },
];
