(function(){const n=document.createElement("link").relList;if(n&&n.supports&&n.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))l(s);new MutationObserver(s=>{for(const a of s)if(a.type==="childList")for(const o of a.addedNodes)o.tagName==="LINK"&&o.rel==="modulepreload"&&l(o)}).observe(document,{childList:!0,subtree:!0});function e(s){const a={};return s.integrity&&(a.integrity=s.integrity),s.referrerPolicy&&(a.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?a.credentials="include":s.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function l(s){if(s.ep)return;s.ep=!0;const a=e(s);fetch(s.href,a)}})();const Et=50/32,U=71,tt=2400,m=49,At=49,Rt=6,et=.08,_=900,_t=3,Ut=6.5,Ot=29,q=1070,P=1319,F=1051,J=1300,z=3,W=3482,It=200;function b(t){const n=t.trim().split(":");return parseInt(n[0],10)*60+parseInt(n[1],10)}function jt(t){const n=[];return t.forEach((e,l)=>{const s=n[n.length-1];l>0&&e.shubetsu!=="RB"&&!!s&&s.rb&&s.rows.every(o=>o.shubetsu==="RB")&&b(e.jikoku)-b(s.rows[s.rows.length-1].jikoku)>=0&&b(e.jikoku)-b(s.rows[s.rows.length-1].jikoku)<=1?s.rows.push(e):l===0||e.shubetsu==="RB"||e.g>=2?n.push({g0:e.g,rows:[e],rb:e.shubetsu==="RB",chainStart:!1,firstIndex:l}):s.rows.push(e)}),n.forEach((e,l)=>{e.chainStart=l===0||e.rb||e.g0>U}),n}function Bt(t){if(t.length===0)return null;const n=jt(t),e=[];let l=0,s=1/0;for(const o of n){o.chainStart&&e.push({startIndex:o.firstIndex,n:0,d:0,hw:!1,hg2:!1,mk:!1,lr:null,lrPre:0,pa:null,last:null,nr:0,rawCut:!1});const r=e[e.length-1];r.n+=1,o.rows.forEach((u,p)=>{const i=u.medals-u.g*Et,d=r.lr;if(d!==null&&d.shubetsu!=="RB"&&d.medals<=At&&b(u.jikoku)-b(d.jikoku)-u.g*et>=Rt&&(r.hw=u.medals>=m+1&&u.g<=1,r.hg2=u.medals>=m+1&&u.g>=2),d!==null&&d.shubetsu!=="RB"&&d.medals<=m){const v=b(u.jikoku)-b(d.jikoku)-u.g*et;_t<=v&&v<Ut&&r.lrPre>=_&&u.medals<=Ot&&(r.mk=!0)}r.lr=u,r.lrPre=r.d,r.last=u.medals,r.nr+=1,u.shubetsu!=="RB"&&u.medals<=m&&!(o.chainStart&&p===0)&&(r.pa=r.d),r.d+=o.chainStart&&p===0?u.medals:i,l+=i,s=Math.min(s,Math.abs(l-tt)),l>=tt&&(r.rawCut=!0,l=0)})}const a=e[e.length-1];return{chainStartIndex:a.startIndex,ren:a.n,d:a.d,pa:a.pa,last:a.last,nr:a.nr,hw:a.hw,mk:a.mk,rawCut:a.rawCut,dmin:s}}function nt(t,n){const e=!t.hw&&!n,l=e&&q<=t.d&&t.d<=P&&t.pa!==null&&t.pa>=_,s=e&&F<=t.d&&t.d<=J&&t.last!==null&&t.last<=m&&t.nr>=z,a=e&&t.mk&&t.d<=W;return{h1a:l,h1b:s,h1:l||s,h2:a}}const it=/^([0-2]?\d):([0-5]\d)$/;function V(t){let n=t.trim().replace(/：/g,":");/^\d{3,4}$/.test(n)&&(n=n.slice(0,n.length-2)+":"+n.slice(-2));const e=it.exec(n);if(!e)return null;const l=parseInt(e[1],10);return l>29?null:`${String(l).padStart(2,"0")}:${e[2]}`}function Nt(t,n){const e=[];if(t.forEach((l,s)=>{it.test(l.jikoku)||e.push(`${s+1}番目の当選の時間が読めません（10:22 か 1022 の形）`),(!Number.isInteger(l.g)||l.g<0)&&e.push(`${s+1}番目の当選のスタートは0以上の整数で入れてください`),Number.isInteger(l.medals)||e.push(`${s+1}番目の当選の出玉は整数で入れてください（マイナスも可）`)}),e.length)return e;for(let l=1;l<t.length;l++)b(t[l].jikoku)<b(t[l-1].jikoku)&&e.push(`${l+1}番目の当選の時間が、1つ前の当選より前です。古い順に並べてください`);if(!n&&t.length>0){const l=t[0];l.shubetsu==="RB"||l.g>U||e.push(`1番目は、連チャンの最初の当選（RBか、スタート${U+1}G以上の当選）にしてください。1番目が当日の最初の当選なら「当日の最初の当選から全て入れた」にチェックを入れてください`)}return e}function Lt(t,n,e){const l={status:"empty",errors:[],kiso:null,hantei:null,cutMatters:!1,autoCut:null,cutUsed:null,cutSource:"none"};if(t.length===0)return l;const s=Nt(t,n);if(s.length)return{...l,status:"error",errors:s};const a=Bt(t),o=nt(a,!1),r=o.h1||o.h2,u=n&&a.dmin>It?a.rawCut:null;if(!r)return{...l,status:"higaitou",kiso:a,hantei:o,cutMatters:r,autoCut:u,cutUsed:null,cutSource:"none"};let p=null,i="none";if(e==="ari"||e==="nashi"?(p=e==="ari",i="answer"):u!==null&&(p=u,i="auto"),p===null)return{...l,status:"cut_needed",kiso:a,hantei:o,cutMatters:r,autoCut:u,cutUsed:null,cutSource:"none"};const d=nt(a,p);return{status:d.h1||d.h2?"gaitou":"higaitou",errors:[],kiso:a,hantei:d,cutMatters:r,autoCut:u,cutUsed:p,cutSource:i}}function Tt(t){const n=t.replace(/[，、\t]/g," ").replace(/,/g," ").trim().split(/\s+/).filter(a=>a.length>0);if(n.length===0)return null;let e=null,l=null;const s=[];for(const a of n){const o=a.replace(/[０-９]/g,p=>String.fromCharCode(p.charCodeAt(0)-65248)).replace(/[－−ー]/g,"-"),r=o.toUpperCase();if(r==="BB"||r==="RB"||r==="ART"||r==="AT"){l=r==="AT"?"ART":r;continue}if(/[:：]/.test(o)){if(e=V(o),e===null)return null;continue}const u=o.replace(/[GgＧ枚]$/,"");if(/^-?\d+$/.test(u)){s.push(parseInt(u,10));continue}return null}return e===null||l===null||s.length!==2?null:{jikoku:e,g:s[0],medals:s[1],shubetsu:l}}const ut=["0d340409494c9514a7990072e309b8a191e9313f0c078d1ba4267169ccc454ae"],ct="zegapain_haru_checker_unlock_v1";function dt(t){return t.trim().toUpperCase()}function st(t){let n="";for(const e of t)n+=e.toString(16).padStart(2,"0");return n}async function ft(t){const n=new TextEncoder().encode(t),e=globalThis.crypto?.subtle;if(e){const l=await e.digest("SHA-256",n);return st(new Uint8Array(l))}return st(Kt(n))}async function Ct(t,n=ut){const e=dt(t);if(!e)return!1;const l=await ft(e);return n.some(s=>s.toLowerCase()===l)}function Mt(t=ut){try{const n=localStorage.getItem(ct);return!!n&&t.some(e=>e.toLowerCase()===n.toLowerCase())}catch{return!1}}async function xt(t){try{return localStorage.setItem(ct,await ft(dt(t))),null}catch{return"ブラウザに保存できませんでした。次回も解除キーの入力が必要です。"}}const Ht=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function Kt(t){const n=t.length,e=(n+8>>6<<6)+64,l=new Uint8Array(e);l.set(t),l[n]=128;const s=new DataView(l.buffer);s.setUint32(e-4,n*8>>>0),s.setUint32(e-8,Math.floor(n*8/4294967296));const a=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),o=new Uint32Array(64),r=(i,d)=>i>>>d|i<<32-d;for(let i=0;i<e;i+=64){for(let f=0;f<16;f++)o[f]=s.getUint32(i+f*4);for(let f=16;f<64;f++){const H=r(o[f-15],7)^r(o[f-15],18)^o[f-15]>>>3,K=r(o[f-2],17)^r(o[f-2],19)^o[f-2]>>>10;o[f]=o[f-16]+H+o[f-7]+K>>>0}let[d,v,E,M,y,j,B,x]=a;for(let f=0;f<64;f++){const H=r(y,6)^r(y,11)^r(y,25),K=y&j^~y&B,X=x+H+K+Ht[f]+o[f]>>>0,yt=r(d,2)^r(d,13)^r(d,22),wt=d&v^d&E^v&E,St=yt+wt>>>0;x=B,B=j,j=y,y=M+X>>>0,M=E,E=v,v=d,d=X+St>>>0}a[0]+=d,a[1]+=v,a[2]+=E,a[3]+=M,a[4]+=y,a[5]+=j,a[6]+=B,a[7]+=x}const u=new Uint8Array(32),p=new DataView(u.buffer);for(let i=0;i<8;i++)p.setUint32(i*4,a[i]);return u}const ht="zegapain_haru_checker_input_v2",lt=5,at=2;function Gt(){return{jikoku:"",g:"",medals:"",shubetsu:"ART"}}function L(t){return!t.jikoku.trim()&&!t.g.trim()&&!t.medals.trim()}function Z(t){const n=t.slice();let e=0;for(let l=n.length-1;l>=0&&L(n[l]);l--)e++;for(;e>at&&n.length>lt;)n.pop(),e--;for(;e<at||n.length<lt;)n.push(Gt()),e++;return n}function G(){return{entries:Z([]),fullDay:!1,cut:"auto",bulkOrder:"new"}}function Dt(){try{const t=localStorage.getItem(ht);if(!t)return G();const n=JSON.parse(t),e=G(),l=Array.isArray(n.entries)?n.entries.filter(s=>s&&typeof s=="object").map(s=>({jikoku:String(s.jikoku??""),g:String(s.g??""),medals:String(s.medals??""),shubetsu:["BB","RB","ART"].includes(String(s.shubetsu))?s.shubetsu:"ART"})):[];return{entries:Z(l),fullDay:typeof n.fullDay=="boolean"?n.fullDay:e.fullDay,cut:n.cut==="ari"||n.cut==="nashi"?n.cut:"auto",bulkOrder:n.bulkOrder==="old"?"old":"new"}}catch{return G()}}function qt(){const t=[],n=[];let e=-1;c.entries.forEach((a,o)=>{L(a)||(e=o)});const l=e>=0?c.entries[e]:null,s=!!l&&(!l.jikoku.trim()||!l.g.trim()||!l.medals.trim());return c.entries.forEach((a,o)=>{L(a)||s&&o===e||(t.push({jikoku:V(a.jikoku)??a.jikoku.trim(),g:rt(a.g),medals:rt(a.medals),shubetsu:a.shubetsu}),n.push(o))}),{rows:t,index:n,pending:s?t.length+1:null}}function Pt(t){return{jikoku:t.jikoku,g:String(t.g),medals:String(t.medals),shubetsu:t.shubetsu}}let c=Dt(),T=null,O="",S=[],D=null;function C(){try{localStorage.setItem(ht,JSON.stringify(c))}catch{T="ブラウザに保存できませんでした。画面を閉じると入力が消えます。"}}function w(){C(),I()}const g=document.getElementById("app");let pt=Mt(),A=null,R=!1;function k(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ot(t){const n=(Math.round(t*1e4)/1e4).toString(),[e,l]=n.split("."),s=e.startsWith("-"),a=(s?e.slice(1):e).replace(/\B(?=(\d{3})+(?!\d))/g,",");return`${s?"-":""}${a}${l?"."+l:""}枚`}function N(t){return t?"あり":"なし"}function $(t){return t===null?"":t?'<span class="ok">○</span>':'<span class="ng">×</span>'}const gt=`
  <footer class="foot">
    <div>判定は、実戦データ統合表のハル決戦失敗後①②と同じ式で計算しています。</div>
    <div class="foot-disclaimer">本ツールの判定結果は参考情報です。実際の遊技における判断と結果は、すべて利用者ご自身の責任となります。判定結果に基づく損失について、作成者は一切の責任を負いません。</div>
  </footer>`,mt=`
  <header class="top">
    <div class="brand-title">ゼーガペインETR ハル決戦失敗後判定</div>
    <div class="brand-sub">端末内で計算します。通信は行いません。</div>
  </header>`;function Ft(){g.innerHTML=`
    ${mt}
    <main class="layout one">
      <section class="panel unlock-panel">
        <h2>パスワードの入力</h2>
        <p class="hint">noteの記事に書かれたパスワードを入力してください。一度入力すると、このブラウザでは次回から入力不要です。</p>
        <form id="unlock-form" class="unlock-form" autocomplete="off">
          <input id="unlock-input" class="unlock-input" type="text" inputmode="latin" autocapitalize="characters" spellcheck="false" placeholder="パスワード" aria-label="パスワード" ${R?"disabled":""} />
          <button type="submit" class="btn btn-primary" ${R?"disabled":""}>使い始める</button>
        </form>
        ${A?`<div class="err" role="alert">${k(A)}</div>`:""}
      </section>
    </main>
    ${gt}`;const t=g.querySelector("#unlock-form"),n=g.querySelector("#unlock-input");n.focus(),t.addEventListener("submit",async e=>{if(e.preventDefault(),R)return;const l=n.value;R=!0;try{if(await Ct(l)){const s=await xt(l);pt=!0,A=null,s&&(T=s)}else A="パスワードが違います"}catch{A="パスワードを確認できませんでした"}finally{R=!1}I()})}function Jt(t,n,e){return`<div class="segs" role="group" aria-label="種別">${["BB","RB","ART"].map(l=>`<button type="button" class="seg ${n===l?"selected":""}" data-action="${t}" data-type="${l}" ${e!==void 0?`data-idx="${e}"`:""}>${l}</button>`).join("")}</div>`}function zt(t,n){const e=new Set;if(t.kiso)for(let s=t.kiso.chainStartIndex;s<n.length;s++)e.add(n[s]);const l=new Map;return n.forEach((s,a)=>l.set(s,a+1)),`
    <div class="table-wrap">
      <table class="rows">
        <thead><tr><th></th><th>時間</th><th>スタート</th><th>出玉</th><th>種別</th><th></th></tr></thead>
        <tbody>
          ${c.entries.map((s,a)=>{const o=l.get(a),r=o?`${o}番目の当選`:"空の欄",u=p=>a===0?`placeholder="${p}"`:"";return`
            <tr class="${e.has(a)?"in-chain":""}">
              <td class="num">${o??""}</td>
              <td><input class="cell cell-time" data-field="jikoku" data-idx="${a}" value="${k(s.jikoku)}" inputmode="numeric" ${u("10:22")} aria-label="${r}の時間" /></td>
              <td><input class="cell cell-num" data-field="g" data-idx="${a}" value="${k(s.g)}" inputmode="numeric" ${u("137")} aria-label="${r}のスタート" /></td>
              <td><input class="cell cell-num" data-field="medals" data-idx="${a}" value="${k(s.medals)}" inputmode="text" ${u("165")} aria-label="${r}の出玉" /></td>
              <td>${Jt("row-type",s.shubetsu,a)}</td>
              <td>${o?`<button type="button" class="btn btn-ghost" data-action="row-del" data-idx="${a}" aria-label="${r}を消す">消す</button>`:""}</td>
            </tr>`}).join("")}
        </tbody>
      </table>
    </div>
    <div class="hint">入れ終わると、下に空の欄が増えます。${e.size?"色の付いた当選が、判定する連チャン（直前の連チャン）です。":""}</div>
    <div class="add-actions">
      <button type="button" class="btn btn-danger" data-action="clear" ${n.length?"":"disabled"}>全て消す</button>
    </div>`}function Wt(t,n){return`
    <section class="panel input-panel">
      <h2>当選履歴の入力</h2>
      <ol class="how">
        <li>データカウンターやデータサイトの当選履歴を、<strong>古い順</strong>（上が古い）に入れます。判定する連チャンの当選を<strong>全て</strong>入れます。</li>
        <li>1番目は、当日の最初の当選か、判定する連チャンの最初の当選（RBか、スタート<strong>${U+1}G</strong>以上の当選）にします。当日の最初の当選から入れた時は、下の「当日の最初の当選から全て入れた」にチェックを入れます。</li>
        <li>時間は、ハル決戦の成功と失敗の見分けに使います。スタートは、連チャンの区切りと差枚の計算に使います。</li>
        <li>出玉がマイナスの当選も、そのまま入れます。</li>
      </ol>
      <label class="check">
        <input type="checkbox" data-action="fullday" ${c.fullDay?"checked":""} />
        <span>当日の最初の当選から全て入れた（有利区間切断を自動で計算します）</span>
      </label>
      ${zt(t,n)}
      <details class="bulk" ${O||S.length?"open":""}>
        <summary>まとめて入力</summary>
        <p class="hint">当選ごとに「時間 スタート 出玉 種別」を空白で区切り、改行して書きます（例：10:22 137 0 RB）。データの写しを貼り付けてもかまいません。</p>
        <textarea id="bulk-text" rows="6" spellcheck="false" placeholder="${c.bulkOrder==="new"?"10:22 1 165 ART&#10;10:22 137 0 RB":"10:22 137 0 RB&#10;10:22 1 165 ART"}">${k(O)}</textarea>
        <div class="bulk-row">
          <span>貼った履歴の並び</span>
          <div class="segs">
            <button type="button" class="seg ${c.bulkOrder==="new"?"selected":""}" data-action="bulk-order" data-order="new">上が新しい</button>
            <button type="button" class="seg ${c.bulkOrder==="old"?"selected":""}" data-action="bulk-order" data-order="old">上が古い</button>
          </div>
        </div>
        <div class="add-actions">
          <button type="button" class="btn btn-primary" data-action="bulk-replace">今の履歴と置き換える</button>
          <button type="button" class="btn" data-action="bulk-append">後ろに足す</button>
        </div>
        ${S.length?`<div class="err" role="alert">${S.map(k).join("<br>")}</div>`:""}
      </details>
    </section>`}function Yt(t){if(!t.cutMatters)return"";let n;c.fullDay?t.autoCut===null?n="区間差枚が2,400枚に近く、履歴からは決められません。あり、なしを選んでください。":n=`履歴からの計算：${N(t.autoCut)}`:n="当日の最初の当選から入れると、履歴から計算します。";const e=(l,s)=>`<button type="button" class="seg ${c.cut===l?"selected":""}" data-action="cut" data-cut="${l}">${s}</button>`;return`
    <div class="cut ${t.status==="cut_needed"?"cut-need":""}">
      <div class="cut-q">判定する連チャンの中で、有利区間切断（区間差枚+2,400枚に届いて有利区間が終わる）がありましたか。</div>
      <div class="segs">${e("auto","履歴から計算")}${e("ari","あり")}${e("nashi","なし")}</div>
      <div class="hint">${k(n)}</div>
    </div>`}function h(t){return`<strong class="fixed">${typeof t=="number"?t.toLocaleString():t}</strong>`}function bt(t,n,e){const l=e!==null&&t.status!=="error";let s;if(l)s=`<div class="status st-empty">${e}番目の当選を入力中です<span class="status-sub">時間、スタート、出玉を入れると判定します</span></div>`;else if(t.status==="empty")s='<div class="status st-empty">当選履歴を入れてください</div>';else if(t.status==="error")s='<div class="status st-error">入力を直してください</div>';else if(t.status==="cut_needed")s='<div class="status st-hold">有利区間切断の有無を選んでください</div>';else if(t.status==="gaitou"){const i=t.hantei;s=`<div class="status st-ok">${i.h1&&i.h2?"ハル決戦失敗後①と②":i.h1?"ハル決戦失敗後①":"ハル決戦失敗後②"}<span class="status-sub">ハル決戦失敗後です</span></div>`}else s='<div class="status st-ng">該当しません<span class="status-sub">ハル決戦失敗後ではありません</span></div>';const a=!l&&t.status!=="error"&&t.status!=="empty"?t.kiso:null,o=i=>a?i(a):null;let r="",u="";if(t.status==="error")r=`<ul class="errs">${t.errors.map(i=>`<li>${k(i)}</li>`).join("")}</ul>`;else if(a){const i=t.cutMatters?t.cutUsed===null?"未選択":`${N(t.cutUsed)}（${t.cutSource==="auto"?"履歴から計算":"選んだ値"}）`:"判定に関係しません";u=t.cutMatters?t.cutUsed===null?'<span class="hold">？</span>':$(t.cutUsed===!1):"―",r=`
      <table class="kiso">
        <tr><th>判定する連チャン</th><td>${a.chainStartIndex+1}番目から${n}番目の当選（${a.nr}回）</td></tr>
        <tr><th>連チャンの差枚</th><td>${ot(a.d)}</td></tr>
        <tr><th>ハル決戦と見られる当選の前の差枚</th><td>${a.pa===null?"該当なし":ot(a.pa)}</td></tr>
        <tr><th>連チャンの最後の当選の出玉</th><td>${a.last===null?"―":`${a.last}枚`}</td></tr>
        <tr><th>ハル決戦成功と見られる当選</th><td>${N(a.hw)}</td></tr>
        <tr><th>ハル決戦失敗と見られる当選</th><td>${N(a.mk)}</td></tr>
        <tr><th>有利区間切断</th><td>${i}</td></tr>
      </table>`}const p=`
      ${r}
      <div class="conds">
        <div class="cond">
          <div class="cond-title">共通</div>
          <ul>
            <li>${$(o(i=>!i.hw))} ハル決戦成功と見られる当選が無い</li>
            <li>${u} 有利区間切断が無い</li>
          </ul>
        </div>
        <div class="cond">
          <div class="cond-title">① その1</div>
          <ul>
            <li>${$(o(i=>q<=i.d&&i.d<=P))} 連チャンの差枚が${h(q)}～${h(P)}枚</li>
            <li>${$(o(i=>i.pa!==null&&i.pa>=_))} ハル決戦と見られる当選の前の差枚が${h(_)}枚以上</li>
          </ul>
        </div>
        <div class="cond">
          <div class="cond-title">① その2</div>
          <ul>
            <li>${$(o(i=>F<=i.d&&i.d<=J))} 連チャンの差枚が${h(F)}～${h(J)}枚</li>
            <li>${$(o(i=>i.last!==null&&i.last<=m))} 連チャンの最後の当選の出玉が${h(m)}枚以下</li>
            <li>${$(o(i=>i.nr>=z))} 連チャンの当選が${h(z)}回以上</li>
          </ul>
        </div>
        <div class="cond">
          <div class="cond-title">②</div>
          <ul>
            <li>${$(o(i=>i.mk))} ハル決戦失敗と見られる当選がある</li>
            <li>${$(o(i=>i.d<=W))} 連チャンの差枚が${h(W)}枚以下</li>
          </ul>
        </div>
      </div>
      <p class="hint">共通の2つを満たし、①その1、①その2、②のどれか1つの条件を全て満たすと、ハル決戦失敗後です。</p>
      <details class="words">
        <summary>言葉の意味</summary>
        <ol>
          <li>連チャン：RBか、スタート${h(U+1+"G")}以上の当選から、次のその当選の前までの当選です。</li>
          <li>連チャンの差枚：最初の当選は出玉だけ、2番目からは「出玉 − スタート × 50/32」を足した値です。</li>
          <li>ハル決戦と見られる当選：RB以外で出玉${h(m)}枚以下の当選です（連チャンの最初の当選を除く）。</li>
          <li>ハル決戦成功と見られる当選：RB以外で出玉${h(m)}枚以下の当選から次の当選まで${h("6分")}以上（次の当選のスタート × 0.08分を引く）あき、次の当選がスタート${h("0～1G")}で出玉${h(50)}枚以上の時です。連チャンの中で、この形の最後の当選で決まります。</li>
          <li>ハル決戦失敗と見られる当選：RB以外で出玉${h(m)}枚以下の当選から次の当選まで${h("3分")}以上${h("6.5分")}未満（次の当選のスタート × 0.08分を引く）、その当選の前の連チャンの差枚が${h(_)}枚以上、次の当選の出玉が${h(29)}枚以下の時です。</li>
        </ol>
      </details>`;return`
    <section class="panel result-panel" aria-live="polite">
      <h2>判定</h2>
      ${s}
      ${a?Yt(t):""}
      ${p}
    </section>`}function $t(){const{rows:t,index:n,pending:e}=qt(),l=JSON.stringify([t,c.fullDay]);return D!==null&&l!==D&&c.cut!=="auto"&&(c.cut="auto",C()),D=l,{rows:t,index:n,pending:e,res:Lt(t,c.fullDay,c.cut)}}function Vt(){const t=g.querySelector(".result-panel");if(!t)return;const{rows:n,pending:e,res:l}=$t(),s=document.createElement("div");s.innerHTML=bt(l,n.length,e);const a=s.firstElementChild;t.replaceWith(a),a.querySelectorAll("button[data-action]").forEach(o=>{o.addEventListener("click",()=>kt(o))})}function I(){if(!pt){Ft();return}c.entries=Z(c.entries);const{rows:t,index:n,pending:e,res:l}=$t(),s=document.activeElement;let a=null;s&&g.contains(s)&&s.dataset&&Object.keys(s.dataset).length&&(a=s.tagName.toLowerCase()+Object.entries(s.dataset).map(([o,r])=>`[data-${o.replace(/[A-Z]/g,u=>"-"+u.toLowerCase())}="${CSS.escape(r??"")}"]`).join("")),g.innerHTML=`
    ${mt}
    ${T?`<div class="notice">${k(T)}</div>`:""}
    <main class="layout">
      ${bt(l,t.length,e)}
      ${Wt(l,n)}
    </main>
    ${gt}`,Qt(),a&&g.querySelector(a)?.focus()}function rt(t){const n=t.trim().replace(/[０-９]/g,e=>String.fromCharCode(e.charCodeAt(0)-65248)).replace(/[－−ー]/g,"-");return/^-?\d+$/.test(n)?parseInt(n,10):NaN}function Zt(){const t=O.split(/\r?\n/).filter(l=>l.trim().length>0),n=[],e=[];return t.forEach((l,s)=>{const a=Tt(l);a?n.push(a):e.push(`上から${s+1}番目を読めません：${l.trim()}`)}),S=e,e.length||n.length===0?(e.length||(S=["当選履歴がありません"]),null):c.bulkOrder==="new"?n.reverse():n}function Qt(){g.querySelectorAll("input.cell[data-field]").forEach(e=>{const l=()=>{const s=c.entries[Number(e.dataset.idx)];if(!s)return;const a=e.dataset.field;s[a]=a==="jikoku"?V(e.value)??e.value:e.value};e.addEventListener("input",()=>{l(),C(),Vt()}),e.addEventListener("change",()=>{l(),C(),Q?Y=!0:setTimeout(I,0)})});const t=g.querySelector('input[data-action="fullday"]');t?.addEventListener("change",()=>{c.fullDay=t.checked,w()});const n=g.querySelector("#bulk-text");n?.addEventListener("input",()=>{O=n.value}),g.querySelectorAll("button[data-action]").forEach(e=>{e.addEventListener("click",()=>kt(e))})}function kt(t){const n=t.dataset.action;if(n==="row-type"){const e=c.entries[Number(t.dataset.idx)];e&&(e.shubetsu=t.dataset.type),w()}else if(n==="row-del")c.entries.splice(Number(t.dataset.idx),1),w();else if(n==="clear")window.confirm("入れた当選履歴を全て消します。よろしいですか。")&&(c.entries=[],c.cut="auto",w());else if(n==="cut")c.cut=t.dataset.cut,w();else if(n==="bulk-order")c.bulkOrder=t.dataset.order==="old"?"old":"new",w();else if(n==="bulk-replace"||n==="bulk-append"){const e=Zt();if(e){const l=n==="bulk-replace"?[]:c.entries.filter(s=>!L(s));c.entries=l.concat(e.map(Pt)),c.cut="auto",O="",S=[]}w()}}let Q=!1,Y=!1;document.addEventListener("pointerdown",()=>{Q=!0});const vt=()=>{setTimeout(()=>{Q=!1,Y&&(Y=!1,I())},0)};document.addEventListener("pointerup",vt);document.addEventListener("pointercancel",vt);"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});I();
