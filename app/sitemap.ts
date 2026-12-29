import type { MetadataRoute } from "next";
import { BOOKS, bookContent, bookPath, itemPath } from "@/lib/books";
import { SITE_URL } from "@/lib/site";
import { SECS, itemDoc, secDoc, secPath, topDoc, yItemPath, Y_PATH } from "@/lib/y2027";
import LM from "@/content/lastmod.json";
import { K_ITEMS, K_PATH, K_PUBLISHED, kPath } from "@/lib/kichi";
import { D_ITEMS, D_PATH, D_PUBLISHED, dPath } from "@/lib/denwa";
import { R_PATH, R_PUBLISHED } from "@/lib/rank2027";
import { KP_PATH, KP_PUBLISHED } from "@/lib/kippo";
import { YK_PATH, YK_PUBLISHED } from "@/lib/yaku";
import { LC_PATH, LC_PUBLISHED } from "@/lib/lcolor";
import { TC_PATH, TC_PUBLISHED } from "@/lib/tenchu";

export const dynamic = "force-static";

/* 更新日は content/lastmod.json（npm run lastmod で生成、本文の項目ごと）と、
   読む人に見える形でページの型を変えた日（SIG・手で更新）のうち、新しいほう */
const SIG: Record<string, string> = {
  "tpl:home": "2026-12-04", // 本棚：蔵書票・栞、香りの書、心の書、花の書
  "tpl:item:ki": "2026-12-19", // 四緑木星から2027年の結婚の節へのリンク
  "tpl:item:hoshi": "2026-11-14",
  "tpl:ysec": "2026-12-19", // 冒頭の一文をカテゴリ別に
  "tpl:book:ki": "2026-11-22",
  "tpl:book:hoshi": "2026-11-22",
  "tpl:book:meguri": "2026-11-22",
  "tpl:yitem": "2026-12-30", // 九星・干支の月別に2027年1月を追加（公開日に合わせて直す）
  "tpl:mokuroku": "2026-11-26", // 香りの書・心の書・花の書を追加
  "tpl:privacy": "2026-12-04", // 護符・護符帳の保存を追記
  "tpl:kichi": K_PUBLISHED, // 2027年の吉日カレンダー
  "tpl:kichi:lucky": "2026-12-19", // 吉日の頁のラッキーアイテムを一点に
  "tpl:rank": "2026-12-16", // 冒頭に短い案内
  "tpl:kippo": KP_PUBLISHED, // 2027年の吉方位と恵方
  "tpl:yaku": "2026-12-17", // 厄除けの品を一点に
  "tpl:lcolor": "2026-12-17", // 2027年のラッキーカラー（本命星ごとに財布を一点と理由）
  "tpl:tenchu": TC_PUBLISHED, // 2027年の天中殺
  "tpl:tools": "2026-12-10", // 書架の道具（文字数カウント・おしゃれ文字）
  "tpl:denwa": "2026-12-19", // 選び方の要約・各頁の途中に小さな案内・ミニ診断・鑑定の流れの作例
  "tpl:item": "2026-12-19", // FAQの後に小さな相談の案内
  "tpl:book": "2026-12-17", // ラッキーアイテムを一点に
  "tpl:y2027": "2026-12-30", // 結果から作る相談メモ・本命星ごとの頁へのリンク（公開日に合わせて直す）
};
const lm = { ...(LM as Record<string, string>), ...SIG };
const FALLBACK = "2026-10-31";
const latest = (...keys: string[]) => {
  const ds = keys.map((k) => lm[k]).filter(Boolean).sort();
  return new Date(ds.length ? ds[ds.length - 1] : FALLBACK);
};
const YFILES: Record<string, string[]> = {
  kyusei: ["y2027-kyusei.json"],
  seiza: ["y2027-seiza-a.json", "y2027-seiza-b.json"],
  misc: ["y2027-misc.json"],
  eto: ["y2027-eto.json"],
};
const ydoc = (docKey: string) => {
  const [p, k] = docKey.split(":");
  return (YFILES[p] || []).map((f) => `${f}:${k}`);
};

export default function sitemap(): MetadataRoute.Sitemap {
  const u = (p: string, priority: number, d: Date) => ({ url: SITE_URL + p, lastModified: d, changeFrequency: "monthly" as const, priority });
  return [
    u("/", 1, latest("tpl:home")),
    u("/mokuroku/", 0.6, latest("tpl:mokuroku")),
    ...BOOKS.flatMap((b) => [
      u(bookPath(b), 0.9, latest("tpl:book", `tpl:book:${b.id}`, ...b.contentFiles.map((f) => `${f}.json:hub`))),
      ...b.items
        .filter((it) => bookContent(b).items[it.key])
        .map((it) => u(itemPath(b, it), 0.7, latest("tpl:item", `tpl:item:${b.id}`, ...b.contentFiles.map((f) => `${f}.json:items.${it.key}`)))),
    ]),
    ...(topDoc() ? [u(Y_PATH, 0.9, latest("tpl:y2027", ...ydoc("misc:top")))] : []),
    ...SECS.filter((s) => secDoc(s)).flatMap((s) => [
      u(secPath(s), 0.9, latest("tpl:ysec", ...ydoc(s.docKey))),
      ...s.items.filter((it) => itemDoc(s, it)).map((it) => u(yItemPath(s, it), 0.8, latest("tpl:yitem", ...ydoc(`${s.id}:${it.key}`)))),
    ]),
    u(R_PATH, 0.9, latest("tpl:rank", "y2027-ranking.json:hub")),
    u(KP_PATH, 0.9, latest("tpl:kippo", "y2027-kippoui.json:hub")),
    u(YK_PATH, 0.9, latest("tpl:yaku", "y2027-yakudoshi.json:hub")),
    u(LC_PATH, 0.9, latest("tpl:lcolor", "y2027-lcolor.json:hub")),
    u(TC_PATH, 0.9, latest("tpl:tenchu", "y2027-tenchu.json:hub")),
    u(K_PATH, 0.9, latest("tpl:kichi", "tpl:kichi:lucky", "y2027-kichijitsu.json:hub")),
    ...K_ITEMS.map((it) => u(kPath(it), 0.8, latest("tpl:kichi", "tpl:kichi:lucky", `y2027-kichijitsu.json:items.${it.slug}`))),
    u(D_PATH, 0.8, latest("tpl:denwa", "denwa.json:hub")),
    ...D_ITEMS.map((it) => u(dPath(it), 0.6, latest("tpl:denwa", `denwa.json:items.${it.slug}`))),
    u("/count/", 0.4, latest("tpl:tools")),
    u("/fancy/", 0.4, latest("tpl:tools")),
    u("/about/", 0.3, latest("tpl:about")),
    u("/privacy/", 0.2, latest("tpl:privacy")),
    u("/contact/", 0.2, latest("tpl:contact")),
  ];
}
