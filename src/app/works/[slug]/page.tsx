import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import ChatCta from "@/components/ChatCta";
import WorkCover from "@/components/WorkCover";
import { CtaLink, Frame, Roll, kickerClass, labelClass } from "@/components/ui";
import { site, works } from "@/data/site";
import { getWork, getWorks } from "@/data/works.server";

export function generateStaticParams() {
  return works.map((w) => ({ slug: w.slug }));
}

export async function generateMetadata({
  params,
}: PageProps<"/works/[slug]">): Promise<Metadata> {
  const { slug } = await params;
  const work = getWork(slug);
  return work ? { title: work.title, description: work.summary } : {};
}

export default async function WorkPage({ params }: PageProps<"/works/[slug]">) {
  const { slug } = await params;
  const all = getWorks();
  const index = all.findIndex((w) => w.slug === slug);
  if (index === -1) notFound();

  const work = all[index];
  const next = all[(index + 1) % all.length];
  // Gambar sampul sudah tampil besar di atas, jadi tidak diulang di galeri.
  const gallery = (work.gallery ?? []).filter((src) => src !== work.image);

  const facts = [
    ["type", work.type],
    ["role", work.role],
    ["year", work.year ? String(work.year) : undefined],
    ["services", work.tags.join(", ")],
  ].filter((f): f is [string, string] => Boolean(f[1]));

  return (
    <>
      <section className="border-b border-brand-primary/50">
        <div className="flex flex-col justify-end gap-6 px-3 py-8 md:px-4 md:py-12">
          <Link
            href="/works"
            className={`group/roll inline-flex items-center gap-2 self-start opacity-70 transition-opacity hover:opacity-100 ${labelClass}`}
          >
            <span aria-hidden="true">←</span>
            <Roll>all works</Roll>
          </Link>
          <h1 className="fade-up text-[clamp(3rem,10vw,10rem)] leading-[0.85] font-bold tracking-[-0.08em]">
            {work.title}
          </h1>
        </div>
      </section>

      <section className="border-b border-brand-primary/50">
        <div className="relative aspect-4/3 overflow-hidden md:aspect-[21/9]">
          <WorkCover work={work} eager />
        </div>
      </section>

      <section>
        <Frame>
          <div className="grid grid-cols-4 md:grid-cols-10">
            <dl className="col-span-4 grid grid-cols-2 content-start border-b border-brand-primary/50 md:col-span-3 md:block md:border-r md:border-b-0">
              {facts.map(([k, v]) => (
                <div
                  key={k}
                  className="border-b border-brand-primary/50 p-3 odd:border-r md:p-4 md:odd:border-r-0"
                >
                  <dt className={`mb-2 ${kickerClass}`}>{k}</dt>
                  <dd className="text-lg leading-snug">{v}</dd>
                </div>
              ))}
            </dl>
            <div className="col-span-4 flex flex-col items-start gap-6 p-3 py-14 md:col-span-7 md:p-4 md:py-20">
              <p className="max-w-[46ch] text-[clamp(1.5rem,2.6vw,2.25rem)] leading-[1.15] font-bold tracking-[-0.03em]">
                {work.summary}
              </p>
              {work.body.map((p, i) => (
                <p
                  key={i}
                  className="max-w-[62ch] text-lg leading-relaxed md:text-xl"
                >
                  {p}
                </p>
              ))}
              {work.links && work.links.length > 0 && (
                <ul className="mt-2 flex flex-wrap gap-2">
                  {work.links.map((l) => (
                    <li key={l.href}>
                      <a
                        href={l.href}
                        target="_blank"
                        rel="noreferrer noopener"
                        className="inline-block border border-brand-primary/50 px-4 py-2 text-base tracking-[0.06em] uppercase transition-colors hover:bg-brand-primary hover:text-brand-cream md:text-lg"
                      >
                        {l.label} ↗
                      </a>
                    </li>
                  ))}
                </ul>
              )}
            </div>
          </div>
        </Frame>
      </section>

      {gallery.length > 0 && (
        <section className="border-t border-brand-primary/50">
          <Frame>
            <div className="grid grid-cols-4 md:grid-cols-10">
              <p className={`col-span-4 border-b border-brand-primary/50 p-3 md:col-span-10 md:p-4 ${kickerClass}`}>
                gallery — {gallery.length}
              </p>
              <div
                className={`col-span-4 md:col-span-10 ${gallery.length > 1 ? "md:columns-2 md:gap-0" : ""}`}
                style={{
                  columnRule:
                    "1px solid color-mix(in oklab, var(--brand-primary) 50%, transparent)",
                }}
              >
                {gallery.map((src, i) => (
                  <a
                    key={src}
                    href={src}
                    target="_blank"
                    rel="noreferrer"
                    className="group block break-inside-avoid overflow-hidden border-b border-brand-primary/50"
                  >
                    <img
                      src={src}
                      alt={`${work.title} — ${i + 1}`}
                      loading="lazy"
                      className="block h-auto w-full transition-transform duration-700 ease-out group-hover:scale-[1.02]"
                    />
                  </a>
                ))}
              </div>
            </div>
          </Frame>
        </section>
      )}

      <section className="border-y border-brand-primary/50">
        <Link
          href={`/works/${next.slug}`}
          className="group grid grid-cols-4 transition-colors hover:bg-brand-primary hover:text-brand-cream md:grid-cols-12"
        >
          <span
            className={`col-span-4 p-3 opacity-70 md:col-span-2 md:p-4 ${labelClass}`}
          >
            next project
          </span>
          <span className="col-span-3 p-3 text-4xl font-bold tracking-[-0.06em] md:col-span-8 md:p-4 md:text-7xl">
            {next.title}
          </span>
          <span className="col-span-1 flex items-center justify-end p-3 text-3xl transition-transform group-hover:translate-x-1 md:col-span-2 md:p-4">
            →
          </span>
        </Link>
      </section>

      <div className="flex justify-center py-16">
        <CtaLink href="/works">view all works</CtaLink>
      </div>

      <ChatCta image={site.images.chat} />
    </>
  );
}
