"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* 広告リンクが「見えた」ことを aff_view（place・program・page_path）で送る（2026-12-26）。
   aff_click だけでは「見えたのに押されない」のか「見られていない」のかを分けられないため。

   【1回の定義】次をすべて満たしたとき、1回と数える
   1. リンク（<a>）の面積の50%以上が画面に入っている
   2. その状態が1秒続いた（途中で外れたら数え直し）
   3. その1秒の終わりに、タブが前面にある（document.visibilityState が visible）
   【重複】同じセッションでは、place×program ごとに1回だけ。頁を移っても、読み直しても増えない。
     セッション＝ブラウザのタブを閉じるまで（sessionStorage）。GA4のセッション（30分で切れる）とは別
     page_path には、最初に見えた頁が入る
   【除外】URLに ?qa= を付けて開いたタブでは、閉じるまで送らない（本番確認で回数が増えないように）
   【対象】読みものの頁だけ。本棚アプリ（/）は入らない

   【使い方】見えた回数が300に届いてクリックが0の place は、外すか差し替える
     （本当のクリック率が1%なら、300回で0件になる確率は約5%）
   【期限】反映から60日。届かないときは、その place がある頁のセッション数を見る
     頁のセッションが300以上 → 見られていない。位置を直す
     頁のセッションが300未満 → 流入が足りない。位置のせいにせず、判定を保留する */
const QA = "yoi-qa";
const SEEN = "yoi-aff-seen";
const ss = {
  get: (k: string) => { try { return sessionStorage.getItem(k) || ""; } catch { return ""; } },
  set: (k: string, v: string) => { try { sessionStorage.setItem(k, v); } catch {} },
};
const program = (h: string) =>
  /px\.a8\.net/.test(h)
    ? /3BO656/.test(h) ? "verni" : /30CXNE/.test(h) ? "destiny" : /2IHXI2/.test(h) ? "coconala_mail" : "coconala_tel"
    : /amazon\.co\.jp/.test(h) ? "amazon" : "";

export function AffView() {
  const path = usePathname();
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    if (/[?&]qa=/.test(location.search)) ss.set(QA, "1");
    if (ss.get(QA)) return;
    const sent = new Set<string>(ss.get(SEEN).split(",").filter(Boolean));
    const watched = new WeakSet<Element>();
    const timers = new Map<Element, number>();
    const hidden = new Set<Element>();
    const io = new IntersectionObserver(
      (es) => {
        for (const e of es) {
          const a = e.target as HTMLAnchorElement;
          if (!e.isIntersecting) {
            window.clearTimeout(timers.get(a));
            timers.delete(a);
            continue;
          }
          if (timers.has(a)) continue;
          timers.set(
            a,
            window.setTimeout(() => {
              timers.delete(a);
              io.unobserve(a);
              if (document.visibilityState !== "visible") {
                hidden.add(a);
                return;
              }
              const place = a.closest("[data-place]")?.getAttribute("data-place") || "other";
              const pr = a.getAttribute("data-program") || program(a.href);
              const key = `${place}|${pr}`;
              const g = (window as any).gtag;
              if (sent.has(key) || typeof g !== "function") return;
              sent.add(key);
              ss.set(SEEN, [...sent].join(","));
              g("event", "aff_view", { place, program: pr, page_path: location.pathname });
            }, 1000),
          );
        }
      },
      { threshold: 0.5 },
    );
    const scan = () =>
      document.querySelectorAll<HTMLAnchorElement>('a[href*="px.a8.net"],a[href*="amazon.co.jp"],a[data-program]').forEach((a) => {
        if (!watched.has(a)) {
          watched.add(a);
          io.observe(a);
        }
      });
    scan();
    // 裏に回っていたタブが前面に戻ったら、そのとき見えているリンクを数え直す
    const back = () => {
      if (document.visibilityState !== "visible") return;
      hidden.forEach((a) => io.observe(a));
      hidden.clear();
    };
    document.addEventListener("visibilitychange", back);
    // 誕生日の結果やミニ診断のように、あとから出てくるリンクも拾う
    let t = 0;
    const mo = new MutationObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(scan, 200);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      document.removeEventListener("visibilitychange", back);
      mo.disconnect();
      io.disconnect();
      window.clearTimeout(t);
      timers.forEach((x) => window.clearTimeout(x));
    };
  }, [path]);
  return null;
}
