/* =====================================================================
 *  WEAKNESS-STRENGTHENING DRILLS DATA (EMA Upper Level Calibrated)
 *  1. GEOM_DRILLS: 30 Geometry & Measurement questions with EMA-style SVGs
 *  2. READING_DRILLS: 4 Timed Mini-Passages (with line numbers & trap tags)
 *  3. SKIP_DRILLS: 10 Guessing-Penalty (-0.25) Strategy Scenarios
 * ===================================================================== */

window.GEOM_CATS = [
  { id: 'angles',    name: 'Angles & Parallel Lines', ja: '角度・平行線', tip: '対頂角・同位角・錯角・三角形の外角の定理（外角＝隣り合わない2内角の和）が頻出。' },
  { id: 'area',      name: 'Area & Shaded Regions',   ja: '面積・斜線部', tip: '「全体 − 白い部分」で考える。正方形に内接する円の半径は「1辺の半分」。' },
  { id: 'coord',     name: 'Coordinate Geometry',     ja: '座標平面・傾き・距離', tip: '2点間の距離は座標の差 Δx, Δy から直角三角形（三平方の定理）を作る。' },
  { id: 'transform', name: 'Transformations',         ja: '図形の移動（対称・平行・回転）', tip: 'x軸対称→(x, −y)、y軸対称→(−x, y)、原点対称/180°回転→(−x, −y)。EMA本番でよく出る単元！' },
  { id: 'pythag',    name: 'Pythagorean Theorem',     ja: '三平方の定理・直角三角形', tip: '定番の整数比 3-4-5、5-12-13、6-8-10、8-15-17 を覚えると計算が劇的に速くなる。' },
  { id: 'circles',   name: 'Circles & Perimeter',     ja: '円周・弧・周の長さ', tip: '円周 2πr = πd、面積 πr²。直径(diameter)と半径(radius)の取り違えに注意！' },
  { id: 'solid3d',   name: '3D Volume & Surface Area',ja: '立体（体積・表面積）', tip: '円柱の体積＝πr²h、直方体の表面積＝2(lw+lh+wh)。辺がk倍→面積k²倍、体積k³倍。' },
  { id: 'similar',   name: 'Polygons & Similar Figures', ja: '多角形・相似', tip: 'n角形の内角の和＝180(n−2)°。相似図形は対応する辺の比が等しい。' }
];

