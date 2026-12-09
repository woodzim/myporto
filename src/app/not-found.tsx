import { CtaLink, kickerClass } from "@/components/ui";

export default function NotFound() {
  return (
    <section className="flex min-h-[calc(100svh-4rem)] flex-col justify-end gap-8 border-b border-brand-primary/50 px-3 py-10 md:px-4">
      <p className={kickerClass}>page not found</p>
      <h1 className="text-[clamp(5rem,30vw,22rem)] leading-[0.8] font-bold tracking-[-0.13em]">
        404.
      </h1>
      <CtaLink href="/" className="self-start">
        back home
      </CtaLink>
    </section>
  );
}
