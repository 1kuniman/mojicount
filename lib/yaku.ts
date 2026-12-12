/* 2027年の厄年（/2027/yakudoshi/）。神社本庁にならう一般的な厄年で、数え年（生まれた年を1歳とし、元日ごとに1つ加える）で数える。
   照合：bestcalendar.jp/tools/yakudoshi/2027 の男女別の生まれ年・数え年と一致（2026-12-12）。本文は scripts/gen-yaku.py */
export const YK_PATH = "/2027/yakudoshi/";
export const YK_PUBLISHED = "2026-12-12";
export const YK_YEAR = 2027;
export type Sex = "m" | "f";
export const SEX_LABEL: Record<Sex, string> = { m: "男性", f: "女性" };
/** 本厄の数え年。女性の61歳は、厄年とする寺社と、しない寺社がある */
export const HONYAKU: Record<Sex, number[]> = { m: [25, 42, 61], f: [19, 33, 37, 61] };
export const TAIYAKU: Record<Sex, number> = { m: 42, f: 33 };
const ETO = "子丑寅卯辰巳午未申酉戌亥";
export const etoOf = (y: number) => ETO[(((y - 4) % 12) + 12) % 12];
export function wareki(y: number) {
  if (y >= 2019) return `令和${y === 2019 ? "元" : y - 2018}年`;
  if (y >= 1989) return `平成${y === 1989 ? "元" : y - 1988}年`;
  return `昭和${y - 1925}年`;
}
export const kazoe = (birth: number, year = YK_YEAR) => year - birth + 1;
export type YakuKind = "前厄" | "本厄" | "後厄";
export type Yaku = { kind: YakuKind; base: number; taiyaku: boolean };
/** その年の厄（なければ null） */
export function yakuOf(birth: number, sex: Sex, year = YK_YEAR): Yaku | null {
  const k = kazoe(birth, year);
  for (const base of HONYAKU[sex]) {
    const off = k - base;
    if (off >= -1 && off <= 1) return { kind: off < 0 ? "前厄" : off > 0 ? "後厄" : "本厄", base, taiyaku: base === TAIYAKU[sex] };
  }
  return null;
}
export type YakuRow = { y: number; wareki: string; eto: string; kazoe: number; man: number; kind: YakuKind; base: number; taiyaku: boolean };
/** 男女別の早見表（数え年の若い順） */
export function yakuTable(sex: Sex, year = YK_YEAR): YakuRow[] {
  return HONYAKU[sex].flatMap((base) =>
    ([-1, 0, 1] as const).map((off) => {
      const k = base + off, y = year - k + 1;
      return { y, wareki: wareki(y), eto: etoOf(y), kazoe: k, man: k - 1, kind: (off < 0 ? "前厄" : off > 0 ? "後厄" : "本厄") as YakuKind, base, taiyaku: base === TAIYAKU[sex] };
    }),
  );
}
/** 2027年に八方塞がり（中宮に入る九紫火星）の生まれ年。1月1日〜立春の前日に生まれた人は前の年の星になる */
export const HAPPO_YEARS = [1937, 1946, 1955, 1964, 1973, 1982, 1991, 2000, 2009, 2018];
