import type { Metadata } from "next";
import Link from "next/link";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { Crumbs, FaqBlock, JsonLd, Orn } from "@/components/Parts";
import { YLink } from "@/components/Y2027";
import { Counter } from "@/components/Tools";

const url = SITE_URL + "/count/";
const title = "文字数カウント｜空白抜き・原稿用紙・SNSの上限まで";
const description = "貼り付けるだけで、文字数（空白込み・空白抜き）、行数、原稿用紙の枚数、読む時間、文字の種類、バイト数、SNSの文字数の上限までまとめて確かめられる無料の道具です。入力した文章は送信されません。";
export const metadata: Metadata = {
  title: { absolute: `${title}｜${SITE_NAME}` },
  description,
  alternates: { canonical: url },
  openGraph: { title, description, url, images: [{ url: "/og/default.jpg", width: 1200, height: 630 }] },
};
const FAQ = [
  { q: "入力した文章は、どこかに送られますか", a: "送られません。数える処理はすべて、お使いのブラウザの中で行っています。" },
  { q: "空白込みと空白抜きは、どうちがいますか", a: "空白込みは、スペースと改行も含めた数です。空白抜きは、スペースを除いた数です。「空白・改行抜き」は、本文の文字だけの数です。" },
  { q: "原稿用紙の枚数は、どう数えていますか", a: "400字詰めの原稿用紙として、空白と改行を除いた文字数を400で割っています。改行や段落の分は含まないので、目安として使ってください。" },
  { q: "Xの文字数は、どう数えていますか", a: "半角を1、全角を2として数えた概算です。Xの上限（半角280）に対する残りを表示します。URLの数え方などは実際と異なる場合があります。" },
];
export default function CountPage() {
  return (
    <main className="sheet">
      <Crumbs trail={[{ name: "宵の書架", href: "/" }, { name: "文字数カウント" }]} />
      <p className="kicker">書架の道具</p>
      <h1>文字数カウント</h1>
      <Orn />
      <p className="lead">文章を貼り付けると、文字数と行数、原稿用紙の枚数、読むのにかかる時間がすぐにわかります。レポートの字数、SNSの投稿、手紙の下書きに。入力した文章は、このブラウザの外には送られません。</p>
      <Counter />
      <section className="tl-text">
        <h2>使いかた</h2>
        <ol>
          <li>上の欄に、文章を貼り付けるか、直接入力します。</li>
          <li>文字数・行数・原稿用紙の枚数などが、入力と同時に変わります。</li>
          <li>「目標の字数」に数字を入れると、あと何字か、何字オーバーかが出ます。</li>
        </ol>
        <h2>こんなときに</h2>
        <ul>
          <li>レポートや作文の「800字以上」「2000字以内」を確かめる</li>
          <li>SNSに投稿する前に、文字数の上限を確かめる</li>
          <li>原稿用紙何枚分かを、先に見積もる</li>
        </ul>
      </section>
      <aside className="tl-bridge">
        <p className="chap">書架からのおまけ</p>
        <p>名前の文字にも、数が宿るといわれます。ふたりの名前から相性の数を出す<Link href="/aisho/">縁の書</Link>や、生年月日から本質の数を読む<Link href="/lifepath/">数の書</Link>もどうぞ。</p>
      </aside>
      <YLink href="/2027/" label="生年月日から、あなたの2027年の運勢を読む" />
      <FaqBlock faq={FAQ} />
      <JsonLd data={{ "@context": "https://schema.org", "@type": "WebApplication", name: "文字数カウント", url, applicationCategory: "UtilitiesApplication", operatingSystem: "Any", offers: { "@type": "Offer", price: "0", priceCurrency: "JPY" }, inLanguage: "ja", publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" } }} />
    </main>
  );
}
