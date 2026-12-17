import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "For a local business, search used to be a fairly simple contest: show up in the map pack, collect reviews, and let customers come. In 2027, that contest has more rounds. Customers still search Google and Maps, but they also ask AI tools for recommendations, read reviews on social platforms, and then double-check everything before they call.",
  },
  {
    type: "p",
    content: "The good news is that local SEO is more important now than it was, not less. The harder news is that it has to be done more carefully, because your business information is being read by people and by AI systems at the same time.",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we help local and national businesses with both traditional SEO and AI visibility, and we’ve written this guide for the owner or marketer who wants a clear picture of local SEO in 2027: what Google confirms, what the research shows, which trends matter, and what to do about them. We’ll flag where something is confirmed, where it’s an expert survey, and where it’s our own judgment.",
  },
  {
    type: "image",
    content: [
      "/images/local-seo-2027.jpg",
      "A busy city street lined with shops and office buildings, with cars and buses moving toward the horizon",
      "Local customers choose between nearby businesses, and the profile, reviews and website they see decide the call.",
    ],
  },
  {
    type: "h2",
    content: "Is Local SEO Still Worth It in 2027?",
  },
  {
    type: "p",
    content: "Yes. Local searches are about choosing a provider, and that choice usually ends in a call, a visit, or a booking, which an AI summary can’t complete for the customer.",
  },
  {
    type: "p",
    content: "BrightLocal’s [2026 Local Consumer Review Survey](https://www.brightlocal.com/research/local-consumer-review-survey/) (1,002 U.S. adults) found that 97% of consumers read reviews for local businesses and that 71% use Google for them. It also found a sharp jump in AI use: the share of consumers using ChatGPT or other generative AI tools for local business recommendations rose from 6% to 45% in a year, making AI the third most popular source. At the same time, the share using Google to read reviews slipped from 83% to 71%.",
  },
  {
    type: "p",
    content: "But AI hasn’t replaced Google for the final decision. BrightLocal’s July 2026 Consumer Search Behavior Survey of 1,227 U.S. consumers found that [75% of people who used AI to find a local business checked Google or Maps before contacting it](https://www.emarketer.com/content/shoppers-use-ai-find-local-businesses--then-double-check-on-google), according to EMARKETER’s summary. In other words, AI may introduce your business, but your Google presence often closes the sale.",
  },
  {
    type: "h2",
    content: "How Google Ranks Local Results",
  },
  {
    type: "p",
    content: "Google’s own explanation is short and hasn’t changed in spirit. Its [local ranking guidance](https://support.google.com/business/answer/7091) says local results are based primarily on relevance, distance, and prominence. Relevance is how well your profile matches the search, distance is how far you are from the searcher, and prominence is how well-known you are, which draws on information from across the web, including links, articles, and directories. Google also says review count and score factor in, and that your position in regular web results counts too, so SEO best practices apply.",
  },
  {
    type: "p",
    content: "Google doesn’t publish weights. For that, the industry relies on expert opinion. Whitespark’s [2026 Local Search Ranking Factors](https://whitespark.ca/local-search-ranking-factors/) survey asked 47 local search experts to score 187 factors. It’s a survey of informed opinion, not Google’s data, but it’s the most widely used benchmark in local SEO. Its top local pack factors:",
  },
  {
    type: "table",
    content: [
      ["Rank", "Factor (local pack and Maps)", "Score", "How much you control it"],
      ["1", "Primary Google Business Profile category", "227", "High"],
      ["2", "Proximity of address to the searcher", "225", "None"],
      ["3", "Keywords in the profile business name", "223", "Low (Google’s guidelines require your real-world name)"],
      ["4", "Physical address in the city searched", "213", "None, short of moving"],
      ["5", "Business is open at the time of search", "189", "High (accurate hours)"],
      ["6", "High Google ratings (4 to 5 stars)", "181", "Medium (service quality and review process)"],
      ["7", "Address shown on the profile (not hidden)", "176", "Depends on business type"],
      ["8", "Additional profile categories", "173", "High"],
    ],
  },
  {
    type: "p",
    content: "Two notes on reading this. First, the factors you can’t change, like distance, shouldn’t discourage you. They’re the reason local SEO is about winning the factors you can control. Second, compared with the 2023 edition, Whitespark’s 2026 results show review and behavioral signals gaining ground while citation signals lost some, which matches what we see: the fundamentals are stable, but reputation and real customer engagement count for more.",
  },
  {
    type: "h2",
    content: "Local SEO Trends for 2027",
  },
  {
    type: "h3",
    content: "1. AI discovery now sits beside Maps",
  },
  {
    type: "p",
    content: "On March 12, 2026, Google introduced [Ask Maps](https://blog.google/products-and-platforms/products/maps/ask-maps-immersive-navigation/), a Gemini-powered conversational experience in Google Maps that answers complex, real-world questions. Google said it draws on information from more than 300 million places and reviews from a community of more than 500 million contributors, and it began rolling out in the U.S. and India. A customer can describe a situation (a group, a time, a preference) and get tailored suggestions instead of a list of keyword matches.",
  },
  {
    type: "p",
    content: "What feeds those answers isn’t fully public, so we’d avoid anyone who claims to know exactly how businesses get selected. What we can say is that the inputs are things you control: your profile, your reviews, your photos, your hours, and what the web says about you. Google’s own guide to [generative AI search](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) also points local businesses to Google Business Profile and its [business details documentation](https://developers.google.com/search/docs/appearance/establish-business-details) for visibility in AI responses.",
  },
  {
    type: "image",
    content: [
      "/images/local-seo-2027-2.jpg",
      "A phone mounted on a car dashboard showing turn-by-turn directions at sunset",
      "Customers navigate to the businesses they find, so accurate map details decide whether they arrive.",
    ],
  },
  {
    type: "h3",
    content: "2. Reviews are judged on quality, recency, and detail",
  },
  {
    type: "p",
    content: "Reviews have always mattered; in 2027 the bar is higher. BrightLocal’s consumer search research found that 65% of consumers who rejected a local business did so for at least one review-related reason, such as negative reviews, low ratings, or no or outdated reviews. A steady flow of recent, specific reviews beats a burst from two years ago. This is also a place where AI tools and humans are both reading: detailed reviews give both more to work with.",
  },
  {
    type: "h3",
    content: "3. Clear, complete information is a conversion factor",
  },
  {
    type: "p",
    content: "When BrightLocal asked consumers what matters most when choosing which business to contact, the top answers were clear and complete information (32%), best or most reviews (30%), and clear pricing (29%). Your profile and website need to answer the basic questions: what you do, where, when you’re open, what it costs or how pricing works, and how to book.",
  },
  {
    type: "h3",
    content: "4. Customers use more than one channel",
  },
  {
    type: "p",
    content: "BrightLocal found that 75% of consumers use more than one channel in a local search, and that social platforms are now part of how people vet businesses: 37% of consumers use Instagram and 29% use TikTok to find local business reviews. For most local businesses we’d treat social as supporting evidence for your credibility, not a replacement for Google. Short, genuine videos of your work, your team, and your location also give customers more to check.",
  },
  {
    type: "h3",
    content: "5. Your website still counts",
  },
  {
    type: "p",
    content: "Google says your position in web results is a factor in local ranking, and BrightLocal found that 54% of consumers visit a business’s website after reading positive reviews. A thin site undermines a strong profile. Service pages, location pages, and genuinely useful content are part of local SEO, not separate from it.",
  },
  {
    type: "h3",
    content: "6. Local queries are getting longer and more specific",
  },
  {
    type: "p",
    content: "On Alphabet’s [Q3 2026 earnings call](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/), Google said AI Mode queries average about three times the length of traditional searches. Local customers increasingly search in sentences, such as “plumber who can come today and takes credit cards.” Pages and profiles that state those details plainly have the advantage.",
  },
  {
    type: "h3",
    content: "7. Booking and actions move closer to search",
  },
  {
    type: "p",
    content: "In May 2026, Google said people would soon be able to [book hotels from AI Mode and order food delivery from a conversation in Google Maps](https://blog.google/products-and-platforms/products/shopping/shopping-updates-google-marketing-live/). Those examples are hospitality and food, not every local category, but the direction is clear: more of the customer journey will happen inside Google’s surfaces. We’d make sure your booking links, hours, and contact options are accurate and easy to use.",
  },
  {
    type: "h2",
    content: "The Local SEO Strategy We’d Build for 2027",
  },
  {
    type: "h3",
    content: "Get the profile fundamentals exactly right",
  },
  {
    type: "p",
    content: "Start with your [Google Business Profile](https://www.rizingmetrics.com/services/google-business-profile-optimization). Choose the most accurate primary category, add every secondary category that truly applies, keep hours current (including holidays), list your real services, add real photos, and make sure the address and service area are honest. Whitespark’s expert scores put the primary category at the top for a reason. Small errors here cost more than almost anything else you can fix.",
  },
  {
    type: "h3",
    content: "Build a review system, not a review campaign",
  },
  {
    type: "p",
    content: "Ask every customer, close to the time of service, and make it easy with a direct link. Never pay for reviews, offer incentives, or screen customers for happy ones, and respond to reviews professionally. Encourage specifics: customers who mention the service, the staff, and the area give both people and AI systems more to understand. A steady rhythm is more convincing than a spike.",
  },
  {
    type: "h3",
    content: "Make your website prove what your profile claims",
  },
  {
    type: "p",
    content: "Create service pages and location pages that say something real about each service and area you cover: who you serve, how you work, common questions, pricing guidance, photos from local jobs, and clear contact options. Avoid near-identical pages with only the city name swapped; they add nothing for customers and can run into Google’s [spam policies on scaled content](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content). Our [local SEO](https://www.rizingmetrics.com/services/local-seo) and [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) are built around pages like these.",
  },
  {
    type: "h3",
    content: "Keep your information consistent everywhere",
  },
  {
    type: "p",
    content: "Your name, address, phone number, hours, and services should match across your website, profile, and major directories. Citations carry less weight in Whitespark’s survey than they used to, but consistency still matters, now with a second job: AI tools cross-reference sources, and conflicting details invite wrong answers. Fix the major directories and data aggregators first, then the niche and local ones that fit your industry.",
  },
  {
    type: "h3",
    content: "Earn local authority honestly",
  },
  {
    type: "p",
    content: "Local links and mentions help prominence: sponsoring a local event, being featured in community press, joining a chamber or professional association, partnering with complementary businesses, or publishing something genuinely useful for your area. Google advises against chasing inauthentic mentions, and we agree. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) work focuses on the kind a real person would respect.",
  },
  {
    type: "h3",
    content: "Make the technical basics solid",
  },
  {
    type: "p",
    content: "A fast, mobile-friendly, crawlable site with accurate structured data and clean location pages supports everything else. Google says there are no special technical requirements for AI features beyond the standard ones, so [technical SEO](https://www.rizingmetrics.com/services/technical-seo) fundamentals still do the work.",
  },
  {
    type: "h3",
    content: "Test how you appear, then measure what matters",
  },
  {
    type: "p",
    content: "Once a month, search for your services the way a customer would on Google, Maps, and Ask Maps, and note whether you appear, what’s said, and whether it’s accurate. Track calls, direction requests, form fills, and bookings alongside rankings. Ranking in the map pack matters only if it turns into customers, and Google’s profile and Search Console reports show part of the picture.",
  },
  {
    type: "h2",
    content: "Storefronts vs. Service-Area Businesses",
  },
  {
    type: "p",
    content: "Whitespark’s survey ranks a visible profile address as a notable local pack factor, which is a disadvantage for service-area businesses that hide their address. That doesn’t mean you should fake one. Using a virtual office or a false address can get a profile suspended. If you’re a service-area business, compensate where you can: precise service areas, strong reviews that mention the neighborhoods you serve, location pages with real substance, and local mentions that tie you to the places you work.",
  },
  {
    type: "h2",
    content: "Local SEO Mistakes to Avoid in 2027",
  },
  {
    type: "ul",
    content: [
      "Stuffing keywords into your business name. It may be a ranking factor in expert surveys, but it violates Google’s guidelines and risks suspension.",
      "Buying or gating reviews. It hurts trust and can get reviews removed.",
      "Letting hours and details drift. Inaccurate information spreads to directories and AI tools.",
      "Creating duplicate or ineligible profiles.",
      "Publishing thin city-name pages.",
      "Ignoring Facebook, Instagram, and video entirely. They’re part of how customers vet you.",
      "Expecting a guarantee. No one can promise a map pack position.",
    ],
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps Local Businesses",
  },
  {
    type: "p",
    content: "We’re a Maryland-based SEO and AI visibility agency with roots in St. Mary’s, Calvert, and Charles counties, and we work with businesses across the United States. At Rizing Metrics, we believe local SEO should be built on accurate information, honest reviews, and a website that backs up your profile. Our [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization), [local SEO](https://www.rizingmetrics.com/services/local-seo), [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization), and [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) services work together, and you can learn more about our [Maryland](https://www.rizingmetrics.com/maryland) and [U.S.](https://www.rizingmetrics.com/usa) work.",
  },
  {
    type: "h3",
    content: "What we don’t do",
  },
  {
    type: "ul",
    content: [
      "We don’t guarantee map pack positions, rankings, or AI recommendations.",
      "We don’t write, buy, or incentivize reviews.",
      "We don’t create fake addresses, duplicate profiles, or keyword-stuffed business names.",
      "We don’t claim results we can’t show.",
    ],
  },
  {
    type: "tip",
    content: "If you’d like to see where you stand, start with our [free AI audit](https://www.mygrowthos.ai/) or [book a free 15-minute consultation](https://www.rizingmetrics.com/contact). We’ll tell you plainly what we’d fix first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "What are the most important local SEO ranking factors in 2027?",
    a: "Google says local results are based primarily on relevance, distance, and prominence. In Whitespark’s 2026 expert survey, the highest-scored map factors were the primary profile category, proximity to the searcher, and the business name, followed by address location, hours, and ratings.",
  },
  {
    q: "Does local SEO still matter with AI search?",
    a: "Yes. BrightLocal found AI use for local recommendations rose from 6% to 45% in a year, but 75% of AI users still checked Google or Maps before contacting a business. AI adds a discovery channel; it doesn’t remove the need for a strong Google presence.",
  },
  {
    q: "What is Ask Maps?",
    a: "Ask Maps is a Gemini-powered conversational feature in Google Maps, introduced in March 2026, that answers complex questions about places using information from more than 300 million places and reviews from more than 500 million contributors.",
  },
  {
    q: "How many reviews do I need?",
    a: "There’s no fixed number. Google says review count and score factor into local ranking, and BrightLocal’s research shows consumers reject businesses for low ratings and for too few or outdated reviews. A steady flow of recent, detailed reviews is the goal.",
  },
  {
    q: "Are local citations still important?",
    a: "They matter less for ranking than they used to in Whitespark’s survey, but consistent listings still help customers and AI tools verify your information. Prioritize accuracy over volume.",
  },
  {
    q: "Does my website affect my map pack ranking?",
    a: "Google says your position in web results is a factor in local ranking, so website SEO supports local visibility. Service and location pages also help customers decide.",
  },
  {
    q: "Can service-area businesses rank in the local pack?",
    a: "Yes, but expect more competition if you hide your address. Be accurate about your service area, build strong reviews and location pages, and never use a fake address.",
  },
  {
    q: "Should I add my city and keywords to my business name?",
    a: "No. Your profile name should match your real-world name. Keyword-stuffed names risk suspension, even though experts note name keywords can influence rankings.",
  },
  {
    q: "How long does local SEO take?",
    a: "There’s no universal timeline. Fixing profile errors and inconsistent listings can show effects sooner, while reviews, content, and local authority take months to build, especially in competitive markets.",
  },
  {
    q: "Can an agency guarantee a top local ranking?",
    a: "No. Rankings depend on distance, competition, and Google’s systems. A good agency improves what you can control and reports results honestly.",
  },
];
