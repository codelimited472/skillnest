import Link from "next/link";
import { brand } from "@/config/brand";

/**
 * Logo = mark + wordmark. To use your own logo, replace the <svg> in `LogoMark`
 * (or swap it for a next/image of /public/logo.svg) – every page picks it up.
 */
export function LogoMark({ className = "h-9 w-9" }: { className?: string }) {
  return (
    <svg viewBox="0 0 40 40" className={className} aria-hidden="true">
      <rect width="40" height="40" rx="10" fill="var(--brand-navy)" />
      {/* rising steps – progress from academic to industry-ready */}
      <path d="M9 28h6v-6H9zM17 28h6V16h-6zM25 28h6V10h-6z" fill="var(--brand-teal-light)" opacity="0.9" />
      <path d="M9 31.5h22" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" />
    </svg>
  );
}

export default function Logo({
  onDark = false,
  href = "/",
  onClick,
}: {
  onDark?: boolean;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
}) {
  const { main, accent } = brand.wordmark;
  return (
    <Link href={href} onClick={onClick} className="inline-flex items-center gap-2.5" aria-label={`${brand.name} – home`}>
      <LogoMark />
      <span className={`font-display text-[1.35rem] font-bold tracking-tight ${onDark ? "text-white" : "text-navy"}`}>
        {main}
        <span className={onDark ? "text-teal-light" : "text-teal"}>{accent}</span>
      </span>
    </Link>
  );
}

