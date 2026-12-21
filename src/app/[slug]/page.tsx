import type { Metadata } from "next";
import { Suspense } from "react";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ITEMS, crop, grow } from "@/lib/items";
import About from "@/content/About";
import Basketball from "@/content/Basketball";
import Concerts from "@/content/Concerts";
import Experience from "@/content/Experience";
import School from "@/content/School";

const CONTENT: Record<string, () => React.ReactNode> = {
  school: School,
  basketball: Basketball,
  concerts: Concerts,
  about: About,
  experience: Experience,
};

type Props = { params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return ITEMS.map(({ slug }) => ({ slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  return { title: ITEMS.find((i) => i.slug === slug)?.title };
}

export default function ItemPage({ params }: Props) {
  return (
    <Suspense fallback={<main className="item-page" />}>
      <Item params={params} />
    </Suspense>
  );
}

async function Item({ params }: Props) {
  const { slug } = await params;
  const item = ITEMS.find((i) => i.slug === slug);
  if (!item) notFound();

  const focus = item.photo ?? grow(item.focus ?? item.hit, 0.12);
  const Content = CONTENT[item.slug];

  return (
    <main className="item-page">
      <Link href="/" className="item-back">
        <span aria-hidden>←</span> Back to the desk
      </Link>
      <div className="item-body">
        <div
          className="item-photo"
          role="img"
          aria-label={`${item.label} from the desk`}
          style={{ ...crop(focus), aspectRatio: `${focus.w} / ${focus.h}` }}
        />
        <div className="item-text">
          <p className="item-eyebrow">{item.eyebrow}</p>
          <h1>{item.title}</h1>
          <p>{item.blurb}</p>
        </div>
      </div>
      {Content && (
        <div className="item-sections">
          <Content />
        </div>
      )}
      <nav className="item-more" aria-label="More from the desk">
        <p className="kicker">More from the desk</p>
        <ul className="chips">
          {ITEMS.filter((i) => i.slug !== item.slug).map((i) => (
            <li key={i.slug}>
              <Link href={`/${i.slug}`}>{i.title}</Link>
            </li>
          ))}
        </ul>
      </nav>
    </main>
  );
}
