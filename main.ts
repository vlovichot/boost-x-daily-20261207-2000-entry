// Entry for make.fun boost-x-daily-20261207-2000 (Node 22, standard library only).
// Reads POSTS.json from MAKEFUN_BOT_DIR (default /bot), validates that it holds
// exactly 4 well-formed, mutually distinct X post URLs, copies it to
// MAKEFUN_OUTPUT_DIR (default /output), reads the copy back and verifies it is
// byte-identical to the source, prints each post, and exits 0 on success / 1
// on failure.

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const POST_URL_RE = /^https:\/\/x\.com\/[A-Za-z0-9_]{1,15}\/status\/\d{15,20}$/;

function fail(message: string): never {
  console.error(`error: ${message}`);
  process.exit(1);
}

const sourcePath = join(BOT_DIR, 'POSTS.json');
const outputPath = join(OUTPUT_DIR, 'POSTS.json');

let sourceBytes: Buffer;
try {
  sourceBytes = readFileSync(sourcePath);
} catch (err) {
  fail(`POSTS.json could not be read from ${BOT_DIR}: ${(err as Error).message}`);
}

let data: unknown;
try {
  data = JSON.parse(sourceBytes!.toString('utf8'));
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

const posts = (data as { posts?: unknown })?.posts;
if (!Array.isArray(posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}
if (posts!.length !== 4) {
  fail(`expected exactly 4 posts, found ${posts!.length}`);
}
for (const post of posts!) {
  if (typeof post !== 'string' || !POST_URL_RE.test(post)) {
    fail(`invalid X post URL: ${String(post)}`);
  }
}

// All four posts must be mutually distinct.
const seen = new Set<string>();
for (const post of posts! as string[]) {
  if (seen.has(post)) {
    fail(`duplicate post URL: ${post}`);
  }
  seen.add(post);
}

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(sourcePath, outputPath);
} catch (err) {
  fail(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}

// Read the copy back and verify it is byte-identical to the source.
let copiedBytes: Buffer;
try {
  copiedBytes = readFileSync(outputPath);
} catch (err) {
  fail(`copied POSTS.json could not be read back: ${(err as Error).message}`);
}
if (!copiedBytes!.equals(sourceBytes!)) {
  fail('copied POSTS.json differs from the source bytes');
}

for (const post of posts!) {
  console.log(post);
}
console.log(`OK: ${posts!.length} distinct posts validated, copied to ${outputPath}, and verified byte-identical`);
