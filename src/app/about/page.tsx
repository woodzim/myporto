import type { Metadata } from "next";
import type { ReactNode } from "react";
import ChatCta from "@/components/ChatCta";
import PageHero from "@/components/PageHero";
import { CtaLink, kickerClass, labelClass } from "@/components/ui";
import {
  certifications,
  education,
  experience,
  site,
  toolkit,
  type TimelineItem,
} from "@/data/site";

export const metadata: Metadata = { title: "about" };

/** Section dengan kolom samping yang "sticky" saat discroll. */
function StickySection({
  kicker,
  title,
  image,
  caption,
  reverse = false,
  children,
}: {
  kicker: string;
  title: string;
  image: string;
  caption?: string;
  reverse?: boolean;
  children: ReactNode;
}) {
  return (
    <section className="border-b border-brand-primary/50">
      <div className="grid grid-cols-4 items-start md:grid-cols-12">
        <aside
          className={`col-span-4 flex flex-col gap-6 p-3 md:sticky md:top-16 md:col-span-5 md:h-[calc(100svh-4rem)] md:gap-8 md:p-4 md:py-8 ${reverse ? "md:order-2" : "md:order-1"}`}
        >
          <div>
            <p className="mb-5 text-[0.85rem] font-bold tracking-[0.18em] uppercase opacity-75 md:mb-7 md:text-base">
              {kicker}
            </p>
            <h2 className="text-[clamp(2.25rem,4.6vw,4rem)] leading-[0.92] font-bold tracking-[-0.05em] text-balance">
              {title}
            </h2>
          </div>
          <figure className="flex min-h-0 flex-1 flex-col">
            <div className="relative aspect-4/5 w-full overflow-hidden border border-brand-primary/50 md:aspect-auto md:min-h-0 md:flex-1">
              <img
                src={image}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
            {caption && (
              <figcaption className={`mt-3 shrink-0 opacity-50 ${labelClass}`}>
                {caption}
              </figcaption>
            )}
          </figure>
        </aside>
        <div
          className={`col-span-4 border-brand-primary/50 md:col-span-7 md:self-stretch ${reverse ? "md:order-1 md:border-r" : "md:order-2 md:border-l"}`}
        >
          {children}
        </div>
      </div>
    </section>
  );
}

const block = "p-3 py-14 md:p-4 md:py-20";
const chip =
  "inline-flex items-center border border-brand-primary/50 px-2 py-1 font-mono text-[0.72rem] leading-none tracking-[0.02em] lowercase transition-colors duration-300 hover:bg-brand-primary hover:text-brand-cream md:text-[0.78rem]";
const mono = "font-mono text-[0.72rem] tracking-[0.02em] md:text-[0.78rem]";

/** Daftar riwayat (pengalaman / pendidikan). */
function Timeline({ items }: { items: TimelineItem[] }) {
  return (
    <ol className="-mx-3 md:-mx-4">
      {items.map((it) => (
        <li
          key={`${it.period}-${it.role}`}
          className="border-b border-brand-primary/50"
        >
          <div className="grid gap-1.5 px-3 py-5 md:grid-cols-[9rem_1fr] md:gap-x-6 md:px-4">
            <p className={`pt-1 leading-[1.5] opacity-60 ${mono}`}>
              {it.period}
            </p>
            <div>
              <h4 className="text-lg font-semibold tracking-[-0.01em] md:text-xl">
                {it.role}
              </h4>
              <p className={`mt-1.5 leading-[1.7] opacity-80 ${mono}`}>
                {it.href ? (
                  <a
                    href={it.href}
                    target="_blank"
                    rel="noreferrer noopener"
                    className="underline underline-offset-4 transition-opacity hover:opacity-60"
                  >
                    {it.company}
                  </a>
                ) : (
                  it.company
                )}
                {it.meta?.map((m) => (
                  <span key={m} className="whitespace-nowrap opacity-60">
                    {" "}
                    · {m}
                  </span>
                ))}
              </p>
            </div>
          </div>
        </li>
      ))}
    </ol>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero kicker={site.kicker} title={site.title}>
        <img
          src={site.images.aboutHero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      </PageHero>

      <StickySection
        kicker={`Hi, I'm ${site.firstName}!`}
        title="This is me."
        image={site.images.aboutMe}
        caption={site.about.caption}
      >
        <div className={block}>
          <p className="text-[clamp(1.75rem,3.6vw,3.25rem)] leading-[1.06] font-bold tracking-[-0.04em]">
            {site.about.headline}
          </p>
        </div>

        <div className={`${block} border-t border-brand-primary/50`}>
          <div className="flex flex-col gap-6">
            {site.about.paragraphs.map((p, i) => (
              <p
                key={i}
                className="max-w-[62ch] text-lg leading-relaxed md:text-xl"
              >
                {p}
              </p>
            ))}
            <div className="mt-2 flex flex-wrap gap-3">
              <CtaLink href="/contact" className="px-5 py-3">
                Get in touch
              </CtaLink>
              <a
                href={site.cv}
                target="_blank"
                rel="noreferrer"
                className="inline-block border border-brand-primary/50 bg-brand-primary px-5 py-3 text-lg leading-[1.3] tracking-[0.06em] text-brand-cream uppercase transition-opacity hover:opacity-80 md:text-xl"
              >
                Download CV ↓
              </a>
            </div>
          </div>
        </div>

        <div className={`${block} border-t border-brand-primary/50`}>
          <div className="flex flex-col gap-8">
            <div>
              <p className={`mb-3 ${kickerClass}`}>what I work in</p>
              <h3 className="text-2xl font-semibold tracking-[-0.03em] md:text-4xl">
                Toolkit
              </h3>
            </div>
            <div className="flex flex-col gap-7">
              {toolkit.map((group, i) => (
                <div key={group.title}>
                  <h4 className="flex items-center gap-2 border-b border-brand-primary/50 pb-2 text-base font-bold tracking-[-0.01em] md:text-lg">
                    <span
                      aria-hidden="true"
                      className="inline-block h-2.5 w-2.5 bg-brand-primary"
                    />
                    <span className="tabular-nums">
                      0{i + 1}
                      <span className="mx-1.5 opacity-40">—</span>
                    </span>
                    {group.title}
                  </h4>
                  <ul className="mt-3 flex flex-wrap gap-1.5">
                    {group.items.map((it) => (
                      <li key={it} className={chip}>
                        {it}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </div>
      </StickySection>

      <StickySection
        kicker="Experience"
        title={site.about.experienceTitle}
        image={site.images.aboutExperience}
        reverse
      >
        <div className={block}>
          <Timeline items={experience} />
        </div>
      </StickySection>

      <StickySection
        kicker="Education"
        title={site.about.educationTitle}
        image={site.images.aboutEducation}
      >
        <div className={block}>
          <Timeline items={education} />
        </div>
        <div className={`${block} border-t border-brand-primary/50`}>
          <p className={`mb-3 ${kickerClass}`}>certifications</p>
          <ul className="mt-4 flex flex-wrap gap-1.5">
            {certifications.map((c) => (
              <li key={c} className={chip}>
                {c}
              </li>
            ))}
          </ul>
        </div>
      </StickySection>

      <ChatCta image={site.images.aboutChat} label="Contact Me" />
    </>
  );
}
