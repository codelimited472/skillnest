import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui/Section";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Terms and Conditions",
  description: `Terms of use for the ${brand.name} website.`,
  alternates: { canonical: "/terms" },
};

export default function TermsPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Terms and Conditions" text="Terms of use for this website." />
      <Section>
        <div className="mx-auto max-w-3xl space-y-6 text-[0.95rem] leading-relaxed text-muted [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy">
          <p className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Draft for review.</strong> This is a general starting template, not legal advice. Have it reviewed by a qualified professional, and complete the bracketed items, before publishing.
          </p>
          <h2>Use of this website</h2>
          <p>This website provides general information about {brand.name}&apos;s training services for educational institutions. By using it you agree to these terms.</p>
          <h2>No offer or guarantee</h2>
          <p>Content on this site is informational and does not constitute a binding offer. Training scope, schedules, fees and deliverables are agreed in a written proposal or agreement with each institution. We do not guarantee any particular placement or assessment outcome.</p>
          <h2>Third-party names</h2>
          <p>Company names mentioned on this website (for example, in company-specific preparation) are used only to describe the kind of assessment preparation offered. {brand.name} is not affiliated with, endorsed by, or a recruiting partner of those companies.</p>
          <h2>Sample content</h2>
          <p>Dashboards, reports and images shown on this website are illustrative samples and do not represent real institutions, students or results.</p>
          <h2>Intellectual property</h2>
          <p>Website content, branding and materials belong to {brand.legalName} unless otherwise stated. Do not reproduce them without permission.</p>
          <h2>Governing law</h2>
          <p>[Specify governing law and jurisdiction, e.g. the laws of India and courts at (city).]</p>
          <h2>Contact</h2>
          <p>Questions about these terms: {brand.contact.email}.</p>
        </div>
      </Section>
    </>
  );
}

