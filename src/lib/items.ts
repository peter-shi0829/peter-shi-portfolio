// Every measurement below is in pixels of the source image (public/desk.jpg).
export const SCENE = { w: 1672, h: 941 };

export type Box = { x: number; y: number; w: number; h: number };

export type DeskItem = {
  slug: string;
  /** Short name shown on hover. */
  label: string;
  /** Small line above the page title. */
  eyebrow: string;
  title: string;
  blurb: string;
  /** Clickable area. */
  hit: Box;
  /** Area that lifts on hover. Defaults to hit. */
  focus?: Box;
  /** Set to false when the item has its own hover effect. */
  lift?: false;
  /** Exact area shown on the detail page. Defaults to a little more than focus. */
  photo?: Box;
  /** Where the hover label sits. Defaults to the top middle of hit. */
  tag?: { x: number; y: number };
  /** Optional CSS clip-path for an irregular clickable area. */
  clip?: string;
};

export const ITEMS: DeskItem[] = [
  {
    slug: "school",
    label: "School",
    title: "Indiana University",
    eyebrow: "Education",
    blurb: "Kelley School of Business, class of 2028, in Bloomington, Indiana.",
    hit: { x: 25, y: 130, w: 420, h: 612 },
    // The flag waves on its own and blows harder on hover. See Flag.tsx.
    lift: false,
    photo: { x: 150, y: 215, w: 300, h: 280 },
    tag: { x: 150, y: 128 },
    // Flag cloth on top, then only the pole and base below it.
    clip: "polygon(0 0, 100% 0, 100% 60%, 46% 60%, 46% 100%, 0 100%)",
  },
  {
    slug: "basketball",
    label: "Basketball",
    title: "Basketball",
    eyebrow: "On and off the court",
    blurb: "I have played since I was six. Now I also build models that predict the game.",
    hit: { x: 244, y: 512, w: 240, h: 240 },
    clip: "circle(50%)",
  },
  {
    slug: "concerts",
    label: "Concerts",
    title: "Concerts",
    eyebrow: "Concerts and Jump",
    blurb: "My friends got me into concerts. Then I built an app to rank them.",
    hit: { x: 1025, y: 450, w: 278, h: 292 },
  },
  {
    slug: "about",
    label: "About me",
    title: "About me",
    eyebrow: "Peter Shi",
    blurb: "Product manager and builder, studying at the Kelley School of Business.",
    hit: { x: 1306, y: 478, w: 156, h: 268 },
  },
  {
    slug: "experience",
    label: "Experience",
    title: "Experience",
    eyebrow: "Work",
    blurb: "Product roles at Mastercard, a Y Combinator startup, and Epic Pivot.",
    hit: { x: 1466, y: 622, w: 188, h: 124 },
  },
];

const pct = (n: number) => `${n.toFixed(3)}%`;

/** Position a box over the scene using percentages, so it tracks any size. */
export function place(b: Box) {
  return {
    left: pct((b.x / SCENE.w) * 100),
    top: pct((b.y / SCENE.h) * 100),
    width: pct((b.w / SCENE.w) * 100),
    height: pct((b.h / SCENE.h) * 100),
  };
}

/** Background styles that show exactly this box of the scene image. */
export function crop(b: Box) {
  return {
    backgroundImage: "url(/desk.jpg)",
    backgroundSize: `${pct((SCENE.w / b.w) * 100)} ${pct((SCENE.h / b.h) * 100)}`,
    backgroundPosition: `${pct((b.x / (SCENE.w - b.w)) * 100)} ${pct((b.y / (SCENE.h - b.h)) * 100)}`,
  };
}

/** Grow a box by a fraction on every side, kept inside the scene. */
export function grow(b: Box, by: number): Box {
  const x = Math.max(0, b.x - b.w * by);
  const y = Math.max(0, b.y - b.h * by);
  return {
    x,
    y,
    w: Math.min(SCENE.w, b.x + b.w * (1 + by)) - x,
    h: Math.min(SCENE.h, b.y + b.h * (1 + by)) - y,
  };
}
