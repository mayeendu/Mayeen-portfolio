// The site's public address, used for SEO, the sitemap and social previews.
// 1. NEXT_PUBLIC_SITE_URL if you set it (e.g. for a custom domain)
// 2. On Vercel, the production domain Vercel provides automatically
// 3. Locally, http://localhost:3000
const vercelDomain = process.env.VERCEL_PROJECT_PRODUCTION_URL;

export const siteUrl = (
  process.env.NEXT_PUBLIC_SITE_URL || (vercelDomain ? `https://${vercelDomain}` : "http://localhost:3000")
).replace(/\/$/, "");
