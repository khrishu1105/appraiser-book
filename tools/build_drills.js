// 刷題內容：合併題組（*_sets.json）與選擇題（*_mcq.json）→ drills.js（window.DRILLS、window.MCQ）
// 用法：node tools/build_drills.js <來源資料夾>
const fs = require("fs"), path = require("path");
const R = path.join(__dirname, "..");
const src = process.argv[2];
if (!src) { console.error("用法：node tools/build_drills.js <來源資料夾>"); process.exit(1); }
global.window = {};
require(R + "/chq.js"); require(R + "/laws.js"); require(R + "/past.js");
const BOOK = { theory: "chq-thy.js", practice: "chq-prac.js", law: "chq-law.js", landuse: "chq-use.js", invest: "chq-inv.js", econ: "chq-eco.js" };
const chT = (subj, key) => {
  const b = window.CHQ.books.find(b => b.file === BOOK[subj]); const u = b && b.units.find(u => u.key === key);
  if (!u) return key;
  const ch = String(u.ch || "").replace(/^暫定\s*[A-Z]\s*/, "");
  if (subj === "landuse") return ch;
  return ch + "・" + String(u.u || "").replace(/^(U\d+|[A-Z]\d+|§\d+)\s*/, "");
};
const P = [], sets = [], mcq = [];
const chkRef = (id, refs) => (refs || []).forEach(([l, n]) => {
  const law = window.LAWS[l]; if (!law) P.push(`${id} 法名不存在：${l}`);
  else if (!law.arts.some(a => String(a.no) === String(n))) P.push(`${id} 條號不存在：${l}§${n}`);
});
for (const f of fs.readdirSync(src)) {
  const full = path.join(src, f);
  if (f.endsWith("_sets.json")) for (const s of JSON.parse(fs.readFileSync(full, "utf8"))) {
    if (s.past && !window.PAST.some(p => p.id === s.past)) P.push(`${s.id} past 不存在：${s.past}`);  // past 可為 null＝課本核心觀念的自擬練習題
    s.cards.forEach((c, i) => {
      const tag = `${s.id}#${i + 1}`;
      if (c.type === "choose" && (!c.ans || c.ans.some(a => a < 0 || a >= c.opts.length))) P.push(`${tag} ans 超出範圍`);
      if (c.type === "tap") (c.targets || []).forEach(t => { if (!c.text.includes(t)) P.push(`${tag} tap 目標不在文字中：${t}`); });
      if (c.type === "order" && new Set(c.items).size !== c.items.length) P.push(`${tag} order 項目重複`);
      if (!["choose", "order", "fill", "write", "tap"].includes(c.type)) P.push(`${tag} 不支援的類型 ${c.type}`);
    });
    sets.push({ ...s, chT: chT(s.subj, s.ch) });
  }
  if (f.endsWith("_mcq.json")) for (const m of JSON.parse(fs.readFileSync(full, "utf8"))) {
    if (m.ans < 0 || m.ans >= m.opts.length) P.push(`${m.id} ans 超出範圍`);
    chkRef(m.id, m.refs);
    mcq.push({ ...m, chT: chT(m.subj, m.ch) });
  }
}
const ids = new Set(); [...sets, ...mcq].forEach(x => { if (ids.has(x.id)) P.push("重複 id " + x.id); ids.add(x.id); });
fs.writeFileSync(R + "/drills.js", "/* 刷題內容：題組（DRILLS）＋選擇題暖身（MCQ）。由 tools/build_drills.js 產生，勿手改。 */\nwindow.DRILLS=" + JSON.stringify(sets) + ";\nwindow.MCQ=" + JSON.stringify(mcq) + ";\n");
console.log("題組", sets.length, "小卡", sets.reduce((a, s) => a + s.cards.length, 0), "選擇題", mcq.length);
if (P.length) { console.log("⚠️ 問題："); P.forEach(p => console.log("  " + p)); }
