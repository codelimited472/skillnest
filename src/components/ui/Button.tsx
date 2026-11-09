import Link from "next/link";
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
}: {
  href: string;
  children: React.ReactNode;
  variant?: Variant;
  arrow?: boolean;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group inline-flex min-h-11 items-center justify-center gap-2 rounded-lg px-5 py-2.5 text-[0.95rem] font-semibold transition-colors duration-200 ${styles[variant]} ${className}`}
    >
      {children}
      {arrow && <Icon name="arrow" className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5" />}
    </Link>
  );
}

