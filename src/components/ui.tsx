import Link from "next/link";
import type { CSSProperties, ReactNode } from "react";

const EASE = "duration-[450ms] ease-[cubic-bezier(0.65,0,0.35,1)]";

/**
 * Teks yang "berguling" saat di-hover.
 * Parent-nya wajib punya class `group/roll`.
 */
export function Roll({ children }: { children: ReactNode }) {
  return (
    <span className="relative block shrink-0 overflow-hidden leading-[1.3]">
      <span
        className={`block transition-transform ${EASE} group-hover/roll:translate-y-full`}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`absolute inset-0 block -translate-y-full transition-transform ${EASE} group-hover/roll:translate-y-0`}
      >
        {children}
      </span>
    </span>
  );
}

/** Tombol bergaris dengan teks yang naik saat di-hover. */
export function CtaLink({
  href,
  children,
  className = "",
}: {
  href: string;
  children: ReactNode;
  className?: string;
}) {
  return (
    <Link
      href={href}
      className={`group/cta relative inline-block overflow-hidden border border-brand-primary/50 px-4 py-2 text-lg leading-[1.3] tracking-[0.06em] uppercase transition-colors hover:bg-brand-primary hover:text-brand-cream md:text-xl ${className}`}
    >
      <span
        className={`block transition-transform ${EASE} group-hover/cta:-translate-y-[200%]`}
      >
        {children}
      </span>
      <span
        aria-hidden="true"
        className={`absolute inset-0 flex translate-y-full items-center justify-center transition-transform ${EASE} group-hover/cta:translate-y-0`}
      >
        {children}
      </span>
    </Link>
  );
}

export const labelClass = "text-[0.65rem] tracking-[0.18em] uppercase";
export const kickerClass =
  "text-[0.7rem] font-bold tracking-[0.18em] uppercase opacity-75";

/** Judul besar section: kicker kecil + judul tebal. */
export function SectionTitle({
  kicker,
  title,
  as: Tag = "h2",
}: {
  kicker?: string;
  title: string;
  as?: "h1" | "h2";
}) {
  return (
    <div className="col-span-4 p-3 md:col-span-10 md:p-4">
      {kicker && <p className={`mb-3 md:mb-4 ${kickerClass}`}>{kicker}</p>}
      <Tag className="text-5xl leading-[0.85] font-bold tracking-[-0.06em] md:text-7xl lg:text-8xl">
        {title}
      </Tag>
    </div>
  );
}

/** Teks berjalan tanpa putus (konten diduplikasi 2x). */
export function Marquee({
  children,
  className = "",
  slow = false,
}: {
  children: ReactNode;
  className?: string;
  slow?: boolean;
}) {
  return (
    <div
      aria-hidden="true"
      className={`flex h-full w-max items-center ${slow ? "animate-marquee-view-all" : "animate-marquee"} ${className}`}
    >
      <span className="flex shrink-0 items-center">{children}</span>
      <span className="flex shrink-0 items-center">{children}</span>
    </div>
  );
}

/** Lencana bulat berputar berisi teks melingkar. */
export function SpinBadge({
  text,
  className = "",
}: {
  text: string;
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 200 200"
      className={`animate-vinyl ${className}`}
      aria-hidden="true"
    >
      <defs>
        <path
          id="spin-circle"
          d="M100,100 m-78,0 a78,78 0 1,1 156,0 a78,78 0 1,1 -156,0"
        />
      </defs>
      <circle
        cx="100"
        cy="100"
        r="98"
        fill="none"
        stroke="currentColor"
        strokeOpacity="0.5"
      />
      <text
        fill="currentColor"
        fontSize="17"
        fontWeight="700"
        letterSpacing="4"
        style={{ textTransform: "uppercase" }}
      >
        <textPath href="#spin-circle" textLength="486" lengthAdjust="spacing">
          {text}
        </textPath>
      </text>
      <circle cx="100" cy="100" r="26" fill="currentColor" />
      <circle cx="100" cy="100" r="5" className="fill-brand-cream" />
    </svg>
  );
}

/** Wrapper kolom tengah (10 dari 12 kolom) dengan garis kiri-kanan. */
export function Frame({
  children,
  className = "",
  innerClassName = "",
}: {
  children: ReactNode;
  className?: string;
  innerClassName?: string;
}) {
  return (
    <div className={`grid grid-cols-4 md:grid-cols-12 ${className}`}>
      <div
        className={`col-span-4 border-x border-brand-primary/50 md:col-span-10 md:col-start-2 ${innerClassName}`}
      >
        {children}
      </div>
    </div>
  );
}

/** Helper untuk CSS custom properties di atribut style. */
export const vars = (v: Record<string, string | number>) =>
  v as CSSProperties;
