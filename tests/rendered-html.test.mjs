import assert from "node:assert/strict";
import { readFile } from "node:fs/promises";
import test from "node:test";
test("ships the finished Orbital Lab experience",async()=>{const page=await readFile(new URL("../app/page.tsx",import.meta.url),"utf8");const layout=await readFile(new URL("../app/layout.tsx",import.meta.url),"utf8");assert.match(page,/ORBITAL/);assert.match(page,/Oxidative addition/);assert.match(page,/ELECTRON COUNTING/);assert.match(page,/<Canvas/);assert.match(layout,/Interactive Organometallic Chemistry/);assert.doesNotMatch(page,/_sites-preview|codex-preview/)});
