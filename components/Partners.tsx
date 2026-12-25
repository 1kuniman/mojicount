import { HOSHIYOMI, LARA, TOMORI, type Partner } from "@/lib/partners";
import { ALL_LCOLOR } from "@/lib/lcolor";

const Go = ({ p, place, program, children }: { p: Partner; place: string; program: string; children: React.ReactNode }) => (
  <>
    <a data-place={place} data-program={program} href={p.url} rel="nofollow sponsored noopener" referrerPolicy="no-referrer-when-downgrade" target="_blank">{children}&nbsp;›</a>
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
      <p className="mc-a"><Go p={LARA} place="lara-lcolor" program="lara">LARA Christieの公式サイトを見る</Go></p>
      <p className="mc-n">外部サイトに移動します。価格と在庫は移動先でご確認ください。</p>
    </aside>
  );
}

/** 2027年の天中殺の頁：算命学の鑑定書を、文章で読みたい人へ（place=aff-tenchu-tomori / aff-tenchu-hoshiyomi） */
export function SanmeiBooks() {
  const rows = [
    { p: TOMORI, place: "aff-tenchu-tomori", program: "tomori", name: "灯", what: "算命学×AIの本格鑑定書" },
    { p: HOSHIYOMI, place: "aff-tenchu-hoshiyomi", program: "hoshiyomi", name: "ほしよみ", what: "算命学×AIの個別鑑定書（月乃宵）" },
  ].filter((r) => r.p.url);
  if (!rows.length) return null;
  return (
    <aside className="midcta">
      <small className="pr">PR</small>
      <p className="mc-q">話すより、文章で読みたい人へ</p>
      <p className="mc-n">算命学の読みを、鑑定書で受けとる方法もあります。AIを使った鑑定と案内されているもので、占い師と電話で話すサービスではありません。</p>
      {rows.map((r) => (
        <div key={r.place} className="mc-row">
          <p className="mc-n"><b>{r.name}</b>：{r.what}。{r.p.price}。</p>
          <p className="mc-a"><Go p={r.p} place={r.place} program={r.program}>{r.name}の鑑定書を見る</Go></p>
        </div>
      ))}
      <p className="mc-n">LINEの登録で届く無料の鑑定書とは別の、有料の鑑定書です。料金は{rows[0].p.checked}に公式の表示で確認しました。公式の頁では、内容は娯楽の範囲で楽しむものと案内されています。外部サイトに移動します。18歳未満の方は対象外です。</p>
    </aside>
  );
}
