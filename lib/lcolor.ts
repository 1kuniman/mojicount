import { BOARD, STAR } from "@/lib/kippo";
import type { Lucky } from "@/lib/lucky";

/* 2027年のラッキーカラー（/2027/lucky-color/）。この頁の決め方：
   主の色＝本命星が2027年に入る宮の色（後天定位盤でその宮にもともといる星と、宮の五行の色）
   助けの色＝本命星の五行を生む五行（相生）の色。本文は scripts/gen-lcolor.py */
export const LC_PATH = "/2027/lucky-color/";
export const LC_PUBLISHED = "2026-12-12";
export type Col = { n: string; hex: string; amz: string };
const C: Record<string, Col> = {
  白: { n: "白", hex: "#f7f4ec", amz: "ホワイト" },
  金: { n: "金", hex: "#c9a24a", amz: "ゴールド" },
  銀: { n: "銀", hex: "#b9bcc2", amz: "シルバー" },
  ピンク: { n: "ピンク", hex: "#e8a3b5", amz: "ピンク" },
  赤: { n: "赤", hex: "#b8322a", amz: "レッド" },
  ベージュ: { n: "ベージュ", hex: "#d9c3a0", amz: "ベージュ" },
  茶: { n: "茶", hex: "#7a5433", amz: "ブラウン" },
  紫: { n: "紫", hex: "#6b3f8f", amz: "パープル" },
  紺: { n: "紺", hex: "#22305a", amz: "ネイビー" },
  黒: { n: "黒", hex: "#1f1c1a", amz: "ブラック" },
  黄: { n: "黄", hex: "#e2bd3c", amz: "イエロー" },
  青: { n: "青", hex: "#3a6ea5", amz: "ブルー" },
  水色: { n: "水色", hex: "#8cc3e0", amz: "水色" },
  緑: { n: "緑", hex: "#3f7a46", amz: "グリーン" },
  若草: { n: "若草色", hex: "#a9c46a", amz: "ライトグリーン" },
};
const cols = (...k: string[]) => k.map((x) => C[x]);
/** 品名に使う色の言い方（黄→黄色） */
export const cw = (c: Col) => (c.n === "黄" ? "黄色" : c.n);
/** 宮の色（後天定位盤の星と五行による） */
export const PALACE_COL: Record<string, { gua: string; cols: Col[]; mean: string }> = {
  北: { gua: "坎宮", cols: cols("紺", "黒", "白"), mean: "水の宮。静けさと信頼" },
  北東: { gua: "艮宮", cols: cols("白", "ベージュ", "茶"), mean: "山の宮。変化と蓄え" },
  東: { gua: "震宮", cols: cols("青", "水色"), mean: "雷の宮。始まりと勢い" },
  南東: { gua: "巽宮", cols: cols("緑", "若草"), mean: "風の宮。縁と信用" },
  南: { gua: "離宮", cols: cols("紫", "赤"), mean: "火の宮。才能と注目" },
  南西: { gua: "坤宮", cols: cols("黄", "茶", "ベージュ"), mean: "大地の宮。家庭と土台" },
  西: { gua: "兌宮", cols: cols("ピンク", "金", "赤"), mean: "沢の宮。実りと楽しみ" },
  北西: { gua: "乾宮", cols: cols("白", "金", "銀"), mean: "天の宮。仕事と引き立て" },
  中宮: { gua: "中宮", cols: cols("黄", "金", "茶"), mean: "中央の宮。整えと注目" },
};
const GOGYO: Record<number, string> = { 1: "水", 2: "土", 3: "木", 4: "木", 5: "土", 6: "金", 7: "金", 8: "土", 9: "火" };
const MOTHER: Record<string, string> = { 木: "水", 火: "木", 土: "火", 金: "土", 水: "金" };
const ELEM_COL: Record<string, Col[]> = { 木: cols("緑", "青"), 火: cols("紫", "赤"), 土: cols("黄", "ベージュ"), 金: cols("白", "金"), 水: cols("紺", "黒") };
/** 2027年（丁未・九紫火星中宮）そのものの色 */
export const YEAR_COLS = cols("紫", "赤", "黄");

export type LColor = { star: number; name: string; at: string; gua: string; mean: string; main: Col[]; help: Col[]; helpElem: string; wallet: Col; items: Lucky[] };
export function lcolor(star: number): LColor {
  const at = Object.keys(BOARD).find((d) => BOARD[d] === star)!;
  const p = PALACE_COL[at];
  const helpElem = MOTHER[GOGYO[star]];
  const help = ELEM_COL[helpElem];
  /* 財布は赤（赤字を連想）を避け、主の色の赤以外の最初の色 */
  const wallet = p.cols.find((c) => c.n !== "赤")!;
  const second = p.cols.find((c) => c !== wallet) || wallet;
  const items: Lucky[] = [
    { n: `${cw(wallet)}の財布`, kw: `財布 ${wallet.amz} 本革`, why: `${STAR[star]}の2027年の主の色。吉日に使い始める一つに。` },
    { n: `${cw(second)}のハンカチ`, kw: `ハンカチ ${second.amz}`, why: "毎日持ち歩くものに、主の色をもうひと色。" },
    { n: `${cw(help[0])}の名刺入れ・カードケース`, kw: `カードケース ${help[0].amz} 本革`, why: `本命星を生む${helpElem}の色。人との縁をつなぐ小物に。` },
  ];
  return { star, name: STAR[star], at, gua: p.gua, mean: p.mean, main: p.cols, help, helpElem, wallet, items };
}
export const ALL_LCOLOR = () => [1, 2, 3, 4, 5, 6, 7, 8, 9].map(lcolor);
