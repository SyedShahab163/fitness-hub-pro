# FitPeak Gym — Premium Demo Template

A modern, high-converting, light-themed gym website built with Next.js 15 (App Router), React 19, TypeScript, Tailwind CSS, and Framer Motion. Designed as a reusable demo you can rebrand for different gym clients.

## Stack

- **Frontend:** Next.js 15, React 19, TypeScript, Tailwind CSS, Framer Motion, Lucide Icons, Embla Carousel
- **Backend:** Next.js Route Handlers, Zod validation (contact + newsletter forms — currently log to console; swap in a database/email provider for production)

## Getting Started

```bash
npm install
npm run dev
```

Visit `http://localhost:3000`.

## Rebranding For a New Client

This template was built to be reused. To rebrand it for a different gym:

1. **`lib/site-config.ts`** — name, tagline, phone, address, socials, rating, hours, nav. This is the only file most rebrands need.
2. **`lib/data.ts`** — programs, trainers, membership plans, testimonials, stats, FAQs, gallery images, blog posts. Swap in real content and photography.
3. **`tailwind.config.ts`** — the `royal` / `emerald` / `accent` color tokens. Change the hex values here and the whole site re-themes automatically (no component edits needed).
4. **`app/layout.tsx`** — swap the Google Fonts imports if you want a different heading/body pairing (currently Space Grotesk + Inter).

## Project Structure

```
app/
  page.tsx              Home (all sections composed)
  about/                About page
  programs/              Full programs grid
  trainers/              Full trainer bios
  membership/            Pricing + FAQ
  gallery/                Full masonry gallery
  testimonials/           Testimonials + transformations
  blog/                   Blog list + [slug] dynamic post pages
  contact/                Full contact form + map
  api/contact/            POST /api/contact
  api/newsletter/         POST /api/newsletter
  layout.tsx              Root layout, fonts, metadata, JSON-LD
  robots.ts / sitemap.ts  SEO files
components/
  ui/                     Button, SectionTitle, RatingBadge, AnimatedCounter
  *-card.tsx              Reusable ProgramCard, TrainerCard, PricingCard, TestimonialCard
  *-section.tsx           Composable section blocks used across home + inner pages
lib/                      site-config (rebrand here), data (content), validations, utils
types/                     Shared TypeScript types
styles/globals.css         Design tokens + accessibility helpers
```

## Notes

- Contact/newsletter APIs currently `console.log` submissions — wire up a database (Prisma) and/or email provider (Resend) before going live.
- Replace Unsplash placeholder imagery in `lib/data.ts` with real client photography.
- Update `/public/og-image.jpg` for social share previews.
# fitness-hub-pro
