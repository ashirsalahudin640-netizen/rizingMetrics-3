import Link from "next/link";
import Close from "./Close";
import Nav from "./Nav";
import Rich from "./Rich";

export interface LegalSection {
  heading: string;
  body?: string[];
  bullets?: string[];
}

type Props = {
  /** Site-relative path of this page, for the breadcrumb. */
  path: string;
  title: string;
  intro: string;
  lastUpdated: string;
  sections: LegalSection[];
};

const OTHERS = [
  { name: "Privacy Policy", path: "/privacy" },
  { name: "Terms of Service", path: "/terms" },
  { name: "Cookie Policy", path: "/cookies" },
];

/** Legal pages stay plain and easy to read: a short dark header, then the sections with their index beside them. */
export default function LegalPage({ path, title, intro, lastUpdated, sections }: Props) {
  const ids = sections.map((_, i) => `section-${i + 1}`);
  return (
    <>
      <Nav />
      <main id="top">
        <header className="legal-hero">
          <div className="wrap">
            <nav className="article-trail" aria-label="Breadcrumb">
              <Link href="/">Home</Link><span aria-hidden="true">/</span><span>{title}</span>
            </nav>
            <h1 className="article-title">{title}</h1>
            <p className="legal-intro">{intro}</p>
            <p className="article-meta"><span>Last updated {lastUpdated}</span><span>{sections.length} sections</span></p>
          </div>
        </header>

        <div className="wrap article-layout">
          <nav className="article-contents" aria-label="Sections">
            <p>Sections</p>
            <ol>
              {sections.map((section, i) => <li key={section.heading}><a href={`#${ids[i]}`}>{section.heading.replace(/^\d+\.\s*/, "")}</a></li>)}
            </ol>
            <p className="legal-others">Also see</p>
            <ul>
              {OTHERS.filter((other) => other.path !== path).map((other) => <li key={other.path}><Link href={other.path}>{other.name}</Link></li>)}
            </ul>
          </nav>
          <article className="article-main article-body">
            {sections.map((section, i) => (
              <section key={section.heading} aria-labelledby={ids[i]}>
                <h2 id={ids[i]}>{section.heading}</h2>
                {section.body?.map((paragraph) => <p key={paragraph}><Rich text={paragraph} /></p>)}
                {section.bullets && <ul>{section.bullets.map((bullet) => <li key={bullet}><Rich text={bullet} /></li>)}</ul>}
              </section>
            ))}
          </article>
        </div>
        <Close />
      </main>
    </>
  );
}
