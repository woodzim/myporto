import type { ReactNode } from "react";
import { vars } from "./ui";

/** Hero halaman dalam: judul raksasa di kiri, media kotak di kanan. */
export default function PageHero({
  kicker,
  title,
  children,
}: {
  kicker?: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-brand-primary/50">
      <div className="grid grid-cols-4 md:grid-cols-12">
        <div className="relative z-10 col-span-4 flex flex-col justify-end px-3 py-8 md:col-span-8 md:px-4 md:py-12">
          {kicker && (
            <p className="fade-up mb-3 text-[0.85rem] font-bold tracking-[0.18em] uppercase opacity-75 md:mb-4 md:text-base">
              {kicker}
            </p>
          )}
          <h1
            aria-label={title}
            className="overflow-hidden pb-[0.05em] text-[clamp(3.5rem,22vw,17rem)] leading-[0.8] font-bold tracking-[-0.13em] md:text-[clamp(3.5rem,13vw,17rem)]"
          >
            {title.split(" ").map((word, w, arr) => (
              <span key={w} aria-hidden="true" className="inline-block">
                {word.split("").map((ch, i) => (
                  <span
                    key={i}
                    className="letter"
                    style={vars({ "--i": w * 4 + i })}
                  >
                    {ch}
                  </span>
                ))}
                {w < arr.length - 1 && <span className="inline-block w-[0.3em]" />}
              </span>
            ))}
          </h1>
        </div>
        <div className="relative col-span-4 border-brand-primary/50 md:col-span-4 md:border-l">
          <div className="relative aspect-square max-h-[66svh] w-full overflow-hidden bg-brand-dark">
            {children}
          </div>
        </div>
      </div>
    </section>
  );
}
