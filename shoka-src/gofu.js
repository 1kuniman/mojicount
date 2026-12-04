/* ---------- 今夜の護符：一日に一枚、ラッキーアイテムを護符として受けとり、護符帳に集める ----------
   遊びの読みもの。どれもこの端末（localStorage）の中だけに保存する */
var GOFU_READY=false;
const GOFU_KEY="yoi-gofu",GOFUCHO_KEY="yoi-gofucho";
const GOFU_POOL={
 stone:{cat:"守り",icon:"黒い宝石",rite:["身につけて出かけると、迷いの少ない一日に","左の手首か胸もとに。触れるたびに、深呼吸をひとつ","眠る前に手のひらで温めて、今日をふり返る","出かける前に、窓の光に一度かざして"]},
 aroma:{cat:"癒し",icon:"花の香り",rite:["帰ってすぐ、玄関で一度だけ香らせて","眠る一時間前、明かりを落としてから","深呼吸を三回。香りと一緒に、今日を手放す","休日の朝、窓を開けてから"]},
 kaoru:{cat:"癒し",icon:"花の香り",rite:["帰ってすぐ、玄関で一度だけ香らせて","眠る一時間前、明かりを落としてから","深呼吸を三回。香りと一緒に、今日を手放す","休日の朝、窓を開けてから"]},
 paper:{cat:"願い",icon:"手紙",rite:["叶えたいことを一行だけ書いて、閉じておく","今日の予定のいちばん上に、願いをひとこと","出さなくてもいい手紙を、誰かに一通","夜、明日のための一行を書いてから眠る"]},
 tea:{cat:"安らぎ",icon:"ハーブティー",rite:["午後三時、手を止めて一杯","眠る前に、温かい一杯をゆっくり","朝いちばんの一杯を、窓辺で","大切な人と、同じ一杯を"]},
 home:{cat:"住まい",icon:"整った机",rite:["部屋の東側の、目に入る場所に置く","机の上をひとつ片づけて、そこに置く","玄関に置いて、出入りのたびに目に留める","枕もとに置いて、眠る前の目印に"]},
 wear:{cat:"魅力",icon:"上質な布",rite:["人と会う日に、ひとつだけ身につける","いつもの服に、差し色として添える","大事な場面の前に、そっと触れる","鞄の内ポケットに、お守りとして"]},
 hanaya:{cat:"縁",icon:"花束",rite:["一輪だけ買って、食卓に","誰かに花を贈る理由を、ひとつ探してみる","玄関に飾って、帰る場所を明るく","花が開いていく数日を、眺めて過ごす"]},
 read:{cat:"学び",icon:"夜の読書",rite:["眠る前の十分間だけ、ひらいてみる","気になった一行を、手帳に書き写す","朝、一頁だけ読んでから出かける","読んだことを、誰かにひとつ話す"]}};
const GOFU_TIERS=[{k:"kin",n:"金の護符",s:5,w:6},{k:"gin",n:"銀の護符",s:4,w:16},{k:"shu",n:"朱の護符",s:3,w:34},{k:"sumi",n:"墨の護符",s:2,w:44}];
const GOFU_TIMES=["朝 6時から9時","昼 11時から13時","午後 15時から17時","宵 18時から20時","夜 21時から23時"];
/* 護符帳に並ぶ品（重複は一つに） */
const GOFU_ALL=(()=>{const m=new Map();Object.keys(GOFU_POOL).forEach(p=>(LUCKY.pool[p]||[]).forEach(it=>{if(!m.has(it.n))m.set(it.n,{...it,p})}));return[...m.values()]})();
const gDay=()=>{const t=new Date();return`${t.getFullYear()}-${t.getMonth()+1}-${t.getDate()}`};
function gofuLoad(){try{const v=JSON.parse(localStorage.getItem(GOFU_KEY)||"null");if(v&&v.d===gDay()&&GOFU_ALL.some(x=>x.n===v.n))return v}catch(e){}return null}
function gofuChoLoad(){try{const v=JSON.parse(localStorage.getItem(GOFUCHO_KEY)||"{}");return v&&typeof v==="object"&&!Array.isArray(v)?v:{}}catch(e){return{}}}
var GOFU=null,GOFUCHO={};try{GOFU=gofuLoad();GOFUCHO=gofuChoLoad()}catch(e){}
const gStreak=()=>(typeof VISIT!=="undefined"&&VISIT&&VISIT.n)||1;
/* 引く：くじの本の棚から品を選び、格は重みで。続けて来た日数と大吉で格が上がる */
function gofuDraw(){const r=Math.random;
  const kq=(typeof KUJI!=="undefined"&&KUJI&&KUJI.d===gDay())?KUJI:null;
  const ord=kq&&LUCKY.order[kq.id]?LUCKY.order[kq.id].filter(p=>GOFU_POOL[p]):[];
  let cand=ord.length?GOFU_ALL.filter(x=>ord.includes(x.p)):GOFU_ALL;
  const fresh=cand.filter(x=>!GOFUCHO[x.n]);if(fresh.length&&r()<.6)cand=fresh; /* まだ持っていない品が出やすい */
  const it=cand[Math.floor(r()*cand.length)];
  const tot=GOFU_TIERS.reduce((a,t)=>a+t.w,0);let x=r()*tot,ti=0;for(;ti<GOFU_TIERS.length-1;ti++){x-=GOFU_TIERS[ti].w;if(x<0)break}
  const st=gStreak();let why="";
  const floor=st>=30?0:st>=7?1:st>=3?2:3;if(ti>floor){ti=floor;why=`つづけて${st}日目の加護`}
  if(kq&&kq.ri===0&&ti>0){ti--;why="大吉の加護"}
  const cols=Object.keys(LUCK_COL);
  GOFU={d:gDay(),n:it.n,p:it.p,t:ti,c:cols[Math.floor(r()*cols.length)],h:Math.floor(r()*GOFU_TIMES.length),r:Math.floor(r()*4),why,seen:false};
  const prev=GOFUCHO[it.n];const isNew=!prev;
  GOFUCHO[it.n]={d:prev?prev.d:gDay(),k:(prev?prev.k:0)+1,best:prev?Math.min(prev.best,ti):ti};
  try{localStorage.setItem(GOFU_KEY,JSON.stringify(GOFU));localStorage.setItem(GOFUCHO_KEY,JSON.stringify(GOFUCHO))}catch(e){}
  if(typeof sGa==="function")sGa("gofu_draw",{tier:GOFU_TIERS[ti].k,pool:it.p,is_new:isNew?"1":"0"});
  GOFU.isNew=isNew;return GOFU}
