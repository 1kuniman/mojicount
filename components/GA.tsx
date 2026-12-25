import Script from "next/script";
import { GA_ID } from "@/lib/site";

/**
 * GA4。拡張計測（離脱クリック）に加えて、広告リンクのクリックを aff_click として送る。
 * place: data-place（置き場所）、program: coconala_tel / coconala_mail / verni / destiny / amazon
 * A8・Amazon 以外（VC・もしも）は、リンクの data-program をそのまま program に使う（lara / tomori / hoshiyomi、lib/partners.ts）
 * 内部リンク（data-track="guide"）は aff_click ではなく guide_click（place・to・page_path）で送る
 * 結果頁の「気になる問い」（details[data-funnel-theme]）を開いたら funnel_open（theme・chip・page_path）
 * data-to があるリンクは、guide_click の to に data-to を使う（作例のシーンへのアンカーなど）
 * 手引きトップの作例（details[data-scene]）を閉じた状態から開くクリックは guide_click（place=funnel-scene-open, to=#scene-…）
 * 広告リンクが見えたこと aff_view（place・program・page_path）は components/AffView.tsx から送る（読みものの頁だけ。本棚アプリは対象外）
 * 相談メモ me_memo（theme・act）は components/MeMemo.tsx から送る
 * ミニ診断の完了 diag_done（theme・form・time）は components/DiagMini.tsx から送る
 */
const CLICK = `document.addEventListener("click",function(e){var a=e.target&&e.target.closest&&e.target.closest("a[href]");if(!a)return;var h=a.href||"";if(a.getAttribute("data-track")==="guide"){if(typeof gtag==="function"){var gp=a.getAttribute("data-place");if(!gp){var gb=a.closest("[data-place]");gp=gb?gb.getAttribute("data-place"):"other"}gtag("event","guide_click",{place:gp,to:a.getAttribute("data-to")||a.pathname||"",page_path:location.pathname})}return}var pr=a.getAttribute("data-program")||(/px\\.a8\\.net/.test(h)?(/3BO656/.test(h)?"verni":/30CXNE/.test(h)?"destiny":/2IHXI2/.test(h)?"coconala_mail":"coconala_tel"):/amazon\\.co\\.jp/.test(h)?"amazon":"");if(!pr||typeof gtag!=="function")return;var pl=a.getAttribute("data-place");if(!pl){var b=a.closest("[data-place]");pl=b?b.getAttribute("data-place"):"other"}gtag("event","aff_click",{place:pl,program:pr,page_path:location.pathname})},true);document.addEventListener("click",function(e){var m=e.target&&e.target.closest&&e.target.closest("details[data-scene]>summary");if(!m||m.parentNode.open||typeof gtag!=="function")return;gtag("event","guide_click",{place:"funnel-scene-open",to:"#"+m.parentNode.id,page_path:location.pathname})},true);document.addEventListener("toggle",function(e){var d=e.target;if(!d||!d.open||!d.getAttribute)return;var th=d.getAttribute("data-funnel-theme");if(!th||typeof gtag!=="function")return;gtag("event","funnel_open",{theme:th,chip:d.getAttribute("data-funnel-chip")||"",page_path:location.pathname})},true);`;

export function GA() {
  if (!GA_ID) return null;
  return (
    <>
      <Script src={`https://www.googletagmanager.com/gtag/js?id=${GA_ID}`} strategy="afterInteractive" />
      <Script id="ga4" strategy="afterInteractive">
        {`window.dataLayer=window.dataLayer||[];function gtag(){dataLayer.push(arguments)}window.gtag=gtag;gtag("js",new Date());gtag("config","${GA_ID}");${CLICK}`}
      </Script>
    </>
  );
}
