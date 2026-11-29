import Image from "next/image";
import Reveal from "@/components/ui/Reveal";
import Button from "@/components/ui/Button";
import Icon, { type UiIconName } from "@/components/ui/Icon";
import { Container, Section, SectionHeading } from "@/components/ui/Section";
import { focusAreas, methodology, formats, whyChoose, instructorPillars, assessmentSteps } from "@/data/content";
import { programs } from "@/data/programs";
import Link from "next/link";
import Dashboard from "./Dashboard";
import EnquiryForm from "@/components/forms/EnquiryForm";
import { brand } from "@/config/brand";

export function FocusStrip() {
  return (
    <section aria-labelledby="focus-heading" className="border-b border-line bg-white">
      <Container className="py-8 sm:py-10">
        <h2 id="focus-heading" className="text-center text-xs font-semibold uppercase tracking-[0.18em] text-muted">
          Where we work with institutions
        </h2>
        <ul className="mt-6 grid grid-cols-2 gap-3 sm:gap-4 sm:grid-cols-3 lg:grid-cols-5 lg:divide-x lg:divide-line">
          {focusAreas.map((a, i) => (
            <li
              key={a.label}
              className={`flex flex-col items-center gap-2.5 p-2 sm:px-3 text-center ${
                i === 4 ? "col-span-2 sm:col-span-1" : ""
              }`}
            >
              <span className="flex h-10 w-10 sm:h-11 sm:w-11 items-center justify-center rounded-xl bg-violet-subtle text-violet-dark border border-violet-border/60">
                <Icon name={a.icon} className="h-5 w-5" />
              </span>
              <span className="text-xs sm:text-sm font-semibold text-navy">{a.label}</span>
            </li>
          ))}
        </ul>
      </Container>
    </section>
  );
}

export function AboutSnippet() {
  return (
    <Section id="about" tone="surface">
      <div className="grid items-center gap-8 lg:grid-cols-2 lg:gap-16">
        <Reveal>
          <div className="relative">
            <div className="relative aspect-[4/3] overflow-hidden rounded-2xl shadow-lg shadow-navy/5">
              <Image
                src="/images/classroom.jpg"
                alt="Students working together on laptops and notebooks in a practical training workshop"
                fill
                sizes="(min-width: 1024px) 560px, 100vw"
                className="object-cover"
              />
            </div>
            <div aria-hidden="true" className="absolute -bottom-2.5 -right-2.5 sm:-bottom-4 sm:-right-4 -z-10 h-full w-full rounded-2xl bg-violet/10" />
          </div>
        </Reveal>
        <div>
          <SectionHeading
            eyebrow="About edXspace"
            title="Transforming Academic Potential Into Professional Readiness."
          />
          <Reveal delay={0.08}>
            <div className="mt-4 sm:mt-6 space-y-3 sm:space-y-4 text-sm sm:text-base leading-relaxed text-muted">
              <p>
                Graduates often leave college with strong subject knowledge but little preparation for the way
                employers actually recruit: timed aptitude tests, coding rounds, group discussions and interviews.
              </p>
              <p>
                edXspace partners with colleges to close that gap. We design training around each institution&apos;s
                students, deliver it through qualified instructors, measure improvement with assessments, and report
                the results back to management and the placement cell.
              </p>
            </div>
            <div className="mt-6 sm:mt-8">
              <Button href="/about" variant="secondary" arrow className="w-full sm:w-auto">More about us</Button>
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
      </div>

      <ul className="mt-8 sm:mt-12 grid gap-4 sm:gap-6 md:grid-cols-2 lg:grid-cols-3">
        {programs.map((p, i) => (
          <li key={p.slug}>
            <Reveal delay={(i % 3) * 0.07} className="h-full">
              <Link
                href={`/programs#${p.slug}`}
                className="group flex h-full flex-col rounded-2xl border border-line bg-white p-5 sm:p-7 transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-xl hover:shadow-navy/5"
              >
                <div className="flex items-start justify-between">
                  <span className="flex h-11 w-11 sm:h-12 sm:w-12 items-center justify-center rounded-xl bg-navy text-amber-light transition-colors duration-200 group-hover:bg-violet-dark group-hover:text-white">
                    <Icon name={p.icon} className="h-5 w-5 sm:h-6 sm:w-6" />
                  </span>
                  <span className="font-display text-sm font-semibold text-line">0{i + 1}</span>
                </div>
                <h3 className="mt-5 sm:mt-6 text-lg sm:text-xl font-bold text-navy">{p.title}</h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">{p.summary}</p>
                <ul className="mt-4 sm:mt-5 flex flex-wrap gap-1.5 sm:gap-2" aria-label={`${p.title} topics`}>
                  {p.topics.slice(0, 4).map((t) => (
                    <li key={t} className="rounded-full bg-surface px-2.5 sm:px-3 py-1 text-xs font-medium text-ink/80">{t}</li>
                  ))}
                  {p.topics.length > 4 && (
                    <li className="rounded-full px-1 py-1 text-xs font-medium text-violet-dark">+{p.topics.length - 4} more</li>
                  )}
                </ul>
                <span className="mt-auto inline-flex items-center gap-1.5 pt-5 sm:pt-6 text-xs sm:text-sm font-semibold text-violet-dark">
                  Topics & outcomes
                  <Icon name="arrow" className="h-4 w-4 transition-transform group-hover:translate-x-1" />
                </span>
              </Link>
            </Reveal>
          </li>
        ))}
      </ul>
      <p className="mt-6 sm:mt-8 text-xs sm:text-sm text-muted">
        Need a subject that isn&apos;t listed? Programs are modular – tell us what your students need.
      </p>
    </Section>
  );
}

