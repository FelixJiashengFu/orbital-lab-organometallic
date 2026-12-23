import type { ComplexDef, LigandSpec3D } from "../data/complexes";

const CO2_UNBRIDGED_LIGANDS: LigandSpec3D[] = [
  // Left Co (pos [-1.18, 0, 0]): 1 axial + 3 equatorial staggered
  { kind: "co", label: "CO (ax)", pos: [-1.42, 0, 0], metalIndex: 0 },
  { kind: "co", label: "CO", pos: [0.22, 1.38, 0], metalIndex: 0 },
  { kind: "co", label: "CO", pos: [0.22, -0.69, 1.2], metalIndex: 0 },
  { kind: "co", label: "CO", pos: [0.22, -0.69, -1.2], metalIndex: 0 },
  // Right Co (pos [1.18, 0, 0]): 1 axial + 3 equatorial staggered 60 deg
  { kind: "co", label: "CO (ax)", pos: [1.42, 0, 0], metalIndex: 1 },
  { kind: "co", label: "CO", pos: [-0.22, -1.38, 0], metalIndex: 1 },
  { kind: "co", label: "CO", pos: [-0.22, 0.69, 1.2], metalIndex: 1 },
  { kind: "co", label: "CO", pos: [-0.22, 0.69, -1.2], metalIndex: 1 },
];

type Point = [number, number, number];

// For parallel sandwich rings use the same in-plane reference regardless of
// the sign of the outward normal. Reversing it flips odd rings by half a step.
export function ringBasisNormal(normal: Point): Point {
  return normal[1] < 0 ? [-normal[0], -normal[1], -normal[2]] : normal;
}

export function atlasConformer(c: ComplexDef, unbridged: boolean, eclipsed: boolean): ComplexDef {
  if (c.id === "ferrocene") {
    const names = eclipsed ? ["e₁″", "a₁′", "e₂′"] : ["e₁g", "a₁g", "e₂g"];
    return {
      ...c, pointGroup: eclipsed ? "D₅h" : "D₅d",
      geometry: eclipsed ? { en: "Eclipsed sandwich", zh: "重叠式夹心" } : { en: "Staggered sandwich", zh: "交错式夹心" },
      ligands3D: c.ligands3D.map((l,i) => i===1 ? {...l,twist:eclipsed?0:Math.PI/5} : l),
      dLevels: c.dLevels.map((l,i) => ({...l,label: l.label.replace(/^(e₁g|a₁g|e₂g)/,names[i])})),
    };
  }
  if (c.id !== "co2co8") return c;
  if (!unbridged) return {...c, pointGroup: "C₂v", geometry: {en:"Doubly bridged", zh:"双桥联"}};
  return {
    ...c, pointGroup: "D₃d", geometry: { en: "All terminal", zh: "全端基" },
    metals: [{ symbol: "Co", pos: [-1.18,0,0] }, { symbol: "Co", pos: [1.18,0,0] }],
    ligands3D: CO2_UNBRIDGED_LIGANDS,
    donors: { en: "4 CO + Co–Co per Co", zh: "每钴 4 个端基 CO 和一条 Co–Co 键" },
    highlight: { en: "The two Co(CO)₄ halves are staggered. The Co–Co bond still contributes 1e per Co.",
      zh: "两个 Co(CO)₄ 片段呈交错排列。Co–Co 键仍对每个 Co 贡献 1e。" },
    spectroscopy: { en: "Only terminal CO stretches are expected for this isomer. A μ-CO band in a mixture points to a bridged component.",
      zh: "该异构体仅有端基 CO 伸缩。混合样品中的桥联 CO 特征带可提示存在桥联组分。" },
    ionicBreakdown: { en: "Co(0) d⁹ + 4 × 2e (CO) + 1e (Co–Co) = 18e⁻", zh: "Co(0) d⁹ + 4 × 2e（CO）+ 1e（Co–Co）= 18e⁻" },
    countPreset: {...c.countPreset, ligands: [{id:"CO",count:4}]},
  };
}

// A square-pyramidal midpoint with one fixed +x pivot exchanges the two
// initially axial ligands for a perpendicular pair. All radii stay constant.
export function berryPositions(phase: number, r: number): Point[] {
  const a = Math.PI / 2 - phase * Math.PI / 6;
  const b = Math.PI / 3 + phase * Math.PI / 6;
  return [
    [-r*Math.cos(a), r*Math.sin(a),0], [-r*Math.cos(a),-r*Math.sin(a),0],
    [r,0,0],
    [-r*Math.cos(b),0, r*Math.sin(b)], [-r*Math.cos(b),0,-r*Math.sin(b)],
  ];
}
