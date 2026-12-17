import Link from "next/link";
import type { ReactNode } from "react";
import { SITE } from "@/lib/content";

/**
 * Where a link from the source copy leads in this build. Contact links land on
 * the form each page carries; pages not rebuilt yet open on the current site.
 */
export function resolveHref(href: string): string {
  if (href === "/contact" || href === "/#consultation") return "#contact";
  if (href.startsWith("/services") || href === "/pricing" || href === "/about" || href.startsWith("#") || href.startsWith("http")) return href;
  return SITE + href;
}

/** Copy that may hold inline links written as [label](href). */
export default function Rich({ text }: { text: string }): ReactNode {
  return text.split(/(\[[^\]]+\]\([^)]+\))/g).map((part, i) => {
    const m = part.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
    return m ? <Link key={i} className="link" href={resolveHref(m[2])}>{m[1]}</Link> : part;
  });
}
