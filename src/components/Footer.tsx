import { site } from "@/data/site";
import { Container } from "./ui";

export function Footer() {
  return (
    <footer className="border-t border-line py-8">
      <Container className="flex flex-col items-center justify-between gap-4 text-sm text-muted sm:flex-row">
        <p className="text-center sm:text-left">
          © {site.copyrightYear} {site.name}. Built with Next.js and TypeScript.
        </p>
        <a href="#home" className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 transition-colors hover:border-accent hover:text-ink">
          <span aria-hidden>↑</span> Back to top
        </a>
      </Container>
    </footer>
  );
}
