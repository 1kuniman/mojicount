/* 2027年の天中殺（算命学）。/2027/tenchusatsu/
   日の干支：2024-01-01 を甲子として数える（scripts/gen-koyomi.py と同じ。2000-01-01＝戊午で照合済み）。
   天中殺：日の干支が属する旬（甲子旬・甲戌旬…）で、その旬に入らない二つの十二支。
   年・月：算命学の年は立春から、月は節入りから。節入りは国立天文台の暦要項（2027年）と、天文計算（2028年の小寒・立春）による。 */
export const TC_PATH = "/2027/tenchusatsu/";
export const TC_PUBLISHED = "2026-12-15";
const KAN = "甲乙丙丁戊己庚辛壬癸";
const SHI = "子丑寅卯辰巳午未申酉戌亥";
const BASE = Date.UTC(2024, 0, 1);
export function dayIndex(y: number, m: number, d: number) {
  const n = Math.round((Date.UTC(y, m - 1, d) - BASE) / 86400000);
  return ((n % 60) + 60) % 60;
}
export const kanshi = (i: number) => KAN[i % 10] + SHI[i % 12];
export type TcId = "ne" | "tora" | "tatsu" | "uma" | "saru" | "inu";
export type TcType = { id: TcId; name: string; pair: string; head: string; years: number[]; months: string[] };
/** 6つの天中殺。headは旬の頭の干支、yearsは2024〜2035年の天中殺の年（立春から） */
export const TC: TcType[] = [
  { id: "ne", name: "子丑天中殺", pair: "子丑", head: "甲寅", years: [2032, 2033], months: ["12月7日〜2028年1月5日（子の月）", "2028年1月6日〜2月3日（丑の月）"] },
  { id: "tora", name: "寅卯天中殺", pair: "寅卯", head: "甲辰", years: [2034, 2035], months: ["2月4日〜3月5日（寅の月）", "3月6日〜4月4日（卯の月）"] },
  { id: "tatsu", name: "辰巳天中殺", pair: "辰巳", head: "甲午", years: [2024, 2025], months: ["4月5日〜5月5日（辰の月）", "5月6日〜6月5日（巳の月）"] },
  { id: "uma", name: "午未天中殺", pair: "午未", head: "甲申", years: [2026, 2027], months: ["6月6日〜7月6日（午の月）", "7月7日〜8月7日（未の月）"] },
  { id: "saru", name: "申酉天中殺", pair: "申酉", head: "甲戌", years: [2028, 2029], months: ["8月8日〜9月7日（申の月）", "9月8日〜10月7日（酉の月）"] },
  { id: "inu", name: "戌亥天中殺", pair: "戌亥", head: "甲子", years: [2030, 2031], months: ["10月8日〜11月7日（戌の月）", "11月8日〜12月6日（亥の月）"] },
];
/** 日の干支の番号（0＝甲子）から天中殺。旬の頭の十二支の二つ前と一つ前 */
export function tcOfIndex(i: number): TcType {
  const headBranch = (i - (i % 10)) % 12;
  const pair = SHI[(headBranch + 10) % 12] + SHI[(headBranch + 11) % 12];
  return TC.find((t) => t.pair === pair)!;
}
export const tcOf = (y: number, m: number, d: number) => tcOfIndex(dayIndex(y, m, d));
/** 2027年（立春〜）の立ち位置 */
export function tc2027(t: TcType): { tag: string; line: string } {
  const [a, b] = t.years;
  if (b === 2027) return { tag: "天中殺の年", line: "2026年2月4日から2028年2月3日までが天中殺。2027年はその二年目です。" };
  if (a === 2028) return { tag: "天中殺の前の年", line: "2028年2月4日から2030年2月3日までが天中殺。2027年はその前の準備の年です。" };
  if (b === 2025) return { tag: "天中殺明けの年", line: "2024年・2025年の天中殺が明け、2027年は明けて二年目です。" };
  return { tag: "天中殺ではない年", line: `次の天中殺は${a}年2月4日から${b + 1}年2月3日までです。` };
}
