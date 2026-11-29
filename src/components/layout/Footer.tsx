import Link from "next/link";
import { brand, navLinks, legalLinks } from "@/config/brand";
import { programs } from "@/data/programs";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";
import { Container } from "@/components/ui/Section";

export default function Footer() {
  const { contact } = brand;
  return (
    <footer className="bg-navy text-white/75">
      <Container className="grid gap-8 py-10 sm:gap-12 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div>
          <Logo onDark />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{brand.shortDescription}</p>
        </div>

        <nav aria-label="Footer">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Company</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {navLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <nav aria-label="Programs">
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Programs</h2>
          <ul className="mt-4 space-y-3 text-sm">
            {programs.map((p) => (
              <li key={p.slug}>
                <Link href={`/programs#${p.slug}`} className="hover:text-white">{p.fullTitle ?? p.title}</Link>
              </li>
            ))}
          </ul>
        </nav>

        <div>
          <h2 className="text-sm font-semibold uppercase tracking-wider text-white">Contact</h2>
          <ul className="mt-4 space-y-3 text-sm">
            <li className="flex gap-3">
              <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-amber-light" />
              {contact.emailHref ? <a href={contact.emailHref} className="hover:text-white">{contact.email}</a> : <span>{contact.email}</span>}
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-amber-light" />
              {contact.phoneHref ? <a href={contact.phoneHref} className="hover:text-white">{contact.phone}</a> : <span>{contact.phone}</span>}
            </li>
            <li className="flex gap-3">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-amber-light" />
              <span>{contact.location}</span>
            </li>
          </ul>
        </div>
      </Container>

      <div className="border-t border-white/10">
        <Container className="flex flex-col gap-3 py-6 text-xs sm:flex-row sm:items-center sm:justify-between">
          <p>© {brand.copyrightYear} {brand.name}. All rights reserved.</p>
          <ul className="flex gap-6">
            {legalLinks.map((l) => (
              <li key={l.href}>
                <Link href={l.href} className="hover:text-white">{l.label}</Link>
              </li>
            ))}
          </ul>
        </Container>
      </div>
    </footer>
  );
}

