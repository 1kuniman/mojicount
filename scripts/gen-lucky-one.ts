// 本棚アプリ用：本ごと・結果ごとのラッキーアイテム（一点）を content/lucky-one.json に書き出す
//   npx tsx scripts/gen-lucky-one.ts
// 読みものの頁は lib/luckyOne.ts を直接使う。こちらはそれと同じ品を本棚に渡すための写し
import fs from "node:fs";
import { BOOKS } from "../lib/books";
import { oneFor } from "../lib/luckyOne";

const out: Record<string, Record<string, unknown>> = {};
for (const b of BOOKS) {
  const m: Record<string, unknown> = {};
  const hub = oneFor(b.id);
  if (hub) m._ = hub;
  for (const it of b.items) {
    const x = oneFor(b.id, it.key, it.label);
    if (x) m[it.key] = x;
  }
  out[b.id] = m;
}
fs.writeFileSync("content/lucky-one.json", JSON.stringify(out, null, 1) + "\n");
console.log(Object.entries(out).map(([k, v]) => `${k}:${Object.keys(v).length}`).join(" "));
