import Link from "next/link";
import { K_DAYS, K_PATH } from "@/lib/kichi";

const jp = (d: string, w: string) => `${+d.slice(5, 7)}月${+d.slice(8)}日（${w}）`;
/** 九星の2027年の頁に置く：入籍や結婚式の日取りに選ばれる、2027年（立春以降）の天赦日 */
export function KonDays({ name }: { name: string }) {
  const days = K_DAYS.filter((x) => x.d >= "2027-02-04" && x.d <= "2027-12-31" && x.t.includes("tensha"));
  return (
    <aside className="kondays">
      <p className="chap">{name}の2027年、入籍の日取りを決めるなら</p>
      <p>入籍や結婚式の日は、暦の上でいちばんの吉日とされる天赦日を選ぶ人が多くいます。2027年（立春以降）の天赦日は次の{days.length}日です。</p>
      <ul>
        {days.map((x) => (
          <li key={x.d}>
            {jp(x.d, x.w)}
            {x.t.includes("manbai") && <small>一粒万倍日と重なる</small>}
          </li>
        ))}
      </ul>
      <p className="kd-n">六曜（大安など）はこの一覧に含めていません。</p>
      <Link href={`${K_PATH}tenshabi/`}>2027年の天赦日と、ほかの吉日を見る ›</Link>
    </aside>
  );
}
