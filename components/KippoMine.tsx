"use client";

import { useEffect, useState } from "react";
import { meOf, validBirth, type Birth } from "@/lib/me";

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
type K = { star: number; name: string; kichi: string[]; hiwa: string[]; kyo: { d: string }[] };

/** 生年月日から本命星を出し、その星の2027年の吉方位を大きく見せる（入力はこの端末の中だけ） */
export function KippoMine({ rows }: { rows: K[] }) {
  const [b, setB] = useState<Birth | null | undefined>(undefined);
  const [y, setY] = useState(1990);
  const [m, setM] = useState(1);
  const [d, setD] = useState(1);
  useEffect(() => {
    const sync = () => setB(load());
    sync();
    window.addEventListener(EVT, sync);
    return () => window.removeEventListener(EVT, sync);
  }, []);
  const star = b ? meOf(b, 2027, new Date().getFullYear()).star : 0;
  const k = rows.find((x) => x.star === star);
  useEffect(() => {
    document.querySelectorAll("[data-star].you").forEach((el) => el.classList.remove("you"));
    if (star) document.querySelector(`[data-star="${star}"]`)?.classList.add("you");
  });
  const save = () => {
    const nb = { y, m, d };
    if (!validBirth(nb)) return;
    try { localStorage.setItem(KEY, JSON.stringify(nb)); } catch {}
    try {
      window.dispatchEvent(new Event(EVT));
      const g = (window as any).gtag;
      if (typeof g === "function") g("event", "kippo_calc", {});
    } catch {}
  };
  return (
    <section className="rankme kpme" aria-label="あなたの吉方位">
      <p className="chap">あなたの2027年の吉方位</p>
      {k ? (
        <>
          <p className="kpme-star">{k.name}</p>
          <p className="kpme-dir">{k.kichi.length ? k.kichi.join("・") : "年の吉方位はありません"}</p>
          {k.hiwa.length > 0 && <p className="kpme-sub">流派によっては {k.hiwa.join("・")} も吉</p>}
          <p className="kpme-sub">避けたい方位：{k.kyo.map((x) => x.d).join("・")}</p>
          <a className="rm-share" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${k.name}の2027年の吉方位は ${k.kichi.length ? k.kichi.join("・") : "なし"} でした`)}&url=${encodeURIComponent("https://www.mojimojicount.com/2027/kippoui/")}`} target="_blank" rel="noopener" onClick={() => { try { const g = (window as any).gtag; if (typeof g === "function") g("event", "share_click", { place: "kippo" }); } catch {} }}>
            吉方位をXでシェアする
          </a>
          <p className="rm-note">
            {b!.y}年{b!.m}月{b!.d}日生まれとして表示しています。
            <button type="button" onClick={() => { try { localStorage.removeItem(KEY); window.dispatchEvent(new Event(EVT)); } catch {} }}>生年月日を変える</button>
          </p>
        </>
      ) : (
        <div className="rm-form">
          <p>生年月日を入れると、本命星と2027年の吉方位がわかります。入力はこの端末の中にだけ残ります。</p>
          <div className="rm-sel">
            <select aria-label="年" value={y} onChange={(e) => setY(+e.target.value)}>
              {Array.from({ length: 97 }, (_, i) => 2026 - i).map((v) => <option key={v} value={v}>{v}年</option>)}
            </select>
            <select aria-label="月" value={m} onChange={(e) => setM(+e.target.value)}>
              {Array.from({ length: 12 }, (_, i) => i + 1).map((v) => <option key={v} value={v}>{v}月</option>)}
            </select>
            <select aria-label="日" value={d} onChange={(e) => setD(+e.target.value)}>
              {Array.from({ length: 31 }, (_, i) => i + 1).map((v) => <option key={v} value={v}>{v}日</option>)}
            </select>
            <button type="button" onClick={save}>吉方位を見る</button>
          </div>
        </div>
      )}
    </section>
  );
}
