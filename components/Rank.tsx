import Link from "next/link";
import { R_LABEL, R_PATH, rankOf, rankings } from "@/lib/rank2027";

const TITLE: Record<string, string> = { kyusei: "九星気学（本命星）", seiza: "12星座（木星の位置）", eto: "干支（未との関係）" };

/** 三つのランキングの表。行には data-k を付け、自分の行は RankMine が印を付ける */
export function RankTables() {
  const R = rankings();
  return (
    <>
      {(["kyusei", "seiza", "eto"] as const).map((id) => (
        <section className="rank" id={id} key={id} data-rank={id}>
          <p className="chap">2027年の運勢ランキング</p>
          <h2>{TITLE[id]}</h2>
          <ol>
            {R[id].map((r) => (
              <li key={r.k} data-k={r.k} className={r.rank <= 3 ? `top r${r.rank}` : undefined}>
                <span className="rk">
                  <b>{r.rank}</b>
                  <small>{r.tie ? "位・同率" : "位"}</small>
                </span>
                <Link href={r.href}>
                  <b>{r.name}</b>
                  <span className="why">{r.why}</span>
                  <span className="go">くわしく読む ›</span>
                </Link>
              </li>
            ))}
          </ol>
        </section>
      ))}
    </>
  );
}

/** 2027年の各頁に出す、ランキングでの順位 */
export function RankBadge({ secId, k }: { secId: string; k: string }) {
  const r = rankOf(secId, k);
  if (!r) return null;
  return (
    <p className="rankbadge">
      <Link href={`${R_PATH}#${secId}`}>
        <span className="rb-l">2027年の運勢ランキング</span>
        <span className="rb-n">
          {R_LABEL[secId]}　<b>{r.rank}</b>位{r.tie ? "（同率）" : ""}／{r.of}
        </span>
        <span className="rb-g">順位を見る ›</span>
      </Link>
    </p>
  );
}
