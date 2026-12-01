import { site } from "../../config/site.config";
import { Button } from "../common/Button";
import { Section } from "../common/Section";
import { AboutIllustration } from "../illustrations/AboutIllustration";

const interests = [
  { label: "Full-stack development", bg: "bg-lavender" },
  { label: "Data analytics", bg: "bg-mint" },
  { label: "System integrations", bg: "bg-peach" },
  { label: "Automation", bg: "bg-pink" },
  { label: "Intelligent applications", bg: "bg-sky" },
];

export function About() {
  return (
    <Section id="about" labelledBy="about-title">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <div className="lift">
          <AboutIllustration />
        </div>
        <div>
          <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.16em] text-brand">About</p>
          <h2 id="about-title" className="text-3xl sm:text-4xl">
            Hey, I&apos;m Santhosh, an engineer who enjoys building useful software.
          </h2>
          <div className="mt-5 space-y-4 text-base sm:text-lg">
            <p>
              I like exploring how technology can solve everyday business challenges. I enjoy learning by building,
              experimenting with new technologies, and turning ideas into practical applications.
            </p>
            <p>
              Right now I&apos;m expanding my knowledge of AI-powered software, Agentic AI, and modern application
              architecture. That is why the Developer Lab exists: I would rather show you something that works.
            </p>
          </div>

          <h3 className="mt-7 text-sm font-extrabold uppercase tracking-wider text-ink">Interests</h3>
          <ul className="mt-3 flex flex-wrap gap-2">
            {interests.map((i) => (
              <li key={i.label} className={`rounded-full px-3.5 py-1.5 text-sm font-bold text-ink ${i.bg}`}>
                {i.label}
              </li>
            ))}
          </ul>

          <dl className="mt-7 grid gap-5 sm:grid-cols-2">
            <div className="rounded-card bg-warm p-5">
              <dt className="text-xs font-extrabold uppercase tracking-wider text-ink">Education</dt>
              <dd className="mt-1 text-sm">
                <strong className="text-ink">{site.education.degree}</strong>
                <br />
                {site.education.institution}
                <br />
                {site.education.years}
              </dd>
            </div>
            <div className="rounded-card bg-warm p-5">
              <dt className="text-xs font-extrabold uppercase tracking-wider text-ink">Languages</dt>
              <dd className="mt-1 text-sm">{site.languages.join(", ")}</dd>
              <dt className="mt-3 text-xs font-extrabold uppercase tracking-wider text-ink">Based in</dt>
              <dd className="mt-1 text-sm">{site.location}</dd>
            </div>
          </dl>

          <p className="mt-6 text-sm">
            <strong className="text-ink">How I work: </strong>
            understand the problem first, agree the scope, build in small steps, test, and explain clearly.
          </p>
          {site.resumeUrl && (
            <div className="mt-5">
              <Button href={site.resumeUrl} variant="secondary">
                Download resume
              </Button>
            </div>
          )}
        </div>
      </div>
    </Section>
  );
}
