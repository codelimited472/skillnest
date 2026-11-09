"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import Icon from "./Icon";

type Variant = "primary" | "secondary" | "ghost" | "light" | "outlineLight";

const styles: Record<Variant, string> = {
  primary: "bg-teal-dark text-white hover:bg-navy focus-visible:outline-teal",
  secondary: "border border-navy/20 text-navy bg-white hover:border-navy hover:bg-surface",
  ghost: "text-teal-dark hover:text-navy px-0",
  light: "bg-white text-navy hover:bg-teal-light",
  outlineLight: "border border-white/35 text-white hover:bg-white/10",
};

export default function Button({
  href,
  children,
  variant = "primary",
  arrow = false,
  className = "",
  onClick,
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const pathname = usePathname();

  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    if (onClick) onClick(e);
    if (href.includes("#")) {
      const [path, hash] = href.split("#");
      const isCurrentPage = !path || path === "/" ? pathname === "/" : pathname === path;
      if (isCurrentPage && hash) {
        e.preventDefault();
        if (hash === "home") {
          window.scrollTo({ top: 0, behavior: "smooth" });
          window.history.pushState(null, "", "/");
        } else {
          const el = document.getElementById(hash);
          if (el) {
            el.scrollIntoView({ behavior: "smooth" });
            window.history.pushState(null, "", `#${hash}`);
          }
        }
      }
    }
  };

  return (
    <Link
      href={href}
      onClick={handleClick}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[0.95rem] font-semibold transition-colors duration-200 ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && <Icon name="arrow" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </Link>
  );
}

