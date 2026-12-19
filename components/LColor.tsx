import Link from "next/link";
import { ALL_LCOLOR, LC_PATH, YEAR_COLS, cw, lcolor, type Col } from "@/lib/lcolor";
import { walletLink } from "@/lib/wallets";

export function Swatches({ cols, big }: { cols: Col[]; big?: boolean }) {
  return (
    <span className={`sw${big ? " big" : ""}`}>
      {cols.map((c) => (
        <span key={c.n} className="swc">
          <i style={{ background: c.hex }} aria-hidden="true" />
          {c.n}
        </span>
      ))}
    </span>
  );
}

/** 2027年そのものの色 */
export function YearColors() {
  return (
    <section className="lcyear">
      <p className="chap">2027年（丁未・九紫火星中宮）の色</p>
      <Swatches cols={YEAR_COLS} big />
      <p>十干の丁は火、十二支の未は土、中宮に入る九紫火星は火。火の紫・赤と、土の黄が、2027年そのものを表す色です。</p>
    </section>
  );
}

/** 本命星ごとの早見表（色見本・財布の色・Amazon） */
export function LcTable() {
  return (
    <section className="lctable" id="hayami">
      <p className="chap">本命星ごとの早見表</p>
      <h2>2027年のラッキーカラー</h2>
      <ol>
        {ALL_LCOLOR().map((k) => (
          <li key={k.star} id={`s${k.star}`} data-star={k.star}>
            <b className="kpn">{k.name}</b>
            <div className="lc-r">
              <span className="lc-l">主の色<small>{k.at}・{k.gua}</small></span>
              <Swatches cols={k.main} />
              <span className="lc-l">助けの色<small>{k.helpElem}の色</small></span>
              <Swatches cols={k.help} />
              <div className="lc-one" data-place="lcolor">
                <p className="lc-why">
                  財布に選ぶなら<b>{cw(k.wallet)}</b>。{k.at}の{k.gua}の色から選びました。立春（2月4日）から使い始めると、2027年の色として持てます。
                </p>
                {(() => {
                  const l = walletLink(k.wallet, k.items[0].kw);
                  return <a href={l.href} data-place={l.place ?? undefined} target="_blank" rel="sponsored noopener">Amazonで「{cw(k.wallet)}の財布」を{l.place ? "見る" : "探す"} ›</a>;
                })()}
              </div>
            </div>
          </li>
        ))}
      </ol>
      <small className="lc-pr">PR・Amazonの検索結果に移動します。価格や在庫は移動先でご確認ください。</small>
    </section>
  );
}

/** 九星の2027年の頁に出す、その星のラッキーカラー */
export function LcBadge({ star }: { star: number }) {
  const k = lcolor(star);
  return (
    <p className="lcbadge">
      <Link href={`${LC_PATH}#s${star}`}>
        <span className="rb-l">2027年のラッキーカラー</span>
        <Swatches cols={k.main.slice(0, 2)} />
        <span className="rb-g">財布の色も見る ›</span>
      </Link>
    </p>
  );
}
