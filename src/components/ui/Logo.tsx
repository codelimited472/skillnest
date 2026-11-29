import Link from "next/link";
import { brand } from "@/config/brand";

/**
 * edXspace Logo – Celestial Beacon Spark & Unified Wordmark System
 *
 * Design Anatomy:
 * - A modern, faceted celestial beacon spark symbol (representing guidance, intelligence, and the boundless horizons of "space").
 * - Four precision-curved parabolic facets with a luminous central focal core.
 * - Unified single-word wordmark "edXspace" on a continuous baseline with zero space.
 */
export function LogoMark({
  className = "h-8 w-8",
  onDark = false,
}: {
  className?: string;
  onDark?: boolean;
}) {
  return (
    <svg
      viewBox="0 0 32 32"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={`${className} shrink-0`}
      aria-hidden="true"
    >
      {onDark ? (
        <>
          {/* Top-Right Facet */}
          <path d="M16 2C16 9.73 22.27 16 30 16C24.5 16 16 16 16 16V2Z" fill="#ffffff" />
          {/* Bottom-Right Facet */}
          <path d="M30 16C22.27 16 16 22.27 16 30V16C16 16 24.5 16 30 16Z" fill="#b49bf8" />
          {/* Bottom-Left Facet */}
          <path d="M16 30C16 22.27 9.73 16 2 16C7.5 16 16 16 16 16V30Z" fill="#a78bfa" />
          {/* Top-Left Facet */}
          <path d="M2 16C9.73 16 16 9.73 16 2V16C16 16 7.5 16 2 16Z" fill="#ede9fe" />
          {/* Center Focal Core */}
          <circle cx="16" cy="16" r="2.2" fill="#15132d" />
        </>
      ) : (
        <>
          {/* Top-Right Facet */}
          <path d="M16 2C16 9.73 22.27 16 30 16C24.5 16 16 16 16 16V2Z" fill="#6342e6" />
          {/* Bottom-Right Facet */}
          <path d="M30 16C22.27 16 16 22.27 16 30V16C16 16 24.5 16 30 16Z" fill="#4625cb" />
          {/* Bottom-Left Facet */}
          <path d="M16 30C16 22.27 9.73 16 2 16C7.5 16 16 16 16 16V30Z" fill="#5c3ce6" />
          {/* Top-Left Facet */}
          <path d="M2 16C9.73 16 16 9.73 16 2V16C16 16 7.5 16 2 16Z" fill="#7048e8" />
          {/* Center Focal Core */}
          <circle cx="16" cy="16" r="2.2" fill="#ffffff" />
        </>
      )}
    </svg>
  );
}

export default function Logo({
  onDark = false,
  href = "/",
  onClick,
  className = "",
}: {
  onDark?: boolean;
  href?: string;
  onClick?: (e: React.MouseEvent<HTMLAnchorElement>) => void;
  className?: string;
}) {
  return (
    <Link
      href={href}
      onClick={onClick}
      className={`group inline-flex items-center gap-0.5 transition-opacity hover:opacity-95 ${className}`}
      aria-label={`${brand.name} – home`}
    >
      <LogoMark
        onDark={onDark}
        className="h-8 w-8 sm:h-[2.1rem] sm:w-[2.1rem] transition-transform duration-200 group-hover:scale-105"
      />
      <span className="font-display text-[1.35rem] sm:text-[1.45rem] font-bold tracking-tight leading-none inline-flex items-baseline select-none">
        <span className={onDark ? "text-white" : "text-navy"}>ed</span>
        <span className={onDark ? "text-violet-light font-extrabold" : "text-violet font-extrabold"}>X</span>
        <span className={onDark ? "text-white" : "text-navy"}>space</span>
      </span>
    </Link>
  );
}
