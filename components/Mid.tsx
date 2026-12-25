import Link from "next/link";
import { AFF, VERNI } from "@/lib/site";
import { D_PATH } from "@/lib/denwa";

/* P1（2026-12-19）：本文の途中に置く、小さな案内。
   - 広告ばかりに見せないため、大きな箱にせず2〜3行に抑える
   - 料金の例は /denwa-uranai/ryokin/ の早見表と同じ計算だけ（1分200円なら15分3,000円、ヴェルニは1分180〜600円なので15分2,700〜9,000円）
   - 内部リンクは data-track="guide" を付け、GA4 の guide_click で数える（aff_click には入れない） */

const VERNI_15 = "ヴェルニの鑑定料は占い師ごとに1分180〜600円（税込）なので、15分なら2,700〜9,000円です。";
const PX = ({ src }: { src: string }) => <img className="px" src={src} width={1} height={1} alt="" />;

/** 2027年の項目頁：決断の章の直後（星座はFAQの直前）。
    「この頁が何から読んでいて、何が入っていないか」を示して、相談で足せることを伝える（2026-12-26、aff-2027-mid から差し替え） */
const BASIS = {
  kyusei: { from: "生まれ年から出した本命星", not: "生まれた月日、いまの職場の条件、相手との事情", ask: "この年に決めるなら、先に何を確かめておくとよいか" },
  seiza: { from: "生まれた月日から出した星座", not: "生まれた年と時刻、いまの仕事、相手との事情", ask: "自分から動くなら、いつごろ、どんな形がよいか" },
  eto: { from: "生まれ年の干支", not: "生まれた月日、いまの職場の条件、相手との事情", ask: "いまの職場に残るなら何を整え、動くなら何月ごろがよいか" },
} as const;
export function WhyCta2027({ name, sec }: { name: string; sec: keyof typeof BASIS }) {
  if (!VERNI.url) return null;
  const b = BASIS[sec];
  return (
    <aside className="midcta">
      <small className="pr">PR</small>
      <p className="mc-q">この頁の読みは、{name}の人に共通の内容です。</p>
      <p className="mc-n">読むもとにしたのは、{b.from}だけ。{b.not}は入っていません。占い師に相談するなら、そこを伝えて「{b.ask}」と聞けます。</p>
      <p className="mc-a">
        <a data-place="why-2027-verni" href={VERNI.url} rel="sponsored noopener" target="_blank">自分の事情を伝えて、電話占いヴェルニで聞く&nbsp;›</a>
        <PX src={VERNI.pixel} />
      </p>
      <p className="mc-n">{VERNI_15}18歳未満の方は対象外です。</p>
      <p className="mc-s">
        <Link data-place="why-2027-guide" data-track="guide" href={`${D_PATH}junbi/`}>聞きたいことをメモにしてから決める&nbsp;›</Link>
        <Link data-place="why-2027-guide" data-track="guide" href={D_PATH}>料金と選び方を先に読む&nbsp;›</Link>
      </p>
    </aside>
  );
}

/** 手引き配下の頁：早見表・選び方の要点・ひな形の直後 */
export function GuideMid({ place, q, next }: { place: string; q: string; next: { href: string; label: string } }) {
  if (!VERNI.url) return null;
  return (
    <aside className="midcta" data-place={place}>
      <small className="pr">PR</small>
      <p className="mc-q">{q}</p>
      <p className="mc-a">
        <a href={VERNI.url} rel="sponsored noopener" target="_blank">電話占いヴェルニで、占い師を探す&nbsp;›</a>
        <PX src={VERNI.pixel} />
      </p>
      <p className="mc-n">早見表と同じ計算で、1分200円の占い師なら15分で3,000円。{VERNI_15}18歳未満の方は対象外です。</p>
      <p className="mc-s">
        <Link data-track="guide" href={next.href}>{next.label}&nbsp;›</Link>
      </p>
    </aside>
  );
}

/** 手引きのトップ：リードの直後に置く、選び方の要約 */
export function DenwaSummary() {
  const rows = [
    {
      place: "aff-guide-summary-verni",
      url: VERNI.url,
      px: VERNI.pixel,
      when: "占い師ごとの料金から、予算に合わせて選びたい",
      why: "電話占いヴェルニ：鑑定料は占い師ごとに1分180〜600円（税込）、通話料は無料。",
      not: "文字で落ち着いて相談したいなら、3つめのメールのほうが合います。",
      btn: "ヴェルニで占い師を探す",
    },
    {
      place: "aff-guide-summary-coconala",
      url: AFF.url,
      px: AFF.pixel,
      when: "はじめての一回を、クーポンを使って話したい",
      why: "ココナラ電話占い：新規登録で3,000円分の無料クーポン（移動先の表示を2026年12月15日に確認）。",
      not: "電話そのものに気が重いなら、メールから始める方法もあります。",
      btn: "ココナラ電話占いを見る",
    },
    {
      place: "aff-guide-summary-mail",
      url: AFF.sub.url,
      px: AFF.sub.pixel,
      when: "電話は緊張する。文字で整理して相談したい",
      why: "ココナラ占い（メール）：自分のペースで書いて送り、返事を読み返せます。",
      not: "その場で質問を重ねたいなら、電話のほうが向いています。",
      btn: "メールで相談する（ココナラ占い）",
    },
  ].filter((r) => r.url);
  return (
    <section className="dsum" aria-label="選び方の要約">
      <small className="pr">PR</small>
      <p className="chap">先に結論</p>
      <h2>あなたに合う相談のしかた</h2>
      <ol>
        {rows.map((r, i) => (
          <li key={r.place} data-place={r.place}>
            <p className="ds-w"><span>{i + 1}</span>{r.when}</p>
            <p className="ds-y">{r.why}</p>
            <p className="ds-n">{r.not}</p>
            <a href={r.url} rel="sponsored noopener" target="_blank">{r.btn}&nbsp;›</a>
            <PX src={r.px} />
          </li>
        ))}
      </ol>
      <p className="ds-p">料金の目安：1分200円の占い師と15分話すと3,000円（料金の早見表と同じ計算）。</p>
    </section>
  );
}

/** 本の結果頁（解説頁）：FAQの直後、ラッキーアイテムの直前 */
export function ResultMid({ label }: { label: string }) {
  if (!AFF.url) return null;
  return (
    <aside className="midcta" data-place="aff-result-mid">
      <small className="pr">PR</small>
      <p className="mc-q">「{label}」の読みを、自分のこととして占い師にじかに聞いてみたいときは。</p>
      <p className="mc-a">
        <a href={AFF.url} rel="sponsored noopener" target="_blank">{AFF.label}&nbsp;›</a>
        <PX src={AFF.pixel} />
      </p>
      <p className="mc-n">はじめての方は、新規登録で3,000円分の無料クーポンがあります。</p>
      <p className="mc-s">
        <Link data-track="guide" href={D_PATH}>はじめての方へ：電話占いの料金と使い方を先に読む&nbsp;›</Link>
      </p>
    </aside>
  );
}
