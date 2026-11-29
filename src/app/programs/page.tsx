import type { Metadata } from "next";
import Link from "next/link";
import { PageHero, Section } from "@/components/ui/Section";
import Reveal from "@/components/ui/Reveal";
import Icon from "@/components/ui/Icon";
import Button from "@/components/ui/Button";
import { CtaBand } from "@/components/sections/HomeSections";
import { programs } from "@/data/programs";

export const metadata: Metadata = {
  title: "Training Programs",
  description:
    "Aptitude, logical reasoning, verbal ability, technical training, soft skills and company-specific placement preparation, delivered as customized programs for colleges.",
  alternates: { canonical: "/programs" },
  openGraph: { title: "edXspace Training Programs", description: "Modular placement and employability programs for colleges." },
};

export default function ProgramsPage() {
  return (
    <>
      <PageHero
        eyebrow="Programs"
        title="Training programs designed around your students"
        text="Six modular program areas that colleges can combine and customize by student level, duration and academic calendar."
      >
        <Button href="/for-colleges#enquiry" variant="light" arrow>Request a Training Proposal</Button>
      </PageHero>

      <div className="sticky top-[4.25rem] z-30 border-b border-line bg-white/95 backdrop-blur">
        <nav aria-label="Program sections" className="mx-auto max-w-7xl overflow-x-auto px-5 sm:px-8">
          <ul className="flex min-w-max gap-1 py-2">
            {programs.map((p) => (
              <li key={p.slug}>
                <a href={`#${p.slug}`} className="inline-flex min-h-10 items-center rounded-md px-3 text-sm font-medium text-ink/80 hover:bg-surface hover:text-navy">
                  {p.title.replace("Company-Specific Placement Preparation", "Company-Specific Prep")}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>

      {programs.map((p, i) => (
        <Section key={p.slug} id={p.slug} tone={i % 2 === 0 ? "white" : "surface"} className="scroll-mt-32">
          <div className="grid gap-10 lg:grid-cols-[0.8fr_1.2fr] lg:gap-16">
            <Reveal>
              <span className="flex h-14 w-14 items-center justify-center rounded-xl bg-navy text-amber-light">
                <Icon name={p.icon} className="h-7 w-7" />
              </span>
              <p className="mt-6 text-xs font-semibold uppercase tracking-[0.18em] text-violet-dark">Program 0{i + 1}</p>
              <h2 className="mt-2 text-3xl font-bold text-navy">{p.fullTitle ?? p.title}</h2>
              <p className="mt-4 leading-relaxed text-muted">{p.description}</p>
              <div className="mt-7">
                <Button href={`/for-colleges?program=${p.slug}#enquiry`} arrow>Enquire about this program</Button>
              </div>
            </Reveal>

            <Reveal delay={0.08} className="space-y-8">
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-navy">Topics covered</h3>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {p.topics.map((t) => (
                    <li key={t} className="rounded-full bg-white px-3.5 py-1.5 text-sm font-medium text-ink ring-1 ring-line">{t}</li>
                  ))}
                </ul>
              </div>
              <div className="grid gap-8 sm:grid-cols-2">
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy">Intended audience</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.audience}</p>
                </div>
                <div>
                  <h3 className="text-sm font-bold uppercase tracking-wider text-navy">Suggested format</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted">{p.format}</p>
                </div>
              </div>
              <div>
                <h3 className="text-sm font-bold uppercase tracking-wider text-navy">Learning outcomes</h3>
                <ul className="mt-3 space-y-2">
                  {p.outcomes.map((o) => (
                    <li key={o} className="flex gap-3 text-sm text-ink/90">
                      <Icon name="check" className="mt-0.5 h-4 w-4 shrink-0 text-violet-dark" strokeWidth={2.4} />
                      {o}
                    </li>
                  ))}
                </ul>
              </div>
              {p.note && (
                <p className="flex gap-2.5 rounded-lg bg-white p-4 text-sm text-muted ring-1 ring-line">
                  <Icon name="info" className="mt-0.5 h-4 w-4 shrink-0 text-violet-dark" />
                  {p.note}
                </p>
              )}
            </Reveal>
          </div>
        </Section>
      ))}

      <Section>
        <div className="mx-auto max-w-2xl text-center">
          <h2 className="text-2xl font-bold text-navy">Need a different mix?</h2>
          <p className="mt-3 text-muted">
            Programs are modular. Tell us your students&apos; level and timeline and we will propose a combination that fits. See{" "}
            <Link href="/approach" className="font-semibold text-violet-dark underline underline-offset-4">how we work</Link>.
          </p>
        </div>
      </Section>
      <CtaBand />
    </>
  );
}

