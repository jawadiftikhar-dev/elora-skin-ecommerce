import { mkdir, readdir, stat, writeFile } from 'node:fs/promises';
import { dirname, join, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import sharp from 'sharp';

const root = fileURLToPath(new URL('../public/images/', import.meta.url));
const cache = fileURLToPath(new URL('../.optimized-images/', import.meta.url));
let count = 0;
let before = 0;
let after = 0;

const walk = async (dir) => {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const path = join(dir, entry.name);
    if (entry.isDirectory()) {
      await walk(path);
    } else if (/\.(webp|png|jpe?g)$/i.test(entry.name)) {
      const stats = await stat(path);
      before += stats.size;
      const isProduct = path.includes(`${join('images', 'products')}`);
      const width = isProduct ? 900 : 1400;
      const buffer = await sharp(path)
        .rotate()
        .resize({ width, withoutEnlargement: true })
        .webp({ quality: isProduct ? 80 : 82, effort: 5 })
        .toBuffer();
      const relativePath = relative(root, path).replace(/\.(webp|png|jpe?g)$/i, '.webp');
      const output = join(cache, relativePath);
      await mkdir(dirname(output), { recursive: true });
      await writeFile(output, buffer);
      const outStats = await stat(output);
      after += outStats.size;
      count += 1;
      process.stdout.write(`optimised ${relativePath} (${Math.round(stats.size / 1024)}KB → ${Math.round(outStats.size / 1024)}KB)\n`);
    }
  }
};

await walk(root);
console.log(`\nPrepared ${count} optimised images in .optimized-images: ${(before / 1024 / 1024).toFixed(1)}MB → ${(after / 1024 / 1024).toFixed(1)}MB`);
