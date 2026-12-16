import { DESTINY, VERNI } from "@/lib/site";

/* 手引きの「ほかの電話占い」：ヴェルニを主、デスティニーを従に並べる。
   どちらも登録そのものを目的にせず、「聞きたいことを決めて、実際に話す」流れで書く（A8の否認条件・禁止事項による） */
export function DenwaAlt() {
  return (
    <section className="dalt" id="hikaku">
      <small className="pr">PR</small>
      <p className="chap">ほかの電話占い</p>
      <h2>料金と、はじめの試し方で選ぶ</h2>
      <p>
        電話占いのサービスは、料金の決まり方や、はじめての人向けの用意がそれぞれ違います。聞きたいことと、使える予算に合うところを選んでください。
      </p>

      {VERNI.url && (
        <div className="dalt-c1" data-place="aff-guide-verni" id="verni">
          <p className="dalt-t">電話占いヴェルニ</p>
          <ul>
            <li>鑑定料は占い師ごとに決まっていて、1分180円〜600円（税込）の間で選べる</li>
            <li>通話料は無料（フリーダイヤル）</li>
            <li>メールでの相談もある（1件2,400円〜）</li>
          </ul>
          <p className="dalt-p">
            はじめての人への特典：ヴェルニの広告の紹介文では、新規会員登録で<b>4,000円分の無料ポイント</b>がもらえると案内されています。移動先のページでは「新規登録特典有」と表示されています（金額は登録の画面で確かめてください）。
          </p>
          <p className="dalt-u">
            ポイントは、聞きたいことを一つに決めてから使うのがおすすめです。たとえば4,000円分を鑑定料に使えるなら、1分180円の占い師で約22分、1分600円の占い師で約6分が目安になります。はじめは料金の低めの占い師を選び、話しやすさを確かめてから続けるかどうかを決めると、予算を立てやすくなります。
          </p>
          <a href={VERNI.url} rel="sponsored noopener" target="_blank">{VERNI.label}</a>
          <img className="px" src={VERNI.pixel} width={1} height={1} alt="" />
          <p className="dalt-d">料金と通話料は{VERNI.checked}に公式の料金案内で確認したものです。18歳未満の方は登録の対象外です（広告主の条件）。</p>
        </div>
      )}

      {DESTINY.url && (
        <div className="dalt-c2" data-place="aff-guide-destiny" id="destiny">
          <p className="dalt-t">電話占いデスティニー</p>
          <ul>
            <li>電話占い10分無料（受付中と表示）</li>
            <li>初回最大2,450円分の無料お試し</li>
            <li>料金は電話1分189円（税込）〜・チャット1分159円（税込）〜。通話料は無料</li>
          </ul>
          <p className="dalt-u">まず10分ほど短く話して、相性を確かめてから決めたい人に向いています。</p>
          <a href={DESTINY.url} rel="sponsored noopener" target="_blank">{DESTINY.label}</a>
          <img className="px" src={DESTINY.pixel} width={1} height={1} alt="" />
          <p className="dalt-d">特典と料金は{DESTINY.checked}に移動先のページで確認したものです。</p>
        </div>
      )}

      <p className="dalt-n">
        ココナラは、3,000円分のクーポンを使って一人とじっくり話したい人に。どのサービスも、特典や料金は変わることがあるので、申し込む前に移動先の表示を確かめてください。
      </p>
    </section>
  );
}
