// Turns frames made of dots into an animated SVG.
//
// Every frame is a set of dots on a character grid, in a few sizes (. • ●). The frames are shown
// in turn with CSS, so they play on GitHub with no script, GIF or outside service.

import { writeFileSync } from "node:fs";

export type Size = "t" | "s" | "m" | "l" | "n";
export type Ink = "ink" | "mute" | "hot";

/** Dots by ink and size. Neighbours in a row are drawn as one dashed line, which keeps the file small. */
export class Dots {
  readonly #cells = new Map<string, Set<number>>();

  constructor(
    readonly cols: number,
    readonly rows: number,
  ) {}

  add(x: number, y: number, ink: Ink, size: Size): void {
    if (x < 0 || x >= this.cols || y < 0 || y >= this.rows) return;
    const key = `${ink} ${size}`;
    if (!this.#cells.has(key)) this.#cells.set(key, new Set());
    this.#cells.get(key)!.add(y * this.cols + x);
  }

  toString(): string {
    return [...this.#cells]
      .map(([key, cells]) => {
        let d = "";
        for (const cell of [...cells].sort((a, b) => a - b)) {
          if (cells.has(cell - 1) && cell % this.cols > 0) continue;
          let n = 1;
          while (cells.has(cell + n) && (cell + n) % this.cols > 0) n++;
          d += `M${cell % this.cols} ${Math.floor(cell / this.cols)}h${n - 1 || ""}.1`;
        }
        return `<path class="${key}" d="${d}"/>`;
      })
      .join("");
  }
}

interface Film {
  /** Written as <file>-light.svg and <file>-dark.svg. */
  file: string;
  /** What the film shows, for people who can't see it. */
  label: string;
  /** Pixels between two dots. */
  cell: number;
  fps: number;
  /** The dots that never change. */
  still: Dots;
  frames: Dots[];
  extra?: string;
}

const THEMES: Record<string, Record<Ink, string>> = {
  light: { ink: "#1f2a3a", mute: "#7d8794", hot: "#c2410c" },
  dark: { ink: "#e6e3dc", mute: "#7f8996", hot: "#f0764a" },
};

export function film({ file, label, cell, fps, still, frames, extra = "" }: Film): void {
  const [width, height] = [still.cols * cell, still.rows * cell];
  const groups = frames.map(
    (dots, f) => `<g class="f" style="animation-delay:${((f - frames.length) / fps).toFixed(3)}s">${dots}</g>`,
  );
  for (const [theme, colors] of Object.entries(THEMES)) {
    const svg = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${width} ${height}" width="${width}" height="${height}" role="img" aria-label="${label}">
<style>
path{fill:none;stroke-linecap:round;stroke-dasharray:.01 .99}
.ink{stroke:${colors.ink}}.mute{stroke:${colors.mute}}.hot{stroke:${colors.hot}}
.t{stroke-width:.32}.s{stroke-width:.34}.m{stroke-width:.56}.l{stroke-width:.8}.n{stroke-width:.72}
text{font:14px ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;fill:${colors.mute}}
.f{visibility:hidden;animation:f ${(frames.length / fps).toFixed(3)}s step-end infinite}
@keyframes f{0%{visibility:visible}${(100 / frames.length).toFixed(4)}%{visibility:hidden}}
@media (prefers-reduced-motion:reduce){.f{animation:none}.f:first-of-type{visibility:visible}}
</style>
<g transform="translate(${cell / 2} ${cell / 2}) scale(${cell})"><g>${still}</g><g>${groups.join("\n")}</g></g>
${extra}
</svg>
`;
    writeFileSync(new URL(`${file}-${theme}.svg`, import.meta.url), svg);
  }
}
