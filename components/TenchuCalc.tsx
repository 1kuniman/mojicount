"use client";

import { useEffect, useState } from "react";
import { validBirth, type Birth } from "@/lib/me";
import { dayIndex, kanshi, tc2027, tcOfIndex } from "@/lib/tenchu";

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
const ev = (n: string, p: Record<string, string> = {}) => {
  try { const g = (window as any).gtag; if (typeof g === "function") g("event", n, p); } catch {}
};

/** 生年月日から日の干支と天中殺、2027年の立ち位置を出す */
export function TenchuCalc() {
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
  const i = b ? dayIndex(b.y, b.m, b.d) : -1;
  const t = i >= 0 ? tcOfIndex(i) : null;
  useEffect(() => {
    document.querySelectorAll("[data-tc].you").forEach((el) => el.classList.remove("you"));
    if (t) document.querySelector(`[data-tc="${t.id}"]`)?.classList.add("you");
  });
  const save = () => {
    const nb = { y, m, d };
    if (!validBirth(nb)) return;
    try { localStorage.setItem(KEY, JSON.stringify(nb)); window.dispatchEvent(new Event(EVT)); } catch {}
    ev("tenchu_calc");
  };
  const s = t ? tc2027(t) : null;
  /* 今日（日本時間）と、つぎの天中殺の日 */
  const [today, setToday] = useState<string | null>(null);
  useEffect(() => {
    setToday(new Intl.DateTimeFormat("en-CA", { timeZone: "Asia/Tokyo", year: "numeric", month: "2-digit", day: "2-digit" }).format(new Date()));
  }, []);
  const SHI = "子丑寅卯辰巳午未申酉戌亥";
  let dayLine = "";
  if (t && today) {
    const [ty, tm, td] = today.split("-").map(Number);
    const isTc = (k: number) => t.pair.includes(SHI[dayIndex(ty, tm, td + k) % 12]);
    const fmt = (k: number) => { const x = new Date(Date.UTC(ty, tm - 1, td + k)); return `${x.getUTCMonth() + 1}月${x.getUTCDate()}日`; };
    let k = 1;
    while (!isTc(k)) k++;
    dayLine = isTc(0) ? `今日（${fmt(0)}）は、あなたの天中殺の日です。` : `つぎの天中殺の日は${fmt(k)}（あと${k}日）。`;
  }
  return (
    <section className="rankme tcme" aria-label="あなたの天中殺">
      <p className="chap">あなたの天中殺</p>
      {t && s ? (
        <>
          <p className="tcme-k">生まれた日の干支は<b>{kanshi(i)}</b></p>
          <p className="kpme-star">{t.name}</p>
          <p className={`tcme-tag${s.tag === "天中殺の年" ? " now" : ""}`}>2027年は<b>{s.tag}</b></p>
          <p className="tcme-l">{s.line}</p>
          <p className="tcme-l">2027年の天中殺の月：{t.months.join("、")}</p>
          {dayLine && <p className="tcme-l tcme-day">{dayLine}</p>}
          <a className="rm-share" href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(`わたしは${t.name}、2027年は「${s.tag}」でした`)}&url=${encodeURIComponent("https://www.mojimojicount.com/2027/tenchusatsu/")}`} target="_blank" rel="noopener" onClick={() => ev("share_click", { place: "tenchu" })}>
            結果をXでシェアする
          </a>
          <p className="rm-note">
            {b!.y}年{b!.m}月{b!.d}日生まれとして表示しています。
            <button type="button" onClick={() => { try { localStorage.removeItem(KEY); window.dispatchEvent(new Event(EVT)); } catch {} }}>生年月日を変える</button>
          </p>
        </>
      ) : (
        <div className="rm-form">
          <p>生年月日を入れると、生まれた日の干支から天中殺がわかります。入力はこの端末の中にだけ残ります。</p>
          <div className="rm-sel">
            <select aria-label="年" value={y} onChange={(e) => setY(+e.target.value)}>
              {Array.from({ length: 97 }, (_, k) => 2026 - k).map((v) => <option key={v} value={v}>{v}年</option>)}
            </select>
            <select aria-label="月" value={m} onChange={(e) => setM(+e.target.value)}>
              {Array.from({ length: 12 }, (_, k) => k + 1).map((v) => <option key={v} value={v}>{v}月</option>)}
            </select>
            <select aria-label="日" value={d} onChange={(e) => setD(+e.target.value)}>
              {Array.from({ length: 31 }, (_, k) => k + 1).map((v) => <option key={v} value={v}>{v}日</option>)}
            </select>
            <button type="button" onClick={save}>天中殺を調べる</button>
          </div>
        </div>
      )}
    </section>
  );
}
