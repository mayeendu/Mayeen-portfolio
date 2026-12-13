"use client";

import { useEffect, useState } from "react";
import { navItems, site } from "@/data/site";
import { ThemeToggle } from "./ThemeToggle";

export function Nav() {
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const resume = site.links.resume;

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [open]);

  return (
    <header
      className={`sticky top-0 z-40 transition-colors duration-300 ${
        scrolled || open ? "border-b border-line bg-paper/85 backdrop-blur-lg" : "border-b border-transparent"
      }`}
    >
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 sm:h-20 sm:px-8">
        <a href="#home" className="flex items-center gap-2.5" aria-label={`${site.name}, back to top`}>
          <span className="grid h-9 w-9 place-items-center rounded-xl bg-brand font-serif text-sm font-semibold text-white">
            {site.initials}
          </span>
          <span className="hidden font-serif text-lg font-medium sm:inline">{site.name}</span>
        </a>

        <ul className="hidden items-center gap-1 text-sm lg:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="rounded-full px-3.5 py-2 text-muted transition-colors hover:bg-surface hover:text-ink">
                {item.label}
              </a>
            </li>
          ))}
          {resume && (
            <li>
              <a href={resume} target="_blank" rel="noopener noreferrer" className="rounded-full px-3.5 py-2 text-muted transition-colors hover:bg-surface hover:text-ink">
                Résumé
              </a>
            </li>
          )}
        </ul>

        <div className="flex items-center gap-2 sm:gap-3">
          <ThemeToggle />
          <a
            href="#contact"
            className="hidden h-10 items-center rounded-full bg-brand px-5 text-sm font-semibold text-white transition-colors hover:bg-brand-hover sm:inline-flex"
          >
            Hire me
          </a>
          <button
            type="button"
            className="grid h-10 w-10 place-items-center rounded-full border border-line lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <span className="relative block h-3 w-4">
              <span aria-hidden className={`absolute left-0 top-0 h-0.5 w-4 rounded bg-ink transition-transform ${open ? "translate-y-[5px] rotate-45" : ""}`} />
              <span aria-hidden className={`absolute bottom-0 left-0 h-0.5 w-4 rounded bg-ink transition-transform ${open ? "-translate-y-[5px] -rotate-45" : ""}`} />
            </span>
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 pb-6 pt-2 lg:hidden">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)} className="block border-b border-line/60 py-3.5 text-base text-ink">
                {item.label}
              </a>
            </li>
          ))}
          {resume && (
            <li>
              <a href={resume} target="_blank" rel="noopener noreferrer" className="block border-b border-line/60 py-3.5 text-base text-ink">
                Résumé
              </a>
            </li>
          )}
          <li className="pt-5 sm:hidden">
            <a href="#contact" onClick={() => setOpen(false)} className="flex h-12 items-center justify-center rounded-full bg-brand text-sm font-semibold text-white">
              Hire me
            </a>
          </li>
        </ul>
      )}
    </header>
  );
}
