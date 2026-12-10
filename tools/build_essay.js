// 合併 tools/essay/*.json → essay.js（申論範題）。用法：node tools/build_essay.js
const fs=require("fs"),path=require("path");
global.window={}; require("../laws.js"); const L=window.LAWS;
const CH={law:[
 {key:"ch01",t:"第一章 緒論",sub:"憲法土地條文・土地法立法目的與性質・土地與改良物定義"},
 {key:"ch02",t:"第二章 地權",sub:"土地法第一編：地權・地權限制・外國人地權・公有土地・地權調整・共有處分§34-1"},
 {key:"ch03",t:"第三章 地籍",sub:"土地法第二編・土地登記規則：總登記・變更登記・登記公信力與損害賠償"},
 {key:"ch04",t:"第四章 地用",sub:"土地法第三編：使用限制・房屋及基地租用・耕地租用・荒地・土地重劃"},
 {key:"ch05",t:"第五章 地價與不動產交易",sub:"規定地價・公告地價／申報地價・公告土地現值・不動產交易管理（實價登錄、預售屋）"},
 {key:"ch06",t:"第六章 照價收買・區段徵收・市地重劃",sub:"平均地權條例：照價收買・區段徵收・市地重劃"},
 {key:"ch07",t:"第七章 地價稅",sub:"土地稅法・平均地權條例：稅率・自用住宅・特別稅率・空地稅・荒地稅・減免・田賦"},
 {key:"ch08",t:"第八章 土地增值稅",sub:"土地稅法・平均地權條例：課徵時機・免徵／不課徵／記存・減徵・自用住宅・重購退稅・信託"},
],
 theory:[
 {key:"t01",t:"緒論：名詞定義練習",sub:"估價理論課本 Ch1：影響價格之因素、區域分析與個別分析、估價專有名詞、價格種類"},
]};
const dir=path.join(__dirname,"essay"); let all=[],bad=[];
for(const f of fs.readdirSync(dir).filter(f=>f.endsWith(".json")).sort()){
  const subj=f.startsWith("landuse")?"landuse":f.startsWith("theory")?"theory":"law";
  JSON.parse(fs.readFileSync(path.join(dir,f),"utf8")).forEach(q=>{
    (q.refs||[]).forEach(([l,n])=>{ if(!L[l]||!L[l].arts.some(a=>a.no===String(n))) bad.push(`${f} ${q.src} ${l}§${n}`); });
    q.refs=(q.refs||[]).filter(([l,n])=>L[l]&&L[l].arts.some(a=>a.no===String(n))).map(([l,n])=>[l,String(n)]);
    all.push({subj,...q});
  });
}
const order=(sj,c)=>(CH[sj]||[]).findIndex(x=>x.key===c);
const rank=s=>/^基礎/.test(s)?0:/估價師/.test(s)?1:2;
const yr=s=>+(String(s).match(/\d+/)||[0])[0];
all.sort((a,b)=>a.subj.localeCompare(b.subj)||order(a.subj,a.ch)-order(b.subj,b.ch)||rank(a.src)-rank(b.src)||yr(b.src)-yr(a.src));
// id 穩定（不隨排序變動）：使用者作答存在 myNotes["essay|"+id]
const hash=t=>{let h=5381;for(const c of t)h=(h*33+c.codePointAt(0))>>>0;return h.toString(36);};
const cnt={}, seen=new Set(); all.forEach(q=>{cnt[q.ch]=(cnt[q.ch]||0)+1; let id=q.subj+"-"+hash((q.src||"")+"|"+q.q.replace(/\s/g,"").slice(0,40)); while(seen.has(id)) id+="x"; seen.add(id); q.id=id;});
fs.writeFileSync(path.join(__dirname,"..","essay.js"),"/* 申論範題：題目＋答題架構（依現行條文自行整理，非官方解答）。由 tools/build_essay.js 產生 */\nwindow.ESSAY_CH="+JSON.stringify(CH)+";\nwindow.ESSAY="+JSON.stringify(all,null,0).replace(/\},\{/g,"},\n{")+";\n");
console.log("total",all.length,cnt); if(bad.length) console.log("移除不存在的 refs:\n"+bad.join("\n"));
