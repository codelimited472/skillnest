import Image from "next/image";
import Button from "@/components/ui/Button";
import { Container } from "@/components/ui/Section";
import Icon from "@/components/ui/Icon";

export default function Hero() {
  return (
    <section className="relative overflow-hidden bg-navy text-white">
      <div aria-hidden="true" className="absolute inset-0 opacity-[0.06] [background-image:linear-gradient(#fff_1px,transparent_1px),linear-gradient(90deg,#fff_1px,transparent_1px)] [background-size:56px_56px]" />
      <Container className="relative grid items-center gap-12 py-14 sm:py-20 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:py-24">
        <div>
          <p className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/20 px-3.5 py-1.5 text-xs font-semibold uppercase tracking-[0.14em] text-teal-light">
            <span className="h-1.5 w-1.5 rounded-full bg-teal-light" aria-hidden="true" />
            Campus employability training partner
          </p>
          <h1 className="text-[2.35rem] font-bold leading-[1.08] sm:text-5xl lg:text-[3.4rem]">
            Building Industry-Ready Graduates.{" "}
            <span className="text-teal-light">Empowering Tomorrow&apos;s Workforce.</span>
          </h1>
          <p className="mt-6 max-w-xl text-base leading-relaxed text-white/75 sm:text-lg">
            We partner with educational institutions to deliver structured aptitude, technical and employability
            training that prepares students for real-world recruitment challenges.
          </p>
          <div className="mt-9 flex flex-col gap-3 sm:flex-row">
            <Button href="/for-colleges#enquiry" variant="light" arrow>Partner With Us</Button>
            <Button href="/programs" variant="outlineLight">Explore Our Programs</Button>
          </div>
          <ul className="mt-10 flex flex-wrap gap-x-7 gap-y-3 text-sm text-white/80">
            {["Customized for your college", "Instructor-led classroom sessions", "Assessed and reported"].map((t) => (
              <li key={t} className="flex items-center gap-2">
                <Icon name="check" className="h-4 w-4 text-teal-light" strokeWidth={2.2} />
                {t}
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
          <p className="mt-2 text-right text-[0.7rem] text-white/45">Illustrative image</p>
        </div>
      </Container>
    </section>
  );
}

