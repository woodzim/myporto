import type { Metadata } from "next";
import type { ReactNode } from "react";
import ContactForm from "@/components/ContactForm";
import PageHero from "@/components/PageHero";
import { Frame, labelClass } from "@/components/ui";
import { site } from "@/data/site";

export const metadata: Metadata = { title: "contact" };

const icons: Record<string, ReactNode> = {
  Instagram: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="5" />
      <circle cx="12" cy="12" r="4" />
      <circle cx="17.5" cy="6.5" r="0.8" fill="currentColor" />
    </>
  ),
  YouTube: (
    <>
      <rect x="2" y="5" width="20" height="14" rx="4" />
      <path d="m10 9 5 3-5 3z" fill="currentColor" />
    </>
  ),
  WhatsApp: (
    <>
      <path d="M4 20l1.3-3.9A8 8 0 1 1 8 19z" />
      <path d="M9 9.5c0 3 2.5 5.5 5.5 5.5l1-1.5-2-1-1 .8a4 4 0 0 1-2.3-2.3l.8-1-1-2z" />
    </>
  ),
  LinkedIn: (
    <>
      <rect x="3" y="3" width="18" height="18" rx="2" />
      <path d="M8 10v7M8 7v.01M12 17v-4a2 2 0 0 1 4 0v4M12 10v7" />
    </>
  ),
};

function Icon({ children }: { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      className="h-5 w-5 shrink-0"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      {children}
    </svg>
  );
}

export default function ContactPage() {
  return (
    <>
      <PageHero kicker="don't be shy" title="contact me.">
        <img
          src={site.images.contactHero}
          alt=""
          className="absolute inset-0 h-full w-full object-cover"
        />
      </PageHero>

      <section>
        <Frame>
          <div className="grid grid-cols-4 md:grid-cols-10">
            <div className="col-span-4 flex flex-col justify-between gap-16 p-3 py-10 md:col-span-4 md:p-4">
              <h2 className="text-5xl leading-[0.85] font-bold tracking-[-0.06em] md:text-7xl lg:text-8xl">
                say hello.
              </h2>
              <div className="flex flex-col gap-8">
                <a
                  href={`mailto:${site.email}`}
                  className="group inline-flex w-fit items-start gap-3 text-lg leading-relaxed md:text-xl"
                >
                  <span className="pt-1">
                    <Icon>
                      <rect x="3" y="5" width="18" height="14" rx="1" />
                      <path d="m3 6 9 7 9-7" />
                    </Icon>
                  </span>
                  <span className="underline decoration-1 underline-offset-[6px] opacity-80 transition-opacity group-hover:opacity-100">
                    {site.email}
                  </span>
                </a>
                <a
                  href={`tel:${site.phone.replace(/[^+\d]/g, "")}`}
                  className="group -mt-4 inline-flex w-fit items-start gap-3 text-lg leading-relaxed md:text-xl"
                >
                  <span className="pt-1">
                    <Icon>
                      <path d="M5 4h4l2 5-2.5 1.5a11 11 0 0 0 5 5L15 13l5 2v4a2 2 0 0 1-2 2A16 16 0 0 1 3 6a2 2 0 0 1 2-2" />
                    </Icon>
                  </span>
                  <span className="opacity-80 transition-opacity group-hover:opacity-100">
                    {site.phone}
                  </span>
                </a>
                <ul className="flex flex-col gap-4">
                  {site.socials.map((s) => (
                    <li key={s.label}>
                      <a
                        href={s.href}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="group inline-flex w-fit items-center gap-3"
                      >
                        <Icon>{icons[s.label] ?? <circle cx="12" cy="12" r="9" />}</Icon>
                        <span
                          className={`opacity-80 transition-opacity group-hover:opacity-100 ${labelClass}`}
                        >
                          {s.label}
                        </span>
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="col-span-4 border-t border-brand-primary/50 md:col-span-6 md:border-t-0 md:border-l">
              <ContactForm />
            </div>
          </div>
        </Frame>
      </section>
    </>
  );
}
