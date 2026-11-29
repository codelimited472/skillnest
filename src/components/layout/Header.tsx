"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { navLinks, primaryCta } from "@/config/brand";
import Logo from "@/components/ui/Logo";
import Icon from "@/components/ui/Icon";

export default function Header() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [activeSection, setActiveSection] = useState<string>("home");

  // Smooth scroll handler for anchor links
  const handleScroll = (e: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    if (href.includes("#")) {
      const [path, hash] = href.split("#");
      const isCurrentPage = !path || path === "/" ? pathname === "/" : pathname === path;

      if (isCurrentPage) {
        e.preventDefault();

        // Unlock body scroll immediately before closing and scrolling
        document.body.style.overflow = "";
        setOpen(false);

        setTimeout(() => {
          if (!hash || hash === "home") {
            window.scrollTo({ top: 0, behavior: "smooth" });
            window.history.pushState(null, "", "/");
            setActiveSection("home");
          } else {
            const el = document.getElementById(hash);
            if (el) {
              el.scrollIntoView({ behavior: "smooth" });
              window.history.pushState(null, "", `#${hash}`);
              setActiveSection(hash);
            }
          }
        }, 50);
      } else {
        document.body.style.overflow = "";
        setOpen(false);
      }
    } else {
      document.body.style.overflow = "";
      setOpen(false);
    }
  };

  // Track active section when scrolling on homepage
  useEffect(() => {
    if (pathname !== "/") return;

    const sectionIds = ["home", "about", "approach", "for-colleges", "contact"];
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: "-20% 0px -60% 0px",
        threshold: 0,
      }
    );

    sectionIds.forEach((id) => {
      const el = document.getElementById(id);
      if (el) observer.observe(el);
    });

    return () => observer.disconnect();
  }, [pathname]);

  // Handle URL hash on initial page load (only when not a reload)
  useEffect(() => {
    if (typeof window !== "undefined" && window.location.hash) {
      const navEntries = performance.getEntriesByType("navigation") as PerformanceNavigationTiming[];
      const isReload = navEntries.length > 0 && navEntries[0].type === "reload";

      if (isReload) {
        window.history.replaceState(null, "", window.location.pathname);
        window.scrollTo(0, 0);
        return;
      }

      const hash = window.location.hash.replace("#", "");
      const el = document.getElementById(hash);
      if (el) {
        setTimeout(() => {
          el.scrollIntoView({ behavior: "smooth" });
          setActiveSection(hash);
        }, 100);
      }
    }
  }, [pathname]);

  // Close the mobile menu after navigating, on Escape, and when resizing to desktop.
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => window.innerWidth >= 1024 && setOpen(false);
    window.addEventListener("keydown", onKey);
    window.addEventListener("resize", onResize);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.removeEventListener("resize", onResize);
    };
  }, []);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  const isLinkActive = (href: string) => {
    if (pathname === "/") {
      if (href.includes("#")) {
        const hash = href.split("#")[1];
        return activeSection === hash;
      }
      return activeSection === "home";
    }
    return href === "/" ? pathname === "/" : pathname.startsWith(href);
  };

  return (
    <header className={`sticky top-0 z-50 border-b border-line ${open ? "bg-white" : "bg-white/95 backdrop-blur"}`}>
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-50 focus:rounded-md focus:bg-navy focus:px-4 focus:py-2 focus:text-white"
      >
        Skip to main content
      </a>
      <div className="mx-auto flex h-[4.25rem] w-full max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Logo href="/#home" onClick={(e) => handleScroll(e, "/#home")} />

        <nav aria-label="Primary" className="hidden items-center gap-1 lg:flex">
          {navLinks.map((l) => (
            <Link
              key={l.href}
              href={l.href}
              onClick={(e) => handleScroll(e, l.href)}
              aria-current={isLinkActive(l.href) ? "page" : undefined}
              className={`rounded-lg px-3.5 py-2 text-[0.92rem] font-medium transition-all ${
                isLinkActive(l.href)
                  ? "bg-violet-subtle text-violet-dark font-semibold shadow-2xs"
                  : "text-ink/80 hover:text-navy hover:bg-surface"
              }`}
            >
              {l.label}
            </Link>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <Link
            href={primaryCta.href}
            onClick={(e) => handleScroll(e, primaryCta.href)}
            className="hidden min-h-11 items-center rounded-lg bg-violet-dark px-5 text-[0.92rem] font-semibold text-white shadow-sm shadow-violet-dark/20 transition-all hover:bg-navy sm:inline-flex"
          >
            {primaryCta.label}
          </Link>
          <button
            type="button"
            className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-line text-navy hover:bg-surface lg:hidden"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? "Close menu" : "Open menu"}
            onClick={() => setOpen((v) => !v)}
          >
            <Icon name={open ? "x" : "menu"} className="h-5 w-5" />
          </button>
        </div>
      </div>

      {open && (
        <div
          id="mobile-menu"
          className="fixed inset-x-0 top-[4.25rem] z-50 flex flex-col overflow-y-auto bg-white border-b border-line shadow-2xl lg:hidden"
          style={{ height: "calc(100dvh - 4.25rem)" }}
        >
          <nav aria-label="Mobile" className="mx-auto flex w-full max-w-7xl flex-col px-4 py-5 sm:px-6">
            {navLinks.map((l) => (
              <Link
                key={l.href}
                href={l.href}
                onClick={(e) => handleScroll(e, l.href)}
                aria-current={isLinkActive(l.href) ? "page" : undefined}
                className={`flex items-center justify-between border-b border-line/80 py-4 text-base font-semibold transition-colors ${
                  isLinkActive(l.href) ? "text-violet-dark font-bold bg-violet-subtle/50 px-3 rounded-lg" : "text-navy hover:text-violet-dark"
                }`}
              >
                <span>{l.label}</span>
                <Icon name="arrow" className="h-4 w-4 opacity-40" />
              </Link>
            ))}
            <Link
              href={primaryCta.href}
              onClick={(e) => handleScroll(e, primaryCta.href)}
              className="mt-6 inline-flex min-h-12 w-full items-center justify-center rounded-lg bg-violet-dark px-5 text-base font-semibold text-white shadow-md shadow-violet-dark/20 transition-colors hover:bg-navy"
            >
              {primaryCta.label}
            </Link>
          </nav>
        </div>
      )}
    </header>
  );
}

