import type { Metadata } from "next";
import { SITE_NAME, SITE_URL } from "@/lib/site";
import { D_CHECKED, D_PATH, D_PUBLISHED, dHub } from "@/lib/denwa";
import { Aff, Body, Crumbs, FaqBlock, JsonLd, Orn } from "@/components/Parts";
import { DenwaCards } from "@/components/Denwa";
import { DenwaCalc } from "@/components/DenwaCalc";
import { DenwaAlt } from "@/components/DenwaAlt";
import { DenwaSummary } from "@/components/Mid";
import { DiagMini } from "@/components/DiagMini";
import { Scenes } from "@/components/Scenes";

const d = dHub();
const url = SITE_URL + D_PATH;
export const metadata: Metadata = {
  title: { absolute: `${d.title}｜${SITE_NAME}` },
  description: d.description,
  alternates: { canonical: url },
  openGraph: { title: d.title, description: d.description, url, images: [{ url: "/og/default.jpg", width: 1200, height: 630 }] },
  twitter: { title: d.title, description: d.description, images: ["/og/default.jpg"] },
};

export default function DenwaHub() {
  return (
    <main className="sheet">
      <Crumbs trail={[{ name: "宵の書架", href: "/" }, { name: "はじめての電話占い" }]} />
      <p className="kicker">相談の手引き</p>
      <h1>{d.h1}</h1>
      <Orn />
      <p className="badge"><span>情報の確認日：{D_CHECKED}</span></p>
      <p className="lead">{d.lead}</p>
      <DenwaSummary />
      <DiagMini />
      <Scenes />
      <Aff place="aff-guide-top" head="ココナラ電話占いを見てみる" note="料金や待機中の占い師は、ココナラのページで確かめられます。登録は無料です。" />
      <section className="shelf-h" style={{ marginTop: 28 }}>
        <p className="chap">手引きの頁</p>
        <h2>知りたいことから読む</h2>
        <DenwaCards />
      </section>
      <DenwaAlt />
      <Body doc={d} />
      <DenwaCalc />
      <Aff place="aff-guide" head="準備ができたら、話を聞いてもらう" note="聞きたいことをメモにまとめたら、ココナラ電話占いで、いま待機している占い師を探してみてください。" />
      <FaqBlock faq={d.faq} />
      <p className="note">この頁には広告が含まれます。料金や特典は{D_CHECKED}に確認したもので、変わることがあります。</p>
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
        }}
      />
    </main>
  );
}
