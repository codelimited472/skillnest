# Skillnest – Implementation Plan

## Sitemap
`/` Home · `/about` · `/programs` · `/approach` · `/for-colleges` · `/contact` · `/privacy` · `/terms` · `/sitemap.xml` · `/robots.txt` · `not-found` · `error`

## Stack
Next.js (App Router) · React · TypeScript · Tailwind CSS · Framer Motion. Deployed on Vercel.

## Architecture
```
src/
  config/brand.ts        # name, tagline, colours reference, contact placeholders, socials, nav
  data/                  # programs.ts, process.ts, formats.ts, why.ts (modular content)
  components/
    layout/              # Header, Footer, Container
    ui/                  # Button, Section, Reveal, SectionHeading, Icon, Logo
    home/                # Hero, Focus areas, About, Programs, Methodology, Formats, Why, Instructors, Assessment/Dashboard, CTA
    forms/               # EnquiryForm (shared by /contact and /for-colleges)
  app/
    api/enquiry/route.ts # validated endpoint; delivers only when env configured
    ...pages
```

## Design system
- Colours (CSS variables in `globals.css`, driven from one place): navy `#0B1F3A`, teal `#0E8F8A`, ink, slate neutrals, off-white `#F6F8FA`.
- Type: Plus Jakarta Sans (headings) + Inter (body) via `next/font`.
- Restrained motion: fade/slide-in on scroll only, respects `prefers-reduced-motion`.
- Varied layouts per section (no wall of identical cards).

## Content rules
No fabricated stats, partners, testimonials, trainers or accreditations. Placeholders are explicit (`[Placeholder]`) and live in `brand.ts`. Sample dashboard is labelled "Illustrative sample – not real data". Company-specific prep states that Skillnest has no affiliation with named recruiters.

## Form
Client + server validation; `/api/enquiry` forwards to a Resend email or webhook **only if** env vars are set; otherwise returns a clear "not configured" error and the UI shows the message plus a `mailto:` fallback – never a fake success.

## Assets
AI-generated photography in `public/images` (hero, classroom, instructor), SVG logo mark (component), favicon, OG image generated through `opengraph-image.tsx`.

## Deployment
`npm run build` clean; env vars `ENQUIRY_*` documented in `.env.example` and README.

