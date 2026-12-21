import type { CSSProperties } from "react";
import { SCENE } from "@/lib/items";

// Wall that is free of the speech bubble and the things on the desk, in
// pixels of the source image. Shadows only show inside this shape.
const WALL = [
  [1412, 0], [1672, 0], [1672, 610], [1470, 610], [1470, 465], [1310, 465],
  [1310, 438], [945, 438], [945, 330], [1062, 232], [1385, 232], [1412, 170],
];
const clip = `polygon(${WALL.map(
  ([x, y]) => `${((x / SCENE.w) * 100).toFixed(2)}% ${((y / SCENE.h) * 100).toFixed(2)}%`,
).join(", ")})`;

// top: where the bird starts, as a share of the scene height.
// drift: how far it climbs (negative) or sinks while crossing.
// size: wingspan as a share of the scene width.
const FLOCK = [
  { top: 30, drift: -1.6, size: 6.2, every: 17, wait: 1.5, flap: 0.34 },
  { top: 36, drift: -1.2, size: 5.0, every: 17, wait: 2.3, flap: 0.3 },
  { top: 27, drift: -2.0, size: 4.4, every: 17, wait: 2.9, flap: 0.27 },
  { top: 12, drift: 1.4, size: 5.6, every: 23, wait: 10, flap: 0.32 },
  { top: 40, drift: -0.6, size: 4.6, every: 29, wait: 15.5, flap: 0.29 },
];

/** Shadows of birds passing the window, crossing the sunlit wall. */
export default function Birds() {
  return (
    <div className="birds" aria-hidden style={{ clipPath: clip }}>
      {FLOCK.map((b, i) => (
        <div
          key={i}
          className="bird-path"
          style={
            {
              top: `${b.top}%`,
              animationDuration: `${b.every}s`,
              animationDelay: `${b.wait}s`,
              "--drift": b.drift,
            } as CSSProperties
          }
        >
          <svg
            viewBox="0 0 100 60"
            className="bird"
            style={
              { width: `${b.size}%`, "--flap": `${b.flap}s` } as CSSProperties
            }
          >
            <path className="bird-wing" d="M52 30 Q34 6 4 16 Q26 20 44 36 Z" />
            <path
              className="bird-wing bird-wing-far"
              d="M50 30 Q66 6 96 16 Q74 20 56 36 Z"
            />
            <ellipse cx="50" cy="33" rx="15" ry="5" />
            <path d="M36 33 L24 37 L36 36 Z" />
            <circle cx="65" cy="31" r="4.5" />
          </svg>
        </div>
      ))}
    </div>
  );
}
