import { TC, tc2027 } from "@/lib/tenchu";

/** 6つの天中殺の早見表：2027年の立ち位置と、2027年（立春〜）の天中殺の月 */
export function TcTable() {
  return (
    <section className="tctable" id="hayami">
      <p className="chap">六つの天中殺</p>
      <h2>2027年の天中殺の早見表</h2>
      <ol>
        {TC.map((t) => {
          const s = tc2027(t);
          return (
            <li key={t.id} id={t.id} data-tc={t.id} className={s.tag === "天中殺の年" ? "now" : undefined}>
              <b>{t.name}</b>
              <span className="tc-tag">{s.tag}</span>
              <span className="tc-l">天中殺の年：{t.years[0]}年・{t.years[1]}年</span>
              <span className="tc-l">2027年の天中殺の月：{t.months.join("、")}</span>
            </li>
          );
        })}
      </ol>
      <p className="yk-note">年は立春（2月4日）から、月は節入りの日から切り替わります。</p>
    </section>
  );
}
