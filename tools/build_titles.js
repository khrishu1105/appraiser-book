// 法條標題（條旨）：合併 g*.json → titles.js（window.ART_TITLE[法名][條號]）
// 用法：node tools/build_titles.js <來源資料夾>
const fs=require("fs"),path=require("path"),R=path.join(__dirname,"..");
const src=process.argv[2]; global.window={}; require(R+"/laws.js");
const T={},P=[];
for(const f of fs.readdirSync(src).filter(f=>/^g\d+\.json$/.test(f))){
  const j=JSON.parse(fs.readFileSync(path.join(src,f),"utf8"));
  for(const [nm,m] of Object.entries(j)){ if(!window.LAWS[nm]){P.push(f+" 法名不存在 "+nm);continue;} T[nm]=Object.assign(T[nm]||{},m); }
}
let n=0; for(const [nm,l] of Object.entries(window.LAWS)){ for(const a of l.arts){ const t=(T[nm]||{})[a.no]; if(!t) P.push(`缺 ${nm}§${a.no}`); else n++; } }
fs.writeFileSync(R+"/titles.js","/* 法條標題（條旨）：由 tools/build_titles.js 產生，勿手改 */\nwindow.ART_TITLE="+JSON.stringify(T)+";\n");
console.log("條旨",n); if(P.length){console.log("⚠️",P.length);P.slice(0,20).forEach(p=>console.log(" ",p));}
