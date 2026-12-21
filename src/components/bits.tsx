import Image from "next/image";
import type { ReactNode } from "react";

/** A titled block on an item page. */
export function Section({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="sec">
      {kicker && <p className="kicker">{kicker}</p>}
      <h2>{title}</h2>
      {children}
    </section>
  );
}

export function Chips({ items }: { items: string[] }) {
  return (
    <ul className="chips">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

export function Bullets({ items }: { items: string[] }) {
  return (
    <ul className="bullets">
      {items.map((t) => (
        <li key={t}>{t}</li>
      ))}
    </ul>
  );
}

/** A framed picture with an optional caption. */
export function Shot({
  src,
  w,
  h,
  alt,
  caption,
  sizes = "(max-width: 700px) 100vw, 480px",
}: {
  src: string;
  w: number;
  h: number;
  alt: string;
  caption?: string;
  sizes?: string;
}) {
  return (
    <figure className="shot">
      <Image src={src} width={w} height={h} alt={alt} sizes={sizes} />
      {caption && <figcaption>{caption}</figcaption>}
    </figure>
  );
}

/** Big numbers in a row. */
export function Stats({ items }: { items: { n: string; label: string }[] }) {
  return (
    <dl className="stats">
      {items.map((s) => (
        <div key={s.label}>
          <dt>{s.n}</dt>
          <dd>{s.label}</dd>
        </div>
      ))}
    </dl>
  );
}

export function LinkButton({ href, children }: { href: string; children: ReactNode }) {
  const outside = href.startsWith("http");
  return (
    <a
      className="btn"
      href={href}
      {...(outside ? { target: "_blank", rel: "noopener noreferrer" } : {})}
    >
      {children}
      {outside && <span aria-hidden> ↗</span>}
    </a>
  );
}
