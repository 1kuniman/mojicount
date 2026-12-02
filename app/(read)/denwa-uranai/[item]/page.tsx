import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { D_CHECKED, D_ITEMS, D_PATH, D_PUBLISHED, dDoc, dPath } from "@/lib/denwa";
import { Aff, Body, Crumbs, FaqBlock, JsonLd, Orn } from "@/components/Parts";
import { YLink } from "@/components/Y2027";
import { DenwaCards } from "@/components/Denwa";
import { DenwaCalc } from "@/components/DenwaCalc";

export const dynamicParams = false;
export function generateStaticParams() {
  return D_ITEMS.filter((it) => dDoc(it.slug)).map((it) => ({ item: it.slug }));
}
const find = (slug: string) => {
  const it = D_ITEMS.find((x) => x.slug === slug);
  const d = it && dDoc(it.slug);
  return it && d ? { it, d } : null;
};

export function generateMetadata({ params }: { params: { item: string } }): Metadata {
  const f = find(params.item);
  if (!f) return {};
  const url = SITE_URL + dPath(f.it);
  return {
    title: { absolute: `${f.d.title}｜${SITE_NAME}` },
    description: f.d.description,
    alternates: { canonical: url },
    openGraph: { title: f.d.title, description: f.d.description, url, images: [{ url: "/og/default.jpg", width: 1200, height: 630 }] },
    twitter: { title: f.d.title, description: f.d.description, images: ["/og/default.jpg"] },
  };
}

export default function DenwaItem({ params }: { params: { item: string } }) {
  const f = find(params.item);
  if (!f) notFound();
  const { it, d } = f;
  const url = SITE_URL + dPath(it);
  return (
    <main className="sheet">
      <Crumbs trail={[{ name: "宵の書架", href: "/" }, { name: "はじめての電話占い", href: D_PATH }, { name: it.label }]} />
      <p className="kicker">相談の手引き</p>
      <h1>{d.h1}</h1>
      <Orn />
      <p className="badge"><span>情報の確認日：{D_CHECKED}</span></p>
      <p className="lead">{d.lead}</p>
      {it.slug === "ryokin" && <DenwaCalc />}
      <Body doc={d} />
      <Aff place="aff-guide" head="準備ができたら、話を聞いてもらう" note="ココナラ電話占いで、いま待機している占い師や料金を確かめられます。登録は無料です。" />
      <FaqBlock faq={d.faq} />
      <section className="shelf-h">
        <p className="chap">手引きの頁</p>
        <h2>ほかの頁を読む</h2>
        <DenwaCards current={it.slug} />
      </section>
      <YLink href={D_PATH} label="はじめての電話占い：使い方と料金の全体を読む" />
      <p className="note">この頁には広告が含まれます。料金や特典は{D_CHECKED}に確認したもので、変わることがあります。</p>
      <nav className="pn" aria-label="戻る"><Link href={D_PATH}>‹ はじめての電話占いへ戻る</Link></nav>
      <JsonLd
        data={{
          "@context": "https://schema.org",
          "@type": "Article",
          headline: d.h1,
          description: d.description,
          url,
          mainEntityOfPage: url,
          inLanguage: "ja",
          datePublished: D_PUBLISHED,
          dateModified: D_PUBLISHED,
          author: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/about/" },
          publisher: { "@type": "Organization", name: SITE_NAME, url: SITE_URL + "/" },
          isPartOf: { "@type": "CollectionPage", name: "はじめての電話占い", url: SITE_URL + D_PATH },
        }}
      />
    </main>
  );
}
