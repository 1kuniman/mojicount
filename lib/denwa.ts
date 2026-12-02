import doc from "@/content/denwa.json";
import type { Doc } from "@/lib/books";

/* 電話占いの案内（/denwa-uranai/ 以下）。本文は scripts/gen-denwa.py で作る */
export const D_PATH = "/denwa-uranai/";
export const D_PUBLISHED = "2026-12-02";
export const D_CHECKED = "2026年12月2日";
export type DItem = { slug: string; label: string; sub: string; mark: string };
export const D_ITEMS: DItem[] = [
  { slug: "ryokin", label: "料金の目安と使いすぎないこつ", sub: "計算のしかた・早見表", mark: "料" },
  { slug: "erabikata", label: "占い師の選び方", sub: "はじめてでも迷わない見方", mark: "選" },
  { slug: "junbi", label: "相談の準備", sub: "質問の作り方とメモのひな形", mark: "備" },
];
const C = doc as unknown as { hub: Doc; items: Record<string, Doc> };
export const dHub = () => C.hub;
export const dDoc = (slug: string) => C.items[slug];
export const dPath = (it: DItem) => `${D_PATH}${it.slug}/`;
