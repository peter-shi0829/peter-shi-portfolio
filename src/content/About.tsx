import Link from "next/link";
import { LinkButton, Section, Shot } from "@/components/bits";

export default function About() {
  return (
    <>
      <Section kicker="Product manager and builder" title="Hi, I'm Peter">
        <div className="split narrow-pic">
          <div>
            <p className="lead">
              Hi! My name is Peter and I am a junior studying Information
              Systems and Business Analytics at the Kelley School of Business
              with a minor in Mathematics.
            </p>
            <p>
              I am passionate about customer centric product work and love
              tackling unique problems with innovative solutions. I&apos;ve
              been able to do this through product roles at Mastercard, a Y
              Combinator startup, and clubs at IU. Super excited to see what is
              next in store.
            </p>
            <p>
              Outside school, I&apos;ve grown up playing basketball since I was
              six and am an avid Grizzlies fan. I&apos;ve also gotten into
              rating films and restaurants through apps Letterboxd and Beli
              which prompted me to build my own rating app in
              &ldquo;Jump&rdquo; for another hobby of mine: going to concerts.
            </p>
          </div>
          <Shot
            src="/me/portrait.jpg"
            w={1052}
            h={1100}
            alt="Peter Shi"
            sizes="(max-width: 700px) 70vw, 300px"
          />
        </div>
      </Section>

      <Section kicker="Around the desk" title="The short version">
        <div className="split narrow-pic flip">
          <Shot
            src="/me/eating.jpg"
            w={825}
            h={1100}
            alt="Peter out at a meal"
            sizes="(max-width: 700px) 70vw, 300px"
          />
          <ul className="rows links">
            <li>
              <Link href="/school">School</Link>
              <span className="tag">Kelley School of Business, 2024 to 2028</span>
            </li>
            <li>
              <Link href="/experience">Work</Link>
              <span className="tag">Mastercard, Hemut, Epic Pivot</span>
            </li>
            <li>
              <Link href="/basketball">Basketball</Link>
              <span className="tag">Playing since six, and Hardwood Labs</span>
            </li>
            <li>
              <Link href="/concerts">Concerts</Link>
              <span className="tag">Going to shows, and building Jump</span>
            </li>
          </ul>
        </div>
      </Section>

      <Section kicker="Say hi" title="Get in touch">
        <p className="lead">I am happy to chat, so feel free to reach out.</p>
        <div className="btn-row">
          <LinkButton href="mailto:peteshi@iu.edu">peteshi@iu.edu</LinkButton>
          <LinkButton href="https://www.linkedin.com/in/peter-shi/">LinkedIn</LinkButton>
          <LinkButton href="https://github.com/peter-shi0829">GitHub</LinkButton>
        </div>
      </Section>
    </>
  );
}
