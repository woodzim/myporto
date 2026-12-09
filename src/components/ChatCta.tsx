import { CtaLink, Frame, SectionTitle } from "./ui";

/** Section "want to chat?" di bagian bawah halaman. */
export default function ChatCta({
  image,
  label = "contact me",
}: {
  image: string;
  label?: string;
}) {
  return (
    <section>
      <Frame innerClassName="pt-16 md:pt-40">
        <div className="grid grid-cols-4 border-b border-brand-primary/50 md:grid-cols-10">
          <SectionTitle kicker="want to" title="chat?" />
        </div>
        <div className="grid grid-cols-4 md:grid-cols-10">
          <div className="col-span-4 flex flex-col items-start gap-8 border-brand-primary/50 p-3 py-14 md:col-span-4 md:border-r md:p-4 md:py-20">
            <p className="max-w-[46ch] text-lg leading-relaxed md:text-xl">
              Got a project in mind? I&apos;d love to hear about it.
            </p>
            <CtaLink href="/contact">{label}</CtaLink>
          </div>
          <div className="relative col-span-4 min-h-[360px] overflow-hidden md:col-span-6 md:min-h-[560px]">
            <img
              src={image}
              alt=""
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover"
            />
          </div>
        </div>
      </Frame>
    </section>
  );
}
