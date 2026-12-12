import { contact, site } from "@/data/site";
import { ContactForm } from "./ContactForm";
import { Container, SectionLabel, TextLink } from "./ui";

export function Contact() {
  const { email, github, linkedin } = site.links;
  const links = [
    email && { label: "Email me", href: `mailto:${email}` },
    github && { label: "GitHub", href: github },
    linkedin && { label: "LinkedIn", href: linkedin },
  ].filter(Boolean) as { label: string; href: string }[];

  return (
    <section id="contact" className="border-t border-line py-20 sm:py-28">
      <Container className="grid gap-12 md:grid-cols-2">
        <div>
          <SectionLabel index="03">Contact</SectionLabel>
          <h2 className="mt-4 font-serif text-4xl font-semibold tracking-tight sm:text-5xl">{contact.heading}</h2>
          <p className="mt-6 text-lg leading-relaxed text-muted">{contact.text}</p>
          {links.length > 0 && (
            <ul className="mt-8 flex flex-wrap gap-x-6 gap-y-2">
              {links.map((l) => (
                <li key={l.label}>
                  <TextLink href={l.href}>{l.label}</TextLink>
                </li>
              ))}
            </ul>
          )}
        </div>
        <ContactForm />
      </Container>
    </section>
  );
}
