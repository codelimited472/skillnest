# Skillnest – Institutional Website

Corporate website for a B2B campus employability and placement-training company, built for Next.js, TypeScript and Tailwind CSS, ready for Vercel.

> **Skillnest is a working name.** Everything brand-related is centralised so it can be changed in minutes (see below).

## Pages

| Route | Purpose |
|---|---|
| `/` | Home: hero, focus areas, about, programs, methodology, formats, why choose us, instructor network, assessment dashboard preview, CTA |
| `/about` | Story, mission, vision, philosophy, approach, belief |
| `/programs` | Six program areas with topics, audience, outcomes, format and enquiry CTAs |
| `/approach` | Eight-stage engagement process diagram |
| `/for-colleges` | Answers for principals / TPOs + institutional enquiry form ("Request a Training Proposal") |
| `/contact` | Contact form and business enquiry details |
| `/privacy`, `/terms` | **Draft** legal pages, which must be reviewed by a professional |
| `/api/enquiry` | Validated form endpoint (delivers only when configured) |
| `/sitemap.xml`, `/robots.txt`, `/opengraph-image` | SEO assets |

Strategy documents are in [`docs/`](./docs): [competitor analysis](./docs/COMPETITOR_ANALYSIS.md) and [implementation plan](./docs/IMPLEMENTATION_PLAN.md).

## Run locally

```bash
npm install
npm run dev        # http://localhost:3000
npm run build && npm start
```

Fonts (Inter, Plus Jakarta Sans) are fetched from Google Fonts at build time, so the build machine needs internet access (Vercel has it).

## Changing the company name and branding

| What | Where |
|---|---|
| Name, wordmark, tagline, description, site URL | `src/config/brand.ts` (`brand`) |
| Navigation links and primary CTA | `src/config/brand.ts` (`navLinks`, `primaryCta`) |
| Colours | `src/app/globals.css` (`--brand-*` variables at the top) |
| Logo mark | `src/components/ui/Logo.tsx` (replace the `<svg>` in `LogoMark`, or use a `next/image` of your file) |
| Fonts | `src/app/layout.tsx` |
| Favicon | replace `src/app/favicon.ico` |
| Open Graph image | `src/app/opengraph-image.tsx` (reads the brand config) |
| Photography | `public/images/` (`hero.jpg`, `classroom.jpg`, `instructor.jpg`) |

> The three photographs are **AI-generated illustrative images** and are labelled "Illustrative" on the site. Replace them with real photography of your own sessions when available.

Also search the project for the text `[Placeholder]` and `[` brackets (e.g. in `src/data/content.ts`, About page, legal pages) to find copy to replace.

## Adding real contact information

Edit `src/config/brand.ts`:

```ts
contact: {
  email: "hello@yourdomain.com",
  emailHref: "mailto:hello@yourdomain.com",   // makes it a clickable link
  phone: "+91 98765 43210",
  phoneHref: "tel:+919876543210",
  location: "Bengaluru, Karnataka, India",
},
social: { linkedin: "https://www.linkedin.com/company/…", instagram: "", x: "", youtube: "" },
```

Social icons with an empty URL render as inactive (non-clickable) placeholders in the footer, and become real links once you add a URL.

## Making the enquiry forms actually deliver

The forms validate on the client and on the server. **Until you configure delivery, submitting shows a clear message that the enquiry was NOT sent**. Nothing is faked.

Configure one option in Vercel → Project → Settings → Environment Variables (see `.env.example`):

**A. Email via Resend**: create an account at resend.com, verify your sending domain, then set
`RESEND_API_KEY`, `ENQUIRY_TO_EMAIL`, `ENQUIRY_FROM_EMAIL`.

**B. Webhook**: set `ENQUIRY_WEBHOOK_URL` to a Zapier / Make / Google Apps Script / CRM endpoint. It receives JSON: `{ subject, variant, submittedAt, fields }`.

Redeploy after adding variables. Test with a real submission.

## Adding or editing programs

Append an object to `programs` in `src/data/programs.ts`. It will appear on the home page, Programs page, footer and the enquiry dropdown automatically. Other content (process steps, formats, FAQ) is in `src/data/content.ts`.

## Deploying to Vercel

1. Push the project to GitHub/GitLab/Bitbucket.
2. In Vercel choose **Add New → Project**, import the repo (framework preset: Next.js, no config needed).
3. Add environment variables: `NEXT_PUBLIC_SITE_URL` (your final domain) and the enquiry delivery variables.
4. Deploy, then add your custom domain under Settings → Domains.

## Remaining items before going live

- Replace placeholder contact details and social links.
- Configure enquiry delivery and send a test enquiry.
- Have `/privacy` and `/terms` reviewed by a qualified professional and complete the bracketed items.
- Replace AI-generated illustrative images with real photography and add real instructor profiles when available.
- Add real testimonials / case studies / partner logos **only when they genuinely exist**. None are included on purpose.
- Add analytics (e.g. Vercel Analytics) if wanted. Update the Privacy Policy accordingly.

## Tech

Next.js 16 (App Router, Cache Components) · React 19 · TypeScript · Tailwind CSS 4 · Framer Motion.
