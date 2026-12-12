import Image from "next/image";
import { site } from "@/data/site";
import { Container } from "./ui";

export function Hero() {
  const { resume } = site.links;
  return (
    <section id="home" className="pb-20 pt-16 sm:pb-28 sm:pt-24">
      <Container className="grid items-center gap-12 md:grid-cols-[1fr_auto]">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-muted">
            {site.role}&nbsp;&nbsp;·&nbsp;&nbsp;{site.location}
          </p>
          <h1 className="mt-5 font-serif text-5xl font-semibold leading-[1.05] tracking-tight sm:text-7xl">
            {site.name}
          </h1>
          <p className="mt-6 max-w-2xl text-lg leading-relaxed text-muted sm:text-xl">{site.intro}</p>

          <div className="mt-10 flex flex-wrap items-center gap-3">
            <a
              href="#projects"
              className="rounded-full bg-ink px-6 py-3 text-sm font-medium text-paper transition-colors hover:bg-accent"
            >
              View my projects
            </a>
            {resume && (
              <a
                href={resume}
                target="_blank"
                rel="noopener noreferrer"
                className="rounded-full border border-ink px-6 py-3 text-sm font-medium transition-colors hover:bg-ink hover:text-paper"
              >
                Download résumé
              </a>
            )}
            <a href="#contact" className="px-3 py-3 text-sm font-medium underline decoration-line underline-offset-4 hover:text-accent hover:decoration-accent">
              Get in touch
            </a>
          </div>
        </div>

        {site.portrait && (
          <Image
            src={site.portrait}
            alt={`Portrait of ${site.name}`}
            width={280}
            height={340}
            loading="eager"
            fetchPriority="high"
            className="h-auto w-56 rounded-2xl border border-line object-cover sm:w-64"
          />
        )}
      </Container>
    </section>
  );
}
