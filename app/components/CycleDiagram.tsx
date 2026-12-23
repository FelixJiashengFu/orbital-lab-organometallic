import type { CatalyticCycleDef } from "../data/cycles";
import type { Lang } from "../lib/i18n";
import { primaryText } from "../lib/i18n";

export function CycleDiagram({ cycle, active, lang, onSelect }: {
  cycle: CatalyticCycleDef; active: number; lang: Lang; onSelect: (n: number) => void;
}) {
  const n = cycle.nodes.length;
  const step = Math.PI * 2 / n;
  const theta = (i: number) => i * step - Math.PI / 2 + (n === 6 ? step / 2 : 0);
  const x = (i: number) => 280 + 190 * Math.cos(theta(i));
  const y = (i: number) => 212 + 161 * Math.sin(theta(i));
  return <div className="cycle-wheel" role="group" aria-label={primaryText(lang, cycle.name)}>
    <svg viewBox="0 0 560 424" preserveAspectRatio="none" aria-hidden="true">
      {cycle.nodes.map((node,i) => {
        const color = i === active ? "#d8fa7c" : "#60867a";
        const angle = Math.atan2(161 * Math.cos(theta(i+.5)), -190 * Math.sin(theta(i+.5)));
        return <g key={node.id}>
          <path d={`M ${x(i)} ${y(i)} A190 161 0 0 1 ${x(i+1)} ${y(i+1)}`}
            stroke={color} fill="none" strokeWidth={i === active ? 3 : 1.8} />
          <path transform={`translate(${x(i+.5)},${y(i+.5)}) rotate(${angle*180/Math.PI})`}
            d="M-8 -7 L8 0 L-8 7 Z" fill={color} />
        </g>;
      })}
    </svg>
    <div className="wheel-center" aria-hidden="true">
      <span>{lang === "zh" ? "催化周转" : "TURNOVER"}</span>
      <b>{cycle.nodes[active].vec}</b>
      <span>{cycle.nodes[active].os}</span>
    </div>
    {cycle.nodes.map((node,i) => <button key={node.id} type="button" aria-pressed={i === active}
      style={{ left: x(i)/5.6 + "%", top: y(i)/4.24 + "%" }}
      aria-label={`${i+1}. ${node.formula} · ${node.os} · ${node.vec}`}
      onClick={() => onSelect(i)}>
      <span>{i+1} · {node.vec}</span>
      <b>{node.formula}</b>
    </button>)}
  </div>;
}
