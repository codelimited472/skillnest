import type { Metadata } from "next";
import { PageHero, Section } from "@/components/ui/Section";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Privacy Policy",
  description: `How ${brand.name} handles information submitted through this website.`,
  alternates: { canonical: "/privacy" },
};

export default function PrivacyPage() {
  return (
    <>
      <PageHero eyebrow="Legal" title="Privacy Policy" text="How we handle information you submit through this website." />
      <Section>
        <div className="mx-auto max-w-3xl space-y-6 text-[0.95rem] leading-relaxed text-muted [&_h2]:mt-8 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-navy [&_ul]:list-disc [&_ul]:space-y-1 [&_ul]:pl-6">
          <p className="rounded-lg border border-amber-300 bg-amber-50 p-4 text-sm text-amber-900">
            <strong>Draft for review.</strong> This is a general starting template, not legal advice. Have it reviewed by a qualified professional, and complete the bracketed items, before publishing.
          </p>
          <h2>Who we are</h2>
          <p>This website is operated by {brand.legalName} (&ldquo;{brand.name}&rdquo;, &ldquo;we&rdquo;). Contact: {brand.contact.email}.</p>
          <h2>Information we collect</h2>
          <p>When you submit an enquiry form we collect the details you enter, which may include your name, designation, institution, email address, phone number, location, approximate student numbers, program interest and message.</p>
          <h2>How we use it</h2>
          <ul>
            <li>To respond to your enquiry and discuss training programs.</li>
            <li>To prepare proposals relevant to your institution.</li>
            <li>To maintain a record of business communication.</li>
          </ul>
          <p>We do not sell your personal information.</p>
          <h2>Service providers</h2>
          <p>Enquiries may be transmitted through an email or workflow provider [name provider(s) once configured] solely to deliver them to us.</p>
          <h2>Retention and your choices</h2>
          <p>We keep enquiry details for as long as needed for the purposes above [specify period]. You may ask us to access, correct or delete your information by writing to the email address above.</p>
          <h2>Cookies and analytics</h2>
          <p>[Describe any analytics or cookies if you add them. At the time of writing this website does not set marketing cookies.]</p>
          <h2>Changes</h2>
          <p>We may update this policy and will post the revised version on this page.</p>
        </div>
      </Section>
    </>
  );
}