window.GEOM_DRILLS = [
  /* ===== 1. ANGLES & PARALLEL LINES ===== */
  {
    id: 'gd-1', cat: 'angles', topic: '平行線と錯角・同位角',
    svg: `<svg viewBox="0 0 260 150" width="260" height="150" class="gsvg">
      <line x1="20" y1="45" x2="240" y2="45" stroke="#111" stroke-width="2"/>
      <line x1="20" y1="110" x2="240" y2="110" stroke="#111" stroke-width="2"/>
      <line x1="75" y1="15" x2="185" y2="140" stroke="#111" stroke-width="2"/>
      <text x="225" y="38" font-size="13" font-style="italic">l</text>
      <text x="225" y="103" font-size="13" font-style="italic">m</text>
      <text x="115" y="40" font-size="13" font-weight="700">128°</text>
      <text x="166" y="104" font-size="13" font-style="italic" font-weight="700">x°</text>
      <text x="195" y="142" font-size="11" fill="#555">l ∥ m</text>
    </svg>`,
    prompt: 'In the figure above, lines <i>l</i> and <i>m</i> are parallel. What is the value of <i>x</i>?',
    choices: ['38', '52', '62', '128', '142'],
    ans: 'B',
    expl: '128° の同位角（下の直線 <i>m</i> の左側上）も 128° です。<i>x</i>° はその隣（一直線＝180°）にあるため、<i>x</i> = 180 − 128 = <b>52</b>。'
  },
  {
    id: 'gd-2', cat: 'angles', topic: '三角形の外角の定理',
    svg: `<svg viewBox="0 0 260 145" width="260" height="145" class="gsvg">
      <polygon points="40,120 175,120 115,30" fill="none" stroke="#111" stroke-width="2"/>
      <line x1="175" y1="120" x2="240" y2="120" stroke="#111" stroke-width="2"/>
      <text x="60" y="112" font-size="13">42°</text>
      <text x="103" y="55" font-size="13" font-style="italic">x°</text>
      <text x="182" y="110" font-size="13" font-weight="700">115°</text>
    </svg>`,
    prompt: 'In the triangle shown above, one exterior angle measures 115° and one remote interior angle measures 42°. What is the value of <i>x</i>?',
    choices: ['63', '65', '73', '77', '83'],
    ans: 'C',
    expl: '三角形の外角は、隣り合わない2つの内角の和に等しい（Exterior Angle Theorem）。よって 42 + <i>x</i> = 115 → <i>x</i> = 115 − 42 = <b>73</b>。'
  },
  {
    id: 'gd-3', cat: 'angles', topic: '二等辺三角形の角度',
    svg: `<svg viewBox="0 0 240 150" width="240" height="150" class="gsvg">
      <polygon points="120,22 45,130 195,130" fill="none" stroke="#111" stroke-width="2"/>
      <line x1="77" y1="71" x2="88" y2="79" stroke="#111" stroke-width="2"/>
      <line x1="163" y1="71" x2="152" y2="79" stroke="#111" stroke-width="2"/>
      <text x="111" y="48" font-size="13">36°</text>
      <text x="62" y="122" font-size="13" font-style="italic">y°</text>
      <text x="114" y="15" font-size="12">A</text>
      <text x="33" y="135" font-size="12">B</text>
      <text x="200" y="135" font-size="12">C</text>
    </svg>`,
    prompt: 'In triangle <i>ABC</i> above, <i>AB</i> = <i>AC</i> and ∠<i>A</i> = 36°. What is the value of <i>y</i>?',
    choices: ['36', '54', '68', '72', '144'],
    ans: 'D',
    expl: '<i>AB</i> = <i>AC</i> の二等辺三角形なので、底角 ∠<i>B</i> = ∠<i>C</i> = <i>y</i>°。36 + 2<i>y</i> = 180 → 2<i>y</i> = 144 → <i>y</i> = <b>72</b>。'
  },
  {
    id: 'gd-4', cat: 'angles', topic: '補角・余角と方程式',
    svg: `<svg viewBox="0 0 260 130" width="260" height="130" class="gsvg">
      <line x1="25" y1="105" x2="235" y2="105" stroke="#111" stroke-width="2"/>
      <line x1="125" y1="105" x2="175" y2="25" stroke="#111" stroke-width="2"/>
      <text x="65" y="92" font-size="13" font-style="italic">3x + 12°</text>
      <text x="155" y="92" font-size="13" font-style="italic">x + 8°</text>
    </svg>`,
    prompt: 'In the figure above, two supplementary angles form a straight line. What is the measure of the SMALLER angle?',
    choices: ['40°', '48°', '52°', '128°', '132°'],
    ans: 'B',
    expl: '一直線は 180° なので (3<i>x</i> + 12) + (<i>x</i> + 8) = 180 → 4<i>x</i> + 20 = 180 → 4<i>x</i> = 160 → <i>x</i> = 40。求めるのは「小さい方の角」なので <i>x</i> + 8 = 40 + 8 = <b>48°</b>（<i>x</i> = 40 をそのまま選ばないよう注意！）。'
  },

  /* ===== 2. AREA & SHADED REGIONS ===== */
  {
    id: 'gd-5', cat: 'area', topic: '正方形に内接する円（斜線部）',
    svg: `<svg viewBox="0 0 180 170" width="180" height="170" class="gsvg">
      <rect x="30" y="20" width="110" height="110" fill="#d5dbe3" stroke="#111" stroke-width="2"/>
      <circle cx="85" cy="75" r="55" fill="#fff" stroke="#111" stroke-width="2"/>
      <text x="70" y="148" font-size="13">12 ft</text>
    </svg>`,
    prompt: 'A circle is inscribed in a square with side length 12 feet, as shown above. What is the area, in square feet, of the shaded region?',
    choices: ['144 − 12π', '144 − 24π', '144 − 36π', '48 − 36π', '144 − 144π'],
    ans: 'C',
    expl: '正方形の面積＝12² = 144。内接円の直径が 12 ft なので半径 <i>r</i> = 6 ft。円の面積＝π×6² = 36π。斜線部＝<b>144 − 36π</b>。EMA本番の超定番問題！'
  },
  {
    id: 'gd-6', cat: 'area', topic: 'L字型（複合図形）の面積',
    svg: `<svg viewBox="0 0 220 155" width="220" height="155" class="gsvg">
      <polygon points="35,25 110,25 110,75 185,75 185,130 35,130" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <text x="65" y="19" font-size="12">6</text>
      <text x="15" y="82" font-size="12">10</text>
      <text x="105" y="147" font-size="12">14</text>
      <text x="192" y="106" font-size="12">4</text>
    </svg>`,
    prompt: 'All angles in the figure above are right angles. What is the area of the shaded region?',
    choices: ['76', '84', '92', '104', '140'],
    ans: 'C',
    expl: '左の縦長長方形（6 × 10 = 60）と右の下側長方形（(14 − 6) × 4 = 8 × 4 = 32）に分けて足すと 60 + 32 = <b>92</b>。（全体 14×10=140 から右上の空白 8×6=48 を引いても 92。）'
  },
  {
    id: 'gd-7', cat: 'area', topic: '長方形の中の三角形（斜線部）',
    svg: `<svg viewBox="0 0 220 140" width="220" height="140" class="gsvg">
      <rect x="30" y="25" width="160" height="85" fill="#fff" stroke="#111" stroke-width="2"/>
      <polygon points="30,110 190,110 135,25" fill="#d5dbe3" stroke="#111" stroke-width="2"/>
      <text x="100" y="128" font-size="13">16 cm</text>
      <text x="196" y="72" font-size="13">7 cm</text>
    </svg>`,
    prompt: 'In the rectangle above, the base of the shaded triangle is one full side of the rectangle and its top vertex lies on the opposite side. What is the area of the shaded triangle?',
    choices: ['23 cm²', '46 cm²', '56 cm²', '84 cm²', '112 cm²'],
    ans: 'C',
    expl: '三角形の底辺は 16 cm、高さは長方形の縦と同じ 7 cm。面積＝½ × 16 × 7 = <b>56 cm²</b>（長方形の面積 112 のちょうど半分）。'
  },
  {
    id: 'gd-8', cat: 'area', topic: '同心円（ドーナツ型）の面積',
    svg: `<svg viewBox="0 0 180 165" width="180" height="165" class="gsvg">
      <circle cx="90" cy="82" r="62" fill="#d5dbe3" stroke="#111" stroke-width="2"/>
      <circle cx="90" cy="82" r="34" fill="#fff" stroke="#111" stroke-width="2"/>
      <circle cx="90" cy="82" r="2.5" fill="#111"/>
      <line x1="90" y1="82" x2="124" y2="82" stroke="#111" stroke-width="1.5"/>
      <line x1="90" y1="82" x2="90" y2="20" stroke="#111" stroke-width="1.5" stroke-dasharray="3,2"/>
      <text x="103" y="77" font-size="12">4</text>
      <text x="77" y="45" font-size="12">7</text>
    </svg>`,
    prompt: 'Two concentric circles have radii of 4 and 7, as shown above. What is the area of the shaded ring between them?',
    choices: ['3π', '9π', '11π', '33π', '65π'],
    ans: 'D',
    expl: '外側の円 π×7² = 49π から内側の円 π×4² = 16π を引く：49π − 16π = <b>33π</b>。（(7−4)²π = 9π と誤答しやすいので注意！）'
  },

  /* ===== 3. COORDINATE GEOMETRY ===== */
  {
    id: 'gd-9', cat: 'coord', topic: '座標平面上の2点間の距離',
    svg: `<svg viewBox="0 0 200 180" width="200" height="180" class="gsvg">
      <defs><pattern id="g9" width="20" height="20" patternUnits="userSpaceOnUse"><path d="M20 0L0 0 0 20" fill="none" stroke="#e2e6ec" stroke-width="1"/></pattern></defs>
      <rect x="20" y="10" width="160" height="160" fill="url(#g9)"/>
      <line x1="20" y1="110" x2="180" y2="110" stroke="#111" stroke-width="1.5"/>
      <line x1="80" y1="10" x2="80" y2="170" stroke="#111" stroke-width="1.5"/>
      <circle cx="60" cy="130" r="4" fill="#1f3a5f"/>
      <circle cx="140" cy="70" r="4" fill="#1f3a5f"/>
      <line x1="60" y1="130" x2="140" y2="70" stroke="#1f3a5f" stroke-width="2"/>
      <text x="24" y="146" font-size="11">P(-1, -1)</text>
      <text x="138" y="64" font-size="11">Q(3, 2)</text>
      <text x="172" y="105" font-size="11" font-style="italic">x</text>
      <text x="85" y="20" font-size="11" font-style="italic">y</text>
    </svg>`,
    prompt: 'In the <i>xy</i>-coordinate plane above, what is the distance between point <i>P</i>(−1, −1) and point <i>Q</i>(3, 2)?',
    choices: ['√7', '5', '7', '√14', '25'],
    ans: 'B',
    expl: '横の差 Δ<i>x</i> = 3 − (−1) = 4、縦の差 Δ<i>y</i> = 2 − (−1) = 3。三平方の定理より √(4² + 3²) = √25 = <b>5</b>（3-4-5 の直角三角形）。EMAミニテストでも同形式が出題されています！'
  },
  {
    id: 'gd-10', cat: 'coord', topic: '一般形の直線の傾き（Slope）',
    svg: `<svg viewBox="0 0 200 150" width="200" height="150" class="gsvg">
      <line x1="20" y1="100" x2="185" y2="100" stroke="#111" stroke-width="1.5"/>
      <line x1="65" y1="15" x2="65" y2="140" stroke="#111" stroke-width="1.5"/>
      <line x1="35" y1="135" x2="170" y2="25" stroke="#1f3a5f" stroke-width="2.2"/>
      <text x="108" y="45" font-size="12" font-style="italic">3x − 5y = 15</text>
      <text x="176" y="95" font-size="11" font-style="italic">x</text>
      <text x="70" y="24" font-size="11" font-style="italic">y</text>
    </svg>`,
    prompt: 'What is the slope of the line given by the equation 3<i>x</i> − 5<i>y</i> = 15?',
    choices: ['−5/3', '−3/5', '3/5', '5/3', '3'],
    ans: 'C',
    expl: '<i>y</i> = <i>mx</i> + <i>b</i> の形に変形する：−5<i>y</i> = −3<i>x</i> + 15 → <i>y</i> = (3/5)<i>x</i> − 3。傾き <i>m</i> = <b>3/5</b>。符号ミス（−3/5）と逆数ミス（5/3）が典型的なひっかけ！'
  },
  {
    id: 'gd-11', cat: 'coord', topic: '座標上の三角形の面積',
    svg: `<svg viewBox="0 0 200 170" width="200" height="170" class="gsvg">
      <line x1="20" y1="135" x2="185" y2="135" stroke="#111" stroke-width="1.5"/>
      <line x1="40" y1="15" x2="40" y2="155" stroke="#111" stroke-width="1.5"/>
      <polygon points="60,135 160,135 100,45" fill="#dce7f5" stroke="#1f3a5f" stroke-width="2"/>
      <text x="45" y="150" font-size="11">(1, 0)</text>
      <text x="145" y="150" font-size="11">(6, 0)</text>
      <text x="85" y="38" font-size="11">(3, 6)</text>
    </svg>`,
    prompt: 'What is the area of the triangle with vertices at (1, 0), (6, 0), and (3, 6) in the <i>xy</i>-plane?',
    choices: ['12', '15', '18', '24', '30'],
    ans: 'B',
    expl: '底辺は <i>x</i> 軸上の (1,0) から (6,0) までの長さ 6 − 1 = 5。高さは頂点 (3,6) の <i>y</i> 座標＝6。面積＝½ × 5 × 6 = <b>15</b>。'
  },
  {
    id: 'gd-12', cat: 'coord', topic: '線分の中点（Midpoint）',
    svg: `<svg viewBox="0 0 200 155" width="200" height="155" class="gsvg">
      <line x1="20" y1="90" x2="185" y2="90" stroke="#111" stroke-width="1.5"/>
      <line x1="90" y1="15" x2="90" y2="145" stroke="#111" stroke-width="1.5"/>
      <line x1="45" y1="125" x2="155" y2="35" stroke="#1f3a5f" stroke-width="2"/>
      <circle cx="45" cy="125" r="3.5" fill="#1f3a5f"/>
      <circle cx="155" cy="35" r="3.5" fill="#1f3a5f"/>
      <circle cx="100" cy="80" r="3.5" fill="#d93025"/>
      <text x="20" y="140" font-size="11">A(-4, -3)</text>
      <text x="142" y="29" font-size="11">B(6, 5)</text>
      <text x="106" y="83" font-size="11" fill="#d93025" font-weight="700">M</text>
    </svg>`,
    prompt: 'Point <i>M</i> is the midpoint of segment <i>AB</i> with endpoints <i>A</i>(−4, −3) and <i>B</i>(6, 5). What are the coordinates of <i>M</i>?',
    choices: ['(1, 1)', '(2, 2)', '(5, 4)', '(1, 4)', '(−1, 1)'],
    ans: 'A',
    expl: '中点の公式：((<i>x</i>₁+<i>x</i>₂)/2, (<i>y</i>₁+<i>y</i>₂)/2) = ((−4+6)/2, (−3+5)/2) = (2/2, 2/2) = <b>(1, 1)</b>。'
  },

  /* ===== 4. TRANSFORMATIONS (EMA KEY TOPIC!) ===== */
  {
    id: 'gd-13', cat: 'transform', topic: 'y軸についての対称移動（Reflection）',
    svg: `<svg viewBox="0 0 200 160" width="200" height="160" class="gsvg">
      <line x1="20" y1="95" x2="180" y2="95" stroke="#111" stroke-width="1.5"/>
      <line x1="100" y1="15" x2="100" y2="150" stroke="#111" stroke-width="1.8"/>
      <circle cx="145" cy="50" r="4" fill="#1f3a5f"/>
      <text x="150" y="47" font-size="11">P(3, 4)</text>
      <path d="M138,50 Q100,28 62,50" fill="none" stroke="#d93025" stroke-width="1.5" stroke-dasharray="4,3"/>
      <circle cx="55" cy="50" r="4" fill="#d93025"/>
      <text x="22" y="47" font-size="11" fill="#d93025">P'(?)</text>
      <text x="105" y="24" font-size="11" font-style="italic">y</text>
      <text x="172" y="90" font-size="11" font-style="italic">x</text>
    </svg>`,
    prompt: 'If point <i>P</i>(3, 4) is reflected across the <i>y</i>-axis, what are the coordinates of its image <i>P</i>′?',
    choices: ['(3, −4)', '(−3, 4)', '(−3, −4)', '(4, 3)', '(−4, 3)'],
    ans: 'B',
    expl: '<i>y</i> 軸について対称移動（Reflection across the <i>y</i>-axis）すると、<i>y</i> 座標は変わらず、<i>x</i> 座標の符号だけが反転します：(3, 4) → <b>(−3, 4)</b>。'
  },
  {
    id: 'gd-14', cat: 'transform', topic: '平行移動（Translation）',
    svg: `<svg viewBox="0 0 200 160" width="200" height="160" class="gsvg">
      <line x1="20" y1="115" x2="180" y2="115" stroke="#111" stroke-width="1.5"/>
      <line x1="65" y1="15" x2="65" y2="150" stroke="#111" stroke-width="1.5"/>
      <polygon points="105,65 135,65 105,35" fill="#dce7f5" stroke="#1f3a5f" stroke-width="2"/>
      <text x="108" y="30" font-size="11">A(2, 5)</text>
      <path d="M100,45 L50,120" stroke="#1e8e3e" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="18" y="138" font-size="11" fill="#1e8e3e">left 4, down 7</text>
    </svg>`,
    prompt: 'Triangle <i>ABC</i> has vertex <i>A</i> at (2, 5). If the triangle is translated 4 units to the LEFT and 7 units DOWN, what are the new coordinates of vertex <i>A</i>′?',
    choices: ['(6, 12)', '(6, −2)', '(−2, 12)', '(−2, −2)', '(−5, 1)'],
    ans: 'D',
    expl: '左へ4（<i>x</i> − 4）、下へ7（<i>y</i> − 7）平行移動します：<i>A</i>′ = (2 − 4, 5 − 7) = <b>(−2, −2)</b>。'
  },
  {
    id: 'gd-15', cat: 'transform', topic: '原点中心の180°回転（Rotation）',
    svg: `<svg viewBox="0 0 200 160" width="200" height="160" class="gsvg">
      <line x1="20" y1="80" x2="180" y2="80" stroke="#111" stroke-width="1.5"/>
      <line x1="100" y1="15" x2="100" y2="145" stroke="#111" stroke-width="1.5"/>
      <circle cx="135" cy="40" r="4" fill="#1f3a5f"/>
      <text x="141" y="38" font-size="11">K(2, 5)</text>
      <circle cx="100" cy="80" r="3" fill="#111"/>
      <line x1="135" y1="40" x2="65" y2="120" stroke="#888" stroke-width="1.3" stroke-dasharray="3,3"/>
      <circle cx="65" cy="120" r="4" fill="#d93025"/>
      <text x="20" y="132" font-size="11" fill="#d93025">K'(?)</text>
    </svg>`,
    prompt: 'Point <i>K</i>(2, 5) is rotated 180° about the origin (0, 0). What are the coordinates of the resulting point <i>K</i>′?',
    choices: ['(−2, 5)', '(2, −5)', '(−2, −5)', '(5, 2)', '(−5, −2)'],
    ans: 'C',
    expl: '原点中心の 180° 回転は、<i>x</i> 座標も <i>y</i> 座標も両方符号が反転します：(<i>x</i>, <i>y</i>) → (−<i>x</i>, −<i>y</i>)。よって (2, 5) → <b>(−2, −5)</b>。'
  },
  {
    id: 'gd-16', cat: 'transform', topic: 'x軸対称＋平行移動の合成',
    svg: `<svg viewBox="0 0 200 150" width="200" height="150" class="gsvg">
      <line x1="20" y1="75" x2="180" y2="75" stroke="#111" stroke-width="1.8"/>
      <line x1="80" y1="15" x2="80" y2="140" stroke="#111" stroke-width="1.5"/>
      <circle cx="120" cy="40" r="4" fill="#1f3a5f"/>
      <text x="126" y="38" font-size="11">M(4, 3)</text>
      <text x="170" y="70" font-size="11" font-style="italic">x</text>
      <text x="85" y="24" font-size="11" font-style="italic">y</text>
    </svg>`,
    prompt: 'Point <i>M</i>(4, 3) is first reflected across the <i>x</i>-axis, and then translated 2 units UP. What are the final coordinates of the point?',
    choices: ['(4, −1)', '(4, −5)', '(−4, 5)', '(4, 5)', '(6, −3)'],
    ans: 'A',
    expl: '① <i>x</i> 軸について対称移動：(4, 3) → (4, −3)。② 上に 2 平行移動（<i>y</i> + 2）：(4, −3 + 2) = <b>(4, −1)</b>。'
  },

  /* ===== 5. PYTHAGOREAN THEOREM ===== */
  {
    id: 'gd-17', cat: 'pythag', topic: '三平方の定理（5-12-13）',
    svg: `<svg viewBox="0 0 240 140" width="240" height="140" class="gsvg">
      <polygon points="35,115 195,115 35,35" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <rect x="35" y="103" width="12" height="12" fill="none" stroke="#111" stroke-width="1.5"/>
      <text x="18" y="80" font-size="13">5</text>
      <text x="108" y="132" font-size="13">12</text>
      <text x="122" y="68" font-size="13" font-style="italic" font-weight="700">c</text>
    </svg>`,
    prompt: 'In the right triangle above, the two legs have lengths 5 and 12. What is the length of the hypotenuse <i>c</i>?',
    choices: ['13', '15', '17', '√119', '√169/2'],
    ans: 'A',
    expl: '5² + 12² = 25 + 144 = 169 → √169 = <b>13</b>。5-12-13 は SSAT 最頻出のピタゴラス数です！'
  },
  {
    id: 'gd-18', cat: 'pythag', topic: '長方形の対角線',
    svg: `<svg viewBox="0 0 230 140" width="230" height="140" class="gsvg">
      <rect x="35" y="25" width="155" height="85" fill="#fff" stroke="#111" stroke-width="2"/>
      <line x1="35" y1="110" x2="190" y2="25" stroke="#1f3a5f" stroke-width="2"/>
      <text x="103" y="128" font-size="13">15</text>
      <text x="196" y="72" font-size="13">8</text>
      <text x="102" y="62" font-size="13" font-style="italic" font-weight="700">d</text>
    </svg>`,
    prompt: 'A rectangular park is 15 meters long and 8 meters wide. What is the length of the diagonal path <i>d</i> across the park?',
    choices: ['16 m', '17 m', '19 m', '21 m', '23 m'],
    ans: 'B',
    expl: '長方形の対角線は直角三角形の斜辺：8² + 15² = 64 + 225 = 289 → √289 = <b>17 m</b>（8-15-17 の組！）。'
  },
  {
    id: 'gd-19', cat: 'pythag', topic: '二等辺三角形の高さと面積',
    svg: `<svg viewBox="0 0 220 145" width="220" height="145" class="gsvg">
      <polygon points="110,20 40,120 180,120" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <line x1="110" y1="20" x2="110" y2="120" stroke="#1f3a5f" stroke-width="1.5" stroke-dasharray="4,3"/>
      <rect x="110" y="110" width="10" height="10" fill="none" stroke="#111" stroke-width="1.2"/>
      <text x="58" y="68" font-size="13">10</text>
      <text x="150" y="68" font-size="13">10</text>
      <text x="103" y="137" font-size="13">12</text>
      <text x="114" y="76" font-size="13" font-style="italic">h</text>
    </svg>`,
    prompt: 'The isosceles triangle above has two equal sides of length 10 and a base of length 12. What is the AREA of the triangle?',
    choices: ['36', '48', '60', '80', '96'],
    ans: 'B',
    expl: '頂点から底辺へ垂線を下ろすと底辺を二等分するので片側は 6。斜辺 10、底辺 6 の直角三角形より高さ <i>h</i> = √(10² − 6²) = √64 = 8。よって面積＝½ × 12 × 8 = <b>48</b>。'
  },
  {
    id: 'gd-20', cat: 'pythag', topic: '斜辺から残りの辺を求める',
    svg: `<svg viewBox="0 0 220 140" width="220" height="140" class="gsvg">
      <polygon points="40,115 170,115 40,30" fill="#fff" stroke="#111" stroke-width="2"/>
      <rect x="40" y="103" width="12" height="12" fill="none" stroke="#111" stroke-width="1.5"/>
      <text x="22" y="78" font-size="13" font-style="italic" font-weight="700">x</text>
      <text x="98" y="132" font-size="13">9</text>
      <text x="112" y="65" font-size="13">15</text>
    </svg>`,
    prompt: 'In the right triangle above, the hypotenuse is 15 and one leg is 9. What is the length of the other leg <i>x</i>?',
    choices: ['6', '10', '12', '√144/2', '√306'],
    ans: 'C',
    expl: '<i>x</i>² + 9² = 15² → <i>x</i>² = 225 − 81 = 144 → <i>x</i> = <b>12</b>（3-4-5 の3倍：9-12-15）。'
  },

  /* ===== 6. CIRCLES & PERIMETER ===== */
  {
    id: 'gd-21', cat: 'circles', topic: '円の面積から円周を求める',
    svg: `<svg viewBox="0 0 170 150" width="170" height="150" class="gsvg">
      <circle cx="85" cy="75" r="52" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <circle cx="85" cy="75" r="2.5" fill="#111"/>
      <line x1="85" y1="75" x2="137" y2="75" stroke="#1f3a5f" stroke-width="1.8"/>
      <text x="106" y="70" font-size="13" font-style="italic">r</text>
      <text x="48" y="143" font-size="12">Area = 49π</text>
    </svg>`,
    prompt: 'If the area of the circle above is 49π square units, what is its circumference?',
    choices: ['7π', '14π', '24.5π', '49π', '98π'],
    ans: 'B',
    expl: '面積 π<i>r</i>² = 49π より <i>r</i> = 7。円周＝2π<i>r</i> = 2π(7) = <b>14π</b>。'
  },
  {
    id: 'gd-22', cat: 'circles', topic: '車輪の回転と進んだ距離',
    svg: `<svg viewBox="0 0 220 130" width="220" height="130" class="gsvg">
      <line x1="15" y1="108" x2="205" y2="108" stroke="#111" stroke-width="2"/>
      <circle cx="70" cy="65" r="42" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <line x1="28" y1="65" x2="112" y2="65" stroke="#1f3a5f" stroke-width="1.5" stroke-dasharray="3,2"/>
      <text x="53" y="59" font-size="12">d = 20 in</text>
      <path d="M125,65 L185,65" stroke="#1e8e3e" stroke-width="2"/>
      <polygon points="185,60 195,65 185,70" fill="#1e8e3e"/>
      <text x="128" y="55" font-size="11" fill="#1e8e3e">5 revolutions</text>
    </svg>`,
    prompt: 'A bicycle wheel has a diameter of 20 inches. How many inches does the bicycle travel when the wheel makes 5 complete revolutions?',
    choices: ['50π', '100π', '200π', '400π', '500π'],
    ans: 'B',
    expl: '1回転で進む距離＝円周＝π<i>d</i> = 20π inches。5回転なので 5 × 20π = <b>100π</b> inches。（EMA公式Geometryレッスンの定番！）'
  },
  {
    id: 'gd-23', cat: 'circles', topic: '半円と長方形の周囲の長さ',
    svg: `<svg viewBox="0 0 220 140" width="220" height="140" class="gsvg">
      <path d="M40,40 L140,40 A35,35 0 0,1 140,110 L40,110 Z" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <line x1="140" y1="40" x2="140" y2="110" stroke="#888" stroke-width="1.5" stroke-dasharray="4,3"/>
      <text x="82" y="33" font-size="13">10</text>
      <text x="20" y="79" font-size="13">6</text>
    </svg>`,
    prompt: 'The figure above consists of a rectangle of length 10 and width 6 attached to a semicircle of diameter 6. What is the PERIMETER of the entire figure?',
    choices: ['26 + 3π', '26 + 6π', '32 + 3π', '32 + 6π', '60 + 9π'],
    ans: 'A',
    expl: '外周（点線の内側の辺は含めない！）を足します：左の辺 6 + 上 10 + 下 10 = 26。半円の弧＝½ × π<i>d</i> = ½ × 6π = 3π。合計 <b>26 + 3π</b>。'
  },

  /* ===== 7. 3D VOLUME & SURFACE AREA ===== */
  {
    id: 'gd-24', cat: 'solid3d', topic: '円柱（Cylinder）の体積',
    svg: `<svg viewBox="0 0 180 160" width="180" height="160" class="gsvg">
      <ellipse cx="85" cy="35" rx="45" ry="14" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <line x1="40" y1="35" x2="40" y2="125" stroke="#111" stroke-width="2"/>
      <line x1="130" y1="35" x2="130" y2="125" stroke="#111" stroke-width="2"/>
      <path d="M40,125 A45,14 0 0,0 130,125" fill="none" stroke="#111" stroke-width="2"/>
      <path d="M40,125 A45,14 0 0,1 130,125" fill="none" stroke="#888" stroke-width="1.5" stroke-dasharray="4,3"/>
      <line x1="85" y1="35" x2="130" y2="35" stroke="#1f3a5f" stroke-width="1.8"/>
      <text x="100" y="31" font-size="12">r = 3</text>
      <text x="137" y="84" font-size="12">h = 8</text>
    </svg>`,
    prompt: 'What is the volume of the right circular cylinder shown above, which has a base radius of 3 and a height of 8?',
    choices: ['24π', '48π', '72π', '96π', '192π'],
    ans: 'C',
    expl: '円柱の体積＝底面積×高さ＝π<i>r</i>²<i>h</i> = π × 3² × 8 = <b>72π</b>。'
  },
  {
    id: 'gd-25', cat: 'solid3d', topic: '直方体の表面積（Surface Area）',
    svg: `<svg viewBox="0 0 210 150" width="210" height="150" class="gsvg">
      <rect x="35" y="55" width="105" height="65" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <polygon points="35,55 70,25 175,25 140,55" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <polygon points="140,55 175,25 175,90 140,120" fill="#d5dbe3" stroke="#111" stroke-width="2"/>
      <text x="82" y="137" font-size="13">6</text>
      <text x="163" y="114" font-size="13">4</text>
      <text x="181" y="62" font-size="13">3</text>
    </svg>`,
    prompt: 'What is the total surface area of the rectangular solid shown above with dimensions 6 by 4 by 3?',
    choices: ['54', '72', '84', '108', '144'],
    ans: 'D',
    expl: '表面積＝2(<i>lw</i> + <i>lh</i> + <i>wh</i>) = 2(6×4 + 6×3 + 4×3) = 2(24 + 18 + 12) = 2 × 54 = <b>108</b>。（体積 72 と混同しないように！）'
  },
  {
    id: 'gd-26', cat: 'solid3d', topic: '立方体の辺を2倍にしたときの体積比',
    svg: `<svg viewBox="0 0 230 135" width="230" height="135" class="gsvg">
      <rect x="25" y="75" width="38" height="38" fill="#f6f8fb" stroke="#111" stroke-width="1.8"/>
      <polygon points="25,75 40,62 78,62 63,75" fill="#e8eef5" stroke="#111" stroke-width="1.8"/>
      <polygon points="63,75 78,62 78,100 63,113" fill="#d5dbe3" stroke="#111" stroke-width="1.8"/>
      <text x="40" y="128" font-size="12" font-style="italic">s</text>
      <rect x="120" y="45" width="72" height="72" fill="#f6f8fb" stroke="#111" stroke-width="1.8"/>
      <polygon points="120,45 144,25 216,25 192,45" fill="#e8eef5" stroke="#111" stroke-width="1.8"/>
      <polygon points="192,45 216,25 216,97 192,117" fill="#d5dbe3" stroke="#111" stroke-width="1.8"/>
      <text x="148" y="131" font-size="12" font-style="italic">2s</text>
    </svg>`,
    prompt: 'If the edge length of a cube is doubled from <i>s</i> to 2<i>s</i>, the volume of the larger cube is how many times the volume of the smaller cube?',
    choices: ['2', '4', '6', '8', '16'],
    ans: 'D',
    expl: '元の体積＝<i>s</i>³、2倍後の体積＝(2<i>s</i>)³ = 8<i>s</i>³。よって <b>8倍</b>！（表面積は 2² = 4倍、体積は 2³ = 8倍。）'
  },
  {
    id: 'gd-27', cat: 'solid3d', topic: '水槽の水の高さ（体積の応用）',
    svg: `<svg viewBox="0 0 210 140" width="210" height="140" class="gsvg">
      <rect x="35" y="30" width="120" height="85" fill="#fff" stroke="#111" stroke-width="2"/>
      <rect x="35" y="65" width="120" height="50" fill="#cde4f7" stroke="#1f3a5f" stroke-width="1.5"/>
      <text x="86" y="131" font-size="12">10 cm</text>
      <text x="162" y="95" font-size="12" font-style="italic">h = ?</text>
      <text x="58" y="95" font-size="11" fill="#1f3a5f">Volume = 300 cm³</text>
    </svg>`,
    prompt: 'A rectangular tank has a base measuring 10 cm by 5 cm. If 300 cm³ of water is poured into the tank, what is the depth <i>h</i> of the water?',
    choices: ['3 cm', '5 cm', '6 cm', '8 cm', '12 cm'],
    ans: 'C',
    expl: '底面積＝10 × 5 = 50 cm²。体積＝底面積×高さなので 50<i>h</i> = 300 → <i>h</i> = <b>6 cm</b>。'
  },

  /* ===== 8. POLYGONS & SIMILAR FIGURES ===== */
  {
    id: 'gd-28', cat: 'similar', topic: '正五角形の内角（Polygon Angles）',
    svg: `<svg viewBox="0 0 180 155" width="180" height="155" class="gsvg">
      <polygon points="90,20 150,64 127,134 53,134 30,64" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <text x="82" y="47" font-size="13" font-style="italic" font-weight="700">x°</text>
    </svg>`,
    prompt: 'What is the measure of ONE interior angle of a regular pentagon (5 equal sides and 5 equal angles)?',
    choices: ['72°', '90°', '108°', '120°', '540°'],
    ans: 'C',
    expl: '<i>n</i>角形の内角の和＝180(<i>n</i> − 2)°。五角形は 180 × (5 − 2) = 540°。正五角形の1つの内角は 540 ÷ 5 = <b>108°</b>。'
  },
  {
    id: 'gd-29', cat: 'similar', topic: '相似な三角形（Similar Triangles）',
    svg: `<svg viewBox="0 0 250 140" width="250" height="140" class="gsvg">
      <polygon points="25,115 95,115 25,55" fill="#f6f8fb" stroke="#111" stroke-width="2"/>
      <text x="12" y="90" font-size="12">6</text>
      <text x="55" y="131" font-size="12">8</text>
      <polygon points="130,115 235,115 130,25" fill="#e8eef5" stroke="#111" stroke-width="2"/>
      <text x="115" y="75" font-size="12">9</text>
      <text x="178" y="131" font-size="12" font-style="italic" font-weight="700">x</text>
    </svg>`,
    prompt: 'The two right triangles shown above are similar. What is the value of <i>x</i>?',
    choices: ['10', '11', '12', '13.5', '14'],
    ans: 'C',
    expl: '相似比は 6 : 9 = 2 : 3。よって 8 : <i>x</i> = 2 : 3 → 2<i>x</i> = 24 → <i>x</i> = <b>12</b>。'
  },
  {
    id: 'gd-30', cat: 'similar', topic: '平行線と相似（ピラミッド型）',
    svg: `<svg viewBox="0 0 230 150" width="230" height="150" class="gsvg">
      <polygon points="115,20 40,130 190,130" fill="none" stroke="#111" stroke-width="2"/>
      <line x1="70" y1="86" x2="160" y2="86" stroke="#1f3a5f" stroke-width="2"/>
      <text x="72" y="55" font-size="12">6</text>
      <text x="42" y="110" font-size="12">4</text>
      <text x="108" y="80" font-size="12" fill="#1f3a5f">9</text>
      <text x="108" y="145" font-size="12" font-style="italic" font-weight="700">b</text>
    </svg>`,
    prompt: 'In the triangle above, the horizontal segment of length 9 is parallel to the base of length <i>b</i>. What is the value of <i>b</i>?',
    choices: ['12', '13', '15', '16', '18'],
    ans: 'C',
    expl: '上の小三角形と全体の大三角形は相似！左辺の長さは小＝6、大＝6 + 4 = 10（4だけを使わないよう注意！）。よって 6 : 10 = 9 : <i>b</i> → 6<i>b</i> = 90 → <i>b</i> = <b>15</b>。'
  }
];

