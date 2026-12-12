import Image from "next/image";
import { site } from "@/data/site";
import { ArrowDown } from "./icons";
import { buttonStyles, Container } from "./ui";

// Badge positions around the orbit ring (top, right, bottom, left).
const badgeSpots = [
  "left-1/2 top-0",
  "left-full top-1/2",
  "left-1/2 top-full",
  "left-0 top-1/2",
];

export function Hero() {
  const { resume } = site.links;

  return (
    <section id="home" aria-labelledby="hero-title" className="relative overflow-hidden">
      {/* Background: soft violet glows + faint dot grid */}
      <div aria-hidden className="pointer-events-none absolute inset-0">
        <div className="absolute -right-40 top-10 h-[36rem] w-[36rem] rounded-full bg-brand/20 blur-[120px]" />
        <div className="absolute -left-40 bottom-0 h-80 w-80 rounded-full bg-brand/10 blur-[100px]" />
        <div className="absolute inset-0 bg-[radial-gradient(rgb(255_255_255/0.06)_1px,transparent_1px)] [background-size:28px_28px] [mask-image:linear-gradient(to_bottom,black,transparent_85%)]" />
      </div>

      <Container className="relative grid items-center gap-14 pb-16 pt-12 sm:pt-16 lg:grid-cols-[1.1fr_1fr] lg:gap-8 lg:pb-24 lg:pt-20">
        {/* Text: never hidden by animation, so it paints immediately */}
        <div className="text-center lg:text-left">
          <p className="font-serif text-2xl italic text-muted sm:text-3xl">{site.greeting}</p>
          <h1
            id="hero-title"
            className="mt-2 font-serif text-[2.75rem] font-medium leading-[1.05] tracking-tight sm:text-6xl lg:text-7xl"
          >
            {site.name}
          </h1>
          <p className="mt-5 flex flex-wrap items-center justify-center gap-x-2 gap-y-1 font-mono text-xs uppercase tracking-[0.14em] text-accent sm:text-sm sm:tracking-[0.18em] lg:justify-start">
            {site.role}
            <span aria-hidden className="text-muted">·</span>
            <span className="text-muted">{site.location}</span>
          </p>
          <p className="mx-auto mt-6 max-w-xl text-base leading-relaxed text-muted sm:text-lg lg:mx-0">{site.intro}</p>

          <div className="mt-9 flex flex-wrap items-center justify-center gap-3 lg:justify-start">
            <a href="#projects" className={buttonStyles.primary}>
              View my projects
            </a>
            {resume ? (
              <a href={resume} target="_blank" rel="noopener noreferrer" className={buttonStyles.outline}>
                Download résumé
                <ArrowDown className="h-4 w-4" />
              </a>
            ) : (
              <a href="#contact" className={buttonStyles.outline}>
                Get in touch
              </a>
            )}
          </div>
          {resume && (
            <a href="#contact" className="mt-5 inline-block text-sm font-semibold text-muted underline decoration-line underline-offset-4 transition-colors hover:text-accent">
              Get in touch
            </a>
          )}
        </div>

        {/* Visual: portrait inside animated orbit rings */}
        <div className="relative mx-auto mb-12 aspect-square w-full max-w-[14rem] sm:mb-0 sm:max-w-[22rem] lg:max-w-[26rem]">
          <div aria-hidden className="absolute inset-[8%] animate-glow rounded-full bg-brand/40 blur-3xl" />

          {/* Outer dashed ring, slow */}
          <div aria-hidden className="absolute -inset-[14%] animate-orbit-slow rounded-full border border-dashed border-line" />

          {/* Inner ring carrying the tech badges */}
          <div aria-hidden className="absolute -inset-[4%] z-10 animate-orbit rounded-full border border-line/80">
            <span className="absolute left-[85%] top-[15%] h-2 w-2 rounded-full bg-accent shadow-[0_0_12px_var(--accent)]" />
            {site.heroBadges.map((label, i) => (
              <div key={label} className={`absolute -translate-x-1/2 -translate-y-1/2 ${badgeSpots[i % 4]}`}>
                <div className="animate-orbit-reverse">
                  <span
                    className="block animate-pop whitespace-nowrap rounded-full border border-line bg-surface-2/90 px-3 py-1.5 font-mono text-[0.7rem] font-medium text-ink shadow-lg backdrop-blur sm:px-4 sm:py-2 sm:text-xs"
                    style={{ animationDelay: `${0.3 + i * 0.15}s` }}
                  >
                    {label}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Portrait */}
          <div className="absolute inset-[6%] animate-float">
            <div className="relative h-full w-full overflow-hidden rounded-full bg-gradient-to-b from-accent/60 to-brand/10 p-[3px]">
              {site.portrait && (
                <Image
                  src={site.portrait}
                  alt={`Portrait of ${site.name}`}
                  fill
                  sizes="(min-width: 1024px) 24rem, (min-width: 640px) 20rem, 16rem"
                  loading="eager"
                  fetchPriority="high"
                  className="rounded-full object-cover p-[3px]"
                />
              )}
            </div>
          </div>

          {/* Availability chip */}
          <div className="absolute -bottom-20 left-1/2 z-20 -translate-x-1/2 sm:bottom-2 sm:left-0 sm:translate-x-0">
            <div className="animate-pop" style={{ animationDelay: "0.9s" }}>
              <p className="flex items-center gap-2.5 whitespace-nowrap rounded-2xl border border-line bg-surface/95 px-4 py-3 text-sm font-medium shadow-xl backdrop-blur">
                <span className="relative flex h-2.5 w-2.5">
                  <span aria-hidden className="absolute inline-flex h-full w-full animate-ping-slow rounded-full bg-success opacity-75" />
                  <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-success" />
                </span>
                {site.availability}
              </p>
            </div>
          </div>
        </div>
      </Container>

      {/* Stats */}
      <Container className="relative pb-16 lg:pb-24">
        <dl className="grid grid-cols-3 divide-x divide-line rounded-2xl border border-line bg-surface/60 backdrop-blur">
          {site.stats.map((s) => (
            <div key={s.label} className="flex flex-col items-center gap-1 px-2 py-5 text-center sm:px-6 sm:py-8">
              <dt className="order-2 text-xs leading-snug text-muted sm:text-sm">{s.label}</dt>
              <dd className="order-1 font-serif text-2xl font-medium text-ink sm:text-4xl">{s.value}</dd>
            </div>
          ))}
        </dl>
      </Container>
    </section>
  );
}
