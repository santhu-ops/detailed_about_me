import { site, socials } from "../../config/site.config";
import { externalProps } from "../../lib/utils";
import { Button } from "../common/Button";
import { HeroIllustration } from "../illustrations/HeroIllustration";

export function Hero() {
  const links = [socials.github, socials.linkedin].filter((s) => s.visible);
  return (
    <section id="home" aria-labelledby="hero-title" className="bg-page py-12 sm:py-16 lg:py-16">
      <div className="mx-auto grid w-full max-w-[1240px] items-center gap-10 px-5 sm:px-8 lg:grid-cols-[1.05fr_1fr] lg:gap-12">
        <div>
          <p className="mb-5 inline-block rounded-full bg-lavender px-4 py-1.5 text-xs font-extrabold uppercase tracking-[0.14em] text-brand-deep">
            {site.role}
          </p>
          <p className="mb-2 text-xl font-extrabold text-ink sm:text-2xl">Hey, I&apos;m {site.firstName}.</p>
          <h1 id="hero-title" className="text-[2.4rem] leading-[1.06] sm:text-5xl lg:text-[3.4rem]">
            I build software that <span className="text-brand">makes business easier.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base sm:text-lg">
            I&apos;m a Forward Deployed Engineer focused on full-stack applications, business intelligence, system
            integrations, and intelligent automation. I enjoy turning real-world problems into practical digital
            solutions.
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <Button href="#projects">Explore My Projects</Button>
            <Button href="#lab/planner" variant="secondary">
              Let&apos;s Build Something
            </Button>
            {socials.fiverr.visible && (
              <Button href={socials.fiverr.href} variant="secondary">
                Hire Me on Fiverr
              </Button>
            )}
          </div>

          <ul className="mt-7 flex flex-wrap items-center gap-x-6 gap-y-2 text-sm" aria-label="Profiles">
            <li className="font-semibold">Full-Stack · AI &amp; Automation · Business Solutions</li>
            {links.map((s) => (
              <li key={s.label}>
                <a href={s.href} className="font-bold text-ink underline decoration-brand decoration-2 underline-offset-4 hover:text-brand" {...externalProps}>
                  {s.label}
                  <span className="sr-only"> (opens in a new tab)</span>
                </a>
              </li>
            ))}
          </ul>
        </div>

        <div className="lift mx-auto w-full max-w-[560px] lg:max-w-none">
          <HeroIllustration />
        </div>
      </div>
    </section>
  );
}
