import Image from "next/image";
import { projects, type Project } from "@/data/site";
import { Reveal } from "./Reveal";
import { Container, SectionHeading, TextLink } from "./ui";

/** Screenshot if provided, otherwise a branded browser-window placeholder. */
function Preview({ p, index }: { p: Project; index: number }) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-2 p-3 sm:p-4">
      <div aria-hidden className="absolute -right-16 -top-16 h-56 w-56 rounded-full bg-brand/25 blur-3xl transition-transform duration-500 group-hover:scale-125" />
      <div className="relative overflow-hidden rounded-xl border border-line bg-paper">
        <div className="flex items-center gap-1.5 border-b border-line px-4 py-3">
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
          <span className="h-2.5 w-2.5 rounded-full bg-line" />
        </div>
        {p.image ? (
          <Image
            src={p.image}
            alt={`Screenshot of ${p.name}`}
            width={1200}
            height={750}
            sizes="(min-width: 768px) 50vw, 100vw"
            className="h-auto w-full transition-transform duration-500 group-hover:scale-[1.03]"
          />
        ) : (
          <div aria-hidden className="relative grid aspect-[16/9] place-items-center md:aspect-[4/3] lg:aspect-[16/10]">
            <span className="absolute left-5 top-4 font-mono text-xs text-muted">{String(index + 1).padStart(2, "0")}</span>
            <div className="text-center">
              <p className="font-serif text-3xl font-medium sm:text-4xl">{p.name}</p>
              <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-accent">{p.tagline}</p>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

export function Projects() {
  return (
    <section id="projects" aria-labelledby="projects-title" className="py-20 sm:py-28">
      <Container>
        <SectionHeading id="projects-title" eyebrow="Selected work" title="Projects I’ve built" />

        <ol className="mt-12 space-y-16 sm:mt-16 lg:space-y-24">
          {projects.map((p, i) => {
            const links = p.links.filter((l) => l.href);
            const flip = i % 2 === 1;
            return (
              <li key={p.name}>
                <Reveal>
                  <article className="group grid items-center gap-8 md:grid-cols-2 md:gap-10 lg:gap-14">
                    <div className={flip ? "md:order-2" : undefined}>
                      <Preview p={p} index={i} />
                    </div>
                    <div>
                      <div className="flex flex-wrap items-center gap-3">
                        <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">{p.tagline}</p>
                        {p.status && (
                          <span className="rounded-full bg-accent-soft px-3 py-1 font-mono text-[0.7rem] font-medium text-accent">
                            {p.status}
                          </span>
                        )}
                      </div>
                      <h3 className="mt-3 font-serif text-3xl font-medium tracking-tight sm:text-4xl">{p.name}</h3>
                      <div className="mt-5 space-y-4 leading-relaxed text-muted">
                        {p.paragraphs.map((t) => (
                          <p key={t}>{t}</p>
                        ))}
                      </div>
                      <ul aria-label="Technologies" className="mt-6 flex flex-wrap gap-2">
                        {p.stack.map((s) => (
                          <li key={s} className="rounded-full border border-line bg-surface px-3 py-1.5 font-mono text-xs text-ink">
                            {s}
                          </li>
                        ))}
                      </ul>
                      {links.length > 0 && (
                        <ul className="mt-7 flex flex-wrap gap-x-6 gap-y-3">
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
