"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  useCallback,
  useEffect,
  useState,
  useSyncExternalStore,
} from "react";
import { site } from "@/data/site";
import { Marquee, Roll, labelClass } from "./ui";

/* ------------------------------------------------------------------ */
/*  Store kecil: jam (tiap detik) & tema                               */
/* ------------------------------------------------------------------ */

function subscribeClock(cb: () => void) {
  const id = setInterval(cb, 1000);
  return () => clearInterval(id);
}
const getSecond = () => Math.floor(Date.now() / 1000);
const getServerSecond = () => null;

const themeListeners = new Set<() => void>();
function subscribeTheme(cb: () => void) {
  themeListeners.add(cb);
  return () => themeListeners.delete(cb);
}
const getTheme = () =>
  document.documentElement.dataset.theme === "dark" ? "dark" : "light";
const getServerTheme = () => "light" as const;

function setTheme(theme: "light" | "dark") {
  document.documentElement.dataset.theme = theme;
  try {
    localStorage.setItem("theme", theme);
  } catch {}
  themeListeners.forEach((l) => l());
}

/* ------------------------------------------------------------------ */

function formatTime(second: number | null, timeZone: string) {
  if (second === null) return "--:--:--";
  return new Intl.DateTimeFormat("en-GB", {
    timeZone,
    hour: "2-digit",
    minute: "2-digit",
    second: "2-digit",
    hour12: false,
  }).format(new Date(second * 1000));
}

function Clocks() {
  const second = useSyncExternalStore(
    subscribeClock,
    getSecond,
    getServerSecond,
  );

  const label = site.timezones
    .map((z) => `${z.city} ${formatTime(second, z.tz)}`)
    .join(". ");

  return (
    <div
      className="group relative h-full overflow-hidden"
      role="status"
      aria-live="off"
      aria-label={`Local times. ${label}.`}
    >
      <Marquee className="text-[0.65rem] tracking-[0.18em] uppercase group-hover:[animation-play-state:paused]">
        {site.timezones.map((z, i) => (
          <span
            key={z.city}
            className="flex shrink-0 items-center whitespace-nowrap"
          >
            <span
              className={
                i === 0
                  ? "flex items-center gap-2 bg-brand-primary px-2.5 py-1 font-bold text-brand-cream"
                  : "flex items-center gap-2"
              }
            >
              <span>{z.city}</span>
              <span className="tabular-nums">{formatTime(second, z.tz)}</span>
              <span className={i === 0 ? "opacity-70" : "opacity-40"}>
                {z.abbr}
              </span>
            </span>
            <span aria-hidden="true" className="px-5 opacity-40">
              /
            </span>
          </span>
        ))}
      </Marquee>
    </div>
  );
}

function ThemeToggle() {
  const theme = useSyncExternalStore(subscribeTheme, getTheme, getServerTheme);
  const isDark = theme === "dark";
  const label = isDark ? "Dark" : "Light";

  return (
    <button
      type="button"
      aria-pressed={isDark}
      aria-label={`Switch to ${isDark ? "light" : "dark"} mode`}
      onClick={() => setTheme(isDark ? "light" : "dark")}
      className="group group/roll mr-14 flex h-full cursor-pointer items-center gap-2.5 px-4 transition-colors hover:bg-brand-primary hover:text-brand-cream md:mr-16"
    >
      <span className={labelClass}>
        <Roll>{label}</Roll>
      </span>
      <span
        aria-hidden="true"
        className="relative block h-3 w-3 overflow-hidden border border-brand-primary transition-colors group-hover:border-brand-cream"
      >
        <span
          className={`absolute inset-0 bg-brand-primary transition-transform duration-500 group-hover:bg-brand-cream ${isDark ? "translate-y-full" : "translate-y-0"}`}
        />
      </span>
    </button>
  );
}

const menuLinks = [
  { href: "/", label: "home" },
  { href: "/about", label: "about" },
  { href: "/works", label: "works" },
  { href: "/contact", label: "contact" },
];

