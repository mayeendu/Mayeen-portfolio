@AGENTS.md

# Mayeen Uddin portfolio

One-page portfolio. Next.js 16 (App Router, cacheComponents, React Compiler) + TypeScript + Tailwind CSS v4 + Motion. Deployed on Vercel from GitHub `main`.

## Where things are
- `src/data/site.ts`: ALL text content and links. Edit content here, never hard-code it in components. Empty link strings are hidden on purpose.
- `src/components/`: one file per section (`Profile.tsx` holds About, Skills, Experience/Education). `ui.tsx` has shared bits.
- `src/app/api/contact/route.ts`: contact form backend. Sends email via Resend and/or saves to MongoDB Atlas, depending on env vars (see `.env.example`).
- Colors and hero keyframes are in `src/app/globals.css`. Use the theme classes (`bg-paper`, `text-ink`, `text-muted`, `border-line`, `text-accent`), not raw colors.

## Rules
- Keep it accessible: semantic HTML, visible focus, alt text, `prefers-reduced-motion` respected.
- Hero animation is decorative only (orbit rings, badges, glow, float). Never hide hero text behind an animation (hurts first paint).
- Light and dark themes: colors are CSS variables switched by `data-theme` on <html> (toggle in `ThemeToggle.tsx`, no-flash script in `layout.tsx`). Never hard-code a color that only works in one theme; use theme classes or `dark:`. Brand violet `bg-brand` for filled buttons, `text-accent` for highlights.
- Run `npm run lint` and `npm run build` before committing. Commit after each finished change and push to GitHub.
- Never commit `.env.local` or secrets.
