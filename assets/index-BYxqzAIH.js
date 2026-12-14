(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))a(s);new MutationObserver(s=>{for(const l of s)if(l.type==="childList")for(const o of l.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&a(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const l={};return s.integrity&&(l.integrity=s.integrity),s.referrerPolicy&&(l.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?l.credentials="include":s.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(s){if(s.ep)return;s.ep=!0;const l=e(s);fetch(s.href,l)}})();const ct=50/32,w=71,st=2400,A=49,Ut=49,Nt=6,at=.08,L=900,Ot=3,Tt=8.02,ut=29,P=1070,J=1319,W=1051,Y=1300,V=3,M=3482,Lt=200;function b(t){const n=t.trim().split(":");return parseInt(n[0],10)*60+parseInt(n[1],10)}function jt(t){const n=[];return t.forEach((e,a)=>{const s=n[n.length-1];a>0&&e.shubetsu!=="RB"&&!!s&&s.rb&&s.rows.every(o=>o.shubetsu==="RB")&&b(e.jikoku)-b(s.rows[s.rows.length-1].jikoku)>=0&&b(e.jikoku)-b(s.rows[s.rows.length-1].jikoku)<=1?s.rows.push(e):a===0||e.shubetsu==="RB"||e.g>=2?n.push({g0:e.g,rows:[e],rb:e.shubetsu==="RB",chainStart:!1,firstIndex:a}):s.rows.push(e)}),n.forEach((e,a)=>{e.chainStart=a===0||e.rb||e.g0>w}),n}function Ct(t){if(t.length===0)return null;const n=jt(t),e=[];let a=0,s=1/0;const l=t.map(()=>null),o=[],c=[];let g=0,m=-1;for(const p of n){p.chainStart&&(e.push({startIndex:p.firstIndex,n:0,d:0,hw:!1,hg2:!1,mk:!1,lr:null,lrPre:0,pa:null,last:null,nr:0,rawCut:!1}),o.push(0),c.push(0));const d=e[e.length-1];d.n+=1,p.rows.forEach((u,_)=>{const v=u.medals-u.g*ct,$=d.lr;if($!==null&&$.shubetsu!=="RB"&&$.medals<=Ut){const S={hg:(b(u.jikoku)-b($.jikoku))*12.5-u.g,haru:null,mk:!1,pre:d.lrPre};b(u.jikoku)-b($.jikoku)-u.g*at>=Nt&&(d.hw=u.medals>=A+1&&u.g<=1,d.hg2=u.medals>=A+1&&u.g>=2,S.haru=d.hw?"seikou":"shippai"),l[m]=S}if($!==null&&$.shubetsu!=="RB"&&$.medals<=A){const S=b(u.jikoku)-b($.jikoku)-u.g*at;Ot<=S&&S<Tt&&d.lrPre>=L&&u.medals<=ut&&(d.mk=!0,l[m].mk=!0)}o[o.length-1]+=u.medals,p.chainStart&&_===0||(c[c.length-1]+=u.g),m=g,g+=1,d.lr=u,d.lrPre=d.d,d.last=u.medals,d.nr+=1,u.shubetsu!=="RB"&&u.medals<=A&&!(p.chainStart&&_===0)&&(d.pa=d.d),d.d+=p.chainStart&&_===0?u.medals:v,a+=v,s=Math.min(s,Math.abs(a-st)),a>=st&&(d.rawCut=!0,a=0)})}const i=e[e.length-1];return{chainStartIndex:i.startIndex,ren:i.n,d:i.d,pa:i.pa,last:i.last,nr:i.nr,hw:i.hw,mk:i.mk,rawCut:i.rawCut,dmin:s,m:o[o.length-1],gsum:c[c.length-1],notes:l}}function lt(t,n){const e=!t.hw&&!n,a=e&&P<=t.d&&t.d<=J&&t.pa!==null&&t.pa>=L,s=e&&W<=t.d&&t.d<=Y&&t.last!==null&&t.last<=A&&t.nr>=V,l=e&&t.mk&&t.d<=M;return{h1a:a,h1b:s,h1:a||s,h2:l}}const dt=/^([0-2]?\d):([0-5]\d)$/;function X(t){let n=t.trim().replace(/：/g,":");/^\d{3,4}$/.test(n)&&(n=n.slice(0,n.length-2)+":"+n.slice(-2));const e=dt.exec(n);if(!e)return null;const a=parseInt(e[1],10);return a>29?null:`${String(a).padStart(2,"0")}:${e[2]}`}function Bt(t){return t.shubetsu==="RB"||t.g>w}function xt(t,n=e=>e+1){const e=[];if(t.forEach((a,s)=>{dt.test(a.jikoku)||e.push(`${n(s)}番目の当選の時刻が読めません（10:22 か 1022 の形）`),(!Number.isInteger(a.g)||a.g<0)&&e.push(`${n(s)}番目の当選のスタートは0以上の整数で入れてください`),Number.isInteger(a.medals)||e.push(`${n(s)}番目の当選の出玉は整数で入れてください（マイナスも可）`)}),e.length)return e;for(let a=1;a<t.length;a++)b(t[a].jikoku)<b(t[a-1].jikoku)&&e.push(`${n(a)}番目の当選の時刻が、${n(a-1)}番目の当選より前です。新しい当選を上に、古い当選を下に入れてください`);return e}function Mt(t,n,e,a=s=>s+1){const s={status:"empty",errors:[],kiso:null,hantei:null,cutMatters:!1,autoCut:null,cutUsed:null,cutSource:"none"};if(t.length===0)return s;const l=xt(t,a);if(l.length)return{...s,status:"error",errors:l};if(!n&&!Bt(t[0]))return{...s,status:"need_start"};const o=Ct(t),c=lt(o,!1),g=c.h1||c.h2,m=n&&o.dmin>Lt?o.rawCut:null;if(!g)return{...s,status:"higaitou",kiso:o,hantei:c,cutMatters:g,autoCut:m,cutUsed:null,cutSource:"none"};let i=null,p="none";if(e==="ari"||e==="nashi"?(i=e==="ari",p="answer"):m!==null&&(i=m,p="auto"),i===null)return{...s,status:"cut_needed",kiso:o,hantei:c,cutMatters:g,autoCut:m,cutUsed:null,cutSource:"none"};const d=lt(o,i);return{status:d.h1||d.h2?"gaitou":"higaitou",errors:[],kiso:o,hantei:d,cutMatters:g,autoCut:m,cutUsed:i,cutSource:p}}function Ht(t){const n=t.replace(/[，、\t]/g," ").replace(/,/g," ").trim().split(/\s+/).filter(l=>l.length>0);if(n.length===0)return null;let e=null,a=null;const s=[];for(const l of n){const o=l.replace(/[０-９]/g,m=>String.fromCharCode(m.charCodeAt(0)-65248)).replace(/[－−ー]/g,"-"),c=o.toUpperCase();if(c==="BB"||c==="RB"||c==="ART"||c==="AT"){a=c==="AT"?"ART":c;continue}if(/[:：]/.test(o)){if(e=X(o),e===null)return null;continue}const g=o.replace(/[GgＧ枚]$/,"");if(/^-?\d+$/.test(g)){s.push(parseInt(g,10));continue}return null}return e===null||a===null||s.length!==2?null:{jikoku:e,g:s[0],medals:s[1],shubetsu:a}}const ft=["0d340409494c9514a7990072e309b8a191e9313f0c078d1ba4267169ccc454ae"],pt="zegapain_haru_checker_unlock_v1";function ht(t){return t.trim().toUpperCase()}function ot(t){let n="";for(const e of t)n+=e.toString(16).padStart(2,"0");return n}async function gt(t){const n=new TextEncoder().encode(t),e=globalThis.crypto?.subtle;if(e){const a=await e.digest("SHA-256",n);return ot(new Uint8Array(a))}return ot(Ft(n))}async function zt(t,n=ft){const e=ht(t);if(!e)return!1;const a=await gt(e);return n.some(s=>s.toLowerCase()===a)}function Kt(t=ft){try{const n=localStorage.getItem(pt);return!!n&&t.some(e=>e.toLowerCase()===n.toLowerCase())}catch{return!1}}async function Dt(t){try{return localStorage.setItem(pt,await gt(ht(t))),null}catch{return"ブラウザに保存できませんでした。次回も解除キーの入力が必要です。"}}const qt=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function Ft(t){const n=t.length,e=(n+8>>6<<6)+64,a=new Uint8Array(e);a.set(t),a[n]=128;const s=new DataView(a.buffer);s.setUint32(e-4,n*8>>>0),s.setUint32(e-8,Math.floor(n*8/4294967296));const l=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),o=new Uint32Array(64),c=(i,p)=>i>>>p|i<<32-p;for(let i=0;i<e;i+=64){for(let h=0;h<16;h++)o[h]=s.getUint32(i+h*4);for(let h=16;h<64;h++){const D=c(o[h-15],7)^c(o[h-15],18)^o[h-15]>>>3,q=c(o[h-2],17)^c(o[h-2],19)^o[h-2]>>>10;o[h]=o[h-16]+D+o[h-7]+q>>>0}let[p,d,u,_,v,$,S,K]=l;for(let h=0;h<64;h++){const D=c(v,6)^c(v,11)^c(v,25),q=v&$^~v&S,nt=K+D+q+qt[h]+o[h]>>>0,_t=c(p,2)^c(p,13)^c(p,22),Gt=p&d^p&u^d&u,It=_t+Gt>>>0;K=S,S=$,$=v,v=_+nt>>>0,_=u,u=d,d=p,p=nt+It>>>0}l[0]+=p,l[1]+=d,l[2]+=u,l[3]+=_,l[4]+=v,l[5]+=$,l[6]+=S,l[7]+=K}const g=new Uint8Array(32),m=new DataView(g.buffer);for(let i=0;i<8;i++)m.setUint32(i*4,l[i]);return g}const mt="zegapain_haru_checker_input_v3",Pt=["zegapain_haru_checker_input_v2"],j=10,$t=5,it=2;function Jt(){return{jikoku:"",g:"",medals:"",shubetsu:"ART"}}function U(t){return!t.jikoku.trim()&&!t.g.trim()&&!t.medals.trim()}function Wt(t){return!!t.jikoku.trim()&&!!t.g.trim()&&!!t.medals.trim()}function tt(t,n){const e=t.slice();let a=0;for(let s=e.length-1;s>=0&&U(e[s]);s--)a++;for(;a>it&&e.length>n;)e.pop(),a--;for(;a<it||e.length<n;)e.push(Jt()),a++;return e}function rt(){return{entries:tt([],j),minRows:j,fullDay:!1,cut:"auto",bulkOrder:"new",zenkai:""}}function Yt(){try{Pt.forEach(s=>localStorage.removeItem(s));const t=localStorage.getItem(mt);if(!t)return rt();const n=JSON.parse(t),e=Array.isArray(n.entries)?n.entries.filter(s=>s&&typeof s=="object").map(s=>({jikoku:String(s.jikoku??""),g:String(s.g??""),medals:String(s.medals??""),shubetsu:["BB","RB","ART"].includes(String(s.shubetsu))?s.shubetsu:"ART"})):[],a=Number.isInteger(n.minRows)&&n.minRows>=j&&n.minRows<=200?n.minRows:j;return{entries:tt(e,a),minRows:a,fullDay:typeof n.fullDay=="boolean"?n.fullDay:!1,cut:n.cut==="ari"||n.cut==="nashi"?n.cut:"auto",bulkOrder:n.bulkOrder==="old"?"old":"new",zenkai:typeof n.zenkai=="string"?n.zenkai:""}}catch{return rt()}}function Vt(){let t=-1;r.entries.forEach((a,s)=>{U(a)||(t=s)});const n=t>=0&&!Wt(r.entries[t]),e=[];return r.entries.forEach((a,s)=>{U(a)||n&&s===t||e.push({r:{jikoku:X(a.jikoku)??a.jikoku.trim(),g:Z(a.g),medals:Z(a.medals),shubetsu:a.shubetsu},i:s})}),e.reverse(),{rows:e.map(a=>a.r),slot:e.map(a=>a.i),pending:n?t:null}}function Zt(t){return{jikoku:t.jikoku,g:String(t.g),medals:String(t.medals),shubetsu:t.shubetsu}}let r=Yt(),H=null,C="",I=[],F=null;function z(){try{localStorage.setItem(mt,JSON.stringify(r))}catch{H="ブラウザに保存できませんでした。画面を閉じると入力が消えます。"}}function G(){z(),B()}const k=document.getElementById("app");let bt=Kt(),N=null,O=!1;function R(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function y(t){const n=(Math.round(t*1e4)/1e4).toString(),[e,a]=n.split("."),s=e.startsWith("-"),l=(s?e.slice(1):e).replace(/\B(?=(\d{3})+(?!\d))/g,",");return`${s?"-":""}${l}${a?"."+a:""}`}function T(t){return`${y(t)}枚`}function x(t){return t?"あり":"なし"}function E(t){return t===null?'<span class="mk-none">－</span>':t?'<span class="ok">○</span>':'<span class="ng">×</span>'}function f(t){return`<strong class="fixed">${typeof t=="number"?t.toLocaleString():t}</strong>`}const kt=`
  <footer class="foot">
    <div>判定は、実戦データ統合表のハル決戦失敗後①②と同じ式で計算しています。</div>
    <div class="foot-disclaimer">本ツールの判定結果は参考情報です。実際の遊技における判断と結果は、すべて利用者ご自身の責任となります。判定結果に基づく損失について、作成者は一切の責任を負いません。</div>
  </footer>`,vt=`
  <header class="top">
    <div class="brand-title">ゼーガペインETR ハル決戦失敗後判定</div>
    <div class="brand-sub">端末内で計算します。通信は行いません。</div>
  </header>`;function Qt(){k.innerHTML=`
    ${vt}
    <main class="layout one">
      <section class="panel unlock-panel">
        <h2>パスワードの入力</h2>
        <p class="hint">noteの記事に書かれたパスワードを入力してください。一度入力すると、このブラウザでは次回から入力不要です。</p>
        <form id="unlock-form" class="unlock-form" autocomplete="off">
          <input id="unlock-input" class="unlock-input" type="text" inputmode="latin" autocapitalize="characters" spellcheck="false" placeholder="パスワード" aria-label="パスワード" ${O?"disabled":""} />
          <button type="submit" class="btn btn-primary" ${O?"disabled":""}>使い始める</button>
        </form>
        ${N?`<div class="err" role="alert">${R(N)}</div>`:""}
      </section>
    </main>
    ${kt}`;const t=k.querySelector("#unlock-form"),n=k.querySelector("#unlock-input");n.focus(),t.addEventListener("submit",async e=>{if(e.preventDefault(),O)return;const a=n.value;O=!0;try{if(await zt(a)){const s=await Dt(a);bt=!0,N=null,s&&(H=s)}else N="パスワードが違います"}catch{N="パスワードを確認できませんでした"}finally{O=!1}B()})}function Xt(t,n,e){return`<div class="segs" role="group" aria-label="種別">${["BB","RB","ART"].map(a=>`<button type="button" class="seg ${n===a?"selected":""}" data-action="${t}" data-type="${a}" ${e!==void 0?`data-idx="${e}"`:""}>${a}</button>`).join("")}</div>`}function yt(t,n){const e=new Set,a=new Map,s=t.kiso;if(s){for(let l=s.chainStartIndex;l<n.length;l++)e.add(n[l]);s.notes.forEach((l,o)=>{l&&o>=s.chainStartIndex&&a.set(n[o],l)})}return{inChain:e,notes:a}}function wt(t){if(!t)return"";const n=`次の当選まで <strong>${y(t.hg)}G</strong>`;let e;return t.haru==="seikou"?e='<span class="tag tag-win">ハル決戦成功</span>':t.mk?e='<span class="tag tag-lose">ハル決戦失敗（②）</span>':t.haru==="shippai"?e='<span class="tag tag-lose2">ハル決戦失敗</span>':e='<span class="tag tag-none">ハル決戦なし</span>',`${e}<span class="note-g">${n}</span>`}function te(t){return r.entries.map((n,e)=>{const a=e+1,s=`${a}番目の当選`,l=o=>e===0?`placeholder="${o}"`:"";return`
      <div class="entry ${t.inChain.has(e)?"in-chain":""}" data-slot="${e}">
        <div class="e-no">${a}${e===0?'<span class="e-new">最新</span>':""}</div>
        <label class="e-f e-time"><span class="e-lab">当選時刻</span>
          <input class="cell" data-field="jikoku" data-idx="${e}" value="${R(n.jikoku)}" inputmode="numeric" ${l("17:45")} aria-label="${s}の当選時刻" /></label>
        <label class="e-f e-g"><span class="e-lab">スタート</span>
          <input class="cell" data-field="g" data-idx="${e}" value="${R(n.g)}" inputmode="numeric" ${l("1")} aria-label="${s}のスタート" /></label>
        <label class="e-f e-m"><span class="e-lab">出玉</span>
          <input class="cell" data-field="medals" data-idx="${e}" value="${R(n.medals)}" inputmode="text" ${l("12")} aria-label="${s}の出玉" /></label>
        <div class="e-f e-type"><span class="e-lab">種別</span>${Xt("row-type",n.shubetsu,e)}</div>
        <div class="e-del">${U(n)?"":`<button type="button" class="btn btn-ghost" data-action="row-del" data-idx="${e}" aria-label="${s}を消す">消す</button>`}</div>
        <div class="e-note" data-note="${e}">${wt(t.notes.get(e))}</div>
      </div>`}).join("")}function ee(t,n){return`
    <section class="panel input-panel">
      <h2>前回の連チャンの当選履歴</h2>
      <ol class="how">
        <li>データカウンターの当選履歴を、表示と同じ<strong>新しい順</strong>に、上の欄から入れます。<strong>1番目が最新の当選</strong>です。</li>
        <li>前回の連チャンの当選を<strong>全て</strong>入れます。連チャンの最初の当選（RBか、スタート${f(w+1+"G")}以上の当選）まで入れれば判定できます。</li>
        <li>現在ゲーム数は入れません（判定に使いません）。ただし、スタート${f(w+"G")}以下の当選は前回の連チャンに入るため、現在ゲーム数が${f(w+"G")}以下の台は、次の当選で連チャンが続き、判定が変わる場合があります。</li>
        <li>当選時刻は、ハル決戦の成功と失敗の見分けに使います。アプリがゲーム数に直し、各当選の下に表示します。</li>
        <li>出玉がマイナスの当選も、そのまま入れます。</li>
      </ol>
      <label class="zenkai">
        <span class="zenkai-lab">前回獲得枚数（データカウンターの表示。入れなくても判定できます）</span>
        <span class="zenkai-in"><input class="cell" id="zenkai" data-field="zenkai" value="${R(r.zenkai)}" inputmode="numeric" placeholder="1500" aria-label="前回獲得枚数" /><span>枚</span></span>
      </label>
      <label class="check">
        <input type="checkbox" data-action="fullday" ${r.fullDay?"checked":""} />
        <span>当日の最初の当選まで全て入れた（一番下の当選が当日の最初の当選。有利区間切断を自動で計算します）</span>
      </label>
      <div class="entries">${te(t)}</div>
      <p class="hint">色の付いた当選が、判定する連チャンです。全て埋まると、下に空の欄が増えます。</p>
      <div class="add-actions">
        <button type="button" class="btn btn-primary" data-action="add-rows">欄を${$t}つ増やす</button>
        <button type="button" class="btn btn-danger" data-action="clear" ${n?"":"disabled"}>全て消す</button>
      </div>
      <details class="bulk" ${C||I.length?"open":""}>
        <summary>まとめて入力（データの写しを貼り付ける）</summary>
        <p class="hint">当選ごとに「当選時刻 スタート 出玉 種別」を空白で区切り、改行して書きます（例：17:45 1 12 ART）。</p>
        <textarea id="bulk-text" rows="6" spellcheck="false" placeholder="${r.bulkOrder==="new"?"17:57 0 84 ART&#10;17:45 1 12 ART":"17:45 1 12 ART&#10;17:57 0 84 ART"}">${R(C)}</textarea>
        <div class="bulk-row">
          <span>貼った履歴の並び</span>
          <div class="segs">
            <button type="button" class="seg ${r.bulkOrder==="new"?"selected":""}" data-action="bulk-order" data-order="new">上が新しい</button>
            <button type="button" class="seg ${r.bulkOrder==="old"?"selected":""}" data-action="bulk-order" data-order="old">上が古い</button>
          </div>
        </div>
        <div class="add-actions">
          <button type="button" class="btn btn-primary" data-action="bulk-replace">今の履歴と置き換える</button>
          <button type="button" class="btn" data-action="bulk-append">今の履歴より古い当選として下に足す</button>
        </div>
        ${I.length?`<div class="err" role="alert">${I.map(R).join("<br>")}</div>`:""}
      </details>
    </section>`}function ne(t){if(!t.cutMatters)return"";let n;r.fullDay?t.autoCut===null?n="区間差枚が2,400枚に近く、履歴からは決められません。あり、なしを選んでください。":n=`履歴からの計算：${x(t.autoCut)}`:n="当日の最初の当選まで入れると、履歴から計算します。";const e=(a,s)=>`<button type="button" class="seg ${r.cut===a?"selected":""}" data-action="cut" data-cut="${a}">${s}</button>`;return`
    <div class="cut ${t.status==="cut_needed"?"cut-need":""}">
      <div class="cut-q">判定する連チャンの中で、有利区間切断（区間差枚+2,400枚に届いて有利区間が終わる）がありましたか。</div>
      <div class="segs">${e("auto","履歴から計算")}${e("ari","あり")}${e("nashi","なし")}</div>
      <div class="hint">${R(n)}</div>
    </div>`}function se(){const t=Z(r.zenkai);return Number.isNaN(t)?null:t}function St(t,n){const e=n.pending!==null&&t.status!=="error",a=n.slot.length?n.slot[0]+1:0;let s;if(e)s=`<div class="status st-empty">${n.pending+1}番目の当選を入力中です<span class="status-sub">当選時刻、スタート、出玉を入れると判定します</span></div>`;else if(t.status==="empty")s='<div class="status st-empty">当選履歴を入れてください<span class="status-sub">1番目の欄に最新の当選を入れます</span></div>';else if(t.status==="error")s='<div class="status st-error">入力を直してください</div>';else if(t.status==="need_start")s=`<div class="status st-empty">さらに古い当選を下の欄に入れてください<span class="status-sub">一番下の当選（${a}番目）が、RBかスタート${w+1}G以上の当選になるまで入れます。当日の最初の当選まで入れた時は「当日の最初の当選まで全て入れた」にチェックを入れます。</span></div>`;else if(t.status==="cut_needed")s='<div class="status st-hold">有利区間切断の有無を選んでください</div>';else if(t.status==="gaitou"){const i=t.hantei;s=`<div class="status st-ok">${i.h1&&i.h2?"ハル決戦失敗後①と②":i.h1?"ハル決戦失敗後①":"ハル決戦失敗後②"}<span class="status-sub">ハル決戦失敗後です</span></div>`}else s='<div class="status st-ng">該当しません<span class="status-sub">ハル決戦失敗後ではありません</span></div>';const l=!e&&(t.status==="gaitou"||t.status==="higaitou"||t.status==="cut_needed")?t.kiso:null,o=i=>l?i(l):null;let c="",g=E(null);if(t.status==="error")c=`<ul class="errs">${t.errors.map(i=>`<li>${R(i)}</li>`).join("")}</ul>`;else if(l){const i=t.cutMatters?t.cutUsed===null?"未選択":`${x(t.cutUsed)}（${t.cutSource==="auto"?"履歴から計算":"選んだ値"}）`:"判定に関係しません";g=t.cutMatters?t.cutUsed===null?'<span class="hold">？</span>':E(t.cutUsed===!1):"―";const p=n.slot[n.slot.length-1]+1,d=n.slot[l.chainStartIndex]+1,u=se(),_=u!==null&&u!==l.m?`<div class="warn">入れた前回獲得枚数（${T(u)}）が、判定する連チャンの出玉の合計（${T(l.m)}）と合いません。当選の入れ漏れや、出玉の誤りが無いか確かめてください。</div>`:"";c=`
      <table class="kiso">
        <tr><th>判定する連チャン</th><td>${p}番目から${d}番目の当選（${l.nr}回）</td></tr>
        <tr><th>前回獲得枚数（連チャンの出玉の合計）</th><td>${T(l.m)}</td></tr>
        <tr><th>2番目以降の当選のスタートの合計</th><td>${l.gsum.toLocaleString()}G</td></tr>
        <tr><th>連チャンの差枚</th><td><strong class="big">${T(l.d)}</strong><div class="calc">${y(l.m)} − ${l.gsum.toLocaleString()} × 50/32 ＝ ${y(l.d)}</div></td></tr>
        <tr><th>最後の出玉${A}枚以下の当選の直前の差枚</th><td>${l.pa===null?"該当する当選なし":T(l.pa)}</td></tr>
        <tr><th>連チャンの最後の当選の出玉</th><td>${l.last===null?"―":`${l.last}枚`}</td></tr>
        <tr><th>ハル決戦成功</th><td>${x(l.hw)}</td></tr>
        <tr><th>ハル決戦失敗（②）</th><td>${x(l.mk)}</td></tr>
        <tr><th>有利区間切断</th><td>${i}</td></tr>
      </table>
      ${_}`}const m=`
      ${c}
      <div class="conds">
        <div class="cond">
          <div class="cond-title">共通（2つとも必要）</div>
          <ul>
            <li>${E(o(i=>!i.hw))} 連チャンの最後のハル決戦が成功していない</li>
            <li>${g} 有利区間切断が無い</li>
          </ul>
        </div>
        <div class="cond">
          <div class="cond-title">① その1</div>
          <ul>
            <li>${E(o(i=>P<=i.d&&i.d<=J))} 連チャンの差枚が${f(y(P))}～${f(y(J))}枚</li>
            <li>${E(o(i=>i.pa!==null&&i.pa>=L))} 最後の出玉${f(A)}枚以下の当選（RB以外）の直前の差枚が${f(L)}枚以上</li>
          </ul>
        </div>
        <div class="cond">
          <div class="cond-title">① その2</div>
          <ul>
            <li>${E(o(i=>W<=i.d&&i.d<=Y))} 連チャンの差枚が${f(y(W))}～${f(y(Y))}枚</li>
            <li>${E(o(i=>i.last!==null&&i.last<=A))} 連チャンの最後の当選の出玉が${f(A)}枚以下</li>
            <li>${E(o(i=>i.nr>=V))} 連チャンの当選が${f(V)}回以上</li>
          </ul>
        </div>
        <div class="cond">
          <div class="cond-title">②</div>
          <ul>
            <li>${E(o(i=>i.mk))} ハル決戦失敗（②）の当選がある</li>
            <li>${E(o(i=>i.d<=M))} 連チャンの差枚が${f(y(M))}枚以下</li>
          </ul>
        </div>
      </div>
      <p class="hint">共通の2つを満たし、①その1、①その2、②のどれか1つの条件を全て満たすと、ハル決戦失敗後です。</p>`;return`
    <section class="panel result-panel" aria-live="polite">
      <h2>判定</h2>
      ${s}
      ${l?ne(t):""}
      ${m}
    </section>`}function ae(){return`
    <section class="panel words">
      <h2>言葉の意味</h2>
      <ol>
        <li><strong>連チャン</strong>：RBか、スタート${f(w+1+"G")}以上の当選から始まり、スタート${f(w+"G")}以下の当選が続く間の当選です。次にRBか${f(w+1+"G")}以上の当選が来ると、新しい連チャンになります。</li>
        <li><strong>前回獲得枚数</strong>：判定する連チャンの全ての当選の出玉の合計です。アプリが履歴から計算します。</li>
        <li><strong>連チャンの差枚</strong>：前回獲得枚数から、2番目以降の当選のスタートの合計 × 50/32 枚を引いた枚数です。最初の当選のスタートは引きません。
          <div class="ex">例：前回獲得枚数 1,500枚、2番目以降のスタートの合計 64G → 1,500 − 64 × 50/32 ＝ 1,400枚</div>
          ①と②の${f(y(M))}枚などの枚数は、前回獲得枚数ではなく、この差枚です。</li>
        <li><strong>次の当選までのゲーム数</strong>：RB以外で出玉${f(A)}枚以下の当選について、次の当選までに回ったゲーム数のうち、次の当選のスタートに数えられない分です。データカウンターに出ないため、アプリが2つの当選時刻の差から逆算し、各当選の下に表示します。<div class="ex">逆算：時刻の差（分）× ${f(12.5)} − 次の当選のスタート。12.5は1分で回るゲーム数（1G 4.8秒）で、6分は${f("75G")}です。</div><div class="ex">休憩した時間も時刻の差に入るため、この数は回せた最も多いゲーム数です。休憩の入った台を含む全ての履歴で、①は213件中213件、②は259件中259件が次の当選260G以内でした。</div>
          <div class="ex">例：17:45「スタート1G、出玉12枚、ART」の次が17:57「スタート0G、出玉84枚」→ 150G</div>
          <div class="ex">例：10:56「スタート1G、出玉2枚」の次が10:57「スタート0G、出玉82枚」→ 12.5G（75G未満のため、ハル決戦なし）</div></li>
        <li><strong>ハル決戦成功</strong>：次の当選までのゲーム数が${f("75G")}以上で、次の当選がスタート${f("0～1G")}、出玉${f(50)}枚以上の時です。上の17:45の例（150G、次が0Gで84枚）が当たります。連チャンの中で、次の当選までのゲーム数が75G以上の当選が2つ以上ある時は、最後の1つで決まります。</li>
        <li><strong>ハル決戦失敗</strong>：次の当選までのゲーム数が${f("75G")}以上で、ハル決戦成功の形でない時です。</li>
        <li><strong>ハル決戦なし</strong>：次の当選までのゲーム数が${f("75G")}未満で、下のハル決戦失敗（②）の形でもない時です。</li>
        <li><strong>ハル決戦失敗（②）</strong>：次の当選までのゲーム数が${f("37.5～100G")}で、その当選の直前の連チャンの差枚が${f(L)}枚以上、次の当選の出玉が${f(ut)}枚以下の時です。②の判定に使います。</li>
        <li><strong>現在ゲーム数</strong>：判定に使いません。スタート${f(w+"G")}以下で当選すると前回の連チャンに入るため、${f(w+"G")}以下の台は、次の当選で判定が変わる場合があります。</li>
      </ol>
      <p class="hint">50/32は、通常時1Gあたりに減るメダルの枚数（${y(ct)}枚）です。</p>
    </section>`}function Et(){const t=Vt(),n=JSON.stringify([t.rows,r.fullDay]);F!==null&&n!==F&&r.cut!=="auto"&&(r.cut="auto",z()),F=n;const e=a=>t.slot[a]+1;return{r:t,res:Mt(t.rows,r.fullDay,r.cut,e)}}function le(){const t=k.querySelector(".result-panel");if(!t)return;const{r:n,res:e}=Et(),a=document.createElement("div");a.innerHTML=St(e,n);const s=a.firstElementChild;t.replaceWith(s),s.querySelectorAll("button[data-action]").forEach(o=>{o.addEventListener("click",()=>At(o))});const l=yt(e,n.slot);k.querySelectorAll(".entry[data-slot]").forEach(o=>{const c=Number(o.dataset.slot);o.classList.toggle("in-chain",l.inChain.has(c));const g=o.querySelector(".e-note");g&&(g.innerHTML=wt(l.notes.get(c)))})}function B(){if(!bt){Qt();return}r.entries=tt(r.entries,r.minRows);const{r:t,res:n}=Et(),e=document.activeElement;let a=null;e&&k.contains(e)&&e.dataset&&Object.keys(e.dataset).length&&(a=e.tagName.toLowerCase()+Object.entries(e.dataset).map(([l,o])=>`[data-${l.replace(/[A-Z]/g,c=>"-"+c.toLowerCase())}="${CSS.escape(o??"")}"]`).join(""));const s=r.entries.filter(l=>!U(l)).length;k.innerHTML=`
    ${vt}
    ${H?`<div class="notice">${R(H)}</div>`:""}
    <main class="layout">
      ${ee(yt(n,t.slot),s)}
      ${St(n,t)}
      ${ae()}
    </main>
    ${kt}`,ie(),a&&k.querySelector(a)?.focus()}function Z(t){const n=t.trim().replace(/[０-９]/g,e=>String.fromCharCode(e.charCodeAt(0)-65248)).replace(/[－−ー]/g,"-").replace(/[,，枚Gg]/g,"");return/^-?\d+$/.test(n)?parseInt(n,10):NaN}function oe(){const t=C.split(/\r?\n/).filter(a=>a.trim().length>0),n=[],e=[];return t.forEach((a,s)=>{const l=Ht(a);l?n.push(l):e.push(`上から${s+1}番目を読めません：${a.trim()}`)}),I=e,e.length||n.length===0?(e.length||(I=["当選履歴がありません"]),null):r.bulkOrder==="old"?n.reverse():n}function ie(){k.querySelectorAll("input.cell[data-field]").forEach(e=>{const a=()=>{const s=e.dataset.field;if(s==="zenkai"){r.zenkai=e.value;return}const l=r.entries[Number(e.dataset.idx)];l&&(l[s]=s==="jikoku"?X(e.value)??e.value:e.value)};e.addEventListener("input",()=>{a(),z(),le()}),e.addEventListener("change",()=>{a(),z(),et?Q=!0:setTimeout(B,0)})});const t=k.querySelector('input[data-action="fullday"]');t?.addEventListener("change",()=>{r.fullDay=t.checked,G()});const n=k.querySelector("#bulk-text");n?.addEventListener("input",()=>{C=n.value}),k.querySelectorAll("button[data-action]").forEach(e=>{e.addEventListener("click",()=>At(e))})}function At(t){const n=t.dataset.action;if(n==="row-type"){const e=r.entries[Number(t.dataset.idx)];e&&(e.shubetsu=t.dataset.type),G()}else if(n==="row-del")r.entries.splice(Number(t.dataset.idx),1),G();else if(n==="add-rows")r.minRows=Math.min(200,Math.max(r.minRows,r.entries.length)+$t),G();else if(n==="clear")window.confirm("入れた当選履歴と前回獲得枚数を全て消します。よろしいですか。")&&(r.entries=[],r.minRows=j,r.zenkai="",r.cut="auto",G());else if(n==="cut")r.cut=t.dataset.cut,G();else if(n==="bulk-order")r.bulkOrder=t.dataset.order==="old"?"old":"new",G();else if(n==="bulk-replace"||n==="bulk-append"){const e=oe();if(e){const a=n==="bulk-replace"?[]:r.entries.filter(s=>!U(s));r.entries=a.concat(e.map(Zt)),r.cut="auto",C="",I=[]}G()}}let et=!1,Q=!1;document.addEventListener("pointerdown",()=>{et=!0});const Rt=()=>{setTimeout(()=>{et=!1,Q&&(Q=!1,B())},0)};document.addEventListener("pointerup",Rt);document.addEventListener("pointercancel",Rt);"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});B();
