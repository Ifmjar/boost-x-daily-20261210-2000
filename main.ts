// Boost make.fun's newest posts on X — entry program (Node 22, standard
// library only). The entry itself is the posts on X: up to 4 posts of your
// own, all from one public account, each quoting or replying directly to a
// different one of make.fun's newest posts on x.com/makefunai. For this
// bounty the pool starts at the floor post
// https://x.com/makefunai/status/2130517402744131860 (Cloud Media Shrinker)
// and covers every later @makefunai post. Each of your posts carries
// make.fun or @makefunai plus your play code, in words of its own.
//
// This program does the only job the entry needs from code: it reads the
// list of your posts' addresses from POSTS.json at the repository root,
// checks every address is shaped like an X post address and that the list
// holds 1 to 4 different posts, none of them make.fun's own, and copies the
// file byte for byte to /output/POSTS.json. It runs twice in the grader and
// must finish with exit code 0 both times, writing the same bytes. Nothing
// it writes is scored: the house reads POSTS.json from the repository and
// each post's reposts, quotes and likes from X.
//
// Score: 2 points per repost, 2 per quote, 1 per like, summed over the
// posts named in POSTS.json; the top 50 share $100. Run it locally with:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { join } from 'node:path';

// Outside the grader, MAKEFUN_BOT_DIR / MAKEFUN_OUTPUT_DIR stand in for
// /bot and /output. Inside the grader they default to those paths.
const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';

// An X post address as X shows it: x.com or twitter.com, with an optional
// www. or mobile. prefix, /status/ followed by the numeric id, and an
// optional query string or fragment after it.
const POST_ADDRESS =
  /^https:\/\/(www\.|mobile\.)?(x\.com|twitter\.com)\/([A-Za-z0-9_]+)\/status\/([0-9]+)([?#].*)?$/;

function die(reason: string): never {
  console.error(`POSTS.json invalid: ${reason}`);
  process.exit(1);
}

const source = readFileSync(join(botDir, 'POSTS.json'), 'utf8');

let data: unknown;
try {
  data = JSON.parse(source);
} catch (error) {
  die(`not valid JSON (${(error as Error).message})`);
}

if (typeof data !== 'object' || data === null || !('posts' in data)) {
  die('must be an object of the form {"posts": [...]}');
}
const posts = (data as { posts: unknown }).posts;
if (!Array.isArray(posts)) {
  die('the "posts" field must be a list of addresses');
}
if (posts.length > 4) {
  die(`lists ${posts.length} posts, but at most 4 are allowed`);
}
if (posts.length === 0) {
  console.error(
    'POSTS.json lists no posts yet: it still holds the placeholder. ' +
      'Replace it with the addresses of your posts on X before submitting.',
  );
}

const ids = new Set<string>();
for (const entry of posts) {
  if (typeof entry !== 'string') {
    die('every post must be an address string');
  }
  const parts = POST_ADDRESS.exec(entry);
  if (parts === null) {
    die(`${entry} is not an x.com/twitter.com /status/<id> address`);
  }
  const handle = parts[3];
  const id = parts[4];
  if (handle.toLowerCase() === 'makefunai') {
    die(`${entry} is one of make.fun's own posts, not one of yours`);
  }
  if (ids.has(id)) {
    die(`${entry} is listed twice`);
  }
  ids.add(id);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, 'POSTS.json'), source);
console.log(`OK: ${posts.length} post(s) listed, POSTS.json copied to ${outputDir}`);
