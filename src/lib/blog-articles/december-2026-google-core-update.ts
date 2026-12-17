import type { ArticleSection } from "@/lib/blog-data";
import type { PostFaq } from "@/lib/blog-faq";

export const body: ArticleSection[] = [
  {
    type: "p",
    content: "For the first time, Google told site owners a core update was coming before it started. On November 24, 2026, about an hour after it finished the November core update, Google posted a notice on its Search Status Dashboard: the December 2026 core update is scheduled for release this month. At the time of writing, it has a name, a rough focus, and no start date.",
  },
  {
    type: "p",
    content: "That combination makes people nervous. We’d rather you feel prepared. At Rizing Metrics, we watch core updates closely, and our approach focuses on separating what Google has confirmed from what the SEO industry is guessing. This guide covers what we know, what we expect, how to protect your baseline, and what to do (and not do) when the update rolls out.",
  },
  {
    type: "h2",
    content: "What Google Has Confirmed About the December 2026 Core Update",
  },
  {
    type: "p",
    content: "Here’s what Google’s own [Search Status Dashboard entry](https://status.search.google.com/incidents/AXrqxXXdtSjj3672ux7X) says, as reported by [Search Engine Journal](https://www.searchenginejournal.com/google-december-2026-core-update/598760/):",
  },
  {
    type: "ul",
    content: [
      "The update focuses on multiple improvements to how Google’s systems understand and rank relevant content, including for longer and more complex questions.",
      "It also aims to improve personalized results for people who have personalization turned on.",
      "It applies to all locations and languages where Google Search is available.",
      "Google’s general guidance on core updates applies.",
      "It is scheduled for release in December 2026. No start date and no expected duration were given.",
    ],
  },
  {
    type: "p",
    content: "Google also told Search Engine Roundtable that the update was [not live when announced](https://www.seroundtable.com/google-december-2026-core-update-42615.html) and that it would announce the start on the day it begins rolling out. The dashboard entry can look “active” before then, so check Google’s status page directly before assuming anything has started.",
  },
  {
    type: "p",
    content: "What Google has not told us: when it starts, how long it will take, which sites or industries it will favor, or what specifically changed in its systems. Anyone claiming to know those things right now is guessing.",
  },
  {
    type: "h2",
    content: "Why This Update Is Different",
  },
  {
    type: "p",
    content: "This update breaks two habits. Google had said for years that it doesn’t preannounce core updates, and this is the first time it has. It also stated a focus, which none of the 2026 core updates did earlier in the year. Search Engine Journal notes that Google’s March, May, and November 2026 notices gave rollout windows but didn’t say what each update was meant to improve.",
  },
  {
    type: "p",
    content: "The reason appears to be regulatory. Google’s new [guidance on staying informed about ranking updates](https://developers.google.com/search/docs/ranking/stay-informed) says it gives advance notice of significant ranking changes where UK users may see major shifts, in line with the UK Competition and Markets Authority’s fair ranking conduct requirements, [introduced in June 2026](https://www.gov.uk/government/news/further-cma-action-to-secure-a-fairer-deal-for-businesses-and-improve-google-search-services-in-uk). Google hasn’t publicly given its own reason for this specific notice, so treat that as the likely explanation, not a confirmed one.",
  },
  {
    type: "p",
    content: "The update itself applies worldwide, including to U.S. businesses.",
  },
  {
    type: "h2",
    content: "The Timing Problem: November Just Ended",
  },
  {
    type: "p",
    content: "Google’s November 2026 core update ran from November 10 to November 24, about 14 days, and was the third core update of 2026 after March and May. Google’s [core update documentation](https://developers.google.com/search/docs/appearance/core-updates) recommends waiting at least a week after an update finishes, then comparing that week with the week before the rollout began.",
  },
  {
    type: "p",
    content: "That creates two practical problems. The first full week after November’s update (November 25 to December 1) included Thanksgiving, Black Friday, and Cyber Monday, when search behavior shifts on its own. And December’s update could begin as early as December 1, as Search Engine Journal pointed out. Any traffic change you see in the coming weeks may reflect November’s update, December’s, holiday demand, or a mix.",
  },
  {
    type: "image",
    content: [
      "/images/december-2026-google-core-update-2.jpg",
      "A boardroom meeting around a white table with a laptop, a tablet and printed reports, the kind of review where update results get discussed",
      "Separating the November and December effects takes a clean baseline and a patient review.",
    ],
  },
  {
    type: "p",
    content: "Volatility was also high before November’s official start. Third-party trackers such as [Semrush Sensor](https://www.got.media/googles-november-2026-core-update-is-rolling-out/) showed elevated readings from late October, so not every movement in early November belongs to that update. For context, SE Ranking found that after the March 2026 core update, [79.5% of top-three URLs changed positions](https://searchengineland.com/march-2026-google-core-update-what-changed-474397). Core updates can be turbulent, and we’d plan for that.",
  },
  {
    type: "h2",
    content: "What We Expect: Likely Changes and SEO Impact",
  },
  {
    type: "p",
    content: "This section is our judgment, built on Google’s stated focus and our reading of where search is heading. It isn’t confirmed by Google.",
  },
  {
    type: "h3",
    content: "Longer, more conversational queries should matter more",
  },
  {
    type: "p",
    content: "Google singled out longer and more complex questions. That fits what it has said about AI Mode: on Alphabet’s [Q3 2026 earnings call](https://abc.xyz/investor/events/event-details/2026/2026-Q3-Earnings-Call-2026-Ujou16CTw9/), Google said AI Mode queries average about three times the length of traditional searches. If its core systems are getting better at understanding those queries, pages that address real situations should have an edge over pages built around a single short keyword. In practice, that means detailed service pages, honest comparisons, and content that answers the follow-up questions a customer would actually ask.",
  },
  {
    type: "h3",
    content: "Personalization will make rankings less uniform",
  },
  {
    type: "p",
    content: "Google’s [explanation of personalized results](https://support.google.com/websearch/answer/12412910) says a person’s account activity can influence what they see, sometimes by reordering results or entire groups of results, for example showing videos before web links for someone who prefers video. The practical effect: two people can see different results for the same query, and a rank tracker that checks from one location and one logged-out browser shows only one version. We’d lean harder on Search Console’s averages, impressions, and clicks than on any single position number.",
  },
  {
    type: "h3",
    content: "Page-level reshuffling, with generic content most exposed",
  },
  {
    type: "p",
    content: "Core updates reassess quality broadly, and they aren’t penalties. Pages move up or down because other pages are judged more helpful. Google’s guide to generative AI search says unique, non-commodity content is likely to matter most over time, and the same logic applies to rankings. Thin, interchangeable pages are the ones we’d worry about. Pages with first-hand experience and clear expertise are the ones we’d expect to hold.",
  },
  {
    type: "h3",
    content: "AI features will feel it too",
  },
  {
    type: "p",
    content: "Google says its [generative AI features](https://developers.google.com/search/docs/fundamentals/ai-optimization-guide) are rooted in its core Search ranking and quality systems, and use them to retrieve pages. If core ranking shifts, the pages available to AI Overviews and AI Mode may shift with them. We can’t say how much, but it’s another reason to treat traditional SEO and AI visibility as one strategy.",
  },
  {
    type: "h2",
    content: "Who Should Pay Closest Attention",
  },
  {
    type: "table",
    content: [
      ["Site type", "Why we’d watch closely", "Basis"],
      ["Sites with many thin or overlapping informational pages", "Most exposed to quality reassessment", "Our judgment, consistent with Google’s guidance"],
      ["Sites targeting long, detailed questions", "Could benefit if comprehension of complex queries improves", "Google’s stated focus"],
      ["Businesses tracking rankings from one location", "Personalization may make reports look inconsistent", "Google’s stated focus"],
      ["Local service businesses", "Website pages compete in standard results even if map results follow other signals", "Our judgment"],
      ["Sites already hit in March or November", "Another reassessment may shift things again", "Third-party volatility data"],
    ],
  },
  {
    type: "h2",
    content: "How to Prepare Before It Rolls Out",
  },
  {
    type: "p",
    content: "You can’t “optimize for” a core update, and Google says there is no single fix. You can make sure you can read the results clearly.",
  },
  {
    type: "ul",
    content: [
      "Save your baseline now. Export 28 days of Search Console data (queries, pages, clicks, impressions, average position) and note the dates of the November update and any site changes.",
      "Add annotations. Search Console supports [custom annotations](https://support.google.com/webmasters/answer/16530728). Mark November 24 and the December start date once Google announces it.",
      "Segment your data. Split by page type (service, location, blog), query length, and branded versus non-branded. A core update rarely moves everything evenly.",
      "Pause big changes. We’d avoid major redesigns, migrations, or mass content changes during the rollout window. They make the results impossible to read. Routine publishing is fine.",
      "Check the fundamentals. Confirm your key pages are indexable, load well, and aren’t blocked. A quick [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit) or [technical SEO review](https://www.rizingmetrics.com/services/technical-seo) catches problems that could otherwise be mistaken for update damage.",
      "Review your weakest content honestly. Find pages that repeat what everyone else says and decide whether to improve, consolidate, or retire them. Improvements take time to be reassessed, so start now.",
    ],
  },
  {
    type: "h2",
    content: "During the Rollout",
  },
  {
    type: "p",
    content: "Expect noise. Rankings can swing mid-rollout, and some movement reverses. Check Google’s status dashboard for the official start and end, keep a simple log, and resist rewriting pages in response to day-to-day changes. Search tools that track volatility are useful for spotting that something is happening, not for explaining why.",
  },
  {
    type: "h2",
    content: "After It Ends: How to Read the Impact",
  },
  {
    type: "p",
    content: "Wait at least a week after the update completes, per Google’s guidance. Then compare that week with the week before the rollout began, in Search Console, by page group and query type. Account for the holiday season and for November’s update overlapping your comparison window. If you’re comparing Black Friday week against an ordinary week, you’re mostly measuring shoppers, not Google.",
  },
  {
    type: "p",
    content: "Look for patterns: did informational pages move differently from service pages, long queries differently from short ones, branded searches differently from non-branded? Those splits tell you far more than a headline traffic number.",
  },
  {
    type: "h2",
    content: "If You Lose Rankings",
  },
  {
    type: "p",
    content: "Don’t panic and don’t change everything. Google’s core update guidance says a drop doesn’t necessarily mean something is wrong with your site, that there’s no specific technical fix, and that the best response is to focus on helpful, reliable, people-first content, per its guide to [creating helpful content](https://developers.google.com/search/docs/fundamentals/creating-helpful-content). In practice, we’d start by confirming the drop is real in Search Console, identify which pages lost visibility, and ask whether better pages now exist for those queries. Then we’d improve those pages with original expertise, clearer answers, updated details, and better evidence. Recovery isn’t guaranteed, and it’s typically slower than the drop.",
  },
  {
    type: "h2",
    content: "Myths We’d Ignore",
  },
  {
    type: "ul",
    content: [
      "“This is a penalty.” Core updates reassess content broadly. Penalties and manual actions are separate things.",
      "“AI-written content is being targeted.” Google hasn’t said that. Its position is that content should be helpful and meet its quality standards, however it’s produced.",
      "“Add llms.txt or special schema.” Google says Search doesn’t use llms.txt and that no special markup is needed for its AI features.",
      "“We know who will win.” Nobody does until the data is in.",
    ],
  },
  {
    type: "h2",
    content: "How Rizing Metrics Helps",
  },
  {
    type: "p",
    content: "We’re a Maryland-based SEO and AI visibility agency working with businesses across the United States. At Rizing Metrics, we believe core updates are easiest to handle when your fundamentals are already solid and your measurement is clean. We can help with a [website SEO audit](https://www.rizingmetrics.com/services/website-seo-audit), [technical SEO](https://www.rizingmetrics.com/services/technical-seo), [SEO content services](https://www.rizingmetrics.com/services/seo-content-services), [local SEO](https://www.rizingmetrics.com/services/local-seo), and [AI visibility optimization](https://www.rizingmetrics.com/services/ai-visibility-optimization), all aimed at making your business genuinely useful and easy to understand.",
  },
  {
    type: "h3",
    content: "What we don’t do",
  },
  {
    type: "ul",
    content: [
      "We don’t promise rankings or protection from a core update.",
      "We don’t claim to know what Google hasn’t announced.",
      "We don’t use manipulative tactics that put your site at risk.",
      "We don’t make changes just because a tool shows a dip.",
    ],
  },
  {
    type: "tip",
    content: "If you want a second set of eyes before the update lands, start with our [free AI audit](https://www.mygrowthos.ai/) or [book a free 15-minute consultation](https://www.rizingmetrics.com/contact).",
  },
];

