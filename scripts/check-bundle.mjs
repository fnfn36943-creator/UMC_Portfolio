import { readFileSync } from "node:fs";
import { gzipSync } from "node:zlib";

const manifest = JSON.parse(readFileSync("dist/.vite/manifest.json", "utf8"));
const budget = 150_000;

function staticFiles(entry) {
  const keys = new Set([entry]);
  const files = new Set();
  for (const key of keys) {
    const chunk = manifest[key];
    if (!chunk) throw new Error(`Missing manifest entry: ${key}`);
    if (/\.m?js$/.test(chunk.file)) files.add(chunk.file);
    for (const dependency of chunk.imports ?? []) keys.add(dependency);
  }
  return files;
}

function gzipBytes(files) {
  let total = 0;
  for (const file of files)
    total += gzipSync(readFileSync(`dist/${file}`)).length;
  return total;
}

const initial = staticFiles("index.html");
const bytes = gzipBytes(initial);
console.log(`Initial JS (gzip): ${bytes} / ${budget} bytes`);
if (!bytes || bytes > budget)
  throw new Error("Initial JS missing or over budget");

const wave = staticFiles("src/components/background/LiquidWaveCanvas.tsx");
for (const file of initial) wave.delete(file);
if (!wave.size) throw new Error("Expected a separate LiquidWaveCanvas chunk");
console.log(`Additional 3D JS (gzip): ${gzipBytes(wave)} bytes`);
