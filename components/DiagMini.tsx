"use client";

import { useEffect, useState } from "react";
import { AFF, VERNI } from "@/lib/site";
import { CHIP, DIAG_FORM, DIAG_THEME, DIAG_TIME } from "@/lib/funnel";

/* PR-2（2026-12-19）：手引きトップの無料ミニ診断（3問）。
   - 個人情報は聞かない・送らない。答えは画面の中だけで使い、GA4 には選んだ選択肢の記号（theme・form・time）だけを diag_done で送る
   - JS がないときは描画しない（サーバーの出力は hidden）。そのときは上の要約がそのまま読める
   - 料金の数字は /denwa-uranai/ryokin/ の早見表の「1分200円」の行と同じ */

declare global {
  interface Window { gtag?: (...a: unknown[]) => void }
}

const VERNI_15 = "ヴェルニの鑑定料は占い師ごとに1分180〜600円（税込）なので、15分なら2,700〜9,000円です。";

export function DiagMini() {
  const [on, setOn] = useState(false);
  const [theme, setTheme] = useState<string>("");
  const [form, setForm] = useState<string>("");
  const [time, setTime] = useState<string>("");
  useEffect(() => setOn(true), []);
  const done = !!(theme && form && time);
  useEffect(() => {
    if (done && typeof window.gtag === "function") window.gtag("event", "diag_done", { theme, form, time, page_path: location.pathname });
  }, [done, theme, form, time]);

  const t = DIAG_TIME.find((x) => x.k === time);
  const th = CHIP[(theme || "renai") as keyof typeof CHIP];
  const Q = ({ n, label, opts, v, set }: { n: number; label: string; opts: readonly { k: string; label: string }[]; v: string; set: (s: string) => void }) => (
    <fieldset className="dg-q">
      <legend><span>{n}</span>{label}</legend>
      <div className="dg-o">
        {opts.map((o) => (
          <button key={o.k} type="button" aria-pressed={v === o.k} onClick={() => set(o.k)}>{o.label}</button>
        ))}
      </div>
    </fieldset>
  );

  return (
    <section className="diag" hidden={!on} aria-label="相談のしかたのミニ診断">
      <p className="chap">3つ答えるだけ</p>
      <p className="dg-h">あなたに合う相談のしかたを、たしかめる</p>
      <p className="dg-p">答えはこの画面の中だけで使います。名前や生年月日などは聞きません。</p>
      {Q({ n: 1, label: "聞きたいことは？", opts: DIAG_THEME, v: theme, set: setTheme, })}
      {Q({ n: 2, label: "相談の形は？", opts: DIAG_FORM, v: form, set: setForm, })}
      {Q({ n: 3, label: "話す・読む時間の目安は？", opts: DIAG_TIME, v: time, set: setTime, })}
      {done && t && (
        <div className="dg-r" aria-live="polite">
          <small className="pr">PR</small>
          {form === "tel" && VERNI.url && (
            <>
              <p className="dg-rt">電話で話すなら：電話占いヴェルニ</p>
              <p>占い師ごとに料金が決まっているので、予算と時間に合わせて選べます。</p>
              <p className="dg-ask"><span>聞き方の例</span>{th.ask}</p>
              <a className="dg-b" data-place="funnel-diag-verni" href={VERNI.url} rel="sponsored noopener" target="_blank">ヴェルニで占い師を探す&nbsp;›</a>
              <p className="dg-yen">料金の目安：1分200円の占い師なら{t.k}分で{t.yen}（料金の早見表と同じ計算）。{VERNI_15}</p>
            </>
          )}
          {form === "mail" && AFF.sub.url && (
            <>
              <p className="dg-rt">文章で整理するなら：ココナラ占い（メール）</p>
              <p>自分のペースで書いて送り、返事を読み返せます。</p>
              <p className="dg-ask"><span>聞き方の例</span>{th.ask}</p>
              <a className="dg-b" data-place="funnel-diag-mail" href={AFF.sub.url} rel="sponsored noopener" target="_blank">メールで相談する（ココナラ占い）&nbsp;›</a>
              <p className="dg-yen">料金の目安：メールの料金は、移動先で占い師ごとに確かめてください。電話なら、1分200円の占い師と{t.k}分で{t.yen}です（料金の早見表と同じ計算）。</p>
            </>
          )}
          {form === "undecided" && (
            <>
              <p className="dg-rt">迷うなら：先に、電話占いの料金と試し方を見くらべる</p>
              <p className="dg-ask"><span>聞き方の例</span>{th.ask}</p>
              <a className="dg-b dg-b2" data-place="funnel-diag-guide" data-track="guide" href="#hikaku">この頁の比較を見る&nbsp;›</a>
              <p className="dg-yen">料金の目安：1分200円の占い師なら{t.k}分で{t.yen}（料金の早見表と同じ計算）。</p>
            </>
          )}
          <p className="dg-n">18歳未満の方は対象外です。</p>
          <button type="button" className="dg-re" onClick={() => { setTheme(""); setForm(""); setTime(""); }}>はじめから選びなおす</button>
        </div>
      )}
    </section>
  );
}
