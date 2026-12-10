import Link from "next/link";
import { ALL_KIPPO, BOARD, KP_PATH, STAR, kippo } from "@/lib/kippo";

const CELLS = [["南東", "南", "南西"], ["東", "中宮", "西"], ["北東", "北", "北西"]];
const KYO: Record<string, string> = { 北: "五黄殺", 南: "暗剣殺", 北東: "歳破" };
/** 2027年の年盤（上が南の、九星の盤の向き） */
export function KippoBoard() {
  return (
    <figure className="kpboard">
      <div className="kpgrid">
        {CELLS.flat().map((d) => (
          <div key={d} className={`kpc${KYO[d] ? " kyo" : ""}${d === "中宮" ? " mid" : ""}`}>
            <small>{d}</small>
            <b>{STAR[BOARD[d]].slice(0, 2)}</b>
            {KYO[d] && <em>{KYO[d]}</em>}
          </div>
        ))}
      </div>
      <figcaption>2027年の年盤。九星の盤のならわしで、上を南にしています。</figcaption>
    </figure>
  );
}
/** 本命星ごとの早見表 */
export function KippoTable() {
  return (
    <section className="kptable" id="hayami">
      <p className="chap">本命星ごとの早見表</p>
      <h2>2027年の吉方位と凶方位</h2>
      <ol>
        {ALL_KIPPO().map((k) => (
          <li key={k.star} id={`s${k.star}`} data-star={k.star}>
            <b className="kpn">{k.name}</b>
            <span className="kpk">
              <i>吉</i>
              {k.kichi.length ? k.kichi.join("・") : "なし"}
              {k.hiwa.length > 0 && <small>（流派によって {k.hiwa.join("・")} も）</small>}
            </span>
            <span className="kpx">
              <i>凶</i>
              {k.kyo.map((x) => x.d).join("・")}
            </span>
          </li>
        ))}
      </ol>
    </section>
  );
}
/** 九星の2027年の頁に出す、その星の吉方位 */
export function KippoBadge({ star }: { star: number }) {
  const k = kippo(star);
  return (
    <p className="kpbadge">
      <Link href={`${KP_PATH}#s${star}`}>
        <span className="rb-l">2027年の吉方位</span>
        <span className="rb-n"><b>{k.kichi.length ? k.kichi.join("・") : "なし"}</b></span>
        <span className="rb-g">凶方位と恵方も見る ›</span>
      </Link>
    </p>
  );
}
