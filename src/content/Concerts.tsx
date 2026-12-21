import { Chips, LinkButton, Section, Shot, Stats } from "@/components/bits";

const STORY = [
  {
    step: "01",
    title: "Getting into concerts",
    text: "My friends got me into concerts. It started in college, and I was hooked. I liked going to concerts and festivals, big ones, small ones, whatever was on that weekend.",
  },
  {
    step: "02",
    title: "Wanting to share it",
    text: "Every show left me with two itches. Figure out where it ranked against everything else I'd seen, and tell my friends about it. There was no good place for either. Photos sat in my camera roll and the rankings lived in my head.",
  },
  {
    step: "03",
    title: "Building Jump",
    text: "Turns out everyone felt the same. When I asked around, my friends all had a mental list of their best shows and no way to compare it with anyone else's. So I built Jump.",
  },
];

const HOW = [
  {
    img: "/jump/add.jpg",
    alt: "Rating a Role Model show: Liked, Fine or Disliked, with notes and photos below",
    title: "Add a show, rate it, post it",
    text: "Search the artist, pick the date, and say whether you liked it, thought it was fine, or didn't. A few quick head-to-heads against shows you've already rated put it in its place. Add photos and a note if you want. It goes out to your friends as a post.",
  },
  {
    img: "/jump/feed.jpg",
    alt: "The feed, showing a friend's rated post from Lollapalooza with a photo and notes",
    title: "See what your friends thought",
    text: "The feed is every show your friends have rated, newest first, with their photos and notes. Flip to Everyone to see public profiles too. Like it, comment on it, or tap through to the show and rate it yourself.",
  },
  {
    img: "/jump/ratings.jpg",
    alt: "My ranking: five shows listed in order with scores from 10.0 down to 6.9",
    title: "Your whole concert history, in order",
    text: "Your profile holds every show you've been to, ranked. Each one gets a score out of ten from where it landed against the rest, so the list is always honest about which night was the best. Rerank any time. The scores move with it.",
  },
  {
    img: "/jump/explore.jpg",
    alt: "Explore, showing upcoming shows near Bloomington grouped by genre",
    title: "Find the next one",
    text: "Explore shows what's coming up near you, filtered by city, genre and price, and leans toward the kind of shows you've rated well. Mark a show as want to go, and preview the likely setlist before you buy.",
  },
];

export default function Concerts() {
  return (
    <>
      <Section kicker="In the crowd" title="How I got here">
        <div className="split">
          <ol className="story">
            {STORY.map((s) => (
              <li key={s.step}>
                <span className="step">{s.step}</span>
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                </div>
              </li>
            ))}
          </ol>
          <div className="stack">
            <Shot
              src="/jump/friends.jpg"
              w={788}
              h={1400}
              alt="Peter and friends at a festival, mid-afternoon, drinks in hand"
              sizes="(max-width: 700px) 60vw, 240px"
            />
            <Shot
              src="/jump/stage.jpg"
              w={1050}
              h={1400}
              alt="A festival stage at night under blue lasers, seen from the crowd"
              sizes="(max-width: 700px) 60vw, 240px"
            />
          </div>
        </div>
      </Section>

      <Section kicker="Social concert-rating iOS app" title="Jump">
        <p className="lead">
          A social iOS app for rating the concerts you have been to, in the
          spirit of Beli for food.
        </p>
        <p>
          You log a show, rank it into a personal 0 to 10 list through quick
          head-to-head comparisons, post photos, follow friends, and find
          upcoming shows through a personalized explore feed powered by the
          Ticketmaster and Setlist.fm APIs. New users get a guided tour on
          first login to drive activation, and the product has been iterated
          with 100 beta testers through structured trials across 30+ builds.
        </p>
        <Stats
          items={[
            { n: "100", label: "beta testers" },
            { n: "30+", label: "builds shipped" },
            { n: "0 to 10", label: "ranking from head-to-heads" },
          ]}
        />
        <Chips
          items={["React Native", "Expo", "Supabase", "Ticketmaster API", "Setlist.fm API"]}
        />
        <div className="btn-row">
          <LinkButton href="https://apps.apple.com/app/id6792026517">
            Get it on the App Store
          </LinkButton>
          <LinkButton href="https://jumpapp.app">Visit jumpapp.app</LinkButton>
        </div>
      </Section>

      <Section kicker="Four screens, no homework" title="How it works">
        <div className="phones">
          {HOW.map((s) => (
            <article key={s.title} className="phone">
              <Shot
                src={s.img}
                w={598}
                h={1300}
                alt={s.alt}
                sizes="(max-width: 700px) 60vw, 220px"
              />
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
