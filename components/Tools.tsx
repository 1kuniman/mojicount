"use client";

import { useMemo, useState } from "react";
import { countText, formatReadingTime, SNS_LIMITS, weightedLength } from "@/lib/text";
import { FANCY_DECOS, FANCY_STYLES } from "@/lib/fancy";

/* 道具の棚：文字数カウントと、おしゃれ文字。入力はブラウザの中だけで処理し、送信しない */
function Copy({ text, label = "コピー" }: { text: string; label?: string }) {
  const [done, setDone] = useState(false);
  return (
    <button
      type="button"
      className="tl-copy"
      disabled={!text}
      onClick={async () => {
        try {
          await navigator.clipboard.writeText(text);
          setDone(true);
          setTimeout(() => setDone(false), 1400);
        } catch {}
      }}
    >
      {done ? "コピーしました" : label}
    </button>
  );
}
const n = (v: number) => v.toLocaleString("ja-JP");
const ZOD: [string, string][] = ["牡羊座","牡牛座","双子座","蟹座","獅子座","乙女座","天秤座","蠍座","射手座","山羊座","水瓶座","魚座"].map((nm, i) => [String.fromCodePoint(0x2648 + i), nm]);

export function Counter() {
  const [text, setText] = useState("");
  const [goal, setGoal] = useState("");
  const r = useMemo(() => countText(text), [text]);
  const w = useMemo(() => weightedLength(text), [text]);
  const g = parseInt(goal, 10);
  const hasGoal = !isNaN(g) && g > 0;
  const pct = hasGoal ? Math.min(100, (r.withSpaces / g) * 100) : 0;
  const summary = `文字数(空白込み): ${r.withSpaces}\n文字数(空白・改行抜き): ${r.noSpacesNoNewlines}\n行数: ${r.lines}\n原稿用紙: ${r.manuscriptPages}枚\n読了時間: ${formatReadingTime(r.readingSeconds)}`;
  return (
    <div className="tl">
      <div className="tl-big">
        <span>文字数（空白込み）</span>
        <b>{n(r.withSpaces)}</b>
      </div>
      <label className="tl-lab" htmlFor="tl-text">文章を入力・貼り付け</label>
      <textarea id="tl-text" className="tl-area" value={text} onChange={(e) => setText(e.target.value)} placeholder="ここに文章を貼り付けると、文字数や行数、原稿用紙の枚数がすぐに表示されます。入力した文章は、このブラウザの外には送られません。" />
      <div className="tl-btns">
        <Copy text={text ? summary : ""} label="集計をコピー" />
        <button type="button" className="tl-copy" disabled={!text} onClick={() => setText("")}>消す</button>
      </div>
      <dl className="tl-grid">
        <div><dt>空白抜き</dt><dd>{n(r.noSpaces)}</dd></div>
        <div><dt>空白・改行抜き</dt><dd>{n(r.noSpacesNoNewlines)}</dd></div>
        <div><dt>行数</dt><dd>{n(r.lines)}<small>空行を除くと {n(r.nonEmptyLines)}</small></dd></div>
        <div><dt>段落</dt><dd>{n(r.paragraphs)}</dd></div>
        <div><dt>原稿用紙</dt><dd>{r.manuscriptPages}<small>枚（400字）</small></dd></div>
        <div><dt>読む時間</dt><dd>{formatReadingTime(r.readingSeconds)}<small>1分500字として</small></dd></div>
      </dl>
      <div className="tl-goal">
        <label htmlFor="tl-goal">目標の字数</label>
        <input id="tl-goal" inputMode="numeric" value={goal} onChange={(e) => setGoal(e.target.value.replace(/[^0-9]/g, ""))} placeholder="例：800" />
        {hasGoal && (
          <span className={r.withSpaces > g ? "over" : r.withSpaces === g ? "ok" : ""}>
            {r.withSpaces > g ? `${n(r.withSpaces - g)}字オーバー` : r.withSpaces === g ? "ちょうど" : `あと${n(g - r.withSpaces)}字`}
          </span>
        )}
        {hasGoal && <i className="tl-bar"><i style={{ width: `${pct}%` }} /></i>}
      </div>
      <h2 className="tl-h">文字の種類</h2>
      <dl className="tl-grid tl-small">
        {([["ひらがな", r.hiragana], ["カタカナ", r.katakana], ["漢字", r.kanji], ["英字", r.alphabet], ["数字", r.digit], ["記号ほか", r.symbolOther], ["空白", r.space]] as [string, number][]).map(([k, v]) => (
          <div key={k}><dt>{k}</dt><dd>{n(v)}</dd></div>
        ))}
        <div><dt>漢字の割合</dt><dd>{r.kanjiRatio}<small>%</small></dd></div>
      </dl>
      <h2 className="tl-h">バイト数</h2>
      <dl className="tl-grid tl-small">
        <div><dt>UTF-8</dt><dd>{n(r.bytesUtf8)}</dd></div>
        <div><dt>UTF-16</dt><dd>{n(r.bytesUtf16)}</dd></div>
        <div><dt>Shift-JIS（概算）</dt><dd>{n(r.bytesSjis)}</dd></div>
      </dl>
      <h2 className="tl-h">SNSの文字数の上限</h2>
      <ul className="tl-sns">
        {SNS_LIMITS.map((s) => {
          const used = s.weighted ? w : r.withSpaces;
          const left = s.limit - used;
          return (
            <li key={s.name} className={left < 0 ? "over" : undefined}>
              <span>{s.name}</span>
              <b>{left < 0 ? `${n(-left)}オーバー` : `残り ${n(left)}`}</b>
              <small>{n(used)} / {n(s.limit)}{s.weighted ? "（全角を2として）" : ""}</small>
            </li>
          );
        })}
      </ul>
    </div>
  );
}

