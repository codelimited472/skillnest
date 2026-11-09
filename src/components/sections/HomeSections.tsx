import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import Icon from "@/components/ui/Icon";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { focusAreas, methodology, formats, whyChoose, instructorPillars } from "@/data/content";
import { programs } from "@/data/programs";
import Link from "next/link";
import Dashboard from "./Dashboard";
import { assessmentSteps } from "@/data/content";

export function FocusStrip() {
  return (
    <section aria-labelledby="focus-heading" className="border-b border-line bg-white">
      <Container className="py-10">
        <h2 id="focus-heading" className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Where we work with institutions
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-x-4 gap-y-6 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-line">
          {focusAreas.map((a) => (
            <li key={a.label} className="flex flex-col items-center gap-3 px-3 text-center">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal/10 text-teal-dark">
                <Icon name={a.icon} className="h-5 w-5" />
              </span>
              <span className="text-sm font-semibold text-navy">{a.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function AboutSnippet() {
  return (
    <Section tone="surface">
      <div className="grid items-center gap-12 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl">
              <Image
                src="/images/classroom.jpg"
                alt="Students working together on laptops and notebooks in a practical training workshop"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <div aria-hidden="true" className="absolute -bottom-4 -right-4 -z-10 h-full w-full rounded-2xl bg-teal/15" />
          </div>
        </Reveal>
        <div>
          <SectionHeading
            eyebrow="About Skillnest"
            title="Transforming Academic Potential Into Professional Readiness."
          />
          <Reveal delay={0.08}>
            <div className="mt-6 space-y-4 text-base leading-relaxed text-muted">
              <p>
                Graduates often leave college with strong subject knowledge but little preparation for the way
                employers actually recruit: timed aptitude tests, coding rounds, group discussions and interviews.
              </p>
              <p>
                Skillnest partners with colleges to close that gap. We design training around each institution&apos;s
                students, deliver it through qualified instructors, measure improvement with assessments, and report
                the results back to management and the placement cell.
              </p>
            </div>
            <div className="mt-8">
              <Button href="/about" variant="secondary" arrow>More about us</Button>
            </div>
          </Reveal>
        </div>
      </div>
    </Section>
  );
}

export function ProgramsGrid() {
  return (
    <Section id="programs">
      <div className="flex flex-col justify-between gap-6 md:flex-row md:items-end">
        <SectionHeading
          eyebrow="Our Training Programs"
          title="Modular programs for every stage of placement preparation"
          text="Colleges choose the modules they need. Each can be combined, sequenced and scaled to the batch."
        />
        <Reveal><Button href="/programs" variant="secondary" arrow>View program details</Button></Reveal>
      </div>

      <ul className="mt-12 grid gap-6 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={(i % 3) * 0.07} className="h-full">
              <Link
                href={`/programs#${p.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-7 transition-all duration-300 hover:-translate-y-1 hover:border-teal/50 hover:shadow-xl hover:shadow-navy/5"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-12 w-12 items-center justify-center rounded-xl bg-navy text-teal-light">
                    <Icon name={p.icon} className="h-6 w-6" />
                  </span>
                  <span className="font-display text-sm font-semibold text-line">0{i + 1}</span>
                </div>
                <h3 className="mt-6 text-xl font-bold text-navy">{p.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-muted">{p.summary}</p>
                <ul className="mt-5 flex flex-wrap gap-2" aria-label={`${p.title} topics`}>
                  {p.topics.slice(0, 4).map((t) => (
                    <li key={t} className="rounded-full bg-surface px-3 py-1 text-xs font-medium text-ink/80">{t}</li>
                  ))}
                  {p.topics.length > 4 && (
                    <li className="rounded-full px-1 py-1 text-xs font-medium text-teal-dark">+{p.topics.length - 4} more</li>
                  )}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-6 text-sm font-semibold text-teal-dark">
                  Topics & outcomes
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-sm text-muted">
        Need a subject that isn&apos;t listed? Programs are modular – tell us what your students need.
      </p>
    </Section>
  );
}

export function Methodology() {
  return (
    <Section tone="surface">
      <SectionHeading
        eyebrow="Our Training Methodology"
        title="Seven steps from requirement to report"
        text="Every engagement follows the same disciplined process, so colleges know what happens, when, and what they will receive."
        align="center"
      />
      <ol className="relative mx-auto mt-14 max-w-4xl">
        <div aria-hidden="true" className="absolute bottom-4 left-5 top-4 w-px bg-teal/30 md:left-1/2" />
        {methodology.map((s, i) => {
          const right = i % 2 === 1;
          return (
            <li key={s.title} className="relative pb-10 pl-16 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
              <span className="absolute left-0 top-0 flex h-10 w-10 items-center justify-center rounded-full bg-navy font-display text-sm font-bold text-white ring-4 ring-surface md:left-1/2 md:-translate-x-1/2">
                {i + 1}
              </span>
              <Reveal className={`md:col-span-1 ${right ? "md:col-start-2" : "md:text-right"}`}>
                <h3 className="text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted">{s.text}</p>
              </Reveal>
            </li>
          );
        })}
      </ol>
    </Section>
  );
}

export function Formats() {
  return (
    <Section tone="navy">
      <div className="grid gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            onDark
            eyebrow="Training Formats"
            title="Choose how your college engages with us"
            text="Programs are customized around your academic calendar, student levels and institutional requirements. The formats below are starting points, not fixed packages."
          />
          <Reveal delay={0.1}>
            <div className="mt-8"><Button href="/for-colleges#enquiry" variant="light" arrow>Request a Training Proposal</Button></div>
          </Reveal>
        </div>
        <ul className="divide-y divide-white/15 border-y border-white/15">
          {formats.map((f) => (
            <li key={f.title}>
              <Reveal className="flex gap-5 py-6">
                <span className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-teal-light">
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-1 text-sm leading-relaxed text-white/70">{f.detail}</p>
                </div>
              </Reveal>
            </li>
          ))}
        </ul>
      </div>
    </Section>
  );
}

export function WhyChoose() {
  return (
    <Section>
      <SectionHeading eyebrow="Why Choose Skillnest?" title="Built around what placement cells actually need" />
      <ul className="mt-12 grid gap-x-10 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
        {whyChoose.map((w, i) => (
          <li key={w.title}>
            <Reveal delay={(i % 4) * 0.06}>
              <span className="flex h-12 w-12 items-center justify-center rounded-full border border-teal/30 bg-teal/10 text-teal-dark">
                <Icon name={w.icon} className="h-5 w-5" />
              </span>
              <h3 className="mt-4 text-base font-bold text-navy">{w.title}</h3>
              <p className="mt-1.5 text-sm leading-relaxed text-muted">{w.text}</p>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Instructors() {
  return (
    <Section tone="surface">
      <div className="grid items-center gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[3/4] overflow-hidden rounded-2xl lg:max-h-[600px]">
            <Image
              src="/images/instructor.jpg"
              alt="A trainer leading an interactive session with college students"
              fill
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-cover object-center"
            />
          </div>
          <p className="mt-2 text-xs text-muted">Illustrative image – not a Skillnest instructor profile.</p>
        </Reveal>
        <div>
          <SectionHeading
            eyebrow="Our Instructor Network"
            title="Subject-matter experts, held to one standard"
            text="Skillnest works with experienced subject-matter experts and industry professionals who deliver specialized training programs under a common curriculum and quality framework."
          />
          <ul className="mt-8 space-y-5">
            {instructorPillars.map((p) => (
              <li key={p.title}>
                <Reveal className="flex gap-4">
                  <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white text-teal-dark shadow-sm ring-1 ring-line">
                    <Icon name={p.icon} className="h-5 w-5" />
                  </span>
                  <div>
                    <h3 className="font-bold text-navy">{p.title}</h3>
                    <p className="text-sm text-muted">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-8 rounded-lg border border-dashed border-navy/25 p-4 text-sm text-muted">
            <strong className="text-navy">[Placeholder]</strong> Instructor profiles and credentials will be added here once instructors are onboarded.
          </p>
        </div>
      </div>
    </Section>
  );
}

export function Assessment() {
  return (
    <Section id="assessment">
      <div className="grid items-start gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14">
        <div>
          <SectionHeading
            eyebrow="Assessment and Performance Tracking"
            title="Improvement you can measure, not just claim"
            text="Every batch is assessed before, during and after training, so management can see exactly where students started and how far they have come."
          />
          <ol className="mt-8 space-y-4">
            {assessmentSteps.map((s, i) => (
              <li key={s.title}>
                <Reveal className="flex gap-4">
                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-teal/10 font-display text-sm font-bold text-teal-dark">{i + 1}</span>
                  <p className="text-sm leading-relaxed text-muted">
                    <strong className="text-navy">{s.title}.</strong> {s.text}
                  </p>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Reveal><Dashboard /></Reveal>
      </div>
    </Section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-navy text-white">
      <Container className="relative py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-3xl font-bold leading-tight sm:text-4xl">Let&apos;s Build a More Employable Generation Together.</h2>
          <p className="mt-4 text-base text-white/75 sm:text-lg">
            Partner with Skillnest to equip your students with the skills and confidence needed to succeed in their careers.
          </p>
          <div className="mt-8 flex justify-center">
            <Button href="/for-colleges#enquiry" variant="light" arrow>Discuss a Partnership</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

