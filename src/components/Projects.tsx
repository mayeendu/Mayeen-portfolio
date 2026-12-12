import Image from "next/image";
import { projects } from "@/data/site";
import { Reveal } from "./Reveal";
import { Container, SectionLabel, TextLink } from "./ui";

export function Projects() {
  return (
    <section id="projects" className="border-t border-line py-20 sm:py-28">
      <Container>
        <SectionLabel index="01">Selected work</SectionLabel>
        <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">Projects</h2>

        <ol className="mt-12 space-y-6">
          {projects.map((p, i) => {
            const links = p.links.filter((l) => l.href);
            return (
              <li key={p.name}>
                <Reveal>
                <article className="grid gap-6 rounded-2xl border border-line bg-surface p-6 sm:p-10 md:grid-cols-[3rem_1fr]">
                  <span aria-hidden className="font-mono text-sm text-muted">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <div>
                    <div className="flex flex-wrap items-baseline gap-x-4 gap-y-2">
                      <h3 className="font-serif text-3xl font-semibold tracking-tight">{p.name}</h3>
                      <p className="text-muted">{p.tagline}</p>
                      {p.status && (
                        <span className="rounded-full bg-accent-soft px-3 py-0.5 font-mono text-xs text-accent">
                          {p.status}
                        </span>
                      )}
                    </div>

                    {p.image && (
                      <Image
                        src={p.image}
                        alt={`Screenshot of ${p.name}`}
                        width={1200}
                        height={750}
                        className="mt-6 h-auto w-full rounded-lg border border-line"
                      />
                    )}

                    <div className="mt-5 max-w-3xl space-y-4 leading-relaxed text-muted">
                      {p.paragraphs.map((t) => (
                        <p key={t}>{t}</p>
                      ))}
                    </div>

                    <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                      {p.stack.map((s) => (
                        <li key={s} className="rounded-full border border-line px-3 py-1 font-mono text-xs">
                          {s}
                        </li>
                      ))}
                    </ul>

                    {links.length > 0 && (
                      <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-2 text-sm">
                        {links.map((l) => (
                          <li key={l.label}>
                            <TextLink href={l.href}>{l.label}</TextLink>
                          </li>
                        ))}
                      </ul>
                    )}
                  </div>
                </article>
                </Reveal>
              </li>
            );
          })}
        </ol>
      </Container>
    </section>
  );
}
