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
type Row = { k: string; rank: number; tie: boolean; name: string };

/** 生年月日から、三つのランキングでの自分の順位を出し、表の行に印を付ける（入力はこの端末の中だけ） */
export function RankMine({ rows }: { rows: Record<string, Row[]> }) {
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
  const r = b ? meOf(b, 2027, new Date().getFullYear()) : null;
  const mine: Record<string, string> = r ? { kyusei: String(r.star), seiza: String(r.sign), eto: String(r.eto) } : {};
  useEffect(() => {
    document.querySelectorAll("[data-rank] li.you").forEach((el) => el.classList.remove("you"));
    Object.entries(mine).forEach(([id, k]) => document.querySelector(`[data-rank="${id}"] li[data-k="${k}"]`)?.classList.add("you"));
  });
  const save = () => {
    const nb = { y, m, d };
    if (!validBirth(nb)) return;
    try {
      localStorage.setItem(KEY, JSON.stringify(nb));
    } catch {}
    try {
      window.dispatchEvent(new Event(EVT));
      const g = (window as any).gtag;
      if (typeof g === "function") g("event", "rank_calc", {});
    } catch {}
  };
  const hit = (id: string) => rows[id]?.find((x) => x.k === mine[id]);
  return (
    <section className="rankme" aria-label="あなたの順位">
      <p className="chap">あなたの順位</p>
      {r ? (
        <>
          <ul>
            {(["kyusei", "seiza", "eto"] as const).map((id) => {
              const h = hit(id);
              return h ? (
                <li key={id}>
                  <a href={`#${id}`}>
                    <small>{id === "kyusei" ? "九星" : id === "seiza" ? "12星座" : "干支"}</small>
                    <b>{h.rank}<i>位</i></b>
                    <span>{h.name}{h.tie ? "（同率）" : ""}</span>
                  </a>
                </li>
              ) : null;
            })}
          </ul>
          <a className="rm-share" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`2027年の運勢ランキング、わたしは ${(["kyusei", "seiza", "eto"] as const).map((id) => { const h = hit(id); return h ? `${h.name}${h.rank}位` : ""; }).filter(Boolean).join("・")} でした`)}&url=${encodeURIComponent("https://www.mojimojicount.com/2027/ranking/")}`} target="_blank" rel="noopener" onClick={() => { try { const g = (window as any).gtag; if (typeof g === "function") g("event", "share_click", { place: "rank" }); } catch {} }}>
            順位をXでシェアする
          </a>
          <p className="rm-note">
            {b!.y}年{b!.m}月{b!.d}日生まれとして表示しています。
            <button type="button" onClick={() => { try { localStorage.removeItem(KEY); window.dispatchEvent(new Event(EVT)); } catch {} }}>
              生年月日を変える
            </button>
          </p>
        </>
      ) : (
        <div className="rm-form">
          <p>生年月日を入れると、三つのランキングでの順位に印がつきます。入力はこの端末の中にだけ残ります。</p>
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
            <button type="button" onClick={save}>順位を見る</button>
          </div>
        </div>
      )}
    </section>
  );
}
