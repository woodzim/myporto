"use client";

import { useState, type FormEvent } from "react";
import { site } from "@/data/site";
import { labelClass } from "./ui";

/*
 * Form tanpa backend: saat dikirim, aplikasi email pengunjung terbuka
 * dengan isi pesan yang sudah terisi (mailto:).
 * Kalau mau pesan masuk langsung tanpa aplikasi email, bisa ganti
 * dengan layanan gratis seperti Formspree / Web3Forms (lihat README).
 */
export default function ContactForm() {
  const [sent, setSent] = useState(false);

  function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const get = (k: string) => String(data.get(k) ?? "");

    const subject = `New enquiry from ${get("name")}`;
    const body = [
      `Name: ${get("name")}`,
      `Email: ${get("email")}`,
      `Phone: ${get("phone")}`,
      "",
      get("message"),
    ].join("\n");

    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
    e.currentTarget.reset();
  }

  const field =
    "min-w-0 border-b border-brand-primary/25 p-3 transition-colors focus-within:bg-brand-primary/5 md:p-4";
  const input =
    "w-full appearance-none rounded-none border-0 bg-transparent p-0 pt-2 text-lg leading-relaxed text-current outline-none md:text-xl";
  const label = `block opacity-60 ${labelClass}`;

  return (
    <form onSubmit={onSubmit} className="grid grid-cols-4 md:grid-cols-6">
      <div className={`col-span-4 md:col-span-3 ${field}`}>
        <label className={label} htmlFor="c-name">
          Name<span className="opacity-70"> *</span>
        </label>
        <input id="c-name" name="name" type="text" required className={input} />
      </div>
      <div
        className={`col-span-4 md:col-span-3 md:border-l md:border-l-brand-primary/25 ${field}`}
      >
        <label className={label} htmlFor="c-email">
          Email<span className="opacity-70"> *</span>
        </label>
        <input
          id="c-email"
          name="email"
          type="email"
          required
          className={input}
        />
      </div>
      <div className={`col-span-4 md:col-span-6 ${field}`}>
        <label className={label} htmlFor="c-phone">
          Phone<span className="opacity-70"> *</span>
        </label>
        <input id="c-phone" name="phone" type="tel" required className={input} />
      </div>
      <div className={`col-span-4 md:col-span-6 ${field}`}>
        <label className={label} htmlFor="c-message">
          Message<span className="opacity-70"> *</span>
        </label>
        <textarea
          id="c-message"
          name="message"
          required
          rows={6}
          className={`${input} resize-none`}
        />
      </div>
      <div className="col-span-4 flex flex-wrap items-center gap-x-6 gap-y-3 p-3 pt-8 md:col-span-6 md:p-4 md:pt-10">
        <button
          type="submit"
          className="group relative cursor-pointer overflow-hidden border border-brand-primary/50 px-6 py-3 text-lg leading-[1.3] tracking-[0.06em] uppercase md:text-xl"
        >
          <span className="absolute inset-0 origin-bottom scale-y-0 bg-current transition-transform duration-500 ease-[cubic-bezier(0.16,1,0.3,1)] group-hover:scale-y-100" />
          <span className="relative transition-colors duration-300 group-hover:text-brand-cream">
            Submit
          </span>
        </button>
        {sent && (
          <p role="status" className={`opacity-80 ${labelClass}`}>
            Thanks! Your email app should open now.
          </p>
        )}
      </div>
    </form>
  );
}
