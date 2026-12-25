import type { Metadata } from "next";
import doc from "@/content/y2027-lcolor.json";
import type { Doc } from "@/lib/books";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Y_PATH } from "@/lib/y2027";
import { ALL_LCOLOR, LC_PATH, LC_PUBLISHED } from "@/lib/lcolor";
import { Aff, Body, Crumbs, FaqBlock, JsonLd, Orn } from "@/components/Parts";
import { YLink, YSecs } from "@/components/Y2027";
import { LcTable, YearColors } from "@/components/LColor";
import { LcMine } from "@/components/LcMine";
import { LaraColor } from "@/components/Partners";

const d = (doc as unknown as { hub: Doc }).hub;
const url = SITE_URL + LC_PATH;
export const metadata: Metadata = {
  title: { absolute: `${d.title}｜${SITE_NAME}` },
  description: d.description,
  alternates: { canonical: url },
  openGraph: { title: d.title, description: d.description, url, images: [{ url: "/og/default.jpg", width: 1200, height: 630 }] },
  twitter: { title: d.title, description: d.description, images: ["/og/default.jpg"] },
};

export default function LColorPage() {
  return (
    <main className="sheet">
      <Crumbs trail={[{ name: "宵の書架", href: "/" }, { name: "2027年の運勢", href: Y_PATH }, { name: "2027年のラッキーカラー" }]} />
      <p className="kicker">2027年の運勢</p>
      <h1>{d.h1}</h1>
      <Orn />
      <p className="lead">{d.lead}</p>
      <LcMine rows={ALL_LCOLOR()} />
      <YearColors />
      <LcTable />
      <YLink href="/2027/kichijitsu/saifu/" label="財布を買う日・使い始める日：2027年の春財布と吉日" />
      <Aff place="aff-lcolor" head="2027年の金運を、じかにみてもらうなら" note="お金の流れや、仕事の変えどきは、九星気学を使う占い師に生年月日からじかに読んでもらうこともできます。" />
      <Body doc={d} />
      <LaraColor />
      <FaqBlock faq={d.faq} />
      <YLink href="/2027/kippoui/" label="2027年の吉方位と恵方：本命星ごとの早見表" />
      <YLink href="/2027/yakudoshi/" label="2027年の厄年早見表：男女別の前厄・本厄・後厄" />
      <section className="shelf-h">
        <p className="chap">2027年の運勢</p>
        <h2>占いごとに一年を読む</h2>
        <YSecs except="lucky-color" />
      </section>
      <p className="note">ラッキーカラーは、九星気学の宮の色と五行の相生から出した目安です。流派によって見方が異なることがあります。</p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: d.h1,
          description: d.description,
          url,
          mainEntityOfPage: url,
          inLanguage: "ja",
          datePublished: LC_PUBLISHED,
          dateModified: LC_PUBLISHED,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/about/" },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" },
        }}
      />
    </main>
  );
}
