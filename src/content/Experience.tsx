import Image from "next/image";
import { Bullets, Section } from "@/components/bits";

type Entry = {
  co: string;
  logo?: string;
  note?: string;
  role: string;
  dates: string;
  place: string;
  points: string[];
};

const ROLES: Entry[] = [
  {
    co: "Mastercard",
    logo: "/logos/mastercard.png",
    role: "Product Management Intern",
    dates: "June 2026 - August 2026",
    place: "St. Louis, MO",
    points: [
      "Deployed an AI customer support agent with 500+ monthly users in Copilot Studio, cutting response time in half.",
      "Built a Jira capacity-analysis tool to fix sprint overcommitment, lifting sprint completion from 68% to 87%.",
      "Assisted the rollout of Mastercard's services customization portal to 700 banks by building a dashboard that flags lagging accounts early, then creating an implementation roadmap with Customer Success to reach 60% adoption within six months.",
    ],
  },
  {
    co: "Hemut",
    logo: "/logos/hemut.png",
    note: "Y Combinator X25",
    role: "Product Lead",
    dates: "July 2025 - April 2026",
    place: "Los Angeles, CA",
    points: [
      "Owned product strategy for a $1.2M ARR startup building transportation management systems (TMS) for trucking carriers.",
      "Led 6 engineers to ship a minimum viable product of the TMS in 6 weeks, securing $750k in client investment.",
      "Created a sales dashboard that showed 60% of deals died at the security deposit, then built a digital wallet feature that bypassed the deposit and raised sales conversion 32%.",
    ],
  },
  {
    co: "Epic Pivot",
    logo: "/logos/epicpivot.png",
    role: "Product Analyst Intern",
    dates: "June 2025 - August 2025",
    place: "Memphis, TN",
    points: [
      "Executed market research on 2 consulting projects, including a banking app redesign and a packaging go-to-market strategy.",
      "Led UX research with 30 credit union app users in Dovetail, surfacing the pain points that shaped a full redesign.",
      "Directed a mobile app redesign in Figma from that research, reaching 95% satisfaction in a 200-customer pilot.",
      "Built a P&L model projecting $150M in additional profit to guide the packaging client's expansion into CPG.",
    ],
  },
];

const LEADERSHIP: Entry[] = [
  {
    co: "812 Consulting",
    role: "Project Manager",
    dates: "September 2024 - Present",
    place: "Bloomington, IN",
    points: [
      "Led a team of 4 analysts on a 12-week engagement with a $460M professional sports and entertainment company.",
      "Developed press outreach targeting reporters in 4 high-priority audience segments, reaching a 5M+ potential audience.",
      "Designed and pitched 3 low-cost patches, leading the client to invest $10k to bring one to market.",
    ],
  },
  {
    co: "Asian American Association",
    role: "Treasurer",
    dates: "August 2025 - May 2026",
    place: "Bloomington, IN",
    points: [
      "Tripled the funds of a 600-member club through TicketSpice ticket sales and membership dues verification.",
      "Collaborated with Union Board to manage a $5k budget for a multi-college cultural event with 1,200+ attendees.",
      "Hosted the annual holiday event, acting on past feedback to sell $26k in tickets.",
    ],
  },
];

const SKILLS = [
  {
    k: "Languages and data",
    v: "Python (pandas, scikit-learn), SQL, TypeScript, JavaScript, Java, React, Node.js, HTML/CSS",
  },
  {
    k: "Product",
    v: "Roadmapping, Prioritization, User Stories, A/B Testing, User Research, Competitive Analysis, Agile, Scrum",
  },
  {
    k: "AI and ML",
    v: "Model Training and Evaluation, Data Pipelines, LLM Agents, Responsible AI, Copilot Studio, Claude Code",
  },
  {
    k: "Tools and platforms",
    v: "Jira, Figma, Dovetail, Miro, Lucidchart, GitHub, Power BI, Supabase/Postgres, Microsoft Suite",
  },
];

function Job({ entry: e }: { entry: Entry }) {
  return (
    <article className="job">
      <header>
        {e.logo && (
          <Image src={e.logo} width={56} height={56} alt={`${e.co} logo`} className="logo" />
        )}
        <div>
          <h3>{e.co}</h3>
          {e.note && <p className="tag">{e.note}</p>}
          <p className="role">{e.role}</p>
          <p className="when">
            {e.dates} · {e.place}
          </p>
        </div>
      </header>
      <Bullets items={e.points} />
    </article>
  );
}

export default function Experience() {
  return (
    <>
      <Section kicker="Where I've worked" title="Roles">
        <div className="jobs">
          {ROLES.map((e) => (
            <Job key={e.co} entry={e} />
          ))}
        </div>
      </Section>

      <Section kicker="On campus" title="Leadership and involvement">
        <div className="jobs">
          {LEADERSHIP.map((e) => (
            <Job key={e.co} entry={e} />
          ))}
        </div>
      </Section>

      <Section kicker="What I work with" title="Skills">
        <dl className="facts wide">
          {SKILLS.map((s) => (
            <div key={s.k}>
              <dt>{s.k}</dt>
              <dd>{s.v}</dd>
            </div>
          ))}
        </dl>
      </Section>
    </>
  );
}
