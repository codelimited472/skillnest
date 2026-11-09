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
  name: "Skillnest",
  /** Wordmark split so the second part can be highlighted. Set accent to "" for a single-colour name. */
  wordmark: { main: "Skill", accent: "nest" },
  legalName: "[Registered company name]",
  copyrightYear: 2026,
  tagline: "Bridging the gap between academic learning and industry expectations.",
  shortDescription:
    "A structured employability and placement-training partner for engineering colleges, universities and degree colleges.",
  /** Public site URL – set NEXT_PUBLIC_SITE_URL in Vercel for correct canonical/OG URLs. */
  siteUrl: process.env.NEXT_PUBLIC_SITE_URL ?? "https://skillnest.example",
  contact: {
    email: "[contact@yourdomain.com]",
    phone: "[+91 00000 00000]",
    location: "[City, State, India]",
    address: "[Office address]",
    /** Set real values (e.g. "hello@skillnest.in") to turn placeholders into live mailto:/tel: links. */
    emailHref: "" as string,
    phoneHref: "" as string,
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
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Programs", href: "/programs" },
  { label: "Our Approach", href: "/approach" },
  { label: "For Colleges", href: "/for-colleges" },
  { label: "Contact Us", href: "/contact" },
] as const;

export const primaryCta = { label: "Partner With Us", href: "/for-colleges#enquiry" };

export const legalLinks = [
  { label: "Privacy Policy", href: "/privacy" },
  { label: "Terms and Conditions", href: "/terms" },
] as const;
