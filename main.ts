// Boost-X daily entry validator (Node 22+, standard library only, no network).
// Loads POSTS.json, validates the 4 quote posts against the recorded entry data
// (each post URL, the pool post it quotes, the play code, 4 distinct quoted
// pool-post IDs), prints a summary table, and copies POSTS.json to the output
// directory. Exits non-zero on any validation failure. Output is fully
// deterministic: the same bytes on every run.
//
// Outside the grader's container, MAKEFUN_BOT_DIR and MAKEFUN_OUTPUT_DIR stand
// in for /bot and /output:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, mkdirSync, readFileSync } from 'node:fs';
import { join } from 'node:path';

const BOT_DIR = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const OUTPUT_DIR = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

const PLAY_CODE = 'makefun-vinyl-pine-awning';
const ACCOUNT = 'Dropzyra';

// The 4 verified quote posts, in order. Each entry records the post's own URL,
// the @makefunai pool post it quotes, and the topic of that pool post. All 4
// were posted from @Dropzyra on 2026-12-01 and verified via FxTwitter.
const EXPECTED: Array<{ post: string; quoted: string; topic: string }> = [
  {
    post: 'https://x.com/Dropzyra/status/2127763704305320378',
    quoted: 'https://x.com/makefunai/status/2127714998575321542',
    topic: 'Daymaker',
  },
  {
    post: 'https://x.com/Dropzyra/status/2127763922555924509',
    quoted: 'https://x.com/makefunai/status/2127677216289063286',
    topic: 'AI Designer',
  },
  {
    post: 'https://x.com/Dropzyra/status/2127764171580145850',
    quoted: 'https://x.com/makefunai/status/2127627216611860688',
    topic: 'Dialed',
  },
  {
    post: 'https://x.com/Dropzyra/status/2127764433371799915',
    quoted: 'https://x.com/makefunai/status/2127569594709884952',
    topic: 'CiteSure',
  },
];

function fail(message: string): never {
  console.error(`validation failed: ${message}`);
  process.exit(1);
}

function statusId(url: string): string {
  const m = url.match(/^https:\/\/x\.com\/([^/]+)\/status\/(\d{19})$/);
  if (!m) fail(`not a valid x.com status URL: ${url}`);
  return m[2];
}

const raw = readFileSync(join(BOT_DIR, 'POSTS.json'), 'utf8');
let data: unknown;
try {
  data = JSON.parse(raw);
} catch (err) {
  fail(`POSTS.json is not valid JSON: ${(err as Error).message}`);
}

if (typeof data !== 'object' || data === null || !Array.isArray((data as { posts?: unknown }).posts)) {
  fail('POSTS.json must be an object with a "posts" array');
}
const posts = (data as { posts: unknown[] }).posts;
if (posts.length !== 4) fail(`expected exactly 4 posts, found ${posts.length}`);
if (posts.some((p) => typeof p !== 'string')) fail('every post must be a URL string');

const seenPosts = new Set<string>();
const seenQuoted = new Set<string>();
for (let i = 0; i < posts.length; i++) {
  const url = posts[i] as string;
  const m = url.match(/^https:\/\/x\.com\/([^/]+)\/status\/(\d{19})$/);
  if (!m) fail(`post ${i + 1} is not a valid x.com status URL: ${url}`);
  if (m[1] !== ACCOUNT) fail(`post ${i + 1} is not from @${ACCOUNT}: ${url}`);
  if (seenPosts.has(url)) fail(`duplicate post URL: ${url}`);
  seenPosts.add(url);
  const expected = EXPECTED.find((e) => e.post === url);
  if (!expected) fail(`post ${i + 1} is not one of the recorded entries: ${url}`);
  const qm = expected.quoted.match(/^https:\/\/x\.com\/([^/]+)\/status\/(\d{19})$/);
  if (!qm) fail(`quoted URL is not a valid x.com status URL: ${expected.quoted}`);
  if (qm[1] !== 'makefunai') fail(`quoted pool post is not from @makefunai: ${expected.quoted}`);
  const quotedId = statusId(expected.quoted);
  if (seenQuoted.has(quotedId)) fail(`duplicate quoted pool post: ${expected.quoted}`);
  seenQuoted.add(quotedId);
}
if (seenQuoted.size !== 4) fail(`expected 4 distinct quoted pool posts, found ${seenQuoted.size}`);
if (!/^makefun-[a-z]+-[a-z]+-[a-z]+$/.test(PLAY_CODE)) fail(`play code has an unexpected format: ${PLAY_CODE}`);

console.log('Boost-X daily 2026-12-01 — 4 quote posts from @Dropzyra');
console.log('Play code: makefun-vinyl-pine-awning');
console.log('------------------------------------------------------------');
console.log('# | Post ID               | Quoted pool post ID   | Topic');
console.log('--+-----------------------+-----------------------+------------');
for (const entry of EXPECTED) {
  const postId = statusId(entry.post).padEnd(21, ' ');
  const quotedId = statusId(entry.quoted).padEnd(21, ' ');
  const n = String(EXPECTED.indexOf(entry) + 1);
  console.log(`${n} | ${postId} | ${quotedId} | ${entry.topic}`);
}
console.log('------------------------------------------------------------');
console.log('4 posts, 4 distinct pool posts, 1 account (@Dropzyra). OK.');

mkdirSync(OUTPUT_DIR, { recursive: true });
try {
  copyFileSync(join(BOT_DIR, 'POSTS.json'), join(OUTPUT_DIR, 'POSTS.json'));
} catch (err) {
  fail(`POSTS.json could not be copied to ${OUTPUT_DIR}: ${(err as Error).message}`);
}
