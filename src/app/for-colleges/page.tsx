import type { Metadata } from "next";
import { PageHero, Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { collegeFaq } from "@/data/content";

export const metadata: Metadata = {
  title: "For Colleges",
  description:
    "For principals, management and Training & Placement Officers: how edXspace customizes programs, selects instructors, coordinates schedules and reports student performance.",
  alternates: { canonical: "/for-colleges" },
  openGraph: { title: "For Colleges – edXspace", description: "Request a customized training proposal for your institution." },
};

export default function ForCollegesPage() {
  return (
    <>
      <PageHero
        eyebrow="For Colleges"
        title="A training partner your placement cell can rely on"
        text="Written for principals, management and Training & Placement Officers: the questions you are likely to ask, answered plainly."
      >
        <Button href="#enquiry" variant="light" arrow>Request a Training Proposal</Button>
      </PageHero>

      <Section>
        <SectionHeading eyebrow="Your questions" title="What colleges ask before partnering" />
        <ul className="mt-12 grid gap-6 md:grid-cols-2">
          {collegeFaq.map((f, i) => (
            <li key={f.q}>
              <Reveal delay={(i % 2) * 0.07} className="h-full">
                <article className="h-full rounded-2xl border border-line p-7">
                  <div className="flex items-center gap-3">
                    <span className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-violet-subtle text-violet-dark border border-violet-border/60">
                      <Icon name={f.icon} className="h-5 w-5" />
                    </span>
                    <h3 className="text-lg font-bold text-navy">{f.q}</h3>
                  </div>
                  <p className="mt-4 text-sm leading-relaxed text-muted">{f.a}</p>
                </article>
              </Reveal>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Reporting" title="What your management and placement cell receive" align="center" />
        <ul className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-3">
          {[
            { t: "Student-level reports", d: "Baseline and final scores by topic, strengths and areas to improve.", icon: "file" as const },
            { t: "Batch-level analysis", d: "Improvement over baseline and where the group needs further support.", icon: "chart" as const },
            { t: "Attendance records", d: "Session-wise attendance so participation is visible to the college.", icon: "clipboard" as const },
          ].map((r) => (
            <li key={r.t} className="rounded-2xl bg-white p-7 ring-1 ring-line">
              <span className="flex h-11 w-11 items-center justify-center rounded-full bg-navy text-amber-light"><Icon name={r.icon} className="h-5 w-5" /></span>
              <h3 className="mt-4 font-bold text-navy">{r.t}</h3>
              <p className="mt-1.5 text-sm text-muted">{r.d}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section id="enquiry" className="scroll-mt-20">
        <div className="grid gap-12 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
          <div>
            <SectionHeading
              eyebrow="Partnership enquiry"
              title="Request a Training Proposal"
              text="Share a few details about your institution. We will review your requirements and respond with a proposed program structure."
            />
            <ul className="mt-8 space-y-3 text-sm text-muted">
              {["No obligation: the first conversation is about understanding your needs", "Programs customized to your calendar and student levels", "Sample reports shared on request"].map((t) => (
                <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-violet-dark" strokeWidth={2.4} />{t}</li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-line bg-white p-6 shadow-lg shadow-navy/5 sm:p-9">
            <EnquiryForm variant="college" id="college-enquiry" submitLabel="Request a Training Proposal" />
          </div>
        </div>
      </Section>
    </>
  );
}

