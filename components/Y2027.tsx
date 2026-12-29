import Link from "next/link";
import { illSrc } from "@/lib/books";
import type { Month, YItem, YSec } from "@/lib/y2027";
import { SECS, secPath, yItemPath } from "@/lib/y2027";

/** 12か月の過ごし方（暦の表） */
export function Months({ months, title }: { months: Month[]; title: string }) {
  if (!months?.length) return null;
  return (
    <section className="months">
      <p className="chap">月ごとの暦</p>
      <h2>{title}</h2>
      <dl>
        {months.map((m, i) => (
          <div key={i} id={m.m.startsWith("2028") ? "m-next1" : `m${m.m.match(/^(\d+)月/)?.[1] ?? i}`}>
            <dt>{m.m}</dt>
            <dd>{m.t}</dd>
          </div>
        ))}
      </dl>
    </section>
  );
}

/** 2027年のページの一覧カード */
export function YCards({ sec, current }: { sec: YSec; current?: string }) {
  return (
    <ul className="cards">
      {sec.items.map((it: YItem) => {
        const src = illSrc(it.ill);
        return (
          <li key={it.slug}>
            <Link href={yItemPath(sec, it)} aria-current={it.slug === current ? "page" : undefined}>
              {src ? <span className="th"><img src={src} alt="" loading="lazy" width={84} height={84} /></span> : <span className="th blank" aria-hidden="true">{it.label[0]}</span>}
              <b>{it.label}</b>
              {it.sub && <small>{it.sub}</small>}
            </Link>
          </li>
        );
      })}
    </ul>
  );
}

/** 2027年の四つの入り口 */
export function YSecs({ except }: { except?: string }) {
  return (
    <ul className="ysecs">
      {SECS.filter((s) => s.slug !== except).map((s) => (
        <li key={s.slug}>
          <Link href={secPath(s)}>
            <b>{s.title}</b>
            <small>{s.id === "kyusei" ? "本命星ごとの一年と、月ごとの暦" : s.id === "seiza" ? "12星座ごとの一年と、星の動き" : s.id === "eto" ? "生まれ年の干支と、丁未の年の相性" : "パーソナルイヤーで読む九つの一年"}</small>
          </Link>
        </li>
      ))}
      {except !== "kippoui" && (
        <li>
          <Link href="/2027/kippoui/">
            <b>2027年の吉方位と恵方</b>
            <small>本命星ごとの吉方位・凶方位と、節分の恵方</small>
          </Link>
        </li>
      )}
      {except !== "ranking" && (
        <li>
          <Link href="/2027/ranking/">
            <b>2027年の運勢ランキング</b>
            <small>九星・12星座・干支の順位と、あなたの順位</small>
          </Link>
        </li>
      )}
      {except !== "kichijitsu" && (
        <li>
          <Link href="/2027/kichijitsu/">
            <b>2027年の吉日カレンダー</b>
            <small>天赦日・一粒万倍日・寅の日・巳の日と、財布を買う日</small>
          </Link>
        </li>
      )}
      {except !== "yakudoshi" && (
        <li>
          <Link href="/2027/yakudoshi/">
            <b>2027年の厄年早見表</b>
            <small>男女別の前厄・本厄・後厄と、厄払いの時期</small>
          </Link>
        </li>
      )}
      {except !== "tenchusatsu" && (
        <li>
          <Link href="/2027/tenchusatsu/">
            <b>2027年の天中殺</b>
            <small>生年月日で調べる、天中殺の年と月</small>
          </Link>
        </li>
      )}
      {except !== "lucky-color" && (
        <li>
          <Link href="/2027/lucky-color/">
            <b>2027年のラッキーカラー</b>
            <small>本命星ごとの色と、2027年の財布の色</small>
          </Link>
        </li>
      )}
    </ul>
  );
}

/** 解説ページに置く、2027年版への案内 */
export function YLink({ href, label }: { href: string; label: string }) {
  return (
    <p className="ylink">
      <Link href={href}>
        <span className="yr">2027</span>
        <span>{label} ›</span>
      </Link>
    </p>
  );
}

/** /2027/ から、本命星ごとの2027年の頁へ直接行くリンク（見出しは足さない） */
export function StarLinks() {
  const k = SECS.find((s) => s.id === "kyusei");
  if (!k) return null;
  return (
    <nav className="starl" aria-label="本命星ごとの2027年">
      <p>本命星がわかっている人は、ここから</p>
      <ul>
        {k.items.map((it) => (
          <li key={it.slug}><Link data-place="hub-star" data-track="guide" href={yItemPath(k, it)}>{it.label.replace("の2027年", "")}</Link></li>
        ))}
      </ul>
    </nav>
  );
}
