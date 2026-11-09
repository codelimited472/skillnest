import Reveal from "./Reveal";

export function Container({ children, className = "" }: { children: React.ReactNode; className?: string }) {
  return <div className={`mx-auto w-full max-w-7xl px-5 sm:px-8 ${className}`}>{children}</div>;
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
    <section id={id} className={`${bg} py-16 sm:py-20 lg:py-24 ${className}`}>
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
        <p className={`mb-3 text-xs font-semibold uppercase tracking-[0.18em] ${onDark ? "text-teal-light" : "text-teal-dark"}`}>
          {eyebrow}
        </p>
      )}
      <h2 className={`text-3xl font-bold leading-tight sm:text-4xl ${onDark ? "text-white" : "text-navy"}`}>{title}</h2>
      {text && <p className={`mt-4 text-base leading-relaxed sm:text-lg ${onDark ? "text-white/75" : "text-muted"}`}>{text}</p>}
    </Reveal>
  );
}

/** Page banner used by inner pages. */
export function PageHero({ eyebrow, title, text, children }: { eyebrow: string; title: string; text: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.07] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:48px_48px]" />
      <Container className="relative py-16 sm:py-20 lg:py-24">
        <p className="mb-3 text-xs font-semibold uppercase tracking-[0.18em] text-teal-light">{eyebrow}</p>
        <h1 className="max-w-3xl text-4xl font-bold leading-[1.1] sm:text-5xl">{title}</h1>
        <p className="mt-5 max-w-2xl text-base leading-relaxed text-white/75 sm:text-lg">{text}</p>
        {children && <div className="mt-8 flex flex-wrap gap-3">{children}</div>}
      </Container>
    </section>
  );
}