/* ===== READING STRATEGY & TRAP-ELIMINATION DRILLS (5 min / passage) ===== */
window.READING_DRILLS = [
  {
    id: 'rd-1',
    title: 'Drill 1: Natural Science — The Silent Partnership of Coral Reefs',
    genre: 'Natural Science（得意にしやすい・最初に解くべきジャンル）',
    targetMin: 5,
    lines: [
      'Although coral reefs cover less than one percent of the ocean floor, they',
      'support roughly a quarter of all known marine species. At the heart of this',
      'biodiversity lies a microscopic partnership. Coral polyps—tiny animals related',
      'to jellyfish—house single-celled algae called zooxanthellae inside their tissues.',
      'Through photosynthesis, the algae supply up to ninety percent of the energy',
      'the coral needs to grow and build limestone skeletons. In return, the coral',
      'provides the algae with shelter and chemical nutrients.',
      '  This delicate alliance, however, operates within a remarkably narrow',
      'temperature band. When ocean waters warm by even one or two degrees Celsius',
      'above seasonal averages for several weeks, the stressed polyps expel their',
      'symbiotic algae. Without the pigments of the zooxanthellae, the coral turns',
      'stark white—a phenomenon known as bleaching. Bleached coral is not',
      'immediately dead; if temperatures drop quickly enough, the algae can return.',
      'Yet prolonged heat leaves the polyps starving and vulnerable to disease.',
      '  Encouragingly, marine biologists have recently discovered pockets of',
      'heat-tolerant corals thriving in naturally warm lagoons. By studying how',
      'these resilient colonies regulate stress, scientists hope to assist reef',
      'recovery—though researchers caution that local restoration alone cannot',
      'substitute for global reductions in ocean warming.'
    ],
    questions: [
      {
        prompt: 'The primary purpose of the passage is to',
        choices: [
          'prove that all coral reefs will disappear within the next decade',
          'explain how coral symbiosis works, why bleaching occurs, and what limits recovery',
          'compare jellyfish anatomy with that of single-celled marine algae',
          'criticize marine biologists for ignoring global climate policy',
          'describe the chemical composition of underwater limestone caves'
        ],
        ans: 'B',
        expl: '第1段落＝サンゴと藻類の共生、第2段落＝白化現象の原因、第3段落＝回復研究と限界。<b>ひっかけ分析</b>：(A) "all" の極端な表現（Extreme wording）、(D) 本文は科学者を批判していない（論調のすり替え）。'
      },
      {
        prompt: 'According to the passage, why do bleached corals turn white (lines 11–12)?',
        choices: [
          'They absorb excess limestone from warming ocean currents.',
          'They have already died and decomposed completely.',
          'They expel the algae whose pigments give coral its color.',
          'Marine diseases strip away their outer skeletons.',
          'Sunlight stops reaching the ocean floor during summer.'
        ],
        ans: 'C',
        expl: '10–12行目に「ポリプが共生藻類を追い出し、藻類の色素（pigments）が失われることで白くなる」と明記。<b>ひっかけ分析</b>：(B) 12–13行目で "not immediately dead" と明確に否定されている！'
      },
      {
        prompt: 'The author mentions "pockets of heat-tolerant corals" (lines 15–16) primarily to',
        choices: [
          'demonstrate that ocean warming is no longer a threat to reefs',
          'introduce a promising area of research while noting its limits',
          'argue that all corals should be moved into shallow lagoons',
          'contradict earlier claims about coral photosynthesis',
          'suggest that zooxanthellae are unnecessary for reef survival'
        ],
        ans: 'B',
        expl: '15行目の "Encouragingly" と18行目の "though researchers caution..." に注目。希望ある研究を紹介しつつ限界も述べるバランスの取れた展開。<b>ひっかけ分析</b>：(A)(C) は極端な結論の飛躍。'
      },
      {
        prompt: 'Which of the following is NOT supported by the passage?',
        choices: [
          'Coral reefs host a disproportionately large share of marine life.',
          'Zooxanthellae receive nutrients and protection from coral polyps.',
          'Bleached corals can sometimes recover if water cools soon enough.',
          'Local reef restoration by itself can fully solve the problem of warming oceans.',
          'Coral polyps are biologically related to jellyfish.'
        ],
        ans: 'D',
        expl: 'NOT / EXCEPT 問題！18–19行目で「局所的な回復策だけでは地球規模の温暖化対策の代わりにならない（cannot substitute）」と明言しているため、(D) は本文と真っ向から矛盾します。'
      }
    ]
  },
  {
    id: 'rd-2',
    title: 'Drill 2: Classic Fiction — The Watchmaker’s Apprentice',
    genre: 'Literary Fiction（推論・心情・語彙の文脈推測）',
    targetMin: 5,
    lines: [
      'For three winters, Julian had swept brass shavings from Master Kell’s',
      'workbench without once being allowed to touch a mainspring. Master Kell',
      'rarely spoke above a murmur, yet his silence was not unkind; it was the',
      'absorbed hush of a man listening to gears smaller than poppy seeds.',
      '  On a sleet-driven Tuesday, however, Kell set a tarnished pocket watch',
      'before Julian. "The balance wheel hesitates," the old man said, pushing',
      'a brass loupe across the oak table. "Tell me what you hear, not what you',
      'expect to see."',
      '  Julian’s fingers trembled as he opened the hinged back. At first the',
      'mechanism seemed a hopeless tangle of gold teeth and ruby bearings. Then,',
      'remembering Kell’s habit of patience, he slowed his breath and watched',
      'the hairspring coil and uncoil. A hair-thin speck of dried oil clung to',
      'the pivot, catching the wheel on every third beat.',
      '  When Julian pointed it out with a sharpened pegwood stick, Master Kell',
      'did not praise him extravagantly. He merely nodded once and slid a set',
      'of fine tweezers beside Julian’s elbow—an unspoken promotion far heavier',
      'with meaning than any speech.'
    ],
    questions: [
      {
        prompt: 'In lines 3–4, Master Kell’s silence is described as "absorbed hush" to emphasize that he is',
        choices: [
          'angry at Julian for sweeping too slowly',
          'deeply focused on his delicate craftsmanship',
          'unable to hear Julian’s questions clearly',
          'reluctant to share trade secrets with outsiders',
          'bored by repairing ordinary pocket watches'
        ],
        ans: 'B',
        expl: '3行目 "his silence was not unkind; it was the absorbed hush of a man listening to gears..." より、繊細な時計修理に深く集中している様子。<b>ひっかけ分析</b>：(A)(D)(E) は本文にないネガティブ感情の勝手な推測。'
      },
      {
        prompt: 'Why did Julian succeed in finding the problem with the pocket watch?',
        choices: [
          'He replaced the entire mainspring with a new brass part.',
          'He calmed himself and observed the mechanism patiently.',
          'Master Kell pointed directly to the dried oil on the pivot.',
          'He had secretly practiced on the same watch the night before.',
          'He shook the watch until the balance wheel moved freely.'
        ],
        ans: 'B',
        expl: '11行目 "remembering Kell’s habit of patience, he slowed his breath and watched..."。落ち着いてじっくり観察したことが成功の鍵。'
      },
      {
        prompt: 'What is implied by Master Kell’s action in the final paragraph (lines 14–17)?',
        choices: [
          'He believes Julian is still unprepared to repair watches.',
          'He prefers giving long formal speeches to apprentices.',
          'He silently recognizes that Julian is ready for real repair work.',
          'He intends to retire and sell the workshop the next morning.',
          'He is disappointed that Julian used a pegwood stick.'
        ],
        ans: 'C',
        expl: '15–17行目：ピンセットを差し出す行為を "an unspoken promotion（言葉なき昇進）" と表現しており、実務を任せる承認を意味します。'
      },
      {
        prompt: 'In line 15, the word "extravagantly" most nearly means',
        choices: ['quietly', 'lavishly', 'angrily', 'rarely', 'carelessly'],
        ans: 'B',
        expl: 'extravagantly＝大げさに・惜しみなく（lavishly）。"did not praise him extravagantly. He merely nodded once" の対比から推測できます！'
      }
    ]
  },
  {
    id: 'rd-3',
    title: 'Drill 3: Poetry — Night Train Across the Plain',
    genre: 'Poetry（本番では最後に回すジャンル！比喩・ムードだけ確実に拾う）',
    targetMin: 5,
    lines: [
      'A silver needle stitches through the dark,',
      'Across a quilt of frost and sleeping wheat,',
      'While window-squares spill amber, brief and warm,',
      'On fence posts racing backward in retreat.',
      '',
      'Inside the carriage, strangers lean on glass,',
      'Each face half-mirrored in the rushing night,',
      'Suspended between towns they left behind',
      'And mornings not yet risen into sight.',
      '',
      'The whistle calls—a solitary thread',
      'That loosens, drifts, and vanishes in air—',
      'Yet steady rails beneath the quiet floor',
      'Still carry every sleeper safely there.'
    ],
    questions: [
      {
        prompt: 'In the first stanza (lines 1–4), the train is compared to a',
        choices: [
          'frozen river winding through a valley',
          'silver needle sewing across a quilt',
          'lantern hanging beside a wooden fence',
          'flock of birds flying toward morning',
          'storm cloud gathering over wheat fields'
        ],
        ans: 'B',
        expl: '1–2行目 "A silver needle stitches through the dark, / Across a quilt of frost and sleeping wheat"。夜行列車を「暗いキルト（霜と麦畑）を縫う銀の針」に喩えています。'
      },
      {
        prompt: 'Lines 7–8 ("Suspended between towns... / And mornings not yet risen") suggest that the passengers feel',
        choices: [
          'panicked that the train has lost its way',
          'caught in a quiet, in-between moment of transition',
          'annoyed by the bright lights inside the carriage',
          'eager to return immediately to their old homes',
          'exhausted from walking across the wheat fields'
        ],
        ans: 'B',
        expl: '去ってきた街とまだ来ない朝の「間に宙づりになっている（Suspended between）」＝静かな移行期・中間状態の感覚。'
      },
      {
        prompt: 'The overall mood of the poem is best described as',
        choices: [
          'bitter and resentful',
          'chaotic and frantic',
          'reflective and quietly reassuring',
          'humorous and playful',
          'suspenseful and terrifying'
        ],
        ans: 'C',
        expl: '静かな内省（reflective）と、最終2行 "steady rails... Still carry every sleeper safely there" の穏やかな安心感（quietly reassuring）。極端な感情語（bitter, frantic, terrifying）は即消去！'
      },
      {
        prompt: 'In line 10, the word "solitary" most nearly means',
        choices: ['deafening', 'lonely', 'cheerful', 'continuous', 'metallic'],
        ans: 'B',
        expl: 'solitary＝単独の・孤独な（lonely）。語根 sol-（1つ、solo と同じ）から推測できます！'
      }
    ]
  },
  {
    id: 'rd-4',
    title: 'Drill 4: History — The Paradox of the Silk Road',
    genre: 'History / Essay（ひっかけ消去・筆者の主張を正確に掴む）',
    targetMin: 5,
    lines: [
      'Popular imagination often pictures the Silk Road as a single paved highway',
      'along which caravans marched directly from Chang’an to Rome. Historians,',
      'however, emphasize that the name—coined only in the nineteenth century—',
      'describes a shifting web of desert tracks, mountain passes, and oasis towns.',
      'Very few merchants ever traveled its entire length. Instead, goods passed',
      'through chains of regional intermediaries, each trading silk, glass, spices,',
      'or paper across a familiar stretch before turning homeward.',
      '  Equally misleading is the assumption that luxury commodities were the',
      'network’s most lasting legacy. Far more transformative were the ideas and',
      'technologies carried alongside the bales of cloth: papermaking techniques',
      'from China, astronomical tables from Persia, and mathematical notation from',
      'India. Even diseases and agricultural crops migrated along the same routes,',
      'reshaping distant societies in ways no merchant could have foreseen.'
    ],
    questions: [
      {
        prompt: 'The author’s primary purpose in the passage is to',
        choices: [
          'argue that Roman merchants invented the Silk Road in the nineteenth century',
          'correct common misconceptions about how the Silk Road functioned and what it transmitted',
          'list every luxury product sold in Chang’an during antiquity',
          'prove that maritime trade was always superior to overland caravans',
          'trace the exact biography of a single Silk Road traveler'
        ],
        ans: 'B',
        expl: '第1段落 "Popular imagination... however"、第2段落 "Equally misleading..." という構成から「よくある誤解を正す」ことが主目的。<b>ひっかけ分析</b>：(A) 19世紀に命名されたのであり、ローマ人が発明したわけではない（事実のすり替え）。'
      },
      {
        prompt: 'According to the passage, how did most goods travel across the Silk Road?',
        choices: [
          'By a single caravan traveling nonstop from China to Rome',
          'Through relays of regional merchants covering shorter segments',
          'Exclusively by ships sailing around southern India',
          'Under the direct command of a unified global empire',
          'Only during the nineteenth century after highways were paved'
        ],
        ans: 'B',
        expl: '5–7行目 "goods passed through chains of regional intermediaries, each trading... across a familiar stretch"。地域の中継商人のリレー方式。'
      },
      {
        prompt: 'Which of the following does the author consider MORE transformative than luxury goods?',
        choices: [
          'Paved highways built across mountain passes',
          'The nineteenth-century naming of the trade route',
          'Ideas, technologies, crops, and knowledge exchanged across regions',
          'Gold coins minted in oasis towns',
          'Direct diplomatic treaties between Chang’an and Rome'
        ],
        ans: 'C',
        expl: '9–12行目 "Far more transformative were the ideas and technologies... papermaking... astronomical tables... mathematical notation... agricultural crops"。'
      },
      {
        prompt: 'All of the following are mentioned as things exchanged along the Silk Road EXCEPT',
        choices: [
          'papermaking techniques',
          'mathematical notation',
          'agricultural crops',
          'printing presses from Europe',
          'astronomical tables'
        ],
        ans: 'D',
        expl: '本文に書かれているのは papermaking (10行), astronomical tables (11行), mathematical notation (11行), agricultural crops (12行)。(D) のヨーロッパの印刷機は本文外（Outside text）！'
      }
    ]
  }
];

