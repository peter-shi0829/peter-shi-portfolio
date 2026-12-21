import { Section, Shot } from "@/components/bits";

const DETAILS = [
  { k: "Majors", v: "Information Systems and Business Analytics" },
  { k: "Minor", v: "Mathematics" },
  { k: "GPA", v: "3.90 / 4.00" },
];
const HONORS = [
  "Hutton Honors College",
  "Kelley Honors Program",
  "Dean's Scholarship",
  "Vanguard Scholarship",
  "Kelley Consulting Workshop (1 of 31 selected)",
];
const CLUBS = [
  { name: "812 Consulting", role: "Project Manager" },
  { name: "Asian American Association", role: "Treasurer" },
  { name: "Alpha Kappa Psi", role: "Member" },
];

export default function School() {
  return (
    <>
      <Section kicker="2024 to 2028" title="Kelley School of Business">
        <div className="split">
          <div>
            <p className="lead">
              Bachelor of Science in Business at Indiana University in
              Bloomington, Indiana.
            </p>
            <dl className="facts">
              {DETAILS.map((d) => (
                <div key={d.k}>
                  <dt>{d.k}</dt>
                  <dd>{d.v}</dd>
                </div>
              ))}
            </dl>
          </div>
          <Shot
            src="/school/iu.jpg"
            w={1100}
            h={733}
            alt="Indiana University national championship celebration"
          />
        </div>
      </Section>

      <div className="cards two">
        <Section title="Honors and awards">
          <ul className="rows">
            {HONORS.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </Section>
        <Section title="Clubs and organizations">
          <ul className="rows">
            {CLUBS.map((c) => (
              <li key={c.name}>
                <span>{c.name}</span>
                <span className="tag">{c.role}</span>
              </li>
            ))}
          </ul>
        </Section>
      </div>
    </>
  );
}
