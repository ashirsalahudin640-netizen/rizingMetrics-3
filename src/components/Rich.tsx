import Link from "next/link";
import type { ReactNode } from "react";

/** Pages this site has. Every link in the copy lands on one of them. */
const PAGES = ["/", "/services", "/it-services", "/blog", "/pricing", "/about", "/privacy", "/terms", "/cookies", "/maryland", "/usa"];

/**
 * Where a link from the source copy leads in this build. Contact links land on the
 * form each page carries. A page from the old site that was not rebuilt goes to the
 * nearest page here, never to the old site.
 */
export function resolveHref(link: string): string {
  // Copy written for the old site sometimes spells out its full address. It means the same page here.
  const href = link.replace(/^https?:\/\/(www\.)?rizingmetrics\.com(?=\/|$)/, "") || "/";
  if (href.startsWith("#") || href.startsWith("http") || href.startsWith("mailto:") || href.startsWith("tel:")) return href;
  if (href === "/contact" || href === "/#consultation") return "#contact";
  const path = href.split(/[?#]/)[0];
  // The old site had Maryland versions of some service pages. Here one page serves every area.
  if (/^\/services\/.+-maryland$/.test(path)) return path.replace(/-maryland$/, "");
  if (PAGES.some((page) => path === page || (page !== "/" && path.startsWith(page + "/")))) return href;
  return "/";
}

/** Copy that may hold **bold** and inline links written as [label](href). */
export default function Rich({ text }: { text: string }): ReactNode {
  return text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const bold = part.match(/^\*\*([^*]+)\*\*$/);
    if (bold) return <strong key={i}>{bold[1]}</strong>;
    const link = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    if (!link) return part;
    const href = resolveHref(link[2]);
    return href.startsWith("http")
      ? <a key={i} className="link" href={href} target="_blank" rel="noopener noreferrer">{link[1]}</a>
      : <Link key={i} className="link" href={href}>{link[1]}</Link>;
  });
}
