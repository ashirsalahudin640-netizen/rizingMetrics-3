import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "A React site can look flawless in the browser and still be nearly invisible in search. We see it regularly: a beautiful, fast-feeling build that launches, and then a few months later the owner asks why nobody is finding it.",
  },
  {
    type: "p",
    content: "The cause is almost never that React is bad for SEO. It is that React makes it easy to build pages in ways that work for people and quietly fail for search engines and AI tools. The fixes are well understood. They are just much cheaper before launch than after.",
  },
  {
    type: "p",
    content: "At Rizing Metrics, we do both development and search work, so we meet these problems from both sides. In this guide we explain the SEO problems React projects run into most, how to check whether yours has them, and how to avoid each one. If you would like a second pair of eyes on your own site, you can [reach our team here](https://www.rizingmetrics.com/contact).",
  },
  {
    type: "image",
    content: [
      "/images/seo-problems-in-react-development.jpg",
      "A silver laptop open to the Google search page on an outdoor wooden table, with a smartphone beside it",
      "Everything in SEO starts with what a search engine can actually see when it visits a page.",
    ],
  },
  {
    type: "h2",
    content: "First, How Search Engines See a React Page",
  },
  {
    type: "p",
    content: "When you open a React site, your browser downloads JavaScript and runs it to build the page. A visitor sees a finished screen. A search engine crawler starts with the raw response from your server, and what it sees there depends on how the site was built.",
  },
  {
    type: "p",
    content: "If the server sends complete HTML, the crawler has everything immediately. If the server sends a nearly empty page and relies on JavaScript to fill it in, the crawler has to run that JavaScript first. Google can do this, but it is an extra step that can be delayed, and not every crawler or AI tool does it. That single difference sits underneath most of the problems below.",
  },
  {
    type: "tip",
    content: "Our rule of thumb: do not make anything important depend on a step that some visitors might skip. Put the content in the HTML and let JavaScript add interactivity on top.",
  },
  {
    type: "h2",
    content: "Problem 1: Content That Only Exists After JavaScript Runs",
  },
  {
    type: "p",
    content: "This is the big one. A purely client-rendered page ships an empty container and builds the text, headings, and links in the browser. For private dashboards that is fine. For a service page, product page, or article that you want people to find, it is a gamble.",
  },
  {
    type: "h3",
    content: "How to check",
  },
  {
    type: "p",
    content: "Right-click a page and choose “View page source” (not “Inspect”). If your headline and main paragraphs are in that source, you are in good shape. If you see an almost empty page with a script tag, search engines have to do extra work to understand it. You can also compare against what Google reports for the page in Search Console’s URL Inspection tool.",
  },
  {
    type: "h3",
    content: "How to avoid it",
  },
  {
    type: "p",
    content: "Render public pages on the server, or generate them ahead of time, so the content arrives in the HTML. Frameworks built on React handle this well, which is a major reason we recommend them for sites that need to be found. Our [Next.js development](https://www.rizingmetrics.com/it-services/nextjs-development) service is built around exactly this.",
  },
  {
    type: "h2",
    content: "Problem 2: The Same Title and Description on Every Page",
  },
  {
    type: "p",
    content: "In a single-page app, the browser never reloads, so the title and description in the page head are easy to forget. Many React sites end up with one title across every route, or a title that updates in the browser but is missing from the HTML the crawler receives.",
  },
  {
    type: "p",
    content: "The cost is real. The title is one of the strongest signals about what a page covers, and it is the headline people see in results. Identical titles make pages look like duplicates and give people no reason to click one over another.",
  },
  {
    type: "h3",
    content: "How to avoid it",
  },
  {
    type: "ul",
    content: [
      "Give every page its own title and description, written for that page.",
      "Make sure they are present in the server-delivered HTML, not only set after load.",
      "Keep titles to a sensible length so they are not cut off in results.",
      "Add unique social sharing tags so links look right when shared.",
    ],
  },
  {
    type: "h2",
    content: "Problem 3: Navigation That Is Not Made of Real Links",
  },
  {
    type: "p",
    content: "Search engines discover pages by following links. A proper link is an anchor tag with a destination. Some React sites move between pages using buttons or click handlers that run code instead, and these may look like links to a person but offer nothing to follow for a crawler.",
  },
  {
    type: "p",
    content: "If your menu, product grid, or “related articles” section is built this way, entire sections of your site can go undiscovered. Internal links also pass context about how pages relate, so missing links weaken your structure even for pages that are found.",
  },
  {
    type: "h3",
    content: "How to avoid it",
  },
  {
    type: "p",
    content: "Use proper link components that render real anchors with real destinations, and check that important pages are reachable through them. The same discipline helps accessibility, since keyboard users and screen readers also rely on genuine links.",
  },
  {
    type: "h2",
    content: "Problem 4: Missing or Wrong Status Codes",
  },
  {
    type: "p",
    content: "On a traditional site, a missing page returns a “not found” response and a removed page can say so clearly. In many React apps, every URL returns a normal success response, and the app shows a “not found” message on screen. To a search engine, that looks like a valid page with very little on it, often called a soft 404.",
  },
  {
    type: "p",
    content: "Left alone, these pile up. Search engines spend effort on pages that should not exist, and your index fills with low-value URLs.",
  },
  {
    type: "h3",
    content: "How to avoid it",
  },
  {
    type: "p",
    content: "Make sure the server returns a true not-found response for pages that do not exist, and proper redirects for pages that have moved. This is especially important during redesigns and migrations, where old addresses are easy to lose. A [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) will list these quickly.",
  },
  {
    type: "h2",
    content: "Problem 5: Messy URLs and Duplicate Pages",
  },
  {
    type: "p",
    content: "React apps sometimes use address formats that are awkward for search, such as fragments after a hash symbol, or long strings of parameters for filters and sorting. Search engines generally treat addresses that differ only by a fragment as the same page, so content that depends on them may never be seen as separate pages.",
  },
  {
    type: "p",
    content: "Filters and sort options create a second issue: many URLs showing nearly the same content. Without guidance, search engines have to guess which version matters.",
  },
  {
    type: "h3",
    content: "How to avoid it",
  },
  {
    type: "ul",
    content: [
      "Use clean, readable paths for every page that deserves to be found.",
      "Choose one preferred address for each page and tell search engines with a canonical tag.",
      "Decide which filtered or sorted views should be indexed, and keep the rest out of the way.",
      "Keep address formats consistent, including trailing slashes and letter case.",
    ],
  },
  {
    type: "h2",
    content: "Problem 6: Content Hidden Behind Interaction",
  },
  {
    type: "p",
    content: "Infinite scroll, “load more” buttons, tabs, and accordions are popular in React interfaces. They work nicely for people, but a crawler does not scroll or click the way a person does. Content that only appears after an interaction may never be seen.",
  },
  {
    type: "h3",
    content: "How to avoid it",
  },
  {
    type: "p",
    content: "For lists, offer proper numbered pages with their own addresses alongside or instead of endless scrolling. For tabs and accordions, make sure the text is in the page from the start and is only visually collapsed. If a piece of content matters for search, it should not require a click to exist.",
  },
  {
    type: "h2",
    content: "Problem 7: Blocked Resources and Crawl Settings",
  },
  {
    type: "p",
    content: "Sometimes the code is fine and the settings are not. A robots.txt file that blocks script or style files can stop a search engine from building the page properly. A leftover “noindex” instruction from a staging site, shipped to production by accident, can quietly remove pages from results.",
  },
  {
    type: "p",
    content: "A missing or outdated sitemap is another common gap, particularly on sites with many routes generated by code.",
  },
  {
    type: "h3",
    content: "How to avoid it",
  },
  {
    type: "p",
    content: "Review your robots rules and page-level instructions before and after every launch, and generate a sitemap that lists the pages you actually want indexed and stays current as content changes. These checks are core to our [technical SEO service](https://www.rizingmetrics.com/services/technical-seo).",
  },
  {
    type: "h2",
    content: "Problem 8: Slow Pages and Heavy JavaScript",
  },
  {
    type: "p",
    content: "Speed and responsiveness are part of how search engines judge page experience, and they decide whether visitors stay. React projects tend to get heavier over time as packages are added, and large bundles of JavaScript slow the first view and make interactions feel laggy.",
  },
  {
    type: "p",
    content: "Heavy pages are also more likely to run into trouble when a crawler or tool has limited time or resources to process them.",
  },
  {
    type: "h3",
    content: "How to avoid it",
  },
  {
    type: "ul",
    content: [
      "Load only the code each page needs, and delay the rest.",
      "Resize and compress images, and give them fixed dimensions so the layout does not jump.",
      "Remove packages you no longer use.",
      "Test on an ordinary phone and connection, not just a fast development machine.",
    ],
  },
  {
    type: "h2",
    content: "Problem 9: Structured Data That Does Not Match the Page",
  },
  {
    type: "p",
    content: "Structured data helps search engines understand the type of content on a page, such as an article, a business, or a product. In React, it is often added with scripts that run after load, or copied across templates so that every page claims to be the same thing.",
  },
  {
    type: "p",
    content: "Structured data should describe what is visibly on the page. Markup that contradicts the page, or is missing from the delivered HTML, adds little and can cause problems. It is also not a shortcut to better rankings or to appearing in AI answers; it is one way of making your content clearer.",
  },
  {
    type: "h3",
    content: "How to avoid it",
  },
  {
    type: "p",
    content: "Generate structured data on the server, tailor it to each page, and keep it consistent with the visible text. Review it whenever the template changes.",
  },
  {
    type: "h2",
    content: "A Quick Checklist You Can Run Today",
  },
  {
    type: "table",
    content: [
      ["Check", "How to do it", "What a good result looks like"],
      ["Is the content in the HTML?", "View page source on a key page", "Headline and main text are visible in the source"],
      ["Does each page have its own title?", "Compare titles across five or six pages", "Every title is different and descriptive"],
      ["Are links real links?", "Inspect the menu and related-content areas", "They are anchor tags with proper addresses"],
      ["Do missing pages return not-found?", "Visit a made-up address", "A clear not-found response, not a normal page"],
      ["Are there duplicate versions?", "Look for filter, sort, and parameter addresses", "One preferred address per page, with canonicals set"],
      ["Is anything blocked?", "Read your robots file and page-level instructions", "Nothing important is blocked or marked noindex"],
      ["Is it fast on a phone?", "Test on a real mid-range device", "Pages load and respond quickly"],
    ],
  },
  {
    type: "h2",
    content: "Why This Matters Even More for AI Search",
  },
  {
    type: "p",
    content: "AI-powered search tools build their answers from pages they can retrieve and understand. We cannot promise that any change will earn a citation, because those systems are not fully transparent. What we can say is that a page whose content is missing from the HTML, hard to reach, or confusing to parse is a harder page for any system to use. Clean delivery of clear content removes a barrier for traditional search and AI tools alike. Our [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization) work starts with exactly these foundations.",
  },
  {
    type: "h2",
    content: "How Rizing Metrics Can Help",
  },
  {
    type: "p",
    content: "Our approach focuses on fixing causes rather than chasing symptoms. If you are planning a new build, we help choose a setup that serves both people and search from day one through our [React development](https://www.rizingmetrics.com/it-services/react-development) service. If you already have a React site that is not performing, we review how it is delivered, how it is linked, and how it is crawled, then prioritize what to fix first. We also support the content side through [SEO content services](https://www.rizingmetrics.com/services/seo-content-services), so the pages that are now easy to read are worth reading.",
  },
  {
    type: "h2",
    content: "The Short Version",
  },
  {
    type: "p",
    content: "The most common SEO problems in React development are content that only appears after JavaScript runs, duplicate titles, links that are not real links, wrong status codes, messy or duplicate URLs, content hidden behind interaction, blocked or misconfigured crawl settings, slow pages, and mismatched structured data. Each one is avoidable with planning, and most can be fixed on an existing site without starting over. React is not the problem. How the pages are delivered is.",
  },
  {
    type: "image",
    content: [
      "/images/seo-problems-in-react-development-2.jpg",
      "A close-up of a laptop screen showing a green line chart with time labels along the bottom axis",
      "After fixes go live, watch impressions and clicks over weeks, not days.",
    ],
  },
  {
    type: "tip",
    content: "Not sure whether your React site has any of these problems? [Send us your address](https://www.rizingmetrics.com/contact). We will tell you what search engines are seeing and what is worth fixing first.",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "Is React bad for SEO?",
    a: "No. React itself is not the problem. SEO trouble comes from how pages are delivered. If content is rendered on the server or generated ahead of time and the site follows normal search practices, a React site can perform well.",
  },
  {
    q: "Can Google crawl and index a React website?",
    a: "Yes. Google can process JavaScript and index client-rendered pages, but it adds an extra step that can delay or complicate discovery. Delivering content in the HTML is safer, and other crawlers and AI tools may not run JavaScript at all.",
  },
  {
    q: "How do I check if my React site has SEO problems?",
    a: "View the page source on key pages and check whether the main content is there. Then compare titles across pages, confirm links are real anchors, test a made-up address for a proper not-found response, and review your robots and sitemap files. A full audit goes further.",
  },
  {
    q: "What is the difference between client-side and server-side rendering?",
    a: "With client-side rendering, the browser builds the page using JavaScript. With server-side rendering, the server sends complete HTML first. For pages that need to be found in search, server-side rendering or pre-generating pages is usually the better choice.",
  },
  {
    q: "Do I need Next.js to make a React site SEO-friendly?",
    a: "Not strictly, but it makes the job much easier. Next.js handles server rendering, routing, and metadata in ways that suit search. You can achieve similar results with other setups, with more manual work.",
  },
  {
    q: "Why are my React pages showing as duplicates or soft 404s?",
    a: "Usually the server returns a normal success response for every address and the app displays an error message on screen, or several URLs show nearly the same content. Returning true not-found responses and setting canonical tags generally fixes it.",
  },
  {
    q: "Do titles and meta descriptions need to be in the initial HTML?",
    a: "It is safest. Setting them only after the page loads can mean crawlers and tools see a generic or missing title. Delivering unique titles and descriptions in the server response avoids that risk.",
  },
  {
    q: "Does infinite scroll hurt SEO?",
    a: "It can, because crawlers do not scroll like people. Content that loads only on scrolling may not be seen. Providing paginated pages with their own addresses is a more reliable approach for content you want indexed.",
  },
  {
    q: "Does structured data fix React SEO problems?",
    a: "No. Structured data helps clarify what a page is about, but it does not repair rendering, linking, or crawling issues, and it does not guarantee any ranking or AI citation. It should match visible content and be delivered reliably.",
  },
  {
    q: "Does Rizing Metrics fix SEO problems on React websites?",
    a: "Yes. Rizing Metrics reviews how React sites are rendered, linked, and crawled, then helps fix the issues that matter most, alongside React and Next.js development for new builds.",
  },
];
