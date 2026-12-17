import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Ask three AI assistants for the best plumber, dentist, or roofer in your city and you’ll probably get three different lists. Business owners often assume that means something is wrong with their profile or that one of the tools is broken. In most cases, it’s neither. The tools are doing different things with different data, and the disagreement is large enough to measure.",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we help local businesses with both traditional SEO and AI visibility, and this is one of the questions we hear most: “I show up in Gemini but not ChatGPT. What am I doing wrong?” This guide explains what the research shows about AI local business recommendations, why the tools disagree, and what a local business can do about it. We’ll label what comes from published research (much of it from companies that sell local marketing software), what the companies themselves have said, and what is our own judgment.",
  },
  {
    type: "h2",
    content: "The Short Answer",
  },
  {
    type: "p",
    content: "ChatGPT, Gemini, and Perplexity pull from different local data sources, weigh ratings and reviews differently, cite different kinds of pages, and generate answers that can vary from one run to the next. So their shortlists overlap far less than most people expect. The practical lesson isn’t to chase one tool. It’s to be accurate, consistent, and well reviewed in all the places they look.",
  },
  {
    type: "image",
    content: [
      "/images/ai-local-business-recommendations-differ-2.jpg",
      "Two hands holding a phone that shows a text message conversation on its screen",
      "Customers now ask assistants for local recommendations, and each assistant answers from different sources.",
    ],
  },
  {
    type: "h2",
    content: "What the Research Shows",
  },
  {
    type: "p",
    content: "Several large studies have tried to measure the disagreement. None is perfect, and several come from vendors with a stake in local marketing, so we’d treat them as strong evidence of a pattern, not exact figures.",
  },
  {
    type: "h3",
    content: "Yext’s four-engine comparison",
  },
  {
    type: "p",
    content: "Yext analyzed [491,972 shared local query-market cases](https://www.yext.com/research/articles/four-ais-four-different-answers) from February through August 2026, asking Gemini, ChatGPT, Perplexity, and Claude the same unbranded questions in the form “top 10 [category] near [neighborhood].” All four engines chose the same top business in 4% of cases, and chose four different top businesses in 48%. Each engine named about seven businesses, but the four lists combined averaged 23 distinct businesses.",
  },
  {
    type: "h3",
    content: "SOCi’s Local Visibility Index",
  },
  {
    type: "p",
    content: "SOCi’s [2026 index](https://soci.ai/news/in-ai-driven-discovery-few-brands-are-chosen-most-disappear/) looked at roughly 350,000 locations across 2,751 multi-location brands. ChatGPT recommended 1.2% of those locations, Perplexity 7.4%, and Gemini 11%, compared with 35.9% for Google’s local 3-pack. As [Search Engine Land reported](https://searchengineland.com/ai-local-visibility-report-2026-468085), business profile information was about 68% accurate on ChatGPT and Perplexity and 100% accurate on Gemini, which SOCi says is grounded in Google Maps.",
  },
  {
    type: "h3",
    content: "A moving target",
  },
  {
    type: "p",
    content: "In November 2026, SOCi [previewed its 2027 index](https://www.morningstar.com/news/accesswire/1249874msn/soci-research-finds-a-high-bar-for-brand-visibility-in-local-ai-recommendations): across ChatGPT, Gemini, and Claude, the average brand appeared in AI recommendations 36.1% of the time, about the same as the 3-pack. That’s a different platform mix and a much larger query set, so the figures aren’t directly comparable with January’s. But it shows how quickly these numbers move. Treat any AI visibility statistic as a snapshot.",
  },
  {
    type: "table",
    content: [
      ["Study", "What was tested", "Main finding"],
      ["Yext, Feb–Aug 2026", "491,972 local cases across four engines", "Same top business 4% of the time; four different top picks 48%"],
      ["SOCi, January 2026", "About 350,000 brand locations", "Recommendation rates of 1.2% (ChatGPT), 7.4% (Perplexity), 11% (Gemini)"],
      ["SOCi, November 2026 preview", "3 million queries across ChatGPT, Gemini, Claude", "Average brand appeared 36.1% of the time; visibility growing"],
    ],
  },
  {
    type: "p",
    content: "Two limits apply. SOCi measures multi-location brands, not independent local shops, so a single-location business may see different results. And Yext’s prompts were generic category searches; a customer asking about a specific need may get different answers. Smaller independent tests we’ve seen report similarly low overlap, but they’re small and we’d lean on the larger studies.",
  },
  {
    type: "h2",
    content: "Why the Tools Disagree",
  },
  {
    type: "h3",
    content: "1. They use different local data sources",
  },
  {
    type: "p",
    content: "SOCi’s November analysis says all three top platforms use local grounding augmented by web search. Gemini draws on Google Maps, Claude appears to use the Google Places API, and ChatGPT’s most significant public partner for local results is now Yelp. Perplexity searches the live web and cites the pages it finds. Google’s own [Ask Maps announcement](https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/) describes drawing on information from more than 300 million places and reviews from more than 500 million contributors, which is why a strong Google profile matters so much for Gemini-powered surfaces.",
  },
  {
    type: "p",
    content: "If one tool leans on Google Maps and another leans on Yelp, a business that’s strong on one and thin on the other will show up unevenly. That’s not a bug. It’s a different map.",
  },
  {
    type: "h3",
    content: "2. They cite different kinds of sources",
  },
  {
    type: "p",
    content: "Yext’s analysis of [17.2 million AI citations](https://www.yext.com/research/explainers/does-every-ai-read-you-the-same/) found that 90.6% pointed to a brand’s own website or its profiles on maps, directories, and apps, so the sources you control matter most. But the mix varied. For food and drink businesses, Claude took 24% of its citations from reviews and social media while Gemini took under 3%, and ChatGPT took 63% from directory platforms. SOCi found AI tools typically cite three to six sources for each local answer, and that the business website, especially location-specific pages, ranks second overall behind Google Maps and Yelp.",
  },
  {
    type: "h3",
    content: "3. They weigh ratings and reviews differently",
  },
  {
    type: "p",
    content: "SOCi found brands likely to be recommended (ranks 1 to 5) averaged about 4.2 to 4.3 stars across platforms, and those at risk of being left out averaged around 4.0. Review volume could offset a lower rating, but by very different amounts: a 0.2-star deficit could be made up with 4% more reviews on ChatGPT, 14% more on Claude, and 64% more on Gemini. Yext found that businesses all four AIs ranked first earned about 12.2 new reviews a month, compared with 1.9 for the typical business, though that’s an association, not proof of cause. Ratings help but don’t decide: in Yext’s data, the highest-rated business in a list ranked first only 40% of the time.",
  },
  {
    type: "h3",
    content: "4. Answers aren’t fixed",
  },
  {
    type: "p",
    content: "Yext notes that a subjective local recommendation can vary even across repeated runs of the same model. Answers can also shift with how a question is phrased and, on some tools, with location and account context. There is no single, stable “AI ranking” to track the way there is a rank for a keyword. A business appearing in one test run and not the next doesn’t necessarily mean it lost visibility.",
  },
  {
    type: "h2",
    content: "What This Means for Local Businesses",
  },
  {
    type: "h3",
    content: "Don’t optimize for one assistant",
  },
  {
    type: "p",
    content: "Because the tools use different sources, a strategy built around only one can leave you invisible in the others. The better approach is to cover the shared foundation: accurate data, strong reviews, and a clear website.",
  },
  {
    type: "h3",
    content: "Google still anchors the decision",
  },
  {
    type: "p",
    content: "BrightLocal’s 2026 research, [reported by EMARKETER](https://www.emarketer.com/content/shoppers-use-ai-find-local-businesses--then-double-check-on-google), found 75% of consumers who used AI to find a local business checked Google or Maps before contacting it. Yext’s [consumer survey](https://www.yext.com/resources/consumer-search-behaviors-findings) of 1,120 U.S. adults in March 2026 found nearly every AI user still verifies. AI may introduce you, but customers confirm elsewhere.",
  },
  {
    type: "h3",
    content: "Location pages help",
  },
  {
    type: "p",
    content: "Yext’s research associates location pages with a 2.9 times relative lift in being named by AI. It’s an association, and pages still need real, distinct content to be worth having.",
  },
  {
    type: "h2",
    content: "A Practical Playbook",
  },
  {
    type: "ul",
    content: [
      "Fix your Google Business Profile first. It feeds Maps and the Gemini-powered surfaces, and SOCi says Claude appears to use Google Places too. Check categories, hours, services, address or service area, and phone number. Our [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) service covers this.",
      "Claim and complete your Yelp listing, even if you’re not a restaurant. SOCi says Yelp powers local AI answers across a broad range of industries and is ChatGPT’s most significant public partner for local results.",
      "Cover the secondary listings. SOCi found tools often check Facebook, Yellow Pages, and BBB, and that many brands lack complete profiles there.",
      "Make your website the clearest source. State what you do, where, how pricing works, and how to book, with real service and location pages. See our [local SEO](https://www.rizingmetrics.com/services/local-seo) and [SEO content services](https://www.rizingmetrics.com/services/seo-content-services).",
      "Build a steady, genuine review flow on more than one platform. Follow Google’s review policies: no incentives, no gating, no scripting.",
      "Keep details consistent everywhere. Mismatched names, hours, or services across sources invite wrong answers. SOCi’s accuracy finding (68% on ChatGPT and Perplexity) shows how often details get garbled.",
      "Earn credible local mentions. Local press, associations, and partner links give AI tools more to find. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) work focuses on mentions a real person would respect.",
      "Test your visibility the right way. Once a month, run the same ten prompts (for example, “best [service] in [city]” and “[service] near [neighborhood]”) across ChatGPT, Gemini, and Perplexity. Run each several times, note which businesses appear and whether the details are right, and log the results. Treat the output as a sample, not a ranking.",
    ],
  },
  {
    type: "h2",
    content: "What Doesn’t Work",
  },
  {
    type: "ul",
    content: [
      "Gaming the answers. Google’s [spam policies](https://developers.google.com/search/docs/essentials/spam-policies) now describe spam as including attempts to manipulate generative AI responses in Google Search, alongside ranking manipulation. Hidden text, fake reviews, and prompt tricks are risky and unlikely to hold up.",
      "Special files and markup. Google says no special markup or llms.txt file is needed for its AI features. Other tools may behave differently, but we haven’t seen reliable evidence that a file guarantees recommendations anywhere.",
      "Chasing a single number. With answers varying by run, tool, and wording, an “AI rank” is mostly noise. Track patterns over time instead.",
    ],
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "We’re a Maryland-based SEO and AI visibility agency working with local businesses in Southern Maryland and across the United States. At Rizing Metrics, we believe AI local visibility is built on the same things that make a business easy to find and trust everywhere: accurate listings, honest reviews, and a clear website. Our [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization), [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization), [local SEO](https://www.rizingmetrics.com/services/local-seo), and [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) services work together to cover your profile, your site, and your third-party presence.",
  },
  {
    type: "h3",
    content: "What we don’t do",
  },
  {
    type: "ul",
    content: [
      "We don’t guarantee that any AI tool will recommend your business.",
      "We don’t write, buy, or incentivize reviews.",
      "We don’t use hidden text or other tricks to manipulate AI answers.",
      "We don’t claim to know how any AI company’s systems work beyond what they’ve said publicly.",
    ],
  },
  {
    type: "tip",
    content: "If you’d like to see how you show up today, start with our [free AI audit](https://www.mygrowthos.ai/) or [book a free 15-minute consultation](https://www.rizingmetrics.com/contact). We’ll tell you plainly what we’d fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "Why do ChatGPT, Gemini, and Perplexity recommend different local businesses?",
    a: "They use different local data sources, weigh ratings and reviews differently, cite different types of pages, and generate answers that can vary between runs. Yext found four AI engines chose the same top local business in just 4% of cases.",
  },
  {
    q: "Which AI tool should local businesses focus on?",
    a: "We wouldn’t pick one. Google Business Profile matters for Gemini-powered surfaces, Yelp matters for ChatGPT, and the open web matters for Perplexity, so the safest approach is accurate, consistent information across all of them.",
  },
  {
    q: "Does ranking well on Google guarantee AI recommendations?",
    a: "No. SOCi’s 2026 data found AI tools were far more selective than Google’s local 3-pack, although its November preview suggests AI recommendation rates are growing. Strong Google visibility helps but doesn’t guarantee anything elsewhere.",
  },
  {
    q: "Where does Gemini get local business information?",
    a: "SOCi says Gemini draws on Google Maps. Google’s Ask Maps draws on information from more than 300 million places and reviews from more than 500 million contributors.",
  },
  {
    q: "Does Yelp matter for ChatGPT?",
    a: "According to SOCi, Yelp is ChatGPT’s most significant public partner for local results, and Yelp appears in local AI answers across many industries, not just restaurants.",
  },
  {
    q: "Do reviews affect AI recommendations?",
    a: "Research suggests so. SOCi found recommended brands averaged higher ratings, and Yext found top-picked businesses earned far more new reviews per month. Both are associations, and the tools weigh reviews differently.",
  },
  {
    q: "Why does my business appear in one test and not the next?",
    a: "AI answers aren’t fixed. Yext notes recommendations can vary even across repeated runs, and wording, location, and context can change results. Test several times and look for patterns.",
  },
  {
    q: "Should I add schema markup or llms.txt for AI search?",
    a: "Google says neither is needed for its AI features. Accurate profiles, a clear website, and honest reviews have much stronger support.",
  },
  {
    q: "How can I check how AI tools describe my business?",
    a: "Run the same set of prompts across ChatGPT, Gemini, and Perplexity monthly, repeat each a few times, and log which businesses appear and whether details are accurate. Treat results as estimates.",
  },
  {
    q: "Can an agency guarantee AI recommendations?",
    a: "No. These systems change quickly and aren’t publicly documented in detail. A good agency can improve what you control and measure the results honestly.",
  },
];