export function Methodology() {
  return (
    <Section id="approach" tone="surface">
      <SectionHeading
        eyebrow="Our Training Methodology"
        title="Seven steps from requirement to report"
        text="Every engagement follows the same disciplined process, so colleges know what happens, when, and what they will receive."
        align="center"
      />
      <ol className="relative mx-auto mt-10 sm:mt-14 max-w-4xl">
        <div aria-hidden="true" className="absolute bottom-4 left-4 sm:left-5 top-4 w-px bg-violet/30 md:left-1/2" />
        {methodology.map((s, i) => {
          const right = i % 2 === 1;
          return (
            <li key={s.title} className="relative pb-7 pl-12 sm:pb-10 sm:pl-16 last:pb-0 md:grid md:grid-cols-2 md:gap-16 md:pl-0">
              <span className="absolute left-0 top-0 flex h-8 w-8 sm:h-10 sm:w-10 items-center justify-center rounded-full bg-navy font-display text-xs sm:text-sm font-bold text-white ring-4 ring-surface md:left-1/2 md:-translate-x-1/2">
                {i + 1}
              </span>
              <Reveal className={`md:col-span-1 ${right ? "md:col-start-2" : "md:text-right"}`}>
                <h3 className="text-base sm:text-lg font-bold text-navy">{s.title}</h3>
                <p className="mt-1 text-xs sm:text-sm leading-relaxed text-muted">{s.text}</p>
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
    <Section id="for-colleges" tone="navy">
      <div className="grid gap-8 sm:gap-12 lg:grid-cols-[0.9fr_1.1fr] lg:gap-16">
        <div>
          <SectionHeading
            onDark
            eyebrow="Training Formats"
            title="Choose how your college engages with us"
            text="Programs are customized around your academic calendar, student levels and institutional requirements. The formats below are starting points, not fixed packages."
          />
          <Reveal delay={0.1}>
            <div className="mt-6 sm:mt-8">
              <Button href="#contact" variant="light" arrow className="w-full sm:w-auto">Request a Training Proposal</Button>
            </div>
          </Reveal>
        </div>
        <ul className="divide-y divide-white/15 border-y border-white/15">
          {formats.map((f) => (
            <li key={f.title}>
              <Reveal className="flex gap-4 sm:gap-5 py-4 sm:py-6">
                <span className="mt-0.5 flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-xl bg-white/10 text-amber-light">
                  <Icon name={f.icon} className="h-5 w-5" />
                </span>
                <div>
                  <h3 className="text-base sm:text-lg font-semibold text-white">{f.title}</h3>
                  <p className="mt-1 text-xs sm:text-sm leading-relaxed text-white/70">{f.detail}</p>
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
    <Section tone="surface" id="why-choose">
      <SectionHeading
        eyebrow="Why Choose edXspace?"
        title="Built around what placement cells actually need"
        text="We act as a dedicated partner to your institution's placement cell, delivering structured preparation that produces measurable campus hiring outcomes."
        align="center"
      />
      <ul className="mt-8 sm:mt-12 grid gap-4 sm:gap-6 sm:grid-cols-2 lg:grid-cols-4">
        {whyChoose.map((w, i) => (
          <li key={w.title} className="h-full">
            <Reveal delay={(i % 4) * 0.05} className="h-full">
              <div className="group flex h-full flex-col justify-between rounded-2xl border border-line bg-white p-5 sm:p-6 shadow-xs transition-all duration-300 hover:-translate-y-1 hover:border-violet/40 hover:shadow-lg hover:shadow-navy/5">
                <div>
                  <div className="flex items-center justify-between">
                    <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-violet-subtle text-violet-dark transition-colors duration-300 group-hover:bg-navy group-hover:text-amber-light">
                      <Icon name={w.icon} className="h-5 w-5" />
                    </span>
                    <span className="font-display text-xs font-bold text-muted/50 transition-colors group-hover:text-violet-dark">
                      0{i + 1}
                    </span>
                  </div>
                  <h3 className="mt-4 text-base font-bold text-navy transition-colors group-hover:text-violet-dark">
                    {w.title}
                  </h3>
                  <p className="mt-2 text-xs sm:text-sm leading-relaxed text-muted">
                    {w.text}
                  </p>
                </div>
              </div>
            </Reveal>
          </li>
        ))}
      </ul>
    </Section>
  );
}

export function Instructors() {
  return (
    <Section tone="white">
      <div className="grid items-center gap-8 sm:gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-16">
        <Reveal className="mx-auto w-full max-w-sm lg:max-w-none">
          <div className="relative aspect-[4/3] sm:aspect-[3/4] overflow-hidden rounded-2xl lg:max-h-[600px] shadow-lg shadow-navy/5">
            <Image
              src="/images/instructor.jpg"
              alt="A trainer leading an interactive session with college students"
              fill
              sizes="(min-width: 1024px) 480px, 90vw"
              className="object-cover object-center"
            />
          </div>
        </Reveal>
        <div>
          <SectionHeading
            eyebrow="Our Instructor Network"
            title="Subject-matter experts, held to one standard"
            text="edXspace works with experienced subject-matter experts and industry professionals who deliver specialized training programs under a common curriculum and quality framework."
          />
          <ul className="mt-6 sm:mt-8 space-y-4 sm:space-y-5">
            {instructorPillars.map((p) => (
              <li key={p.title}>
                <Reveal className="flex gap-3.5 sm:gap-4">
                  <span className="mt-0.5 flex h-9 w-9 sm:h-10 sm:w-10 shrink-0 items-center justify-center rounded-lg bg-violet-subtle text-violet-dark border border-violet-border/60 shadow-xs">
                    <Icon name={p.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div>
                    <h3 className="text-sm sm:text-base font-bold text-navy">{p.title}</h3>
                    <p className="text-xs sm:text-sm text-muted">{p.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ul>
          <p className="mt-6 sm:mt-8 rounded-lg border border-dashed border-navy/25 p-3.5 sm:p-4 text-xs sm:text-sm text-muted">
            <strong className="text-navy">[Placeholder]</strong> Instructor profiles and credentials will be added here once instructors are onboarded.
          </p>
        </div>
      </div>
    </Section>
  );
}

export function Assessment() {
  return (
    <Section id="assessment" className="overflow-hidden">
      <div className="grid items-start gap-8 sm:gap-12 lg:grid-cols-[0.85fr_1.15fr] lg:gap-14 min-w-0">
        <div className="min-w-0">
          <SectionHeading
            eyebrow="Assessment and Performance Tracking"
            title="Improvement you can measure, not just claim"
            text="Every batch is assessed before, during and after training, so management can see exactly where students started and how far they have come."
          />
          <ol className="mt-6 sm:mt-8 space-y-3 sm:space-y-3.5">
            {assessmentSteps.map((s, i) => (
              <li key={s.title}>
                <Reveal className="flex gap-3 sm:gap-3.5 p-3 sm:p-3.5 rounded-xl border border-line/70 bg-white shadow-xs hover:border-violet/30 hover:shadow-sm transition-all">
                  <span className="flex h-7 w-7 sm:h-8 sm:w-8 shrink-0 items-center justify-center rounded-lg bg-violet-dark text-white font-display text-xs sm:text-sm font-bold shadow-xs">
                    {i + 1}
                  </span>
                  <div>
                    <h3 className="text-xs sm:text-sm font-bold text-navy">{s.title}</h3>
                    <p className="mt-0.5 text-xs text-muted leading-relaxed">{s.text}</p>
                  </div>
                </Reveal>
              </li>
            ))}
          </ol>
        </div>
        <Reveal className="w-full min-w-0 overflow-hidden"><Dashboard /></Reveal>
      </div>
    </Section>
  );
}

export function ContactSection() {
  const { contact } = brand;
  const rows: { icon: UiIconName; label: string; value: string; href?: string }[] = [
    { icon: "mail", label: "Email", value: contact.email, href: contact.emailHref || undefined },
    { icon: "phone", label: "Phone", value: contact.phone, href: contact.phoneHref || undefined },
    { icon: "pin", label: "Location", value: contact.location },
  ];

  return (
    <Section id="contact" tone="surface">
      <SectionHeading
        eyebrow="Contact Us"
        title="Let's talk about your students' placement readiness"
        text="Send us a message or request a customized training proposal for your institution."
        align="center"
      />
      <div className="mt-8 sm:mt-12 grid gap-8 lg:grid-cols-[1.25fr_0.85fr] lg:gap-16">
        <div className="rounded-2xl border border-line bg-white p-4 sm:p-8 shadow-lg shadow-navy/5">
          <h3 className="mb-4 sm:mb-6 text-lg sm:text-xl font-bold text-navy">Send an enquiry</h3>
          <EnquiryForm variant="college" id="home-contact-enquiry" submitLabel="Request Training Proposal" />
        </div>
        <aside aria-label="Direct contact details" className="flex flex-col justify-between">
          <div>
            <h3 className="text-lg sm:text-xl font-bold text-navy">Campus Partnerships & Enquiries</h3>
            <p className="mt-2.5 sm:mt-3 text-xs sm:text-sm leading-relaxed text-muted">
              Partner with edXspace to equip your students with practical aptitude, technical problem solving, and interview confidence to clear campus placement drives.
            </p>
            <ul className="mt-6 sm:mt-8 space-y-4 sm:space-y-6">
              {rows.map((r) => (
                <li key={r.label} className="flex gap-3 sm:gap-4">
                  <span className="flex h-10 w-10 sm:h-11 sm:w-11 shrink-0 items-center justify-center rounded-full bg-navy text-amber-light">
                    <Icon name={r.icon} className="h-4 w-4 sm:h-5 sm:w-5" />
                  </span>
                  <div>
                    <p className="text-[0.65rem] sm:text-xs font-semibold uppercase tracking-wider text-muted">{r.label}</p>
                    {r.href ? (
                      <a href={r.href} className="text-xs sm:text-sm font-medium text-navy hover:text-violet-dark break-all sm:break-normal" {...(r.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>
                        {r.value}
                      </a>
                    ) : (
                      <p className="text-xs sm:text-sm font-medium text-navy">{r.value}</p>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          </div>
          <div className="mt-6 sm:mt-8 rounded-xl border border-amber/25 bg-amber-subtle/80 p-4 sm:p-5 text-xs sm:text-sm text-muted">
            <strong className="font-semibold text-amber-900">For Principals & Placement Cells:</strong> We design custom modules aligned with your academic calendar, conduct baseline assessments, and provide transparent progress reports.
          </div>
        </aside>
      </div>
    </Section>
  );
}

export function CtaBand() {
  return (
    <section className="bg-navy text-white">
      <Container className="relative py-12 sm:py-16 sm:py-20">
        <div className="mx-auto max-w-3xl text-center">
          <h2 className="text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl">
            Ready to elevate your campus placement outcomes?
          </h2>
          <p className="mt-4 text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">
            Partner with edXspace to design a customized training program tailored to your students&apos; curriculum, academic calendar, and recruitment targets.
          </p>
          <div className="mt-8 flex flex-col gap-3 justify-center sm:flex-row">
            <Button href="/for-colleges#enquiry" variant="light" arrow className="w-full sm:w-auto">Request a Training Proposal</Button>
            <Button href="/contact" variant="outlineLight" className="w-full sm:w-auto">Speak to Our Academic Team</Button>
          </div>
        </div>
      </Container>
    </section>
  );
}

