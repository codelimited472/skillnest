import Reveal from "./Reveal";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-4 sm:px-6 lg:px-8 ${className}`}>{children}</div>;
}

type Tone = "white" | "surface" | "navy";

export function Section({
  id,
  tone = "white",
  children,
  className = "",
}: {
  id?: string;
  tone?: Tone;
  children: React.ReactNode;
  className?: string;
}) {
  const bg = tone === "navy" ? "bg-navy text-white" : tone === "surface" ? "bg-surface" : "bg-white";
  return (
    <section id={id} className={`${bg} py-12 sm:py-20 lg:py-24 scroll-mt-20 ${className}`}>
      <Container>{children}</Container>
    </section>
  );
}

export function SectionHeading({
  eyebrow,
  title,
  text,
  onDark = false,
  align = "left",
}: {
  eyebrow?: string;
  title: string;
  text?: string;
  onDark?: boolean;
  align?: "left" | "center";
}) {
  return (
    <Reveal className={`max-w-3xl ${align === "center" ? "mx-auto text-center" : ""}`}>
      {eyebrow && (
        <p className={`mb-2.5 text-xs font-semibold uppercase tracking-[0.16em] ${onDark ? "text-amber-light" : "text-violet-dark"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-2xl font-bold leading-tight sm:text-3xl lg:text-4xl ${onDark ? "text-white" : "text-navy"}`}>{title}</h2>
      {text && <p className={`mt-3 text-sm leading-relaxed sm:mt-4 sm:text-base lg:text-lg ${onDark ? "text-white/75" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}

/** Page banner used by inner pages. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]" />
      <Container className="relative py-12 sm:py-20 lg:py-24">
        <p className="mb-2.5 text-xs font-semibold uppercase tracking-[0.18em] text-amber-light">{eyebrow}</p>
        <h1 className="max-w-3xl text-2xl font-bold leading-[1.15] sm:text-4xl lg:text-5xl">{title}</h1>
        <p className="mt-4 max-w-2xl text-sm leading-relaxed text-white/75 sm:text-base lg:text-lg">{text}</p>
        {children && <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:mt-8">{children}</div>}
      </Container>
    </section>
  );
}

