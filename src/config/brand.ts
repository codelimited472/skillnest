/**
 * CENTRAL BRAND CONFIGURATION
 * ---------------------------------------------------------------
 * Change the company name, tagline, contact details and navigation here.
 * Colours live in src/app/globals.css (the `--brand-*` variables).
 * The logo mark is in src/components/ui/Logo.tsx.
 *
 * Anything wrapped in [square brackets] is a placeholder to replace.
 */

export const brand = {
  name: "edXspace",
  domain: "edxspace.com",
  /** Wordmark components: unified single word edXspace */
  wordmark: { prefix: "ed", highlight: "X", suffix: "space" },
  legalName: "[Registered company name]",
  copyrightYear: 2026,
  tagline: "Bridging the gap between academic learning and industry expectations.",
  shortDescription:
    "A structured employability and placement-training partner for engineering colleges, universities and degree colleges.",
  /** Public site URL – set NEXT_PUBLIC_SITE_URL in Vercel for correct canonical/OG URLs. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://edxspace.com",
  contact: {
    email: "contact@edxspace.com",
    phone: "9916635315",
    location: "HSR Layout, Bangalore",
    address: "HSR Layout, Bangalore",
    /** Set real values (e.g. "hello@edxspace.in") to turn placeholders into live mailto:/tel: links. */
    emailHref: "mailto:contact@edxspace.com",
    phoneHref: "tel:+919916635315",
  },
  social: {
    /** Leave "" to show a non-clickable "coming soon" placeholder. Add full URLs to activate. */
    linkedin: "",
    instagram: "",
    x: "",
    youtube: "",
  },
} as const;

export const navLinks = [
  { label: "Home", href: "/#home" },
  { label: "About Us", href: "/#about" },
  { label: "Our Approach", href: "/#approach" },
  { label: "For Colleges", href: "/#for-colleges" },
  { label: "Contact Us", href: "/#contact" },
] as const;

export const primaryCta = { label: "Partner With Us", href: "/#contact" };

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
] as const;
