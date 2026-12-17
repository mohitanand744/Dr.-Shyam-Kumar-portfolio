# Ortho Neuro Physiotherapy Clinic & Rehabilitation – website

Single-page clinic website (Next.js 16, React 19, Tailwind CSS 4) in English and Hindi.

## Run locally

```bash
npm install
npm run dev     # http://localhost:3000
npm run build   # production build
```

## Where to edit things

| What | File |
| --- | --- |
| Clinic name, phone, email, address, opening hours, map location, website URL | `src/config/clinic.ts` |
| Doctors shown in the team section (photo, qualifications) | `src/config/content.ts` (`DOCTORS`) + `team.doctors` in the locale files |
| All page text (English / Hindi) | `src/locales/en.json`, `src/locales/hi.json` |
| Theme colours (logo green `primary-*`, logo gold `accent-*`) | `src/app/globals.css` |
| Logo / favicon | `public/images/logo.png` (full logo), `public/images/logo-mark.png` (emblem), `src/app/icon.png`, `src/app/apple-icon.png` |
| Page sections and their order | `src/app/page.tsx` |
| SEO: title, description, keywords | `src/app/layout.tsx` |
| SEO: structured data (clinic, physiotherapist, FAQ) | `src/components/StructuredData.tsx` |
| Social share image, sitemap, robots | `src/app/opengraph-image.tsx`, `src/app/sitemap.ts`, `src/app/robots.ts` |

Appointment requests from the booking form are emailed through [FormSubmit](https://formsubmit.co) to the address in `clinic.bookingEndpoint`. The first submission sends a confirmation email that must be accepted once.

## Before going live

- Site address: on Netlify it is picked up automatically (Netlify's `URL`, i.e. the custom domain once one is set). To force one, add `NEXT_PUBLIC_SITE_URL` (e.g. `https://example.com`) in Netlify → Site configuration → Environment variables. Used for canonical links, sitemap, link previews and JSON-LD.
- Google Search Console: add the site, choose the "HTML tag" method and put only the `content` value in a Netlify environment variable `GOOGLE_SITE_VERIFICATION`, redeploy, then submit `/sitemap.xml`.
- Create a Google Business Profile for the clinic with the same name, address, phone and hours as the site: it matters more for "physiotherapist near me" searches than anything on the page.
- Opening times: every day, 8 AM – 8 PM (`clinic.hours` and `common.hours*` in both locale files).
- Second doctor (hidden for now): fill in `team.doctors.doctor2` in both locale files, add a photo, then remove `hidden` and `placeholder` from its entry in `DOCTORS` (`src/config/content.ts`).
- Replace the sample patient reviews in `testimonials` (both locale files) with real ones, used with the patients' permission.
