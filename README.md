# Mayeen Uddin · Portfolio

My one-page portfolio as a full-stack web developer. I built it with Next.js, TypeScript and Tailwind CSS. It has a working contact form backend (Resend email and/or MongoDB Atlas).

**Live:** https://mayeen-uddin.vercel.app

## Tech stack

- **Framework:** Next.js 16 (App Router), React 19, TypeScript
- **Styling:** Tailwind CSS v4, Motion (Framer Motion) animations, dark theme with an animated hero
- **Backend:** Next.js Route Handler (`/api/contact`) with validation, a honeypot and rate limiting
- **Data:** MongoDB Atlas (stores contact messages), Resend (email delivery)
- **Deploy:** Vercel, auto-deployed from GitHub

## Run locally

```bash
npm install
cp .env.example .env.local   # optional: fill in keys to test real delivery
npm run dev
```

Open http://localhost:3000. Without env keys, contact form messages are printed in the terminal.

Check the MongoDB connection and see the latest messages:

```bash
npm run db:check
```

## Edit content

All text and links are in [`src/data/site.ts`](src/data/site.ts). Put your résumé PDF, portrait and project screenshots in `public/`, then point to them from that file.

## Deploy

Import the GitHub repo in Vercel, add the variables from `.env.example`, and deploy. Every push to `main` redeploys the site.
