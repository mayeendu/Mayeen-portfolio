import type { ReactNode } from "react";
import { ArrowUpRight } from "./icons";

export function Container({ children, className = "" }: { children: ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-6xl px-5 sm:px-8 ${className}`}>{children}</div>;
}

/** Eyebrow label with a short accent line, e.g. "— My skills". */
export function Eyebrow({ children }: { children: ReactNode }) {
  return (
    <p className="flex items-center gap-3 font-mono text-xs uppercase tracking-[0.2em] text-accent">
      <span aria-hidden className="h-px w-8 bg-accent" />
      {children}
    </p>
  );
}

export function SectionHeading({ eyebrow, title, id }: { eyebrow: string; title: string; id?: string }) {
  return (
    <div>
      <Eyebrow>{eyebrow}</Eyebrow>
      <h2 id={id} className="mt-4 font-serif text-[2rem] font-medium leading-tight tracking-tight sm:text-5xl">
        {title}
      </h2>
    </div>
  );
}

const btn =
  "inline-flex h-12 items-center justify-center gap-2 rounded-full px-6 text-sm font-semibold transition-all duration-200";
export const buttonStyles = {
  primary: `${btn} bg-brand text-white shadow-[0_8px_30px_-8px_rgb(124_58_237/0.7)] hover:-translate-y-0.5 hover:bg-brand-hover`,
  outline: `${btn} border border-line bg-surface/60 text-ink hover:-translate-y-0.5 hover:border-accent hover:text-accent`,
};

export function TextLink({ href, children }: { href: string; children: ReactNode }) {
  const external = /^https?:\/\//.test(href);
  return (
    <a
      href={href}
      {...(external ? { target: "_blank", rel: "noopener noreferrer" } : {})}
      className="group inline-flex items-center gap-1.5 text-sm font-semibold text-ink transition-colors hover:text-accent"
    >
      {children}
      <ArrowUpRight className="h-4 w-4 text-accent transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
      {external && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
