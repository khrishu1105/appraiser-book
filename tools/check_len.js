// 用法：node tools/check_len.js tools/drills_src/xxx.json ...
// 檢查選擇卡與暖身題：正解是否「唯一最長」、正解長度÷錯誤選項平均
const fs=require("fs");
for(const f of process.argv.slice(2)){
  const A=JSON.parse(fs.readFileSync(f,"utf8")); const items=[];
  for(const x of A){ if(x.cards) x.cards.forEach((c,i)=>{if(c.type==="choose")items.push([x.id+"#"+i,c.opts,c.ans]);}); else if(x.opts) items.push([x.id,x.opts,[x.ans]]); }
  let longest=0,big=[];
  for(const [id,o,ans] of items){ if(ans.length!==1||o.length<3) continue; const L=o.map(s=>s.length),a=ans[0],mx=Math.max(...L);
    const wrong=L.filter((_,i)=>i!==a),avg=wrong.reduce((p,q)=>p+q,0)/wrong.length;
    if(L[a]===mx&&L.filter(l=>l===mx).length===1) longest++; if(L[a]/avg>1.4) big.push(id); }
  const n=items.filter(([, o,ans])=>ans.length===1&&o.length>=3).length;
  console.log(f.split("/").pop(),"單選",n,"正解唯一最長",longest,`(${n?Math.round(longest/n*100):0}%)`,"正解÷錯誤平均>1.4:",big.length,big.slice(0,6).join(" "));
}
