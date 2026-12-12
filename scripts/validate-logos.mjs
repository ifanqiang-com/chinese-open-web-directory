import assert from "node:assert/strict";
import { createHash } from "node:crypto";
import { readFileSync, readdirSync } from "node:fs";
import { monogram, resolveLogo } from "../logos/resolve.mjs";

const root = new URL("../logos/", import.meta.url);
const readJson = path => JSON.parse(readFileSync(new URL(path, root), "utf8"));
const { sites: index } = readJson("index.json");
const sites = readJson("../data/sites.json");
const channels = readJson("../data/youtube-channels.json");
const files = new Set();
const digests = new Map();

function checkVector(bytes, file) {
  const svg = bytes.toString("utf8").trim();
  assert.match(svg, /^<svg xmlns="http:\/\/www\.w3\.org\/2000\/svg"(?: fill="(?:none|#[a-fA-F0-9]+)")? viewBox="[-.0-9 ]+">.*<\/svg>$/, file);
  // 只允许静态几何图形。拒绝外链、样式、脚本、事件和实体引用。
  const attributes = / (?:d|fill|fill-rule|clip-rule|stroke|stroke-linecap|stroke-width|transform|cx|cy|r|x|y|rx|ry|width|height)="[a-zA-Z0-9. #,()+-]+"/g;
  const shapes = svg.slice(svg.indexOf(">") + 1, -6);
  assert.doesNotMatch(shapes, /url *\(/i, file);
  assert.match(shapes.replace(attributes, ""), /^(?:<\/?(?:path|g|circle|rect)\/?>)+$/, file);
}

function checkWebp(bytes, file) {
  assert.equal(bytes.toString("ascii", 0, 4), "RIFF", file);
  assert.equal(bytes.readUInt32LE(4) + 8, bytes.length, file);
  assert.equal(bytes.toString("ascii", 8, 12), "WEBP", file);
  const format = bytes.toString("ascii", 12, 16);
  assert.ok(format === "VP8X" || format === "VP8 ", file);
  const width = format === "VP8X" ? bytes.readUIntLE(24, 3) + 1 : bytes.readUInt16LE(26) & 0x3fff;
  const height = format === "VP8X" ? bytes.readUIntLE(27, 3) + 1 : bytes.readUInt16LE(28) & 0x3fff;
  assert.ok(width === height && width >= 16 && width <= 64, file);
}

for (const [id, entry] of Object.entries(index)) {
  assert.match(id, /^[a-z0-9-]+$/);
  assert.match(entry.url, /^https?:\/\//, id);
  if (entry.source) assert.match(entry.source, /^https:\/\//, id);
  if (entry.file === null) continue;
  assert.ok(entry.source && entry.provider, id);
  assert.match(entry.file, /^(?:svg\/[a-z0-9-]+\.svg|favicons\/[a-z0-9-]+\.webp)$/, id);
  files.add(entry.file);
}

for (const folder of ["svg", "favicons"]) {
  for (const name of readdirSync(new URL(folder, root))) {
    const file = folder + "/" + name;
    assert.ok(files.delete(file), "Unreferenced file " + file);
    const bytes = readFileSync(new URL(file, root));
    const hash = createHash("sha256").update(bytes).digest("hex");
    assert.ok(!digests.has(hash), "Duplicate " + file + " and " + digests.get(hash));
    digests.set(hash, file);
    if (folder === "svg") checkVector(bytes, file);
    else checkWebp(bytes, file);
  }
}
assert.deepEqual([...files], [], "Missing logo files");

// 目录会独立更新。新增条目和变更了地址的条目应自动回退。
let matched = 0;
let inline = 0;
for (const site of [...sites, ...channels]) {
  const entry = index[site.id];
  const file = entry?.url === site.url ? entry.file : null;
  const logo = resolveLogo(site);
  if (file) matched++;
  const svg = file?.endsWith(".svg") && readFileSync(new URL(file, root));
  if (svg && svg.length <= 4096) {
    assert.deepEqual(logo, { src: "data:image/svg+xml;base64," + svg.toString("base64") }, site.id);
    inline++;
  } else {
    assert.deepEqual(logo, { text: monogram(site.name) }, site.id);
  }
  assert.match(monogram(site.name), /^[\p{L}\p{N}?]{1,3}$/u, site.id);
}
assert.deepEqual(resolveLogo({ ...sites[0], url: "https://example.invalid/" }), { text: monogram(sites[0].name) });
console.log(`Validated ${digests.size} logo files, ${matched} matching entries, ${inline} inline SVGs.`);
