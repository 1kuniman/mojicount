import type { Metadata } from "next";
import doc from "@/content/y2027-yakudoshi.json";
import type { Doc } from "@/lib/books";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Y_PATH } from "@/lib/y2027";
import { YK_PATH, YK_PUBLISHED } from "@/lib/yaku";
import { Aff, Body, Crumbs, FaqBlock, JsonLd, Orn } from "@/components/Parts";
import { YLink, YSecs } from "@/components/Y2027";
import { HappoBox, YakuItems, YakuTables } from "@/components/Yaku";
import { YakuCalc } from "@/components/YakuCalc";

const d = (doc as unknown as { hub: Doc }).hub;
const url = SITE_URL + YK_PATH;
export const metadata: Metadata = {
  title: { absolute: `${d.title}｜${SITE_NAME}` },
  description: d.description,
  alternates: { canonical: url },
  openGraph: { title: d.title, description: d.description, url, images: [{ url: "/og/default.jpg", width: 1200, height: 630 }] },
  twitter: { title: d.title, description: d.description, images: ["/og/default.jpg"] },
};

export default function YakuPage() {
  return (
    <main className="sheet">
      <Crumbs trail={[{ name: "宵の書架", href: "/" }, { name: "2027年の運勢", href: Y_PATH }, { name: "2027年の厄年早見表" }]} />
      <p className="kicker">2027年の運勢</p>
      <h1>{d.h1}</h1>
      <Orn />
      <p className="lead">{d.lead}</p>
      <YakuCalc />
      <section className="ehou">
        <p className="chap">2027年の厄払い</p>
        <p className="ehou-d">元日〜2月3日<small>（節分）</small></p>
        <p className="ehou-s">ならわしの目安。いまは一年じゅう受け付ける寺社がほとんどです。</p>
      </section>
      <YakuTables />
      <Aff place="aff-yaku" head="厄年の一年を、ひとりで抱えこまないで" note="仕事や結婚、引っ越しなど、厄年に動いてよいか迷うことは、占い師に生年月日からじかにみてもらうこともできます。" />
      <HappoBox />
      <Body doc={d} />
      <YakuItems />
      <FaqBlock faq={d.faq} />
      <YLink href="/2027/kichijitsu/" label="厄払いの日取りは2027年の吉日カレンダーで：天赦日・一粒万倍日" />
      <YLink href="/2027/lucky-color/" label="2027年のラッキーカラー：本命星ごとの色と財布の色" />
      <YLink href="/2027/tenchusatsu/" label="2027年の天中殺：午未天中殺の二年目。生年月日で調べる" />
      <section className="shelf-h">
        <p className="chap">2027年の運勢</p>
        <h2>占いごとに一年を読む</h2>
        <YSecs except="yakudoshi" />
      </section>
      <p className="note">厄年は、神社本庁の考え方にならった一般的な年齢です。地域や寺社によって異なることがあります。</p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: d.h1,
          description: d.description,
          url,
          mainEntityOfPage: url,
          inLanguage: "ja",
          datePublished: YK_PUBLISHED,
          dateModified: YK_PUBLISHED,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/about/" },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" },
        }}
      />
    </main>
  );
}
