/* A8・Amazon 以外の提携先（2026-12-26）。url が空のあいだは、案内の枠ごと出ない。
   url・pixel には、管理画面からコピーした広告コードの href と、計測画像の src をそのまま入れる（組み立てない）。
   計測：リンクに data-program を付け、aff_click・aff_view の program に使う（lara / tomori / hoshiyomi） */
export type Partner = { url: string; pixel: string; checked: string };

/** LARA Christie（バリューコマース 2147871）。価格は未確認なので、頁には出さない。
    白と黒のペア商品があることは、Muse が公式サイトの索引で確認（2026-12-26、LSC3190・LSC3100 など） */
export const LARA: Partner = { url: "", pixel: "", checked: "2026年12月26日" };

/** 灯｜算命学×AI占い 本格鑑定書（もしも p_id=7909）。3,980円（税込）は特商法の表示を Muse が確認 */
export const TOMORI: Partner & { price: string } = { url: "", pixel: "", checked: "2026年12月26日", price: "3,980円（税込）" };

/** ほしよみ｜算命学×AI占い 個別鑑定書（月乃宵）（もしも p_id=7794）。初回2,990円・通常5,990円（税込）は特商法の表示を Muse が確認 */
export const HOSHIYOMI: Partner & { price: string } = { url: "", pixel: "", checked: "2026年12月26日", price: "初回2,990円（税込）、通常は5,990円" };
