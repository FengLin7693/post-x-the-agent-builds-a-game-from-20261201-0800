import { copyFileSync, mkdirSync, statSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

const source = process.env.MAKEFUN_BOT_DIR || dirname(fileURLToPath(import.meta.url));
const output = process.env.MAKEFUN_OUTPUT_DIR || '/output';
const post = join(source, 'POST.json');
try {
  if (!statSync(post).isFile()) throw new Error('Not a regular file');
} catch {
  console.error(`POST.json is missing or is not a regular file: ${post}`);
  process.exit(1);
}
mkdirSync(output, { recursive: true });
copyFileSync(post, join(output, 'POST.json'));
