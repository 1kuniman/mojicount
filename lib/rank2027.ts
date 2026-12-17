import data from "@/content/data.json";
import { ETO, SECS, itemDoc, kiYearPalace, palaceTheme, yItemPath } from "@/lib/y2027";

/* 2027年の運勢ランキング。サイトの中の読み（宮・木星の位置・未との関係）から、決まった規則で順位をつける。
   規則は /2027/ranking/ の本文にそのまま書いてある。数字を変えるときは本文（scripts/gen-rank2027.py）も合わせる */
export const R_PATH = "/2027/ranking/";
export const R_PUBLISHED = "2026-12-07";
const D = data as any;
export type RankRow = { k: string; name: string; href: string; rank: number; tie: boolean; why: string; score: number };

/* 九星：宮の読みを、追い風の強い順に */
export const KYU_ORDER = ["南", "西", "北西", "南東", "東", "北東", "南西", "中宮", "北"];
/* 星座：木星（2027年7月25日まで獅子座、7月26日から乙女座）との位置。日数×重み */
export const JUP = [{ sign: 4, days: 206 }, { sign: 5, days: 159 }];
export const ASPECT_W = (diff: number) => (diff === 0 ? 3 : diff === 4 || diff === 8 ? 2 : diff === 2 || diff === 10 || diff === 6 ? 1 : 0);
/* 干支：未との関係の強さ */
export const REL_SCORE: Record<string, number> = { 支合: 9, 三合: 8, 方合: 7, 土生金: 6, 比和: 5, 同じ支: 4, 木剋土: 3, 害: 2, 破: 1, 冲: 0 };
export const REL_WORD: Record<string, string> = {
  支合: "未と結びつく支合。縁がまとまりやすい", 三合: "未と三合。協力して物事が育ちやすい", 方合: "未と方合。同じ方向を向く仲間に恵まれやすい",
  土生金: "未の土から金が生まれる関係。支えを受けやすい", 比和: "未と同じ土の気。落ち着いて歩める", 同じ支: "生まれ年と同じ未。自分らしさが表に出る",
  木剋土: "寅の木が未の土を抑える関係。力を使う場面が多い", 害: "未と害。行き違いに気をつけたい", 破: "未と破。予定の崩れに備えたい", 冲: "未と冲。大きく動く変化の年",
};

const ranked = <T extends { score: number }>(xs: T[]) => {
  const s = [...xs].sort((a, b) => b.score - a.score);
  return s.map((x) => {
    const rank = s.findIndex((y) => y.score === x.score) + 1;
    return { ...x, rank, tie: s.filter((y) => y.score === x.score).length > 1 };
  });
};
const sec = (id: string) => SECS.find((s) => s.id === id)!;
const themeOf = (t?: string) => (t && t.includes("：") ? t.split("：").slice(1).join("：") : "");

let cache: Record<string, RankRow[]> | null = null;
export function rankings(): Record<string, RankRow[]> {
  if (cache) return cache;
  const ks = sec("kyusei"), ss = sec("seiza"), es = sec("eto");
  const kyusei = ranked(ks.items.map((it) => {
    const p = kiYearPalace(it.key), th = palaceTheme(p) as any;
    return { k: it.key, name: it.label.replace("の2027年", ""), href: yItemPath(ks, it), score: 9 - KYU_ORDER.indexOf(p), why: `${p}に回座する${th.t}。${th.s}` };
  }));
  const seiza = ranked(ss.items.map((it, i) => {
    const score = JUP.reduce((a, j) => a + j.days * ASPECT_W((i - j.sign + 12) % 12), 0);
    return { k: String(i), name: it.label.replace("の2027年", ""), href: yItemPath(ss, it), score, why: themeOf(itemDoc(ss, it)?.title) };
  }));
  const eto = ranked(es.items.map((it, i) => ({
    k: String(i), name: `${it.key}年（${ETO[i].animal}）`, href: yItemPath(es, it), score: REL_SCORE[ETO[i].rel] ?? 0,
    why: `${REL_WORD[ETO[i].rel] || ""}${themeOf(itemDoc(es, it)?.h1) ? `。${themeOf(itemDoc(es, it)?.h1)}` : ""}`,
  })));
  cache = { kyusei, seiza, eto };
  return cache;
}
export const rankOf = (secId: string, k: string) => {
  const r = rankings()[secId];
  const row = r?.find((x) => x.k === k);
  return row ? { rank: row.rank, tie: row.tie, of: r.length } : null;
};
export const R_LABEL: Record<string, string> = { kyusei: "九星", seiza: "12星座", eto: "干支" };
