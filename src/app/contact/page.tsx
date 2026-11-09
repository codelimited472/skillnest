import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui/Section";
import Icon, { type UiIconName } from "@/components/ui/Icon";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { brand } from "@/config/brand";

export const metadata: Metadata = {
  title: "Contact Us",
  description: "Get in touch with Skillnest to discuss placement and employability training for your institution.",
  alternates: { canonical: "/contact" },
  openGraph: { title: "Contact Skillnest", description: "Business enquiries for colleges and institutions." },
};

export default function ContactPage() {
  const { contact, social } = brand;
  const rows: { icon: UiIconName; label: string; value: string; href?: string }[] = [
    { icon: "mail", label: "Email", value: contact.email, href: contact.emailHref || undefined },
    { icon: "phone", label: "Phone", value: contact.phone, href: contact.phoneHref || undefined },
    { icon: "pin", label: "Location", value: contact.location },
    { icon: "linkedin", label: "LinkedIn", value: social.linkedin ? "Follow us on LinkedIn" : "[LinkedIn page – to be added]", href: social.linkedin || undefined },
  ];

  return (
    <>
      <PageHero
        eyebrow="Contact Us"
        title="Let's talk about your students' placement readiness"
        text="Send us a short message. We typically start with a conversation to understand your institution before proposing anything."
      />
      <Section>
        <div className="grid gap-12 lg:grid-cols-[1.3fr_0.8fr] lg:gap-16">
          <div className="rounded-2xl border border-line bg-white p-6 shadow-lg shadow-navy/5 sm:p-9">
            <h2 className="mb-6 text-2xl font-bold text-navy">Send an enquiry</h2>
            <EnquiryForm variant="contact" id="contact-enquiry" submitLabel="Send Enquiry" />
          </div>
          <aside aria-label="Business enquiry details">
            <h2 className="text-2xl font-bold text-navy">Business enquiries</h2>
            <p className="mt-3 text-sm leading-relaxed text-muted">
              For partnership and training-program discussions with colleges and universities.
              Representing a college? The <Link href="/for-colleges#enquiry" className="font-semibold text-teal-dark underline underline-offset-4">proposal request form</Link> collects the details we need.
            </p>
            <ul className="mt-8 space-y-6">
              {rows.map((r) => (
                <li key={r.label} className="flex gap-4">
                  <span className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-navy text-teal-light"><Icon name={r.icon} className="h-5 w-5" /></span>
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wider text-muted">{r.label}</p>
                    {r.href ? (
                      <a href={r.href} className="font-medium text-navy hover:text-teal-dark" {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{r.value}</a>
                    ) : (
                      <p className="font-medium text-navy">{r.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </aside>
        </div>
      </Section>
    </>
  );
}
