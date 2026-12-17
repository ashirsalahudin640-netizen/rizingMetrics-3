import Image from "next/image";
import type { ArticleSection } from "@/lib/blog-data";
import Inline from "./Rich";

const plain = (text: string) => text.replace(/\*\*|\[([^\]]+)\]\([^)]+\)/g, "$1");

/** An id for each heading, so the contents can link to it. */
export function headingIds(sections: ArticleSection[]) {
  const used = new Map<string, number>();
  return sections.map((section) => {
    if (section.type !== "h2") return "";
    const base = plain(section.content as string).toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 60);
    const n = used.get(base) ?? 0;
    used.set(base, n + 1);
    return n ? `${base}-${n + 1}` : base;
  });
}

export function contentsOf(sections: ArticleSection[]) {
  const ids = headingIds(sections);
  return sections.flatMap((section, i) => (section.type === "h2" ? [{ id: ids[i], label: plain(section.content as string) }] : []));
}

/** The text of an article, set for reading. */
export default function ArticleBody({ sections }: { sections: ArticleSection[] }) {
  const ids = headingIds(sections);
  return (
    <div className="article-body">
      {sections.map((section, i) => {
        const { type, content } = section;
        switch (type) {
          case "h2":
            return <h2 key={i} id={ids[i]}><Inline text={content as string} /></h2>;
          case "h3":
            return <h3 key={i}><Inline text={content as string} /></h3>;
          case "p":
            return <p key={i}><Inline text={content as string} /></p>;
          case "ul":
            return <ul key={i}>{(content as string[]).map((item) => <li key={item}><Inline text={item} /></li>)}</ul>;
          case "tip":
            return <aside key={i} className="article-tip"><Inline text={content as string} /></aside>;
          case "stat-row": {
            const cells = content as string[];
            const pairs = cells.flatMap((value, n) => (n % 2 ? [] : [[value, cells[n + 1]]]));
            return (
              <dl key={i} className="article-stats">
                {pairs.map(([value, label]) => (
                  <div key={label}><dt>{value}</dt><dd><Inline text={label} /></dd></div>
                ))}
              </dl>
            );
          }
          case "table": {
            const [head, ...rows] = content as string[][];
            return (
              <div key={i} className="article-table" tabIndex={0} role="region" aria-label={plain(head.join(", "))}>
                <table>
                  <thead><tr>{head.map((cell) => <th key={cell} scope="col"><Inline text={cell} /></th>)}</tr></thead>
                  <tbody>{rows.map((row, r) => <tr key={r}>{row.map((cell, c) => <td key={c}><Inline text={cell} /></td>)}</tr>)}</tbody>
                </table>
              </div>
            );
          }
          case "image": {
            const [src, alt, caption] = content as string[];
            return (
              <figure key={i} className="article-figure">
                <Image src={src} alt={alt} width={1600} height={1000} sizes="(max-width: 960px) 100vw, 760px" />
                {caption && <figcaption><Inline text={caption} /></figcaption>}
              </figure>
            );
          }
          case "code":
            return <pre key={i} className="article-code"><code>{content as string}</code></pre>;
          default:
            return null;
        }
      })}
    </div>
  );
}
