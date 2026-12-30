// Tras exportar la web, crea cada foto en los anchos que pide next/image.
// Los anchos deben coincidir con deviceSizes e imageSizes de next.config.ts.
import { readdir, readFile, writeFile } from "node:fs/promises";
import { availableParallelism } from "node:os";
import { join } from "node:path";
import sharp from "sharp";

const WIDTHS = [96, 240, 360, 480, 750, 1080, 1440, 1920, 2560];
const dirs = [join("out", "_next", "static", "media"), join("out", "pulseras"), join("out", "collares"), join("out", "sets")];
const photos = (
  await Promise.all(dirs.map(async (dir) => (await readdir(dir)).filter((name) => name.endsWith(".jpg")).map((name) => ({ dir, name }))))
).flat();

let bytes = 0;

async function optimize({ dir, name }) {
  const original = await readFile(join(dir, name));
  const { width: full } = await sharp(original).metadata();
  const versions = new Map(); // un solo cálculo por tamaño real: nunca se amplía la foto
  await Promise.all(
    WIDTHS.map(async (width) => {
      const size = Math.min(width, full);
      if (!versions.has(size)) {
        versions.set(size, sharp(original).resize({ width: size }).webp({ quality: 80, effort: 3 }).toBuffer());
      }
      const photo = await versions.get(size);
      await writeFile(join(dir, name.replace(/\.jpg$/, `.w${width}.webp`)), photo);
      bytes += photo.length;
    }),
  );
}

const queue = [...photos];
await Promise.all(
  Array.from({ length: Math.max(2, availableParallelism() - 1) }, async () => {
    for (let photo = queue.shift(); photo; photo = queue.shift()) await optimize(photo);
  }),
);
console.log(`${photos.length} fotos, ${photos.length * WIDTHS.length} versiones, ${(bytes / 1e6).toFixed(1)} MB`);
