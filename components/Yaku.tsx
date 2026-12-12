import Link from "next/link";
import { HAPPO_YEARS, SEX_LABEL, YK_PATH, etoOf, wareki, yakuTable, type Sex } from "@/lib/yaku";
import { amz, type Lucky } from "@/lib/lucky";

/** 男女別の早見表 */
export function YakuTables() {
  return (
    <>
      {(["m", "f"] as Sex[]).map((sex) => (
        <section key={sex} className="yktable" id={sex === "m" ? "dansei" : "josei"}>
          <p className="chap">{SEX_LABEL[sex]}の厄年</p>
          <h2>2027年（令和9年）の{SEX_LABEL[sex]}の厄年早見表</h2>
          <table>
            <thead>
              <tr><th>厄</th><th>生まれ年</th><th>数え年</th></tr>
            </thead>
            <tbody>
              {yakuTable(sex).map((r) => (
                <tr key={r.y} className={r.kind === "本厄" ? "hon" : undefined} data-yk={`${sex}${r.y}`}>
                  <td>{r.kind}{r.taiyaku && r.kind === "本厄" && <i>大厄</i>}{sex === "f" && r.base === 61 && <small>※</small>}</td>
                  <td>{r.y}年<small>（{r.wareki}・{r.eto}年）</small></td>
                  <td>{r.kazoe}歳<small>満{r.man - 1}〜{r.man}歳</small></td>
                </tr>
              ))}
            </tbody>
          </table>
          {sex === "f" && <p className="yk-note">※女性の61歳（還暦）は、厄年とする寺社と、しない寺社があります。</p>}
        </section>
      ))}
    </>
  );
}

/** 2027年に八方塞がり（九紫火星）の生まれ年 */
export function HappoBox() {
  return (
    <section className="happo" id="happo">
      <p className="chap">九星気学の八方塞がり</p>
      <h2>2027年に八方塞がりの生まれ年</h2>
      <p>2027年は九紫火星が中宮に入る年で、九紫火星の人は「八方塞がり」と呼ばれる一年になります。厄年とは別の考え方ですが、あわせて気にする人が多い年回りです。</p>
      <ul>
        {HAPPO_YEARS.map((y) => <li key={y}>{y}年<small>{wareki(y)}</small></li>)}
      </ul>
      <p className="yk-note">1月1日から立春（2月4日ごろ）の前日までに生まれた人は、前の年の星になります。生年月日を入れると、正しく判定します。</p>
    </section>
  );
}

const YAKU_ITEMS: Lucky[] = [
  { n: "うろこ柄の小物", kw: "うろこ柄 小物", why: "蛇や龍のうろこは、厄を落とすしるしとされる柄。" },
  { n: "長いもの（ネックレス・マフラー）", kw: "ネックレス シンプル", why: "長いものを身につけると、長寿を願い厄をよけるといわれます。" },
  { n: "七色のもの", kw: "七色 ブレスレット 天然石", why: "七色を身につけると、七難をよけるといわれる。" },
];
/** 厄除けにちなむ品（Amazon） */
export function YakuItems() {
  return (
    <section className="lucky" data-place="yaku-item">
      <p className="chap">厄年に身につけたいとされるもの</p>
      <ol>
        {YAKU_ITEMS.map((x, i) => (
          <li key={x.n} className={i === 0 ? "top" : undefined}>
            {i === 0 && <span className="tag">いちばんの品</span>}
            <span className="n">{"一二三"[i]}</span>
            <a href={amz(x.kw)} target="_blank" rel="sponsored noopener">
              <b>{x.n}</b>
              <span className="w">{x.why}</span>
              <span className="go">Amazonで探す ›</span>
            </a>
          </li>
        ))}
      </ol>
      <small>PR・Amazonの検索結果に移動します</small>
    </section>
  );
}

/** 干支の2027年の頁に出す：その干支で2027年に厄年の人 */
export function YakuEtoBadge({ eto }: { eto: string }) {
  const rows = (["m", "f"] as Sex[]).flatMap((sex) => yakuTable(sex).filter((r) => etoOf(r.y) === eto).map((r) => ({ ...r, sex })));
  if (!rows.length) return null;
  return (
    <aside className="ykbadge">
      <p className="chap">{eto}年生まれで、2027年が厄年の人</p>
      <ul>
        {rows.map((r) => (
          <li key={r.sex + r.y}>
            {r.y}年生まれの{SEX_LABEL[r.sex]}：<b>{r.kind}{r.taiyaku && r.kind === "本厄" ? "（大厄）" : ""}</b><small>数え年{r.kazoe}歳</small>
          </li>
        ))}
      </ul>
      <Link href={YK_PATH}>2027年の厄年早見表と厄払いの時期 ›</Link>
    </aside>
  );
}
