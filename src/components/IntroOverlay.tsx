"use client";

import { useEffect, useState } from "react";
import { site } from "@/data/site";

const COLS = 12;

/**
 * Layar pembuka: angka 000 → 100, lalu 12 kolom tersapu ke atas.
 * Hanya tampil sekali per sesi browser (lihat script di layout.tsx).
 */
export default function IntroOverlay() {
  const [count, setCount] = useState(0);
  const [phase, setPhase] = useState<"count" | "exit" | "done">("count");

  useEffect(() => {
    if (document.documentElement.classList.contains("intro-seen")) return;

    let raf = 0;
    const timers: number[] = [];
    const start = performance.now();

    const step = (t: number) => {
      const p = Math.min(1, (t - start) / 1500);
      setCount(Math.round((1 - Math.pow(1 - p, 3)) * 100));
      if (p < 1) {
        raf = requestAnimationFrame(step);
        return;
      }
      timers.push(window.setTimeout(() => setPhase("exit"), 200));
      timers.push(
        window.setTimeout(() => {
          setPhase("done");
          try {
            sessionStorage.setItem("intro-seen", "1");
          } catch {}
        }, 1600),
      );
    };
    raf = requestAnimationFrame(step);

    return () => {
      cancelAnimationFrame(raf);
      timers.forEach(clearTimeout);
    };
  }, []);

  if (phase === "done") return null;
  const exiting = phase === "exit";

  return (
    <div
      id="intro-overlay"
      aria-hidden="true"
      className="fixed inset-0 z-[100] overflow-hidden"
    >
      {Array.from({ length: COLS }, (_, i) => (
        <div
          key={i}
          className="absolute top-0 h-full bg-brand-cream transition-transform duration-[900ms] ease-[cubic-bezier(0.65,0,0.35,1)]"
          style={{
            left: `${(i * 100) / COLS}%`,
            width: `calc(${100 / COLS}% + 1px)`,
            transform: exiting ? "translateY(-100%)" : "translateY(0)",
            transitionDelay: `${i * 45}ms`,
          }}
        />
      ))}

      <div
        className={`absolute inset-0 z-10 transition-opacity duration-500 ${exiting ? "opacity-0" : "opacity-100"}`}
      >
        <div className="absolute inset-0 flex items-center justify-center">
          <span className="text-[10vh] leading-none font-bold tracking-[-0.08em] text-brand-primary">
            {site.name}
          </span>
        </div>
        <div className="absolute inset-x-0 bottom-0 flex h-[calc(100%/7)] flex-col">
          <div
            className="h-px w-full origin-left bg-brand-primary"
            style={{ transform: `scaleX(${count / 100})` }}
          />
          <div className="grid min-h-0 flex-1 grid-cols-4 md:grid-cols-12">
            <div className="col-span-2 flex items-end border-r border-brand-primary/50 p-3 md:col-span-3 md:p-4">
              <span className="block text-[clamp(2rem,6vw,4.5rem)] leading-none font-bold text-brand-primary tabular-nums">
                {String(count).padStart(3, "0")}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
