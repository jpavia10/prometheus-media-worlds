// Every file in a/ is listed in pack.json with matching SHA-256 and size; nothing over 95 MB; no stray files.
import fs from "node:fs";
import { createHash } from "node:crypto";
const pack = JSON.parse(fs.readFileSync("pack.json", "utf8"));
const errors = [];
const listed = new Map();
for (const a of pack.assets) {
  if (a.access !== "public") errors.push(`${a.id}: only public media belongs here`);
  if (!a.license || !a.source) errors.push(`${a.id}: needs a licence and a source`);
  for (const v of a.variants) for (const f of v.segments && v.segments.length ? v.segments : [v]) listed.set(f.url.split("/").pop(), f);
}
const files = fs.existsSync("a") ? fs.readdirSync("a").filter((n) => n !== ".gitkeep") : [];
for (const name of files) {
  const buf = fs.readFileSync(`a/${name}`);
  if (buf.length > 95 * 1024 * 1024) errors.push(`a/${name}: over 95 MB (split it)`);
  const f = listed.get(name);
  if (!f) { errors.push(`a/${name}: not listed in pack.json`); continue; }
  const h = createHash("sha256").update(buf).digest("hex");
  if (h !== f.sha256 || buf.length !== f.bytes) errors.push(`a/${name}: bytes do not match pack.json`);
  if (!name.startsWith(h)) errors.push(`a/${name}: the name must start with its SHA-256`);
  listed.delete(name);
}
for (const name of listed.keys()) errors.push(`${name}: listed in pack.json but missing from a/`);
for (const top of fs.readdirSync(".")) if (!["a", "pack.json", "README.md", "index.html", "robots.txt", ".nojekyll", ".github", ".git", "tools"].includes(top)) errors.push(`${top}: unexpected file at the top level`);
if (errors.length) { console.error(errors.join("\n")); process.exit(1); }
console.log(`MEDIA_OK ${files.length} files, ${pack.assets.length} assets`);
await import("./check-interiors.mjs");
