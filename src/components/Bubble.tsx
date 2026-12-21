"use client";

import { useState } from "react";
import { crop, place, type Box } from "@/lib/items";

// The words in the speech bubble are part of the picture. To type them in,
// each line sits under a bubble-coloured cover that pulls back one letter at
// a time. All numbers are in pixels of the source image.

// Typing starts shortly after the page appears and ends at four seconds.
const START_S = 0.3;
const END_S = 4;
// A beat of silence after each line, before the next one starts.
const PAUSE_S = 0.5;

type Line = {
  text: string;
  /** The cover over the whole line. */
  cover: Box;
  /** A clean strip of bubble, stretched to make the cover match its colour. */
  fill: { y: number; h: number };
  /** Right edge of each letter, in order. Spaces have no entry. */
  edges: number[];
};

const LINES: Line[] = [
  {
    text: "In this town, everything is about me",
    cover: { x: 345, y: 72, w: 965, h: 76 },
    fill: { y: 64, h: 8 },
    edges: [
      382, 412, 455, 484, 497, 525, 567, 595, 635, 665, 680, 727, 756, 786,
      812, 839, 866, 895, 909, 940, 971, 1003, 1031, 1081, 1113, 1144, 1175,
      1204, 1271, 1310,
    ],
  },
  {
    text: "click on the items on my desk to learn more",
    cover: { x: 410, y: 148, w: 845, h: 50 },
    fill: { y: 145, h: 5 },
    edges: [
      439, 450, 460, 480, 503, 536, 560, 590, 612, 635, 657, 672, 696, 729,
      751, 784, 807, 851, 877, 909, 931, 951, 975, 1003, 1026, 1048, 1070,
      1093, 1110, 1135, 1181, 1204, 1222, 1255,
    ],
  },
];

// One keystroke per character, spaces included, at an even pace. The pauses
// between lines come out of the same four seconds, so the end time holds.
// Each cover holds still between keystrokes, then jumps past a letter.
const KEYS = LINES.reduce((n, l) => n + l.text.length, 0);
const SPAN_S = END_S - START_S;
const KEY_S = (SPAN_S - PAUSE_S * (LINES.length - 1)) / KEYS;
const css = (() => {
  let clock = 0;
  return LINES.map((line, i) => {
    const hidden = (x: number) =>
      `inset(0 0 0 ${(((x - line.cover.x) / line.cover.w) * 100).toFixed(2)}%)`;
    const steps = [`0% { clip-path: inset(0); }`];
    let letter = 0;
    for (const ch of line.text) {
      clock += KEY_S;
      if (ch === " ") continue;
      steps.push(
        `${((clock / SPAN_S) * 100).toFixed(2)}% { clip-path: ${hidden(line.edges[letter++])}; }`,
      );
    }
    clock += PAUSE_S;
    steps.push(`100% { clip-path: inset(0 0 0 100%); }`);
    return `@keyframes bubble-type-${i} { ${steps.join(" ")} }`;
  }).join("\n");
})();

export default function Bubble() {
  // Once typed, the covers are gone for good. Coming back from an item page
  // must not type the line again.
  const [typed, setTyped] = useState(false);
  if (typed) return null;

  return (
    <>
      <style>{css}</style>
      {LINES.map((line, i) => (
        <span
          key={line.text}
          aria-hidden
          className="bubble-cover"
          style={{
            ...place(line.cover),
            ...crop({ ...line.cover, ...line.fill }),
            animation: `bubble-type-${i} ${SPAN_S}s step-end ${START_S}s both`,
          }}
          onAnimationEnd={i === LINES.length - 1 ? () => setTyped(true) : undefined}
        />
      ))}
    </>
  );
}
