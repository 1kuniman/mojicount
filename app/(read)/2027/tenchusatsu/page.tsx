import type { Metadata } from "next";
import doc from "@/content/y2027-tenchu.json";
import type { Doc } from "@/lib/books";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Y_PATH } from "@/lib/y2027";
import { TC_PATH, TC_PUBLISHED } from "@/lib/tenchu";
import { Aff, Body, Crumbs, FaqBlock, JsonLd, Orn } from "@/components/Parts";
import { YLink, YSecs } from "@/components/Y2027";
import { TcTable } from "@/components/Tenchu";
import { TenchuCalc } from "@/components/TenchuCalc";
import { SanmeiBooks } from "@/components/Partners";

const d = (doc as unknown as { hub: Doc }).hub;
const url = SITE_URL + TC_PATH;
export const metadata: Metadata = {
  title: { absolute: `${d.title}｜${SITE_NAME}` },
  description: d.description,
  alternates: { canonical: url },
  openGraph: { title: d.title, description: d.description, url, images: [{ url: "/og/default.jpg", width: 1200, height: 630 }] },
  twitter: { title: d.title, description: d.description, images: ["/og/default.jpg"] },
};

export default function TenchuPage() {
  return (
    <main className="sheet">
      <Crumbs trail={[{ name: "宵の書架", href: "/" }, { name: "2027年の運勢", href: Y_PATH }, { name: "2027年の天中殺" }]} />
      <p className="kicker">2027年の運勢</p>
      <h1>{d.h1}</h1>
      <Orn />
      <p className="lead">{d.lead}</p>
      <TenchuCalc />
      <section className="ehou">
        <p className="chap">2027年に天中殺の人</p>
        <p className="ehou-d">午未天中殺<small>（二年目）</small></p>
        <p className="ehou-s">2026年2月4日〜2028年2月3日。2028年の節分で明けます。</p>
      </section>
      <TcTable />
      <Aff place="aff-tenchu" head="天中殺の年に動くか、ひとりで迷ったら" note="結婚や転職、引っ越しを天中殺に決めてよいかは、算命学を使う占い師に生年月日からじかにみてもらうこともできます。" />
      <Body doc={d} />
      <SanmeiBooks />
      <FaqBlock faq={d.faq} />
      <YLink href="/2027/yakudoshi/" label="2027年の厄年早見表と八方塞がりの生まれ年" />
      <YLink href="/2027/kichijitsu/" label="天中殺の時期に動くなら、日取りは2027年の吉日カレンダーで" />
      <section className="shelf-h">
        <p className="chap">2027年の運勢</p>
        <h2>占いごとに一年を読む</h2>
        <YSecs except="tenchusatsu" />
      </section>
      <p className="note">天中殺は算命学の考え方によるもので、流派によって見方が異なることがあります。日の干支は日付で数えています。</p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: d.h1,
          description: d.description,
          url,
          mainEntityOfPage: url,
          inLanguage: "ja",
          datePublished: TC_PUBLISHED,
          dateModified: TC_PUBLISHED,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/about/" },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" },
        }}
      />
    </main>
  );
}
