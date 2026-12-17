import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "If you serve twelve towns, the temptation is obvious. Build a page for every one: “plumber in Town A,” “plumber in Town B,” and so on. Add an AI tool or a spreadsheet and you can produce a hundred of them by Friday. Then someone mentions Google’s spam policies, and the question becomes whether your page set is smart local SEO or the kind of thing that gets deindexed.",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we get this question often from home service companies, clinics, law firms, and agencies. The honest answer is that Google doesn’t publish a number or a percentage. What it does publish is a set of policies, and they point to a clear principle. This guide walks through what Google actually says, what it doesn’t say, and a practical way to build multi-city service pages that help customers and hold up over time. We’ll mark what is Google’s own wording, what comes from reported observations, and what is our judgment.",
  },
  {
    type: "image",
    content: [
      "/images/scaled-content-policy-multi-city-service-pages-2.jpg",
      "A service technician in a high-visibility vest standing beside a white work van on a town street",
      "A page for a town should show real work in that town, not just its name.",
    ],
  },
  {
    type: "h2",
    content: "The Short Answer",
  },
  {
    type: "p",
    content: "Multi-city service pages are not against Google’s policies. Pages built mainly to capture city-name searches, with little that’s genuinely different or useful from one page to the next, are. The line isn’t the number of pages, the use of a template, or whether AI helped write them. It’s whether each page exists to help a real customer in that place or to manipulate rankings.",
  },
  {
    type: "h2",
    content: "What Google’s Policies Actually Say",
  },
  {
    type: "p",
    content: "Three Google spam policies bear on city pages. Google says violations can lead to lower rankings or removal from results, detected by automated systems and, in some cases, human review that can result in a manual action.",
  },
  {
    type: "h3",
    content: "Scaled content abuse",
  },
  {
    type: "p",
    content: "Google describes [scaled content abuse](https://developers.google.com/search/docs/essentials/spam-policies#scaled-content) as many pages generated for the primary purpose of manipulating Search rankings and not helping users. When it introduced the policy in March 2024, Google explained that it applies whether the content is produced by automation, by humans, or by a mix of both. That last part matters for local businesses: hiring writers to churn out 200 near-identical city pages doesn’t make them safe, and using AI to write helpful pages isn’t automatically a violation. The question is purpose and value.",
  },
  {
    type: "h3",
    content: "Doorway abuse",
  },
  {
    type: "p",
    content: "This is the policy that maps most directly onto city pages. Google defines [doorway abuse](https://developers.google.com/search/docs/essentials/spam-policies#doorways) as sites or pages created to rank for specific, similar search queries that lead users to intermediate pages that aren’t as useful as the final destination. Its own examples include having multiple domains or pages targeted at specific regions or cities that funnel users to one page, generating pages to funnel visitors into the usable part of a site, and creating substantially similar pages that are closer to search results than to a clearly defined, browsable hierarchy.",
  },
  {
    type: "h3",
    content: "Keyword stuffing",
  },
  {
    type: "p",
    content: "Google’s keyword stuffing examples include blocks of text that list the cities and regions a page is trying to rank for. If your city page has a paragraph that reads like a list of every town within 40 miles, that’s the pattern Google describes.",
  },
  {
    type: "table",
    content: [
      ["Policy", "The question Google is asking", "How a city page set fails"],
      ["Scaled content abuse", "Were many pages made mainly to manipulate rankings rather than help people?", "Dozens of pages produced from one template and one prompt, with nothing that differs between them"],
      ["Doorway abuse", "Does each page exist to catch a specific search and funnel people onward?", "City pages that are near-copies of each other, or sit outside a clear site hierarchy"],
      ["Keyword stuffing", "Is the text written for people or for a keyword list?", "A footer or paragraph listing every town you want to rank for"],
    ],
  },
  {
    type: "p",
    content: "Google’s guide to generative AI search adds a relevant warning: don’t create pages for every possible variation of a query, because that approach doesn’t make a site better and can run afoul of the scaled content policy. It also says non-commodity content, meaning content with first-hand experience and a real point of view, is what is likely to matter most over time.",
  },
  {
    type: "h2",
    content: "What Google Hasn’t Said (and What Others Have Observed)",
  },
  {
    type: "p",
    content: "Google has not published a maximum number of city pages, a minimum word count, or a required percentage of unique content. You may see confident claims online that “40 to 60% of each page must be unique.” Those are guesses presented as rules, and we wouldn’t build a strategy on them.",
  },
  {
    type: "p",
    content: "What exists instead are signals from Google staff and from observers:",
  },
  {
    type: "ul",
    content: [
      "In December 2019, Google’s John Mueller warned an SEO against building 1,300 city-based landing pages to rank for a keyword plus a city name, saying that would be a doorway page and against Google’s guidelines. It shows the extreme case, not where the exact line sits.",
      "In November 2026, asked about marketplace pages that repeat the same listings across thousands of geographies, Mueller said one model he’s seen work well is a shared inventory section with just the details that differ for each location, and noted that duplicating everything across every location would be hard for Search to handle for technical reasons alone. That’s a marketplace example, not a local service one, but the principle carries over: share what’s shared, and differ only where there’s something genuinely different to say.",
      "A Search Engine Land analysis of the October 2022 spam update reported that the hardest-hit sites often had duplicate-content location pages, which were deindexed rather than demoted, while sites with unique location content or higher authority weren’t. That’s an observation from one analyst, not a confirmation from Google, but it matches the policy language.",
    ],
  },
  {
    type: "h2",
    content: "Where We Draw the Line: Five Tests for a City Page",
  },
  {
    type: "p",
    content: "This framework is ours. It’s built from Google’s policy language and what we see in practice, and it isn’t an official standard.",
  },
  {
    type: "h3",
    content: "1. The existence test",
  },
  {
    type: "p",
    content: "Do you actually serve this city? Do you have real jobs there, a crew that goes there, customers who’ve reviewed you? A page for a city you’ve never worked in, built purely to catch searches, is the textbook doorway scenario.",
  },
  {
    type: "h3",
    content: "2. The substitution test",
  },
  {
    type: "p",
    content: "Swap the city name for another one on the page. If the page still reads exactly right, it’s a template with a find-and-replace, not a page about that place. A real city page shouldn’t survive the swap.",
  },
  {
    type: "h3",
    content: "3. The evidence test",
  },
  {
    type: "p",
    content: "Does the page contain proof that you work there? Local project examples, photos from real jobs, reviews from customers in that area, the neighborhoods you serve, response times or travel details, local permit or climate considerations, pricing that reflects the area. Evidence is what separates a page about a city from a page that merely mentions one.",
  },
  {
    type: "h3",
    content: "4. The usefulness test",
  },
  {
    type: "p",
    content: "Would a person in that city find something here they can’t get from your main service page? If the honest answer is no, the page probably shouldn’t exist as a separate URL. Fold the city into a service area section or hub page instead.",
  },
  {
    type: "h3",
    content: "5. The hierarchy test",
  },
  {
    type: "p",
    content: "Is the page part of a clear, browsable structure (service area hub, then city, then service) that a visitor would naturally use? Or does it sit off to the side, reachable mainly from search results or a footer link list? Google’s doorway examples specifically mention pages that are closer to search results than to a defined hierarchy.",
  },
  {
    type: "p",
    content: "A page that passes all five is a legitimate city page. A page that fails the first or second is the one we’d worry about.",
  },
  {
    type: "h2",
    content: "What You Can Template and What Must Be Different",
  },
  {
    type: "p",
    content: "Templates themselves are not the enemy. Multi-location businesses share structure, and that’s normal. The risk is a page where the template is all there is.",
  },
  {
    type: "table",
    content: [
      ["Can usually be shared", "Should be different on every page"],
      ["How the service works and what it includes", "An introduction that’s specific to that area"],
      ["Company background, licensing, warranties", "Local project examples and photos"],
      ["General FAQs that don’t depend on geography", "Reviews or testimonials from that area"],
      ["Pricing structure and process", "Neighborhoods, landmarks, or districts actually served"],
      ["Booking and contact methods", "Local factors: permits, climate, building types, travel time"],
      ["Overall page layout", "Questions customers in that city really ask"],
    ],
  },
  {
    type: "p",
    content: "A useful rule of thumb from our own work: if you removed the shared sections, would what remains still justify a page? If yes, you have a real city page. If what remains is a city name and a phone number, you don’t.",
  },
  {
    type: "h2",
    content: "How Many City Pages Should You Build?",
  },
  {
    type: "p",
    content: "There’s no safe number, and anyone quoting a precise limit is guessing. Start from the evidence instead. Build a dedicated page for a city when you have real material for it: completed work, local reviews, something specific to say. Start with the markets that matter most to your revenue, and add pages as you gather real content for new ones, rather than launching a hundred at once.",
  },
  {
    type: "p",
    content: "For cities where you lack that material, you have good alternatives:",
  },
  {
    type: "ul",
    content: [
      "A service areas hub that lists the cities you serve with a short, honest description of each.",
      "One page per physical location, if you have real offices or branches, each with its own details and its own Google Business Profile.",
      "A service page with an “areas we serve” section that covers nearby towns without separate URLs.",
    ],
  },
  {
    type: "p",
    content: "These options still help customers understand where you work, and they don’t create dozens of thin pages.",
  },
  {
    type: "h2",
    content: "Three Scenarios",
  },
  {
    type: "p",
    content: "These are illustrations, not client cases.",
  },
  {
    type: "h3",
    content: "A plumber with one shop serving twelve towns",
  },
  {
    type: "p",
    content: "Two or three well-built pages for the biggest towns, each with real jobs, photos, and reviews, plus a hub page for the rest. Passes the tests. Twelve identical pages with a swapped city name doesn’t.",
  },
  {
    type: "h3",
    content: "A dental group with five real offices",
  },
  {
    type: "p",
    content: "One page per office is legitimate. Each location has a real address, staff, hours, and patients. The pages should still carry real, distinct details, not just a changed address.",
  },
  {
    type: "h3",
    content: "An agency generating 400 “service in city” pages with AI",
  },
  {
    type: "p",
    content: "This is the scenario the policies were written for. If the pages share one prompt, one structure, and no first-hand information, they’re likely to fail the substitution and evidence tests regardless of how fluent the writing is.",
  },
  {
    type: "h2",
    content: "AI Doesn’t Change the Rule, but It Raises the Stakes",
  },
  {
    type: "p",
    content: "Google’s position on AI-generated content is that automation is fine when it produces helpful content and a problem when its primary purpose is to manipulate rankings. The trouble is that AI makes it cheap to produce hundreds of plausible pages, which is precisely the scaled behavior the policy targets. AI can help you draft, organize, and edit. It can’t supply the first-hand evidence a city page needs: the job you did on that street, the photo from that site, the customer who reviewed you. That part has to come from your business.",
  },
  {
    type: "h2",
    content: "How to Audit City Pages You Already Have",
  },
  {
    type: "ul",
    content: [
      "List every city and area page. Group them by template so near-duplicates are easy to see.",
      "Apply the substitution test. Pull a few pages from each group and swap the city names.",
      "Check performance. In Search Console, look at impressions, clicks, and indexing status for each page. Pages that aren’t indexed, or that never get impressions, are telling you something.",
      "Decide page by page. Improve pages that can be made genuinely local, consolidate weak pages into a hub or into the main service page (with redirects where appropriate), and remove pages that have no real reason to exist.",
      "Fix the structure. Make sure the pages sit within a clear hierarchy and link naturally from your service and location pages.",
      "Make changes deliberately. Do it in stages and track the results, so you can tell what helped.",
    ],
  },
  {
    type: "p",
    content: "If you have hundreds of pages, don’t panic-delete everything. A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) can show which pages carry value and which are liabilities.",
  },
  {
    type: "h2",
    content: "Don’t Forget Your Google Business Profile",
  },
  {
    type: "p",
    content: "Your service area pages and your Google Business Profile should tell the same story. If your profile lists certain service areas, your site should back them up, and your city pages shouldn’t claim areas you don’t serve. Avoid using virtual offices or fake addresses to create a presence in cities where you have none. That creates a separate set of problems with Google’s profile guidelines. For help with the profile side, see our [Google Maps SEO](https://www.rizingmetrics.com/services/google-business-profile-optimization) service.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "We’re a Maryland-based SEO and AI visibility agency working with local businesses in Southern Maryland and across the United States. At Rizing Metrics, we believe location pages should be built from real business evidence, not scaled from a template. Our [local SEO](https://www.rizingmetrics.com/services/local-seo), [SEO content services](https://www.rizingmetrics.com/services/seo-content-services), [technical SEO](https://www.rizingmetrics.com/services/technical-seo), and [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) work together to plan which pages deserve to exist, create them properly, and clean up the ones that don’t.",
  },
  {
    type: "h3",
    content: "What we don’t do",
  },
  {
    type: "ul",
    content: [
      "We don’t mass-produce templated city pages.",
      "We don’t create pages for areas a client doesn’t serve.",
      "We don’t guarantee rankings or immunity from spam updates.",
      "We don’t claim to know Google’s thresholds. It hasn’t published them.",
    ],
  },
  {
    type: "tip",
    content: "If you’re not sure whether your city pages are helping or hurting, start with our [free AI audit](https://www.mygrowthos.ai/) or [book a free 15-minute consultation](https://www.rizingmetrics.com/contact). We’ll tell you plainly what we’d keep, fix, or consolidate.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "Are multi-city service pages against Google’s guidelines?",
    a: "Not inherently. Google’s doorway abuse policy targets pages made to rank for similar queries that funnel users to a less useful destination. City pages that are genuinely useful and distinct for each location are a different matter.",
  },
  {
    q: "What is scaled content abuse?",
    a: "Google defines it as many pages generated for the primary purpose of manipulating Search rankings and not helping users. It applies whether the pages are produced by automation, humans, or a combination.",
  },
  {
    q: "What is a doorway page?",
    a: "A page or site created to rank for specific, similar search queries and lead users to an intermediate page that isn’t as useful as the final destination. Google’s examples include multiple pages targeted at specific regions or cities that funnel users to one page.",
  },
  {
    q: "How many city pages is too many?",
    a: "Google hasn’t given a number. In 2019, John Mueller warned that 1,300 keyword-plus-city pages would be a doorway page problem, but there’s no published safe limit. Build pages only where you have real content to put on them.",
  },
  {
    q: "How much of a city page needs to be unique?",
    a: "Google hasn’t published a percentage, and claims of a specific one are guesses. A better test: if swapping the city name leaves the page still making sense, it’s not unique enough.",
  },
  {
    q: "Is duplicate content on city pages a penalty?",
    a: "Not in itself, but a set of near-identical pages built to rank can fall under the doorway or scaled content policies. Share the parts that are genuinely shared, and make the local parts truly local.",
  },
  {
    q: "Can I use AI to write city pages?",
    a: "You can use AI as a drafting tool, but it can’t supply first-hand local evidence, and mass-producing pages mainly to rank is what the policy targets. Add real projects, photos, and reviews, and have a person review each page.",
  },
  {
    q: "Should I have a page for cities where I have no office?",
    a: "Only if you genuinely serve the city and have something real to say about it. Otherwise, use a service areas hub or an “areas we serve” section instead of a separate URL.",
  },
  {
    q: "What happens if my pages violate the policy?",
    a: "Google says violating sites may rank lower or not appear in results, either through automated systems or a manual action.",
  },
  {
    q: "Can an SEO agency tell me which pages to keep?",
    a: "A good one can audit your pages, compare them against Google’s policies, and recommend what to improve, consolidate, or remove. No one can guarantee how Google will treat any specific page.",
  },
];
