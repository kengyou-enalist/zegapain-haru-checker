(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const n of document.querySelectorAll('link[rel="modulepreload"]'))a(n);new MutationObserver(n=>{for(const l of n)if(l.type==="childList")for(const r of l.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&a(r)}).observe(document,{childList:!0,subtree:!0});function e(n){const l={};return n.integrity&&(l.integrity=n.integrity),n.referrerPolicy&&(l.referrerPolicy=n.referrerPolicy),n.crossOrigin==="use-credentials"?l.credentials="include":n.crossOrigin==="anonymous"?l.credentials="omit":l.credentials="same-origin",l}function a(n){if(n.ep)return;n.ep=!0;const l=e(n);fetch(n.href,l)}})();const yt=50/32,O=71,tt=2400,$=49,wt=49,St=6,et=.08,U=900,At=3,Et=6.5,Rt=29,D=1070,q=1319,P=1051,F=1300,J=3,z=3482,_t=200;function k(t){const s=t.trim().split(":");return parseInt(s[0],10)*60+parseInt(s[1],10)}function Ut(t){const s=[];return t.forEach((e,a)=>{const n=s[s.length-1];a>0&&e.shubetsu!=="RB"&&!!n&&n.rb&&n.rows.every(r=>r.shubetsu==="RB")&&k(e.jikoku)-k(n.rows[n.rows.length-1].jikoku)>=0&&k(e.jikoku)-k(n.rows[n.rows.length-1].jikoku)<=1?n.rows.push(e):a===0||e.shubetsu==="RB"||e.g>=2?s.push({g0:e.g,rows:[e],rb:e.shubetsu==="RB",chainStart:!1,firstIndex:a}):n.rows.push(e)}),s.forEach((e,a)=>{e.chainStart=a===0||e.rb||e.g0>O}),s}function Ot(t){if(t.length===0)return null;const s=Ut(t),e=[];let a=0,n=1/0;for(const r of s){r.chainStart&&e.push({startIndex:r.firstIndex,n:0,d:0,hw:!1,hg2:!1,mk:!1,lr:null,lrPre:0,pa:null,last:null,nr:0,rawCut:!1});const o=e[e.length-1];o.n+=1,r.rows.forEach((i,p)=>{const f=i.medals-i.g*yt,u=o.lr;if(u!==null&&u.shubetsu!=="RB"&&u.medals<=wt&&k(i.jikoku)-k(u.jikoku)-i.g*et>=St&&(o.hw=i.medals>=$+1&&i.g<=1,o.hg2=i.medals>=$+1&&i.g>=2),u!==null&&u.shubetsu!=="RB"&&u.medals<=$){const g=k(i.jikoku)-k(u.jikoku)-i.g*et;At<=g&&g<Et&&o.lrPre>=U&&i.medals<=Rt&&(o.mk=!0)}o.lr=i,o.lrPre=o.d,o.last=i.medals,o.nr+=1,i.shubetsu!=="RB"&&i.medals<=$&&!(r.chainStart&&p===0)&&(o.pa=o.d),o.d+=r.chainStart&&p===0?i.medals:f,a+=f,n=Math.min(n,Math.abs(a-tt)),a>=tt&&(o.rawCut=!0,a=0)})}const l=e[e.length-1];return{chainStartIndex:l.startIndex,ren:l.n,d:l.d,pa:l.pa,last:l.last,nr:l.nr,hw:l.hw,mk:l.mk,rawCut:l.rawCut,dmin:n}}function nt(t,s){const e=!t.hw&&!s,a=e&&D<=t.d&&t.d<=q&&t.pa!==null&&t.pa>=U,n=e&&P<=t.d&&t.d<=F&&t.last!==null&&t.last<=$&&t.nr>=J,l=e&&t.mk&&t.d<=z;return{h1a:a,h1b:n,h1:a||n,h2:l}}const it=/^([0-2]?\d):([0-5]\d)$/;function Y(t){let s=t.trim().replace(/：/g,":");/^\d{3,4}$/.test(s)&&(s=s.slice(0,s.length-2)+":"+s.slice(-2));const e=it.exec(s);if(!e)return null;const a=parseInt(e[1],10);return a>29?null:`${String(a).padStart(2,"0")}:${e[2]}`}function It(t,s){const e=[];if(t.forEach((a,n)=>{it.test(a.jikoku)||e.push(`${n+1}番目の当選の時間が読めません（10:22 か 1022 の形）`),(!Number.isInteger(a.g)||a.g<0)&&e.push(`${n+1}番目の当選のスタートは0以上の整数で入れてください`),Number.isInteger(a.medals)||e.push(`${n+1}番目の当選の出玉は整数で入れてください（マイナスも可）`)}),e.length)return e;for(let a=1;a<t.length;a++)k(t[a].jikoku)<k(t[a-1].jikoku)&&e.push(`${a+1}番目の当選の時間が、1つ前の当選より前です。古い順に並べてください`);if(!s&&t.length>0){const a=t[0];a.shubetsu==="RB"||a.g>O||e.push(`1番目は、連チャンの最初の当選（RBか、スタート${O+1}G以上の当選）にしてください。1番目が当日の最初の当選なら「当日の最初の当選から全て入れた」にチェックを入れてください`)}return e}function jt(t,s,e){const a={status:"empty",errors:[],kiso:null,hantei:null,cutMatters:!1,autoCut:null,cutUsed:null,cutSource:"none"};if(t.length===0)return a;const n=It(t,s);if(n.length)return{...a,status:"error",errors:n};const l=Ot(t),r=nt(l,!1),o=r.h1||r.h2,i=s&&l.dmin>_t?l.rawCut:null;if(!o)return{...a,status:"higaitou",kiso:l,hantei:r,cutMatters:o,autoCut:i,cutUsed:null,cutSource:"none"};let p=null,f="none";if(e==="ari"||e==="nashi"?(p=e==="ari",f="answer"):i!==null&&(p=i,f="auto"),p===null)return{...a,status:"cut_needed",kiso:l,hantei:r,cutMatters:o,autoCut:i,cutUsed:null,cutSource:"none"};const u=nt(l,p);return{status:u.h1||u.h2?"gaitou":"higaitou",errors:[],kiso:l,hantei:u,cutMatters:o,autoCut:i,cutUsed:p,cutSource:f}}function Bt(t){const s=t.replace(/[，、\t]/g," ").replace(/,/g," ").trim().split(/\s+/).filter(l=>l.length>0);if(s.length===0)return null;let e=null,a=null;const n=[];for(const l of s){const r=l.replace(/[０-９]/g,p=>String.fromCharCode(p.charCodeAt(0)-65248)).replace(/[－−ー]/g,"-"),o=r.toUpperCase();if(o==="BB"||o==="RB"||o==="ART"||o==="AT"){a=o==="AT"?"ART":o;continue}if(/[:：]/.test(r)){if(e=Y(r),e===null)return null;continue}const i=r.replace(/[GgＧ枚]$/,"");if(/^-?\d+$/.test(i)){n.push(parseInt(i,10));continue}return null}return e===null||a===null||n.length!==2?null:{jikoku:e,g:n[0],medals:n[1],shubetsu:a}}const ct=["0d340409494c9514a7990072e309b8a191e9313f0c078d1ba4267169ccc454ae"],ut="zegapain_haru_checker_unlock_v1";function dt(t){return t.trim().toUpperCase()}function st(t){let s="";for(const e of t)s+=e.toString(16).padStart(2,"0");return s}async function ft(t){const s=new TextEncoder().encode(t),e=globalThis.crypto?.subtle;if(e){const a=await e.digest("SHA-256",s);return st(new Uint8Array(a))}return st(xt(s))}async function Nt(t,s=ct){const e=dt(t);if(!e)return!1;const a=await ft(e);return s.some(n=>n.toLowerCase()===a)}function Lt(t=ct){try{const s=localStorage.getItem(ut);return!!s&&t.some(e=>e.toLowerCase()===s.toLowerCase())}catch{return!1}}async function Tt(t){try{return localStorage.setItem(ut,await ft(dt(t))),null}catch{return"ブラウザに保存できませんでした。次回も解除キーの入力が必要です。"}}const Ct=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function xt(t){const s=t.length,e=(s+8>>6<<6)+64,a=new Uint8Array(e);a.set(t),a[s]=128;const n=new DataView(a.buffer);n.setUint32(e-4,s*8>>>0),n.setUint32(e-8,Math.floor(s*8/4294967296));const l=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),r=new Uint32Array(64),o=(f,u)=>f>>>u|f<<32-u;for(let f=0;f<e;f+=64){for(let d=0;d<16;d++)r[d]=n.getUint32(f+d*4);for(let d=16;d<64;d++){const H=o(r[d-15],7)^o(r[d-15],18)^r[d-15]>>>3,M=o(r[d-2],17)^o(r[d-2],19)^r[d-2]>>>10;r[d]=r[d-16]+H+r[d-7]+M>>>0}let[u,g,w,E,m,B,N,x]=l;for(let d=0;d<64;d++){const H=o(m,6)^o(m,11)^o(m,25),M=m&B^~m&N,X=x+H+M+Ct[d]+r[d]>>>0,$t=o(u,2)^o(u,13)^o(u,22),kt=u&g^u&w^g&w,vt=$t+kt>>>0;x=N,N=B,B=m,m=E+X>>>0,E=w,w=g,g=u,u=X+vt>>>0}l[0]+=u,l[1]+=g,l[2]+=w,l[3]+=E,l[4]+=m,l[5]+=B,l[6]+=N,l[7]+=x}const i=new Uint8Array(32),p=new DataView(i.buffer);for(let f=0;f<8;f++)p.setUint32(f*4,l[f]);return i}const ht="zegapain_haru_checker_input_v2",at=5,lt=2;function Ht(){return{jikoku:"",g:"",medals:"",shubetsu:"ART"}}function V(t){return!t.jikoku.trim()&&!t.g.trim()&&!t.medals.trim()}function Z(t){const s=t.slice();let e=0;for(let a=s.length-1;a>=0&&V(s[a]);a--)e++;for(;e>lt&&s.length>at;)s.pop(),e--;for(;e<lt||s.length<at;)s.push(Ht()),e++;return s}function K(){return{entries:Z([]),fullDay:!1,cut:"auto",bulkOrder:"new"}}function Mt(){try{const t=localStorage.getItem(ht);if(!t)return K();const s=JSON.parse(t),e=K(),a=Array.isArray(s.entries)?s.entries.filter(n=>n&&typeof n=="object").map(n=>({jikoku:String(n.jikoku??""),g:String(n.g??""),medals:String(n.medals??""),shubetsu:["BB","RB","ART"].includes(String(n.shubetsu))?n.shubetsu:"ART"})):[];return{entries:Z(a),fullDay:typeof s.fullDay=="boolean"?s.fullDay:e.fullDay,cut:s.cut==="ari"||s.cut==="nashi"?s.cut:"auto",bulkOrder:s.bulkOrder==="old"?"old":"new"}}catch{return K()}}function Kt(){const t=[],s=[];return c.entries.forEach((e,a)=>{V(e)||(t.push({jikoku:Y(e.jikoku)??e.jikoku.trim(),g:rt(e.g),medals:rt(e.medals),shubetsu:e.shubetsu}),s.push(a))}),{rows:t,index:s}}function Gt(t){return{jikoku:t.jikoku,g:String(t.g),medals:String(t.medals),shubetsu:t.shubetsu}}let c=Mt(),T=null,I="",A=[],G=null;function C(){try{localStorage.setItem(ht,JSON.stringify(c))}catch{T="ブラウザに保存できませんでした。画面を閉じると入力が消えます。"}}function S(){C(),j()}const v=document.getElementById("app");let pt=Lt(),R=null,_=!1;function y(t){return t.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function ot(t){const s=(Math.round(t*1e4)/1e4).toString(),[e,a]=s.split("."),n=e.startsWith("-"),l=(n?e.slice(1):e).replace(/\B(?=(\d{3})+(?!\d))/g,",");return`${n?"-":""}${l}${a?"."+a:""}枚`}function L(t){return t?"あり":"なし"}function b(t){return t?'<span class="ok">○</span>':'<span class="ng">×</span>'}const gt=`
  <footer class="foot">
    <div>判定は、実戦データ統合表のハル決戦失敗後①②と同じ式で計算しています。</div>
    <div class="foot-disclaimer">本ツールの判定結果は参考情報です。実際の遊技における判断と結果は、すべて利用者ご自身の責任となります。判定結果に基づく損失について、作成者は一切の責任を負いません。</div>
  </footer>`,mt=`
  <header class="top">
    <div class="brand-title">ゼーガペインETR ハル決戦失敗後判定</div>
    <div class="brand-sub">端末内で計算します。通信は行いません。</div>
  </header>`;function Dt(){v.innerHTML=`
    ${mt}
    <main class="layout one">
      <section class="panel unlock-panel">
        <h2>パスワードの入力</h2>
        <p class="hint">noteの記事に書かれたパスワードを入力してください。一度入力すると、このブラウザでは次回から入力不要です。</p>
        <form id="unlock-form" class="unlock-form" autocomplete="off">
          <input id="unlock-input" class="unlock-input" type="text" inputmode="latin" autocapitalize="characters" spellcheck="false" placeholder="パスワード" aria-label="パスワード" ${_?"disabled":""} />
          <button type="submit" class="btn btn-primary" ${_?"disabled":""}>使い始める</button>
        </form>
        ${R?`<div class="err" role="alert">${y(R)}</div>`:""}
      </section>
    </main>
    ${gt}`;const t=v.querySelector("#unlock-form"),s=v.querySelector("#unlock-input");s.focus(),t.addEventListener("submit",async e=>{if(e.preventDefault(),_)return;const a=s.value;_=!0;try{if(await Nt(a)){const n=await Tt(a);pt=!0,R=null,n&&(T=n)}else R="パスワードが違います"}catch{R="パスワードを確認できませんでした"}finally{_=!1}j()})}function qt(t,s,e){return`<div class="segs" role="group" aria-label="種別">${["BB","RB","ART"].map(a=>`<button type="button" class="seg ${s===a?"selected":""}" data-action="${t}" data-type="${a}" ${e!==void 0?`data-idx="${e}"`:""}>${a}</button>`).join("")}</div>`}function Pt(t,s){const e=new Set;if(t.kiso)for(let n=t.kiso.chainStartIndex;n<s.length;n++)e.add(s[n]);const a=new Map;return s.forEach((n,l)=>a.set(n,l+1)),`
    <div class="table-wrap">
      <table class="rows">
        <thead><tr><th></th><th>時間</th><th>スタート</th><th>出玉</th><th>種別</th><th></th></tr></thead>
        <tbody>
          ${c.entries.map((n,l)=>{const r=a.get(l),o=r?`${r}番目の当選`:"空の欄",i=p=>l===0?`placeholder="${p}"`:"";return`
            <tr class="${e.has(l)?"in-chain":""}">
              <td class="num">${r??""}</td>
              <td><input class="cell cell-time" data-field="jikoku" data-idx="${l}" value="${y(n.jikoku)}" inputmode="numeric" ${i("10:22")} aria-label="${o}の時間" /></td>
              <td><input class="cell cell-num" data-field="g" data-idx="${l}" value="${y(n.g)}" inputmode="numeric" ${i("137")} aria-label="${o}のスタート" /></td>
              <td><input class="cell cell-num" data-field="medals" data-idx="${l}" value="${y(n.medals)}" inputmode="text" ${i("165")} aria-label="${o}の出玉" /></td>
              <td>${qt("row-type",n.shubetsu,l)}</td>
              <td>${r?`<button type="button" class="btn btn-ghost" data-action="row-del" data-idx="${l}" aria-label="${o}を消す">消す</button>`:""}</td>
            </tr>`}).join("")}
        </tbody>
      </table>
    </div>
    <div class="hint">入れ終わると、下に空の欄が増えます。${e.size?"色の付いた当選が、判定する連チャン（直前の連チャン）です。":""}</div>
    <div class="add-actions">
      <button type="button" class="btn btn-danger" data-action="clear" ${s.length?"":"disabled"}>全て消す</button>
    </div>`}function Ft(t,s){return`
    <section class="panel input-panel">
      <h2>当選履歴の入力</h2>
      <ol class="how">
        <li>データカウンターやデータサイトの当選履歴を、<strong>古い順</strong>（上が古い）に入れます。判定する連チャンの当選を<strong>全て</strong>入れます。</li>
        <li>1番目は、当日の最初の当選か、判定する連チャンの最初の当選（RBか、スタート<strong>${O+1}G</strong>以上の当選）にします。当日の最初の当選から入れた時は、下の「当日の最初の当選から全て入れた」にチェックを入れます。</li>
        <li>時間は、ハル決戦の成功と失敗の見分けに使います。スタートは、連チャンの区切りと差枚の計算に使います。</li>
        <li>出玉がマイナスの当選も、そのまま入れます。</li>
      </ol>
      <label class="check">
        <input type="checkbox" data-action="fullday" ${c.fullDay?"checked":""} />
        <span>当日の最初の当選から全て入れた（有利区間切断を自動で計算します）</span>
      </label>
      ${Pt(t,s)}
      <details class="bulk" ${I||A.length?"open":""}>
        <summary>まとめて入力</summary>
        <p class="hint">当選ごとに「時間 スタート 出玉 種別」を空白で区切り、改行して書きます（例：10:22 137 0 RB）。データの写しを貼り付けてもかまいません。</p>
        <textarea id="bulk-text" rows="6" spellcheck="false" placeholder="${c.bulkOrder==="new"?"10:22 1 165 ART&#10;10:22 137 0 RB":"10:22 137 0 RB&#10;10:22 1 165 ART"}">${y(I)}</textarea>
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
        ${A.length?`<div class="err" role="alert">${A.map(y).join("<br>")}</div>`:""}
      </details>
    </section>`}function Jt(t){if(!t.cutMatters)return"";let s;c.fullDay?t.autoCut===null?s="区間差枚が2,400枚に近く、履歴からは決められません。あり、なしを選んでください。":s=`履歴からの計算：${L(t.autoCut)}`:s="当日の最初の当選から入れると、履歴から計算します。";const e=(a,n)=>`<button type="button" class="seg ${c.cut===a?"selected":""}" data-action="cut" data-cut="${a}">${n}</button>`;return`
    <div class="cut ${t.status==="cut_needed"?"cut-need":""}">
      <div class="cut-q">判定する連チャンの中で、有利区間切断（区間差枚+2,400枚に届いて有利区間が終わる）がありましたか。</div>
      <div class="segs">${e("auto","履歴から計算")}${e("ari","あり")}${e("nashi","なし")}</div>
      <div class="hint">${y(s)}</div>
    </div>`}function h(t){return`<strong class="fixed">${typeof t=="number"?t.toLocaleString():t}</strong>`}function zt(t,s){let e;if(t.status==="empty")e='<div class="status st-empty">当選履歴を入れてください</div>';else if(t.status==="error")e='<div class="status st-error">入力を直してください</div>';else if(t.status==="cut_needed")e='<div class="status st-hold">有利区間切断の有無を選んでください</div>';else if(t.status==="gaitou"){const n=t.hantei;e=`<div class="status st-ok">${n.h1&&n.h2?"ハル決戦失敗後①と②":n.h1?"ハル決戦失敗後①":"ハル決戦失敗後②"}<span class="status-sub">ハル決戦失敗後です</span></div>`}else e='<div class="status st-ng">該当しません<span class="status-sub">ハル決戦失敗後ではありません</span></div>';let a="";if(t.status==="error")a=`<ul class="errs">${t.errors.map(n=>`<li>${y(n)}</li>`).join("")}</ul>`;else if(t.kiso){const n=t.kiso,l=t.cutMatters?t.cutUsed===null?"未選択":`${L(t.cutUsed)}（${t.cutSource==="auto"?"履歴から計算":"選んだ値"}）`:"判定に関係しません",r=t.cutUsed===!1,o=!n.hw,i=D<=n.d&&n.d<=q,p=n.pa!==null&&n.pa>=U,f=P<=n.d&&n.d<=F,u=n.last!==null&&n.last<=$,g=n.nr>=J,w=n.mk,E=n.d<=z,m=t.cutMatters?`<li>${b(o)} ハル決戦成功と見られる当選が無い</li><li>${t.cutUsed===null?'<span class="hold">？</span>':b(r)} 有利区間切断が無い</li>`:`<li>${b(o)} ハル決戦成功と見られる当選が無い</li><li>― 有利区間切断が無い</li>`;a=`
      <table class="kiso">
        <tr><th>判定する連チャン</th><td>${n.chainStartIndex+1}番目から${s}番目の当選（${n.nr}回）</td></tr>
        <tr><th>連チャンの差枚</th><td>${ot(n.d)}</td></tr>
        <tr><th>ハル決戦と見られる当選の前の差枚</th><td>${n.pa===null?"該当なし":ot(n.pa)}</td></tr>
        <tr><th>連チャンの最後の当選の出玉</th><td>${n.last===null?"―":`${n.last}枚`}</td></tr>
        <tr><th>ハル決戦成功と見られる当選</th><td>${L(n.hw)}</td></tr>
        <tr><th>ハル決戦失敗と見られる当選</th><td>${L(n.mk)}</td></tr>
        <tr><th>有利区間切断</th><td>${l}</td></tr>
      </table>
      <div class="conds">
        <div class="cond">
          <div class="cond-title">共通</div>
          <ul>${m}</ul>
        </div>
        <div class="cond">
          <div class="cond-title">① その1</div>
          <ul>
            <li>${b(i)} 連チャンの差枚が${h(D)}～${h(q)}枚</li>
            <li>${b(p)} ハル決戦と見られる当選の前の差枚が${h(U)}枚以上</li>
          </ul>
        </div>
        <div class="cond">
          <div class="cond-title">① その2</div>
          <ul>
            <li>${b(f)} 連チャンの差枚が${h(P)}～${h(F)}枚</li>
            <li>${b(u)} 連チャンの最後の当選の出玉が${h($)}枚以下</li>
            <li>${b(g)} 連チャンの当選が${h(J)}回以上</li>
          </ul>
        </div>
        <div class="cond">
          <div class="cond-title">②</div>
          <ul>
            <li>${b(w)} ハル決戦失敗と見られる当選がある</li>
            <li>${b(E)} 連チャンの差枚が${h(z)}枚以下</li>
          </ul>
        </div>
      </div>
      <details class="words">
        <summary>言葉の意味</summary>
        <ol>
          <li>連チャン：RBか、スタート${h(O+1+"G")}以上の当選から、次のその当選の前までの当選です。</li>
          <li>連チャンの差枚：最初の当選は出玉だけ、2番目からは「出玉 − スタート × 50/32」を足した値です。</li>
          <li>ハル決戦と見られる当選：RB以外で出玉${h($)}枚以下の当選です（連チャンの最初の当選を除く）。</li>
          <li>ハル決戦成功と見られる当選：RB以外で出玉${h($)}枚以下の当選から次の当選まで${h("6分")}以上（次の当選のスタート × 0.08分を引く）あき、次の当選がスタート${h("0～1G")}で出玉${h(50)}枚以上の時です。連チャンの中で、この形の最後の当選で決まります。</li>
          <li>ハル決戦失敗と見られる当選：RB以外で出玉${h($)}枚以下の当選から次の当選まで${h("3分")}以上${h("6.5分")}未満（次の当選のスタート × 0.08分を引く）、その当選の前の連チャンの差枚が${h(U)}枚以上、次の当選の出玉が${h(29)}枚以下の時です。</li>
        </ol>
      </details>`}return`
    <section class="panel result-panel" aria-live="polite">
      <h2>判定</h2>
      ${e}
      ${t.status!=="error"&&t.status!=="empty"?Jt(t):""}
      ${a}
    </section>`}function j(){if(!pt){Dt();return}c.entries=Z(c.entries);const{rows:t,index:s}=Kt(),e=JSON.stringify([t,c.fullDay]);G!==null&&e!==G&&c.cut!=="auto"&&(c.cut="auto",C()),G=e;const a=jt(t,c.fullDay,c.cut),n=document.activeElement;let l=null;n&&v.contains(n)&&n.dataset&&Object.keys(n.dataset).length&&(l=n.tagName.toLowerCase()+Object.entries(n.dataset).map(([r,o])=>`[data-${r.replace(/[A-Z]/g,i=>"-"+i.toLowerCase())}="${CSS.escape(o??"")}"]`).join("")),v.innerHTML=`
    ${mt}
    ${T?`<div class="notice">${y(T)}</div>`:""}
    <main class="layout">
      ${zt(a,t.length)}
      ${Ft(a,s)}
    </main>
    ${gt}`,Yt(),l&&v.querySelector(l)?.focus()}function rt(t){const s=t.trim().replace(/[０-９]/g,e=>String.fromCharCode(e.charCodeAt(0)-65248)).replace(/[－−ー]/g,"-");return/^-?\d+$/.test(s)?parseInt(s,10):NaN}function Wt(){const t=I.split(/\r?\n/).filter(a=>a.trim().length>0),s=[],e=[];return t.forEach((a,n)=>{const l=Bt(a);l?s.push(l):e.push(`上から${n+1}番目を読めません：${a.trim()}`)}),A=e,e.length||s.length===0?(e.length||(A=["当選履歴がありません"]),null):c.bulkOrder==="new"?s.reverse():s}function Yt(){v.querySelectorAll("input.cell[data-field]").forEach(e=>{const a=()=>{const n=c.entries[Number(e.dataset.idx)];if(!n)return;const l=e.dataset.field;n[l]=l==="jikoku"?Y(e.value)??e.value:e.value};e.addEventListener("input",()=>{a(),C()}),e.addEventListener("change",()=>{a(),C(),Q?W=!0:setTimeout(j,0)})});const t=v.querySelector('input[data-action="fullday"]');t?.addEventListener("change",()=>{c.fullDay=t.checked,S()});const s=v.querySelector("#bulk-text");s?.addEventListener("input",()=>{I=s.value}),v.querySelectorAll("button[data-action]").forEach(e=>{e.addEventListener("click",()=>Vt(e))})}function Vt(t){const s=t.dataset.action;if(s==="row-type"){const e=c.entries[Number(t.dataset.idx)];e&&(e.shubetsu=t.dataset.type),S()}else if(s==="row-del")c.entries.splice(Number(t.dataset.idx),1),S();else if(s==="clear")window.confirm("入れた当選履歴を全て消します。よろしいですか。")&&(c.entries=[],c.cut="auto",S());else if(s==="cut")c.cut=t.dataset.cut,S();else if(s==="bulk-order")c.bulkOrder=t.dataset.order==="old"?"old":"new",S();else if(s==="bulk-replace"||s==="bulk-append"){const e=Wt();if(e){const a=s==="bulk-replace"?[]:c.entries.filter(n=>!V(n));c.entries=a.concat(e.map(Gt)),c.cut="auto",I="",A=[]}S()}}let Q=!1,W=!1;document.addEventListener("pointerdown",()=>{Q=!0});const bt=()=>{setTimeout(()=>{Q=!1,W&&(W=!1,j())},0)};document.addEventListener("pointerup",bt);document.addEventListener("pointercancel",bt);"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});j();
