// 檢查 hl.js 每個片段都逐字出現在該條條文中
global.window={};require("../laws.js");require("../hl.js");let bad=0,n=0;
for(const [l,v] of Object.entries(window.HL))for(const [no,ps] of Object.entries(v)){const a=window.LAWS[l].arts.find(x=>x.no==no);
  if(!a){console.log("無此條",l,no);bad++;continue}ps.forEach(p=>{n++;if(!a.text.includes(p)){bad++;console.log("✗",l,"§"+no,p)}})}
console.log("片段",n,"錯誤",bad);process.exit(bad?1:0);
