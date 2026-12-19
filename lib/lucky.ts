import L from "@/content/lucky.json";

export type Lucky = { n: string; kw: string; why: string; url?: string; place?: string };

export const AMZ_TAG = L.tag;
export const amz = (kw: string) => `https://www.amazon.co.jp/s?k=${encodeURIComponent(kw)}&tag=${L.tag}`;
