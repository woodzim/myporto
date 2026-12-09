import type { Metadata } from "next";
import Link from "next/link";
import ChatCta from "@/components/ChatCta";
import PageHero from "@/components/PageHero";
import WorksBrowser from "@/components/WorksBrowser";
import { Frame, Roll, SectionTitle, SpinBadge, labelClass } from "@/components/ui";
import WorkCover from "@/components/WorkCover";
import { featuredWorkSlug, site, workCategories } from "@/data/site";
import { getWorks } from "@/data/works.server";

export const metadata: Metadata = { title: "works" };

export default function WorksPage() {
  const works = getWorks();
  const featured = works.find((w) => w.slug === featuredWorkSlug) ?? works[0];

  return (
    <>
      <PageHero title="works.">
        <img
          src={site.images.worksHero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
        <SpinBadge
          text={`by ${site.firstName} • by ${site.firstName} • by ${site.firstName} • `}
          className="absolute right-4 bottom-4 h-24 w-24 text-white md:h-32 md:w-32"
        />
      </PageHero>

      {/* ---------------------------- FEATURED ---------------------------- */}
      <section>
        <Frame
          className="border-b border-brand-primary/50"
          innerClassName="pt-16 md:pt-40"
        >
          <div className="grid grid-cols-4 md:grid-cols-10">
            <SectionTitle title="featured." />
          </div>
        </Frame>
        <Frame className="border-b border-brand-primary/50">
          <div className="grid grid-cols-4 md:grid-cols-10">
            <Link
              href={`/works/${featured.slug}`}
              tabIndex={-1}
              aria-label={featured.title}
              className="group relative col-span-4 block aspect-[4/3] overflow-hidden border-b border-brand-primary/50 md:col-span-5 md:aspect-auto md:min-h-[44rem] md:border-r md:border-b-0"
            >
              <WorkCover
                work={featured}
                className="transition-transform duration-700 ease-out group-hover:scale-[1.03]"
              />
            </Link>
            <div className="col-span-4 flex flex-col justify-center gap-5 p-3 md:col-span-5 md:gap-6 md:p-4">
              <h3>
                <Link
                  href={`/works/${featured.slug}`}
                  className="text-2xl font-semibold tracking-[-0.03em] transition-opacity hover:opacity-60 md:text-4xl"
                >
                  {featured.title}
                </Link>
              </h3>
              <p className="max-w-[46ch] text-lg leading-relaxed md:text-xl">
                {featured.summary}
              </p>
              <div className="-mx-3 flex flex-wrap gap-x-10 gap-y-4 border-t border-brand-primary/50 px-3 pt-5 md:-mx-4 md:px-4">
                <ul className={`flex flex-col gap-1 ${labelClass}`}>
                  <li>{featured.type}</li>
                </ul>
                <ul className={`flex flex-col gap-1 opacity-60 ${labelClass}`}>
                  {featured.tags.map((t) => (
                    <li key={t}>{t}</li>
                  ))}
                </ul>
              </div>
              <Link
                href={`/works/${featured.slug}`}
                className="group/roll -mx-3 flex items-center justify-between border-t border-brand-primary/50 px-3 py-4 text-lg tracking-[0.06em] uppercase transition-colors hover:bg-brand-primary/10 md:-mx-4 md:px-4 md:py-5 md:text-xl"
              >
                <Roll>learn more</Roll>
                <span className="transition-transform group-hover/roll:translate-x-1">
                  &gt;
                </span>
              </Link>
            </div>
          </div>
        </Frame>
      </section>

      {/* ---------------------------- THE REST ---------------------------- */}
      <section>
        <Frame
          className="border-b border-brand-primary/50"
          innerClassName="pt-16 md:pt-40"
        >
          <div className="grid grid-cols-4 md:grid-cols-10">
            <SectionTitle title="the rest." />
          </div>
        </Frame>
        <WorksBrowser works={works} categories={workCategories} />
      </section>

      <ChatCta image={site.images.worksChat} label="Contact Me" />
    </>
  );
}
