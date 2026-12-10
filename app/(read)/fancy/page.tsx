import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Crumbs, FaqBlock, JsonLd, Orn } from "@/components/Parts";
import { YLink } from "@/components/Y2027";
import { Fancy } from "@/components/Tools";

const url = SITE_URL + "/fancy/";
const title = "おしゃれ文字・フォント変換｜SNSにコピペできる装飾文字と星座記号";
const description = "英数字を、筆記体・袋文字・丸囲み・ひげ文字など13種類の装飾文字に変換して、そのままコピーできる無料の道具です。日本語に使える囲みやかざり枠、12星座の記号もあります。";
export const metadata: Metadata = {
  title: { absolute: `${title}｜${SITE_NAME}` },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [{ url: "/og/default.jpg", width: 1200, height: 630 }] },
};
const FAQ = [
  { q: "ひらがなや漢字も変換できますか", a: "装飾文字に変わるのは英数字だけです。日本語には、下の「囲みとかざり枠」を使ってください。" },
  { q: "どこにでも貼り付けられますか", a: "画像ではなく文字なので、多くのSNSやアプリに貼り付けられます。ただし、端末やアプリによっては一部の文字が表示されないことがあります。" },
  { q: "入力した文字は、どこかに送られますか", a: "送られません。変換はすべて、お使いのブラウザの中で行っています。" },
];
export default function FancyPage() {
  return (
    <main className="sheet">
      <Crumbs trail={[{ name: "宵の書架", href: "/" }, { name: "おしゃれ文字変換" }]} />
      <p className="kicker">書架の道具</p>
      <h1>おしゃれ文字・フォント変換</h1>
      <Orn />
      <p className="lead">英数字を、筆記体や袋文字、丸囲みなどの装飾文字に変えて、そのままコピーできます。SNSのプロフィールや投稿、名前の飾りに。日本語に使える囲みと、12星座の記号もそろえました。</p>
      <Fancy />
      <section className="tl-text">
        <h2>しくみ</h2>
        <p>これは画像ではなく、文字そのものを置き換えています。文字コードの中には、数式で使う筆記体や丸で囲んだ英数字など、見た目のちがう文字が用意されています。それに置き換えているので、コピーしてどこにでも貼り付けられます。</p>
      </section>
      <aside className="tl-bridge">
        <p className="chap">書架からのおまけ</p>
        <p>自分の星座の記号を添えたら、その星座の性格や、2027年の運勢も読んでみませんか。<Link href="/seiza/">星の書</Link>では12星座の性格を、<Link href="/2027/seiza/">2027年の星占い</Link>では一年の流れを読めます。</p>
      </aside>
      <YLink href="/2027/ranking/" label="2027年の運勢ランキング：あなたの星座は何位？" />
      <FaqBlock faq={FAQ} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: "おしゃれ文字・フォント変換", url, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "JPY" }, inLanguage: "ja", publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" } }} />
    </main>
  );
}