/* ===== GUESSING-PENALTY (-0.25) STRATEGY TRAINER ===== */
window.SKIP_DRILLS = [
  {
    id: 'sk-1', section: 'Verbal (Q28 / 30 — 後半の超難語)',
    prompt: 'PERSPICACIOUS — 単語の意味が全く見当つかず、選択肢 A〜E のうち1つも確実に消去できない。',
    eliminated: 0,
    correctAction: 'skip',
    expl: '<b>スキップ（無回答）が正解！</b> 0択消去（5択勘）の期待値は (+1)×1/5 + (−0.25)×4/5 = <b>0</b> ですが、本番の迷い時間のロスとリスクを考えると、0〜1択しか消せない難問は迷わずスキップするのが SSAT Upper Level の鉄則です。'
  },
  {
    id: 'sk-2', section: 'Verbal (Q14 / 30 — 前半〜中盤)',
    prompt: 'BENEVOLENT — 「ben = 良い」という語根からポジティブな意味だと分かった！ネガティブな選択肢 A, C, E（3つ）を ✕ で消去できた。残りは B と D の2択。',
    eliminated: 3,
    correctAction: 'guess',
    expl: '<b>解答（推測）が正解！</b> 3択消去して2択に絞れた場合、期待値は (+1)×1/2 + (−0.25)×1/2 = <b>+0.375点</b>！積極的に答えるほどスコアが伸びます。'
  },
  {
    id: 'sk-3', section: 'Reading (Q34 / 40 — Poetry)',
    prompt: '詩のニュアンス問題。極端な表現（"always" "terrifying"）を含む選択肢 A と D（2つ）は確実に消去できた。残りは B, C, E の3択。',
    eliminated: 2,
    correctAction: 'guess',
    expl: '<b>解答（推測）が正解！</b> 2択以上消去できれば3択になり、期待値は (+1)×1/3 + (−0.25)×2/3 = <b>+0.167点（プラス）</b>！2択消去が「答える／スキップ」の境界線です。'
  },
  {
    id: 'sk-4', section: 'Verbal Analogies (Q57 / 60 — 最終盤)',
    prompt: 'OBSEQUIOUS is to SYCOPHANT as ... 2語とも意味が曖昧で、選択肢のうち1つだけ明らかに違うと消去できたが、残り4択は全く判断がつかない。',
    eliminated: 1,
    correctAction: 'skip',
    expl: '<b>スキップ（無回答）が正解！</b> 1択だけ消去（残り4択）の期待値はわずか +0.0625 で、実際には「消したつもりの1択が実は正解」という罠でマイナスになりやすいゾーン。Gemini分析の方針通り「0〜1択消去はスキップ」を徹底しましょう！'
  },
  {
    id: 'sk-5', section: 'Quantitative (Q22 / 25 — Geometry)',
    prompt: '斜線部の面積問題。全体の正方形が 100 なので、100より大きい選択肢 D, E と、πが含まれていない選択肢 A（計3つ）を消去できた。残り B と C で迷っている。',
    eliminated: 3,
    correctAction: 'guess',
    expl: '<b>解答（推測）が正解！</b> 見積もり（Estimation）で3択消去できたのは素晴らしい戦略！残り2択なら期待値 +0.375 なので迷わず解答して次へ進みましょう。'
  },
  {
    id: 'sk-6', section: 'Reading (Q19 / 40 — 残り時間が少ない)',
    prompt: '残り3分であと1パッセージ（5問）残っている。まだ読んでいないパッセージの1問を、本文を読まずに勘でマークしようとしている。',
    eliminated: 0,
    correctAction: 'skip',
    expl: '<b>スキップ（無回答）が正解！</b> ランダムな塗り絵は −0.25 ペナルティの最大の餌食です。残り3分あるなら、5問全部を勘で塗るのではなく、行番号指定の語彙問題や短い事実確認問題だけ1〜2問を確実に取って残りは空欄にするのが高得点者の戦略です！'
  },
  {
    id: 'sk-7', section: 'Verbal Synonyms (Q11 / 30)',
    prompt: 'MALICIOUS — 「mal = 悪い」からマイナス語と判断。プラスの意味の A, B（2つ）を消去できた。残りのマイナス語 C, D, E の中から選ぶ。',
    eliminated: 2,
    correctAction: 'guess',
    expl: '<b>解答（推測）が正解！</b> 接頭辞・語根の知識で2択以上消去できれば期待値はプラス（+0.167）。語根ドリルで「プラス／マイナス判定」を鍛えると、知らない単語でも確実に2択以上消せるようになります！'
  },
  {
    id: 'sk-8', section: 'Quantitative (Q25 / 25 — 難問)',
    prompt: '見たことのない複雑な確率の文章題。残り時間は1分。式が立たず、どの選択肢もそれっぽく見えて1つも消去できない。',
    eliminated: 0,
    correctAction: 'skip',
    expl: '<b>スキップ（無回答）が正解！</b> 0択消去で無理にマークするより、その1分を使って「🚩見直しマーク」を付けた他の計算問題（確実に+1取れる問題）の検算に使う方が圧倒的にスコアが上がります。'
  }
];


