/* 擬答 PDF：私人 repo，本機唯讀金鑰讀取後在頁面內顯示（PDF 不放在本網站） */
(()=>{
const $=s=>document.querySelector(s),esc=s=>String(s).replace(/[&<>"]/g,c=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
/* ---------- 擬答 PDF：連到私人 repo（需登入 GitHub） ---------- */
const GZ={"估價師/不動產估價實務":[102,103,104,105,106,107,108,109,110,111,112,113,114,115],"估價師/不動產估價理論":[102,103,104,105,106,107,108,109,110,111,112,113,114,115],"估價師/不動產投資分析":[102,103,104,105,106,107,108,109,110,111,112],"估價師/不動產經濟學":[102,103,104,105,106,107,108,109,110,111,112,113,114,115],"估價師/土地利用法規":[102,103,104,105,106,107,108,109,110,111,112,113,114,115],"估價師/民法物權與不動產法規":[102,103,104,105,106,107,108,109,110,111,112,113,114,115],"高考三級地政/不動產估價":[100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115],"高考三級地政/土地政策":[100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115],"高考三級地政/土地法規":[100,101,102,103,104,105,106,107,108,109,110,111,112,113,114,115],"高考三級地政/土地登記":[100,102,103,104,105,106,107,108,109,110,111,112],"高考三級地政/土地經濟學":[100,101,102,103,104,105,107,108,109,110,111,112],"高考三級地政/民法":[107,108,109,110,111,112,113,114,115],"地特三等地政/不動產估價":[100,101,102,103,104,105,106,107,108,109,110,111,112,113,114],"地特三等地政/土地政策":[100,101,102,103,104,105,106,107,108,109,110,111,112,113,114],"地特三等地政/土地法規":[100,101,103,104,105,106,107,108,109,110,111,112,113,114],"地特三等地政/土地登記":[100,101,102,103,104,105,106,107,108,109,110,111,112],"地特三等地政/土地經濟學":[100,101,102,103,104,105,106,107,108,109,110,111,112],"地特三等地政/民法":[100,101,102,103,104,105,107,108,109,110,111,112,113,114]};
const GZSUB={"理論":"估價師/不動產估價理論","實務":"估價師/不動產估價實務","投資":"估價師/不動產投資分析","經濟":"估價師/不動產經濟學","土地利用法規":"估價師/土地利用法規","法規":"估價師/民法物權與不動產法規","民法物權與不動產法規":"估價師/民法物權與不動產法規","民法":"估價師/民法物權與不動產法規"};
function gzPath(dir,y){const ys=GZ[dir];if(!ys||!ys.includes(+y))return null;return dir+"/"+y+(dir.startsWith("估價師")?"":"_解答")+".pdf"}
function gzOf(src,subj){let m;src=String(src||"");
  if((m=src.match(/^(\d+)估價師/)))return gzPath("估價師/"+({theory:"不動產估價理論",practice:"不動產估價實務",landuse:"土地利用法規",econ:"不動產經濟學",invest:"不動產投資分析"}[subj]||"民法物權與不動產法規"),m[1]);
  if((m=src.match(/^(\d+)高考(.+?)申/)))return gzPath("高考三級地政/"+m[2],m[1]);
  if((m=src.match(/^(\d+)地特(.+?)申/)))return gzPath("地特三等地政/"+m[2],m[1]);
  if((m=src.match(/^考古題(\d+)-(.+?)-/)))return GZSUB[m[2]]?gzPath(GZSUB[m[2]],m[1]):null;return null}
function gzLink(p){if(!p)return "";return `<button class="chip" data-gz="${esc(p)}">📄 擬答 ${esc(p.replace(/^.*\//,"").replace(/_解答/,"").replace(".pdf","年"))}</button>`}
const GZREPO="khrishu1105/appraiser-answers";let pdfjsP=null;
const gzTok=()=>{try{return localStorage.getItem("gzTok")||""}catch(e){return ""}};
function loadPdfjs(){return pdfjsP=pdfjsP||new Promise((ok,ng)=>{const sc=document.createElement("script");sc.src="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.min.js";
  sc.onload=()=>{pdfjsLib.GlobalWorkerOptions.workerSrc="https://cdnjs.cloudflare.com/ajax/libs/pdf.js/3.11.174/pdf.worker.min.js";ok(pdfjsLib)};sc.onerror=ng;document.head.appendChild(sc)})}
function gzClose(){const o=$("#gzov");if(o)o.remove();document.body.style.overflow=""}
async function openGZ(p){gzClose();document.body.style.overflow="hidden";
  document.body.insertAdjacentHTML("beforeend",`<div id="gzov" style="position:fixed;inset:0;z-index:9999;background:#0d0f13;overflow:auto;-webkit-overflow-scrolling:touch;color:#eee">
    <div style="position:sticky;top:0;display:flex;gap:8px;align-items:center;padding:10px 12px;background:#111;z-index:1"><b style="flex:1">📄 擬答 ${esc(p.replace(/^[^/]+\//,"").replace("/"," ").replace(/_解答/,"").replace(".pdf","年"))}</b><button id="gzx" style="padding:7px 12px;border-radius:999px;border:1px solid #666;background:#222;color:#fff;font-size:14px;cursor:pointer">關閉 ✕</button></div>
    <div id="gzb" style="padding:12px;max-width:900px;margin:0 auto">讀取中…</div></div>`);
  $("#gzx").onclick=gzClose;const box=$("#gzb");
  const ask=msg=>{box.innerHTML=`<p>${msg}</p><p style="font-size:14px;line-height:1.8">第一次使用要在這支手機存一把<b>唯讀金鑰</b>（只存在這台裝置）：<br>GitHub → Settings → Developer settings → Fine-grained tokens → Generate<br>Repository access 只選 <b>appraiser-answers</b>；Permissions → Contents 設 <b>Read-only</b>。</p>
    <input id="gzt" placeholder="貼上 github_pat_…" style="width:100%;font-size:16px;padding:10px;border-radius:10px;border:1px solid #555;background:#222;color:#fff">
    <div class="btns"><button class="btn pri" id="gzs">儲存並開啟</button></div>`;
    $("#gzs").onclick=()=>{const v=$("#gzt").value.trim();if(!v)return;try{localStorage.setItem("gzTok",v)}catch(e){}openGZ(p)}};
  const tok=gzTok();if(!tok)return ask("尚未設定金鑰。");
  try{const r=await fetch(`https://api.github.com/repos/${GZREPO}/contents/${p.split("/").map(encodeURIComponent).join("/")}`,{headers:{Authorization:"Bearer "+tok,Accept:"application/vnd.github.raw"}});
    if(r.status===401||r.status===403||r.status===404){try{localStorage.removeItem("gzTok")}catch(e){}return ask("金鑰無效或沒有權限（"+r.status+"），請重新貼上。")}
    if(!r.ok)throw new Error("HTTP "+r.status);
    const buf=await r.arrayBuffer(),lib=await loadPdfjs(),doc=await lib.getDocument({data:buf}).promise;box.innerHTML="";
    const w=Math.min(box.clientWidth||360,900),dpr=Math.min(window.devicePixelRatio||1,2);
    for(let i=1;i<=doc.numPages;i++){if(!$("#gzov"))return;const pg=await doc.getPage(i),v0=pg.getViewport({scale:1}),sc=w/v0.width,v=pg.getViewport({scale:sc*dpr});
      const c=document.createElement("canvas");c.width=v.width;c.height=v.height;c.style.cssText=`width:${w}px;display:block;margin:0 auto 10px;background:#fff;border-radius:6px`;box.appendChild(c);
      await pg.render({canvasContext:c.getContext("2d"),viewport:v}).promise}
  }catch(e){box.innerHTML=`<p>讀取失敗：${esc(e.message)}，請確認網路後再試。</p>`}}
function gzBrowse(){gzClose();document.body.style.overflow="hidden";
  const order=Object.keys(GZ).sort((a,b)=>(a.startsWith("估價師")?0:1)-(b.startsWith("估價師")?0:1));
  const chip='display:inline-block;margin:4px;padding:7px 12px;border-radius:999px;border:1px solid #666;background:#222;color:#fff;font-size:14px;cursor:pointer';
  let h="";for(const d of order){const [g,sj]=d.split("/");h+=`<div style="margin:14px 0 4px;font-weight:700">${esc(sj)} <small style="opacity:.6;font-weight:400">${g==="估價師"?"估價師":g.replace("三級地政","").replace("三等地政","")}</small></div><div>${GZ[d].slice().reverse().map(y=>`<button style="${chip}" data-gz="${esc(d+"/"+y+(g==="估價師"?"":"_解答")+".pdf")}">${y}</button>`).join("")}</div>`}
  document.body.insertAdjacentHTML("beforeend",`<div id="gzov" style="position:fixed;inset:0;z-index:9999;background:#0d0f13;overflow:auto;-webkit-overflow-scrolling:touch;color:#eee;font-family:inherit">
    <div style="position:sticky;top:0;display:flex;gap:8px;align-items:center;padding:10px 12px;background:#111;z-index:1"><b style="flex:1">📄 歷屆擬答</b><button id="gzx" style="${chip}">關閉 ✕</button></div>
    <div style="padding:4px 14px 30px;max-width:900px;margin:0 auto">${h}</div></div>`);$("#gzx").onclick=gzClose}
document.addEventListener("click",e=>{const b=e.target.closest&&e.target.closest("[data-gz]");if(b){e.preventDefault();openGZ(b.dataset.gz)}});
window.gzBrowse=gzBrowse;window.gzOf=gzOf;window.gzLink=gzLink;window.openGZ=openGZ;
})();