function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const pathname = usePathname();

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  return (
    <div
      id="site-menu"
      aria-hidden={!open}
      inert={!open}
      className={`fixed inset-0 z-[51] flex flex-col bg-brand-primary pt-14 text-brand-cream transition-[clip-path] duration-[800ms] ease-[cubic-bezier(0.65,0,0.35,1)] md:pt-16 ${open ? "[clip-path:inset(0_0_0_0)]" : "[clip-path:inset(0_0_100%_0)]"}`}
    >
      <nav className="flex flex-1 flex-col border-t border-brand-cream/40">
        {menuLinks.map((l, i) => (
          <Link
            key={l.href}
            href={l.href}
            onClick={onClose}
            className="group/roll grid flex-1 grid-cols-4 items-center border-b border-brand-cream/40 transition-colors hover:bg-brand-cream hover:text-brand-primary md:grid-cols-12"
          >
            <span
              className={`col-span-1 self-start p-3 tabular-nums opacity-60 md:p-4 ${labelClass}`}
            >
              0{i + 1}
            </span>
            <span
              className={`col-span-3 px-3 text-[clamp(2.5rem,9vw,8rem)] leading-[0.9] font-bold tracking-[-0.06em] transition-transform duration-500 group-hover/roll:translate-x-3 md:col-span-9 md:px-4 ${pathname === l.href ? "italic" : ""}`}
            >
              {l.label}.
            </span>
            <span className="hidden text-right text-3xl transition-transform group-hover/roll:translate-x-1 md:col-span-2 md:block md:px-4">
              →
            </span>
          </Link>
        ))}
      </nav>
      <div className="grid grid-cols-4 md:grid-cols-12">
        <div className="col-span-4 flex flex-wrap gap-x-8 gap-y-2 p-3 md:col-span-12 md:p-4">
          {site.socials.map((s) => (
            <a
              key={s.label}
              href={s.href}
              target="_blank"
              rel="noreferrer noopener"
              className={`opacity-80 transition-opacity hover:opacity-100 ${labelClass}`}
            >
              {s.label} ↗
            </a>
          ))}
          <span className={`ml-auto opacity-60 ${labelClass}`}>
            © {site.year} {site.name}
          </span>
        </div>
      </div>
    </div>
  );
}

export default function Header() {
  const [open, setOpen] = useState(false);
  const close = useCallback(() => setOpen(false), []);

  return (
    <>
      <header className="fixed inset-x-0 top-0 z-30 grid h-14 grid-cols-4 border-b border-brand-primary/50 bg-brand-cream md:h-16 md:grid-cols-12">
        <Link
          href="/"
          className="col-span-2 flex items-center border-r border-brand-primary/50 px-3 text-2xl font-bold tracking-[-0.06em] md:col-span-3 md:px-4 md:text-3xl"
        >
          {site.name}
        </Link>
        <div className="hidden border-r border-brand-primary/50 md:col-span-6 md:block">
          <Clocks />
        </div>
        <div className="col-span-2 flex items-stretch justify-end md:col-span-3">
          <ThemeToggle />
        </div>
      </header>

      <button
        type="button"
        aria-label={open ? "Close menu" : "Open menu"}
        aria-expanded={open}
        aria-controls="site-menu"
        onClick={() => setOpen((o) => !o)}
        className={`group fixed top-0 right-0 z-[52] flex h-14 w-14 cursor-pointer items-center justify-center border-b border-l transition-colors md:h-16 md:w-16 ${open ? "border-brand-cream/40 bg-brand-primary hover:bg-brand-cream" : "border-brand-primary/50 bg-brand-cream hover:bg-brand-primary"}`}
      >
        <span className="relative block h-4 w-6">
          {[
            open ? "top-1/2 rotate-45" : "top-0",
            open ? "top-1/2 opacity-0" : "top-1/2",
            open ? "top-1/2 -rotate-45" : "top-full",
          ].map((pos, i) => (
            <span
              key={i}
              className={`absolute left-0 block h-px w-full transition-all duration-300 ${pos} ${open ? "bg-brand-cream group-hover:bg-brand-primary" : "bg-brand-primary group-hover:bg-brand-cream"}`}
            />
          ))}
        </span>
      </button>

      <Menu open={open} onClose={close} />
    </>
  );
}
