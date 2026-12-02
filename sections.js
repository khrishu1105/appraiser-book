/* 章節導覽圖：插在某條文「前面」的整理圖。
   window.SECTION_HEAD[法規名][條號] = HTML 字串（顯示在該條之前；搜尋過濾時不顯示）
   條號已對照不動產估價師法現行條文（113.08.07）。 */
window.SECTION_HEAD = {
"不動產估價師法": {
"22": `
<div class="sechead">
  <div class="sh-title">🏛️ 公會組織樹狀圖（§22～§29）</div>
  <div class="sh-sub">先看整體架構，再往下讀逐條。</div>

  <ul class="tree">
    <li>
      <div class="node lv1">
        <b>不動產估價師公會全國聯合會</b>
        <small>設於<b>中央政府所在地</b>（§24）</small>
        <small>由<b>7個以上</b>地方公會發起；經中央主管機關核准者不在此限（§25）</small>
        <small>理事 <b>≤35人</b>（§26）</small>
        <div class="tags"><span>設管理委員會保管研發經費（§22Ⅱ、Ⅲ）</span><span>估價助理員登錄（§18-2）</span></div>
      </div>
      <ul>
        <li>
          <div class="node lv2">
            <b>直轄市公會</b>
            <small>理事 <b>≤25人</b>（§26）</small>
          </div>
        </li>
        <li>
          <div class="node lv2">
            <b>縣（市）公會</b>
            <small>理事 <b>≤15人</b>（§26）</small>
          </div>
        </li>
        <li>
          <div class="node lv2 rule">
            <b>地方公會共同規定</b>
            <small>區域內開業估價師 <b>15人以上</b>發起；不滿15人 → 加入<b>鄰近</b>公會（§23）</small>
            <small>同一區域同級公會<b>以一個為原則</b>；兩個以上時<b>名稱不得相同</b>（§24）</small>
          </div>
          <ul>
            <li>
              <div class="node lv3">
                <b>會員：開業估價師</b>
                <small>領開業證書後，<b>非加入該管公會不得執業</b>；公會對有資格者申請入會<b>不得拒絕</b>（§22Ⅰ）</small>
                <small>入會繳會費，公會從中提撥<b>≥20%</b>作研發經費，交全聯會管理委員會保管（§22Ⅱ）</small>
                <small>事務所<b>跨縣市遷移</b>：領新開業證書後，辦竣<b>出會及入會</b>才能繼續執業（§22Ⅳ）</small>
                <div class="tags warn"><span>未入公會執業 → 罰2萬～10萬（§33Ⅰ）</span><span>遷移未轉會執業 → 停業或除名（§36③）</span></div>
              </div>
            </li>
          </ul>
        </li>
      </ul>
    </li>
  </ul>

  <div class="sh-cards">
    <div class="sh-card">
      <div class="h">👥 理監事（§26）</div>
      <table>
        <tr><td>理事上限</td><td>縣市 <b>15</b>／直轄市 <b>25</b>／全聯會 <b>35</b></td></tr>
        <tr><td>監事</td><td>≤ 理事名額 <b>1/3</b></td></tr>
        <tr><td>候補理監事</td><td>≤ 理監事名額 <b>1/3</b></td></tr>
        <tr><td>常務理監事</td><td>理監事 <b>3人以上</b>才可互選；≤ 總額 <b>1/3</b></td></tr>
        <tr><td>理事長</td><td>由理事就<b>常務理事</b>中選出（沒設常務理事 → 就理事互選）；<b>連任以一次為限</b></td></tr>
        <tr><td>監事會召集人</td><td>常務監事 <b>3人以上</b>時互推1人</td></tr>
        <tr><td>任期</td><td><b>3年</b>，連選得連任</td></tr>
      </table>
      <div class="k">口訣：<span class="key">15・25・35，監事候補常務都1/3，任期3年、理事長連任1次</span></div>
    </div>

    <div class="sh-card">
      <div class="h">📋 立案與報告（§27～§29）</div>
      <table>
        <tr><th>條</th><th>做什麼</th><th>報給誰</th></tr>
        <tr><td><b>§27</b></td><td>訂<b>章程</b>、造<b>會員名冊</b>及<b>職員簡歷冊</b></td><td><b>人民團體主管機關</b>：核准立案<br><b>所在地主管機關</b>：備查</td></tr>
        <tr><td><b>§28</b></td><td>章程應記載 <b>11款</b>（名稱區域會址、宗旨任務、入出會、權利義務、理監事、公約、風紀、會議、會費、修章程序、其他）</td><td>—</td></tr>
        <tr><td><b>§29</b></td><td>報告 <b>4款</b>：會員名冊及入出會、理監事選舉及當選人、大會及理監事會紀錄、提議及決議事項</td><td><b>人民團體主管機關</b>＋<b>所在地主管機關</b></td></tr>
      </table>
      <div class="k">⚠️ 陷阱：立案是<b>人民團體</b>主管機關「核准」；所在地（估價業務）主管機關只是「備查」。</div>
    </div>

    <div class="sh-card">
      <div class="h">🔗 公會在其他條文的角色</div>
      <table>
        <tr><td><b>§18-2</b></td><td>全聯會受理<b>估價助理員登錄</b>，登錄辦法由全聯會訂、報中央備查</td></tr>
        <tr><td><b>§38</b></td><td>公會可列舉事實、提出證據，<b>移送懲戒</b></td></tr>
        <tr><td><b>§40</b></td><td>懲戒處分執行後，主管機關要<b>通知公會</b></td></tr>
        <tr><td><b>§41</b></td><td>同一標的、同一期日估價差異 <b>≥20%</b> → 土地所在地公會<b>協調</b>；發現違法依§38移送</td></tr>
      </table>
    </div>
  </div>
</div>`
}
};
/* 民法物權：章首體系圖（內容同核心議題〈物權通則〉；物件格式 {title,sub,md,open} 由 md() 渲染） */
window.SECTION_HEAD["民法（物權編）"]={"757": {"title": "🗺️ 物權體系全圖（所有權 × 用益物權 × 擔保物權 × 占有）", "sub": "背逐條前先建骨架：每一條都放回這張圖的哪一格。", "open": true, "md": "<div style=\"border:1px solid var(--line);border-radius:14px;overflow:hidden;margin:10px 0\"><div style=\"background:var(--brand);color:#fff;padding:9px 12px;font-weight:700;text-align:center;font-size:13px\">物權 ＝ 對「物」直接支配的權利（對世 · 絕對權）</div><div style=\"padding:11px;background:var(--card);font-size:12.5px;line-height:1.5\"><div style=\"border:1.5px solid var(--brand);border-radius:10px;padding:7px 10px;background:#fff;color:#3a3024\"><div style=\"font-weight:700\">👑 所有權 ＝ 完全物權 <span style=\"font-weight:400;color:#9a8a72;font-size:11px\">§765</span></div><div style=\"margin-top:3px;font-size:11px;color:#6b5d47\">握有全部權能 <span style=\"display:inline-block;background:#efe8da;border-radius:5px;padding:0 6px;margin:1px\">使用</span><span style=\"display:inline-block;background:#efe8da;border-radius:5px;padding:0 6px;margin:1px\">收益</span><span style=\"display:inline-block;background:#efe8da;border-radius:5px;padding:0 6px;margin:1px\">處分</span><span style=\"display:inline-block;background:#efe8da;border-radius:5px;padding:0 6px;margin:1px\">排他</span></div></div><div style=\"text-align:center;font-size:11px;color:var(--sub);margin:4px 0\">切一部分權能給別人 ▼ 就成了「定限物權」</div><div style=\"display:flex;gap:6px\"><div style=\"flex:1;border:1px solid #3a9d5d;border-radius:10px;padding:7px 9px;background:#f2faf4;color:#2a3a2e\"><div style=\"font-weight:700;color:#2e7d46\">🏗️ 用益物權 <span style=\"font-weight:400;font-size:10.5px;color:#5a7a63\">重「用」</span></div><div style=\"font-size:11.5px;margin-top:3px;line-height:1.6\">地上權 §832<br>不動產役權 §851<br>農育權 §850-1<br>典權</div></div><div style=\"flex:1;border:1px solid #c9a24b;border-radius:10px;padding:7px 9px;background:#fdf8ee;color:#3a3324\"><div style=\"font-weight:700;color:#9c7a1e\">💰 擔保物權 <span style=\"font-weight:400;font-size:10.5px;color:#8a7342\">重「換錢」</span></div><div style=\"font-size:11.5px;margin-top:3px;line-height:1.6\">抵押權 §860<br>質權 §884<br>留置權 §928</div></div></div><div style=\"border:1.5px dashed var(--strong);border-radius:10px;padding:7px 10px;background:#fff;color:#3a3024;margin-top:6px\"><span style=\"font-weight:700\">🖐️ 占有 §940</span> ＝ <b>事實狀態（非權利！）</b><span style=\"font-size:11px;color:#9a6a80\"> · 準物權保護 §962/§943</span></div></div><div style=\"border-top:1px dashed var(--line);padding:8px 12px;font-size:11.5px;line-height:1.6;background:var(--card);color:var(--sub)\">📌 <b style=\"color:var(--ink)\">物上請求權</b>（§767/§962）＝保護請求權，<b>非物權本身</b><br>📌 <b style=\"color:var(--ink)\">物權</b>＝對世權（對抗任何人）↔ <b>債權</b>＝對人權（只對債務人）<br>📌 <b style=\"color:var(--ink)\">彈力性</b>：定限物權消滅 → 權能<b>自動彈回</b>、所有權復完整（🌰 地上權到期 → 「使用」權能自動彈回地主、所有權滿血，<b>免再取得</b>）<br>📌 <b style=\"color:var(--ink)\">相鄰關係</b>（§774~§800）＝<b>所有權內容的一部分</b>（非獨立物權）；其權利多以「<b>請求權</b>」行使（袋地通行/損害防免請求…）→ 與 §767 物上請求權<b>同類</b>（所有權生出的請求權）；<b>附隨已登記不動產者不罹消滅時效</b>（如袋地通行權不因久不行使而消滅）</div></div>\n\n**📋 概念定位表：哪些是「權利」、哪個是「事實」**\n\n| 概念 | 本質 | 是物權嗎 | 條 |\n|---|---|---|---|\n| **所有權** | 物權（**完全**物權）| ✅ 是 | §765 |\n| **用益物權**（地上權/役權/農育權/典權）| 物權（**定限**·重「用」）| ✅ 是 | §832 等 |\n| **擔保物權**（抵押權/質權/留置權）| 物權（**定限**·重「換錢」）| ✅ 是 | §860 等 |\n| **占有** | **事實狀態**（非權利！）| ❌ 不是（準物權保護）| §940 |\n| **物上請求權** | **請求權**（物權/占有的「保護作用」，非物權本身）| ❌ 不是 | §767／§962 |\n\n> 🍎 **一句話**：**物權＝水果、所有權＝蘋果**（所有權是物權的一種、且是最完整的）；**占有是「事實」不是權利；物上請求權是物權的「保護武器」不是物權本身。**\n\n**📦 第三種分類：依「標的」分（不動產／動產／權利物權）**\n\n| 標的分類 | 包含哪些物權 |\n|---|---|\n| 🏠 **不動產物權** | 不動產所有權、地上權、農育權、不動產役權、典權、**不動產**抵押權 |\n| 📦 **動產物權** | 動產所有權、**動產**質權、留置權 |\n| 📜 **權利物權** | **權利抵押權**（§882：地上權/農育權/典權拿去抵押）、**權利質權**（§900：股票/債權等）|\n\n> 💡 **「權利」抵押/質押 vs 一般抵押/質押**：抵押「不動產**本身**（所有權）」＝不動產抵押權；抵押「不動產上的**權利**（地上權/農育權/典權）」＝**權利抵押權§882**。質權同理：押**實體動產**＝動產質權、押**股票等權利**＝權利質權§900。\n\n**🧭 點了跳到該章：** <span class=\"jump\" data-jf=\"757\">通則 §757</span><span class=\"jump\" data-jf=\"765\">所有權 §765</span><span class=\"jump\" data-jf=\"773\">相鄰關係 §773</span><span class=\"jump\" data-jf=\"817\">共有 §817</span><span class=\"jump\" data-jf=\"832\">地上權 §832</span><span class=\"jump\" data-jf=\"850-1\">農育權 §850-1</span><span class=\"jump\" data-jf=\"851\">不動產役權 §851</span><span class=\"jump\" data-jf=\"911\">典權 §911</span><span class=\"jump\" data-jf=\"860\">抵押權 §860</span><span class=\"jump\" data-jf=\"881-1\">最高限額 §881-1</span><span class=\"jump\" data-jf=\"884\">質權 §884</span><span class=\"jump\" data-jf=\"928\">留置權 §928</span><span class=\"jump\" data-jf=\"940\">占有 §940</span>"}};
