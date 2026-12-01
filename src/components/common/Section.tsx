import type { ReactNode } from "react";
import { cx } from "../../lib/utils";

interface SectionProps {
  id: string;
  tone?: "white" | "warm" | "lavender";
  children: ReactNode;
  labelledBy?: string;
}

const tones = { white: "bg-page", warm: "bg-warm", lavender: "bg-lavender" };

export function Section({ id, tone = "white", children, labelledBy }: SectionProps) {
  return (
    <section id={id} aria-labelledby={labelledBy} className={cx("py-20 sm:py-24 lg:py-28", tones[tone])}>
      <div className="mx-auto w-full max-w-[1240px] px-5 sm:px-8">{children}</div>
    </section>
  );
}

interface HeaderProps {
  id: string;
  eyebrow: string;
  title: string;
  intro?: string;
}

export function SectionHeader({ id, eyebrow, title, intro }: HeaderProps) {
  return (
    <header className="mb-12 max-w-3xl sm:mb-14">
      <p className="mb-4 text-xs font-extrabold uppercase tracking-[0.16em] text-brand">{eyebrow}</p>
      <h2 id={id} className="text-3xl sm:text-4xl lg:text-[2.6rem]">
        {title}
      </h2>
      {intro && <p className="mt-5 text-base sm:text-lg">{intro}</p>}
    </header>
  );
}