function gofuGet(){return GOFU&&GOFU.d===gDay()?GOFU:gofuDraw()}
const gofuItem=g=>GOFU_ALL.find(x=>x.n===g.n);
const gofuHave=()=>GOFU_ALL.filter(x=>GOFUCHO[x.n]).length;
function gofuLeft(){const t=new Date(),e=new Date(t);e.setHours(24,0,0,0);const m=Math.max(0,Math.round((e-t)/60000));return m>=60?`あと${Math.floor(m/60)}時間${m%60}分`:`あと${m}分`}
const gStars=n=>"★".repeat(n)+"☆".repeat(5-n);
function gofuIcon(g){const P=GOFU_POOL[g.p],L=LUCK_COL[g.c]||{},w=L.w||L.c||"#ccc";
  return`<svg class="gf-ic" viewBox="0 0 64 64" aria-hidden="true"><g filter="url(#wcs)" opacity=".55"><path d="M8 36c0-12 12-19 25-18s23 8 22 18-11 16-24 15S8 47 8 36z" fill="${w}"/></g><g fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">${LUCK_ICON[P.icon]||""}</g></svg>`}
function gofuCardHTML(g){const T=GOFU_TIERS[g.t],P=GOFU_POOL[g.p],it=gofuItem(g),L=LUCK_COL[g.c]||{};
  const colStyle=L.g?`background:${L.g};-webkit-background-clip:text;background-clip:text;color:transparent`:`color:${L.c||"inherit"}`;
  return`<div class="gf-card gf-${T.k}${g.seen?" open":""}" role="group" aria-label="今夜の護符">
<div class="gf-back" aria-hidden="true"><span class="gf-seal">護</span><span class="gf-tap">ふれて、ひらく</span></div>
<div class="gf-front"><div class="gf-band"><span>${T.n}</span><span class="gf-st">${gStars(T.s)}</span></div>
${gofuIcon(g)}<p class="gf-k">今夜の護符</p><h3 class="gf-n">${it.n}</h3><p class="gf-cat">効きめ　${P.cat}</p>
<dl class="gf-dl"><div><dt>色</dt><dd style="${colStyle}">${g.c}</dd></div><div><dt>時</dt><dd>${GOFU_TIMES[g.h]}</dd></div></dl>
<p class="gf-rite">${P.rite[g.r]}</p>${g.why?`<p class="gf-why">${g.why}</p>`:""}
<a class="gf-go" href="${amz(it.kw)}" target="_blank" rel="sponsored noopener" data-place="gofu">この品をAmazonで探す ›</a><small class="gf-pr">PR・Amazonの検索結果に移動します</small>
<p class="gf-left">今夜0時まで有効・<span class="gf-cd">${gofuLeft()}</span></p></div></div>`}
/* ひらく */
const gofuWrap=document.getElementById("gofu");let gofuT=null;
function gofuOpen(from){if(!gofuWrap)return;const g=gofuGet();const fresh=!g.seen;
  gofuWrap.querySelector(".gfin").innerHTML=`<button type="button" class="exx gf-x" aria-label="とじる">×</button>${gofuCardHTML(g)}
<p class="gf-meta">護符帳 <b>${gofuHave()}</b> / ${GOFU_ALL.length}　・　つづけて <b>${gStreak()}</b> 日目</p>
<p class="gf-next">明日0時に、新しい護符が届きます。毎日ひとつずつ、護符帳に集まっていきます。</p>
<button type="button" class="gf-cho">護符帳をひらく</button>`;
  gofuWrap.hidden=false;if(typeof sGa==="function")sGa("gofu_open",{from:from||"",tier:GOFU_TIERS[g.t].k});
  const card=gofuWrap.querySelector(".gf-card");
  if(fresh){const flip=()=>{if(card.classList.contains("open"))return;card.classList.add("open");if(typeof sfx==="function")sfx("pick");g.seen=true;try{localStorage.setItem(GOFU_KEY,JSON.stringify(g))}catch(e){}
      const m=gofuWrap.querySelector(".gf-meta");if(g.isNew&&m)setTimeout(()=>{m.innerHTML=`<span class="gf-new">新しい護符</span>護符帳 <b>${gofuHave()}</b> / ${GOFU_ALL.length}　・　つづけて <b>${gStreak()}</b> 日目`},700);gofuPaint()};
    card.addEventListener("click",flip);setTimeout(flip,reducedG()?0:1400)}
  clearInterval(gofuT);gofuT=setInterval(()=>{const el=gofuWrap.querySelector(".gf-cd");if(el)el.textContent=gofuLeft();if(GOFU&&GOFU.d!==gDay()){gofuClose()}},30000)}
