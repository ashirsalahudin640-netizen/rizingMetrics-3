import type { CSSProperties } from "react";
import { LOGO_VIEWBOX, MARK_PATHS, MARK_VIEWBOX, WORD_PATHS } from "@/lib/logo-paths";

const INK = MARK_PATHS.filter((path) => path.tone === "ink");
const BARS = MARK_PATHS.filter((path) => path.tone === "orange");

type Props = { className?: string; withName?: boolean };

/** The logo as live shapes, so its bars can rise and its outline can draw. */
export default function LogoMark({ className = "", withName = false }: Props) {
  return (
    <svg className={`logo ${className}`} viewBox={withName ? LOGO_VIEWBOX : MARK_VIEWBOX} aria-hidden="true">
      {BARS.map((path, i) => (
        <path key={path.d} d={path.d} pathLength={1} className="logo-bar" style={{ "--bar": i } as CSSProperties} />
      ))}
      {INK.map((path) => (
        <path key={path.d} d={path.d} pathLength={1} className="logo-ink" />
      ))}
      {withName && WORD_PATHS.map((path) => <path key={path.d} d={path.d} className="logo-ink" />)}
    </svg>
  );
}
