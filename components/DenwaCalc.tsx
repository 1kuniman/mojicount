"use client";

import { useState } from "react";

const PERS = [100, 150, 200, 250, 300, 400, 500];
const yen = (n: number) => `${n.toLocaleString("ja-JP")}円`;

/** 電話占いの料金の計算（1分あたりの料金 × 分数。電話回線は1分20円のシステム利用料を足す） */
export function DenwaCalc() {
  const [per, setPer] = useState(200);
  const [min, setMin] = useState(15);
  const [tel, setTel] = useState(false);
  const [coupon, setCoupon] = useState(true);
  const fee = per * min;
  const sys = tel ? 20 * min : 0;
  const total = fee + sys;
  const off = coupon ? Math.min(3000, fee) : 0;
  const pay = total - off;
  const free = Math.floor(3000 / per);
  return (
    <section className="dcalc" aria-label="料金の計算">
      <p className="chap">料金の計算</p>
      <div className="dc-row">
        <label htmlFor="dc-per">1分あたりの料金</label>
        <select id="dc-per" value={per} onChange={(e) => setPer(+e.target.value)}>
          {PERS.map((p) => (
            <option key={p} value={p}>{p}円</option>
          ))}
        </select>
      </div>
      <div className="dc-row">
        <label htmlFor="dc-min">話す時間</label>
        <span className="dc-min">
          <input id="dc-min" type="range" min={5} max={60} step={5} value={min} onChange={(e) => setMin(+e.target.value)} />
          <b>{min}分</b>
        </span>
      </div>
      <div className="dc-row dc-checks">
        <label><input type="checkbox" checked={tel} onChange={(e) => setTel(e.target.checked)} /> 電話回線で話す（1分20円）</label>
        <label><input type="checkbox" checked={coupon} onChange={(e) => setCoupon(e.target.checked)} /> 新規登録のクーポン3,000円分を使う</label>
      </div>
      <dl className="dc-out">
        <div><dt>鑑定料</dt><dd>{yen(fee)}</dd></div>
        {tel && <div><dt>システム利用料</dt><dd>{yen(sys)}</dd></div>}
        {coupon && <div><dt>クーポン</dt><dd>−{yen(off)}</dd></div>}
        <div className="dc-total"><dt>支払いの目安</dt><dd>{yen(pay)}</dd></div>
      </dl>
      <p className="dc-note">
        1分{per}円なら、3,000円分のクーポンでおよそ{free}分話せます。クーポンは鑑定料に使う前提で計算しています。このページのボタンから新規登録すると、移動先で3,000円分の無料クーポンが案内されます（2026年12月15日に確認）。
      </p>
    </section>
  );
}
