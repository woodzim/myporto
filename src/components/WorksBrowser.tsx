"use client";

import Link from "next/link";
import { useState } from "react";
import type { Work } from "@/data/site";
import { Frame, labelClass } from "./ui";
import WorkCover from "./WorkCover";

/*
 * Pola ukuran kartu (lebar dari 10 kolom + rasio gambar), diulang terus.
 * Class Tailwind harus ditulis lengkap supaya terdeteksi saat build.
 */
const layout = [
  { span: 3, aspect: "aspect-3/4" },
  { span: 3, aspect: "aspect-square" },
  { span: 4, aspect: "aspect-16/9" },
  { span: 6, aspect: "aspect-2/1" },
  { span: 4, aspect: "aspect-4/5" },
  { span: 5, aspect: "aspect-3/2" },
  { span: 5, aspect: "aspect-square" },
  { span: 3, aspect: "aspect-3/4" },
  { span: 3, aspect: "aspect-square" },
];

const spanClass: Record<number, string> = {
  1: "md:col-span-1",
  2: "md:col-span-2",
  3: "md:col-span-3",
  4: "md:col-span-4",
  5: "md:col-span-5",
  6: "md:col-span-6",
  7: "md:col-span-7",
};

/** Atur kartu per baris (10 kolom) supaya kartu terakhir di baris tanpa garis kanan. */
function arrange(list: Work[]) {
  let used = 0;
  const cards = list.map((w, i) => {
    const { span, aspect } = layout[i % layout.length];
    if (used + span > 10) used = 0;
    used += span;
    return { w, span, aspect, endOfRow: used === 10 };
  });
  return { cards, filler: used > 0 && used < 10 ? 10 - used : 0 };
}

export default function WorksBrowser({
  works,
  categories,
}: {
  works: Work[];
  categories: string[];
}) {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("All");

  const q = query.trim().toLowerCase();
  const visible = works.filter(
    (w) =>
      (category === "All" || w.tags.includes(category)) &&
      (!q ||
        [w.title, w.type, ...w.tags].some((s) => s.toLowerCase().includes(q))),
  );

  const { cards, filler } = arrange(visible);

  const pill = (active: boolean) =>
    `cursor-pointer border border-brand-primary/50 px-3 py-1.5 transition-colors md:px-4 ${labelClass} ${active ? "bg-brand-primary text-brand-cream" : "hover:bg-brand-primary hover:text-brand-cream"}`;

  return (
    <>
      <Frame className="border-b border-brand-primary/50">
        <div className="grid grid-cols-4 md:grid-cols-10">
          <label className="col-span-4 flex cursor-text items-center gap-3 border-b border-brand-primary/50 p-3 transition-colors focus-within:bg-brand-primary focus-within:text-brand-cream md:col-span-3 md:border-r md:border-b-0 md:p-4">
            <svg
              viewBox="0 0 24 24"
              className="h-4 w-4 shrink-0"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.5"
              aria-hidden="true"
            >
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-4-4" />
            </svg>
            <input
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search works"
              aria-label="Search works"
              className={`w-full bg-transparent placeholder:text-current placeholder:opacity-70 focus:outline-none ${labelClass}`}
            />
          </label>
          <div className="col-span-4 flex flex-wrap items-center gap-2 p-3 md:col-span-7 md:p-4">
            {["All", ...categories].map((c) => (
              <button
                key={c}
                type="button"
                aria-pressed={category === c}
                onClick={() => setCategory(c)}
                className={pill(category === c)}
              >
                {c}
              </button>
            ))}
          </div>
        </div>
      </Frame>

      <Frame>
        <div className="grid grid-cols-4 md:grid-cols-10">
          {cards.map(({ w, span, aspect, endOfRow }) => (
            <Link
              key={w.slug}
              href={`/works/${w.slug}`}
              className={`group/item col-span-4 flex flex-col border-b border-brand-primary/50 ${spanClass[span]} ${endOfRow ? "" : "md:border-r"}`}
            >
              <div className={`relative w-full grow overflow-hidden ${aspect}`}>
                <WorkCover
                  work={w}
                  className="transition-transform duration-700 ease-out group-hover/item:scale-[1.05]"
                />
              </div>
              <div className="mt-auto flex flex-col gap-1 border-t border-brand-primary/50 p-3 md:p-4">
                <h3 className="text-base font-semibold tracking-[-0.02em] md:text-lg">
                  {w.title}
                </h3>
                <p className={`opacity-60 ${labelClass}`}>{w.type}</p>
              </div>
            </Link>
          ))}
          {filler > 0 && (
            <div
              className={`hidden border-b border-brand-primary/50 md:block ${spanClass[filler]}`}
            />
          )}
          {cards.length === 0 && (
            <p
              className={`col-span-4 p-3 py-16 text-center opacity-70 md:col-span-10 md:p-4 md:py-24 ${labelClass}`}
            >
              No works found.
            </p>
          )}
        </div>
      </Frame>
    </>
  );
}
