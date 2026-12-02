// 由核心議題筆記(notes.js)自動產生「法條 → 對應重點整理段落」索引 notelink.js
// 用法：node tools/build_notelink.js   （改了 notes.js 後重跑）
const fs=require("fs"),path=require("path");const R=path.join(__dirname,"..");
global.window={};require(R+"/notes.js");require(R+"/laws.js");
// 要建索引的法規 → 取哪幾群筆記；chap：章節起始條 → 整篇筆記
const CFG={
  "民法（物權編）":{grps:["民法物權"],chap:{
    "757":["物權通則：物權法定、公示公信、登記生效"],"765":["所有權與相鄰關係","占有與取得時效"],"801":["所有權與相鄰關係"],
    "817":["共有：分別共有、公同共有、共有物分割"],"832":["地上權與區分地上權"],"850-1":["農育權與不動產役權"],"851":["農育權與不動產役權"],
    "860":["抵押權：普通抵押權、最高限額抵押權"],"884":["典權與留置權"],"911":["典權與留置權"],"928":["典權與留置權"],"940":["占有與取得時效"]}},
};
const SKIP=/估價師歷屆考點對照/;
const RANGE=/§\s*(\d+(?:-\d+)?)\s*[～~]\s*§?\s*(\d+(?:-\d+)?)/;
function refs(h,exist){                       // 只回「明確點名」的條號；含範圍者回 []
  if(RANGE.test(h)) return [];
  const out=new Set();
  for(const m of h.matchAll(/§\s*(\d+(?:-\d+)?)((?:\s*[／/、]\s*§?\s*\d+(?:-\d+)?)*)/g)){
    out.add(m[1]); (m[2].match(/\d+(?:-\d+)?/g)||[]).forEach(x=>out.add(x));
  }
  return [...out].filter(x=>exist.has(x));
}
function info(h,exist,order){                 // 標題的條號資訊：list／range／none
  const r=refs(h,exist); if(r.length) return {t:"list",a:r};
  const m=h.match(RANGE);
  if(m){const i=order.indexOf(m[1]),j=order.indexOf(m[2]);
    if(i>=0&&j>=i) return {t:"range",a:order.slice(i,j+1)};}
  return {t:"none",a:[]};
}
const LINK={},CHAP={};
for(const [law,cfg] of Object.entries(CFG)){
  const order=window.LAWS[law].arts.filter(a=>a.text!=="（刪除）").map(a=>String(a.no));const exist=new Set(order);
  const L={};const add=(no,item)=>{(L[no]=L[no]||[]).push(item)};
  window.NOTES.filter(n=>cfg.grps.includes(n.grp)).forEach(n=>{
    const lines=n.md.split("\n");
    // 切成「標題 → 內容」葉段落
    const blocks=[];let curB=null,trail=[];
    lines.forEach(l=>{const m=l.match(/^(#{1,4}) (.*)$/);
      if(m){ if(m[1].length===1){curB=null;return;}
        trail=trail.slice(0,m[1].length-2);trail[m[1].length-2]=m[2];
        curB={lv:m[1].length,h:m[2],trail:[...trail],body:[]};blocks.push(curB);}
      else if(curB) curB.body.push(l);});
    blocks.forEach(b=>{
      if(SKIP.test(b.trail.join("|"))) return;
      const src=n.title+" › "+b.trail.filter(Boolean).join(" › ");
      const body=b.body.join("\n").trim();
      // ① 標題點名的條文 → 整段；標題沒點名 → 繼承最近祖先（小範圍≤8條全掛、大範圍只掛首條）
      if(body.replace(/\s/g,"").length>20 && !/逐條補充/.test(b.h)){
        let tgt=[];
        for(let k=b.trail.length-1;k>=0;k--){const t=b.trail[k];if(!t)continue;const f=info(t,exist,order);
          if(f.t==="list"){tgt=f.a;break;}
          if(f.t==="range"){tgt=(f.a.length<=8||k===b.trail.length-1&&f.a.length<=8)?f.a:[f.a[0]];break;}}
        tgt.forEach(no=>add(no,{src,note:n.title,md:"### "+b.h+"\n\n"+body}));
      }
      // ② 段內粗體條號小段（逐條補充）
      const bl=b.body;let i=0;
      while(i<bl.length){
        const m=bl[i].match(/^\*\*(§[^*]+)\*\*(.*)$/);
        if(m){let j=i+1;while(j<bl.length&&!/^\*\*§/.test(bl[j])&&!/^#{1,4} /.test(bl[j]))j++;
          const rs=refs(m[1],exist);const seg=bl.slice(i,j).join("\n").trim();
          rs.forEach(no=>add(no,{src,note:n.title,md:seg}));i=j;}else i++;
      }
      // ③ 表格：第一欄點名條文的列 → 迷你表
      i=0;
      while(i<bl.length){
        if(/^\s*\|/.test(bl[i])){let j=i;while(j<bl.length&&/^\s*\|/.test(bl[j]))j++;
          const rows=bl.slice(i,j);const head=rows[0],sep=rows[1]&&/^\s*\|[-:\s|]+\|\s*$/.test(rows[1])?rows[1]:null;
          if(sep){ const by={};
            rows.slice(2).forEach(r=>{const c1=r.split("|")[1]||"";refs(c1,exist).forEach(no=>{(by[no]=by[no]||[]).push(r)})});
            for(const [no,rs] of Object.entries(by)) add(no,{src:src+"（表格）",note:n.title,md:[head,sep,...rs].join("\n")});}
          i=j;}else i++;
      }
    });
  });
  // 去重（同一段被重複掛）
  for(const no in L){const seen=new Set();L[no]=L[no].filter(x=>{const k=x.md;if(seen.has(k))return false;seen.add(k);return true;});}
  LINK[law]=L;CHAP[law]=cfg.chap;
  console.log(law,"已掛條文",Object.keys(L).length,"/",exist.size,"段落",Object.values(L).reduce((s,x)=>s+x.length,0));
}
fs.writeFileSync(R+"/notelink.js","/* 自動產生：node tools/build_notelink.js（勿手改） */\nwindow.NOTE_LINK="+JSON.stringify(LINK)+";\nwindow.NOTE_CHAP="+JSON.stringify(CHAP)+";\n");
