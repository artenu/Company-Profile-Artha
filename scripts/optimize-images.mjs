/**
 * Optimasi gambar: assets-source/ (file asli, tidak di-deploy) → public/assets/ (siap web).
 *
 *   npm run images
 *
 * - Foto (png/jpg) dikonversi ke WebP, lebar maksimum 1920px.
 * - brand-mark.png dibuat menjadi favicon kecil (PNG 64px & 180px).
 * Tambahkan/ganti gambar di assets-source/images lalu jalankan ulang script ini.
 */
import { mkdir, readdir, stat } from 'node:fs/promises';
import path from 'node:path';
import sharp from 'sharp';

const ROOT = path.resolve(import.meta.dirname, '..');
const SRC_IMAGES = path.join(ROOT, 'assets-source/images');
const OUT_IMAGES = path.join(ROOT, 'public/assets/images');
const SRC_BRAND_MARK = path.join(ROOT, 'assets-source/logos/brand-mark.png');
const OUT_LOGOS = path.join(ROOT, 'public/assets/logos');

const MAX_WIDTH = 1920;
const WEBP_QUALITY = 78;

const kb = (bytes) => `${Math.round(bytes / 1024)} KB`;

async function optimizePhotos() {
  await mkdir(OUT_IMAGES, { recursive: true });
  const files = (await readdir(SRC_IMAGES)).filter((file) => /\.(png|jpe?g)$/i.test(file));

  for (const file of files) {
    const input = path.join(SRC_IMAGES, file);
    const output = path.join(OUT_IMAGES, file.replace(/\.(png|jpe?g)$/i, '.webp'));
    await sharp(input)
      .rotate()
      .resize({ width: MAX_WIDTH, withoutEnlargement: true })
      .webp({ quality: WEBP_QUALITY, effort: 5 })
      .toFile(output);
    const [before, after] = await Promise.all([stat(input), stat(output)]);
    console.log(`${file.padEnd(34)} ${kb(before.size).padStart(8)} → ${kb(after.size).padStart(7)}`);
  }
}

async function createFavicons() {
  await mkdir(OUT_LOGOS, { recursive: true });
  for (const size of [64, 180]) {
    const name = size === 64 ? 'favicon.png' : 'apple-touch-icon.png';
    await sharp(SRC_BRAND_MARK)
      .resize(size, size, { fit: 'contain', background: { r: 0, g: 0, b: 0, alpha: 0 } })
      .png({ compressionLevel: 9 })
      .toFile(path.join(OUT_LOGOS, name));
    console.log(`${name.padEnd(34)} ${size}px`);
  }
}

await optimizePhotos();
await createFavicons();
