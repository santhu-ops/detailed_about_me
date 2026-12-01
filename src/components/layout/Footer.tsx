import { site, visibleSocials } from "../../config/site.config";
import { externalProps } from "../../lib/utils";

export function Footer() {
  return (
    <footer className="border-t border-line bg-white py-10">
      <div className="mx-auto flex w-full max-w-[1240px] flex-col gap-6 px-5 text-sm sm:px-8 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="font-bold text-ink">{site.name}</p>
          <p>
            {site.role} · {site.location}
          </p>
        </div>
        <ul className="flex flex-wrap gap-x-6 gap-y-2" aria-label="Profiles">
          {visibleSocials.map((s) => (
            <li key={s.label}>
              <a href={s.href} className="font-semibold text-ink hover:text-brand" {...externalProps}>
                {s.label}
                <span className="sr-only"> (opens in a new tab)</span>
              </a>
            </li>
          ))}
          <li>
            <a href={`mailto:${site.email}`} className="font-semibold text-ink hover:text-brand">
              Email
            </a>
          </li>
        </ul>
        <p className="text-xs">© {new Date().getFullYear()} {site.name}</p>
      </div>
    </footer>
  );
}