/* =====================================================================
 *  ALGEBRA DRILLS (24 EMA Upper Level Questions — 6 Core Categories)
 * ===================================================================== */
window.ALGEBRA_CATS = [
  { id: 'linear',  name: 'Linear Equations & Inequalities', ja: '一次方程式・不等式', tip: '負の数で両辺を割るときは不等号の向きが逆転！分数方程式は最小公倍数を掛けて一気に整数化。' },
  { id: 'slope',   name: 'Slope, Graphs & Linear Functions', ja: '傾き・グラフ・直線', tip: '一般形 Ax + By = C は必ず y = mx + b に直して傾き m と切片 b を読む。平行＝傾き同じ、垂直＝積が −1。' },
  { id: 'word',    name: 'Word Problems & Proportions',     ja: '文章→数式変換・割合・比', tip: '「A less than B」は B − A（順番が逆！）、「twice the square of x」は 2x²。英語表現を正確に式にする。' },
  { id: 'quad',    name: 'Factoring & Quadratics',          ja: '因数分解・二次方程式', tip: 'x² − y² = (x+y)(x−y) と (x±a)² の展開・因数分解は超頻出！解の和や積を問う問題にも注意。' },
  { id: 'func',    name: 'Functions, Exponents & Radicals', ja: '関数・指数法則・平方根', tip: '負の数の2乗はプラス：(−3)² = 9。指数法則 aᵐ·aⁿ = aᵐ⁺ⁿ、(aᵐ)ⁿ = aᵐⁿ を使いこなそう。' },
  { id: 'systems', name: 'Systems & Algebraic Manipulation',ja: '連立方程式・文字式変形', tip: 'x と y を別々に求めなくても、2式をそのまま足す・引くだけで答え（例：x + y）が一瞬で出ることが多い！' }
];

