import type { Metadata } from "next";
import doc from "@/content/y2027-ranking.json";
import type { Doc } from "@/lib/books";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Y_PATH } from "@/lib/y2027";
import { R_PATH, R_PUBLISHED, rankings } from "@/lib/rank2027";
import { Aff, AffTop, Body, Crumbs, FaqBlock, JsonLd, Orn } from "@/components/Parts";
import { YLink, YSecs } from "@/components/Y2027";
import { RankTables } from "@/components/Rank";
import { RankMine } from "@/components/RankMine";

const d = (doc as unknown as { hub: Doc }).hub;
const url = SITE_URL + R_PATH;
export const metadata: Metadata = {
  title: { absolute: `${d.title}｜${SITE_NAME}` },
  description: d.description,
  alternates: { canonical: url },
  openGraph: { title: d.title, description: d.description, url, images: [{ url: "/og/default.jpg", width: 1200, height: 630 }] },
  twitter: { title: d.title, description: d.description, images: ["/og/default.jpg"] },
};

export default function RankPage() {
  const R = rankings();
  const rows = Object.fromEntries(Object.entries(R).map(([id, xs]) => [id, xs.map((x) => ({ k: x.k, rank: x.rank, tie: x.tie, name: x.name }))]));
  return (
    <main className="sheet">
      <Crumbs trail={[{ name: "宵の書架", href: "/" }, { name: "2027年の運勢", href: Y_PATH }, { name: "2027年の運勢ランキング" }]} />
      <p className="kicker">2027年の運勢</p>
      <h1>{d.h1}</h1>
      <Orn />
      <p className="lead">{d.lead}</p>
      <RankMine rows={rows} />
      <AffTop place="aff-rank-top" head="順位だけでは決められないことを、生年月日からじかにみてもらう" />
      <nav className="rank-nav" aria-label="ランキングの種類">
        <a href="#kyusei">九星</a>
        <a href="#seiza">12星座</a>
        <a href="#eto">干支</a>
      </nav>
      <RankTables />
      <Aff place="aff-rank" head="順位が気になったら、じかにみてもらう" note="ランキングは生まれ年や誕生日だけで並べた目安です。あなた自身の生年月日から、2027年の動きどきを占い師にじかに読んでもらうこともできます。" />
      <Body doc={d} />
      <FaqBlock faq={d.faq} />
      <YLink href="/2027/kichijitsu/" label="2027年の吉日カレンダー：天赦日・一粒万倍日を見る" />
      <section className="shelf-h">
        <p className="chap">2027年の運勢</p>
        <h2>占いごとに一年を読む</h2>
        <YSecs except="ranking" />
      </section>
      <p className="note">順位は、宵の書架の読みかたに決まった規則をあてはめたものです。規則は本文で公開しています。</p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: d.h1,
          description: d.description,
          url,
          mainEntityOfPage: url,
          inLanguage: "ja",
          datePublished: R_PUBLISHED,
          dateModified: R_PUBLISHED,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/about/" },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" },
        }}
      />
    </main>
  );
}
