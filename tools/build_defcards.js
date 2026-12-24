// 定義圖卡：合併各科來源 JSON → 公開的 defcards.js（不含公職王原文）＋私人的 answers.json（公職王擬答）
// 用法：node tools/build_defcards.js <來源資料夾> <answers.json 輸出路徑>
// 來源資料夾內為 law.json / landuse.json / theory.json / practice.json / econ.json / invest.json
// 公職王擬答「個人讀書用，勿外流」：原文只寫進 answers.json，放私人 repo khrishu1105/appraiser-answers 的 defcards/answers.json
const fs = require("fs"), path = require("path");
const R = path.join(__dirname, "..");
const [src, ansOut] = process.argv.slice(2);
if (!src || !ansOut) { console.error("用法：node tools/build_defcards.js <來源資料夾> <answers.json 輸出路徑>"); process.exit(1); }

global.window = {};
require(R + "/chq.js");
require(R + "/laws.js");
const SUBJ_BOOK = { theory: "chq-thy.js", practice: "chq-prac.js", law: "chq-law.js", landuse: "chq-use.js", invest: "chq-inv.js", econ: "chq-eco.js" };
const unitTitle = (subj, u) => {
  const ch = String(u.ch || "").replace(/^暫定\s*[A-Z]\s*/, "");
  if (subj === "landuse") return ch;
  const uu = String(u.u || "").replace(/^[A-Z]?\d*\s*/, "").replace(/^U\d+\s*/, "").replace(/^§\d+\s*/, "").replace(/^[A-Z]\d+\s*/, "");
  return ch ? `${ch}・${uu}` : uu;
};

const cards = [], answers = {}, CH = {}, problems = [];
for (const subj of Object.keys(SUBJ_BOOK)) {
  const f = path.join(src, subj + ".json");
  if (!fs.existsSync(f)) continue;
  const arr = JSON.parse(fs.readFileSync(f, "utf8"));
  const book = window.CHQ.books.find(b => b.file === SUBJ_BOOK[subj]);
  const units = book ? book.units : [];
  for (const d of arr) {
    const u = units.find(u => u.key === d.ch);
    if (!u) problems.push(`${d.id} 章節鍵不存在：${d.ch}`);
    for (const [l, n] of d.refs || []) {
      const law = window.LAWS[l];
      if (!law) problems.push(`${d.id} 法名不存在：${l}`);
      else if (!law.arts.some(a => String(a.no) === String(n))) problems.push(`${d.id} 條號不存在：${l}§${n}`);
    }
    if (cards.some(c => c.id === d.id)) problems.push(`重複 id：${d.id}`);
    const pub = { id: d.id, subj, ch: d.ch, chT: u ? unitTitle(subj, u) : d.ch, src: d.src, year: d.year, term: d.term, q: d.q, short: d.short, a_src: d.a_src || "公職王", refs: d.refs || [] };
    // 前台直接當「定義」呈現，不標示來源：補註裡的「公職王擬答／擬答」統一改稱「完整定義」
    const relabel = t => String(t || "").replace(/公職王(的)?擬答/g, "完整定義").replace(/公職王/g, "完整定義").replace(/擬答/g, "完整定義");
    if (d.note) pub.note = relabel(d.note);
    pub.short = relabel(pub.short); pub.q = d.q;
    if (pub.a_src === "自擬") pub.a = d.a;          // 自擬解答可公開
    else if (d.a) answers[d.id] = d.a;               // 公職王原文只進私人檔
    cards.push(pub);
  }
  // 章節清單：依課本單元順序，只列有卡片的
  CH[subj] = units.filter(u => arr.some(d => d.ch === u.key)).map(u => ({ key: u.key, t: unitTitle(subj, u) }));
}
cards.sort((a, b) => {
  const ua = (CH[a.subj] || []).findIndex(c => c.key === a.ch), ub = (CH[b.subj] || []).findIndex(c => c.key === b.ch);
  return a.subj.localeCompare(b.subj) || ua - ub || a.year - b.year || a.id.localeCompare(b.id);
});
fs.writeFileSync(R + "/defcards.js",
  "/* 定義圖卡（考古題考過的定義題）。由 tools/build_defcards.js 產生，勿手改。\n   公職王擬答原文不在此檔，放私人 repo appraiser-answers/defcards/answers.json，以擬答金鑰讀取。 */\n" +
  "window.DEFCARDS=" + JSON.stringify(cards) + ";\nwindow.DEFCARD_CH=" + JSON.stringify(CH) + ";\n");
fs.writeFileSync(ansOut, JSON.stringify(answers));
const by = {}; cards.forEach(c => by[c.subj] = (by[c.subj] || 0) + 1);
console.log("卡片", cards.length, JSON.stringify(by), "公職王擬答", Object.keys(answers).length);
if (problems.length) { console.log("⚠️ 問題："); problems.forEach(p => console.log("  " + p)); }
