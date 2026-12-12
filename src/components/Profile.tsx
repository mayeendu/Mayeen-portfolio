import { about, education, experience, skills } from "@/data/site";
import { Container, SectionLabel } from "./ui";

export function Skills() {
  return (
    <section id="skills" className="border-t border-line py-20 sm:py-28">
      <Container className="grid gap-10 md:grid-cols-[1fr_2fr]">
        <div>
          <SectionLabel>Technical skills</SectionLabel>
          <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight">What I work with</h2>
        </div>
        <dl className="divide-y divide-line border-y border-line">
          {skills.map((s) => (
            <div key={s.group} className="grid gap-3 py-5 sm:grid-cols-[12rem_1fr]">
              <dt className="font-mono text-xs uppercase tracking-[0.14em] text-accent sm:pt-1">{s.group}</dt>
              <dd className="flex flex-wrap gap-2">
                {s.items.map((item) => (
                  <span key={item} className="rounded-md bg-surface px-2.5 py-1 text-sm ring-1 ring-line">
                    {item}
                  </span>
                ))}
              </dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}

export function About() {
  return (
    <section id="about" className="border-t border-line py-20 sm:py-28">
      <Container className="grid gap-10 md:grid-cols-[1fr_2fr]">
        <div>
          <SectionLabel index="02">About</SectionLabel>
          <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight">About me</h2>
        </div>
        <div className="space-y-5 text-lg leading-relaxed text-muted">
          {about.map((t, i) => (
            <p key={i} className={i === 0 ? "text-ink" : undefined}>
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
    <section id="experience" className="border-t border-line py-20 sm:py-28">
      <Container className="grid gap-10 md:grid-cols-[1fr_2fr]">
        <div>
          <SectionLabel>Experience</SectionLabel>
          <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight">Where I work</h2>
        </div>
        <div>
          <ol className="space-y-10 border-l border-line pl-6">
            {experience.map((e) => (
              <li key={e.role} className="relative">
                <span aria-hidden className="absolute -left-[1.81rem] top-2 h-2.5 w-2.5 rounded-full bg-accent ring-4 ring-paper" />
                <h3 className="text-xl font-semibold">{e.role}</h3>
                <p className="mt-1 font-mono text-xs uppercase tracking-[0.14em] text-muted">{e.org}</p>
                <p className="mt-3 leading-relaxed text-muted">{e.text}</p>
              </li>
            ))}
          </ol>

          <div className="mt-16">
            <SectionLabel>Education</SectionLabel>
            <div className="mt-4 rounded-2xl border border-line bg-surface p-6">
              <h3 className="text-xl font-semibold">
                {education.school}&nbsp;&nbsp;<span className="font-normal text-muted">·&nbsp;&nbsp;{education.field}</span>
              </h3>
              <ul className="mt-3 flex flex-wrap gap-x-8 gap-y-1 text-muted">
                {education.degrees.map((d) => (
                  <li key={d.degree}>
                    <span className="font-medium text-ink">{d.degree}</span>, {d.result}&nbsp;&nbsp;·&nbsp;&nbsp;{d.year}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}
