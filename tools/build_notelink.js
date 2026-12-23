// 由核心議題筆記(notes.js)自動產生「法條 → 對應重點整理段落」索引 notelink.js
// 用法：node tools/build_notelink.js   （改了 notes.js 後重跑）
// 判斷某個「§N」屬於哪部法：①前面緊接法名簡稱（民§、土§、平均§、土稅§…）就照簡稱；②沒寫法名 → 歸該篇筆記的預設法。
const fs=require("fs"),path=require("path");const R=path.join(__dirname,"..");
global.window={};require(R+"/notes.js");require(R+"/laws.js");require(R+"/chapters.js");
const TARGET=["民法（物權編）","土地法","平均地權條例","土地稅法","不動產經紀業管理條例","公寓大廈管理條例","土地登記規則",
  "都市計畫法","區域計畫法","國土計畫法","非都市土地使用管制規則","都市更新條例","土地徵收條例"];            // 要建索引的法
const GRP_LAW={"民法物權":"民法（物權編）","土地法":"土地法","平均地權條例":"平均地權條例","土地稅法":"土地稅法",
  "經紀業管理條例":"不動產經紀業管理條例","公寓大廈管理條例":"公寓大廈管理條例"};          // 筆記群組 → 預設法
// 法名簡稱（越具體越前面）；OTHER＝非目標法，用來排除
const QUAL=[
  [/(非都市土地使用管制規則|非都管制規則|管制規則)\s*(第)?$/,"非都市土地使用管制規則"],
  [/(施行細則|細則)\s*(第)?$/,"OTHER"],[/(土地登記規則|登記規則|土登規則|登規)\s*(第)?$/,"土地登記規則"],[/(技術規則|技規|規則)\s*(第)?$/,"OTHER"],
  [/(公寓大廈管理條例|公寓條例|公寓|公大)\s*(第)?$/,"公寓大廈管理條例"],[/(不動產經紀業管理條例|經紀業管理條例|經紀條例|經紀業|經紀)\s*(第)?$/,"不動產經紀業管理條例"],[/(土地徵收條例|徵收條例|土徵條例|土徵|徵)\s*(第)?$/,"土地徵收條例"],
  [/(都市計畫法|都計法|都計)\s*(第)?$/,"都市計畫法"],[/(區域計畫法|區計法|區計)\s*(第)?$/,"區域計畫法"],[/(國土計畫法|國土法)\s*(第)?$/,"國土計畫法"],
  [/(非都市土地使用管制規則|非都管制規則|管制規則|非都)\s*(第)?$/,"非都市土地使用管制規則"],[/(都市更新條例|都更條例|都更)\s*(第)?$/,"都市更新條例"],
  [/(所得稅法|所得稅|房屋稅條例?|房屋稅|契稅條例|契稅|消保法|公平法|農發條例|農業發展條例|促參法|稅捐稽徵法|遺贈稅法|國有財產法|國產法|三七五|減租條例|強制執行法|行政程序法|訴願法)\s*(第)?$/,"OTHER"],
  [/(土地稅法|土稅|稅法)\s*(第)?$/,"土地稅法"],[/(平均地權條例|平均地權|平均|平權|平)\s*(第)?$/,"平均地權條例"],
  [/(土地法|土法|土)\s*(第)?$/,"土地法"],[/(民法|民)\s*(第)?$/,"民法（物權編）"],
];
const qual=pre=>{for(const [re,l] of QUAL) if(re.test(pre)) return l; return null;};
const ORDER={},EXIST={};
for(const l of TARGET){ORDER[l]=window.LAWS[l].arts.filter(a=>a.text!=="（刪除）").map(a=>String(a.no));EXIST[l]=new Set(ORDER[l]);}
// 解析一段文字中的條號 → [{law,nos,range}]
function parse(h,def){
  const out=[];const re=/§\s*(\d+(?:-\d+)?)(\s*[～~]\s*§?\s*(\d+(?:-\d+)?)|(?:\s*[／/、]\s*§?\s*\d+(?:-\d+)?)*)/g;let m;
  while((m=re.exec(h))){
    const law=qual(h.slice(Math.max(0,m.index-8),m.index))||def;
    if(!law||!EXIST[law]) continue;
    if(m[3]){const o=ORDER[law],i=o.indexOf(m[1]),j=o.indexOf(m[3]); if(i>=0&&j>=i) out.push({law,range:o.slice(i,j+1)});}
    else{const nos=[m[1],...((m[2]||"").match(/\d+(?:-\d+)?/g)||[])].filter(x=>EXIST[law].has(x)); if(nos.length) out.push({law,nos});}
  }
  return out;
}
const SKIP=/估價師歷屆考點對照/;
const LINK={};TARGET.forEach(l=>LINK[l]={});
const add=(law,no,item)=>{(LINK[law][no]=LINK[law][no]||[]).push(item)};
const FULL=new Set(); // 整段掛到條文的段落（src）
const TITLE_LAW={"都市計畫法（§1～§87）":"都市計畫法","區域計畫法（§1～§24）":"區域計畫法","非都市土地使用管制規則（重點）":"非都市土地使用管制規則","土地徵收條例：徵收與補償":"土地徵收條例"};
window.NOTES.filter(n=>(n.subj==="law"||n.subj==="landuse")&&!/^📝/.test(n.grp||"")&&!(/^🗄️/.test(n.grp||"")&&(n.md.match(/^:::card/gm)||[]).length>=5)).forEach(n=>{
  const defN=TITLE_LAW[n.title]||(n.subj==="law"?GRP_LAW[n.grp]:null)||null;
  const blocks=[];let curB=null,trail=[];
  n.md.split("\n").forEach(l=>{const m=l.match(/^(#{1,4}) (.*)$/);
    if(m){ if(m[1].length===1){curB=null;return;}
      trail=trail.slice(0,m[1].length-2);trail[m[1].length-2]=m[2];
      curB={h:m[2],trail:[...trail],body:[]};blocks.push(curB);}
    else if(curB) curB.body.push(l);});
  /* 某標題明寫「土地法§34-1」這類法名 → 它底下沒寫法名的條號都算該法 */
  /* 標題寫了法名（如「🏞️ 國土計畫法（概念）」或「土地法§34-1」）→ 該段及子段未寫法名的條號都算該法 */
  const NAMES=TARGET.slice().sort((a,b)=>b.length-a.length);
  const headLaw=t=>{const re=/§/g;let m;while((m=re.exec(t))){const q=qual(t.slice(Math.max(0,m.index-8),m.index));if(q&&q!=="OTHER")return q;}
    const nm=NAMES.find(x=>t.includes(x.replace("（物權編）","")));return nm&&nm!==defN?nm:null;};
  blocks.forEach(b=>{
    if(SKIP.test(b.trail.join("|"))) return;
    let def=defN;for(let k=b.trail.length-1;k>=0;k--){const q=b.trail[k]&&headLaw(b.trail[k]);if(q&&(k<b.trail.length-1||!/§/.test(b.trail[k]))){def=q;break;}}
    const src=n.title+" › "+b.trail.filter(Boolean).join(" › ");
    const body=b.body.join("\n").trim();
    // ① 段落：標題點名 → 掛；標題只有範圍 → ≤8 條全掛；沒點名 → 繼承最近祖先（大範圍只掛首條）
    if(body.replace(/\s/g,"").length>20 && !/逐條補充|（刪除）/.test(b.h)){
      for(let k=b.trail.length-1;k>=0;k--){
        if(k<b.trail.length-1&&/§/.test(b.h))break; /* 自己標題有寫條號（但不是目標法）就不往上繼承 */
       const t=b.trail[k];if(!t)continue;const ps=parse(t,def);if(!ps.length)continue;
        const tg=[];ps.forEach(p=>{ if(p.nos) p.nos.forEach(x=>tg.push([p.law,x])); else (p.range.length<=8?p.range:[p.range[0]]).forEach(x=>tg.push([p.law,x])); });
        tg.forEach(([l,no])=>add(l,no,{src,note:n.title,md:"### "+b.h+"\n\n"+body}));if(tg.length)FULL.add(src);break;}
    }
    const bl=b.body;let i=0;
    // ② 粗體條號小段（**§834／§835 …**）
    while(i<bl.length){const m=bl[i].match(/^\*\*((?:[^*§]{0,8})§[^*]+)\*\*/);
      if(m){let j=i+1;while(j<bl.length&&!/^\*\*[^*§]{0,8}§/.test(bl[j])&&!/^#{1,4} /.test(bl[j]))j++;
        const seg=bl.slice(i,j).join("\n").trim();
        parse(m[1],def).forEach(p=>(p.nos||[]).forEach(no=>add(p.law,no,{src,note:n.title,md:seg})));i=j;}else i++;}
    // ②b 清單式逐條（- **§5** ★★ …），到下一個同層「- **§」或標題為止
    i=0;
    while(i<bl.length){const m=bl[i].match(/^- \*\*((?:[^*§]{0,8})§[^*]+)\*\*/);
      if(m){let j=i+1;while(j<bl.length&&!/^- \*\*[^*§]{0,8}§/.test(bl[j])&&!/^#{1,4} /.test(bl[j])&&!/^\*\*[^*]+\*\*\s*$/.test(bl[j]))j++;
        const seg=bl.slice(i,j).join("\n").trim();
        parse(m[1],def).forEach(p=>(p.nos||(p.range.length<=4?p.range:[])).forEach(no=>add(p.law,no,{src,note:n.title,md:seg})));i=j;}else i++;}
    // ③ 表格：第一欄點名條文的列 → 迷你表
    i=0;
    while(i<bl.length){
      if(/^\s*\|/.test(bl[i])){let j=i;while(j<bl.length&&/^\s*\|/.test(bl[j]))j++;
        const rows=bl.slice(i,j),head=rows[0],sep=rows[1]&&/^\s*\|[-:\s|]+\|\s*$/.test(rows[1])?rows[1]:null;
        if(sep){const by={};
          rows.slice(2).forEach(r=>{parse(r.split("|")[1]||"",def).forEach(p=>(p.nos||[]).forEach(no=>{const k=p.law+"|"+no;(by[k]=by[k]||[]).push(r)}))});
          for(const [k,rs] of Object.entries(by)){const [l,no]=k.split("|");add(l,no,{src:src+"（表格）",note:n.title,md:[head,sep,...rs].join("\n")});}}
        i=j;}else i++;}
  });
});
/* 手動補掛：筆記沒寫條號、程式抓不到，但內容明確對應某條（已人工核對條文） */
const MANUAL=[
  ["國土計畫法","15","區域計畫法（§1～§24）","📊 各計畫「通盤檢討」期限比較"],
  ["區域計畫法","13","區域計畫法（§1～§24）","📊 各計畫「通盤檢討」期限比較"],
  ["都市計畫法","26","區域計畫法（§1～§24）","📊 各計畫「通盤檢討」期限比較"],
  ["國土計畫法","15","區域計畫法（§1～§24）","🏞️ 國土計畫法"],
  ["國土計畫法","20","區域計畫法（§1～§24）","🏞️ 國土計畫法"],
  ["國土計畫法","45","土地使用計畫體系全景（前導概念）",""],
];
for(const [l,no,title,head] of MANUAL){const n=window.NOTES.find(x=>x.title===title);if(!n){console.log("MANUAL 找不到筆記",title);continue;}
  const md=n.md;let seg;
  if(head){const i=md.indexOf(head);if(i<0){console.log("MANUAL 找不到段落",head);continue;}const st=md.lastIndexOf("\n",i)+1;const nx=md.slice(i).search(/\n## /);seg=md.slice(st,nx<0?md.length:i+nx);}
  else seg=md.split("\n## ").slice(0,3).join("\n## ");
  add(l,no,{src:title+" › "+(head||"開頭總覽")+"（人工對應）",note:title,md:seg.replace(/^## /,"### ")});}
for(const l of TARGET) for(const no in LINK[l]){const seen=new Set();let it=LINK[l][no].filter(x=>!seen.has(x.md)&&seen.add(x.md));
  /* 小段/表格列若已完整包含在同條另一個較大段落裡 → 不重複列 */
  it=it.filter(x=>!it.some(y=>y!==x&&y.md.length>x.md.length&&x.md.split("\n").filter(t=>t.trim()).every(t=>y.md.includes(t))));
  const esc=no.replace("-","\\-"),own=new RegExp("^(?:#+ (?:📖 )?|- \\*\\*)§\\s*"+esc+"(?![\\d-])"),has=new RegExp("§\\s*"+esc+"(?![\\d-])");
  const pri=x=>{const f=x.md.split("\n")[0];return own.test(f)?0:has.test(f)?1:2;};
  LINK[l][no]=it.map((x,i)=>[pri(x),i,x]).sort((a,b)=>a[0]-b[0]||a[1]-b[1]).map(x=>x[2]);}
// 章節橫幅 → 整篇筆記：民法手動指定；其他法依「該章條文被哪篇筆記掛最多」自動挑（≥2 條、最多 2 篇）
const CHAP={"民法（物權編）":{"757":["物權通則：物權法定、公示公信、登記生效"],"765":["所有權與相鄰關係","占有與取得時效"],"801":["所有權與相鄰關係"],
  "817":["共有：分別共有、公同共有、共有物分割"],"832":["地上權與區分地上權"],"850-1":["農育權與不動產役權"],"851":["農育權與不動產役權"],
  "860":["抵押權：普通抵押權、最高限額抵押權"],"884":["典權與留置權"],"911":["典權與留置權"],"928":["典權與留置權"],"940":["占有與取得時效"]}};
for(const l of TARGET.slice(1)){
  const ch=((window.CHAPTERS||{})[l]||{}).list||[];CHAP[l]={};const o=ORDER[l];
  const starts=ch.filter(c=>c.from&&!c.foot).map(c=>String(c.from));
  ch.forEach(c=>{ if(!c.from||c.foot) return; const from=String(c.from); if(CHAP[l][from]) return;
    const i=o.indexOf(from); const nxt=starts.map(s=>o.indexOf(s)).filter(x=>x>i).sort((a,b)=>a-b)[0]??o.length;
    const cnt={};o.slice(i,nxt).forEach(no=>(LINK[l][no]||[]).forEach(x=>{cnt[x.note]=cnt[x.note]||new Set();cnt[x.note].add(no)}));
    const top=Object.entries(cnt).filter(([,s])=>s.size>=2).sort((a,b)=>b[1].size-a[1].size).slice(0,2).map(x=>x[0]);
    if(top.length) CHAP[l][from]=top; });
}
for(const l of TARGET) console.log(l,"已掛條文",Object.keys(LINK[l]).length,"/",EXIST[l].size,"段落",Object.values(LINK[l]).reduce((s,x)=>s+x.length,0),"章節",Object.keys(CHAP[l]).length);
/* 封存筆記中「沒有整段掛到條文」的段落 → 法規開頭「本法總覽」，確保封存後內容仍看得到 */
const REST={};
window.NOTES.filter(n=>/^🗄️/.test(n.grp||"")&&(n.md.match(/^:::card/gm)||[]).length<5).forEach(n=>{
  const law=TITLE_LAW[n.title]||GRP_LAW[n.grp]; if(!law) return;
  const pre=[],blocks=[];let curB=null,trail=[],seenH2=false;
  n.md.split("\n").forEach(l=>{const m=l.match(/^(#{1,4}) (.*)$/);
    if(m){ if(m[1].length===1){curB=null;return;} seenH2=true;
      trail=trail.slice(0,m[1].length-2);trail[m[1].length-2]=m[2];curB={h:m[2],lv:m[1].length,trail:[...trail],body:[]};blocks.push(curB);}
    else if(curB) curB.body.push(l); else if(!seenH2) pre.push(l);});
  const out=[];const p=pre.join("\n").trim(); if(p.replace(/\s/g,"").length>20) out.push({src:n.title+" › 開頭",md:p});
  blocks.forEach(b=>{const src=n.title+" › "+b.trail.filter(Boolean).join(" › ");const body=b.body.join("\n").trim();
    if(FULL.has(src)) return; if(!body.replace(/\s/g,"").length) return;
    out.push({src,md:"#".repeat(Math.min(4,b.lv+1))+" "+b.h+"\n\n"+body});});
  if(out.length) (REST[law]=REST[law]||[]).push(...out);});
console.log("本法總覽（封存未掛段落）",Object.entries(REST).map(([l,v])=>l+" "+v.length).join("、")||"無");
fs.writeFileSync(R+"/notelink.js","/* 自動產生：node tools/build_notelink.js（勿手改） */\nwindow.NOTE_LINK="+JSON.stringify(LINK)+";\nwindow.NOTE_CHAP="+JSON.stringify(CHAP)+";\nwindow.NOTE_REST="+JSON.stringify(REST)+";\n");
