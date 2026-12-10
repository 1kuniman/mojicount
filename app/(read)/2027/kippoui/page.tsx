import type { Metadata } from "next";
import doc from "@/content/y2027-kippoui.json";
import type { Doc } from "@/lib/books";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Y_PATH } from "@/lib/y2027";
import { ALL_KIPPO, KP_PATH, KP_PUBLISHED } from "@/lib/kippo";
import { Aff, Body, Crumbs, FaqBlock, JsonLd, Orn } from "@/components/Parts";
import { YLink, YSecs } from "@/components/Y2027";
import { KippoBoard, KippoTable } from "@/components/Kippo";
import { KippoMine } from "@/components/KippoMine";

const d = (doc as unknown as { hub: Doc }).hub;
const url = SITE_URL + KP_PATH;
export const metadata: Metadata = {
  title: { absolute: `${d.title}｜${SITE_NAME}` },
  description: d.description,
  alternates: { canonical: url },
  openGraph: { title: d.title, description: d.description, url, images: [{ url: "/og/default.jpg", width: 1200, height: 630 }] },
  twitter: { title: d.title, description: d.description, images: ["/og/default.jpg"] },
};

export default function KippoPage() {
  const rows = ALL_KIPPO().map((k) => ({ star: k.star, name: k.name, kichi: k.kichi, hiwa: k.hiwa, kyo: k.kyo.map((x) => ({ d: x.d })) }));
  return (
    <main className="sheet">
      <Crumbs trail={[{ name: "宵の書架", href: "/" }, { name: "2027年の運勢", href: Y_PATH }, { name: "2027年の吉方位と恵方" }]} />
      <p className="kicker">2027年の運勢</p>
      <h1>{d.h1}</h1>
      <Orn />
      <p className="lead">{d.lead}</p>
      <KippoMine rows={rows} />
      <section className="ehou">
        <p className="chap">2027年の恵方</p>
        <p className="ehou-d">北北西やや北<small>（345度）</small></p>
        <p className="ehou-s">節分は2月3日（水）。恵方巻は、この方角を向いて。</p>
      </section>
      <KippoBoard />
      <KippoTable />
      <Aff place="aff-kippo" head="引っ越しや転職の方位と時期を、じかにみてもらうなら" note="年と月の方位を重ねて、あなたにとっての動きどきを、九星気学を使う占い師に生年月日からじかに読んでもらうこともできます。" />
      <Body doc={d} />
      <FaqBlock faq={d.faq} />
      <YLink href="/2027/kichijitsu/" label="日取りは2027年の吉日カレンダーで：天赦日・一粒万倍日" />
      <YLink href="/2027/ranking/" label="2027年の運勢ランキング：九星・12星座・干支の順位" />
      <section className="shelf-h">
        <p className="chap">2027年の運勢</p>
        <h2>占いごとに一年を読む</h2>
        <YSecs except="kippoui" />
      </section>
      <p className="note">吉方位は、九星気学の一般的な考え方で計算した目安です。流派によって見方が異なることがあります。</p>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: d.h1,
          description: d.description,
          url,
          mainEntityOfPage: url,
          inLanguage: "ja",
          datePublished: KP_PUBLISHED,
          dateModified: KP_PUBLISHED,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/about/" },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" },
        }}
      />
    </main>
  );
}
