(function(){const s=document.createElement("link").relList;if(s&&s.supports&&s.supports("modulepreload"))return;for(const l of document.querySelectorAll('link[rel="modulepreload"]'))t(l);new MutationObserver(l=>{for(const a of l)if(a.type==="childList")for(const r of a.addedNodes)r.tagName==="LINK"&&r.rel==="modulepreload"&&t(r)}).observe(document,{childList:!0,subtree:!0});function n(l){const a={};return l.integrity&&(a.integrity=l.integrity),l.referrerPolicy&&(a.referrerPolicy=l.referrerPolicy),l.crossOrigin==="use-credentials"?a.credentials="include":l.crossOrigin==="anonymous"?a.credentials="omit":a.credentials="same-origin",a}function t(l){if(l.ep)return;l.ep=!0;const a=n(l);fetch(l.href,a)}})();const pt=50/32,U=71,V=2400,g=49,mt=49,bt=6,Q=.08,_=900,gt=3,$t=6.5,yt=29,M=1070,K=1319,q=1051,D=1300,F=3,J=3482,vt=200;function $(e){const s=e.trim().split(":");return parseInt(s[0],10)*60+parseInt(s[1],10)}function kt(e){const s=[];return e.forEach((n,t)=>{const l=s[s.length-1];t>0&&n.shubetsu!=="RB"&&!!l&&l.rb&&l.rows.every(r=>r.shubetsu==="RB")&&$(n.jikoku)-$(l.rows[l.rows.length-1].jikoku)>=0&&$(n.jikoku)-$(l.rows[l.rows.length-1].jikoku)<=1?l.rows.push(n):t===0||n.shubetsu==="RB"||n.g>=2?s.push({g0:n.g,rows:[n],rb:n.shubetsu==="RB",chainStart:!1,firstIndex:t}):l.rows.push(n)}),s.forEach((n,t)=>{n.chainStart=t===0||n.rb||n.g0>U}),s}function wt(e){if(e.length===0)return null;const s=kt(e),n=[];let t=0,l=1/0;for(const r of s){r.chainStart&&n.push({startIndex:r.firstIndex,n:0,d:0,hw:!1,hg2:!1,mk:!1,lr:null,lrPre:0,pa:null,last:null,nr:0,rawCut:!1});const o=n[n.length-1];o.n+=1,r.rows.forEach((c,h)=>{const d=c.medals-c.g*pt,u=o.lr;if(u!==null&&u.shubetsu!=="RB"&&u.medals<=mt&&$(c.jikoku)-$(u.jikoku)-c.g*Q>=bt&&(o.hw=c.medals>=g+1&&c.g<=1,o.hg2=c.medals>=g+1&&c.g>=2),u!==null&&u.shubetsu!=="RB"&&u.medals<=g){const m=$(c.jikoku)-$(u.jikoku)-c.g*Q;gt<=m&&m<$t&&o.lrPre>=_&&c.medals<=yt&&(o.mk=!0)}o.lr=c,o.lrPre=o.d,o.last=c.medals,o.nr+=1,c.shubetsu!=="RB"&&c.medals<=g&&!(r.chainStart&&h===0)&&(o.pa=o.d),o.d+=r.chainStart&&h===0?c.medals:d,t+=d,l=Math.min(l,Math.abs(t-V)),t>=V&&(o.rawCut=!0,t=0)})}const a=n[n.length-1];return{chainStartIndex:a.startIndex,ren:a.n,d:a.d,pa:a.pa,last:a.last,nr:a.nr,hw:a.hw,mk:a.mk,rawCut:a.rawCut,dmin:l}}function X(e,s){const n=!e.hw&&!s,t=n&&M<=e.d&&e.d<=K&&e.pa!==null&&e.pa>=_,l=n&&q<=e.d&&e.d<=D&&e.last!==null&&e.last<=g&&e.nr>=F,a=n&&e.mk&&e.d<=J;return{h1a:t,h1b:l,h1:t||l,h2:a}}const et=/^([0-2]?\d):([0-5]\d)$/;function P(e){let s=e.trim().replace(/：/g,":");/^\d{3,4}$/.test(s)&&(s=s.slice(0,s.length-2)+":"+s.slice(-2));const n=et.exec(s);if(!n)return null;const t=parseInt(n[1],10);return t>29?null:`${String(t).padStart(2,"0")}:${n[2]}`}function St(e,s){const n=[];if(e.forEach((t,l)=>{et.test(t.jikoku)||n.push(`${l+1}行目の時刻が読めません`),(!Number.isInteger(t.g)||t.g<0)&&n.push(`${l+1}行目のスタートGは0以上の整数で入れてください`),Number.isInteger(t.medals)||n.push(`${l+1}行目の出玉は整数で入れてください`)}),n.length)return n;for(let t=1;t<e.length;t++)$(e[t].jikoku)<$(e[t-1].jikoku)&&n.push(`${t+1}行目の時刻が前の行より前です。古い順に並べてください`);if(!s&&e.length>0){const t=e[0];t.shubetsu==="RB"||t.g>U||n.push(`1行目は、連チャンの最初の当選（RBの行か、スタートGが${U+1}G以上の行）にしてください。1行目が当日の最初の行なら「当日の最初の行から全て入れた」にチェックを入れてください`)}return n}function At(e,s,n){const t={status:"empty",errors:[],kiso:null,hantei:null,cutMatters:!1,autoCut:null,cutUsed:null,cutSource:"none"};if(e.length===0)return t;const l=St(e,s);if(l.length)return{...t,status:"error",errors:l};const a=wt(e),r=X(a,!1),o=r.h1||r.h2,c=s&&a.dmin>vt?a.rawCut:null;if(!o)return{...t,status:"higaitou",kiso:a,hantei:r,cutMatters:o,autoCut:c,cutUsed:null,cutSource:"none"};let h=null,d="none";if(n==="ari"||n==="nashi"?(h=n==="ari",d="answer"):c!==null&&(h=c,d="auto"),h===null)return{...t,status:"cut_needed",kiso:a,hantei:r,cutMatters:o,autoCut:c,cutUsed:null,cutSource:"none"};const u=X(a,h);return{status:u.h1||u.h2?"gaitou":"higaitou",errors:[],kiso:a,hantei:u,cutMatters:o,autoCut:c,cutUsed:h,cutSource:d}}function Rt(e){const s=e.replace(/[，、\t]/g," ").replace(/,/g," ").trim().split(/\s+/).filter(a=>a.length>0);if(s.length===0)return null;let n=null,t=null;const l=[];for(const a of s){const r=a.replace(/[０-９]/g,h=>String.fromCharCode(h.charCodeAt(0)-65248)).replace(/[－−ー]/g,"-"),o=r.toUpperCase();if(o==="BB"||o==="RB"||o==="ART"||o==="AT"){t=o==="AT"?"ART":o;continue}if(/[:：]/.test(r)){if(n=P(r),n===null)return null;continue}const c=r.replace(/[GgＧ枚]$/,"");if(/^-?\d+$/.test(c)){l.push(parseInt(c,10));continue}return null}return n===null||t===null||l.length!==2?null:{jikoku:n,g:l[0],medals:l[1],shubetsu:t}}const nt=["0d340409494c9514a7990072e309b8a191e9313f0c078d1ba4267169ccc454ae"],st="zegapain_haru_checker_unlock_v1";function lt(e){return e.trim().toUpperCase()}function Z(e){let s="";for(const n of e)s+=n.toString(16).padStart(2,"0");return s}async function at(e){const s=new TextEncoder().encode(e),n=globalThis.crypto?.subtle;if(n){const t=await n.digest("SHA-256",s);return Z(new Uint8Array(t))}return Z(It(s))}async function Et(e,s=nt){const n=lt(e);if(!n)return!1;const t=await at(n);return s.some(l=>l.toLowerCase()===t)}function _t(e=nt){try{const s=localStorage.getItem(st);return!!s&&e.some(n=>n.toLowerCase()===s.toLowerCase())}catch{return!1}}async function Ut(e){try{return localStorage.setItem(st,await at(lt(e))),null}catch{return"ブラウザに保存できませんでした。次回も解除キーの入力が必要です。"}}const Ot=new Uint32Array([1116352408,1899447441,3049323471,3921009573,961987163,1508970993,2453635748,2870763221,3624381080,310598401,607225278,1426881987,1925078388,2162078206,2614888103,3248222580,3835390401,4022224774,264347078,604807628,770255983,1249150122,1555081692,1996064986,2554220882,2821834349,2952996808,3210313671,3336571891,3584528711,113926993,338241895,666307205,773529912,1294757372,1396182291,1695183700,1986661051,2177026350,2456956037,2730485921,2820302411,3259730800,3345764771,3516065817,3600352804,4094571909,275423344,430227734,506948616,659060556,883997877,958139571,1322822218,1537002063,1747873779,1955562222,2024104815,2227730452,2361852424,2428436474,2756734187,3204031479,3329325298]);function It(e){const s=e.length,n=(s+8>>6<<6)+64,t=new Uint8Array(n);t.set(e),t[s]=128;const l=new DataView(t.buffer);l.setUint32(n-4,s*8>>>0),l.setUint32(n-8,Math.floor(s*8/4294967296));const a=new Uint32Array([1779033703,3144134277,1013904242,2773480762,1359893119,2600822924,528734635,1541459225]),r=new Uint32Array(64),o=(d,u)=>d>>>u|d<<32-u;for(let d=0;d<n;d+=64){for(let f=0;f<16;f++)r[f]=l.getUint32(d+f*4);for(let f=16;f<64;f++){const x=o(r[f-15],7)^o(r[f-15],18)^r[f-15]>>>3,j=o(r[f-2],17)^o(r[f-2],19)^r[f-2]>>>10;r[f]=r[f-16]+x+r[f-7]+j>>>0}let[u,m,w,A,v,I,N,L]=a;for(let f=0;f<64;f++){const x=o(v,6)^o(v,11)^o(v,25),j=v&I^~v&N,Y=L+x+j+Ot[f]+r[f]>>>0,dt=o(u,2)^o(u,13)^o(u,22),ft=u&m^u&w^m&w,ht=dt+ft>>>0;L=N,N=I,I=v,v=A+Y>>>0,A=w,w=m,m=u,u=Y+ht>>>0}a[0]+=u,a[1]+=m,a[2]+=w,a[3]+=A,a[4]+=v,a[5]+=I,a[6]+=N,a[7]+=L}const c=new Uint8Array(32),h=new DataView(c.buffer);for(let d=0;d<8;d++)h.setUint32(d*4,a[d]);return c}const ot="zegapain_haru_checker_input_v1";function H(){return{rows:[],fullDay:!1,cut:"auto",bulkOrder:"new",addType:"ART"}}function Nt(){try{const e=localStorage.getItem(ot);if(!e)return H();const s=JSON.parse(e),n=H();return{rows:Array.isArray(s.rows)?s.rows.filter(l=>l&&typeof l=="object").map(l=>({jikoku:String(l.jikoku??""),g:Number(l.g),medals:Number(l.medals),shubetsu:["BB","RB","ART"].includes(String(l.shubetsu))?l.shubetsu:"ART"})):[],fullDay:typeof s.fullDay=="boolean"?s.fullDay:n.fullDay,cut:s.cut==="ari"||s.cut==="nashi"?s.cut:"auto",bulkOrder:s.bulkOrder==="old"?"old":"new",addType:["BB","RB","ART"].includes(s.addType)?s.addType:n.addType}}catch{return H()}}let i=Nt(),G=null,O="",S=[],C=null;function z(){try{localStorage.setItem(ot,JSON.stringify(i))}catch{G="ブラウザに保存できませんでした。画面を閉じると入力が消えます。"}}function y(){z(),W()}const p=document.getElementById("app");let rt=_t(),R=null,E=!1;function k(e){return e.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;")}function tt(e){const s=(Math.round(e*1e4)/1e4).toString(),[n,t]=s.split("."),l=n.startsWith("-"),a=(l?n.slice(1):n).replace(/\B(?=(\d{3})+(?!\d))/g,",");return`${l?"-":""}${a}${t?"."+t:""}枚`}function B(e){return e?"あり":"なし"}function b(e){return e?'<span class="ok">○</span>':'<span class="ng">×</span>'}const it=`
  <footer class="foot">
    <div>判定は、実戦データ統合表のハル決戦失敗後①②と同じ式で計算しています。</div>
    <div class="foot-disclaimer">本ツールの判定結果は参考情報です。実際の遊技における判断と結果は、すべて利用者ご自身の責任となります。判定結果に基づく損失について、作成者は一切の責任を負いません。</div>
  </footer>`,ct=`
  <header class="top">
    <div class="brand-title">ゼーガペインETR ハル決戦失敗後判定</div>
    <div class="brand-sub">端末内で計算します。通信は行いません。</div>
  </header>`;function Tt(){p.innerHTML=`
    ${ct}
    <main class="layout one">
      <section class="panel unlock-panel">
        <h2>パスワードの入力</h2>
        <p class="hint">noteの記事に書かれたパスワードを入力してください。一度入力すると、このブラウザでは次回から入力不要です。</p>
        <form id="unlock-form" class="unlock-form" autocomplete="off">
          <input id="unlock-input" class="unlock-input" type="text" inputmode="latin" autocapitalize="characters" spellcheck="false" placeholder="パスワード" aria-label="パスワード" ${E?"disabled":""} />
          <button type="submit" class="btn btn-primary" ${E?"disabled":""}>使い始める</button>
        </form>
        ${R?`<div class="err" role="alert">${k(R)}</div>`:""}
      </section>
    </main>
    ${it}`;const e=p.querySelector("#unlock-form"),s=p.querySelector("#unlock-input");s.focus(),e.addEventListener("submit",async n=>{if(n.preventDefault(),E)return;const t=s.value;E=!0;try{if(await Et(t)){const l=await Ut(t);rt=!0,R=null,l&&(G=l)}else R="パスワードが違います"}catch{R="パスワードを確認できませんでした"}finally{E=!1}W()})}function ut(e,s,n){return`<div class="segs" role="group" aria-label="種別">${["BB","RB","ART"].map(t=>`<button type="button" class="seg ${s===t?"selected":""}" data-action="${e}" data-type="${t}" ${n!==void 0?`data-idx="${n}"`:""}>${t}</button>`).join("")}</div>`}function Bt(e){if(i.rows.length===0)return'<div class="empty">まだ行がありません。下の欄から1行ずつ入れるか、まとめて入力を使ってください。</div>';const s=e.kiso?e.kiso.chainStartIndex:-1;return`
    <div class="table-wrap">
      <table class="rows">
        <thead><tr><th>行</th><th>時刻</th><th>スタートG</th><th>出玉</th><th>種別</th><th></th></tr></thead>
        <tbody>
          ${i.rows.map((n,t)=>`
            <tr class="${s>=0&&t>=s?"in-chain":""}">
              <td class="num">${t+1}</td>
              <td><input class="cell cell-time" data-field="jikoku" data-idx="${t}" value="${k(n.jikoku)}" inputmode="numeric" aria-label="${t+1}行目の時刻" /></td>
              <td><input class="cell cell-num" data-field="g" data-idx="${t}" value="${Number.isFinite(n.g)?n.g:""}" inputmode="numeric" aria-label="${t+1}行目のスタートG" /></td>
              <td><input class="cell cell-num" data-field="medals" data-idx="${t}" value="${Number.isFinite(n.medals)?n.medals:""}" inputmode="text" aria-label="${t+1}行目の出玉" /></td>
              <td>${ut("row-type",n.shubetsu,t)}</td>
              <td><button type="button" class="btn btn-ghost" data-action="row-del" data-idx="${t}" aria-label="${t+1}行目を消す">消す</button></td>
            </tr>`).join("")}
        </tbody>
      </table>
    </div>
    ${s>=0?'<div class="hint">色の付いた行が、判定する連チャン（直前の連チャン）です。</div>':""}`}function Gt(e){return`
    <section class="panel input-panel">
      <h2>当選履歴の入力</h2>
      <ol class="how">
        <li>データカウンターやデータサイトの当選履歴を、<strong>古い順</strong>（上が古い）に1行ずつ入れます。</li>
        <li>1行目は、当日の最初の行か、判定する連チャンの最初の当選（RBの行か、スタートG${U+1}G以上の行）にします。当日の最初の行から入れた時は、下の「当日の最初の行から全て入れた」にチェックを入れます。</li>
        <li>出玉がマイナスの行も、そのまま入れます。</li>
      </ol>
      <label class="check">
        <input type="checkbox" data-action="fullday" ${i.fullDay?"checked":""} />
        <span>当日の最初の行から全て入れた（有利区間切断を自動で計算します）</span>
      </label>
      ${Bt(e)}
      <form id="add-form" class="add" autocomplete="off">
        <div class="add-title">行を足す（${i.rows.length+1}行目）</div>
        <div class="add-grid">
          <label>時刻<input id="add-time" class="cell" inputmode="numeric" placeholder="10:22" /></label>
          <label>スタートG<input id="add-g" class="cell" inputmode="numeric" placeholder="137" /></label>
          <label>出玉<input id="add-m" class="cell" inputmode="text" placeholder="165" /></label>
        </div>
        ${ut("add-type",i.addType)}
        <div class="add-actions">
          <button type="submit" class="btn btn-primary">足す</button>
          <button type="button" class="btn btn-danger" data-action="clear" ${i.rows.length?"":"disabled"}>全て消す</button>
        </div>
        <div id="add-error" class="err" role="alert" hidden></div>
      </form>
      <details class="bulk" ${O||S.length?"open":""}>
        <summary>まとめて入力</summary>
        <p class="hint">1行に「時刻 スタートG 出玉 種別」を空白で区切って書きます（例：10:22 137 0 RB）。データの写しを貼り付けてもかまいません。</p>
        <textarea id="bulk-text" rows="6" spellcheck="false" placeholder="${i.bulkOrder==="new"?"10:22 1 165 ART&#10;10:22 137 0 RB":"10:22 137 0 RB&#10;10:22 1 165 ART"}">${k(O)}</textarea>
        <div class="bulk-row">
          <span>貼った行の並び</span>
          <div class="segs">
            <button type="button" class="seg ${i.bulkOrder==="new"?"selected":""}" data-action="bulk-order" data-order="new">上が新しい</button>
            <button type="button" class="seg ${i.bulkOrder==="old"?"selected":""}" data-action="bulk-order" data-order="old">上が古い</button>
          </div>
        </div>
        <div class="add-actions">
          <button type="button" class="btn btn-primary" data-action="bulk-replace">今の行と置き換える</button>
          <button type="button" class="btn" data-action="bulk-append">後ろに足す</button>
        </div>
        ${S.length?`<div class="err" role="alert">${S.map(k).join("<br>")}</div>`:""}
      </details>
    </section>`}function Lt(e){if(!e.cutMatters)return"";let s;i.fullDay?e.autoCut===null?s="区間差枚が2,400枚に近く、履歴からは決められません。あり、なしを選んでください。":s=`履歴からの計算：${B(e.autoCut)}`:s="当日の最初の行から入れると、履歴から計算します。";const n=(t,l)=>`<button type="button" class="seg ${i.cut===t?"selected":""}" data-action="cut" data-cut="${t}">${l}</button>`;return`
    <div class="cut ${e.status==="cut_needed"?"cut-need":""}">
      <div class="cut-q">判定する連チャンの中で、有利区間切断（区間差枚+2,400枚に届いて有利区間が終わる）がありましたか。</div>
      <div class="segs">${n("auto","履歴から計算")}${n("ari","あり")}${n("nashi","なし")}</div>
      <div class="hint">${k(s)}</div>
    </div>`}function xt(e){let s;if(e.status==="empty")s='<div class="status st-empty">行を入れてください</div>';else if(e.status==="error")s='<div class="status st-error">入力を直してください</div>';else if(e.status==="cut_needed")s='<div class="status st-hold">有利区間切断の有無を選んでください</div>';else if(e.status==="gaitou"){const t=e.hantei;s=`<div class="status st-ok">${t.h1&&t.h2?"ハル決戦失敗後①と②":t.h1?"ハル決戦失敗後①":"ハル決戦失敗後②"}<span class="status-sub">ハル決戦失敗後です</span></div>`}else s='<div class="status st-ng">該当しません<span class="status-sub">ハル決戦失敗後ではありません</span></div>';let n="";if(e.status==="error")n=`<ul class="errs">${e.errors.map(t=>`<li>${k(t)}</li>`).join("")}</ul>`;else if(e.kiso){const t=e.kiso,l=e.cutMatters?e.cutUsed===null?"未選択":`${B(e.cutUsed)}（${e.cutSource==="auto"?"履歴から計算":"選んだ値"}）`:"判定に関係しません",a=e.cutUsed===!1,r=!t.hw,o=M<=t.d&&t.d<=K,c=t.pa!==null&&t.pa>=_,h=q<=t.d&&t.d<=D,d=t.last!==null&&t.last<=g,u=t.nr>=F,m=t.mk,w=t.d<=J,A=e.cutMatters?`<li>${b(r)} ハル決戦成功と見られる行が無い</li><li>${e.cutUsed===null?'<span class="hold">？</span>':b(a)} 有利区間切断が無い</li>`:`<li>${b(r)} ハル決戦成功と見られる行が無い</li><li>― 有利区間切断が無い</li>`;n=`
      <table class="kiso">
        <tr><th>判定する連チャン</th><td>${t.chainStartIndex+1}行目から${i.rows.length}行目（当選${t.ren}回、${t.nr}行）</td></tr>
        <tr><th>連チャンの差枚</th><td>${tt(t.d)}</td></tr>
        <tr><th>ハル決戦と見られる行の前の差枚</th><td>${t.pa===null?"該当行なし":tt(t.pa)}</td></tr>
        <tr><th>最後の行の出玉</th><td>${t.last===null?"―":`${t.last}枚`}</td></tr>
        <tr><th>ハル決戦成功と見られる行</th><td>${B(t.hw)}</td></tr>
        <tr><th>ハル決戦失敗と見られる行</th><td>${B(t.mk)}</td></tr>
        <tr><th>有利区間切断</th><td>${l}</td></tr>
      </table>
      <div class="conds">
        <div class="cond">
          <div class="cond-title">共通</div>
          <ul>${A}</ul>
        </div>
        <div class="cond">
          <div class="cond-title">① その1</div>
          <ul>
            <li>${b(o)} 連チャンの差枚が${M.toLocaleString()}～${K.toLocaleString()}枚</li>
            <li>${b(c)} ハル決戦と見られる行の前の差枚が${_}枚以上</li>
          </ul>
        </div>
        <div class="cond">
          <div class="cond-title">① その2</div>
          <ul>
            <li>${b(h)} 連チャンの差枚が${q.toLocaleString()}～${D.toLocaleString()}枚</li>
            <li>${b(d)} 最後の行の出玉が${g}枚以下</li>
            <li>${b(u)} 連チャンの行数が${F}行以上</li>
          </ul>
        </div>
        <div class="cond">
          <div class="cond-title">②</div>
          <ul>
            <li>${b(m)} ハル決戦失敗と見られる行がある</li>
            <li>${b(w)} 連チャンの差枚が${J.toLocaleString()}枚以下</li>
          </ul>
        </div>
      </div>
      <details class="words">
        <summary>言葉の意味</summary>
        <ol>
          <li>連チャン：RBの行か、スタートG${U+1}G以上の行から、次のその行の前までの行です。</li>
          <li>連チャンの差枚：最初の行は出玉だけ、2行目からは「出玉 − スタートG × 50/32」を足した値です。</li>
          <li>ハル決戦と見られる行：RB以外で出玉${g}枚以下の行です（連チャンの最初の行を除く）。</li>
          <li>ハル決戦成功と見られる行：RB以外で出玉${g}枚以下の行から次の行まで6分以上（次の行のスタートG × 0.08分を引く）あき、次の行がスタートG0～1Gで出玉50枚以上の時です。連チャンの中で、この形の最後の行で決まります。</li>
          <li>ハル決戦失敗と見られる行：RB以外で出玉${g}枚以下の行から次の行まで3分以上6.5分未満（次の行のスタートG × 0.08分を引く）、その行の前の連チャンの差枚が${_}枚以上、次の行の出玉が29枚以下の時です。</li>
        </ol>
      </details>`}return`
    <section class="panel result-panel" aria-live="polite">
      <h2>判定</h2>
      ${s}
      ${e.status!=="error"&&e.status!=="empty"?Lt(e):""}
      ${n}
    </section>`}function W(){if(!rt){Tt();return}const e=JSON.stringify([i.rows,i.fullDay]);C!==null&&e!==C&&i.cut!=="auto"&&(i.cut="auto",z()),C=e;const s=At(i.rows,i.fullDay,i.cut);p.innerHTML=`
    ${ct}
    ${G?`<div class="notice">${k(G)}</div>`:""}
    <main class="layout">
      ${xt(s)}
      ${Gt(s)}
    </main>
    ${it}`,Ht()}function T(e){const s=e.trim().replace(/[０-９]/g,n=>String.fromCharCode(n.charCodeAt(0)-65248)).replace(/[－−ー]/g,"-");return/^-?\d+$/.test(s)?parseInt(s,10):NaN}function jt(){const e=O.split(/\r?\n/).filter(t=>t.trim().length>0),s=[],n=[];return e.forEach((t,l)=>{const a=Rt(t);a?s.push(a):n.push(`${l+1}行目を読めません：${t.trim()}`)}),S=n,n.length||s.length===0?(n.length||(S=["行がありません"]),null):i.bulkOrder==="new"?s.reverse():s}function Ht(){p.querySelectorAll("input.cell[data-field]").forEach(t=>{t.addEventListener("change",()=>{const l=Number(t.dataset.idx),a=i.rows[l];a&&(t.dataset.field==="jikoku"?a.jikoku=P(t.value)??t.value.trim():t.dataset.field==="g"?a.g=T(t.value):a.medals=T(t.value),y())})});const e=p.querySelector('input[data-action="fullday"]');e?.addEventListener("change",()=>{i.fullDay=e.checked,y()});const s=p.querySelector("#bulk-text");s?.addEventListener("input",()=>{O=s.value}),p.querySelectorAll("button[data-action]").forEach(t=>{t.addEventListener("click",()=>Ct(t))}),p.querySelector("#add-form")?.addEventListener("submit",t=>{t.preventDefault();const l=p.querySelector("#add-time"),a=p.querySelector("#add-g"),r=p.querySelector("#add-m"),o=p.querySelector("#add-error"),c=P(l.value),h=T(a.value),d=T(r.value),u=[];if(c===null&&u.push("時刻は 10:22 か 1022 の形で入れてください"),(!Number.isInteger(h)||h<0)&&u.push("スタートGは0以上の整数で入れてください"),Number.isInteger(d)||u.push("出玉は整数で入れてください（マイナスも可）"),u.length){o.hidden=!1,o.innerHTML=u.map(k).join("<br>");return}i.rows.push({jikoku:c,g:h,medals:d,shubetsu:i.addType}),y(),p.querySelector("#add-time")?.focus()})}function Ct(e){const s=e.dataset.action;if(s==="row-type"){const n=i.rows[Number(e.dataset.idx)];n&&(n.shubetsu=e.dataset.type),y()}else if(s==="add-type")i.addType=e.dataset.type,z(),e.parentElement?.querySelectorAll(".seg").forEach(n=>n.classList.toggle("selected",n===e));else if(s==="row-del")i.rows.splice(Number(e.dataset.idx),1),y();else if(s==="clear")window.confirm("入れた行を全て消します。よろしいですか。")&&(i.rows=[],i.cut="auto",y());else if(s==="cut")i.cut=e.dataset.cut,y();else if(s==="bulk-order")i.bulkOrder=e.dataset.order==="old"?"old":"new",y();else if(s==="bulk-replace"||s==="bulk-append"){const n=jt();n&&(i.rows=s==="bulk-replace"?n:i.rows.concat(n),i.cut="auto",O="",S=[]),y()}}"serviceWorker"in navigator&&location.protocol.startsWith("http")&&navigator.serviceWorker.register("./sw.js").catch(()=>{});W();
