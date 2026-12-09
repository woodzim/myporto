import fs from "node:fs";
import path from "node:path";
import { works, type Work } from "./site";

const IMAGE = /\.(jpe?g|png|webp|avif|gif)$/i;

/** Daftar gambar di /public/images/<dir>, diurutkan berdasarkan nama file. */
function readGallery(dir: string) {
  try {
    const abs = path.join(process.cwd(), "public", "images", dir);
    return fs
      .readdirSync(abs)
      .filter((f) => IMAGE.test(f))
      .sort((a, b) => a.localeCompare(b, undefined, { numeric: true }))
      .map((f) => `/images/${dir}/${encodeURIComponent(f)}`);
  } catch {
    return [];
  }
}

/**
 * Semua project, dengan galeri dari folder (`galleryDir`) sudah dibaca.
 * Dipanggil di server saat build, lalu hasilnya dikirim ke komponen.
 */
export function getWorks(): Work[] {
  return works.map((w) => {
    if (!w.galleryDir) return w;
    const files = readGallery(w.galleryDir);
    return {
      ...w,
      image: w.image ?? files[0],
      gallery: [...(w.gallery ?? []), ...files],
    };
  });
}

export function getWork(slug: string) {
  return getWorks().find((w) => w.slug === slug);
}
