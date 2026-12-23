import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

// Verify scientific accuracy directly against the source dataset & chemistry rules
test("complexes dataset enforces textbook organometallic chemistry invariants", async () => {
  const src = await readFile(
    new URL("../app/data/complexes.ts", import.meta.url),
    "utf8",
  );

  // Ensure Cp2TiCl2 was fixed from 12e to 16e and has bent geometry
  const tiMatch = src.match(/id:\s*"cp2ticl2"[\s\S]*?countPreset:/);
  assert.ok(tiMatch, "Cp2TiCl2 entry should exist");
  assert.match(tiMatch[0], /electrons:\s*16\b/, "Cp2TiCl2 must be 16e-, not 12e-");
  assert.match(tiMatch[0], /dCount:\s*"d⁰"/, "Cp2TiCl2 must be d0");
  assert.match(tiMatch[0], /oxidation:\s*"\+IV"/, "Cp2TiCl2 must be Ti(+IV)");

  // Ensure Wilkinson's catalyst is square planar (no tetrahedral y=1.35 ligand)
  const rhMatch = src.match(/id:\s*"wilkinson"[\s\S]*?countPreset:/);
  assert.ok(rhMatch, "Wilkinson entry should exist");
  assert.doesNotMatch(
    rhMatch[0],
    /\[0,\s*1\.35,\s*0\]/,
    "Wilkinson's catalyst must not use tetrahedral axial ligand coordinates",
  );
  assert.match(rhMatch[0], /electrons:\s*16\b/);

  // Ensure dinuclear complexes actually define 2 metal centers and a metal-metal bond
  const mnMatch = src.match(/id:\s*"mn2co10"[\s\S]*?countPreset:/);
  assert.ok(mnMatch);
  assert.match(mnMatch[0], /metalMetalBond:\s*\[0,\s*1\]/);

  const coMatch = src.match(/id:\s*"co2co8"[\s\S]*?countPreset:/);
  assert.ok(coMatch);
  assert.match(coMatch[0], /metalMetalBond:\s*\[0,\s*1\]/);
  assert.match(coMatch[0], /kind:\s*"mu-co"/);

  // Verify the legacy entries remain in the base dataset. The expanded
  // catalogue is tested from the actual exported array in data-integrity.
  const { COMPLEXES } = await import("../app/data/complexes.ts");
  assert.equal(COMPLEXES.length, 40);
  assert.equal(COMPLEXES.filter(c=>c.category === "coordination").length, 6);
});

test("electron counting math converges between ionic and neutral methods", async () => {
  // Re-verify key textbook formulas numerically (matching app/lib/chemistry.ts rules)
  const cases = [
    // [name, group, charge, mmBonds, ligands: [ionicE, ionicQ, neutralE, count][], expectedVec, expectedOS, expectedD]
    ["Ferrocene FeCp2", 8, 0, 0, [[6, -1, 5, 2]], 18, 2, 6],
    ["Zeise [PtCl3(C2H4)]-", 10, -1, 0, [[2, -1, 1, 3], [2, 0, 2, 1]], 16, 2, 8],
    ["Vaska IrCl(CO)(PPh3)2", 9, 0, 0, [[2, -1, 1, 1], [2, 0, 2, 3]], 16, 1, 8],
    ["Cp2TiCl2", 4, 0, 0, [[6, -1, 5, 2], [2, -1, 1, 2]], 16, 4, 0],
    ["Mn2(CO)10 per Mn", 7, 0, 1, [[2, 0, 2, 5]], 18, 0, 7],
    ["Co2(CO)8 bridged per Co", 9, 0, 1, [[2, 0, 2, 3], [1, 0, 1, 2]], 18, 0, 9],
    ["[CoCp2]+", 9, 1, 0, [[6, -1, 5, 2]], 18, 3, 6],
    ["Schrock Mo(=CHR)(=NAr)(OR)2", 6, 0, 0, [[4, -2, 2, 1], [6, -2, 4, 1], [2, -1, 1, 2]], 14, 6, 0],
    ["Fischer (CO)5W=C(OMe)Me", 6, 0, 0, [[2, 0, 2, 6]], 18, 0, 6],
  ];

  for (const [name, grp, q, mm, ligs, expVec, expOS, expD] of cases) {
    let ligQ = 0;
    let ionicLigE = 0;
    let neutralLigE = 0;
    for (const [ie, iq, ne, n] of ligs) {
      ligQ += iq * n;
      ionicLigE += ie * n;
      neutralLigE += ne * n;
    }
    const os = q - ligQ;
    const d = grp - os;
    const ionicVec = d + ionicLigE + mm;
    const neutralVec = grp - q + neutralLigE + mm;
    assert.equal(os, expOS, `${name}: oxidation state mismatch`);
    assert.equal(d, expD, `${name}: d-electron count mismatch`);
    assert.equal(ionicVec, neutralVec, `${name}: ionic & neutral must converge`);
    assert.equal(ionicVec, expVec, `${name}: VEC mismatch`);
  }
});
