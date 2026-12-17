import type { CSSProperties } from "react";
import { LINE_ICONS, type IconName } from "@/lib/line-icons";

/** Draws itself stroke by stroke whenever an ancestor carries data-drawn="true". */
export default function LineIcon({ name }: { name: IconName }) {
  return (
    <svg className="line-icon" viewBox="0 0 64 64" aria-hidden="true">
      {LINE_ICONS[name].map((d, i) => (
        <path key={d} d={d} pathLength={1} style={{ "--stroke": i } as CSSProperties} />
      ))}
    </svg>
  );
}
