import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Moving a store to Shopify is usually a business decision first and an SEO decision second. The checkout is easier to manage, the admin is friendlier, and the team stops fighting the old platform. Then launch day arrives, the URLs change, and a store that took years to earn its rankings can slip down the results in a matter of weeks.",
  },
  {
    type: "p",
    content: "It does not have to go that way. A well-run Shopify migration can hold its traffic, and sometimes grow it, because the new platform is fast and tidy. What decides the outcome is not Shopify itself. It is how carefully the old site is mapped to the new one before anything goes live.",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we plan the search side of a migration before the first product is imported. This guide walks through how we think about it: what Shopify changes, what to record from your current store, how to build the redirect map, what to check on launch day, and how to read the weeks afterward. If you are about to move and would like a second set of eyes, you can [talk to our team](https://www.rizingmetrics.com/contact).",
  },
  {
    type: "image",
    content: [
      "/images/migrating-to-shopify-without-losing-rankings-2.jpg",
      "Close-up of a person’s hands on a laptop keyboard and trackpad while holding a payment card",
      "Every product page a customer reaches at checkout depends on an address that still works after the move.",
    ],
  },
  {
    type: "h2",
    content: "Why Rankings Drop After a Shopify Migration",
  },
  {
    type: "p",
    content: "Search engines rank pages, and every page is known by its address. When a page moves and nothing tells the search engine where it went, the old address returns an error and the new one starts from nothing. Everything that page had earned, from links pointing at it to the history of people clicking it, is stranded at an address that no longer works.",
  },
  {
    type: "p",
    content: "Our short answer to the question most owners ask: rankings fall after a migration when URLs change without redirects, when content is thinned out or lost in the move, or when the new site blocks or hides pages from search engines. All three are preventable. A small, temporary dip in the first weeks is normal even when everything is done right, because search engines need time to re-crawl and reprocess the new setup.",
  },
  {
    type: "h2",
    content: "What Shopify Changes About Your Site",
  },
  {
    type: "p",
    content: "Shopify is opinionated about structure, and that is the main thing to plan around. Knowing the defaults tells you where old URLs will not line up with new ones.",
  },
  {
    type: "h3",
    content: "A fixed URL structure",
  },
  {
    type: "p",
    content: "Products live under /products/, collections under /collections/, standard pages under /pages/, and blog posts under /blogs/ followed by the blog’s handle. If your old store used category paths, short root-level URLs, or a different blog path, almost every address will change. You can edit the last part of each URL, called the handle, but not the folder in front of it.",
  },
  {
    type: "h3",
    content: "Duplicate product paths",
  },
  {
    type: "p",
    content: "A product can be reached both directly and through a collection path. Shopify’s themes normally point the collection version at the direct product URL using a canonical tag, which keeps duplicates in check. Confirm your theme does this, especially if it has been customized. Our guide to [SEO-friendly e-commerce development](https://www.rizingmetrics.com/blog/seo-friendly-ecommerce-development-technical-guide) explains why this matters across a whole catalog.",
  },
  {
    type: "h3",
    content: "Limited control over some technical files",
  },
  {
    type: "p",
    content: "Shopify generates your XML sitemap automatically and gives you a default robots.txt, which you can adjust through a template file but not freely rewrite. That is mostly a convenience, but it means some fixes you would make with a server setting on another platform are done differently here.",
  },
  {
    type: "h3",
    content: "Apps that add code",
  },
  {
    type: "p",
    content: "Reviews, popups, search and filtering tools each add scripts and sometimes extra pages. They are useful, but a store that installs ten of them in the first week can undo the speed advantage the migration was supposed to deliver.",
  },
  {
    type: "h2",
    content: "Step 1: Record What You Have Before You Touch Anything",
  },
  {
    type: "p",
    content: "You cannot protect what you have not measured. Before any change, capture the current state of the store, because this is the baseline you will compare against later and the raw material for your redirect map.",
  },
  {
    type: "ul",
    content: [
      "A full crawl of the current site, exported with every URL, status code, title, meta description, heading and canonical tag.",
      "Your top landing pages by organic clicks and by revenue, taken from Search Console and your analytics over the last twelve months.",
      "Every page that has earned links from other websites, since those are the addresses you can least afford to lose.",
      "Your current rankings for the queries that bring in orders, not only the ones that bring in visits.",
      "Your existing redirects, structured data, and any custom tags or tracking set up on the old platform.",
    ],
  },
  {
    type: "tip",
    content: "Rank pages by revenue as well as traffic. A product page with modest visits and strong sales deserves more care than a blog post with plenty of readers and no buyers.",
  },
  {
    type: "h2",
    content: "Step 2: Decide What Moves, What Merges and What Goes",
  },
  {
    type: "p",
    content: "A migration is a rare chance to clean house, but cleaning should be deliberate. For every URL in your crawl, make one of three decisions: keep it, merge it into a stronger page, or retire it.",
  },
  {
    type: "p",
    content: "Keep pages that earn traffic, links or sales. Merge thin or overlapping pages into the best version, and redirect the rest to it. Retire pages that serve no purpose, such as discontinued products with no traffic or links, and send them to the closest useful alternative instead of leaving them as errors. What you should avoid is deleting content simply because it is old. If a page ranks, it is doing a job, and the safest default is to carry it across with its text intact.",
  },
  {
    type: "p",
    content: "Keep the wording that earns your rankings. A common mistake is letting a new theme replace detailed product and category copy with short, tidy blurbs. Cleaner design is welcome. Losing the paragraphs that explained what the page was about is not. Our [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) team often helps here by identifying which copy to protect and which to improve.",
  },
  {
    type: "h2",
    content: "Step 3: Build the Redirect Map",
  },
  {
    type: "p",
    content: "The redirect map is the single most important document in the project. It is a simple spreadsheet with two columns: the old URL and the new URL it should send visitors and search engines to. Every URL that had traffic, links or a purpose gets a row.",
  },
  {
    type: "h3",
    content: "Use permanent redirects, one hop",
  },
  {
    type: "p",
    content: "Use permanent (301) redirects, which tell search engines the move is lasting and that the old page’s signals should follow. Point each old URL straight at its final destination. A chain of redirects, where one old address leads to another that leads to a third, slows pages down and can leak value along the way.",
  },
  {
    type: "h3",
    content: "Match by meaning, not by convenience",
  },
  {
    type: "p",
    content: "Send each old page to the new page that most closely replaces it. A discontinued product should go to its closest alternative or its category, not to the home page. Sending everything to the home page looks tidy on the sheet, but search engines often treat mass redirects to an unrelated page as a soft error and ignore them.",
  },
  {
    type: "h3",
    content: "Load them before launch",
  },
  {
    type: "p",
    content: "Shopify lets you add redirects one at a time or import them in bulk from a spreadsheet in the admin. Load and test the full list on the day the new store goes live, not afterward. Every hour that old URLs return errors is an hour search engines may record the pages as gone.",
  },
  {
    type: "table",
    content: [
      ["Old page", "What to do on Shopify", "Why"],
      ["Product still sold", "301 to the matching /products/ page", "Carries the page’s history to its direct replacement"],
      ["Product discontinued with traffic or links", "301 to the closest alternative or its collection", "Keeps visitors and link value useful"],
      ["Old category page", "301 to the closest /collections/ page", "Preserves ranking for the category term"],
      ["Blog post kept", "301 to the matching /blogs/ URL", "Keeps editorial links and traffic"],
      ["Thin page merged into another", "301 to the stronger page", "Consolidates signals in one place"],
      ["Page with no value, traffic or links", "Let it return a 404 or redirect to a relevant parent", "Avoids pointing to an unrelated page"],
    ],
  },
  {
    type: "h2",
    content: "Step 4: Carry Over the On-Page Details",
  },
  {
    type: "p",
    content: "Redirects get visitors to the right place. The on-page details are what let the new page keep ranking once it gets there. Check that each important page keeps the following, or has an improved version of it:",
  },
  {
    type: "ul",
    content: [
      "Its title tag and meta description, adjusted only where you have a clear reason to improve them.",
      "A single, accurate H1 and the same heading structure that explained the topic.",
      "Product and category copy at full length, not trimmed for design reasons.",
      "Image file names and alt text, so product images stay findable in image search.",
      "Internal links between related products, collections and articles, which often disappear when navigation is rebuilt.",
      "Structured data for products, prices, availability and reviews, validated on the new templates.",
    ],
  },
  {
    type: "p",
    content: "Internal links deserve special attention. They tell search engines which pages matter most, and a new menu that drops half the old links can quietly shift that signal. Our [organic SEO services](https://www.rizingmetrics.com/services/organic-seo-services) work treats internal linking as part of the migration, not an afterthought.",
  },
  {
    type: "h2",
    content: "Step 5: Test on a Staging Store, Then Launch Carefully",
  },
  {
    type: "p",
    content: "Build and review the new store in an unpublished state, and keep it out of search until it is ready. Then test it the way a search engine would, not only the way a shopper would.",
  },
  {
    type: "h3",
    content: "Before launch",
  },
  {
    type: "ul",
    content: [
      "Crawl the staging store and compare it with your baseline crawl for missing pages, missing titles and broken internal links.",
      "Test a sample of redirects from the map, and confirm each one reaches its destination in a single step.",
      "Check that pages are not set to noindex and that the robots rules allow crawling.",
      "Confirm canonical tags point to the right pages and that your sitemap lists only pages you want indexed.",
      "Check mobile layout and page speed on the busiest templates.",
    ],
  },
  {
    type: "h3",
    content: "On launch day",
  },
  {
    type: "ul",
    content: [
      "Switch the domain and load the redirect map straight away.",
      "Submit the new sitemap in Google Search Console and inspect a handful of key URLs.",
      "Run a fresh crawl of the live store and compare it with the baseline.",
      "Check analytics and conversion tracking are firing on the live pages, including checkout.",
      "Remove any temporary noindex tag or password protection left over from staging.",
    ],
  },
  {
    type: "p",
    content: "If a problem slips through, a [technical SEO review](https://www.rizingmetrics.com/services/technical-seo) of the live store usually finds it faster than waiting for traffic to show it. Our [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) is built for exactly this kind of check.",
  },
  {
    type: "h2",
    content: "Do Not Change Everything at Once",
  },
  {
    type: "p",
    content: "The more variables you change in one go, the harder it is to know what caused a drop. Moving platform, domain, URL structure, design and copy in a single release is the riskiest version of a migration. If you can, keep the domain and keep the copy, and change the platform and design first. Save larger content rewrites and structural changes for after the store has settled.",
  },
  {
    type: "p",
    content: "If you do need a new domain as well, plan for a longer recovery and treat it as a separate project. Our broader guide to [website migration SEO](https://www.rizingmetrics.com/blog/website-migration-seo) covers the different kinds of moves and how risky each one is.",
  },
  {
    type: "h2",
    content: "What Happens After Launch: The First 90 Days",
  },
  {
    type: "p",
    content: "Expect movement. Search engines re-crawl a changed site over days and weeks, so rankings and traffic can wobble before they settle. What you are watching for is whether the wobble is shrinking or growing.",
  },
  {
    type: "h3",
    content: "Week one",
  },
  {
    type: "p",
    content: "Watch Search Console for crawl errors, pages reported as not found, and any sudden spike in excluded pages. Fix redirect gaps as they appear. A page that is crawled but not added to the index needs a different kind of attention, which we cover in our guide to [crawled but not indexed pages](https://www.rizingmetrics.com/blog/crawled-currently-not-indexed).",
  },
  {
    type: "h3",
    content: "Weeks two to six",
  },
  {
    type: "p",
    content: "Compare clicks, impressions and revenue from your top pages against the baseline. Look at the pages you prioritized first. If the pages that matter most are recovering, a dip in low-value pages is not a concern.",
  },
  {
    type: "h3",
    content: "Weeks six to twelve",
  },
  {
    type: "p",
    content: "Most healthy migrations are back to normal or better by now. If key pages are still down, go back to the map and the on-page checks, looking for lost copy, weaker internal links or slow templates. Keep the old redirects in place for the long term. Removing them early can undo the work.",
  },
  {
    type: "h2",
    content: "Keeping Your Visibility in AI Search After the Move",
  },
  {
    type: "p",
    content: "More shoppers now ask an AI tool for recommendations before they search, and those tools draw on the same web pages that traditional search does. A migration that keeps your pages crawlable, your content complete and your business details consistent helps there too. We cannot promise any store a place in AI answers, and nobody honestly can, but the basics are shared: clear product information, accurate details, and pages that are easy to read.",
  },
  {
    type: "p",
    content: "After the move, check that your product descriptions still answer real customer questions, that your store policies are easy to find, and that your brand name, contact details and descriptions match across your site and profiles. This is the foundation of our [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) work.",
  },
  {
    type: "p",
    content: "If you also serve customers in a specific area, such as a store with a physical location or local delivery, keep your [local SEO](https://www.rizingmetrics.com/services/local-seo) details aligned with the new site, including the address and hours on your Google Business Profile. Our guide to [Google Business Profile optimization](https://www.rizingmetrics.com/services/google-business-profile-optimization) shows what to check.",
  },
  {
    type: "h2",
    content: "Common Shopify Migration Mistakes to Avoid",
  },
  {
    type: "ul",
    content: [
      "Launching without a redirect map, or with one that sends everything to the home page.",
      "Leaving a temporary noindex tag or password on the live store.",
      "Shortening product and category copy to fit a new design.",
      "Letting URL handles change when they did not need to.",
      "Installing many apps before checking their effect on speed.",
      "Forgetting blog posts, images and old PDFs that earned links.",
      "Changing the domain, structure and content in one release.",
      "Checking only traffic and ignoring revenue and conversions.",
      "Removing the old redirects after a few weeks.",
      "Skipping the post-launch crawl and assuming everything worked.",
    ],
  },
  {
    type: "h2",
    content: "Should You Migrate at All?",
  },
  {
    type: "p",
    content: "Not every store needs to move. If the current platform is working and the real issue is something else, such as thin content or weak authority, a migration can cost you more than it returns. If you are weighing Shopify against other approaches, our comparison of [custom and Shopify e-commerce development](https://www.rizingmetrics.com/blog/custom-vs-shopify-ecommerce-development) can help, and so can our view on [when custom Shopify development is worth it](https://www.rizingmetrics.com/blog/custom-shopify-development-worth-it). Moving for a clear reason, with a plan, is a very different thing from moving because a competitor did.",
  },
  {
    type: "p",
    content: "Links from other websites also deserve a thought. If your old pages earned strong links, redirects keep that value flowing to the new addresses. Where you can, ask the owners of your best links to update them to the new URLs. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) team can help with outreach on the pages that matter most.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Can Help",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe a migration should be treated as one project with two halves: building the store and protecting its search presence. Through our [Shopify development](https://www.rizingmetrics.com/it-services/shopify-development) service, we build and move stores with the redirect map, content and technical checks planned from the start. Our [e-commerce development](https://www.rizingmetrics.com/it-services/ecommerce-development) team can plan the wider build, and our SEO services handle the audits, content, technical work and monitoring around it.",
  },
  {
    type: "p",
    content: "We do not promise that rankings will never move. What we do is reduce the avoidable risk, so the dip is small and short, and the new store is in better shape than the old one.",
  },
  {
    type: "h2",
    content: "The Short Version",
  },
  {
    type: "p",
    content: "To migrate to Shopify without losing rankings, record your current site first, decide what to keep, merge or retire, and build a one-hop 301 redirect map matched by meaning. Carry over titles, headings, copy, internal links and structured data, test on a staging store, load every redirect on launch day, and then crawl the live store and watch your top pages for 90 days. Change as little as you can at once, and keep the redirects for the long term.",
  },
  {
    type: "tip",
    content: "Planning a move to Shopify, or already live and worried about a drop? [Contact Rizing Metrics](https://www.rizingmetrics.com/contact) and we will review your redirect plan or your live store and tell you plainly what needs attention.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "Will I lose my rankings if I migrate to Shopify?",
    a: "Not necessarily. Rankings fall when URLs change without redirects, when content is lost, or when pages are blocked from search. With a full redirect map, preserved content and careful testing, many stores see only a small, short dip, and some improve once the new store is faster.",
  },
  {
    q: "How long does it take to recover after a Shopify migration?",
    a: "A short wobble in the first few weeks is normal, and most well-prepared migrations are back to normal within about two to three months. Larger changes, such as a new domain or a full content rewrite at the same time, can take longer.",
  },
  {
    q: "Do I need 301 redirects when moving to Shopify?",
    a: "Yes, for every old URL that had traffic, links or a purpose. A 301 tells search engines the move is permanent and that the old page’s signals should follow to the new address. Shopify lets you add them one by one or import them in bulk.",
  },
  {
    q: "Can I keep my old URLs on Shopify?",
    a: "Only partly. Shopify uses fixed folders such as /products/ and /collections/, so many old URLs cannot be kept exactly. You can edit the final handle, which helps where the old and new structures are close, but you will usually need redirects.",
  },
  {
    q: "Should I change my domain at the same time as the platform?",
    a: "If you can avoid it, no. Changing several things at once makes problems harder to trace and recovery slower. Keep the domain and move the platform first, then handle other changes once the store is stable.",
  },
  {
    q: "What should I check on launch day?",
    a: "Confirm redirects reach their targets in one step, that no page is set to noindex, that the sitemap is submitted, that canonical tags are right, and that analytics and checkout tracking work. Then run a fresh crawl and compare it with your baseline.",
  },
  {
    q: "Will a Shopify migration affect my Google Business Profile or local rankings?",
    a: "The migration does not change your profile directly, but the website address and business details on the new site should match it. Keep your name, address, phone number and website link consistent so local results stay clear.",
  },
  {
    q: "Does Shopify help with AI search visibility?",
    a: "Shopify gives you a clean base, but visibility in AI answers depends on clear product information, accurate business details and trusted mentions, the same as with any platform. No one can guarantee a place in AI-generated answers.",
  },
  {
    q: "How long should I keep my redirects?",
    a: "As long as you can. Old URLs may still have links and bookmarks pointing at them for years, so removing redirects early can undo the migration work. Keeping them costs very little.",
  },
  {
    q: "Can an SEO agency help with a Shopify migration?",
    a: "Yes. An agency can build the redirect map, check content and technical details on a staging store, test at launch and monitor the weeks after. The earlier it is involved, the more risk it can prevent.",
  },
];
