import type { Metadata } from "next";
import { Space_Grotesk, Space_Mono } from "next/font/google";
import Footer from "@/components/Footer";
import GridLines from "@/components/GridLines";
import Header from "@/components/Header";
import IntroOverlay from "@/components/IntroOverlay";
import { site } from "@/data/site";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  variable: "--font-space-grotesk",
  subsets: ["latin"],
});

const spaceMono = Space_Mono({
  variable: "--font-space-mono",
  subsets: ["latin"],
  weight: ["400", "700"],
});

export const metadata: Metadata = {
  title: {
    default: `${site.fullName} — Portfolio`,
    template: `%s — ${site.name}`,
  },
  description: site.description,
};

/**
 * Dijalankan sebelum halaman tampil:
 * - pasang tema tersimpan (light/dark) supaya tidak berkedip
 * - lewati intro kalau sudah pernah dilihat di sesi ini
 */
const bootScript = `(function(){try{var d=document.documentElement;var t=localStorage.getItem('theme');if(t==='dark'||t==='light')d.dataset.theme=t;if(sessionStorage.getItem('intro-seen')||matchMedia('(prefers-reduced-motion: reduce)').matches)d.classList.add('intro-seen')}catch(e){}})();`;

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      data-theme="light"
      className={`${spaceGrotesk.variable} ${spaceMono.variable}`}
      suppressHydrationWarning
    >
      <head>
        <script dangerouslySetInnerHTML={{ __html: bootScript }} />
      </head>
      <body>
        <GridLines />
        <IntroOverlay />
        <Header />
        <main className="pt-14 md:pt-16">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
