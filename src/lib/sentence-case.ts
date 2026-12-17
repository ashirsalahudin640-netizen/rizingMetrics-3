import { services } from "@/lib/services-data";

/**
 * Visible headings are set in sentence case even where the source copy is in
 * Title Case. Proper nouns, product names and service names keep their
 * capitals; acronyms (SEO, AI, API) and mixed-case words (ChatGPT, WordPress)
 * are never touched. Metadata and JSON-LD keep the source casing.
 */
const PROPER = [
  // service names, when a heading uses one
  ...services.map((s) => s.shortName),
  "Google Business Profile Optimization",
  "Google Business Profile",
  "Link Building",
  "Digital PR",
  "Rizing Metrics",
  "Google Search Console",
  "Search Console",
  "Google Maps",
  "Google Search",
  "AI Overviews",
  "App Router",
  "AI Mode",
  "Core Web Vitals",
  "Southern Maryland",
  "St. Mary's County",
  "Calvert County",
  "Charles County",
  "United States",
  "Maryland",
  "Google",
  "Gemini",
  "Claude",
  "Perplexity",
  "Copilot",
  "Bing",
  "Shopify",
  "WooCommerce",
  "React",
  "Express",
  "Amazon",
  "Apple",
  "Yelp",
  "Liquid",
  "Lighthouse",
  "Wikipedia",
  "Reddit",
  "LinkedIn",
  "America",
  "American",
  "English",
].sort((a, b) => b.length - a.length);

const escape = (s: string) => s.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
const PROPER_RE = new RegExp(`(?<![\\w])(?:${PROPER.map(escape).join("|")})(?![\\w])`, "g");

export function sentenceCase(text: string): string {
  // Mask protected phrases so the word pass below cannot lowercase them.
  const kept: string[] = [];
  const masked = text.replace(PROPER_RE, (m) => {
    kept.push(m);
    return `\u0000${kept.length - 1}\u0000`;
  });

  let atStart = true;
  const out = masked.replace(/\u0000\d+\u0000|[^\s]+/g, (word) => {
    const wasStart = atStart;
    atStart = /[.?!]["'”’)]*$/.test(word) && !/^vs\.$/i.test(word);
    if (word.startsWith("\u0000")) return word;
    // Only plain Capitalised words (optionally hyphenated): SEO, ChatGPT,
    // Node.js, AI-Powered's "AI" and a lone "I" are left alone.
    const m = word.match(/^(["'“‘(]?)([A-Za-z][a-z'’]*(?:-[A-Za-z][a-z'’]*)*)([.,:;?!"”’)]*)$/);
    if (!m) {
      // Still sentence-case the tail of acronym compounds: AI-Powered -> AI-powered.
      return word.replace(/-([A-Z])([a-z]+)\b/g, (_s, c: string, rest: string) => `-${c.toLowerCase()}${rest}`);
    }
    const [, pre, core, post] = m;
    if (core === "I") return word;
    const parts = core.split("-").map((p, i) => (i === 0 && wasStart ? p : p.charAt(0).toLowerCase() + p.slice(1)));
    return `${pre}${parts.join("-")}${post}`;
  });

  return out.replace(/\u0000(\d+)\u0000/g, (_m, i: string) => kept[Number(i)]);
}
