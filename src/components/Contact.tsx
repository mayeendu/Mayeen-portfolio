import { contact, site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { MailIcon } from "./icons";
import { Container, SectionHeading, TextLink } from "./ui";

export function Contact() {
  const { email, github, linkedin } = site.links;
  const links = [
    github && { label: "GitHub", href: github },
    linkedin && { label: "LinkedIn", href: linkedin },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section id="contact" aria-labelledby="contact-title" className="py-20 sm:py-28">
      <Container>
        <div className="relative overflow-hidden rounded-3xl border border-line bg-surface p-6 sm:p-10 lg:p-14">
          <div aria-hidden className="pointer-events-none absolute -left-24 -top-24 h-72 w-72 rounded-full bg-brand/20 blur-[100px]" />
          <div className="relative grid gap-10 lg:grid-cols-2 lg:gap-14">
            <div>
              <SectionHeading id="contact-title" eyebrow="Contact" title={contact.heading} />
              <p className="mt-6 text-base leading-relaxed text-muted sm:text-lg">{contact.text}</p>
              {email && (
                <a
                  href={`mailto:${email}`}
                  className="mt-8 flex items-center gap-4 rounded-2xl border border-line bg-paper/60 p-4 transition-colors hover:border-accent"
                >
                  <span className="grid h-11 w-11 place-items-center rounded-xl bg-brand text-white">
                    <MailIcon className="h-5 w-5" />
                  </span>
                  <span>
                    <span className="block text-xs text-muted">Email me</span>
                    <span className="font-semibold">{email}</span>
                  </span>
                </a>
              )}
              {links.length > 0 && (
                <ul className="mt-6 flex flex-wrap gap-x-6 gap-y-3">
                  {links.map((l) => (
                    <li key={l.label}>
                      <TextLink href={l.href}>{l.label}</TextLink>
                    </li>
                  ))}
                </ul>
              )}
            </div>
            <ContactForm />
          </div>
        </div>
      </Container>
    </section>
  );
}
