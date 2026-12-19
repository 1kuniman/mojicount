import { AMZ_TAG, amz } from "@/lib/lucky";
import type { Col } from "@/lib/lcolor";

/* 財布の受け皿（P1、2026-12-19）。2027年の九星の財布の色7色ごとに、Amazonの商品（ASIN）を入れる場所。
   asin が空の色は、これまでどおり検索リンク（place は lcolor／lcolor-me／lucky-1 のまま）。
   asin を入れた色だけ、商品頁への直リンク（place=wallet-{色}）になる。ASINは確認日・在庫と一緒に入れる */
export type WalletPick = { asin: string; name: string; checked: string; inStock: boolean | null };
export const WALLET_KEY: Record<string, string> = { 白: "white", ピンク: "pink", 紫: "purple", 紺: "navy", 黄: "yellow", 青: "blue", 緑: "green" };
export const WALLETS: Record<string, WalletPick> = {
  white: { asin: "", name: "", checked: "", inStock: null },
  pink: { asin: "", name: "", checked: "", inStock: null },
  purple: { asin: "", name: "", checked: "", inStock: null },
  navy: { asin: "", name: "", checked: "", inStock: null },
  yellow: { asin: "", name: "", checked: "", inStock: null },
  blue: { asin: "", name: "", checked: "", inStock: null },
  green: { asin: "", name: "", checked: "", inStock: null },
};

/** 財布の色のリンク。直リンクできる色なら { href, place:"wallet-…" }、できなければ検索リンクと place=null（呼び出し側の place を使う） */
export function walletLink(c: Col, kw: string): { href: string; place: string | null } {
  const key = WALLET_KEY[c.n];
  const w = key ? WALLETS[key] : undefined;
  if (w && w.asin && w.inStock !== false) return { href: `https://www.amazon.co.jp/dp/${w.asin}?tag=${AMZ_TAG}`, place: `wallet-${key}` };
  return { href: amz(kw), place: null };
}
