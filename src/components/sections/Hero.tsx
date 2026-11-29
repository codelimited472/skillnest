import Image from "next/image";
import Button from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";

export default function Hero() {
  return (
    <section id="home" className="relative overflow-hidden bg-navy text-white scroll-mt-20">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
      <Container className="relative grid items-center gap-8 py-10 sm:gap-12 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-24">
        <div>
          <p className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber/30 bg-amber-subtle/10 px-3 py-1 text-[0.7rem] font-semibold uppercase tracking-[0.14em] text-amber-light sm:mb-5 sm:px-3.5 sm:py-1.5 sm:text-xs">
            <span className="h-1.5 w-1.5 rounded-full bg-amber-light" aria-hidden="true" />
            Campus employability training partner
          </p>
          <h1 className="text-2xl font-bold leading-[1.15] sm:text-4xl lg:text-[3.2rem]">
            Building Industry-Ready Graduates.{" "}
            <span className="text-violet-light">Empowering Tomorrow&apos;s Workforce.</span>
          </h1>
          <p className="mt-4 max-w-xl text-sm leading-relaxed text-white/75 sm:mt-6 sm:text-base lg:text-lg">
            We partner with educational institutions to deliver structured aptitude, technical and employability
            training that prepares students for real-world recruitment challenges.
          </p>
          <div className="mt-7 flex flex-col gap-3 sm:mt-9 sm:flex-row">
            <Button href="#contact" variant="light" arrow className="w-full sm:w-auto">Partner With Us</Button>
            <Button href="#about" variant="outlineLight" className="w-full sm:w-auto">Learn More</Button>
          </div>
          <ul className="mt-8 flex flex-col gap-2.5 text-xs text-white/80 sm:mt-10 sm:flex-row sm:flex-wrap sm:gap-x-7 sm:gap-y-3 sm:text-sm">
            {["Customized for your college", "Instructor-led classroom sessions", "Assessed and reported"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 shrink-0 text-amber-light" strokeWidth={2.2} />
                <span>{t}</span>
              </li>
            ))}
          </ul>
        </div>

        <div className="relative">
          <div className="relative aspect-[16/11] overflow-hidden rounded-2xl ring-1 ring-white/15 shadow-2xl shadow-black/30">
            <Image
              src="/images/hero.jpg"
              alt="An instructor teaching a classroom of engineering students during a reasoning session"
              fill
              priority
              sizes="(min-width: 1024px) 560px, 100vw"
              className="object-cover"
            />
            <div aria-hidden="true" className="absolute inset-0 bg-gradient-to-t from-navy/50 via-transparent to-transparent" />
          </div>
        </div>
      </Container>
    </section>
  );
}

