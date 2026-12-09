import type { Work } from "@/data/site";

/**
 * Sampul project: gambar kalau ada, kalau tidak kartu tipografi
 * berwarna tema berisi judul project.
 */
export default function WorkCover({
  work,
  className = "",
  compact = false,
  eager = false,
}: {
  work: Pick<Work, "title" | "type" | "image" | "imagePosition">;
  className?: string;
  /** Versi kecil (thumbnail): hanya inisial. */
  compact?: boolean;
  eager?: boolean;
}) {
  if (work.image) {
    return (
      <img
        src={work.image}
        alt={compact ? "" : work.title}
        loading={eager ? "eager" : "lazy"}
        style={{ objectPosition: work.imagePosition }}
        className={`absolute inset-0 h-full w-full object-cover ${className}`}
      />
    );
  }

  const initials = work.title
    .split(/\s+/)
    .slice(0, 2)
    .map((w) => w[0])
    .join("");

  return (
    <div
      aria-hidden={compact}
      className={`absolute inset-0 flex flex-col justify-between overflow-hidden bg-brand-primary p-3 text-brand-cream md:p-5 ${className}`}
    >
      {compact ? (
        <span className="m-auto text-2xl font-bold tracking-[-0.06em] md:text-3xl">
          {initials}.
        </span>
      ) : (
        <>
          <span className="text-[0.65rem] tracking-[0.18em] uppercase opacity-70">
            {work.type}
          </span>
          <span className="text-[clamp(2rem,5vw,4.5rem)] leading-[0.85] font-bold tracking-[-0.06em] break-words">
            {work.title}.
          </span>
        </>
      )}
    </div>
  );
}
