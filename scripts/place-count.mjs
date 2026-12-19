// out/ のHTMLから data-place の件数（頁数）と、A8・Amazon リンクの件数を数える
//   node scripts/place-count.mjs > counts.json
import fs from "node:fs";
import path from "node:path";
const root = "out";
const files = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f === "index.html") files.push(p); } })(root);
const place = {}, pages = {}, a8 = {};
for (const f of files) {
  const h = fs.readFileSync(f, "utf8");
  const url = "/" + path.relative(root, path.dirname(f)).replace(/\\/g, "/") + (path.dirname(f) === root ? "" : "/");
  for (const m of h.matchAll(/data-place="([^"]+)"/g)) { place[m[1]] = (place[m[1]] || 0) + 1; (pages[m[1]] ||= new Set()).add(url); }
  for (const m of h.matchAll(/href="(https:\/\/px\.a8\.net\/svt\/ejp\?a8mat=[^"]+)"/g)) { (a8[m[1]] ||= new Set()).add(url.replace(/^\/\//, "/")); }
}
const out = { files: files.length, place: Object.fromEntries(Object.entries(place).sort()), placePages: Object.fromEntries(Object.entries(pages).map(([k, v]) => [k, v.size]).sort()), a8: Object.fromEntries(Object.entries(a8).map(([k, v]) => [k, [...v].sort()])) };
console.log(JSON.stringify(out, null, 1));
