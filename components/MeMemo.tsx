"use client";

import Link from "next/link";
import { useState } from "react";
import { amz } from "@/lib/lucky";
import { cw, lcolor } from "@/lib/lcolor";
import { walletLink } from "@/lib/wallets";

/* 「わたしの2027年」の結果のあとに出す2つ（2026-12-26）。
   MeMemo：占いの結果を、相談で最初に伝える4行のメモに直す。誕生日も文面もこの端末の中だけで、送信しない。
           計測は me_memo（theme・act=pick/copy）と、手引きへのリンクの guide_click（place=me-memo-guide）
   MeLucky：本命星の2027年の主の色の財布を一点（place=me-lucky） */
const THEMES = [
  { k: "kekkon", label: "結婚", ask: "2027年のうちに話を進めるなら、先に相手と何を話しておくとよいか", back: "付き合っている期間、結婚の話がどこまで出ているか" },
  { k: "shigoto", label: "仕事・転職", ask: "いまの職場に残る場合と動く場合で、それぞれ何を整えるとよいか", back: "いまの仕事の年数、動くなら外せない条件" },
  { k: "renai", label: "恋愛", ask: "いまの距離から、次に自分から何をするとよいか", back: "相手との関係、最後にやりとりした時期" },
  { k: "ningen", label: "人間関係", ask: "あの人と、どのくらいの距離でつきあうと自分が楽か", back: "相手との間柄、困っている場面を一つ" },
] as const;

const ev = (params: Record<string, string>) => {
  try {
    const g = (window as any).gtag;
    if (typeof g === "function") g("event", "me_memo", params);
  } catch {}
};

export function MeMemo({ birth, star, starSub, sign }: { birth: string; star: string; starSub: string; sign: string }) {
  const [k, setK] = useState<string>("");
  const [msg, setMsg] = useState("");
  const t = THEMES.find((x) => x.k === k);
  const memo = t ? `生年月日：${birth}（${star}・${sign}）\n読んだこと：${star}の${starSub}\n聞きたいこと：${t.ask}\n伝えておくこと：（ここに書き足す。${t.back}）` : "";
  return (
    <div className="memo">
      <p className="memo-h">この結果を、相談のメモに直す</p>
      <p className="memo-p">ここに出た読みは、同じ星や干支の人に共通の内容です。あなたの職場や、相手との事情は入っていません。人に相談するなら、そこを足して聞けます。</p>
      <div className="memo-o" role="group" aria-label="聞きたいこと">
        {THEMES.map((x) => (
          <button key={x.k} type="button" aria-pressed={k === x.k} onClick={() => { setK(x.k); setMsg(""); ev({ theme: x.k, act: "pick" }); }}>{x.label}</button>
        ))}
      </div>
      {t && (
        <div aria-live="polite">
          <pre className="memo-t">{memo}</pre>
          <p className="memo-a">
            <button type="button" onClick={() => {
              const ok = () => { setMsg("コピーしました"); ev({ theme: t.k, act: "copy" }); };
              const ng = () => setMsg("コピーできませんでした。文字を長押しして写してください");
              try { navigator.clipboard.writeText(memo).then(ok, ng); } catch { ng(); }
            }}>メモをコピー</button>
            {msg && <span role="status">{msg}</span>}
          </p>
          <p className="memo-g">
            <Link data-place="me-memo-guide" data-track="guide" href="/denwa-uranai/">このメモで相談するなら：料金と、電話・メールの選び方&nbsp;›</Link>
          </p>
        </div>
      )}
      <small>メモはこの画面の中だけで作られ、どこにも送信されません。</small>
    </div>
  );
}

export function MeLucky({ star }: { star: number }) {
  const k = lcolor(star);
  const w = walletLink(k.wallet, k.items[0].kw);
  const direct = w.place !== null;
  const name = `${cw(k.wallet)}の財布`;
  return (
    <section className="lucky1" data-place="me-lucky">
      <small className="pr">PR</small>
      <p className="chap">あなたの2027年の色で、一点だけ</p>
      <p className="l1-n">{name}</p>
      <p className="l1-w">{k.name}の2027年の主の色は、{k.main.map(cw).join("・")}。{k.at === "中宮" ? "" : `${k.at}の`}{k.gua}に入る年の色です。毎日手に取る財布なら、一つでその色を持ち歩けます。</p>
      <a className="l1-go" href={direct ? w.href : amz(k.items[0].kw)} target="_blank" rel="sponsored noopener">Amazonで「{name}」を{direct ? "見る" : "探す"}&nbsp;›</a>
      <small className="l1-pr">{direct ? "Amazonの商品頁" : "Amazonの検索結果"}に移動します。価格や在庫は移動先でご確認ください。</small>
    </section>
  );
}
