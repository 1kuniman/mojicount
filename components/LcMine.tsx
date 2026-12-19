"use client";

import { useEffect, useState } from "react";
import { meOf, validBirth, type Birth } from "@/lib/me";
import { cw, type LColor } from "@/lib/lcolor";
import { walletLink } from "@/lib/wallets";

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

/** 生年月日から本命星を出し、その星の2027年のラッキーカラーと財布の色を大きく見せる */
export function LcMine({ rows }: { rows: LColor[] }) {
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
      if (typeof g === "function") g("event", "lcolor_calc", {});
    } catch {}
  };
  return (
    <section className="rankme lcme" aria-label="あなたのラッキーカラー">
      <p className="chap">あなたの2027年のラッキーカラー</p>
      {k ? (
        <>
          <p className="kpme-star">{k.name}</p>
          <p className="lcme-sw">
            {k.main.map((c) => (
              <span key={c.n}><i style={{ background: c.hex }} aria-hidden="true" />{c.n}</span>
            ))}
          </p>
          <p className="kpme-sub">助けの色：{k.help.map((c) => c.n).join("・")}</p>
          <p className="lcme-why">
            {k.name}は2027年、{k.at}の{k.gua}（{k.mean}）に入ります。この宮の色から、財布に選ぶなら{cw(k.wallet)}。新しい財布は、九星気学の年が切り替わる立春（2月4日）から使い始めると、2027年の色として持てます。
          </p>
          <a className="lcme-w" data-place={walletLink(k.wallet, k.items[0].kw).place ?? "lcolor-me"} href={walletLink(k.wallet, k.items[0].kw).href} target="_blank" rel="sponsored noopener">
            2027年の財布は<b>{cw(k.wallet)}</b>
            <span>{cw(k.wallet)}の財布をAmazonで探す ›</span>
          </a>
          <small className="lc-pr">PR・Amazonの検索結果に移動します</small>
          <a className="rm-share" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`${k.name}の2027年のラッキーカラーは ${k.main.map((c) => c.n).join("・")} でした`)}&url=${encodeURIComponent("https://www.mojimojicount.com/2027/lucky-color/")}`} target="_blank" rel="noopener" onClick={() => { try { const g = (window as any).gtag; if (typeof g === "function") g("event", "share_click", { place: "lcolor" }); } catch {} }}>
            ラッキーカラーをXでシェアする
          </a>
          <p className="rm-note">
            {b!.y}年{b!.m}月{b!.d}日生まれとして表示しています。
            <button type="button" onClick={() => { try { localStorage.removeItem(KEY); window.dispatchEvent(new Event(EVT)); } catch {} }}>生年月日を変える</button>
          </p>
        </>
      ) : (
        <div className="rm-form">
          <p>生年月日を入れると、本命星と2027年のラッキーカラーがわかります。入力はこの端末の中にだけ残ります。</p>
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
            <button type="button" onClick={save}>ラッキーカラーを見る</button>
          </div>
        </div>
      )}
    </section>
  );
}
