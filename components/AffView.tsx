"use client";

import { usePathname } from "next/navigation";
import { useEffect } from "react";

/* 広告リンクが「画面に見えた」ことを aff_view（place・program・page_path）で送る（2026-12-26）。
   aff_click だけでは「見えたのに押されない」のか「見られていない」のかを分けられないため。
   - リンクの半分以上が画面に1秒続けて入ったら、1つの頁につき place×program ごとに1回だけ送る
   - place・program の決め方は components/GA.tsx の aff_click と同じ */
const program = (h: string) =>
  /px\.a8\.net/.test(h)
    ? /3BO656/.test(h) ? "verni" : /30CXNE/.test(h) ? "destiny" : /2IHXI2/.test(h) ? "coconala_mail" : "coconala_tel"
    : /amazon\.co\.jp/.test(h) ? "amazon" : "";

export function AffView() {
  const path = usePathname();
  useEffect(() => {
    if (typeof IntersectionObserver === "undefined") return;
    const sent = new Set<string>();
    const watched = new WeakSet<Element>();
    const timers = new Map<Element, number>();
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
              io.unobserve(a);
              const place = a.closest("[data-place]")?.getAttribute("data-place") || "other";
              const pr = program(a.href);
              const key = `${place}|${pr}`;
              const g = (window as any).gtag;
              if (sent.has(key) || typeof g !== "function") return;
              sent.add(key);
              g("event", "aff_view", { place, program: pr, page_path: location.pathname });
            }, 1000),
          );
        }
      },
      { threshold: 0.5 },
    );
    const scan = () =>
      document.querySelectorAll<HTMLAnchorElement>('a[href*="px.a8.net"],a[href*="amazon.co.jp"]').forEach((a) => {
        if (!watched.has(a)) {
          watched.add(a);
          io.observe(a);
        }
      });
    scan();
    // 誕生日の結果やミニ診断のように、あとから出てくるリンクも拾う
    let t = 0;
    const mo = new MutationObserver(() => {
      window.clearTimeout(t);
      t = window.setTimeout(scan, 200);
    });
    mo.observe(document.body, { childList: true, subtree: true });
    return () => {
      mo.disconnect();
      io.disconnect();
      window.clearTimeout(t);
      timers.forEach((x) => window.clearTimeout(x));
    };
  }, [path]);
  return null;
}
