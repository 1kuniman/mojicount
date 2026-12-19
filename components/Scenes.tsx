import Link from "next/link";
import { VERNI } from "@/lib/site";
import { D_PATH } from "@/lib/denwa";
import { SCENES, SCENE_NOTE } from "@/lib/funnel";
import { SceneHash } from "@/components/SceneHash";

/* PR-3（2026-12-19）：手引きトップ「鑑定の流れをのぞく」。ミニ診断の直後、比較欄の前。
   - 3つの作例を <details name="dscene"> で切り替える（同じ name なので、開くと他が閉じる）。JS がなくても開いて読める
   - 最初のシーンは開いた状態で出す。/denwa-uranai/#scene-{key} で来たときは、そのシーンを開く（SceneHash）
   - シーンを開いたクリックは guide_click（place=funnel-scene-open, to=#scene-{key}）。components/GA.tsx
   - CTA：place funnel-scene-verni（ヴェルニ）、funnel-scene-guide（料金・準備の頁） */

const VERNI_15 = "ヴェルニの鑑定料は占い師ごとに1分180〜600円（税込）なので、15分なら2,700〜9,000円です。";

export function Scenes() {
  return (
    <section className="scn" aria-labelledby="scn-h">
      <p className="chap">作例で見る</p>
      <h2 id="scn-h">鑑定の流れをのぞく</h2>
      <p className="scn-lead">
        電話占いは、会員登録をしたあと占い師を選び、電話で1対1で話すのが基本の形です。待っている占い師に順番待ちでつなぐ方法と、日時を決めて予約する方法があります。占い師を選ぶときは、プロフィールにある相談テーマの表記と料金、いま待機しているかどうか、音声プロフィールで聞ける話し方の雰囲気を先に確かめられます。ヴェルニでは鑑定中の通話料はかからず、鑑定料はつながった時点から1分ごとにかかります。
      </p>
      <p className="scn-lead2">15分の相談がどう進むかを、3つの作例で見てみます。</p>
      <div className="scn-list">
        {SCENES.map((s, i) => (
          <details key={s.k} id={`scene-${s.k}`} {...{ name: "dscene" }} data-scene={s.k} open={i === 0}>
            <summary>
              <span className="scn-t">シーン{"ABC"[i]}</span>
              {s.tab}
            </summary>
            <div className="scn-b">
              <p className="scn-note">{SCENE_NOTE}</p>
              <p className="scn-q"><span>相談者の問い</span>「{s.ask}」</p>
              <ol className="scn-steps">
                <li>
                  <p className="scn-m">最初の3分：占い師が確かめること</p>
                  <ul>{s.first.map((x) => <li key={x}>{x}</li>)}</ul>
                </li>
                <li>
                  <p className="scn-m">3〜10分：読みの進み方</p>
                  <p className="scn-r"><span>占い師の言葉の例</span>「{s.reads[0]}」</p>
                  <p className="scn-r"><span>占い師の言葉の例</span>「{s.reads[1]}」</p>
                  <p className="scn-s">{s.match}</p>
                </li>
                <li>
                  <p className="scn-m">10〜15分：持ち帰るメモの例</p>
                  <dl className="scn-memo">
                    {s.memo.map(([k, v]) => (
                      <div key={k}><dt>{k}</dt><dd>{v}</dd></div>
                    ))}
                  </dl>
                </li>
              </ol>
              <p className="scn-fit"><span className="ok">この聞き方が向く人</span>{s.fit}</p>
              <p className="scn-fit"><span className="ng">向かない場合</span>{s.unfit}</p>
              {VERNI.url && (
                <div className="scn-cta">
                  <small className="pr">PR</small>
                  <p className="scn-a">
                    <a data-place="funnel-scene-verni" href={VERNI.url} rel="sponsored noopener" target="_blank">この流れで、電話占いヴェルニの占い師に相談する&nbsp;›</a>
                  </p>
                  <p className="scn-n">料金の目安：1分200円の占い師なら15分で3,000円（料金の早見表と同じ計算）。{VERNI_15}18歳未満の方は対象外です。</p>
                  <p className="scn-g">
                    <Link data-place="funnel-scene-guide" data-track="guide" href={`${D_PATH}ryokin/`}>料金の早見表を見る&nbsp;›</Link>
                    <Link data-place="funnel-scene-guide" data-track="guide" href={`${D_PATH}junbi/`}>相談の前に決めておく3つを読む&nbsp;›</Link>
                  </p>
                </div>
              )}
            </div>
          </details>
        ))}
      </div>
      {VERNI.url && <img className="px" src={VERNI.pixel} width={1} height={1} alt="" />}
      <SceneHash />
    </section>
  );
}
