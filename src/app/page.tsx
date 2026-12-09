import Link from "next/link";
import ChatCta from "@/components/ChatCta";
import WorksSlider from "@/components/WorksSlider";
import {
  CtaLink,
  Frame,
  Marquee,
  SectionTitle,
  SpinBadge,
  labelClass,
  vars,
} from "@/components/ui";
import { selectedWorkSlugs, services, site } from "@/data/site";
import { getWorks } from "@/data/works.server";

export default function Home() {
  const works = getWorks();
  const selected = selectedWorkSlugs
    .map((slug) => works.find((w) => w.slug === slug))
    .filter((w) => w !== undefined);

  return (
    <>
      {/* ------------------------------ HERO ------------------------------ */}
      <section className="flex flex-col border-b border-brand-primary/50 md:min-h-[calc(100svh-4rem)]">
        <div className="grid grid-cols-4 border-b border-brand-primary/50 md:min-h-[40svh] md:flex-1 md:grid-cols-12">
          <div className="relative col-span-4 aspect-[4/3] overflow-hidden border-b border-brand-primary/50 md:col-span-8 md:aspect-auto md:h-full md:border-r md:border-b-0">
            <img
              src={site.images.heroMedia}
              alt=""
              className="fade-up absolute inset-0 h-full w-full object-cover"
            />
          </div>
          <div className="relative col-span-4 aspect-[3/4] overflow-hidden md:aspect-auto md:h-full">
            <img
              src={site.images.heroPortrait}
              alt="Portrait"
              className="fade-up absolute inset-0 h-full w-full object-cover"
              style={vars({ "--d": "150ms" })}
            />
          </div>
        </div>
        <div className="grid grid-cols-4 md:grid-cols-12">
          <div className="col-span-4 flex items-end px-3 py-3 md:col-span-7 md:px-4 md:py-5">
            <h1
              aria-label={site.name}
              className="overflow-hidden pb-[0.05em] text-[clamp(3.5rem,22vw,17rem)] leading-[0.8] font-bold tracking-[-0.13em]"
            >
              {site.name.split("").map((ch, i) => (
                <span
                  key={i}
                  aria-hidden="true"
                  className="letter"
                  style={vars({ "--i": i })}
                >
                  {ch}
                </span>
              ))}
            </h1>
          </div>
          <ul className="col-span-3 flex flex-col justify-end gap-1 border-brand-primary/50 p-3 text-base leading-[1.15] font-medium tracking-[-0.02em] md:col-span-3 md:border-l md:p-4 md:text-xl lg:text-2xl">
            {site.roles.map((r, i) => (
              <li
                key={r}
                className="fade-up"
                style={vars({ "--d": `${300 + i * 100}ms` })}
              >
                {r}
              </li>
            ))}
          </ul>
          <div className="col-span-1 flex items-center justify-center border-brand-primary/50 p-3 md:col-span-2 md:border-l md:p-4">
            <SpinBadge
              text={`${site.fullName} • design portfolio • `}
              className="h-20 w-20 md:h-36 md:w-36"
            />
          </div>
        </div>
      </section>

      {/* -------------------------- THE DEVELOPER ------------------------- */}
      <section>
        <Frame innerClassName="pt-16 md:pt-40">
          <div className="grid grid-cols-4 border-b border-brand-primary/50 md:grid-cols-10">
            <SectionTitle kicker={site.kicker} title={site.title} />
          </div>
          <div className="grid grid-cols-4 border-b border-brand-primary/50 md:grid-cols-10">
            <div className="col-span-4 flex flex-col items-start gap-8 border-brand-primary/50 p-3 py-14 md:col-span-4 md:border-r md:p-4 md:py-20">
              <p className="max-w-[46ch] text-lg leading-relaxed md:text-xl">
                {site.intro}
              </p>
              <CtaLink href="/about">learn more</CtaLink>
            </div>
            <div className="relative col-span-4 min-h-[220px] overflow-hidden md:col-span-6 md:min-h-[300px]">
              <img
                src={site.images.developerSide}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full object-cover"
              />
            </div>
          </div>
          <div className="relative aspect-4/3 overflow-hidden md:aspect-16/9">
            <img
              src={site.images.developerWide}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </Frame>
      </section>

      {/* ------------------------- SELECTED WORKS ------------------------- */}
      <section className="border-b border-brand-primary/50">
        <Frame innerClassName="pt-16 md:pt-40">
          <div className="grid grid-cols-4 border-b border-brand-primary/50 md:grid-cols-10">
            <SectionTitle kicker="selected" title="works." />
          </div>
          <WorksSlider works={selected} sideImage={site.images.sliderSide} />
        </Frame>
        <Link
          href="/works"
          aria-label="view all works"
          className="group/marquee relative block h-10 overflow-hidden border-t border-brand-primary/50 transition-colors hover:bg-brand-primary hover:text-brand-cream md:h-12"
        >
          <Marquee
            slow
            className={`group-hover/marquee:[animation-play-state:paused] ${labelClass}`}
          >
            {Array.from({ length: 14 }, (_, i) => (
              <span
                key={i}
                className="flex shrink-0 items-center whitespace-nowrap"
              >
                view all works<span className="px-6 opacity-40">/</span>
              </span>
            ))}
          </Marquee>
        </Link>
      </section>

      {/* ---------------------------- SERVICES ---------------------------- */}
      <section>
        <Frame innerClassName="pt-16 md:pt-40">
          <div className="grid grid-cols-4 md:grid-cols-10">
            <SectionTitle kicker="my" title="services." />
          </div>
        </Frame>
        {services.map((s, i) => (
          <div
            key={s.title}
            className={`group grid grid-cols-4 border-b border-brand-primary/50 transition-[min-height] duration-[600ms] ease-[cubic-bezier(0.16,1,0.3,1)] md:min-h-[250px] md:grid-cols-12 md:hover:min-h-[360px] ${i === 0 ? "border-t" : ""}`}
          >
            <span
              className={`col-span-1 flex items-start p-3 tabular-nums opacity-60 md:p-4 ${labelClass}`}
            >
              0{i + 1}
            </span>
            <h3 className="col-span-3 flex items-center border-l border-brand-primary/50 p-3 text-2xl font-semibold tracking-[-0.03em] md:col-span-6 md:border-r md:p-4 md:text-4xl">
              {s.title}
            </h3>
            <ul
              className={`col-span-3 col-start-2 flex flex-col justify-center gap-1 border-l border-brand-primary/50 p-3 md:col-span-2 md:col-start-auto md:border-r md:border-l-0 md:p-4 ${labelClass}`}
            >
              {s.items.map((it) => (
                <li key={it}>{it}</li>
              ))}
            </ul>
            <div className="relative col-span-4 h-48 overflow-hidden md:col-span-3 md:h-auto">
              <div className="absolute inset-0 -translate-y-[3%] scale-110 transition-transform duration-[700ms] ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:translate-y-0 group-hover:scale-100">
                <img
                  src={s.image}
                  alt=""
                  loading="lazy"
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        ))}
      </section>

      <ChatCta image={site.images.chat} />
    </>
  );
}
