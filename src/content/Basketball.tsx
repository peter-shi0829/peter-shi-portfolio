import { Chips, LinkButton, Section, Shot, Stats } from "@/components/bits";

const SCREENS = [
  {
    img: "/nba/upcoming.jpg",
    label: "Upcoming",
    desc: "Every scheduled game with a projected final score and a win probability bar built from current rotations. Each row carries the tip-off time, the matchup, and how confident the model is, so you can scan a slate in a few seconds. From here you can open player projections for a game or jump straight into editing its lineups.",
  },
  {
    img: "/nba/game-detail.jpg",
    label: "Game Detail",
    desc: "Opening a game gives the full projected box score for both teams, minutes included, down to points, rebounds, assists, steals, blocks, turnovers, and threes. Under every number is an 80% confidence band, and a row of chips grades how much to trust each stat, so points might be high confidence while plus-minus is very low. Preseason games carry a warning that rotations are experimental and the minutes should be read loosely.",
  },
  {
    img: "/nba/custom.jpg",
    label: "Custom Matchup",
    desc: "Build any game that is not on the schedule. Pick two teams, move players between rosters, rule someone out, or drag the minute sliders, and the projection updates as you go. Sitting a starter pushes their minutes and shot volume onto whoever is left, so you can answer what happens if a star misses a game. A neutral-site toggle strips out home-court advantage.",
  },
  {
    img: "/nba/players.jpg",
    label: "Players",
    desc: "The impact ratings underneath every projection, for roughly 400 players. NET is points per 100 possessions a player adds over a league-average one, and VALUE scales that by how much they actually play, which is why VALUE is the default sort. Every column sorts, and you can filter by team, search a name, or set a minimum minutes-per-game threshold.",
  },
  {
    img: "/nba/past-results.jpg",
    label: "Past Results",
    desc: "The scoreboard for the model itself, kept honest against games it never trained on. It logs the win-loss record on called games, average points off the final margin, held-out accuracy across thousands of untrained games, and log loss for how well calibrated the probabilities are. Below that sits every past game with the prediction made before tip-off next to the final score, so a bad call is as visible as a good one.",
  },
];

export default function Basketball() {
  return (
    <>
      <Section kicker="On the court" title="Playing since I was six">
        <div className="split narrow-pic">
          <div>
            <p className="lead">
              I&apos;ve grown up playing basketball since I was six and am an
              avid Grizzlies fan.
            </p>
            <p>
              The game followed me off the court too. Hardwood Labs, below, is
              what happened when I pointed a stats model at the NBA.
            </p>
          </div>
          <Shot
            src="/me/basketball.jpg"
            w={733}
            h={1100}
            alt="Peter playing basketball"
            sizes="(max-width: 700px) 70vw, 300px"
          />
        </div>
      </Section>

      <Section kicker="Machine-learning web app" title="Hardwood Labs">
        <p className="lead">
          An advanced NBA statistics site with a scenario engine. It projects
          game outcomes and full player stat lines, and it does it for matchups
          that have never happened, so you can move a star onto another roster,
          sit someone, or cut their minutes and watch the projection move.
        </p>
        <p>
          The pandas and scikit-learn pipeline trains on 273,000 player-games
          across ten seasons, and the model is scored in public against games
          it never trained on, hitting 64.3% winner accuracy against a 55.0%
          always-pick-home baseline. Every projection ships with a confidence
          range so users know which stats to trust.
        </p>
        <Stats
          items={[
            { n: "273,000", label: "player-games trained on" },
            { n: "10", label: "seasons of data" },
            { n: "64.3%", label: "winner accuracy on unseen games" },
            { n: "55.0%", label: "always-pick-home baseline" },
          ]}
        />
        <Chips items={["Python", "pandas", "scikit-learn", "Next.js", "Tailwind CSS"]} />
        <div className="btn-row">
          <LinkButton href="https://hardwood-lab-coral.vercel.app">
            Open the live site
          </LinkButton>
        </div>
      </Section>

      <Section kicker="Inside Hardwood Labs" title="The screens">
        <div className="screens">
          {SCREENS.map((s) => (
            <article key={s.label} className="screen">
              <Shot
                src={s.img}
                w={1600}
                h={920}
                alt={`Hardwood Labs ${s.label} screen`}
                sizes="(max-width: 800px) 100vw, 560px"
              />
              <div>
                <h3>{s.label}</h3>
                <p>{s.desc}</p>
              </div>
            </article>
          ))}
        </div>
      </Section>
    </>
  );
}
