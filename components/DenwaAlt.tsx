import { DESTINY } from "@/lib/site";

/** 手引きの中の、ココナラ以外の選択肢。登録そのものではなく「短く試してから決めたい人」に向けて置く */
export function DenwaAlt() {
  if (!DESTINY.url) return null;
  return (
    <section className="dalt" data-place="aff-guide-destiny" id="destiny">
      <small className="pr">PR</small>
      <p className="chap">ほかの選択肢</p>
      <h2>まず短く話して、相性を確かめたい人へ</h2>
      <p>
        はじめての電話占いで、いきなり長く話すのは不安だという人もいます。そんなときは、無料のお試し分がある電話占いで、短い時間だけ話してみてから、続けるかどうかを決める方法もあります。
      </p>
      <dl>
        <dt>電話占いデスティニー</dt>
        <dd>電話占い10分無料（受付中と表示）</dd>
        <dd>初回最大2,450円分の無料お試し</dd>
        <dd>料金は電話1分189円（税込）〜・チャット1分159円（税込）〜。通話料は無料</dd>
      </dl>
      <p className="dalt-n">
        ココナラは、3,000円分のクーポンを使って一人とじっくり話したい人に。デスティニーは、お試し分で短く話してみたい人に向いています。お試し分は、聞きたいことを一つ決めてから使うのがおすすめです。
      </p>
      <a href={DESTINY.url} rel="sponsored noopener" target="_blank">{DESTINY.label}</a>
      <img className="px" src={DESTINY.pixel} width={1} height={1} alt="" />
      <p className="dalt-c">特典と料金は{DESTINY.checked}に移動先のページで確認したものです。内容は変わることがあります。</p>
    </section>
  );
}
