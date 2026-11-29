import type { Metadata } from "next";
import { PageHero, Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/HomeSections";
import { engagementProcess } from "@/data/content";

export const metadata: Metadata = {
  title: "Our Approach",
  description:
    "How an edXspace institutional engagement works, from initial consultation and student assessment to training execution and final performance reporting.",
  alternates: { canonical: "/approach" },
  openGraph: { title: "Our Approach – edXspace", description: "An end-to-end, measurable engagement process for colleges." },
};

export default function ApproachPage() {
  return (
    <>
      <PageHero
        eyebrow="Our Approach"
        title="A clear process from first meeting to final report"
        text="Every institutional engagement follows eight defined stages, each with a tangible output the college can review."
      >
        <Button href="/for-colleges#enquiry" variant="light" arrow>Start with a consultation</Button>
      </PageHero>

      <Section>
        <SectionHeading
          eyebrow="Engagement process"
          title="Eight stages, one accountable partner"
          text="Read left to right, top to bottom. The output beneath each stage is what the college receives at that point."
        />
        <ol className="relative mt-14 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
          {engagementProcess.map((s, i) => (
            <li key={s.title} className="relative">
              {/* connector line to next step (desktop) */}
              {i % 4 !== 3 && (
                <span aria-hidden="true" className="absolute left-12 right-[-1.5rem] top-6 hidden h-px bg-violet/30 lg:block" />
              )}
              <Reveal delay={(i % 4) * 0.06} className="h-full">
                <div className="relative z-10 flex h-12 w-12 items-center justify-center rounded-full bg-navy font-display text-base font-bold text-white ring-4 ring-white">{i + 1}</div>
                <h3 className="mt-4 text-base font-bold text-navy">{s.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{s.text}</p>
                <p className="mt-4 inline-flex items-center gap-2 rounded-md bg-violet-subtle border border-violet-border/60 px-2.5 py-1.5 text-xs font-semibold text-violet-dark">
                  <Icon name="file" className="h-3.5 w-3.5" />
                  Output: {s.output}
                </p>
              </Reveal>
            </li>
          ))}
        </ol>
      </Section>

      <Section tone="surface">
        <SectionHeading eyebrow="Working together" title="Who does what" align="center" />
        <div className="mx-auto mt-12 grid max-w-5xl gap-6 md:grid-cols-2">
          <Reveal>
            <div className="h-full rounded-2xl bg-white p-8 ring-1 ring-line">
              <h3 className="text-lg font-bold text-navy">What the college provides</h3>
              <ul className="mt-5 space-y-3 text-sm text-muted">
                {["A single point of contact, typically the Training & Placement Officer", "Classrooms and basic infrastructure for sessions", "Batch lists, timetable windows and attendance support", "Access to students for baseline and final assessments"].map((t) => (
                  <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-violet-dark" strokeWidth={2.4} />{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
          <Reveal delay={0.08}>
            <div className="h-full rounded-2xl bg-navy p-8 text-white">
              <h3 className="text-lg font-bold">What edXspace provides</h3>
              <ul className="mt-5 space-y-3 text-sm text-white/80">
                {["Curriculum design and session plans", "Qualified instructors and teaching materials", "Assessments, practice tests and mock placement tests", "Attendance records and performance reports"].map((t) => (
                  <li key={t} className="flex gap-3"><Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-amber-light" strokeWidth={2.4} />{t}</li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