export const faqs: PostFaq[] = [
  {
    q: "When does the December 2026 core update start?",
    a: "Google hasn’t said. It preannounced the update on November 24 for release in December 2026 and told Search Engine Roundtable it will announce the start on the day it begins. Check the Google Search Status Dashboard for the official date.",
  },
  {
    q: "What is the December 2026 core update about?",
    a: "Google describes it as improving how its systems understand and rank relevant content, including for longer and more complex questions, and improving personalized results for people with personalization on.",
  },
  {
    q: "How long will it take?",
    a: "Google hasn’t given a duration. Core updates earlier in 2026 took roughly 12 to 14 days, but that’s no guarantee.",
  },
  {
    q: "Why did Google announce it in advance?",
    a: "Google hasn’t explained this notice specifically. Its documentation links advance notice to the UK CMA’s fair ranking requirements, which is the likely reason.",
  },
  {
    q: "Can I prepare for a core update?",
    a: "You can’t optimize for one, but you can save a clean Search Console baseline, annotate dates, check technical fundamentals, and improve weak content. Google says there is no single fix.",
  },
  {
    q: "Should I stop publishing content during the update?",
    a: "No. Routine publishing is fine. We’d avoid large redesigns, migrations, or mass rewrites so you can read the results.",
  },
  {
    q: "How soon can I judge the impact?",
    a: "Google recommends waiting at least a week after the rollout ends, then comparing that week with the week before it began.",
  },
  {
    q: "My traffic dropped in November. Is that the December update?",
    a: "Not likely. The November update finished on November 24, and Google says December hasn’t started. Check dates, holiday effects, and whether the drop is real in Search Console before drawing conclusions.",
  },
  {
    q: "Will AI Overviews be affected?",
    a: "Google says its generative AI features rely on its core ranking systems, so changes there could influence which pages they retrieve. How much isn’t known.",
  },
  {
    q: "Can an SEO agency protect my site from a core update?",
    a: "No agency can. A good one can strengthen your fundamentals, improve your content and local presence, and help you read the results accurately.",
  },
];
