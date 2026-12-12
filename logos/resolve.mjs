import { readFileSync } from "node:fs";

// 仅供 Node.js 构建时使用。页面无需加载索引或请求远程图标。
const { sites } = JSON.parse(readFileSync(new URL("./index.json", import.meta.url), "utf8"));
const inlineLimit = 4096;

export function resolveLogo(site) {
  const entry = sites[site.id];
  if (entry?.url === site.url && /^svg\/[a-z0-9-]+\.svg$/.test(entry?.file)) {
    const svg = readFileSync(new URL(entry.file, import.meta.url));
    if (svg.length <= inlineLimit) {
      return { src: "data:image/svg+xml;base64," + svg.toString("base64") };
    }
  }
  return { text: monogram(site.name) };
}

export function monogram(name) {
  const clean = name.normalize("NFKC").trim();
  const han = clean.match(/^\p{Script=Han}+/u)?.[0];
  if (han) {
    const abbreviation = clean.match(/\(([A-Z][A-Z0-9]{1,2})\)/)?.[1];
    if (abbreviation) return abbreviation;
    const label = han.replace(/^(香港|台湾|联合(?=早报))(?=..)/u, "");
    return [...label].slice(0, 2).join("");
  }

  const title = clean.replace(/^The\s+/i, "").replace(/\(原[^)]*\)/g, "");
  const words = title.match(/[\p{Script=Latin}\p{N}]+/gu) ?? [];
  if (!words.length) return (clean.match(/[\p{L}\p{N}]/gu) ?? []).slice(0, 2).join("") || "?";
  const [first] = words;
  if (/^[A-Z\d]{2,3}$/.test(first)) return first;
  const initials = words.filter(w => !/^(?:a|an|and|in|of|the|to|for|docs|com|net|org)$/i.test(w))
    .map(w => [...w][0]).join("");
  const capitals = first.match(/[\p{Lu}\d]/gu) ?? [];
  const short = initials.length >= 2 ? initials : capitals.length >= 2 ? capitals.join("") : [...first].slice(0, 2).join("");
  return [...short.toUpperCase()].slice(0, 3).join("");
}
