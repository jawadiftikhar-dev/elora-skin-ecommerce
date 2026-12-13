import { cp, rm, readdir } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { join } from 'node:path';

const cache = fileURLToPath(new URL('../.optimized-images/', import.meta.url));
const target = fileURLToPath(new URL('../public/images/', import.meta.url));

const copy = async (dir, base = '') => {
  const entries = await readdir(dir, { withFileTypes: true });
  for (const entry of entries) {
    const from = join(dir, entry.name);
    const relativePath = join(base, entry.name);
    if (entry.isDirectory()) {
      await copy(from, relativePath);
    } else {
      await cp(from, join(target, relativePath), { force: true });
      console.log(`replaced ${relativePath}`);
    }
  }
};

await copy(cache);
await rm(cache, { recursive: true, force: true });
console.log('Optimised images applied.');
