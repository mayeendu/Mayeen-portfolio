import { about, education, experience, skills } from "@/data/site";
import { BriefcaseIcon, CodeIcon, DatabaseIcon, GraduationIcon, RocketIcon, ServerIcon } from "./icons";
import { Reveal } from "./Reveal";
import { Container, Eyebrow, SectionHeading } from "./ui";

const skillIcons = { code: CodeIcon, server: ServerIcon, database: DatabaseIcon, rocket: RocketIcon };

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-y border-line bg-surface/40 py-20 sm:py-28">
      <Container>
        <SectionHeading id="skills-title" eyebrow="Technical skills" title="What I work with" />
        <ul className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
          {skills.map((s, i) => {
            const Icon = skillIcons[s.icon];
            return (
              <li key={s.group}>
                <Reveal delay={i * 0.08} className="h-full">
                  <div className="group h-full rounded-2xl border border-line bg-surface p-6 transition-all duration-300 hover:-translate-y-1 hover:border-accent/50 hover:shadow-[0_20px_50px_-20px_rgb(124_58_237/0.5)] sm:p-7">
                    <span className="grid h-12 w-12 place-items-center rounded-xl bg-accent-soft text-accent transition-colors group-hover:bg-brand group-hover:text-white">
                      <Icon className="h-6 w-6" />
                    </span>
                    <h3 className="mt-5 text-lg font-semibold">{s.group}</h3>
                    <ul className="mt-4 space-y-2.5 text-sm text-muted">
                      {s.items.map((item) => (
                        <li key={item} className="flex items-center gap-2.5">
                          <span aria-hidden className="h-1.5 w-1.5 rounded-full bg-accent" />
                          {item}
                        </li>
                      ))}
                    </ul>
                  </div>
                </Reveal>
              </li>
            );
          })}
        </ul>
      </Container>
    </section>
  );
}

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="py-20 sm:py-28">
      <Container className="grid gap-10 lg:grid-cols-[5fr_7fr] lg:gap-16">
        <div>
          <SectionHeading id="about-title" eyebrow="About" title="About me" />
          <Reveal className="mt-10">
            <div className="rounded-2xl border border-line bg-surface p-6 sm:p-7">
              <div className="flex items-center gap-3">
                <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                  <GraduationIcon className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="font-semibold">{education.school}</h3>
                  <p className="text-sm text-muted">{education.field}</p>
                </div>
              </div>
              <ul className="mt-5 divide-y divide-line border-t border-line text-sm">
                {education.degrees.map((d) => (
                  <li key={d.degree} className="flex items-center justify-between py-3">
                    <span>
                      <span className="font-semibold">{d.degree}</span>
                      <span className="text-muted">, {d.result}</span>
                    </span>
                    <span className="font-mono text-xs text-muted">{d.year}</span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
        <div className="space-y-5 text-base leading-relaxed text-muted sm:text-lg lg:pt-14">
          {about.map((t, i) => (
            <p key={i} className={i === 0 ? "font-serif text-xl leading-snug text-ink sm:text-2xl" : undefined}>
              {t}
            </p>
          ))}
        </div>
      </Container>
    </section>
  );
}

export function Experience() {
  return (
    <section id="experience" aria-labelledby="experience-title" className="border-t border-line py-20 sm:py-28">
      <Container>
        <SectionHeading id="experience-title" eyebrow="Experience" title="Where I work" />
        <ol className="mt-12 grid gap-5 md:grid-cols-2">
          {experience.map((e, i) => (
            <li key={e.role}>
              <Reveal delay={i * 0.1} className="h-full">
                <article className="h-full rounded-2xl border border-line bg-surface p-6 sm:p-8">
                  <span className="grid h-10 w-10 place-items-center rounded-xl bg-accent-soft text-accent">
                    <BriefcaseIcon className="h-5 w-5" />
                  </span>
                  <h3 className="mt-5 text-xl font-semibold">{e.role}</h3>
                  <Eyebrow>{e.org}</Eyebrow>
                  <p className="mt-4 leading-relaxed text-muted">{e.text}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ol>
      </Container>
    </section>
  );
}
