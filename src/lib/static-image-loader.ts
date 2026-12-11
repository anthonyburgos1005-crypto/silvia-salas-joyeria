/** Apunta a las versiones WebP que genera scripts/optimizar-fotos.mjs en la exportación estática. */
export default function staticImageLoader({ src, width }: { src: string; width: number }) {
  return src.replace(/\.jpg$/, `.w${width}.webp`);
}
