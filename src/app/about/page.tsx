import type { Metadata } from "next";
import Image from "next/image";
import { PageHero, Section, SectionHeading } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/HomeSections";
import { principles } from "@/data/content";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "edXspace is an institutional training partner helping colleges close the gap between classroom education and industry recruitment expectations.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About edXspace", description: "An institutional training partner for employability and placement readiness." },
};

export default function AboutPage() {
  return (
    <>
      <PageHero
        eyebrow="About Us"
        title="An institutional training partner for employability"
        text="We help colleges prepare students for the way employers actually recruit, with structured training, honest measurement and transparent reporting."
      />

      <Section>
        <div className="grid gap-12 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <SectionHeading eyebrow="Our Story" title="Why edXspace exists" />
          <Reveal className="space-y-4 text-base leading-relaxed text-muted">
            <p>
              edXspace is a dedicated initiative built around a simple observation: many capable students struggle in
              recruitment not because they lack ability, but because nobody has prepared them for the format of
              aptitude tests, technical rounds, group discussions and interviews.
            </p>
            <p>
              Colleges want to support their students, but building and managing a placement-training team is
              difficult. edXspace exists to be that team: a reliable external partner that plans, delivers and
              measures training, so that the placement cell can focus on its students and recruiters.
            </p>
            <p className="text-sm">
              <strong className="text-navy">[Placeholder]</strong> Add your own founding story here once you are ready to share it.
            </p>
          </Reveal>
        </div>
      </Section>

      <Section tone="surface">
        <div className="grid gap-6 md:grid-cols-2">
          {[
            {
              label: "Our Mission",
              text: "To help colleges prepare every student for professional life by delivering structured, measurable and practical employability training.",
            },
            {
              label: "Our Vision",
              text: "To become a trusted campus employability and skill-development partner for educational institutions across India.",
            },
          ].map((b, i) => (
            <Reveal key={b.label} delay={i * 0.08}>
              <div className={`h-full rounded-2xl p-8 sm:p-10 ${i === 0 ? "bg-navy text-white" : "bg-white ring-1 ring-line"}`}>
                <p className={`text-xs font-semibold uppercase tracking-[0.18em] ${i === 0 ? "text-amber-light" : "text-violet-dark"}`}>{b.label}</p>
                <p className={`mt-4 font-display text-xl font-semibold leading-snug sm:text-2xl ${i === 0 ? "" : "text-navy"}`}>{b.text}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section>
        <SectionHeading eyebrow="Our Philosophy" title="Four principles behind every program" />
        <ul className="mt-12 grid gap-px overflow-hidden rounded-2xl border border-line bg-line sm:grid-cols-2">
          {principles.map((p, i) => (
            <li key={p.title} className="bg-white p-8">
              <span className="font-display text-3xl font-bold text-violet/30">0{i + 1}</span>
              <h3 className="mt-3 text-lg font-bold text-navy">{p.title}</h3>
              <p className="mt-2 text-sm leading-relaxed text-muted">{p.text}</p>
            </li>
          ))}
        </ul>
      </Section>

      <Section tone="surface">
        <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
          <div>
            <SectionHeading eyebrow="Our Approach" title="Employability training, run like a project" />
            <Reveal className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                We start by understanding the institution, then measure student skill levels before designing
                anything. Training is delivered by qualified instructors using structured materials, checked through
                regular assessments, and summarized in reports for management.
              </p>
              <p>
                The result is a programme that is customized, accountable and easy for a college to run alongside
                its academic calendar.
              </p>
              <div className="pt-2"><Button href="/approach" variant="secondary" arrow>See the full process</Button></div>
            </Reveal>
          </div>
          <Reveal>
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image src="/images/classroom.jpg" alt="Students collaborating during a practical session" fill sizes="(min-width: 1024px) 560px, 100vw" className="object-cover" />
            </div>
          </Reveal>
        </div>
      </Section>

      <Section>
        <div className="grid gap-10 lg:grid-cols-[1fr_1.2fr] lg:gap-16">
          <SectionHeading
            eyebrow="Our Belief"
            title="Classroom education needs to be complemented by industry-oriented learning"
          />
          <Reveal className="space-y-4 text-base leading-relaxed text-muted">
            <p>
              Academic programmes are designed to build deep subject knowledge over several years. Recruitment,
              however, tests a different set of skills under time pressure: speed and accuracy in aptitude, clarity in
              communication, problem solving in code, and composure in interviews.
            </p>
            <p>
              These skills are learnable, but they are rarely part of the regular timetable. Targeted, practice-led
              training alongside the curriculum helps students turn what they know into what employers can see.
            </p>
            <p>
              edXspace does not replace the college&apos;s teaching. It complements it, working as a professional
              institutional partner.
            </p>
          </Reveal>
        </div>
      </Section>

      <CtaBand />
    </>
  );
}

