/* A8・Amazon 以外の提携先（2026-12-26）。url が空のあいだは、案内の枠ごと出ない。
   url・pixel には、管理画面で発行した広告コードの href と、計測画像の src をそのまま入れる（組み立てない）。
   計測：リンクに data-program を付け、aff_click・aff_view の program に使う（lara / tomori） */
export type Partner = { url: string; pixel: string; label: string };

/** LARA Christie（バリューコマース 2147871）。リンクは MyLink で発行する（紹介文を自分で書くため。12/30以降に Muse が発行）。
    - 移動先：白と黒のペアの一覧。無ければ、在庫を確認できたペア商品の頁（候補 LSC3190・LSC3100）
    - 移動先を公式サイトのトップにするときは、label を「LARA Christieの公式サイトを見る」に変える
    - 価格は未確認なので頁に出さない。出すときは確認日を付ける
    - テキスト素材（2798231）は、文言を変えてよいか未確認なので使わない。モデル着用画像も使わない */
export const LARA: Partner = { url: "", pixel: "", label: "LARA Christieで、白と黒のペアを見る" };

/** 灯｜算命学×AI占い 本格鑑定書（もしも p_id=7909）。3,980円（税込）は特商法の表示を Muse が確認（2026-12-26）
    - もしものメディア審査が承認されるまで url は空のまま。承認後、広告コードの画面の原文と照合して入れる
    - ほしよみ（p_id=7794）は販売業者が同じ（株式会社Yoki）なので載せない。別々の選択肢のように見せないため */
export const TOMORI: Partner & { price: string; checked: string } = {
  url: "",
  pixel: "",
  label: "灯の鑑定書を見る",
  price: "3,980円（税込）",
  checked: "2026年12月26日",
};
