import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "Wix and Squarespace are excellent at what they promise: a good-looking site, live in a weekend, with no developer. Then the business grows. You want pages that behave differently, a tidier URL structure, faster load times, deeper control over SEO, or a site that does not charge more every time you need one extra feature. That is usually when owners start looking at WordPress.",
  },
  {
    type: "p",
    content: "Moving is very doable, but it is not a copy-and-paste job. Hosted builders store your content in their own format, control parts of your URLs, and limit what you can export. A careless move can cost you rankings, leads and years of work. A careful one can leave you with a faster, more flexible site that is easier to grow.",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we plan the search side of a platform move before any building begins. This guide explains when moving off Wix or Squarespace makes sense, what WordPress development adds, how to carry your content and rankings across, and what to check after launch. If you would rather talk through your own site, you can [reach our team here](https://www.rizingmetrics.com/contact).",
  },
  {
    type: "image",
    content: [
      "/images/moving-off-wix-or-squarespace-via-wordpress-development-2.jpg",
      "A person carrying a large cardboard box labeled office while a smiling woman sits among other labeled moving boxes",
      "A platform move works best when everything is labeled, counted and planned before anything is carried across.",
    ],
  },
  {
    type: "h2",
    content: "Should You Move Off Wix or Squarespace at All?",
  },
  {
    type: "p",
    content: "Our short answer: not necessarily. If your site loads reasonably well, converts, and does everything you need, staying put is a legitimate choice. A move has a cost and a risk, so it should solve a real problem. These are the problems we hear about most.",
  },
  {
    type: "h3",
    content: "You have hit the ceiling of what the builder allows",
  },
  {
    type: "p",
    content: "Custom content types, advanced filtering, member areas, unusual forms, multilingual setups and complex integrations are hard or impossible on a hosted builder. WordPress, with careful development, can handle them.",
  },
  {
    type: "h3",
    content: "SEO control is too limited",
  },
  {
    type: "p",
    content: "Fixed URL patterns, limited control over technical settings, and restrictions on how templates output headings and markup can get in the way once SEO becomes a serious growth channel. Our [technical SEO service](https://www.rizingmetrics.com/services/technical-seo) often finds that these limits are the reason a site stops improving.",
  },
  {
    type: "h3",
    content: "Performance is held back by the platform",
  },
  {
    type: "p",
    content: "Hosted builders load shared scripts and templates you cannot remove. A lean WordPress build, with only the code your pages use, can be noticeably lighter. The result depends on the build, not the platform name.",
  },
  {
    type: "h3",
    content: "Costs rise as you add features",
  },
  {
    type: "p",
    content: "Plans, add-ons and fees can climb as the site grows. WordPress has its own costs, including hosting, maintenance and development, so compare the full picture over a few years, not just the monthly price.",
  },
  {
    type: "h3",
    content: "You want to own and control your site",
  },
  {
    type: "p",
    content: "With WordPress, you choose your hosting, hold your content in your own database, and are not tied to one vendor’s templates. That freedom comes with responsibility for updates, backups and security.",
  },
  {
    type: "table",
    content: [
      ["Question", "Stay on Wix or Squarespace", "Move to WordPress"],
      ["Site is simple and meets your goals", "Usually the right call", "Often unnecessary"],
      ["Need custom features or integrations", "May be limited", "Strong fit"],
      ["SEO is a major growth channel", "Possible, with limits on control", "More control over structure and markup"],
      ["Want the lowest maintenance effort", "Platform handles most upkeep", "Needs a maintenance plan"],
      ["Plan to scale content or locations", "Can get awkward", "Designed for large content sets"],
    ],
  },
  {
    type: "h2",
    content: "What WordPress Development Adds",
  },
  {
    type: "p",
    content: "WordPress itself is only the foundation. The value comes from how the site is built on it. Good WordPress development usually means a theme designed around your content, a small set of well-chosen plugins instead of a pile of them, content structures that match how you publish, and clean templates that search engines can read easily.",
  },
  {
    type: "p",
    content: "It can also mean custom features and connections to your other systems, such as booking, CRM or inventory tools. If you want to understand when that tailored work is worth paying for, read our guide to [whether custom WordPress development is still worth it](https://www.rizingmetrics.com/blog/is-custom-wordpress-development-worth-it-in-2027). Our [WordPress development](https://www.rizingmetrics.com/it-services/wordpress-development) team can also scope the smaller version, a well-built theme and a few plugins, where that is all you need.",
  },
  {
    type: "h2",
    content: "Why Rankings Can Drop After the Move",
  },
  {
    type: "p",
    content: "Search engines know your pages by their addresses. Wix and Squarespace each use their own URL patterns, so a move to WordPress often changes many of them. If the old addresses stop working and nothing points to the new ones, the history those pages earned, including links and clicks, is stranded.",
  },
  {
    type: "p",
    content: "Other common causes are thinned-out copy when pages are rebuilt, missing titles and headings, lost internal links, and pages accidentally hidden from search during the build. All of them can be prevented with planning. A short dip while search engines re-crawl the new site is normal even when everything is done well.",
  },
  {
    type: "h2",
    content: "Step 1: Record Everything Before You Touch Anything",
  },
  {
    type: "p",
    content: "Because hosted builders limit exports, the first job is to capture what you have in a form you control.",
  },
  {
    type: "ul",
    content: [
      "A full crawl of the live site with every URL, status code, title, meta description, heading and canonical tag.",
      "Your best pages by organic clicks and by leads or sales, from Search Console and analytics over the past twelve months.",
      "Pages that have earned links from other websites.",
      "All page copy, blog posts, images with their alt text, forms and downloadable files, saved safely outside the platform.",
      "Any redirects, tracking codes and structured data currently in place.",
    ],
  },
  {
    type: "tip",
    content: "Do not rely on the platform’s built-in export alone. Exports can miss images, formatting, custom code and metadata. Verify what you have against the live pages before you cancel anything.",
  },
  {
    type: "h2",
    content: "Step 2: Plan the New Structure and the Redirect Map",
  },
  {
    type: "p",
    content: "Decide what will keep its address, what will change, what will merge and what will be retired. Where you can, keep URLs the same on WordPress. WordPress lets you shape the permalink structure, so many pages can keep their old paths exactly. Where addresses must change, record each old and new pair in a redirect map.",
  },
  {
    type: "h3",
    content: "Use one-hop permanent redirects",
  },
  {
    type: "p",
    content: "Point each old URL straight to the closest matching new page with a permanent (301) redirect. Avoid chains of redirects, and avoid sending everything to the home page. Redirects to unrelated pages are often treated as errors and ignored.",
  },
  {
    type: "h3",
    content: "Plan for what the old platform adds",
  },
  {
    type: "p",
    content: "Hosted builders often create extra pages or paths, such as tag, category or system pages, that you will not recreate. Decide where each should go, and redirect the ones that have traffic or links. Our broader guide to [website migration SEO](https://www.rizingmetrics.com/blog/website-migration-seo) explains the redirect map method in detail.",
  },
  {
    type: "h2",
    content: "Step 3: Build the Site and Carry Over What Ranks",
  },
  {
    type: "p",
    content: "A move is a chance to improve, but the safest approach is to protect what already works. Bring across the copy that earns traffic, with its headings, and keep titles and meta descriptions unless you have a reason to change them. Rebuild internal links between related pages, because navigation changes often drop them without anyone noticing.",
  },
  {
    type: "ul",
    content: [
      "One clear H1 per page, and the same heading structure that explained the topic before.",
      "Full-length service, product and location copy, not shortened to suit a new design.",
      "Image file names and alt text, so images stay findable.",
      "Structured data that matches what is visible on each page, validated on the new templates.",
      "A mobile-friendly layout and fast pages on the busiest templates.",
      "Forms, phone links and tracking tested end to end, since lost leads are the quietest kind of damage.",
    ],
  },
  {
    type: "p",
    content: "If the written content itself needs attention, our [SEO content services](https://www.rizingmetrics.com/services/seo-content-services) can help decide what to keep, what to improve and what to merge. Tidy site structure and internal linking are covered by our [organic SEO services](https://www.rizingmetrics.com/services/organic-seo-services).",
  },
  {
    type: "h2",
    content: "Step 4: Test Privately, Then Launch Carefully",
  },
  {
    type: "p",
    content: "Build and review the WordPress site on a private staging address that is kept out of search. Then test it the way a search engine would.",
  },
  {
    type: "h3",
    content: "Before launch",
  },
  {
    type: "ul",
    content: [
      "Crawl the staging site and compare it with your baseline for missing pages, titles and links.",
      "Test a sample of redirects and confirm each reaches its destination in one step.",
      "Make sure staging is blocked from search now, and that the block will be removed on launch.",
      "Check canonical tags, the XML sitemap and the robots settings.",
      "Test forms, tracking and page speed on mobile.",
    ],
  },
  {
    type: "h3",
    content: "On launch day",
  },
  {
    type: "ul",
    content: [
      "Point the domain at the new site and load every redirect immediately.",
      "Confirm that the search visibility setting is open to search engines, since a leftover block is a classic launch mistake.",
      "Submit the new sitemap in Google Search Console and inspect key pages.",
      "Run a fresh crawl and compare it with the baseline.",
      "Keep the old platform active for a short time as a reference, and do not cancel it until you have checked everything.",
    ],
  },
  {
    type: "p",
    content: "A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) of the live site shortly after launch is the quickest way to find what slipped through.",
  },
  {
    type: "h2",
    content: "The First 90 Days After the Move",
  },
  {
    type: "p",
    content: "Expect movement. Search engines re-crawl a changed site over days and weeks, so rankings and traffic can wobble before they settle. What you are watching for is whether the wobble shrinks.",
  },
  {
    type: "h3",
    content: "Week one",
  },
  {
    type: "p",
    content: "Watch Search Console for crawl errors and pages reported as not found, and fix redirect gaps as they appear. If pages are crawled but left out of the index, our guide to [crawled but not indexed pages](https://www.rizingmetrics.com/blog/crawled-currently-not-indexed) explains what to look at.",
  },
  {
    type: "h3",
    content: "Weeks two to six",
  },
  {
    type: "p",
    content: "Compare clicks, impressions and leads from your most important pages with the baseline. If the pages that matter most are recovering, a dip on low-value pages is not a worry.",
  },
  {
    type: "h3",
    content: "Weeks six to twelve",
  },
  {
    type: "p",
    content: "Healthy moves are usually back to normal or better by now. If key pages are still down, return to the redirect map and the on-page checks. Keep the redirects in place for the long term.",
  },
  {
    type: "h2",
    content: "Keeping Your Visibility in Local and AI Search",
  },
  {
    type: "p",
    content: "A new website should still match the details your business shows elsewhere. If you serve a local area, check that the name, address, phone number and website link on your Google Business Profile and other listings agree with the new site. Our [local SEO](https://www.rizingmetrics.com/services/local-seo) and [Google Business Profile optimization](https://www.rizingmetrics.com/services/google-business-profile-optimization) services cover this.",
  },
  {
    type: "p",
    content: "More people now ask AI tools for recommendations before they search, and those tools draw on public web pages. We cannot promise any site a place in AI answers, and nobody honestly can. What a clean move can do is keep your pages crawlable, your content complete and your details consistent, which is the base of our [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) and [answer engine optimization](https://www.rizingmetrics.com/services/answer-engine-optimization) work.",
  },
  {
    type: "p",
    content: "If your old pages earned strong links, redirects carry much of that value across. Where you can, ask the owners of your best links to update them to the new addresses. Our [link building and digital PR](https://www.rizingmetrics.com/services/link-building-digital-pr) team can help with outreach to the pages that matter most.",
  },
  {
    type: "h2",
    content: "Common Mistakes When Leaving Wix or Squarespace",
  },
  {
    type: "ul",
    content: [
      "Cancelling the old plan before the new site is checked and the redirects are live.",
      "Launching without a redirect map, or sending everything to the home page.",
      "Leaving the search-engine block from staging switched on.",
      "Trusting an automatic export without comparing it with the live pages.",
      "Shortening page copy and dropping headings to suit a new design.",
      "Installing many plugins for small features and slowing the site down.",
      "Forgetting forms, tracking and thank-you pages.",
      "Changing the domain, structure and content in one release.",
      "Having no plan for updates, backups and security after launch.",
    ],
  },
  {
    type: "h2",
    content: "How Rizing Metrics Can Help",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we believe a platform move should be run as one project with two halves: building the new site and protecting its search presence. Through our [WordPress development](https://www.rizingmetrics.com/it-services/wordpress-development) service, we plan the content inventory, redirect map and technical checks from the start. Our [technical SEO](https://www.rizingmetrics.com/services/technical-seo) and SEO content teams then review the new site before and after launch, so problems are caught early.",
  },
  {
    type: "p",
    content: "We do not promise that rankings will never move. What we do is cut the avoidable risk, so any dip is small and short, and the new site is in better shape than the old one.",
  },
  {
    type: "h2",
    content: "The Short Version",
  },
  {
    type: "p",
    content: "Move off Wix or Squarespace when the platform is holding the business back, not because a move feels like progress. Capture everything first, plan the new structure, keep URLs where you can, build a one-hop 301 redirect map for the rest, and carry over the copy, headings, links and structured data that earn your rankings. Test on a private staging site, load every redirect on launch day, confirm search engines are allowed in, and watch your key pages for 90 days.",
  },
  {
    type: "tip",
    content: "Thinking about leaving Wix or Squarespace, or worried about a drop after you already did? [Contact Rizing Metrics](https://www.rizingmetrics.com/contact). We will review your plan or your live site and tell you plainly what needs attention.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "Can I move from Wix or Squarespace to WordPress without losing my rankings?",
    a: "Yes, with planning. Rankings fall when URLs change without redirects, content is lost or pages are blocked from search. Recording your current site, keeping or redirecting every important URL, carrying over your content and testing before launch keep the risk low. A short dip while search engines re-crawl is normal.",
  },
  {
    q: "Why would I move from Wix or Squarespace to WordPress?",
    a: "Common reasons are the need for custom features or integrations, more control over URLs and technical SEO, better performance, and owning your content and hosting. If your current site meets your goals, staying is a valid choice.",
  },
  {
    q: "Will my URLs change when I move to WordPress?",
    a: "Some may. WordPress lets you set your permalink structure, so many pages can keep their old paths. Where an address must change, use a permanent 301 redirect from the old page to its closest replacement.",
  },
  {
    q: "Can I export my content from Wix or Squarespace?",
    a: "Partly. Platforms offer limited exports that can miss images, formatting, custom code and metadata. Capture your pages, images and details separately, and check the result against the live site before you rely on it.",
  },
  {
    q: "How long does it take to recover after the move?",
    a: "Most well-prepared moves return to normal within about two to three months. Larger changes made at the same time, such as a new domain or a full rewrite, can take longer.",
  },
  {
    q: "Should I cancel my old plan right away?",
    a: "No. Keep it until the new site is live, the redirects are tested and you have confirmed everything works, including forms and tracking. Then cancel with a clear record of what you moved.",
  },
  {
    q: "Is WordPress better for SEO than Wix or Squarespace?",
    a: "It can offer more control over structure, markup and performance, but rankings depend on content quality, site structure, speed and authority. A poorly built WordPress site will not outrank a well-run hosted one.",
  },
  {
    q: "What is the biggest mistake when leaving a hosted builder?",
    a: "Launching without a redirect plan. Close behind are shortening page copy to suit a new design and leaving a staging block on search engines after launch.",
  },
  {
    q: "Will moving affect my Google Business Profile or local rankings?",
    a: "Not directly, but the website link and business details should match your profile and listings. Keep your name, address, phone number and website address consistent so local results stay clear.",
  },
  {
    q: "Can an SEO agency help with a platform move?",
    a: "Yes. An agency can build the redirect map, check content and technical details on a staging site, test at launch and monitor the weeks afterward. The earlier it is involved, the more risk it can prevent.",
  },
];
