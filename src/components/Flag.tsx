"use client";

import { useEffect, useRef } from "react";
import { place, type Box } from "@/lib/items";

// All numbers are in pixels of the source image.

// The canvas sits over the flag cloth, to the right of the pole.
const AREA: Box = { x: 146, y: 150, w: 298, h: 372 };
// Top and bottom edges of the cloth as straight lines.
const topEdge = (x: number) => 175 + (x - 143) * (97 / 295);
const bottomEdge = (x: number) => 458 + (x - 140) * (30 / 298);
// Biggest up and down travel at the free end of the cloth.
const SWING = 7;

/**
 * Redraws the flag every frame, one pixel column at a time. Each column
 * rides a wave that grows from nothing at the pole to full at the free end.
 * Every column brings a margin of wall with it, so the still flag in the
 * picture underneath stays covered.
 */
export default function Flag() {
  const canvas = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const el = canvas.current!;
    const ctx = el.getContext("2d");
    if (!ctx || matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // Hovering the flag kicks up a gust.
    const hit = el.parentElement?.querySelector('[data-slug="school"]');
    let gustGoal = 0;
    let gust = 0;
    const gustOn = () => (gustGoal = 1);
    const gustOff = () => (gustGoal = 0);
    hit?.addEventListener("pointerenter", gustOn);
    hit?.addEventListener("pointerleave", gustOff);
    hit?.addEventListener("focus", gustOn);
    hit?.addEventListener("blur", gustOff);

    const img = new Image();
    let frame = 0;
    let phase = 0;
    let last = 0;

    const draw = (ms: number) => {
      frame = requestAnimationFrame(draw);
      const dt = Math.min(0.05, (ms - last) / 1000);
      last = ms;
      if (!el.offsetParent) return; // page is hidden
      gust += (gustGoal - gust) * 0.06;
      phase += dt * (4 + gust * 3.5);
      const t = ms / 1000;
      const strength = (0.72 + 0.28 * Math.sin(t * 0.7)) * (1 + gust * 0.6);

      ctx.clearRect(0, 0, AREA.w, AREA.h);
      for (let i = 0; i < AREA.w; i++) {
        const x = AREA.x + i;
        const u = i / AREA.w;
        const amp = SWING * Math.pow(u, 1.3) * strength;
        const wave = u * 9.4 - phase;
        const dy =
          amp * Math.sin(wave) + amp * 0.3 * Math.sin(wave * 2.3 + t * 1.1);
        const margin = amp * 1.3 + 6;
        const top = topEdge(x);
        const height = bottomEdge(x) - top;
        ctx.drawImage(
          img,
          x,
          top - margin,
          1,
          height + margin * 2,
          i,
          top - margin - AREA.y + dy,
          1,
          height + margin * 2,
        );
        // Light the side of each ripple that faces up, shade the other.
        const slope = Math.cos(wave) * u * strength;
        ctx.fillStyle =
          slope > 0
            ? `rgba(255,235,215,${(slope * 0.13).toFixed(3)})`
            : `rgba(40,0,10,${(-slope * 0.2).toFixed(3)})`;
        ctx.fillRect(i, top + 4 - AREA.y + dy, 1, height - 8);
      }
    };

    img.onload = () => (frame = requestAnimationFrame(draw));
    img.src = "/desk.jpg";

    return () => {
      cancelAnimationFrame(frame);
      img.onload = null;
      hit?.removeEventListener("pointerenter", gustOn);
      hit?.removeEventListener("pointerleave", gustOff);
      hit?.removeEventListener("focus", gustOn);
      hit?.removeEventListener("blur", gustOff);
    };
  }, []);

  return (
    <canvas
      ref={canvas}
      aria-hidden
      className="flag"
      width={AREA.w}
      height={AREA.h}
      style={place(AREA)}
    />
  );
}
