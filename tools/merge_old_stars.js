// 把 tools/old_law_tags.json（93～102 法規科）併入 stars.js 的法規科星等（一次性；重跑前先還原 stars.js）
const fs=require("fs"),path=require("path");const R=path.join(__dirname,"..");
global.window={};require(R+"/stars.js");const S=window.EXAM_STARS;const T=require("./old_law_tags.json").tags;
const SKIP=["不動產估價師法","不動產估價技術規則"];
const yr=l=>parseInt(l);
const add={};T.forEach(([y,q,l,ns])=>ns.forEach(n=>{const k=l+"|"+n;(add[k]=add[k]||new Set()).add(y+"#"+q)}));
const out={};
for(const [l,v] of Object.entries(S)){ if(SKIP.includes(l)) continue; out[l]={};
  for(const [n,e] of Object.entries(v)){const m=e.y.match(/(\d+)題：(.*)$/);out[l][n]={c:+m[1],labs:m[2].split("、")};}}
for(const [k,set] of Object.entries(add)){const [l,n]=k.split("|");out[l]=out[l]||{};const e=out[l][n]=out[l][n]||{c:0,labs:[]};
  e.c+=set.size;[...set].map(x=>x.split("#")[0]).forEach(y=>{if(!e.labs.includes(y))e.labs.push(y)});}
const NEW={};let up=0,nw=0;
for(const [l,v] of Object.entries(out)){NEW[l]={};
  for(const [n,e] of Object.entries(v)){e.labs.sort((a,b)=>yr(a)-yr(b)||a.localeCompare(b));
    const s=e.c>=4?3:e.c>=2?2:1;NEW[l][n]={s,y:`93～115年法規科 ${e.c}題：${e.labs.join("、")}`};
    if(add[l+"|"+n]){ if(S[l]&&S[l][n]) up++; else nw++; }}}
let src=fs.readFileSync(R+"/stars.js","utf8");
const i=src.indexOf("/* 不動產法規科：");
src=src.slice(0,i)+"/* 不動產法規科：93～115年法規科逐題核對（103～115 共52題＋93～102 共12場含93/94特考選擇題；舊法條號已換成現行條號；民法只計物權編；估價師法另計90～115）。★★★＝考4題以上、★★＝2～3題、★＝1題。93～102 逐題對照見 tools/old_law_tags.json */\nObject.assign(window.EXAM_STARS, "+JSON.stringify(NEW)+");\n";
fs.writeFileSync(R+"/stars.js",src);
console.log("既有條文加年份",up,"新標註條文",nw);
for(const l of Object.keys(NEW)) console.log(l,Object.keys(NEW[l]).length,"條，★★★",Object.values(NEW[l]).filter(x=>x.s==3).length);
