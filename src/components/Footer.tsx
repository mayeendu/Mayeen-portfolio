import { site } from "@/data/site";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-line py-10">
      <Container className="flex flex-wrap items-center justify-between gap-4 text-sm text-muted">
        <p>
          © {site.copyrightYear} {site.name}. Built with Next.js and TypeScript.
        </p>
        <a href="#home" className="transition-colors hover:text-ink">
          ↑ Back to top
        </a>
      </Container>
    </footer>
  );
}
