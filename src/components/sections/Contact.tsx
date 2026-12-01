import { mailtoInquiry, site, socials } from "../../config/site.config";
import { Button } from "../common/Button";
import { Section } from "../common/Section";

export function Contact() {
  const links = [socials.github, socials.linkedin].filter((s) => s.visible);
  return (
    <Section id="contact" tone="warm" labelledBy="contact-title">
      <div className="rounded-card bg-brand p-8 text-white sm:p-12 lg:p-16">
        <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.16em] text-lavender">Contact</p>
        <h2 id="contact-title" className="max-w-3xl text-4xl !text-white sm:text-5xl">
          Have an idea? Let&apos;s build it.
        </h2>
        <p className="mt-5 max-w-2xl text-base text-lavender sm:text-lg">
          Whether you need a website, business application, dashboard, automation tool, or an AI prototype, let&apos;s
          discuss your requirements and find the right approach.
        </p>
        <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
          <Button href="#lab/planner" variant="inverse">
            Start a Project
          </Button>
          <Button href={mailtoInquiry} variant="inverse">
            Email Me
          </Button>
          {socials.fiverr.visible && (
            <Button href={socials.fiverr.href} variant="inverse">
              Hire Me on Fiverr
            </Button>
          )}
        </div>
        <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2 text-sm font-bold" aria-label="Profiles">
          <li>
            <a href={`mailto:${site.email}`} className="underline decoration-2 underline-offset-4 hover:text-lavender">
              {site.email}
            </a>
          </li>
          {links.map((s) => (
            <li key={s.label}>
              <a href={s.href} target="_blank" rel="noopener noreferrer" className="underline decoration-2 underline-offset-4 hover:text-lavender">
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}