const reducedG=()=>matchMedia("(prefers-reduced-motion:reduce)").matches;
function gofuClose(){if(gofuWrap)gofuWrap.hidden=true;clearInterval(gofuT)}
if(gofuWrap)gofuWrap.addEventListener("click",e=>{e.stopPropagation();if(e.target===gofuWrap||(e.target.closest&&e.target.closest(".gf-x")))return gofuClose();
  if(e.target.closest&&e.target.closest(".gf-cho")){gofuClose();if(typeof exOpen==="function"){exOpen();setTimeout(()=>{const c=document.getElementById("gofucho");if(c)c.scrollIntoView({block:"start",behavior:reducedG()?"auto":"smooth"})},60)}}});
addEventListener("keydown",e=>{if(e.key==="Escape")gofuClose()});
/* 本の中のくじの頁の札、本棚の札：押すと護符がひらく（本の頁送りより先に受けとる） */
document.addEventListener("click",e=>{const t=e.target.closest&&e.target.closest(".gofutag");if(!t)return;e.preventDefault();e.stopPropagation();gofuOpen(t.dataset.from||"tag")},true);
var gofuBtn=document.getElementById("gofubtn");
function gofuPaint(){if(!GOFU_READY||!gofuBtn)return;const done=typeof KUJI!=="undefined"&&KUJI&&KUJI.d===gDay();gofuBtn.hidden=!done;if(!done)return;const g=gofuGet();
  gofuBtn.className=`gofutag gofubtn gf-${GOFU_TIERS[g.t].k}${g.seen?" seen":""}`;gofuBtn.innerHTML=`<span class="gb-s">護</span><span class="gb-t"><b>${g.seen?gofuItem(g).n:"今夜の護符が届いています"}</b><small>${g.seen?`${GOFU_TIERS[g.t].n}・${gofuLeft()}`:"ふれて、ひらく"}</small></span>`}
/* くじの頁に添える札 */
function gofuTagHTML(){if(!GOFU_READY)return"";const g=gofuGet(),T=GOFU_TIERS[g.t];return`<p class="omilk"><span>今夜の護符</span><button type="button" class="gofutag gf-mini gf-${T.k}" data-from="kuji">${g.seen?`${gofuItem(g).n}・${T.n}`:"ひらいて、受けとる"} ›</button></p>`}
/* 蔵書票の中の護符帳 */
function gofuChoHTML(){if(!GOFU_READY)return"";const have=gofuHave();
  return`<section class="gfcho" id="gofucho"><div class="exk">TALISMANS</div><h3>護符帳</h3><p class="exr"><b>${have} / ${GOFU_ALL.length}</b><span>毎晩0時に、新しい護符がひとつ届きます</span></p>
<div class="gfg">${GOFU_ALL.map(x=>{const c=GOFUCHO[x.n];if(!c)return`<span class="gfi off" title="まだ届いていない護符"><i>${GOFU_POOL[x.p].cat}</i><b>？？？</b></span>`;const T=GOFU_TIERS[c.best];
  return`<a class="gfi gf-${T.k}" href="${amz(x.kw)}" target="_blank" rel="sponsored noopener" data-place="gofucho"><i>${GOFU_POOL[x.p].cat}</i><b>${x.n}</b><small>${T.n}${c.k>1?`・${c.k}回`:""}</small></a>`}).join("")}</div>
<p class="exf">護符をおすと、Amazonの検索結果に移動します（PR）。</p></section>`}
GOFU_READY=true;gofuPaint();
