import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Local SEO advice has a credibility problem. Every month brings a new “secret”: post daily on your profile, geotag your photos, stuff keywords into your reviews, add your city to your business name. Some of it does nothing. Some of it can get your listing suspended. And some of the things that genuinely work are so ordinary that they rarely make headlines.",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we work on local search every week, and we’ve found the most useful question is simple: what has evidence behind it? This guide sorts local search optimization into what Google documents, what independent testing supports, what expert opinion suggests, and what customers say they actually care about, so you can spend your time and budget where it matters.",
  },
  {
    type: "p",
    content: "We’ll be straightforward about limits. Nobody outside Google knows the exact formula, many tests are small, and no one can guarantee a map pack position.",
  },
  {
    type: "h2",
    content: "How We Separate What Works From What Doesn’t",
  },
  {
    type: "p",
    content: "Not all evidence is equal, so we use four levels:",
  },
  {
    type: "ul",
    content: [
      "Google-documented. What Google says in its own help pages. Strongest source, but it’s general and gives no weights.",
      "Independent tests. Controlled or case-study experiments, mainly from Sterling Sky. Useful, but often small, single-market, and sometimes several years old.",
      "Expert surveys. Whitespark’s annual [Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/) survey, which asks local search experts to score factors. It reflects informed opinion, not Google’s data.",
      "Consumer research. BrightLocal’s surveys of how real customers choose businesses. It doesn’t tell you how Google ranks, but it tells you what wins the customer once you’re visible.",
    ],
  },
  {
    type: "p",
    content: "When those levels agree, we’re confident. When they disagree, we say so.",
  },
  {
    type: "h2",
    content: "What Works Right Now",
  },
  {
    type: "h3",
    content: "1. Choosing the right primary category",
  },
  {
    type: "p",
    content: "This is the closest thing to a consensus in local SEO. In Whitespark’s 2026 survey of 47 local search experts, the primary Google Business Profile category was the top-scored factor for local pack and Maps results, ahead even of proximity. Google’s own [local ranking guidance](https://support.google.com/business/answer/7091) says complete, detailed business information helps it match your listing to relevant searches.",
  },
  {
    type: "p",
    content: "In practice: choose the category that most specifically describes your core service, add secondary categories that truly apply, and review them if your business has changed. We’d avoid switching categories casually. It’s a high-impact setting, and changes can shift how you’re matched to searches, so make the change deliberately and track the results.",
  },
  {
    type: "h3",
    content: "2. Keeping hours and details accurate",
  },
  {
    type: "p",
    content: "Whitespark’s survey added “open at the time of search” as a factor in its 2026 edition, and it landed in the top five. That fits Google’s advice to keep your business information up to date. Accurate hours, holiday hours, services, and contact details are simple, free, and easy to neglect. They also feed the AI tools that increasingly answer local questions, where a wrong detail can mean a wrong recommendation.",
  },
  {
    type: "h3",
    content: "3. Pointing your profile to the right page",
  },
  {
    type: "p",
    content: "Sterling Sky tested [which URL a profile links to](https://www.sterlingsky.ca/does-the-url-you-link-to-in-google-my-business-impact-ranking-in-the-local-pack/). For a law firm’s practitioner listings, changing the link from the homepage to a relevant, keyword-focused service page improved local pack visibility, and the result repeated on a second listing. It’s a small test, so we treat it as a strong lead rather than a law. But it matches common sense: send each profile to the page that best proves what the profile says. For a single-location business, that’s often the location page or homepage. For a multi-practitioner or multi-service setup, it can be a specific service page.",
  },
  {
    type: "h3",
    content: "4. A steady flow of genuine reviews",
  },
  {
    type: "p",
    content: "Google says review count and score are factors in local ranking. Whitespark’s experts rank high Google ratings in their top six, and BrightLocal’s consumer research found that 65% of consumers who rejected a local business did so for a review-related reason: negative reviews, low ratings, or too few or outdated ones. Reviews matter twice: once for ranking and again for the customer deciding whether to call.",
  },
  {
    type: "p",
    content: "How you collect them matters just as much. Google’s [Maps content policy](https://support.google.com/contributionpolicy/answer/7400114) prohibits offering incentives for reviews and discouraging negative reviews or selectively soliciting positive ones. It also says businesses shouldn’t pressure customers to review on the premises. What Google does encourage in its [review guidance](https://support.google.com/business/answer/3474122) is reminding customers with a direct link or QR code and replying to reviews. Google’s transparency report says it removed 188 million fake reviews in 2024 and may restrict profiles that repeatedly violate the policy, with a public alert on the listing. Shortcuts are not worth it.",
  },
  {
    type: "p",
    content: "What we recommend: ask every customer, make it a one-tap link, and reply to everyone. Aim for a steady rhythm, not a burst.",
  },
  {
    type: "image",
    content: [
      "/images/what-works-local-search-optimization-2.jpg",
      "A hand tapping a phone screen that asks a question and offers a simple yes or skip choice",
      "A one-tap link or QR code makes it easy for a customer to leave a genuine review.",
    ],
  },
  {
    type: "h3",
    content: "5. A website that backs up your profile",
  },
  {
    type: "p",
    content: "Google says your position in regular web results is a factor in local ranking, so SEO best practices apply to the site behind your profile. BrightLocal found 54% of consumers visit a business’s website after reading positive reviews. Real service pages and location pages (with genuine details, not just a swapped city name) make both the algorithm and the customer more confident. Our [local SEO](https://www.rizingmetrics.com/services/local-seo) and [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) focus here.",
  },
  {
    type: "h3",
    content: "6. Answering what customers actually want to know",
  },
  {
    type: "p",
    content: "When BrightLocal asked what matters most in choosing which business to contact, the top answers were clear and complete information (32%), best or most reviews (30%), and clear pricing (29%), per its [2026 local SEO statistics](https://www.brightlocal.com/learn/local-seo/local-seo-statistics/). That’s not a ranking factor, but it’s the difference between being seen and being chosen. State what you do, where, how pricing works, and how to book. The same clarity helps AI tools describe you correctly.",
  },
  {
    type: "h3",
    content: "7. Building real local prominence",
  },
  {
    type: "p",
    content: "Google says prominence draws on information from across the web, including links, articles, and directories. Local press mentions, sponsorships, associations, partner links, and credible directories all contribute. We prefer quality and relevance over volume, which is the approach behind our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) work.",
  },
  {
    type: "h3",
    content: "8. Being honest about your location",
  },
  {
    type: "p",
    content: "Whitespark’s experts also rate a visible profile address and a physical address in the searched city as notable factors, which is a disadvantage for service-area businesses that hide their address. That’s a reason to compete harder on reviews, content, and local mentions, not to fake an address or use a virtual office, which risks suspension.",
  },
  {
    type: "h2",
    content: "What Doesn’t Move Rankings (But Can Still Be Worth Doing)",
  },
  {
    type: "p",
    content: "The following findings come from Sterling Sky’s tests and are mostly small and not recent, so treat them as evidence against a tactic being a ranking shortcut, not as proof it’s useless.",
  },
  {
    type: "h3",
    content: "Google Business Profile posts",
  },
  {
    type: "p",
    content: "In a 2021 [Sterling Sky test](https://www.sterlingsky.ca/do-google-posts-impact-ranking/), tracking 441 keywords per location across a few inactive listings, posts had no measurable ranking effect. Sterling Sky notes posts can still help with engagement and sharing offers and events. We treat them as a customer-facing channel, not a ranking tactic.",
  },
  {
    type: "h3",
    content: "Keywords in review text",
  },
  {
    type: "p",
    content: "Another [Sterling Sky case study](https://www.sterlingsky.ca/does-the-text-of-a-google-review-affect-map-pack-rankings/) found adding keywords to reviews didn’t improve a business’s map pack ranking, although Whitespark’s experts have rated the factor higher. It’s one business, so the evidence is limited. Either way, never script or edit reviews. Google prohibits requesting specific content in reviews.",
  },
  {
    type: "h3",
    content: "Photos uploaded to the profile",
  },
  {
    type: "p",
    content: "[Sterling Sky’s photo test](https://www.sterlingsky.ca/photos-ranking-google-my-business/) found no measurable ranking effect from adding photos to a listing, while alt text on website photos had a minor effect. Photos still help customers see what they’re getting. They’re just not a ranking trick.",
  },
  {
    type: "h3",
    content: "Keyword-stuffed business names",
  },
  {
    type: "p",
    content: "Whitespark’s experts rate business-name keywords as influential, but Google’s guidelines require your real-world name, and violating them risks suspension. Understanding why competitors rank isn’t a license to copy.",
  },
  {
    type: "h2",
    content: "What’s Newer: AI Discovery and Ask Maps",
  },
  {
    type: "p",
    content: "Google introduced [Ask Maps](https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/) in March 2026, a Gemini-powered, conversational way to ask Maps complex questions, drawing on information from more than 300 million places and reviews from more than 500 million contributors. BrightLocal’s 2026 consumer survey found use of AI tools for local recommendations jumped from 6% to 45% in a year, but separate BrightLocal research reported by [EMARKETER](https://www.emarketer.com/content/shoppers-use-ai-find-local-businesses--then-double-check-on-google) found 75% of AI users checked Google or Maps before contacting a business.",
  },
  {
    type: "p",
    content: "Nobody outside Google knows exactly how these systems choose businesses, and we’d be wary of anyone who claims to. What works is the unglamorous version: accurate, consistent business information, honest reviews, clear service descriptions, and a website that says the same things as your profile. Google’s guide to [generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) points local businesses to Google Business Profile for visibility in AI responses and says there are no special technical requirements or markup needed. Our [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) work is built on that basis.",
  },
  {
    type: "h2",
    content: "A 30-Day Plan Built Only on What Works",
  },
  {
    type: "table",
    content: [
      ["Week", "Focus", "What to do"],
      ["1", "Profile foundation", "Verify your primary and secondary categories, hours, services, address or service area, and phone number. Point your profile to the best page."],
      ["2", "Consistency", "Compare your name, address, phone, and hours across your website and major directories. Fix mismatches."],
      ["3", "Reviews", "Set up a direct review link or QR code and a simple, consistent request process. Reply to every existing review."],
      ["4", "Website", "Strengthen your core service and location pages with real details, pricing guidance, photos from local work, and clear booking options."],
      ["Ongoing", "Measure", "Track calls, direction requests, form fills, and bookings, not just rankings. Test how you appear on Google, Maps, and Ask Maps monthly."],
    ],
  },
  {
    type: "h2",
    content: "Mistakes That Waste Time or Create Risk",
  },
  {
    type: "ul",
    content: [
      "Chasing tactics instead of fundamentals. Daily posts and photo tricks won’t fix a wrong category or a weak site.",
      "Buying, gating, or scripting reviews. Against Google’s policy, and risky.",
      "Faking an address, a virtual office, or a duplicate listing.",
      "Letting details drift. Hours and services change, and so should your profile.",
      "Trusting a single ranking report. Local results vary by searcher location and personalization.",
      "Expecting guarantees. No one can promise a map pack position.",
    ],
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "We’re a Maryland-based SEO and AI visibility agency, working with local businesses in Southern Maryland and across the United States. At Rizing Metrics, we believe local search optimization should focus on what’s accurate, honest, and measurable. Our [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization), [local SEO](https://www.rizingmetrics.com/services/local-seo), [technical SEO](https://www.rizingmetrics.com/services/technical-seo), and [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) services work together to cover your profile, your site, and your local reputation.",
  },
  {
    type: "h3",
    content: "What we don’t do",
  },
  {
    type: "ul",
    content: [
      "We don’t guarantee map pack rankings or AI recommendations.",
      "We don’t write, buy, gate, or incentivize reviews.",
      "We don’t create fake addresses, duplicate profiles, or keyword-stuffed names.",
      "We don’t claim results we can’t show.",
    ],
  },
  {
    type: "tip",
    content: "If you’re not sure where to start, run our [free AI audit](https://www.mygrowthos.ai/) or [book a free 15-minute consultation](https://www.rizingmetrics.com/contact). We’ll tell you plainly what we’d fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What actually works in local search optimization right now?",
    a: "The best-supported basics are the right primary category, accurate hours and details, a genuine and steady flow of reviews, a website that supports your profile, clear information customers can act on, and real local prominence.",
  },
  {
    q: "What is the most important local SEO factor?",
    a: "Google says local results are based primarily on relevance, distance, and prominence. In Whitespark’s 2026 expert survey, the primary Google Business Profile category was the top-scored local pack factor.",
  },
  {
    q: "Do Google Business Profile posts help rankings?",
    a: "Sterling Sky’s 2021 test found no measurable ranking impact, though posts can support engagement. We treat them as optional customer communication.",
  },
  {
    q: "Do keywords in reviews help me rank?",
    a: "One Sterling Sky case study found no ranking benefit, while some experts rate it higher. The evidence is mixed, and you shouldn’t script or request specific content in reviews anyway.",
  },
  {
    q: "How many reviews do I need?",
    a: "There’s no magic number. Google says review count and score factor into local ranking, and BrightLocal’s research shows customers reject businesses for low ratings and for too few or outdated reviews.",
  },
  {
    q: "Can I offer a discount for a review?",
    a: "No. Google’s policy prohibits offering incentives for reviews and says repeated violations can lead to restrictions on your profile.",
  },
  {
    q: "Should I link my profile to my homepage?",
    a: "Not automatically. Sterling Sky’s test found that linking to a relevant, keyword-focused service page improved visibility for practitioner listings. Choose the page that best matches what the profile represents.",
  },
  {
    q: "Does my website affect my map pack ranking?",
    a: "Yes. Google says your position in web results is a factor in local ranking, so SEO best practices apply.",
  },
  {
    q: "How long does local SEO take to work?",
    a: "There’s no universal timeline. Fixing profile and listing errors can show effects sooner, while reviews, content, and local authority take months to build.",
  },
  {
    q: "Can an agency guarantee a top local ranking?",
    a: "No. Rankings depend on distance, competition, and Google’s systems. A good agency improves what you can control and reports results honestly.",
  },
];
