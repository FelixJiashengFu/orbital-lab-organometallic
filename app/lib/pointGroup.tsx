import { Fragment, type ReactNode } from "react";

const SUB_DIGITS: Record<string, string> = {
  "₀": "0", "₁": "1", "₂": "2", "₃": "3", "₄": "4",
  "₅": "5", "₆": "6", "₇": "7", "₈": "8", "₉": "9",
};

// Schoenflies symbols: capital letter + (order) + (v | h | d | s), e.g. D₅d, C₂v, T_d, O_h, C_s, C∞v
const SCHOENFLIES = /(^|[^A-Za-z])([CDTOIS])_?([₀-₉0-9∞]*)([vhds]?)(?![A-Za-z])/g;

/** Split a point-group label into plain text + properly subscripted Schoenflies symbols. */
export function pointGroupParts(label: string): ReactNode[] {
  const out: ReactNode[] = [];
  let last = 0;
  let key = 0;
  for (const m of label.matchAll(SCHOENFLIES)) {
    const [, pre, letter, order, suffix] = m;
    const start = (m.index ?? 0) + pre.length;
    if (!order && !suffix) continue; // bare letter, not a point group
    out.push(label.slice(last, start));
    const sub = order.replace(/[₀-₉]/g, (d) => SUB_DIGITS[d] ?? d) + suffix;
    out.push(
      <Fragment key={key++}>
        {letter}
        <sub>{sub}</sub>
      </Fragment>,
    );
    last = (m.index ?? 0) + m[0].length;
  }
  out.push(label.slice(last));
  return out;
}

export function PointGroup({ value, className }: { value: string; className?: string }) {
  return <span className={`pg ${className ?? ""}`.trim()}>{pointGroupParts(value)}</span>;
}
