import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";

test("ships the upgraded v2 Orbital Lab experience without regressions", async () => {
  const page = await readFile(new URL("../app/page.tsx", import.meta.url), "utf8");
  const layout = await readFile(new URL("../app/layout.tsx", import.meta.url), "utf8");
  const viewer = await readFile(
    new URL("../app/components/MoleculeViewer3D.tsx", import.meta.url),
    "utf8",
  );
  const reactions = await readFile(
    new URL("../app/data/reactions.ts", import.meta.url),
    "utf8",
  );
  const orbitals = await readFile(
    new URL("../app/components/OrbitalLabSection.tsx", import.meta.url),
    "utf8",
  );
  const counting = await readFile(
    new URL("../app/components/ElectronCountingLab.tsx", import.meta.url),
    "utf8",
  );
  const css = await readFile(new URL("../app/globals.css", import.meta.url), "utf8");

  // Core branding & curriculum markers
  assert.match(page, /ORBITAL/);
  assert.match(reactions, /Oxidative addition/);
  assert.match(counting, /ELECTRON COUNTING/);
  assert.match(viewer, /<Canvas/);
  assert.match(layout, /Interactive Organometallic Chemistry/);

  // Fixed production & metadata regressions
  assert.doesNotMatch(page, /_sites-preview|codex-preview/);
  assert.match(layout, /felixjiashengfu\.github\.io\/orbital-lab-organometallic/);
  assert.doesNotMatch(layout, /uugyfgyb\.github\.io/);
  assert.doesNotMatch(layout, /<meta charSet=/);

  // Zero external HDRI CDN dependency or broken troika 3D font boxes
  assert.doesNotMatch(viewer, /Environment\s+preset=/);
  assert.doesNotMatch(viewer, /<Text\b/);

  // Fixed backwards orbital arrow rotation bug
  assert.doesNotMatch(orbitals, /orbital-sketch reverse/);
  assert.doesNotMatch(css, /\.orbital-sketch\.reverse/);

  // High-contrast Play button text color explicitly enforced
  assert.match(css, /\.play-btn[\s\S]*?color:\s*var\(--ink\)/);
});
