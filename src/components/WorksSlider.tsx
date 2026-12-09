"use client";

import Link from "next/link";
import { useState } from "react";
import type { Work } from "@/data/site";
import { Roll, labelClass } from "./ui";
import WorkCover from "./WorkCover";

export default function WorksSlider({
  works,
  sideImage,
}: {
  works: Work[];
  sideImage: string;
}) {
  const [index, setIndex] = useState(0);
  const go = (d: number) =>
    setIndex((i) => (i + d + works.length) % works.length);

  return (
    <div className="grid grid-cols-4 md:grid-cols-10">
      <div className="relative z-10 col-span-4 border-brand-primary/50 md:col-span-10 lg:col-span-6 lg:border-r">
        <div className="flex border-b border-brand-primary/50">
          {/* Thumbnail */}
          <div className="flex w-24 shrink-0 flex-col border-r border-brand-primary/50 md:w-36 lg:w-40">
            {works.map((w, i) => (
              <button
                key={w.slug}
                type="button"
                aria-label={`Show ${w.title}`}
                aria-current={i === index}
                onClick={() => setIndex(i)}
                className={`relative w-full flex-1 cursor-pointer overflow-hidden border-b border-brand-primary/50 transition-opacity last:border-b-0 ${i === index ? "opacity-100" : "opacity-40 hover:opacity-80"}`}
              >
                <WorkCover work={w} compact />
              </button>
            ))}
          </div>

          {/* Slide */}
          <div className="min-w-0 flex-1 overflow-hidden">
            <div
              className="flex h-full transition-transform duration-[800ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
              style={{ transform: `translateX(-${index * 100}%)` }}
            >
              {works.map((w, i) => (
                <article
                  key={w.slug}
                  aria-hidden={i !== index}
                  inert={i !== index}
                  className="flex w-full shrink-0 flex-col"
                >
                  <div className="flex flex-col gap-5 bg-brand-primary p-3 py-6 text-brand-cream md:p-4 md:py-8">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between sm:gap-4">
                      <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-4xl">
                        {w.title}
                      </h3>
                      <p
                        className={`opacity-70 sm:shrink-0 sm:text-right ${labelClass}`}
                      >
                        {w.type}
                      </p>
                    </div>
                    <ul className="flex flex-wrap gap-2">
                      {w.tags.map((t) => (
                        <li
                          key={t}
                          className={`border border-brand-cream/50 px-3 py-1 ${labelClass}`}
                        >
                          {t}
                        </li>
                      ))}
                    </ul>
                    <Link
                      href={`/works/${w.slug}`}
                      className="group/roll mt-auto inline-flex items-center gap-2 self-end text-lg tracking-[0.06em] uppercase md:text-xl"
                    >
                      <Roll>learn more</Roll>
                      <span
                        aria-hidden="true"
                        className="transition-transform group-hover/roll:translate-x-1"
                      >
                        &gt;
                      </span>
                    </Link>
                  </div>
                  <Link
                    href={`/works/${w.slug}`}
                    className="relative block min-h-[320px] w-full flex-1 overflow-hidden md:min-h-[420px] lg:min-h-[520px]"
                  >
                    <WorkCover
                      work={w}
                      className="transition-transform duration-700 ease-out hover:scale-[1.03]"
                    />
                  </Link>
                </article>
              ))}
            </div>
          </div>
        </div>

        <div className="flex h-16 md:h-20">
          <button
            type="button"
            aria-label="Previous work"
            onClick={() => go(-1)}
            className="flex flex-1 cursor-pointer items-center justify-center border-r border-brand-primary/50 transition-colors hover:bg-brand-primary hover:text-brand-cream"
          >
            ←
          </button>
          <button
            type="button"
            aria-label="Next work"
            onClick={() => go(1)}
            className="flex flex-1 cursor-pointer items-center justify-center transition-colors hover:bg-brand-primary hover:text-brand-cream"
          >
            →
          </button>
        </div>
      </div>

      <div className="group/side relative z-0 hidden min-h-[320px] overflow-hidden lg:col-span-4 lg:block">
        <div className="absolute inset-0 transition-transform duration-[900ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover/side:-translate-x-[3%] group-hover/side:scale-105">
          <img
            src={sideImage}
            alt=""
            loading="lazy"
            className="h-full w-full object-cover"
          />
        </div>
      </div>
    </div>
  );
}
