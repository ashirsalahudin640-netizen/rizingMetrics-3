import Link from "next/link";
import type { Block, Heading } from "@/lib/services-data";
import { sentenceCase } from "@/lib/sentence-case";
import FactCards from "./FactCards";
import FeatureRows from "./FeatureRows";
import Headline from "./Headline";
import ReaderRail from "./ReaderRail";
import Rich, { resolveHref } from "./Rich";
import StepRoute from "./StepRoute";

type Of<T extends Block["type"]> = Extract<Block, { type: T }>;
type Reading = Of<"prose"> | Of<"prose-list"> | Of<"bullets"> | Of<"table">;
type Group =
  | { kind: "read"; blocks: Reading[] }
  | { kind: "features"; block: Of<"cards"> }
  | { kind: "facts"; block: Of<"cards"> }
  | { kind: "route"; block: Of<"steps"> };

export const headingText = (h: Heading) => sentenceCase(`${h.pre} ${h.accent}${h.post ?? ""}`.trim());
const slugify = (s: string) => s.toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

/**
 * Text sections that follow each other become one reading section with a side
 * index. The first card set is what the service covers, so it gets full rows.
 */
function group(blocks: Block[]): Group[] {
  const out: Group[] = [];
  let hasFeatures = false;
  for (const block of blocks) {
    if (block.type === "steps") out.push({ kind: "route", block });
    else if (block.type === "cards") {
      out.push({ kind: hasFeatures ? "facts" : "features", block });
      hasFeatures = true;
    } else {
      const last = out.at(-1);
      if (last?.kind === "read") last.blocks.push(block);
      else out.push({ kind: "read", blocks: [block] });
    }
  }
  return out;
}

function Paragraphs({ items }: { items: string[] }) {
  return items.map((p) => <p key={p}><Rich text={p} /></p>);
}

function Body({ block }: { block: Reading }) {
  switch (block.type) {
    case "prose":
      return (
        <>
          <Paragraphs items={block.paragraphs} />
          {block.point && <p className="answer-key">{block.point}</p>}
        </>
      );
    case "prose-list":
      return (
        <>
          <Paragraphs items={block.paragraphs} />
          <ul className="tick-list">
            {block.items.map((t) => <li key={t}><Rich text={t} /></li>)}
          </ul>
          {block.closing && <Paragraphs items={block.closing} />}
        </>
      );
    case "bullets":
      return (
        <>
          {block.intro && <p><Rich text={block.intro} /></p>}
          <dl className="pairs">
            {block.items.map((t) => (
              <div key={t.title}>
                <dt className="title-sm">{sentenceCase(t.title)}</dt>
                <dd><Rich text={t.desc} /></dd>
              </div>
            ))}
          </dl>
          {block.closing && <Paragraphs items={block.closing} />}
        </>
      );
    case "table":
      return (
        <>
          {block.intro && <p><Rich text={block.intro} /></p>}
          <div className="table-wrap" tabIndex={0} role="region" aria-label={headingText(block.heading)}>
            <table>
              <thead>
                <tr>{block.columns.map((c) => <th key={c} scope="col">{c}</th>)}</tr>
              </thead>
              <tbody>
                {block.rows.map((r) => (
                  <tr key={r[0]}>{r.map((cell, i) => (i ? <td key={i}><Rich text={cell} /></td> : <th key={i} scope="row">{cell}</th>))}</tr>
                ))}
              </tbody>
            </table>
          </div>
        </>
      );
  }
}

/** With a `title`, the sections sit one heading level below it. */
export function Reader({ blocks, title: lead }: { blocks: Reading[]; title?: string }) {
  const Heading = lead ? "h3" : "h2";
  const entries = blocks.map((block) => ({ block, title: headingText(block.heading) }));
  return (
    <section className="reader surface">
      {lead && <div className="wrap reader-lead"><Headline text={lead} className="title-lg" /></div>}
      <div className={`wrap reader-grid ${entries.length === 1 ? "reader-single" : ""}`}>
        {entries.length > 1 && <ReaderRail items={entries.map((e) => ({ id: slugify(e.title), title: e.title }))} />}
        <div className="reader-body">
          {entries.map(({ block, title }) => (
            <article key={title} id={slugify(title)}>
              <Heading className="title-md">{title}</Heading>
              <div className="reader-text">
                <Body block={block} />
                {"ctaLink" in block && block.ctaLink && (
                  <Link className="btn btn-inline" href={resolveHref(block.ctaLink.href)}><span>{block.ctaLink.label}</span></Link>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

export default function Blocks({ blocks }: { blocks: Block[] }) {
  return group(blocks).map((section, i) => {
    if (section.kind === "read") return <Reader key={i} blocks={section.blocks} />;

    const { block } = section;
    const head = { title: headingText(block.heading), intro: block.intro };
    if (block.type === "steps") {
      return <StepRoute key={i} {...head} steps={block.items.map((s) => ({ title: sentenceCase(s.label), body: s.desc }))} />;
    }
    const items = block.items.map((c) => ({ title: sentenceCase(c.title), body: c.desc }));
    if (section.kind === "facts") return <FactCards key={i} {...head} items={items} />;
    return <FeatureRows key={i} {...head} rows={items.map((c) => ({ title: c.title, body: <p><Rich text={c.body} /></p> }))} />;
  });
}
