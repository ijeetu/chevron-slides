import assert from "node:assert/strict";
import test from "node:test";
import { FORCES, HUMAN, INFRA, MOVEMENT, REPRESENTATION, VOTING, runs, shotOpacity } from "./slides-10-12-shots.ts";

/** The brightest photo on screen at time t. */
const visible = (shots, t) => Math.max(0, ...shots.map((_, i) => shotOpacity(shots, i, t)));

const sequences = { FORCES, HUMAN, VOTING, REPRESENTATION, INFRA, MOVEMENT };
// Intentional pauses on the dark background: Slide 10 goes dark before "But there is another dimension".
const pauses = { FORCES: [[14.3, 16.5 + 0.6]] };

test("photo changes on Slides 10 and 12 never dip to black", () => {
  for (const [name, shots] of Object.entries(sequences)) {
    const start = Math.max(0, shots[0].from + 0.6);
    const end = Math.min(40, shots[shots.length - 1].to - 0.6);
    for (let t = start; t <= end; t += 0.02) {
      if ((pauses[name] ?? []).some(([a, b]) => t >= a - 0.6 && t <= b)) continue;
      assert.ok(visible(shots, t) > 0.99, `${name}: screen dims to ${visible(shots, t).toFixed(2)} at ${t.toFixed(2)}s`);
    }
  }
});

test("a label shared by consecutive photos stays on screen as one", () => {
  const labels = runs(VOTING, "label").filter((run) => run.text === "Decades of debate");
  assert.equal(labels.length, 1);
});
