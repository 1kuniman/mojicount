import { LARA, TOMORI, type Partner } from "@/lib/partners";
import { ALL_LCOLOR } from "@/lib/lcolor";

const Go = ({ p, place, program }: { p: Partner; place: string; program: string }) => (
  <>
    <a data-place={place} data-program={program} href={p.url} rel="nofollow sponsored noopener" referrerPolicy="no-referrer-when-downgrade" target="_blank">{p.label}&nbsp;›</a>
    {p.pixel && <img className="px" src={p.pixel} width={1} height={1} alt="" />}
  </>
);

/** 2027年のラッキーカラーの頁：主の色に白か黒が入る本命星の人へ（place=lara-lcolor） */
export function LaraColor() {
  if (!LARA.url) return null;
  const stars = ALL_LCOLOR().filter((k) => k.main.some((c) => c.n === "白" || c.n === "黒")).map((k) => k.name);
  return (
    <aside className="midcta">
      <small className="pr">PR</small>
      <p className="mc-q">財布のほかに、色をもう一つ</p>
      <p className="mc-n">{stars.join("・")}の2027年の主の色には、白か黒が入ります。財布を替える予定がなければ、身につける小さなものに色を置く方法もあります。LARA Christie（ララクリスティー）には、白と黒で組になったペアのアクセサリーがあります。</p>
      <p className="mc-a"><Go p={LARA} place="lara-lcolor" program="lara" /></p>
      <p className="mc-n">外部サイトに移動します。価格と在庫は移動先でご確認ください。</p>
    </aside>
  );
}

/** 2027年の天中殺の頁：算命学の鑑定書を、文章で読みたい人へ（place=aff-tenchu-tomori） */
export function TomoriBook() {
  if (!TOMORI.url) return null;
  return (
    <aside className="midcta">
      <small className="pr">PR</small>
      <p className="mc-q">話すより、文章で読みたい人へ</p>
      <p className="mc-n">算命学の読みを、鑑定書で受けとる方法もあります。灯の本格鑑定書は{TOMORI.price}。AIを使った鑑定と案内されているもので、占い師と電話で話すサービスではありません。</p>
      <p className="mc-a"><Go p={TOMORI} place="aff-tenchu-tomori" program="tomori" /></p>
      <p className="mc-n">LINEの登録で届く無料の鑑定書とは別の、有料の鑑定書です。料金は{TOMORI.checked}に公式の表示で確認しました。公式の頁では、内容は娯楽の範囲で楽しむものと案内されています。外部サイトに移動します。18歳未満の方は対象外です。</p>
    </aside>
  );
}
