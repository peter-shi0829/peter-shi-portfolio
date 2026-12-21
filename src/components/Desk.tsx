"use client";

import { useLayoutEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { ITEMS, SCENE, crop, grow, place, type Box } from "@/lib/items";
import Birds from "@/components/Birds";
import Bubble from "@/components/Bubble";
import Flag from "@/components/Flag";
import Head from "@/components/Head";

const ZOOM_MS = 900;
const RETURN_KEY = "desk-return";

/** Transform that brings `target` to the middle of the screen, filling most of it. */
function zoomOnto(stage: HTMLElement, target: HTMLElement) {
  const s = stage.getBoundingClientRect();
  const t = target.getBoundingClientRect();
  const cx = t.left + t.width / 2;
  const cy = t.top + t.height / 2;
  const scale = Math.min(
    6,
    0.8 * Math.min(window.innerWidth / t.width, window.innerHeight / t.height),
  );
  stage.style.transformOrigin = `${cx - s.left}px ${cy - s.top}px`;
  stage.style.transform = `translate(${window.innerWidth / 2 - cx}px, ${
    window.innerHeight / 2 - cy
  }px) scale(${scale})`;
}

/** A square of the scene around an item, for its thumbnail in the phone menu. */
function thumb(b: Box): Box {
  const side = Math.min(SCENE.h, Math.max(b.w, b.h) * 1.08);
  return {
    x: Math.min(SCENE.w - side, Math.max(0, b.x + b.w / 2 - side / 2)),
    y: Math.min(SCENE.h - side, Math.max(0, b.y + b.h / 2 - side / 2)),
    w: side,
    h: side,
  };
}

export default function Desk() {
  const router = useRouter();
  const viewport = useRef<HTMLDivElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const veil = useRef<HTMLDivElement>(null);
  const busy = useRef(false);
  const centered = useRef(false);

  useLayoutEffect(() => {
    const vp = viewport.current!;
    const st = stage.current!;
    const ve = veil.current!;

    // Next keeps this page alive while an item page is open, so it can come
    // back still zoomed in. Always start from a clean, unzoomed scene.
    const reset = () => {
      // "none" cancels a zoom that is still running. An empty value would not.
      st.style.transition = "none";
      st.style.transform = "";
      void st.offsetWidth;
      ve.style.transition = "";
      ve.style.opacity = "";
      delete vp.dataset.zooming;
      busy.current = false;
    };
    reset();

    // On narrow screens the scene is wider than the window. Start in the middle.
    if (!centered.current) {
      vp.scrollLeft = (vp.scrollWidth - vp.clientWidth) / 2;
      centered.current = true;
    }

    // Coming back from an item page, start zoomed on that item and pull out.
    let from: string | null = null;
    try {
      from = sessionStorage.getItem(RETURN_KEY);
    } catch {}
    const forget = () => {
      try {
        sessionStorage.removeItem(RETURN_KEY);
      } catch {}
    };
    const target = from
      ? st.querySelector<HTMLElement>(`[data-slug="${from}"]`)
      : null;
    if (!target || matchMedia("(prefers-reduced-motion: reduce)").matches) {
      forget();
      return;
    }

    vp.dataset.zooming = "true";
    zoomOnto(st, target);
    ve.style.opacity = "1";
    void st.offsetWidth; // commit the zoomed state before animating out
    st.style.transition = `transform ${ZOOM_MS}ms cubic-bezier(0.2, 0.7, 0.2, 1)`;
    st.style.transform = "none";
    ve.style.transition = "opacity 400ms ease";
    ve.style.opacity = "0";
    const done = setTimeout(() => {
      reset();
      forget();
    }, ZOOM_MS);
    return () => clearTimeout(done);
  }, []);

  function open(slug: string, target: HTMLElement) {
    if (busy.current) return;
    busy.current = true;
    try {
      sessionStorage.setItem(RETURN_KEY, slug);
    } catch {}
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) {
      router.push(`/${slug}`);
      return;
    }
    const st = stage.current!;
    const ve = veil.current!;
    viewport.current!.dataset.zooming = "true";
    st.style.transition = `transform ${ZOOM_MS}ms cubic-bezier(0.6, 0, 0.2, 1)`;
    zoomOnto(st, target);
    ve.style.transition = `opacity 350ms ease ${ZOOM_MS - 350}ms`;
    ve.style.opacity = "1";
    setTimeout(() => router.push(`/${slug}`), ZOOM_MS);
  }

  return (
    <div ref={viewport} className="desk-viewport">
      <div ref={stage} className="desk-stage">
        {/* One plain image so the hover patches reuse the same download. */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src="/desk.jpg"
          alt="Peter as a blocky character in a suit sits at a wooden desk. A speech bubble says: In this town, everything is about me. Click on the items on my desk to learn more."
          className="desk-image"
          draggable={false}
        />
        <Bubble />
        <Birds />
        <Flag />
        <Head />
        {ITEMS.map((item) => {
          const focus = grow(item.focus ?? item.hit, 0.18);
          const tag = item.tag ?? {
            x: item.hit.x + item.hit.w / 2,
            y: item.hit.y,
          };
          return (
            <div key={item.slug}>
              <button
                type="button"
                className="desk-hit"
                data-slug={item.slug}
                style={{ ...place(item.hit), clipPath: item.clip }}
                aria-label={`${item.label}. Open page.`}
                onPointerEnter={() => router.prefetch(`/${item.slug}`)}
                onClick={(e) => open(item.slug, e.currentTarget)}
              />
              {item.lift === false ? (
                <span aria-hidden />
              ) : (
                <span
                  aria-hidden
                  className="desk-patch"
                  style={{ ...place(focus), ...crop(focus) }}
                />
              )}
              <span
                aria-hidden
                className="desk-tag"
                style={{
                  left: `${(tag.x / SCENE.w) * 100}%`,
                  top: `${(tag.y / SCENE.h) * 100}%`,
                }}
              >
                {item.label}
              </span>
            </div>
          );
        })}
      </div>
      {/* Upright phones show the whole scene small, so the items get a list of
          big buttons underneath. Hidden everywhere else. */}
      <nav className="desk-menu" aria-label="Items on the desk">
        <p className="desk-menu-hint">Tap an item to learn more</p>
        <ul>
          {ITEMS.map((item) => (
            <li key={item.slug}>
              <button
                type="button"
                onClick={() => {
                  const target = stage.current?.querySelector<HTMLElement>(
                    `[data-slug="${item.slug}"]`,
                  );
                  if (target) open(item.slug, target);
                }}
              >
                <span
                  aria-hidden
                  className="desk-menu-thumb"
                  style={crop(thumb(item.photo ?? item.hit))}
                />
                <span className="desk-menu-text">
                  <strong>{item.title}</strong>
                  <span>{item.eyebrow}</span>
                </span>
                <span aria-hidden className="desk-menu-arrow">
                  →
                </span>
              </button>
            </li>
          ))}
        </ul>
      </nav>
      <div ref={veil} className="desk-veil" aria-hidden />
    </div>
  );
}
