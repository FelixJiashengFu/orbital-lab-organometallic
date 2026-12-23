// Runs the real TypeScript data + engine through Node's built-in type stripping (Node ≥ 22.18).
import assert from "node:assert/strict";
import test from "node:test";
import { COMPLEXES } from "../app/data/complexes.ts";
import { CATALYTIC_CYCLES } from "../app/data/cycles.ts";
import { REACTIONS } from "../app/data/reactions.ts";
import { countElectrons, LIGAND_LIBRARY } from "../app/lib/chemistry.ts";

const SUP = { "⁰": 0, "¹": 1, "²": 2, "³": 3, "⁴": 4, "⁵": 5, "⁶": 6, "⁷": 7, "⁸": 8, "⁹": 9 };
const parseD = (s) => Number([...s.replace(/^d/, "")].map((ch) => SUP[ch] ?? ch).join(""));
const ROMAN = { "−I": -1, "−II": -2, "0": 0, "+I": 1, "+II": 2, "+III": 3, "+IV": 4, "+V": 5, "+VI": 6, "+VII": 7 };

test("ships 40 complexes with unique ids", () => {
  assert.equal(COMPLEXES.length, 40);
  assert.equal(new Set(COMPLEXES.map((c) => c.id)).size, COMPLEXES.length);
});

for (const c of COMPLEXES) {
  test(`${c.id}: stated OS / dⁿ / VEC match the counting engine (ionic = neutral)`, () => {
    const p = c.countPreset;
    const r = countElectrons(p.metal, p.ligands, p.charge, p.metalMetalBonds);
    assert.equal(r.ionicTotal, r.neutralTotal, "ionic and neutral methods must converge");
    assert.equal(r.ionicTotal, c.electrons, "VEC");
    assert.equal(r.oxidationState, ROMAN[c.oxidation], "oxidation state");
    assert.equal(r.dCount, parseD(c.dCount), "d count");
    assert.equal(p.metal, c.metal);
    assert.equal(Boolean(c.perMetal) || c.metals.length === 1, true);
  });

  test(`${c.id}: d-orbital diagram is self-consistent`, () => {
    const frontierOnly = c.dLevels.length === 3 && c.dCount === "d⁰" && /wedge/i.test(c.dSplittingTitle.en);
    const orbitals = c.dLevels.reduce((s, l) => s + l.orbitals, 0);
    const electrons = c.dLevels.reduce((s, l) => s + (l.occupancy?.reduce((x, v) => x + v, 0) ?? (l.orbitals * l.electrons)), 0);
    if (c.perMetal) {
      // M–M σ bonding MO holds one electron from each metal
      assert.equal(electrons, parseD(c.dCount) + 1);
    } else if (frontierOnly) {
      assert.equal(electrons, 0);
    } else {
      assert.equal(orbitals, 5, "five d orbitals");
      assert.equal(electrons, parseD(c.dCount), "electrons in diagram = dⁿ");
    }
    const energies = c.dLevels.map((l) => l.energy);
    assert.deepEqual(energies, [...energies].sort((a, b) => b - a), "levels listed high → low");
  });

  test(`${c.id}: 3D model references valid metal centers`, () => {
    for (const l of c.ligands3D) {
      assert.ok((l.metalIndex ?? 0) < c.metals.length);
      if (l.bridgeMetalIndex !== undefined) assert.ok(l.bridgeMetalIndex < c.metals.length);
    }
    if (c.metals.length > 1) assert.deepEqual(c.metalMetalBond, [0, 1]);
  });
}

test("17e species are classified as 17e radicals, not electron-rich", () => {
  const vco6 = countElectrons("V", [{ id: "CO", count: 6 }]);
  assert.equal(vco6.ionicTotal, 17);
  assert.equal(vco6.status, "17e");
  assert.ok(vco6.warnings.includes("odd-electron"));
  const fc = countElectrons("Fe", [{ id: "Cp", count: 2 }], 1);
  assert.equal(fc.ionicTotal, 17);
  assert.equal(fc.oxidationRoman, "+III");
  const cobaltocene = countElectrons("Co", [{ id: "Cp", count: 2 }]);
  assert.equal(cobaltocene.status, "electron-rich");
});

test("impossible oxidation states are flagged", () => {
  const r = countElectrons("Ti", [{ id: "Cl", count: 6 }]);
  assert.equal(r.dCount, -2);
  assert.ok(r.warnings.includes("negative-d"));
  assert.deepEqual(countElectrons("Fe", []).warnings.includes("no-ligands"), true);
});

test("every ligand converges between methods for every charge", () => {
  for (const lig of LIGAND_LIBRARY) {
    for (const q of [-2, -1, 0, 1, 2]) {
      const r = countElectrons("Ru", [{ id: lig.id, count: 2 }], q);
      assert.equal(r.ionicTotal, r.neutralTotal, `${lig.id} @ charge ${q}`);
    }
  }
});

test("catalytic cycles: VEC changes match the stated step deltas", () => {
  assert.ok(CATALYTIC_CYCLES.length >= 5);
  for (const cyc of CATALYTIC_CYCLES) {
    assert.ok([4, 6].includes(cyc.nodes.length), `${cyc.id} uses a supported cycle layout`);
    cyc.nodes.forEach((n, i) => {
      const m = n.stepDelta.match(/VEC ([+−-]?\d+)/);
      assert.ok(m, `${n.id}: missing step delta`);
      const next = cyc.nodes[(i + 1) % cyc.nodes.length];
      const delta = Number(m[1].replace("−", "-"));
      assert.equal(parseInt(next.vec) - parseInt(n.vec), delta, `${cyc.id}: ${n.id} → ${next.id}`);
    });
  }
});

test("reaction stages carry three states and a sensible energy profile", () => {
  for (const r of REACTIONS) {
    assert.equal(r.stages.length, 3);
    const [a, ts, b] = r.energyProfile;
    assert.ok(ts > a && ts > b, `${r.id}: transition state must be the maximum`);
  }
});
