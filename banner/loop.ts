// Draws the loop above the agent tools in the README, for the ones that never stop on their own.
//
//   npx tsx banner/loop.ts

import { Dots, film } from "./dots.ts";

const COLS = 72;
const ROWS = 24;
const FRAMES = 72;
const TURN = Math.PI * 2;

/** A point on the figure of eight, for `t` from 0 to a full turn. */
function at(t: number): [x: number, y: number] {
  const d = 1 + Math.sin(t) ** 2;
  return [Math.round(36 + (31 * Math.cos(t)) / d), Math.round(11.5 + (27 * Math.sin(t) * Math.cos(t)) / d)];
}

const track = new Dots(COLS, ROWS);
for (let t = 0; t < TURN; t += 0.01) track.add(...at(t), "mute", "s");

film({
  file: "loop",
  label: "An endless loop drawn in dots, with a light running round it.",
  cell: 5,
  fps: 12,
  still: track,
  frames: Array.from({ length: FRAMES }, (_, f) => {
    const dots = new Dots(COLS, ROWS);
    // From the end of the tail to the head, so the head is drawn on top.
    for (let k = 130; k >= 0; k--) {
      dots.add(...at((f / FRAMES) * TURN - k * 0.012), k < 14 ? "hot" : "ink", k < 60 ? "l" : k < 100 ? "m" : "s");
    }
    return dots;
  }),
});
