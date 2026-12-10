/* 2027年（九紫火星中宮・丁未）の吉方位。九星気学の一般的な考え方で計算する。
   吉方位＝本命星と相生（生じる・生じられる）の星がいる方位から、五黄殺・暗剣殺・歳破・本命殺・本命的殺を除いたもの。
   同じ五行の星（比和）は、流派によって吉とするので別に示す。本文は scripts/gen-kippo.py */
export const KP_PATH = "/2027/kippoui/";
export const KP_PUBLISHED = "2026-12-10";
export const DIRS = ["北", "北東", "東", "南東", "南", "南西", "西", "北西"] as const;
export const BOARD: Record<string, number> = { 中宮: 9, 北西: 1, 西: 2, 北東: 3, 南: 4, 北: 5, 南西: 6, 東: 7, 南東: 8 };
const GOGYO: Record<number, string> = { 1: "水", 2: "土", 3: "木", 4: "木", 5: "土", 6: "金", 7: "金", 8: "土", 9: "火" };
const GEN: Record<string, string> = { 木: "火", 火: "土", 土: "金", 金: "水", 水: "木" };
export const STAR: Record<number, string> = { 1: "一白水星", 2: "二黒土星", 3: "三碧木星", 4: "四緑木星", 5: "五黄土星", 6: "六白金星", 7: "七赤金星", 8: "八白土星", 9: "九紫火星" };
const OPP: Record<string, string> = { 北: "南", 南: "北", 東: "西", 西: "東", 北東: "南西", 南西: "北東", 南東: "北西", 北西: "南東" };
export const GOOU = "北", ANKEN = "南", SAIHA = "北東";
export type Kippo = { star: number; name: string; at: string; kichi: string[]; hiwa: string[]; kyo: { d: string; why: string[] }[] };
export function kippo(star: number): Kippo {
  const at = Object.keys(BOARD).find((d) => BOARD[d] === star)!;
  const hon = at === "中宮" ? null : at, teki = hon ? OPP[hon] : null;
  const kyo: Record<string, string[]> = {};
  const add = (d: string | null, w: string) => { if (d) (kyo[d] = kyo[d] || []).push(w); };
  add(GOOU, "五黄殺"); add(ANKEN, "暗剣殺"); add(SAIHA, "歳破"); add(hon, "本命殺"); add(teki, "本命的殺");
  const me = GOGYO[star];
  const kichi: string[] = [], hiwa: string[] = [];
  for (const d of DIRS) {
    if (kyo[d]) continue;
    const s = BOARD[d];
    if (s === 5) continue;
    const e = GOGYO[s];
    if (GEN[e] === me || GEN[me] === e) kichi.push(d);
    else if (e === me && s !== star) hiwa.push(d);
  }
  return { star, name: STAR[star], at, kichi, hiwa, kyo: DIRS.filter((d) => kyo[d]).map((d) => ({ d, why: kyo[d] })) };
}
export const ALL_KIPPO = () => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(kippo);