window.ALGEBRA_DRILLS = [
  /* 1. Linear Equations & Inequalities */
  {
    id: 'ad-1', cat: 'linear', topic: '一次方程式（カッコ展開）',
    prompt: 'If 3(2<i>x</i> − 5) = 4<i>x</i> + 7, what is the value of <i>x</i>?',
    choices: ['4', '8', '11', '12', '22'],
    ans: 'C',
    expl: '左辺を展開：6<i>x</i> − 15 = 4<i>x</i> + 7 → 2<i>x</i> = 22 → <i>x</i> = <b>11</b>。'
  },
  {
    id: 'ad-2', cat: 'linear', topic: '分数を含む一次方程式',
    prompt: 'If {{frac:<i>x</i>|3}} + {{frac:<i>x</i>|4}} = 14, what is the value of <i>x</i>?',
    choices: ['12', '18', '21', '24', '28'],
    ans: 'D',
    expl: '両辺に 12 を掛ける：4<i>x</i> + 3<i>x</i> = 168 → 7<i>x</i> = 168 → <i>x</i> = <b>24</b>。'
  },
  {
    id: 'ad-3', cat: 'linear', topic: '一次不等式（負の数で割る）',
    prompt: 'If 9 − 3<i>x</i> ≥ 24, what is the GREATEST possible value of <i>x</i>?',
    choices: ['−11', '−5', '5', '11', '15'],
    ans: 'B',
    expl: '−3<i>x</i> ≥ 15 → 両辺を −3 で割ると不等号が逆転！<i>x</i> ≤ −5。よって最大の値は <b>−5</b>。'
  },
  {
    id: 'ad-4', cat: 'linear', topic: '絶対値の方程式',
    prompt: 'What is the product of the two solutions to |3<i>x</i> − 6| = 12?',
    choices: ['−12', '−6', '6', '12', '18'],
    ans: 'A',
    expl: '3<i>x</i> − 6 = 12 → <i>x</i> = 6、3<i>x</i> − 6 = −12 → <i>x</i> = −2。積は 6 × (−2) = <b>−12</b>。'
  },

  /* 2. Slope, Graphs & Linear Functions */
  {
    id: 'ad-5', cat: 'slope', topic: '一般形から傾き（Slope）を求める',
    svg: `<svg viewBox="0 0 195 140" width="195" height="140" class="gsvg">
      <line x1="15" y1="65" x2="180" y2="65" stroke="#111" stroke-width="1.5"/>
      <line x1="65" y1="15" x2="65" y2="130" stroke="#111" stroke-width="1.5"/>
      <line x1="35" y1="128" x2="155" y2="28" stroke="#1f3a5f" stroke-width="2.2"/>
      <text x="108" y="38" font-size="12" font-style="italic">5x − 4y = 20</text>
      <text x="172" y="60" font-size="11" font-style="italic">x</text>
      <text x="70" y="24" font-size="11" font-style="italic">y</text>
    </svg>`,
    prompt: 'What is the slope of the line whose equation is 5<i>x</i> − 4<i>y</i> = 20?',
    choices: ['−{{frac:5|4}}', '−{{frac:4|5}}', '{{frac:4|5}}', '{{frac:5|4}}', '5'],
    ans: 'D',
    expl: '−4<i>y</i> = −5<i>x</i> + 20 → <i>y</i> = {{frac:5|4}}<i>x</i> − 5。傾き <i>m</i> = <b>{{frac:5|4}}</b>。'
  },
  {
    id: 'ad-6', cat: 'slope', topic: 'グラフから直線の方程式を読む',
    svg: `<svg viewBox="0 0 195 150" width="195" height="150" class="gsvg">
      <line x1="15" y1="100" x2="180" y2="100" stroke="#111" stroke-width="1.5"/>
      <line x1="65" y1="15" x2="65" y2="140" stroke="#111" stroke-width="1.5"/>
      <line x1="25" y1="50" x2="165" y2="120" stroke="#1f3a5f" stroke-width="2.2"/>
      <circle cx="65" cy="70" r="3.5" fill="#d93025"/>
      <circle cx="125" cy="100" r="3.5" fill="#d93025"/>
      <text x="30" y="64" font-size="11">(0, 3)</text>
      <text x="122" y="116" font-size="11">(6, 0)</text>
    </svg>`,
    prompt: 'A line in the <i>xy</i>-plane passes through (0, 3) and (6, 0). Which of the following is the equation of this line?',
    choices: ['<i>y</i> = −{{frac:1|2}}<i>x</i> + 3', '<i>y</i> = {{frac:1|2}}<i>x</i> + 3', '<i>y</i> = −2<i>x</i> + 3', '<i>y</i> = 2<i>x</i> − 6', '<i>y</i> = −{{frac:1|2}}<i>x</i> + 6'],
    ans: 'A',
    expl: '<i>y</i>切片は 3。傾き <i>m</i> = (0 − 3)/(6 − 0) = −{{frac:3|6}} = −{{frac:1|2}}。よって <b><i>y</i> = −{{frac:1|2}}<i>x</i> + 3</b>。'
  },
  {
    id: 'ad-7', cat: 'slope', topic: '平行な直線（Parallel Lines）',
    prompt: 'Line <i>p</i> is parallel to <i>y</i> = 3<i>x</i> − 4 and passes through the point (2, 11). What is the <i>y</i>-intercept of line <i>p</i>?',
    choices: ['−4', '3', '5', '7', '17'],
    ans: 'C',
    expl: '平行なので傾きは同じ 3 → <i>y</i> = 3<i>x</i> + <i>b</i>。(2, 11) を代入：11 = 3(2) + <i>b</i> → <i>b</i> = <b>5</b>。'
  },
  {
    id: 'ad-8', cat: 'slope', topic: '垂直な直線の傾き（Perpendicular）',
    prompt: 'Line <i>k</i> has a slope of {{frac:2|3}}. What is the slope of a line that is PERPENDICULAR to line <i>k</i>?',
    choices: ['−{{frac:3|2}}', '−{{frac:2|3}}', '{{frac:2|3}}', '{{frac:3|2}}', '−1'],
    ans: 'A',
    expl: '垂直（perpendicular）な直線の傾きは「負の逆数（negative reciprocal）」：{{frac:2|3}} → <b>−{{frac:3|2}}</b>。'
  },

  /* 3. Word Problems & Proportions */
  {
    id: 'ad-9', cat: 'word', topic: '英語文章→方程式の変換',
    prompt: 'Four less than twice the square of a positive integer <i>x</i> is 124. What is the value of <i>x</i>?',
    choices: ['6', '7', '8', '9', '16'],
    ans: 'C',
    expl: '「twice the square of <i>x</i>」＝2<i>x</i>²、「Four less than 〜」＝2<i>x</i>² − 4。よって 2<i>x</i>² − 4 = 124 → 2<i>x</i>² = 128 → <i>x</i>² = 64 → <i>x</i> = <b>8</b>。（EMAミニテスト準拠！）'
  },
  {
    id: 'ad-10', cat: 'word', topic: '連続する整数の文章題',
    prompt: 'The sum of three consecutive even integers is 78. What is the LARGEST of the three integers?',
    choices: ['24', '26', '28', '30', '32'],
    ans: 'C',
    expl: '真ん中の偶数を <i>n</i> とすると (<i>n</i>−2) + <i>n</i> + (<i>n</i>+2) = 3<i>n</i> = 78 → <i>n</i> = 26。最大の数は 26 + 2 = <b>28</b>。'
  },
  {
    id: 'ad-11', cat: 'word', topic: '比例式（Proportional Reasoning）',
    prompt: 'A recipe that serves 6 people calls for {{frac:3|4}} cup of sugar. How many cups of sugar are needed to serve 16 people?',
    choices: ['1{{frac:1|2}}', '2', '2{{frac:1|4}}', '2{{frac:1|2}}', '3'],
    ans: 'B',
    expl: '人数は {{frac:16|6}} = {{frac:8|3}}倍。砂糖＝{{frac:3|4}} × {{frac:8|3}} = {{frac:8|4}} = <b>2</b> cups。'
  },
  {
    id: 'ad-12', cat: 'word', topic: '割引前の元の価格（逆算パーセント）',
    prompt: 'After a 20% discount, a coat sells for $96. What was the ORIGINAL price of the coat before the discount?',
    choices: ['$112', '$115.20', '$116', '$120', '$125'],
    ans: 'D',
    expl: '元の価格を <i>P</i> とすると 0.80<i>P</i> = 96 → <i>P</i> = 96 ÷ 0.8 = <b>$120</b>。（96 × 1.20 = $115.20 と誤答しやすいので注意！）'
  },

  /* 4. Factoring & Quadratics */
  {
    id: 'ad-13', cat: 'quad', topic: '差の平方（Difference of Squares）',
    prompt: 'If <i>a</i> + <i>b</i> = 11 and <i>a</i> − <i>b</i> = 4, what is the value of <i>a</i><sup>2</sup> − <i>b</i><sup>2</sup>?',
    choices: ['15', '28', '44', '105', '121'],
    ans: 'C',
    expl: '<i>a</i>² − <i>b</i>² = (<i>a</i> + <i>b</i>)(<i>a</i> − <i>b</i>) = 11 × 4 = <b>44</b>。'
  },
  {
    id: 'ad-14', cat: 'quad', topic: '二次方程式の解',
    prompt: 'What is the positive solution to the equation <i>x</i><sup>2</sup> − 2<i>x</i> − 15 = 0?',
    choices: ['2', '3', '5', '6', '15'],
    ans: 'C',
    expl: '因数分解すると (<i>x</i> − 5)(<i>x</i> + 3) = 0 → <i>x</i> = 5, −3。正の解は <b>5</b>。'
  },
  {
    id: 'ad-15', cat: 'quad', topic: '完全平方の展開',
    prompt: 'If (<i>x</i> + <i>y</i>)<sup>2</sup> = 64 and <i>xy</i> = 12, what is the value of <i>x</i><sup>2</sup> + <i>y</i><sup>2</sup>?',
    choices: ['24', '40', '52', '76', '88'],
    ans: 'B',
    expl: '(<i>x</i> + <i>y</i>)² = <i>x</i>² + 2<i>xy</i> + <i>y</i>² = 64。2<i>xy</i> = 24 を引くと <i>x</i>² + <i>y</i>² = 64 − 24 = <b>40</b>。'
  },
  {
    id: 'ad-16', cat: 'quad', topic: '文字式の最大公約数（Monomial GCF）',
    prompt: 'What is the greatest common factor of 16<i>x</i><sup>4</sup><i>y</i><sup>3</sup> and 12<i>x</i><sup>2</sup><i>y</i><sup>7</sup>?',
    choices: ['4<i>x</i><sup>2</sup><i>y</i><sup>3</sup>', '4<i>x</i><sup>4</sup><i>y</i><sup>7</sup>', '8<i>x</i><sup>2</sup><i>y</i><sup>3</sup>', '48<i>x</i><sup>4</sup><i>y</i><sup>7</sup>', '4<i>xy</i>'],
    ans: 'A',
    expl: '16 と 12 の最大公約数は 4、指数は小さい方を採用（<i>x</i>² と <i>y</i>³）→ <b>4<i>x</i>²<i>y</i>³</b>。（EMA公式ミニテスト超定番！）'
  },

  /* 5. Functions, Exponents & Radicals */
  {
    id: 'ad-17', cat: 'func', topic: '関数の値（負の数の代入）',
    prompt: 'If <i>g</i>(<i>x</i>) = 3<i>x</i><sup>2</sup> − 4<i>x</i> + 5, what is the value of <i>g</i>(−2)?',
    choices: ['9', '17', '21', '25', '29'],
    ans: 'D',
    expl: '<i>g</i>(−2) = 3(−2)² − 4(−2) + 5 = 3(4) + 8 + 5 = 12 + 8 + 5 = <b>25</b>。'
  },
  {
    id: 'ad-18', cat: 'func', topic: '合成関数（Composite Function）',
    prompt: 'If <i>f</i>(<i>x</i>) = 2<i>x</i> + 1 and <i>g</i>(<i>x</i>) = <i>x</i><sup>2</sup> − 3, what is the value of <i>f</i>(<i>g</i>(3))?',
    choices: ['6', '13', '19', '46', '49'],
    ans: 'B',
    expl: '内側から計算！<i>g</i>(3) = 3² − 3 = 6。次に <i>f</i>(6) = 2(6) + 1 = <b>13</b>。'
  },
  {
    id: 'ad-19', cat: 'func', topic: '指数方程式（底を揃える）',
    prompt: 'If 9<sup><i>n</i></sup> = 27<sup>4</sup>, what is the value of <i>n</i>?',
    choices: ['4', '6', '8', '9', '12'],
    ans: 'B',
    expl: '底を 3 に揃える：(3²)<sup><i>n</i></sup> = (3³)⁴ → 3<sup>2<i>n</i></sup> = 3¹² → 2<i>n</i> = 12 → <i>n</i> = <b>6</b>。'
  },
  {
    id: 'ad-20', cat: 'func', topic: '平方根の方程式',
    prompt: 'If √(2<i>x</i> + 7) = 5, what is the value of <i>x</i>?',
    choices: ['−1', '4', '9', '16', '18'],
    ans: 'C',
    expl: '両辺を2乗：2<i>x</i> + 7 = 25 → 2<i>x</i> = 18 → <i>x</i> = <b>9</b>。'
  },

  /* 6. Systems & Algebraic Manipulation */
  {
    id: 'ad-21', cat: 'systems', topic: '連立方程式（和を一瞬で求める）',
    prompt: 'If 3<i>x</i> + 2<i>y</i> = 19 and 2<i>x</i> + 3<i>y</i> = 16, what is the value of <i>x</i> + <i>y</i>?',
    choices: ['5', '6', '7', '8', '9'],
    ans: 'C',
    expl: '2式をそのまま足すと 5<i>x</i> + 5<i>y</i> = 35 → 両辺を5で割って <i>x</i> + <i>y</i> = <b>7</b>！<i>x</i>, <i>y</i> を個別に解く必要なし！'
  },
  {
    id: 'ad-22', cat: 'systems', topic: '連立方程式の文章題',
    prompt: 'At a bakery, 2 muffins and 1 cookie cost $7, while 1 muffin and 3 cookies cost $11. How much does 1 muffin cost?',
    choices: ['$1', '$2', '$3', '$4', '$5'],
    ans: 'B',
    expl: '2<i>m</i> + <i>c</i> = 7 より <i>c</i> = 7 − 2<i>m</i>。2式目に代入：<i>m</i> + 3(7 − 2<i>m</i>) = 11 → 21 − 5<i>m</i> = 11 → 5<i>m</i> = 10 → <i>m</i> = <b>$2</b>。'
  },
  {
    id: 'ad-23', cat: 'systems', topic: '等式の変形（Solving for a Variable）',
    prompt: 'If <i>P</i> = 2<i>L</i> + 2<i>W</i>, which of the following expresses <i>W</i> in terms of <i>P</i> and <i>L</i>?',
    choices: ['<i>W</i> = <i>P</i> − 2<i>L</i>', '<i>W</i> = {{frac:<i>P</i> − 2<i>L</i>|2}}', '<i>W</i> = {{frac:<i>P</i>|2}} − 2<i>L</i>', '<i>W</i> = 2<i>P</i> − <i>L</i>', '<i>W</i> = {{frac:<i>P</i> + 2<i>L</i>|2}}'],
    ans: 'B',
    expl: '2<i>W</i> = <i>P</i> − 2<i>L</i> → 両辺を2で割って <i>W</i> = <b>{{frac:<i>P</i> − 2<i>L</i>|2}}</b>。'
  },
  {
    id: 'ad-24', cat: 'systems', topic: '分数式の約分（Rational Expression）',
    prompt: 'For <i>x</i> ≠ −4, which expression is equivalent to {{frac:<i>x</i><sup>2</sup> − 16|<i>x</i> + 4}}?',
    choices: ['<i>x</i> − 4', '<i>x</i> + 4', '<i>x</i> − 16', '<i>x</i><sup>2</sup> − 4', '4<i>x</i>'],
    ans: 'A',
    expl: '分子を因数分解：(<i>x</i> − 4)(<i>x</i> + 4) ÷ (<i>x</i> + 4) = <b><i>x</i> − 4</b>。'
  }
];
