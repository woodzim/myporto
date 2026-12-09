/** 12 garis vertikal tipis di latar belakang (4 kolom di mobile). */
export default function GridLines() {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 -z-1 grid grid-cols-4 md:grid-cols-12"
    >
      {Array.from({ length: 12 }, (_, i) => (
        <span
          key={i}
          className={`h-full border-l ${i === 0 ? "border-transparent" : "border-brand-primary/25"} ${i >= 4 ? "hidden md:block" : ""}`}
        />
      ))}
    </div>
  );
}
