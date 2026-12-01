import { Menu, X } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { navGroups, navItems, site } from "../../config/site.config";
import { useActiveSection } from "../../hooks/useActiveSection";
import { cx } from "../../lib/utils";
import { Button } from "../common/Button";

const trackedIds = [...navItems.map((n) => n.href.slice(1)), ...Object.keys(navGroups)];

export function Navbar() {
  const [open, setOpen] = useState(false);
  const toggleRef = useRef<HTMLButtonElement>(null);
  const raw = useActiveSection(trackedIds);
  const active = navGroups[raw] ?? raw;

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        toggleRef.current?.focus();
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-white">
      <div className="mx-auto flex h-16 w-full max-w-[1240px] items-center justify-between px-5 sm:px-8">
        <a href="#home" className="text-lg font-extrabold tracking-tight text-ink" aria-label={`${site.shortName} ${site.name} home`}>
          {site.shortName}
        </a>

        <nav aria-label="Primary" className="hidden items-center gap-1 md:flex">
          {navItems.map((item) => (
            <a
              key={item.href}
              href={item.href}
              aria-current={active === item.href.slice(1) ? "location" : undefined}
              className={cx(
                "rounded-ui px-3 py-2 text-sm font-bold transition-colors",
                active === item.href.slice(1) ? "bg-lavender text-brand-deep" : "text-muted hover:text-ink",
              )}
            >
              {item.label}
            </a>
          ))}
          <Button href="#contact" className="ml-3 min-h-10">
            Let&apos;s Talk
          </Button>
        </nav>

        <button
          ref={toggleRef}
          type="button"
          className="inline-flex size-11 items-center justify-center rounded-ui border border-line text-ink md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          {open ? <X className="size-5" /> : <Menu className="size-5" />}
        </button>
      </div>

      {open && (
        <nav id="mobile-menu" aria-label="Mobile" className="border-t border-line bg-white px-5 pb-6 pt-3 md:hidden">
          <ul className="flex flex-col">
            {navItems.map((item) => (
              <li key={item.href} className="border-b border-line">
                <a href={item.href} onClick={() => setOpen(false)} className="flex min-h-12 items-center text-base font-bold text-ink">
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
          <Button href="#contact" className="mt-5 w-full">
            Let&apos;s Talk
          </Button>
        </nav>
      )}
    </header>
  );
}
