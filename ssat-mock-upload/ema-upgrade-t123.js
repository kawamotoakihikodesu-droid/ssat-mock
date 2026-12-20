/* =====================================================================
 *  EMA UPPER LEVEL UPGRADE FOR FULL MOCKS 1, 2, AND 3
 *  1. Adds crisp EMA-style inline SVG diagrams to existing Geometry items
 *  2. Replaces duplicate items across Tests 1-3 with authentic EMA Geometry:
 *     - Transformations (Reflections, Translations, Rotations)
 *     - Similar Triangles & Regular Polygons
 *     - Composite Area & Exterior Angles
 * ===================================================================== */

window.EMA_UPGRADE_T123 = {
  /* Attach SVG diagrams to existing questions (key = "T1-q1-17" etc.) */
  svgs: {
    /* ===== TEST 1 ===== */
    'T1-q1-14': `<svg viewBox="0 0 165 145" width="165" height="145" class="gsvg">
      <circle cx="82" cy="72" r="48" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <circle cx="82" cy="72" r="2.5" fill="#111"/>
      <line x1="82" y1="72" x2="130" y2="72" stroke="#1f3a5f" stroke-width="1.8"/>
      <text x="102" y="67" font-size="12" font-style="italic">r</text>
      <text x="46" y="138" font-size="12">Area = 36π m²</text>
    </svg>`,
    'T1-q1-17': `<svg viewBox="0 0 230 135" width="230" height="135" class="gsvg">
      <rect x="35" y="22" width="155" height="82" fill="#fff" stroke="#111" stroke-width="2"/>
      <line x1="35" y1="104" x2="190" y2="22" stroke="#1f3a5f" stroke-width="2"/>
      <text x="98" y="122" font-size="12">24 m</text>
      <text x="96" y="56" font-size="12" fill="#1f3a5f" font-weight="700">26 m</text>
      <text x="195" y="68" font-size="12" font-style="italic">w</text>
    </svg>`,
    'T1-q1-18': `<svg viewBox="0 0 205 140" width="205" height="140" class="gsvg">
      <rect x="30" y="45" width="100" height="65" fill="#cde4f7" stroke="#111" stroke-width="2"/>
      <polygon points="30,45 62,20 162,20 130,45" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <polygon points="130,45 162,20 162,85 130,110" fill="#b9d7f2" stroke="#111" stroke-width="2"/>
      <text x="68" y="127" font-size="12">10 cm</text>
      <text x="150" y="106" font-size="12">8 cm</text>
      <text x="167" y="58" font-size="12">15 cm</text>
    </svg>`,
    'T1-q1-24': `<svg viewBox="0 0 175 165" width="175" height="165" class="gsvg">
      <rect x="30" y="20" width="108" height="108" fill="#d5dbe3" stroke="#111" stroke-width="2"/>
      <path d="M30,20 L84,20 A54,54 0 0,1 30,74 Z" fill="#fff" stroke="#111" stroke-width="1.8"/>
      <path d="M138,20 L138,74 A54,54 0 0,1 84,20 Z" fill="#fff" stroke="#111" stroke-width="1.8"/>
      <path d="M30,128 L30,74 A54,54 0 0,1 84,128 Z" fill="#fff" stroke="#111" stroke-width="1.8"/>
      <path d="M138,128 L84,128 A54,54 0 0,1 138,74 Z" fill="#fff" stroke="#111" stroke-width="1.8"/>
      <text x="76" y="146" font-size="12">10</text>
    </svg>`,
    'T1-q2-7': `<svg viewBox="0 0 215 125" width="215" height="125" class="gsvg">
      <rect x="35" y="22" width="145" height="72" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <text x="95" y="112" font-size="12">15 in</text>
      <text x="186" y="62" font-size="12" font-style="italic">w</text>
      <text x="64" y="62" font-size="11" fill="#555">Perimeter = 46 in</text>
    </svg>`,
    'T1-q2-13': `<svg viewBox="0 0 250 135" width="250" height="135" class="gsvg">
      <line x1="20" y1="38" x2="230" y2="38" stroke="#111" stroke-width="2"/>
      <line x1="20" y1="100" x2="230" y2="100" stroke="#111" stroke-width="2"/>
      <line x1="80" y1="12" x2="170" y2="128" stroke="#111" stroke-width="2"/>
      <text x="115" y="56" font-size="11" font-style="italic">same-side</text>
      <text x="132" y="92" font-size="11" font-style="italic">interior</text>
      <text x="212" y="32" font-size="12" font-style="italic">l</text>
      <text x="212" y="94" font-size="12" font-style="italic">m</text>
      <text x="186" y="128" font-size="11" fill="#555">l ∥ m</text>
    </svg>`,
    'T1-q2-16': `<svg viewBox="0 0 175 150" width="175" height="150" class="gsvg">
      <ellipse cx="80" cy="30" rx="40" ry="12" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <line x1="40" y1="30" x2="40" y2="116" stroke="#111" stroke-width="2"/>
      <line x1="120" y1="30" x2="120" y2="116" stroke="#111" stroke-width="2"/>
      <path d="M40,116 A40,12 0 0,0 120,116" fill="none" stroke="#111" stroke-width="2"/>
      <line x1="40" y1="30" x2="120" y2="30" stroke="#1f3a5f" stroke-width="1.5" stroke-dasharray="3,2"/>
      <text x="64" y="25" font-size="11">d = 6 in</text>
      <text x="126" y="78" font-size="11">h = 10 in</text>
    </svg>`,
    'T1-q2-18': `<svg viewBox="0 0 185 140" width="185" height="140" class="gsvg">
      <rect x="42" y="48" width="66" height="66" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <polygon points="42,48 68,24 134,24 108,48" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <polygon points="108,48 134,24 134,90 108,114" fill="#d5dbe3" stroke="#111" stroke-width="2"/>
      <text x="50" y="132" font-size="11">Volume = 64 cm³</text>
    </svg>`,
    'T1-q2-23': `<svg viewBox="0 0 230 135" width="230" height="135" class="gsvg">
      <polygon points="35,110 195,110 135,28" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <line x1="135" y1="28" x2="135" y2="110" stroke="#1f3a5f" stroke-width="1.8" stroke-dasharray="4,3"/>
      <rect x="135" y="100" width="10" height="10" fill="none" stroke="#111" stroke-width="1.2"/>
      <text x="72" y="62" font-size="12">8</text>
      <text x="172" y="64" font-size="12">6</text>
      <text x="140" y="75" font-size="12" font-style="italic" fill="#1f3a5f">h = ?</text>
    </svg>`,

    /* ===== TEST 2 ===== */
    'T2-q1-16': `<svg viewBox="0 0 165 145" width="165" height="145" class="gsvg">
      <circle cx="82" cy="70" r="46" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <circle cx="82" cy="70" r="2.5" fill="#111"/>
      <line x1="82" y1="70" x2="128" y2="70" stroke="#1f3a5f" stroke-width="1.6"/>
      <text x="34" y="136" font-size="11">Circumference = 10π in</text>
    </svg>`,
    'T2-q1-17': `<svg viewBox="0 0 220 135" width="220" height="135" class="gsvg">
      <polygon points="40,110 175,110 40,30" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <rect x="40" y="98" width="12" height="12" fill="none" stroke="#111" stroke-width="1.5"/>
      <text x="22" y="74" font-size="12">9</text>
      <text x="102" y="126" font-size="12">12</text>
      <text x="115" y="64" font-size="12" font-style="italic" font-weight="700">c = ?</text>
    </svg>`,
    'T2-q1-25': `<svg viewBox="0 0 170 160" width="170" height="160" class="gsvg">
      <circle cx="85" cy="78" r="56" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <rect x="45.4" y="38.4" width="79.2" height="79.2" fill="#fff" stroke="#111" stroke-width="2"/>
      <line x1="45.4" y1="117.6" x2="124.6" y2="38.4" stroke="#1f3a5f" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="64" y="150" font-size="12">radius = 6</text>
    </svg>`,
    'T2-q2-9': `<svg viewBox="0 0 200 160" width="200" height="160" class="gsvg">
      <line x1="20" y1="130" x2="185" y2="130" stroke="#111" stroke-width="1.5"/>
      <line x1="35" y1="15" x2="35" y2="148" stroke="#111" stroke-width="1.5"/>
      <circle cx="55" cy="110" r="4" fill="#1f3a5f"/>
      <circle cx="155" cy="38" r="4" fill="#1f3a5f"/>
      <line x1="55" y1="110" x2="155" y2="38" stroke="#1f3a5f" stroke-width="2"/>
      <text x="58" y="122" font-size="11">(1, 2)</text>
      <text x="135" y="30" font-size="11">(7, 10)</text>
    </svg>`,
    'T2-q2-13': `<svg viewBox="0 0 215 125" width="215" height="125" class="gsvg">
      <line x1="15" y1="104" x2="200" y2="104" stroke="#111" stroke-width="2"/>
      <circle cx="68" cy="64" r="39" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <line x1="29" y1="64" x2="107" y2="64" stroke="#1f3a5f" stroke-width="1.5" stroke-dasharray="3,2"/>
      <text x="48" y="58" font-size="11">d = 28 in</text>
    </svg>`,
    'T2-q2-23': `<svg viewBox="0 0 210 150" width="210" height="150" class="gsvg">
      <line x1="15" y1="120" x2="195" y2="120" stroke="#111" stroke-width="1.5"/>
      <line x1="30" y1="15" x2="30" y2="140" stroke="#111" stroke-width="1.5"/>
      <polygon points="30,120 175,120 132,48 45,48" fill="#dce7f5" stroke="#1f3a5f" stroke-width="2"/>
      <text x="16" y="135" font-size="10">(0,0)</text>
      <text x="160" y="135" font-size="10">(10,0)</text>
      <text x="128" y="42" font-size="10">(7,4)</text>
      <text x="34" y="42" font-size="10">(1,4)</text>
    </svg>`,
    'T2-q2-25': `<svg viewBox="0 0 175 148" width="175" height="148" class="gsvg">
      <ellipse cx="80" cy="30" rx="40" ry="12" fill="#cde4f7" stroke="#111" stroke-width="2"/>
      <line x1="40" y1="30" x2="40" y2="114" stroke="#111" stroke-width="2"/>
      <line x1="120" y1="30" x2="120" y2="114" stroke="#111" stroke-width="2"/>
      <path d="M40,114 A40,12 0 0,0 120,114" fill="none" stroke="#111" stroke-width="2"/>
      <line x1="80" y1="30" x2="120" y2="30" stroke="#1f3a5f" stroke-width="1.6"/>
      <text x="90" y="25" font-size="11">r = 4</text>
      <text x="126" y="76" font-size="11">h = 9</text>
    </svg>`,

    /* ===== TEST 3 ===== */
    'T3-q1-15': `<svg viewBox="0 0 215 140" width="215" height="140" class="gsvg">
      <line x1="45" y1="18" x2="45" y2="115" stroke="#111" stroke-width="3"/>
      <line x1="25" y1="115" x2="190" y2="115" stroke="#111" stroke-width="2"/>
      <line x1="45" y1="28" x2="145" y2="115" stroke="#1f3a5f" stroke-width="2.5"/>
      <rect x="45" y="105" width="10" height="10" fill="none" stroke="#111" stroke-width="1.2"/>
      <text x="102" y="64" font-size="12" fill="#1f3a5f">13 ft</text>
      <text x="84" y="132" font-size="12">5 ft</text>
      <text x="20" y="74" font-size="12" font-style="italic">h</text>
    </svg>`,
    'T3-q1-23': `<svg viewBox="0 0 175 162" width="175" height="162" class="gsvg">
      <rect x="30" y="18" width="108" height="108" fill="#d5dbe3" stroke="#111" stroke-width="2"/>
      <circle cx="84" cy="72" r="54" fill="#fff" stroke="#111" stroke-width="2"/>
      <text x="68" y="144" font-size="12">10 m</text>
    </svg>`,
    'T3-q2-13': `<svg viewBox="0 0 250 135" width="250" height="135" class="gsvg">
      <line x1="20" y1="38" x2="230" y2="38" stroke="#111" stroke-width="2"/>
      <line x1="20" y1="100" x2="230" y2="100" stroke="#111" stroke-width="2"/>
      <line x1="75" y1="12" x2="175" y2="128" stroke="#111" stroke-width="2"/>
      <text x="212" y="32" font-size="12" font-style="italic">l</text>
      <text x="212" y="94" font-size="12" font-style="italic">m</text>
      <text x="186" y="128" font-size="11" fill="#555">l ∥ m</text>
    </svg>`,
    'T3-q2-14': `<svg viewBox="0 0 205 140" width="205" height="140" class="gsvg">
      <rect x="30" y="48" width="100" height="60" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <polygon points="30,48 62,22 162,22 130,48" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <polygon points="130,48 162,22 162,82 130,108" fill="#d5dbe3" stroke="#111" stroke-width="2"/>
      <text x="72" y="125" font-size="12">5 ft</text>
      <text x="150" y="104" font-size="12">4 ft</text>
      <text x="168" y="58" font-size="12">3 ft</text>
    </svg>`,
    'T3-q2-17': `<svg viewBox="0 0 200 155" width="200" height="155" class="gsvg">
      <line x1="15" y1="125" x2="185" y2="125" stroke="#111" stroke-width="1.5"/>
      <line x1="35" y1="15" x2="35" y2="145" stroke="#111" stroke-width="1.5"/>
      <polygon points="35,125 165,125 84,35" fill="#dce7f5" stroke="#1f3a5f" stroke-width="2"/>
      <text x="16" y="140" font-size="10">(0,0)</text>
      <text x="150" y="140" font-size="10">(8,0)</text>
      <text x="72" y="28" font-size="10">(3,6)</text>
    </svg>`,
    'T3-q2-21': `<svg viewBox="0 0 175 160" width="175" height="160" class="gsvg">
      <circle cx="88" cy="78" r="56" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <rect x="43" y="44" width="90" height="68" fill="#fff" stroke="#111" stroke-width="2"/>
      <line x1="43" y1="112" x2="133" y2="44" stroke="#1f3a5f" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="80" y="126" font-size="11">8 in</text>
      <text x="136" y="82" font-size="11">6 in</text>
    </svg>`
  },

  /* Replace duplicate/non-EMA items in Tests 1-3 with missing EMA Geometry subtopics */
  replace: {
    /* TEST 1: Add Transformations (Reflection) + Similar Triangles */
    'T1-q2-22': {
      topic: '図形の移動（y軸対称＋平行移動）',
      prompt: `<div class="svgbox"><svg viewBox="0 0 195 150" width="195" height="150" class="gsvg"><line x1="15" y1="80" x2="180" y2="80" stroke="#111" stroke-width="1.5"/><line x1="95" y1="15" x2="95" y2="140" stroke="#111" stroke-width="1.8"/><circle cx="135" cy="42" r="4" fill="#1f3a5f"/><text x="140" y="38" font-size="11">A(4, 3)</text><text x="170" y="75" font-size="11" font-style="italic">x</text><text x="100" y="24" font-size="11" font-style="italic">y</text></svg></div>In the <i>xy</i>-plane above, point <i>A</i>(4, 3) is reflected across the <i>y</i>-axis and then translated 5 units DOWN. What are the coordinates of the resulting point?`,
      choices: ['(−4, −2)', '(4, −2)', '(−4, 8)', '(−9, 3)', '(4, −8)'],
      ans: 'A',
      expl: '① <i>y</i>軸対称移動：(4, 3) → (−4, 3)。② 下へ5平行移動（<i>y</i> − 5）：(−4, 3 − 5) = <b>(−4, −2)</b>。（EMA公式 Transformations 出題！）'
    },
    'T1-q1-22': {
      topic: '図形：相似三角形（Similar Triangles）',
      prompt: `<div class="svgbox"><svg viewBox="0 0 230 140" width="230" height="140" class="gsvg"><polygon points="115,18 40,122 190,122" fill="none" stroke="#111" stroke-width="2"/><line x1="70" y1="80" x2="160" y2="80" stroke="#1f3a5f" stroke-width="2"/><text x="72" y="54" font-size="12">8</text><text x="45" y="106" font-size="12">4</text><text x="108" y="74" font-size="12" fill="#1f3a5f">10</text><text x="110" y="137" font-size="12" font-style="italic" font-weight="700">b</text></svg></div>In the triangle above, the segment of length 10 is parallel to the base of length <i>b</i>. What is the value of <i>b</i>?`,
      choices: ['12', '14', '15', '18', '20'],
      ans: 'C',
      expl: '上の小三角形と全体の大三角形は相似。左辺の長さは 8 と 8 + 4 = 12（比 2 : 3）。よって 10 : <i>b</i> = 2 : 3 → 2<i>b</i> = 30 → <i>b</i> = <b>15</b>。'
    },

    /* TEST 2: Replace duplicates (Q1-20 slope, Q2-14 triangle 2:3:4, Q2-16 cube 64) with EMA Geometry */
    'T2-q1-20': {
      topic: '一般形の直線の傾き（Slope）',
      prompt: 'What is the slope of the line defined by the equation 5<i>x</i> − 4<i>y</i> = 24?',
      choices: ['−{{frac:5|4}}', '−{{frac:4|5}}', '{{frac:4|5}}', '{{frac:5|4}}', '6'],
      ans: 'D',
      expl: '−4<i>y</i> = −5<i>x</i> + 24 → <i>y</i> = {{frac:5|4}}<i>x</i> − 6。傾きは <b>{{frac:5|4}}</b>。（EMAミニテスト準拠！）'
    },
    'T2-q2-14': {
      topic: '図形：正多角形の内角（Polygon Angles）',
      prompt: `<div class="svgbox"><svg viewBox="0 0 170 148" width="170" height="148" class="gsvg"><polygon points="85,16 142,58 120,126 50,126 28,58" fill="#f6f8fb" stroke="#111" stroke-width="2"/><text x="77" y="42" font-size="12" font-style="italic" font-weight="700">x°</text></svg></div>What is the measure of one interior angle <i>x</i>° of a regular pentagon?`,
      choices: ['72°', '90°', '108°', '120°', '135°'],
      ans: 'C',
      expl: '五角形の内角の和＝180×(5−2) = 540°。正五角形の1つの内角＝540 ÷ 5 = <b>108°</b>。'
    },
    'T2-q2-16': {
      topic: '図形の移動（180°回転 Rotation）',
      prompt: `<div class="svgbox"><svg viewBox="0 0 195 150" width="195" height="150" class="gsvg"><line x1="15" y1="75" x2="180" y2="75" stroke="#111" stroke-width="1.5"/><line x1="95" y1="15" x2="95" y2="140" stroke="#111" stroke-width="1.5"/><circle cx="55" cy="40" r="4" fill="#1f3a5f"/><text x="12" y="34" font-size="11">Q(-3, 5)</text><circle cx="95" cy="75" r="3" fill="#111"/></svg></div>Point <i>Q</i>(−3, 5) is rotated 180° about the origin (0, 0). What are the coordinates of its image <i>Q</i>′?`,
      choices: ['(3, 5)', '(−3, −5)', '(3, −5)', '(5, −3)', '(−5, 3)'],
      ans: 'C',
      expl: '原点中心の180°回転は (<i>x</i>, <i>y</i>) → (−<i>x</i>, −<i>y</i>)。よって (−3, 5) → <b>(3, −5)</b>。'
    },

    /* TEST 3: Replace duplicates (Q1-11 triangle 2:3:4, Q1-14 slope, Q1-18 circle 10π, Q2-7 distance) with EMA Geometry */
    'T3-q1-11': {
      topic: '図形：三角形の外角の定理',
      prompt: `<div class="svgbox"><svg viewBox="0 0 245 135" width="245" height="135" class="gsvg"><polygon points="35,110 160,110 105,25" fill="none" stroke="#111" stroke-width="2"/><line x1="160" y1="110" x2="225" y2="110" stroke="#111" stroke-width="2"/><text x="54" y="102" font-size="12">48°</text><text x="94" y="50" font-size="12" font-style="italic">y°</text><text x="168" y="100" font-size="12" font-weight="700">122°</text></svg></div>In the figure above, an exterior angle of the triangle measures 122° and one remote interior angle measures 48°. What is the value of <i>y</i>?`,
      choices: ['58', '64', '74', '78', '84'],
      ans: 'C',
      expl: '外角の定理より 48 + <i>y</i> = 122 → <i>y</i> = 122 − 48 = <b>74</b>。'
    },
    'T3-q1-14': {
      topic: '図形の移動（平行移動 Translation）',
      prompt: `<div class="svgbox"><svg viewBox="0 0 195 145" width="195" height="145" class="gsvg"><line x1="15" y1="95" x2="180" y2="95" stroke="#111" stroke-width="1.5"/><line x1="75" y1="15" x2="75" y2="135" stroke="#111" stroke-width="1.5"/><circle cx="110" cy="50" r="4" fill="#1f3a5f"/><text x="116" y="48" font-size="11">T(3, 4)</text></svg></div>Vertex <i>T</i>(3, 4) of a triangle is translated 6 units to the LEFT and 3 units UP. What are the new coordinates of <i>T</i>′?`,
      choices: ['(9, 7)', '(−3, 7)', '(−3, 1)', '(9, 1)', '(0, 10)'],
      ans: 'B',
      expl: '左へ6（<i>x</i> − 6）、上へ3（<i>y</i> + 3）：(3 − 6, 4 + 3) = <b>(−3, 7)</b>。'
    },
    'T3-q1-18': {
      topic: '図形：複合図形（L字型）の面積',
      prompt: `<div class="svgbox"><svg viewBox="0 0 215 145" width="215" height="145" class="gsvg"><polygon points="30,20 100,20 100,68 180,68 180,122 30,122" fill="#e8eef5" stroke="#111" stroke-width="2"/><text x="58" y="14" font-size="12">7</text><text x="12" y="74" font-size="12">10</text><text x="100" y="138" font-size="12">15</text><text x="187" y="99" font-size="12">4</text></svg></div>All angles in the figure above are right angles. What is the area of the shaded figure?`,
      choices: ['86', '94', '102', '110', '150'],
      ans: 'C',
      expl: '左の長方形（7×10 = 70）＋右の下長方形（(15−7)×4 = 8×4 = 32）＝<b>102</b>。'
    },
    'T3-q2-7': {
      topic: '図形：同心円（ドーナツ型）の面積',
      prompt: `<div class="svgbox"><svg viewBox="0 0 170 155" width="170" height="155" class="gsvg"><circle cx="85" cy="77" r="56" fill="#d5dbe3" stroke="#111" stroke-width="2"/><circle cx="85" cy="77" r="28" fill="#fff" stroke="#111" stroke-width="2"/><circle cx="85" cy="77" r="2.5" fill="#111"/><line x1="85" y1="77" x2="113" y2="77" stroke="#111" stroke-width="1.5"/><line x1="85" y1="77" x2="85" y2="21" stroke="#111" stroke-width="1.5" stroke-dasharray="3,2"/><text x="95" y="72" font-size="11">5</text><text x="72" y="42" font-size="11">8</text></svg></div>Two concentric circles have radii of 5 and 8, as shown above. What is the area of the shaded ring?`,
      choices: ['3<i>π</i>', '9<i>π</i>', '13<i>π</i>', '39<i>π</i>', '89<i>π</i>'],
      ans: 'D',
      expl: '8²<i>π</i> − 5²<i>π</i> = 64<i>π</i> − 25<i>π</i> = <b>39<i>π</i></b>。'
    }
  }
};
