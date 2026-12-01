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
