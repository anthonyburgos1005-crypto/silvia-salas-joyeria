// Tras exportar la web, crea cada foto en los anchos que pide next/image.
// Los anchos deben coincidir con deviceSizes e imageSizes de next.config.ts.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { join } from "node:path";
import sharp from "sharp";

const WIDTHS = [96, 240, 360, 480, 750, 1080, 1440, 1920, 2560];
const dir = join("out", "_next", "static", "media");
const photos = (await readdir(dir)).filter((name) => name.endsWith(".jpg"));

let bytes = 0;
for (const name of photos) {
  const original = await readFile(join(dir, name));
  await Promise.all(
    WIDTHS.map(async (width) => {
      const photo = await sharp(original).resize({ width, withoutEnlargement: true }).webp({ quality: 80 }).toBuffer();
      await writeFile(join(dir, name.replace(/\.jpg$/, `.w${width}.webp`)), photo);
      bytes += photo.length;
    }),
  );
}
console.log(`${photos.length} fotos, ${photos.length * WIDTHS.length} versiones, ${(bytes / 1e6).toFixed(1)} MB`);
