"use client";

import { useEffect, useRef } from "react";
import { SCENE, crop, place, type Box } from "@/lib/items";

// All boxes are in pixels of the source image.

// The whole head, hair included. A copy of it tilts toward the cursor.
const HEAD: Box = { x: 612, y: 206, w: 298, h: 254 };
// Outlines are in pixels inside that box.
// The head, sideburns included, without the loose hair above them.
const OUTLINE =
  "76,247 59,222 52,196 38,154 22,142 34,128 34,90 52,50 82,18 148,22 203,15 228,30 250,52 268,80 268,110 262,140 258,150 256,166 252,190 251,222 234,247";
// The loose hair at each side, down to where the sideburns start. Each lock
// hangs from a point near the top of the head and swings on its own. It
// overlaps the head a little so no gap opens. The sideburns never move.
const LOCKS = [
  {
    outline:
      "44,142 12,138 2,86 28,36 70,16 90,30 86,70 72,110 62,130",
    hang: { x: 62, y: 48 },
    spring: 62,
    breeze: 0,
  },
  {
    outline:
      "249,144 262,152 278,150 290,127 294,80 272,48 246,26 212,12 204,32 232,60 246,100",
    hang: { x: 244, y: 48 },
    spring: 54,
    breeze: 1.9,
  },
];
// How far a lock may swing away from the head, in degrees.
const SWING_DEG = 5;
// The neck. The head tilts around this point.
const NECK = { x: 767, y: 453 };
const TILT_DEG = 3.2;

// Strips of bare wall on each side of the head. Mirrored and stretched in
// behind the head, they hide the original head when the copy tilts away.
const WALL_FILL: { to: Box; from: Box }[] = [
  { to: { x: 612, y: 221, w: 78, h: 222 }, from: { x: 590, y: 221, w: 22, h: 222 } },
  { to: { x: 846, y: 221, w: 58, h: 222 }, from: { x: 904, y: 221, w: 15, h: 222 } },
];

// The eyes, brows and smile, with a little skin around them. A copy of
// these slides across the head.
const FEATURES: Box = { x: 700, y: 306, w: 132, h: 130 };
// A clean strip of cheek. Stretched over the original features, it paints
// them out with the right skin tone and lighting.
const CHEEK = { y: 368, h: 21 };
const ERASE: (Box & { clip?: string })[] = [
  {
    // Brows and eyes. The top corners are cut so the hair stays untouched.
    x: 709,
    y: 315,
    w: 113,
    h: 52,
    clip: "polygon(0 30%, 15% 0, 87% 0, 100% 24%, 100% 100%, 0 100%)",
  },
  { x: 727, y: 389, w: 78, h: 41 }, // smile
];
// How far the face may slide, in source pixels. Less room upward because
// the brows sit right under the hair.
const REACH = { x: 11, up: 5, down: 8 };
const CENTER = { x: 766, y: 372 };

const shape = (points: string) =>
  `url("data:image/svg+xml,${encodeURIComponent(
    `<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 ${HEAD.w} ${HEAD.h}' preserveAspectRatio='none'><filter id='b'><feGaussianBlur stdDeviation='1.1'/></filter><polygon filter='url(#b)' points='${points}'/></svg>`,
  )}")`;
const headShape = shape(OUTLINE);

/** Position a box inside the head box, in percentages. */
function inHead(b: Box) {
  return {
    left: `${((b.x - HEAD.x) / HEAD.w) * 100}%`,
    top: `${((b.y - HEAD.y) / HEAD.h) * 100}%`,
    width: `${(b.w / HEAD.w) * 100}%`,
    height: `${(b.h / HEAD.h) * 100}%`,
  };
}

