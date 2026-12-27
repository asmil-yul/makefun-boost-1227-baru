// Boost X edisi 1227 — validator POSTS.json (Node 22, stdlib saja).
// Varian dipertimbangkan: (a) parse lalu tulis ulang JSON — ditolak karena
// mengubah byte asli; (b) salin buffer mentah setelah validasi — dipilih,
// agar output byte-for-byte sama dengan input. Tanpa dependensi eksternal
// supaya kit resmi bisa jalan di lingkungan bersih mana pun.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const EDITION = "1227";
const POST_PATTERN = /^https:\/\/x\.com\/nisahajahya\/status\/(\d+)$/;

const botDir =
  process.env.MAKEFUN_BOT_DIR ?? dirname(fileURLToPath(import.meta.url));
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const postsPath = join(botDir, "POSTS.json");

const raw = readFileSync(postsPath);
let data: unknown;
try {
  data = JSON.parse(raw.toString("utf8"));
} catch {
  throw new Error(`POSTS.json di ${postsPath} bukan JSON yang valid.`);
}

if (
  typeof data !== "object" ||
  data === null ||
  !("posts" in data) ||
  !Array.isArray((data as { posts: unknown }).posts)
) {
  throw new Error("POSTS.json harus berupa objek dengan array 'posts'.");
}

const posts = (data as { posts: unknown[] }).posts;

if (posts.length < 1 || posts.length > 4) {
  throw new Error(
    `POSTS.json harus berisi 1-4 post, ditemukan ${posts.length}.`,
  );
}

const ids: string[] = [];
for (const post of posts) {
  if (typeof post !== "string") {
    throw new Error(`Entri post bukan string: ${JSON.stringify(post)}`);
  }
  const match = POST_PATTERN.exec(post);
  if (!match) {
    throw new Error(
      `URL post tidak sesuai pola https://x.com/nisahajahya/status/<digits>: ${post}`,
    );
  }
  ids.push(match[1]);
}

if (new Set(ids).size !== ids.length) {
  throw new Error(`ID post dobel ditemukan: ${ids.join(", ")}`);
}

// Salin buffer mentah (bukan hasil stringify ulang) agar byte-for-byte sama.
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "POSTS.json"), raw);

console.log(
  `Boost X edisi ${EDITION} round 2 siap submit: ${ids.length} quote code-benar ter-validasi [${ids.join(", ")}], POSTS.json disalin ke ${outputDir}.`,
);
