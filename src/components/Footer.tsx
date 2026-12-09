import Link from "next/link";
import { site } from "@/data/site";
import { Roll, kickerClass, labelClass } from "./ui";

const nav = [
  { href: "/about", label: "about" },
  { href: "/works", label: "works" },
  { href: "/contact", label: "contact" },
];

export default function Footer() {
  return (
    <footer className="border-t border-brand-cream/40 bg-brand-primary text-brand-cream">
      <div className="relative h-36 overflow-hidden border-b border-brand-cream/40 md:h-52">
        <img
          src={site.images.footer}
          alt=""
          className="h-full w-full object-cover"
          loading="lazy"
        />
      </div>

      <nav className="flex border-b border-brand-cream/40">
        {nav.map((l) => (
          <Link
            key={l.href}
            href={l.href}
            className="group/roll flex flex-1 items-center justify-center border-r border-brand-cream/40 p-3 py-10 text-lg tracking-[0.06em] uppercase transition-colors last:border-r-0 hover:bg-brand-cream hover:text-brand-primary md:p-4 md:py-14 md:text-xl"
          >
            <Roll>{l.label}</Roll>
          </Link>
        ))}
      </nav>

      <div className="grid grid-cols-4 md:grid-cols-12">
        <div className="col-span-4 border-x border-brand-cream/40 md:col-span-10 md:col-start-2">
          <div className="grid grid-cols-4 border-b border-brand-cream/40 md:grid-cols-10">
            <div className="col-span-4 flex flex-col justify-between gap-8 p-3 py-10 md:col-span-6 md:min-h-[18rem] md:p-4 md:py-14">
              <p className={kickerClass}>elsewhere</p>
              <ul className="flex flex-col gap-1">
                {site.socials.map((s) => (
                  <li key={s.label}>
                    <a
                      href={s.href}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="group/roll inline-flex items-center gap-3 text-lg tracking-[0.06em] uppercase opacity-80 transition-opacity hover:opacity-100 md:text-xl"
                    >
                      <Roll>{s.label}</Roll>
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover/roll:translate-x-1"
                      >
                        →
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <div className="col-span-4 flex flex-col justify-between gap-8 border-t border-brand-cream/40 p-3 py-10 md:col-span-4 md:border-t-0 md:border-l md:p-4 md:py-14">
              <p className={kickerClass}>colophon</p>
              <p className={`opacity-70 ${labelClass}`}>
                © {site.year} {site.name} All rights reserved.
              </p>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-4 md:grid-cols-12">
        <div className="col-span-4 overflow-hidden border-x border-brand-cream/40 md:col-span-10 md:col-start-2">
          <p className="-mb-[0.14em] px-3 text-center text-[30vw] leading-[0.7] font-bold tracking-[-0.13em] md:px-4">
            {site.name}
          </p>
        </div>
      </div>
    </footer>
  );
}
