"use client";

import { useEffect, useState } from "react";
import { meOf, validBirth, type Birth } from "@/lib/me";
import { SEX_LABEL, kazoe, yakuOf, wareki, type Sex } from "@/lib/yaku";

const KEY = "yoi-me";
const EVT = "yoi-me-change";
const load = (): Birth | null => {
  try {
    const v = JSON.parse(localStorage.getItem(KEY) || "null");
    return validBirth(v) ? { y: v.y, m: v.m, d: v.d } : null;
  } catch {
    return null;
  }
};
const say = (y: number, sex: Sex, year: number) => {
  const r = yakuOf(y, sex, year);
  return r ? `${r.kind}${r.taiyaku && r.kind === "本厄" ? "（大厄）" : ""}` : "厄年ではありません";
};

/** 生まれ年から、2027年の厄（男女とも）と八方塞がりを出す。性別は聞かず、両方を並べる */
export function YakuCalc() {
  const [b, setB] = useState<Birth | null | undefined>(undefined);
  const [y, setY] = useState(1990);
  useEffect(() => {
    const sync = () => { const v = load(); setB(v); if (v) setY(v.y); };
    sync();
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, []);
  useEffect(() => {
    document.querySelectorAll("[data-yk].you").forEach((el) => el.classList.remove("you"));
    document.querySelectorAll(`[data-yk="m${y}"],[data-yk="f${y}"]`).forEach((el) => el.classList.add("you"));
  });
  const star = b && b.y === y ? meOf(b, 2027, new Date().getFullYear()).star : 0;
  const ga = () => { try { const g = (window as any).gtag; if (typeof g === "function") g("event", "yaku_calc", {}); } catch {} };
  const m27 = yakuOf(y, "m"), f27 = yakuOf(y, "f");
  const share = `${y}年生まれは、2027年 男性${say(y, "m", 2027)}・女性${say(y, "f", 2027)}`;
  return (
    <section className="rankme ykme" aria-label="あなたの厄年">
      <p className="chap">生まれ年で調べる</p>
      <div className="rm-sel">
        <select aria-label="生まれ年" value={y} onChange={(e) => { setY(+e.target.value); ga(); }}>
          {Array.from({ length: 97 }, (_, i) => 2026 - i).map((v) => <option key={v} value={v}>{v}年（{wareki(v)}）生まれ</option>)}
        </select>
      </div>
      <p className="ykme-k">2027年の数え年 <b>{kazoe(y)}</b>歳</p>
      <ul className="ykme-r">
        {(["m", "f"] as Sex[]).map((sex) => {
          const r = sex === "m" ? m27 : f27;
          return (
            <li key={sex} className={r ? (r.kind === "本厄" ? "hon" : "yk") : undefined}>
              <small>{SEX_LABEL[sex]}</small>
              <b>{say(y, sex, 2027)}</b>
              <span>2028年は{say(y, sex, 2028).replace("厄年ではありません", "厄年ではない")}</span>
            </li>
          );
        })}
      </ul>
      {star === 9 && <p className="ykme-h">九紫火星のあなたは、2027年は九星気学の「八方塞がり」の年でもあります。</p>}
      {!star && (y - 1937) % 9 === 0 && <p className="ykme-h">この年の2月4日ごろ以降に生まれた人は九紫火星で、2027年は「八方塞がり」の年でもあります。</p>}
      {(m27 || f27) && (
        <a className="rm-share" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(share)}&url=${encodeURIComponent("https://www.mojimojicount.com/2027/yakudoshi/")}`} target="_blank" rel="noopener" onClick={() => { try { const g = (window as any).gtag; if (typeof g === "function") g("event", "share_click", { place: "yaku" }); } catch {} }}>
          結果をXでシェアする
        </a>
      )}
      <p className="rm-note">数え年は、生まれた年を1歳として、元日ごとに1つ加える数え方です。</p>
    </section>
  );
}
