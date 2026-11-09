import Link from "next/link";
import { brand, navLinks, legalLinks } from "@/config/brand";
import { programs } from "@/data/programs";
import Logo from "@/components/ui/Logo";
import Icon, { type UiIconName } from "@/components/ui/Icon";
import { Container } from "@/components/ui/Section";

const socials: { key: keyof typeof brand.social; label: string; icon: UiIconName }[] = [
  { key: "linkedin", label: "LinkedIn", icon: "linkedin" },
  { key: "instagram", label: "Instagram", icon: "instagram" },
  { key: "youtube", label: "YouTube", icon: "youtube" },
  { key: "x", label: "X", icon: "xsocial" },
];

export default function Footer() {
  const { contact } = brand;
  return (
    <footer className="bg-navy text-white/75">
      <Container className="grid gap-8 py-10 sm:gap-12 sm:py-16 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1.2fr_1.3fr]">
        <div>
          <Logo onDark />
          <p className="mt-5 max-w-xs text-sm leading-relaxed">{brand.shortDescription}</p>
          <ul className="mt-6 flex gap-3">
            {socials.map((s) => {
              const href = brand.social[s.key];
              const cls = "inline-flex h-10 w-10 items-center justify-center rounded-full border border-white/20";
              return (
                <li key={s.key}>
                  {href ? (
                    <a href={href} target="_blank" rel="noopener noreferrer" aria-label={s.label} className={`${cls} hover:bg-white/10`}>
                      <Icon name={s.icon} className="h-4 w-4" />
                    </a>
                  ) : (
                    <span
                      role="img"
                      aria-label={`${s.label} – link to be added`}
                      title={`${s.label} – coming soon`}
                      className={`${cls} cursor-default opacity-50`}
                    >
                      <Icon name={s.icon} className="h-4 w-4" />
                    </span>
                  )}
                </li>
              );
            })}
          </ul>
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
              <Icon name="mail" className="mt-0.5 h-4 w-4 shrink-0 text-teal-light" />
              {contact.emailHref ? <a href={contact.emailHref} className="hover:text-white">{contact.email}</a> : <span>{contact.email}</span>}
            </li>
            <li className="flex gap-3">
              <Icon name="phone" className="mt-0.5 h-4 w-4 shrink-0 text-teal-light" />
              {contact.phoneHref ? <a href={contact.phoneHref} className="hover:text-white">{contact.phone}</a> : <span>{contact.phone}</span>}
            </li>
            <li className="flex gap-3">
              <Icon name="pin" className="mt-0.5 h-4 w-4 shrink-0 text-teal-light" />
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