export default function Head() {
  const head = useRef<HTMLDivElement>(null);
  const face = useRef<HTMLSpanElement>(null);
  const locks = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    const headEl = head.current!;
    const faceEl = face.current!;
    const stage = headEl.parentElement!;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const goal = { x: 0, y: 0 };
    const now = { x: 0, y: 0 };
    // Each lock keeps its own angle and speed, relative to the head.
    const sway = LOCKS.map(() => ({ angle: 0, speed: 0 }));
    let tilt = 0;
    let last = 0;
    let frame = 0;

    const tick = (ms: number) => {
      frame = requestAnimationFrame(tick);
      const dt = Math.min(0.05, (ms - last) / 1000);
      last = ms;
      if (!headEl.offsetParent) return; // page is hidden

      now.x += (goal.x - now.x) * 0.14;
      now.y += (goal.y - now.y) * 0.14;
      const dx = (now.x * REACH.x * 100) / FEATURES.w;
      const dy =
        (now.y * (now.y < 0 ? REACH.up : REACH.down) * 100) / FEATURES.h;
      faceEl.style.transform = `translate(${dx.toFixed(3)}%, ${dy.toFixed(3)}%)`;

      const nextTilt = now.x * TILT_DEG;
      const turned = nextTilt - tilt;
      tilt = nextTilt;
      headEl.style.transform = `rotate(${tilt.toFixed(3)}deg)`;

      // Hair has weight. When the head turns, each lock stays behind, then a
      // spring pulls it back and it overshoots a little before it settles.
      LOCKS.forEach((lock, i) => {
        const s = sway[i];
        s.angle -= turned * 1.5;
        s.speed += -lock.spring * s.angle * dt;
        s.speed *= Math.pow(0.012, dt);
        s.angle += s.speed * dt;
        s.angle = Math.max(-SWING_DEG, Math.min(SWING_DEG, s.angle));
        // A light breeze keeps the hair alive when the head is still.
        const breeze =
          0.55 * Math.sin(ms / 900 + lock.breeze) +
          0.25 * Math.sin(ms / 370 + lock.breeze * 2);
        const el = locks.current[i];
        if (el) el.style.transform = `rotate(${(s.angle + breeze).toFixed(3)}deg)`;
      });
    };
    const aim = (x: number, y: number) => {
      goal.x = x;
      goal.y = y;
    };
    frame = requestAnimationFrame(tick);

    const onMove = (e: PointerEvent) => {
      const r = stage.getBoundingClientRect();
      const fx = r.left + (CENTER.x / SCENE.w) * r.width;
      const fy = r.top + (CENTER.y / SCENE.h) * r.height;
      // tanh gives a quick response near the face that eases off far away.
      aim(
        Math.tanh((e.clientX - fx) / (window.innerWidth * 0.22)),
        Math.tanh((e.clientY - fy) / (window.innerHeight * 0.22)),
      );
    };
    const onLeave = () => aim(0, 0);

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerdown", onMove, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    window.addEventListener("blur", onLeave);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerdown", onMove);
      document.documentElement.removeEventListener("pointerleave", onLeave);
      window.removeEventListener("blur", onLeave);
    };
  }, []);

  return (
    <>
      {WALL_FILL.map(({ to, from }) => (
        <span
          key={to.x}
          aria-hidden
          className="head-wall"
          style={{ ...place(to), ...crop(from) }}
        />
      ))}
      <div
        ref={head}
        aria-hidden
        className="head"
        style={{
          ...place(HEAD),
          transformOrigin: `${((NECK.x - HEAD.x) / HEAD.w) * 100}% ${
            ((NECK.y - HEAD.y) / HEAD.h) * 100
          }%`,
        }}
      >
        <div
          className="head-part"
          style={{
            ...crop(HEAD),
            maskImage: headShape,
            WebkitMaskImage: headShape,
          }}
        >
          {ERASE.map((b) => (
            <span
              key={b.y}
              className="face-erase"
              style={{
                ...inHead(b),
                ...crop({ ...b, ...CHEEK }),
                clipPath: b.clip,
              }}
            />
          ))}
          <span
            ref={face}
            className="face-move"
            style={{ ...inHead(FEATURES), ...crop(FEATURES) }}
          />
        </div>
        {LOCKS.map((lock, i) => {
          const lockShape = shape(lock.outline);
          return (
            <span
              key={lock.hang.x}
              ref={(el) => {
                locks.current[i] = el;
              }}
              className="head-part"
              style={{
                ...crop(HEAD),
                maskImage: lockShape,
                WebkitMaskImage: lockShape,
                transformOrigin: `${(lock.hang.x / HEAD.w) * 100}% ${
                  (lock.hang.y / HEAD.h) * 100
                }%`,
              }}
            />
          );
        })}
      </div>
    </>
  );
}