export function Fancy() {
  const [text, setText] = useState("Yoi no Shoka");
  const res = useMemo(() => FANCY_STYLES.map((s) => ({ ...s, out: text ? s.transform(text) : "" })), [text]);
  const deco = useMemo(() => FANCY_DECOS.map((d) => ({ ...d, out: text ? d.wrap(text) : "" })), [text]);
  const hint = text.length > 0 && (!/[A-Za-z0-9]/.test(text) || /[^\sA-Za-z0-9]/.test(text));
  return (
    <div className="tl">
      <label className="tl-lab" htmlFor="tl-in">文字を入力（英数字が変わります）</label>
      <input id="tl-in" className="tl-in" value={text} onChange={(e) => setText(e.target.value)} placeholder="例：Yoi no Shoka" />
      {hint && <p className="tl-hint">装飾できるのは英数字です。ひらがなや漢字は、そのまま表示されます。</p>}
      <ul className="tl-list">
        {res.map((s) => (
          <li key={s.key}>
            <div><small>{s.name}</small><b>{s.out || "ここに変換結果が出ます"}</b></div>
            <Copy text={s.out} />
          </li>
        ))}
      </ul>
      <h2 className="tl-h">12星座の記号</h2>
      <p className="tl-note">プロフィールに、自分の星座の記号を添えて。押すとコピーできます。</p>
      <ul className="tl-zod">
        {ZOD.map(([c, nm]) => (
          <li key={nm}><Copy text={c + "\uFE0E"} label={`${c}\uFE0E ${nm}`} /></li>
        ))}
      </ul>
      <h2 className="tl-h">囲みとかざり枠（日本語もそのまま使えます）</h2>
      <ul className="tl-list">
        {deco.map((d) => (
          <li key={d.key}>
            <div><b>{d.out || "ここに変換結果が出ます"}</b></div>
            <Copy text={d.out} />
          </li>
        ))}
      </ul>
    </div>
  );
}
