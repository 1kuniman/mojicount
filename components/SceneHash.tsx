"use client";

import { useEffect } from "react";

/** /denwa-uranai/#scene-{key} で来たとき、そのシーンを開いて見える位置へ。JS がないときは何もしない */
export function SceneHash() {
  useEffect(() => {
    const go = () => {
      const h = location.hash;
      if (!/^#scene-[a-z]+$/.test(h)) return;
      const d = document.getElementById(h.slice(1));
      if (d instanceof HTMLDetailsElement) {
        d.open = true;
        d.scrollIntoView({ block: "start" });
      }
    };
    go();
    // 上のミニ診断が描画されて頁の高さが変わったあとに、もう一度合わせる
    const t = window.setTimeout(go, 120);
    window.addEventListener("hashchange", go);
    return () => {
      window.clearTimeout(t);
      window.removeEventListener("hashchange", go);
    };
  }, []);
  return null;
}
