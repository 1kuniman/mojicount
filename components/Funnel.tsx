import Link from "next/link";
import { VERNI } from "@/lib/site";
import { D_PATH } from "@/lib/denwa";
import { ASK_EX, CHIP, CHIP_SCENE, HOOK, type Hook, type Theme } from "@/lib/funnel";

/* PR-2（2026-12-19）：読みの中身から、相談の聞き方へつなぐ導線。
   - 新しい導線は新しい place で分けて数える（funnel-result-verni / funnel-result-guide / funnel-junbi-cta）
   - チップを開くと GA4 の funnel_open（theme・chip）を送る（components/GA.tsx）
   - JS がなくても <details> で質問例が読める。見出し（h2/h3）は足さない */

const VERNI_15 = "ヴェルニの鑑定料は占い師ごとに1分180〜600円（税込）なので、15分なら2,700〜9,000円です。";
const PX = ({ src }: { src: string }) => <img className="px" src={src} width={1} height={1} alt="" />;

/** 本の結果頁：FAQの後、aff-result-mid の前。チップを開くと質問例と相談の案内が出る */
export function ResultChips({ label, themes }: { label: string; themes: Theme[] }) {
  if (!VERNI.url) return null;
  return (
    <aside className="fnl" aria-label="相談で聞くなら">
      <p className="fnl-h">気になる問いから、聞き方を見る</p>
      <div className="fnl-c">
        {themes.map((t, i) => (
          <details key={t} data-funnel-theme={t} data-funnel-chip={i + 1}>
            <summary>{CHIP[t].chip}</summary>
            <div className="fnl-b">
              <p className="fnl-l">相談で聞くなら、こんな聞き方が向きます</p>
              <p>{CHIP[t].ask}</p>
              <p className="fnl-m">「{label}」と出たことも、はじめに伝えておくと話が早く進みます。</p>
              <SceneLink t={t} />
            </div>
          </details>
        ))}
      </div>
      <div className="fnl-cta">
        <small className="pr">PR</small>
        <p className="fnl-a">
          <a data-place="funnel-result-verni" href={VERNI.url} rel="sponsored noopener" target="_blank">この聞き方で、電話占いヴェルニの占い師に相談する&nbsp;›</a>
          <PX src={VERNI.pixel} />
        </p>
        <p className="fnl-n">{VERNI_15}18歳未満の方は対象外です。</p>
        <p className="fnl-s">
          <Link data-place="funnel-result-guide" data-track="guide" href={`${D_PATH}junbi/`}>聞きたいことをメモにまとめてから話す&nbsp;›</Link>
        </p>
      </div>
    </aside>
  );
}

/** PR-3：チップの質問例の末尾から、手引きトップの作例（シーン）へ。対応が曖昧なテーマは手引きトップの冒頭へ */
function SceneLink({ t }: { t: Theme }) {
  const k = CHIP_SCENE[t];
  const to = k ? `${D_PATH}#scene-${k}` : D_PATH;
  return (
    <p className="fnl-sc">
      <Link data-place="funnel-result-scene" data-track="guide" data-to={to} href={to}>
        {k ? "この聞き方で15分どう進むか見る" : "相談がどう進むかを、手引きで見る"}&nbsp;›
      </Link>
    </p>
  );
}

/** 2027年の頁：章の末尾に置く問いかけ（リンクなし） */
export function Hooks({ ks }: { ks: Hook[] }) {
  return (
    <div className="hook">
      {ks.map((k) => (
        <p key={k} data-funnel={`hook-${k}`}>{HOOK[k]}</p>
      ))}
    </div>
  );
}

/** 手引き・準備の頁：メモのひな形の後の「聞き方の例」 */
export function JunbiAsk() {
  return (
    <aside className="askex" aria-label="聞き方の例">
      <p className="chap">聞き方の例</p>
      <p className="askex-h">同じ悩みでも、聞き方で返ってくる答えの使いやすさが変わります</p>
      <dl>
        {ASK_EX.map((x) => (
          <div key={x.t}>
            <dt>{x.t}</dt>
            <dd>
              <p><span className="ok">向く聞き方</span>{x.good}</p>
              <p><span className="ng">避けたい聞き方</span>{x.avoid}</p>
              <p className="askex-w">{x.why}</p>
            </dd>
          </div>
        ))}
      </dl>
      {VERNI.url && (
        <div className="askex-cta">
          <small className="pr">PR</small>
          <p>
            <a data-place="funnel-junbi-cta" href={VERNI.url} rel="sponsored noopener" target="_blank">向く聞き方をメモの一つめに書いたら、電話占いヴェルニで話してみる&nbsp;›</a>
            <PX src={VERNI.pixel} />
          </p>
          <p className="askex-n">{VERNI_15}18歳未満の方は対象外です。</p>
        </div>
      )}
    </aside>
  );
}
