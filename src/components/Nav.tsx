"use client";

import { useState } from "react";
import { navItems, site } from "@/data/site";

export function Nav() {
  const [open, setOpen] = useState(false);
  const resume = site.links.resume;

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/85 backdrop-blur">
      <nav aria-label="Main" className="mx-auto flex h-16 max-w-5xl items-center justify-between px-6 sm:px-8">
        <a href="#home" className="font-serif text-xl font-semibold tracking-tight" aria-label={`${site.name}, back to top`}>
          {site.initials}
          <span className="text-accent">.</span>
        </a>

        <ul className="hidden items-center gap-7 text-sm md:flex">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} className="text-muted transition-colors hover:text-ink">
                {item.label}
              </a>
            </li>
          ))}
          {resume && (
            <li>
              <a
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-ink px-4 py-1.5 font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                Résumé
              </a>
            </li>
          )}
        </ul>

        <button
          type="button"
          className="-mr-2 p-2 md:hidden"
          aria-expanded={open}
          aria-controls="mobile-menu"
          aria-label={open ? "Close menu" : "Open menu"}
          onClick={() => setOpen((v) => !v)}
        >
          <span aria-hidden className="block h-0.5 w-5 bg-ink transition-transform" style={{ transform: open ? "translateY(4px) rotate(45deg)" : undefined }} />
          <span aria-hidden className="mt-1.5 block h-0.5 w-5 bg-ink transition-transform" style={{ transform: open ? "translateY(-4px) rotate(-45deg)" : undefined }} />
        </button>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-6 pb-4 md:hidden">
          {navItems.map((item) => (
            <li key={item.href}>
              <a href={item.href} onClick={() => setOpen(false)} className="block py-3 text-lg">
                {item.label}
              </a>
            </li>
          ))}
          {resume && (
            <li>
              <a href={resume} target="_blank" rel="noopener noreferrer" className="block py-3 text-lg text-accent">
                Résumé ↗
              </a>
            </li>
          )}
        </ul>
      )}
    </header>
  );
}
