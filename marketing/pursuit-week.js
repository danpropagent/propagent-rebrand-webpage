// Hero demo: a first draft makes a promise any team would make, and Propagent checks it. Then the work keeps
// changing, and it checks again every time. No video: the pages are typeset here and moved with CSS 3D.
// The whole picture is a pure function of time, draw(t), so it can be paused anywhere or shown finished.
// It lives in a shadow root, so its brief class names never meet the site's. Its styles are hero-demo/hero-demo.css.
(() => {
  const host = document.querySelector('.hero-demo-stage'), button = document.querySelector('.hero-demo-button');
  if (!host || !host.attachShadow || !('ResizeObserver' in window)) return;
  const base = '/hero-demo/', root = host.attachShadow({ mode: 'open' }), frame = document.createElement('div'), figure = document.createElement('div'), sheet = document.createElement('link');
  frame.className = 'frame'; figure.className = 'dm dq'; frame.style.visibility = 'hidden'; frame.append(figure);
  sheet.rel = 'stylesheet'; sheet.href = base + 'hero-demo.css'; root.append(sheet, frame);
  const reduce = matchMedia('(prefers-reduced-motion: reduce)');

  // ---------- the twelve pages ----------
  // two() prints one spot twice: as the first draft had it, and as it reads after. ch() does the same for words, and highlights them once they change.
  const two = (a, b, tag = 'span', cls = '') => `<${tag} class="ab ${cls}"><span class="a">${a}</span><span class="b">${b}</span></${tag}>`;
  const ch = (a, b) => two(a, `<mark>${b}</mark>`);
  const img = (n, cls = '') => `<img class="${cls}" src="${base}${n}.jpg" alt="" decoding="async">`;
  const head = (n, t) => `<p class="no">${n}</p><p class="ti">${t}</p>`;
  const foot = (n) => `<p class="ft"><span>Riverton Civic Library</span><span>${n}</span></p>`;
  const bar = (x, w, c = '') => `<i class="${c}" style="left:${x}%;width:${w}%"></i>`;
  const OAKS = [[67, 13, 4.2], [75, 19, 5], [68, 27, 4.6], [77, 32, 4.4], [69, 40, 5], [77, 46, 4.6], [68, 53, 4.4], [76, 60, 4.8]];
  const PLAN = `<svg class="plan site" viewBox="0 0 84 74"><rect width="84" height="74" fill="#ebe7f5"/>${Array.from({ length: 8 }, (_, i) => `<path d="M0 ${8 + i * 9}C22 ${2 + i * 10} 44 ${18 + i * 7} 84 ${6 + i * 9.5}" fill="none" stroke="#d5cee8" stroke-width=".4"/>`).join('')}
    <path d="M3 0h8v74H3z" fill="#cfc7e3"/><path d="M7 1v72" stroke="#fff" stroke-width=".6" stroke-dasharray="3 2.4"/><text class="st" transform="translate(16.200 70) rotate(-90)">Elm Street</text>
    ${OAKS.map(([x, y, r]) => `<circle cx="${x}" cy="${y}" r="${r}" fill="#86a882"/><circle cx="${x - r * .25}" cy="${y - r * .25}" r="${r * .6}" fill="#9dbb98"/>`).join('')}
    <rect class="p2" x="24" y="33" width="34" height="25" rx=".6"/><rect class="new" x="24" y="12" width="34" height="46" rx=".6"/>
    <path class="pipe" d="M49 27v10"/><g class="boil"><rect x="40.500" y="18.500" width="15" height="8.500" rx=".5"/><text x="48" y="24">Boilers</text></g>
    <g class="old"><rect x="27.500" y="36.500" width="27" height="18" rx=".4"/><text x="41" y="44.800">Old library</text><text class="op" x="41" y="50.300">stays open</text></g>
    <path class="wall" pathLength="1" d="M21 31.500H61"/>
    <g class="n1"><circle cx="24" cy="12" r="4"/><text x="24" y="13.900">1</text></g><g class="n2"><circle cx="24" cy="58" r="4"/><text x="24" y="59.900">2</text></g>
    <path class="west" pathLength="1" d="M8 45H24"/><path class="tip" d="M22.500 42 27 45l-4.500 3z"/>
    <path class="truck" pathLength="1" d="M41 0v8"/><path class="tip2" d="M38 7.500 41 12l3-4.500z"/><text class="lb1" x="45.500" y="6.800">Crews</text>
    <g class="heat2"><path d="M46 64v-9.500" /><rect x="39" y="63" width="14" height="6" rx=".8"/><text x="46" y="67.300">Heat</text></g></svg>`;
  const later = (a, b) => `<span class="t1">${a}</span><span class="t2">${b}</span>`;      // one word, before and after a later change
  const li = (s, cls = '') => `<li class="${cls}">${cls ? `<mark>${s}</mark>` : s}</li>`;
  const box = (a, b, cls = '') => `<div class="bx ${cls}"><b>${a}</b><span>${b}</span></div>`;
  const stat = (k, a, b) => `<div><span>${k}</span>${ch(a, b)}</div>`;
  const price = (k, a, b, cls = '') => `<tr class="${cls}"><td>${k}</td><td>${b ? ch(a, b) : a}</td></tr>`;
  // q: what the client will ask about this section. an: the answer it carries afterwards. did: the same, in a sentence.
  const PAGES = [
    { id: 'summary', at: [0, 0], n: 2, q: 'Really open?', an: 'Every day', did: 'One promise, now with the plan behind it.', html: `${head('1', 'Executive summary')}<p class="lt">Riverton has outgrown its library. We will design and build one twice the size, on the same site, with one team from the first workshop to opening day.</p><div class="stats">${[['During the work', 'Open'], ['Opening', 'August 2029'], ['Price', later('$39.6M', '<mark>$39.8M</mark>')]].map(([a, b]) => `<div><span>${a}</span><b>${b}</b></div>`).join('')}</div>${two('The library will stay open throughout construction.', '<mark>The library stays open every day.</mark> Visitors use Elm Street, loud work ends by ten, and the team that kept Harbor Library open runs the job.', 'p', 'lt')}${foot(2)}` },
    { id: 'cover', at: [1, 0], n: 1, html: `${img('riverton', 'full')}<p class="cv">Riverton<br>Civic Library</p><p class="cv2">Design-build<br>proposal</p><p class="cv3">Alder &amp; Rowe</p>` },
    { id: 'price', at: [2, 0], n: 48, q: 'Is it in the price?', an: 'Yes, line by line', did: 'What it costs to stay open, shown line by line.', html: `${head('11', 'Price')}<table>${price('Design', '$3,060,000')}${price('Building', later('$27,300,000', '<mark>$27,460,000</mark>'))}${price('Site work', '$2,460,000')}${price('Site management', '$3,870,000')}${price('Staying open', '$1,230,000', '', 'was')}${price('<mark>Temporary works</mark>', '<mark>$640,000</mark>', '', 'add')}${price('<mark>Early and night shifts</mark>', '<mark>$410,000</mark>', '', 'add')}${price('<mark>Moving the books</mark>', '<mark>$180,000</mark>', '', 'add')}${price('Contingency', '$1,680,000')}${price('Total', later('$39,600,000', '<mark>$39,760,000</mark>'), '', 'sum')}</table>${foot(48)}` },
    { id: 'schedule', at: [3, 0], n: 27, q: 'When?', an: 'June 2028', did: 'One move, in July, between the two phases.', html: `${head('5', 'Schedule')}${two('Opens August 2029', '<mark>One move, in ' + later('June', 'July') + ' 2028</mark>', 'p', 'sub')}<div class="gantt">${[['Workshops', bar(0, 12)], ['Concept', bar(7, 14)], ['Schematic', bar(17, 15)], ['City review', bar(30, 6, 'l')], ['Design', bar(35, 15)], ['Drawings', bar(44, 16)], ['Permits', bar(57, 6, 'l')], ['Construction', bar(62, 38, 'was') + bar(62, 18, 'now') + bar(80.5, 3, 'now l') + bar(84, 16, 'now')]].map(([n, b]) => `<div><span>${n}</span><em>${b}</em></div>`).join('')}</div><p class="tx">Every phase ends with a review by the City. The dates leave three weeks for each one, so a comment never lands on top of the next phase.</p>${foot(27)}` },
    { id: 'experience', at: [0, 1], n: 33, q: 'Done it before?', an: 'Open 22 months', did: 'Same project as the draft. Now it tells them what they need to hear.', html: `${head('7', 'Past performance')}<div class="wide">${img('harbor')}</div><p class="sub">Harbor Library, 2023${later('', ' <mark>+ two by Ana Reyes</mark>')}</p>${two('A new home for a busy downtown library. Reading rooms face north for even daylight, and the stacks sit along the quieter wall.', '<mark>Open every day through 22 months of construction,</mark> with dust walls, a second entrance, and the loud work finished before ten each morning.', 'div', 'tx')}${foot(33)}` },
    { id: 'site', at: [1, 1], hero: 1, n: 12, q: 'How, exactly?', an: 'Two phases', did: 'Exactly how the doors stay open, phase by phase.', html: `${head('3', 'Project approach')}${PLAN}${two('The library will stay open throughout construction. We will work closely with the City and keep disruption low.', '<mark>Built in two phases</mark> around a library that stays open. Visitors use Elm Street. Loud work ends before the doors open at ten.', 'div', 'tx')}${foot(12)}` },
    { id: 'reading', at: [2, 1], n: 9, html: `${img('reading', 'full')}<p class="cap">The reading room seats two hundred under a timber roof, with daylight from the ridge.</p>` },
    { id: 'subs', at: [3, 1], n: 38, q: 'Which crews?', an: 'All named', did: 'The specialists are named, starting with the ones from Harbor.', html: `${head('8', 'Subcontractors')}<div class="row subs">${[['Structure', 'Fischer Steel'], ['Mechanical', 'Lind Mechanical'], ['Electrical', 'Avery Electric'], ['Roofing', 'Northline'], ['Interiors', 'Park & Sons'], ['Landscape', 'Shah Studio']].map(([a, b]) => box(a, b)).join('')}${[['Temporary heat', 'Kestrel Energy'], ['Dust walls', 'Clearway'], ['Book movers', later('Holt Library Moves', '<mark>Holt, in July</mark>')], ['Night cleaning', 'Brightside']].map(([a, b]) => box(a, b, 'add')).join('')}</div>${foot(38)}` },
    { id: 'people', at: [0, 2], n: 30, q: 'Who do we call?', an: 'Named contact', did: 'Mia Park looks after the public, every open hour.', html: `${head('6', 'Key people')}<div class="who"><div class="face">${later(img('marcus'), img('ana'))}</div><div><p class="big">${later('Tom<br>Okafor', '<mark>Ana<br>Reyes</mark>')}</p><p class="role">Architect</p></div></div><div class="ppl">${[['Dana Ruiz', 'Project manager, ran Harbor Library'], ['Rosa Lind', 'Mechanical engineer']].map(([a, b]) => `<div><b>${a}</b><span>${b}</span></div>`).join('')}<div class="add"><b><mark>Mia Park</mark></b><span>Public access manager</span></div></div>${foot(30)}` },
    { id: 'scope', at: [1, 2], n: 18, q: 'What’s included?', an: 'All of it, listed', did: 'Everything it takes to work beside an open library.', html: `${head('4', 'Scope of work')}<ul>${li('Design and permits')}${li('Foundations and structure')}${li('Heating, power and light')}${li('Interiors and shelving')}<li class="was">Temporary works to stay open</li>${li('Temporary entrance and ramp', 'add')}${li('Dust and noise walls', 'add')}${li('Temporary boiler and gas line', 'add')}${li('Moving 140,000 books', 'add')}${li('Cleaning before opening', 'add')}</ul>${foot(18)}` },
    { id: 'safety', at: [2, 2], n: 42, q: 'Safe for kids?', an: 'Separate doors', did: 'Visitors and crews never share a door.', html: `${head('9', 'Public safety')}<svg class="plan sec" viewBox="0 0 84 44"><rect width="84" height="44" fill="#ede9f7"/><path d="M0 38h84v6H0z" fill="#cfc7e4"/><path d="M12 38V20a20 17 0 0 1 40 0v18" fill="#fff" stroke="#6d4fd6" stroke-width="1.100"/><path d="M58 38V24h20v14" fill="#ded7f3" stroke="#6d4fd6" stroke-width="1.100"/><path d="M29 4 20 37M35 4 32 37M41 4 45 37" stroke="#f0b64a" stroke-width=".8"/><path d="M17 30h7M17 34h7M40 30h7M40 34h7M62 30h12M62 34h12" stroke="#6d4fd6" stroke-width="1.400"/><path class="nowp" d="M55 8v30" stroke="#1c1230" stroke-width="2"/></svg>${two('We will keep the public safe at every stage of the work.', '<mark>Visitors and crews never share a door.</mark> Two exits stay clear and the fire alarm stays live at every stage.', 'div', 'sub big2')}${foot(42)}` },
    { id: 'crew', at: [3, 2], n: 45, q: 'How loud?', an: 'Quiet by 10 a.m.', did: 'Early and night shifts, so the loud work ends by ten.', html: `${head('10', 'Crew hours')}<div class="heat">${[['Structure', 9], ['Mechanical', 7], ['Electrical', 6], ['Interiors', 5], ['Landscape', 4], ['Early shift', 8], ['Night shift', 6]].map(([n, v], i) => `<div class="${i > 4 ? 'add' : ''}"><span>${i > 4 ? `<mark>${n}</mark>` : n}</span>${Array.from({ length: 10 }, (_, j) => `<i style="opacity:${Math.max(.14, Math.min(1, v / 9 + .32 * Math.sin(i * 2.1 + j * .8) - .1)).toFixed(2)}"></i>`).join('')}</div>`).join('')}</div>${foot(45)}` },
  ];
  // Afterwards the work keeps changing. Somebody changes one section (note), Propagent checks it (an) and the sections that depend on it (deps).
  const CHANGES = [
    { page: 'schedule', who: 'DR', note: 'New move date', an: 'July 2028', deps: [['subs', 'Movers: July'], ['crew', 'Shifts: July']] },
    { page: 'people', who: 'MP', note: 'New architect', an: 'Ana Reyes', deps: [['experience', 'Ana’s projects']] },
    { page: 'price', who: 'TF', note: 'New steel price', an: '$39.8M', deps: [['summary', '$39.8M']] },
  ];
  const SHIFT = [6, -9, 4, -14];                           // columns do not line up, so the wall reads as laid out, not as a table
  const PITCH = [60.5, 77.5];

  // the line under the words: every check so far, from the first draft to the day it is due
  const DOTS = [.02, .05, .08, .11, .16, .2, .25, .29, .33, .39, .44, .5, .57, .61, .66, .71, .76, .8, .86, .91, .95], BIG = [.57, .71, .86];

  // ---------- markup ----------
  const row = (cls, pic, a, b) => `<div class="dm-row ${cls}"><span class="pic">${pic}</span><p><b>${a}</b><span>${b}</span></p></div>`;
  figure.innerHTML = `
  <div class="dm-view" aria-hidden="true"><div class="dm-cam"><div class="dm-wall">${PAGES.map((p, i) => `
    <div class="pg pg-${p.id}" data-i="${i}" style="left:${p.at[0] * PITCH[0]}em;top:${p.at[1] * PITCH[1] + SHIFT[p.at[0]]}em"><div class="lift"><div class="ghost"></div><div class="sheet"><div class="ink">${p.html}</div><div class="shade"></div></div><div class="scan"></div>${p.q ? `<p class="tag q">${p.q}</p><p class="tag an"><svg viewBox="0 0 20 20"><path d="M4.500 10.600 8.500 14.500 15.800 6"/></svg>${p.an}</p>` : ''}${CHANGES.map((c) => { const d = c.deps.find((x) => x[0] === p.id); return c.page === p.id ? `<p class="tag note"><i>${c.who}</i>${c.note}</p><p class="tag an again"><svg viewBox="0 0 20 20"><path d="M4.500 10.600 8.500 14.500 15.800 6"/></svg>${c.an}</p>` : d ? `<p class="tag an again"><svg viewBox="0 0 20 20"><path d="M4.500 10.600 8.500 14.500 15.800 6"/></svg>${d[1]}</p>` : ''; }).join('')}</div></div>`).join('')}
  </div></div></div>
  <div class="dm-over" aria-hidden="true">
    <div class="dm-card"><div class="dm-back"></div>
      <p class="dm-brand"><svg viewBox="466 494 1118 1064"><path fill="#fff" d="M1339,925C1323,884 1299,848 1269,816C1250,796 1230,778 1207,764C1176,744 1143,729 1108,720C1091,715 1072,712 1054,711C1027,709 1000,709 973,714C957,716 940,721 923,726C901,732 881,742 861,753C834,769 810,787 788,810C769,828 752,848 739,871C726,892 715,913 707,936C699,957 693,978 690,1000C687,1023 686,1045 684,1069C614,1069 542,1069 470,1069C470,1057 470,1046 470,1035C472,1015 473,995 476,975C479,957 483,940 487,923C493,896 502,870 512,844C520,825 530,805 539,786C552,761 568,737 586,714C619,671 658,633 702,600C729,580 757,563 787,549C809,539 832,529 855,521C894,506 936,499 978,494C1016,491 1053,491 1091,497C1111,500 1132,503 1152,508C1185,516 1217,527 1248,541C1274,553 1299,567 1323,583C1340,594 1357,607 1373,620C1386,631 1400,642 1412,654C1425,668 1438,682 1450,696C1460,707 1469,719 1477,731C1487,745 1496,760 1505,774C1520,801 1533,828 1543,857C1553,883 1561,910 1567,937C1577,979 1580,1022 1580,1065C1580,1066 1580,1067 1580,1069C1508,1069 1437,1069 1365,1069C1365,1019 1359,971 1339,925zM1365,1354C1389,1376 1413,1398 1437,1421C1458,1440 1479,1460 1500,1480C1522,1499 1543,1519 1565,1539C1571,1545 1577,1550 1583,1557C1579,1557 1575,1557 1570,1557C1500,1557 1430,1557 1360,1557C1355,1557 1353,1555 1351,1551C1345,1542 1339,1532 1333,1522C1320,1502 1307,1482 1294,1462C1278,1437 1263,1411 1247,1386C1230,1360 1212,1333 1196,1307C1179,1281 1164,1256 1147,1230C1130,1203 1113,1176 1096,1149C1088,1138 1081,1126 1073,1113C1081,1113 1089,1113 1096,1113C1099,1114 1101,1116 1103,1117C1128,1139 1153,1161 1177,1183C1210,1213 1243,1243 1276,1273C1289,1285 1303,1297 1317,1310C1331,1323 1346,1336 1360,1350C1362,1351 1363,1352 1365,1354zM863,1192C884,1173 905,1154 926,1135C933,1129 940,1122 948,1116C950,1115 953,1113 955,1113C962,1113 969,1113 977,1113C970,1124 963,1135 957,1145C938,1175 919,1204 901,1234C885,1258 870,1283 854,1307C838,1333 821,1359 805,1385C785,1417 764,1449 744,1481C730,1503 715,1524 702,1547C697,1555 692,1557 683,1557C611,1557 539,1557 468,1557C467,1557 467,1557 466,1556C469,1553 472,1550 476,1547C493,1532 509,1516 526,1501C551,1479 575,1457 599,1434C627,1409 655,1383 683,1357C698,1343 712,1330 727,1316C737,1307 747,1297 757,1288C777,1270 797,1252 817,1234C832,1220 848,1206 863,1192zM1107,1418C1115,1448 1121,1478 1128,1508C1132,1524 1136,1540 1140,1557C1063,1557 987,1557 911,1557C911,1553 912,1550 912,1547C919,1519 926,1490 932,1462C938,1436 945,1410 951,1384C962,1335 973,1286 984,1237C993,1199 1002,1162 1010,1125C1013,1113 1013,1113 1025,1113C1029,1113 1032,1113 1037,1113C1060,1214 1084,1316 1107,1418z"/></svg>Propagent</p>
      <div class="dm-slot"></div>
      <div class="dm-faces"><div class="dm-what">
      ${row('r1', '<svg viewBox="0 0 24 24"><rect x="4" y="3.500" width="16" height="7.500" rx="1" fill="#a78bfa"/><rect x="4" y="13.500" width="16" height="7.500" rx="1" fill="none" stroke="#a78bfa" stroke-width="1.500" stroke-dasharray="2.400 1.800"/></svg>', 'How, exactly?', 'Build in two phases, with one building always open.')}
      ${row('r2', '<svg viewBox="0 0 24 24"><path d="M2.500 8h13M11.500 4l4 4-4 4" fill="none" stroke="#a78bfa" stroke-width="2.200" stroke-linecap="round" stroke-linejoin="round"/><path d="M20 3v18" stroke="#f0b64a" stroke-width="2.400" stroke-linecap="round"/><path d="M4 17.500h9" stroke="#a78bfa" stroke-width="2.200" stroke-linecap="round" stroke-dasharray=".1 4"/></svg>', 'Safe for kids?', 'Visitors and crews never share a door.')}
      ${row('r3', '<svg viewBox="0 0 24 24"><circle cx="12" cy="12" r="9" fill="none" stroke="#a78bfa" stroke-width="2"/><path d="M12 12 8.200 7.200M12 12V5.800" stroke="#a78bfa" stroke-width="2.200" stroke-linecap="round"/></svg>', 'How loud?', 'Loud work ends before the doors open at ten.')}
      ${row('r4', img('harbor'), 'Done it before?', 'Harbor Library stayed open for 22 months.')}
            </div><div class="dm-ask">
      <div class="dq-paper"><p class="src">Executive summary</p><p class="dq-was">The library will stay open throughout construction.</p>
      <p class="dq-now">${['The library stays <mark>open every day.</mark>', 'Visitors use <mark>Elm Street,</mark>', 'loud work <mark>ends by ten,</mark>', 'and the team that <mark>kept Harbor Library open</mark> runs the&nbsp;job.'].map((w) => `<span>${w}</span>`).join(' ')}</p></div>
      <span class="dm-btn">Use this answer</span></div></div>
    </div>
    <div class="dm-strip"><p class="src">Executive summary, first draft</p><p class="req">The library will <span class="ring">stay open<svg viewBox="0 0 100 40" preserveAspectRatio="none"><path pathLength="1" d="M2 25C-3 8 34 0 58 1s46 7 43 21-34 18-58 17S-5 33 1 17 32 1 56 3"/></svg></span> throughout construction.</p></div>
    <svg class="dm-cursor" viewBox="0 0 24 28"><path d="M2 1.500v20.200l5.300-4.700 3.500 8.300 4-1.700-3.500-8.100 7.200-.6z" fill="#fff" stroke="#0a0a0a" stroke-width="1.600" stroke-linejoin="round"/></svg>
  </div>
  <p class="dm-say" aria-hidden="true"><span class="dm-time"></span><span class="dm-line"></span><span class="dq-track"><i class="run"></i>${DOTS.map((x) => `<i class="${BIG.includes(x) ? 'hit' : ''}" style="left:${x * 100}%"></i>`).join('')}<b>Due</b></span></p>`;
  const $ = (s) => figure.querySelector(s), cam = $('.dm-cam'), strip = $('.dm-strip'), card = $('.dm-card'), cursor = $('.dm-cursor'), words = $('.dm-say'), time = $('.dm-time'), line = $('.dm-line'), ring = $('.ring path'), btn = $('.dm-btn'), back = $('.dm-back'), rows = [$('.r1'), $('.r2'), $('.r3'), $('.r4')], what = $('.dm-what'), askBox = $('.dm-ask'), paper = $('.dq-paper'), lines = [...figure.querySelectorAll('.dq-now span')], old = $('.dq-was'), run = $('.dq-track .run'), dots = [...figure.querySelectorAll('.dq-track i:not(.run)')];
  const S = Object.fromEntries(['new', 'p2', 'old', 'op', 'n1', 'n2', 'west', 'tip', 'truck', 'tip2', 'lb1', 'wall', 'boil', 'pipe', 'heat2'].map((n) => [n, $(`.site .${n}`)]));
  const pages = PAGES.map((p, i) => { const el = figure.querySelector(`.pg[data-i="${i}"]`), q = (s) => el.querySelector(s); return { ...p, i, el, over: 0, lift: q('.lift'), sheet: q('.sheet'), scan: q('.scan'), shade: q('.shade'), ask: q('.tag.q'), answer: q('.tag.an'), note: q('.tag.note'), again: q('.tag.again') }; });
  const hero = pages.find((p) => p.hero), away = (p) => Math.hypot(p.at[0] - 1, (p.at[1] - 1) * 1.25);
  const chain = [hero, ...pages.filter((p) => p.q && !p.hero).sort((a, b) => away(a) - away(b) || a.i - b.i)];      // the order it spreads in, and the order it is answered in

  // ---------- time ----------
  const clamp = (x) => Math.max(0, Math.min(1, x)), mix = (a, b, k) => a + (b - a) * k;
  const io = (x) => (x < .5 ? 16 * x ** 5 : 1 - (-2 * x + 2) ** 5 / 2), out = (x) => 1 - (1 - x) ** 4, soft = (x) => x * x * (3 - 2 * x), spring = (x) => (x >= 1 ? 1 : 1 - Math.exp(-6.2 * x) * Math.cos(9.5 * x));
  const go = (t, a, d, e = out) => e(clamp((t - a) / d));
  const T = { strip: 1.2, ring: 1.9, red: 3.2, back: 6.8, card: 7.5, r1: 8.1, r2: 9.9, r3: 11.7, r4: 13.5, ask: 15.7, w: [16.3, 17.3, 18.2, 19.1], move: 20.2, click: 21.8, leave: 22.4, print: 22.7, c: [27.6, 32.2, 36.1], home: 39.9, last: 42.4, end: 44.2 };
  const WAIT = [1.5, 2, .45], DIM = [.62, .75];      // note to check, note to the sections that depend on it, between those; how far the rest steps back
  const PASS = 1.15, GLIDE = 1.8;      // how long the light takes to cross a page, and the camera to reach the next change
  const hitAt = (n) => T.red + (n ? .35 + 1.75 * (1 - (1 - (n - 1) / 8.6) ** 1.45) : 0), fixAt = (n) => T.print + n * .27;
  // for each page a later change touches: which change, when the note lands, when the check passes over it
  pages.forEach((p) => CHANGES.forEach((c, i) => { const d = c.deps.findIndex((x) => x[0] === p.id); if (c.page === p.id) p.later = { i, note: T.c[i], check: T.c[i] + WAIT[0] }; else if (d >= 0) p.later = { i, check: T.c[i] + WAIT[1] + d * WAIT[2] }; }));
  const put = (el, k, v) => { const c = el._c || (el._c = {}); if (c[k] !== v) { c[k] = v; if (k[0] === '-') el.style.setProperty(k, v); else el.style[k] = v; } };
  const attr = (el, k, v) => { const c = el._a || (el._a = {}); if (c[k] !== v) { c[k] = v; el.setAttribute(k, v); } };
  const flag = (el, name, on) => { const c = el._f || (el._f = {}); if (c[name] !== on) { c[name] = on; el.classList.toggle(name, on); } };
  let now = 0, px = 0, py = 0, sx = 0, sy = 0, phone = false;

  // Camera positions. Phones get their own: closer, and with the page above the card instead of beside it.
  const DESK = { wide: { x: 117, y: 106, s: .4, rx: 15, ry: -18, rz: 5, ox: 52, oy: 43 },
    near: { x: 88.5, y: 104.5, s: .9, rx: 3, ry: -9, rz: 1, ox: 75, oy: 42 },
    open: { x: 100, y: 96, s: .56, rx: 20, ry: -22, rz: 7, ox: 52, oy: 43 } };
  const PHONE = { wide: { x: 100, y: 111, s: .56, rx: 13, ry: -15, rz: 4, ox: 50, oy: 60 }, near: { x: 88.5, y: 104.5, s: 1.0, rx: 2, ry: -6, rz: .6, ox: 51, oy: 22 }, open: { x: 96, y: 104, s: .74, rx: 17, ry: -18, rz: 6, ox: 50, oy: 60 } };
  const FOLLOW = [[{ x: 160, y: 76, s: .41, rx: 11, ry: -14, rz: 3.500, ox: 52, oy: 43 }, { x: 78, y: 141, s: .5, rx: 10, ry: -11, rz: 3, ox: 52, oy: 43 }, { x: 88, y: 62, s: .5, rx: 10, ry: -13, rz: 3, ox: 50, oy: 43 }],
    [{ x: 184, y: 74, s: .56, rx: 9, ry: -9, rz: 3, ox: 50, oy: 62 }, { x: 52, y: 150, s: .74, rx: 9, ry: -9, rz: 2.500, ox: 50, oy: 62 }, { x: 88, y: 52, s: .56, rx: 9, ry: -9, rz: 2.500, ox: 50, oy: 58 }]];
  let dockAt = { x: 2.8, y: 13.4, s: .628 }, press = [36, 63], stops = [36, 45, 54, 63, 72], tall = 60, raise = 20;
  // Where the strip lands and where the cursor clicks are read from the layout, so they are right at any size.
  const measure = () => {
    const em = figure.offsetWidth / 100; if (!em) return;
    const at = (el) => { let x = 0, y = 0; for (let n = el; n && n !== figure; n = n.offsetParent) { x += n.offsetLeft; y += n.offsetTop; } return [x / em, y / em]; }, slot = $('.dm-slot'), k = slot.offsetWidth / strip.offsetWidth;
    slot.style.height = strip.offsetHeight * k + 'px'; const [x, y] = at(slot), [bx, by] = at(btn), top = card.offsetTop / em, low = (el) => at(el)[1] - top + el.offsetHeight / em, foot = phone ? 3.4 : 2.8; dockAt = { x, y, s: k };
    raise = at(paper)[1] - y; press = [bx + btn.offsetWidth / em * .74, by + btn.offsetHeight / em * .55 - raise];
    stops = [low(slot) + foot, ...rows.map((r) => low(r) + foot * .5)]; tall = low(btn) - raise + foot;
  };
  const pose = (a, b, k) => Object.fromEntries(Object.keys(a).map((n) => [n, mix(a[n], b[n], k)]));

  // The site plan answers the question in front of you: the finished building, then the two phases, the two ways in, the wall between them.
  function drawPlan(t) {
    const k = go(t, T.r1 + .05, .8, io), pop = (el, at) => { const s = go(t, at, .5, spring); put(el, 'transform', `scale(${s.toFixed(3)})`); put(el, 'opacity', s > .01 ? '1' : '0'); }, run = (el, at, d = .5) => { const q = go(t, at, d, soft); put(el, 'strokeDashoffset', (1 - q).toFixed(3)); put(el, 'opacity', q > .003 ? '1' : '0'); };
    attr(S.new, 'height', mix(46, 18, k).toFixed(2)); put(S.p2, 'opacity', k.toFixed(3));
    put(S.old, 'opacity', k.toFixed(3)); flag(S.old, 'is-open', true); put(S.op, 'opacity', '1');
    pop(S.n1, T.r1 + .55); pop(S.n2, T.r1 + .7);
    run(S.west, T.r2 + .1); pop(S.tip, T.r2 + .5); run(S.truck, T.r2 + .4, .4); pop(S.tip2, T.r2 + .7); put(S.lb1, 'opacity', go(t, T.r2 + .6, .3, soft).toFixed(3));
    run(S.wall, T.r3 + .15, .6); put(S.boil, 'opacity', '0'); put(S.pipe, 'opacity', '0'); put(S.heat2, 'opacity', '0');
  }

  function draw(t) {
    now = t;
    // camera: settle back on the draft, lean in as the questions come, go close to work it out, step back again
    const { wide: WIDE, near: NEAR, open: OPEN } = phone ? PHONE : DESK; let c = pose(OPEN, WIDE, go(t, 0, 1.9, (x) => 1 - (1 - x) ** 3)); const lean = go(t, T.red, 3, soft) * (1 - go(t, T.back, 1.5, io)); c.s += lean * .03; c.rz -= lean * 1.2;
    c = pose(c, NEAR, go(t, T.back, 1.45, io)); c.s += go(t, T.card, 15, (x) => x) * .035; c = pose(c, WIDE, go(t, T.leave, 1.9, io)); T.c.forEach((at, i) => { c = pose(c, FOLLOW[+phone][i], go(t, at - .75, GLIDE, io)); }); c = pose(c, WIDE, go(t, T.home, 1.7, io));
    const rest = 1 - go(t, T.back, 1, soft) + go(t, T.leave + 1, 1, soft);
    put(cam, 'transform', `translate(${c.ox}em,${c.oy}em) rotateX(${(c.rx + sy * -3 * rest).toFixed(3)}deg) rotateY(${(c.ry + sx * 5 * rest).toFixed(3)}deg) rotateZ(${c.rz.toFixed(3)}deg) scale(${c.s.toFixed(4)}) translate(${(-c.x).toFixed(3)}em,${(-c.y).toFixed(3)}em)`);

    // pages: a first draft, then the client's questions, then each section printed again with its answer
    const focus = T.c.map((at, i) => go(t, at - .5, .6, soft) * (1 - go(t, T.c[i + 1] ? T.c[i + 1] - .5 : T.home, .6, soft))), dim = (p) => focus.reduce((v, on, i) => Math.max(v, p.later && p.later.i === i ? 0 : on), 0);
    const close = go(t, T.back + .3, 1.2, soft) * (1 - go(t, T.leave, 1.3, soft));
    pages.forEach((p) => {
      const n = chain.indexOf(p); let jolt = 0;
      if (n >= 0) {
        const at = hitAt(n), fix = p.hero ? T.r1 + .3 : fixAt(n), w = p.hero ? 1 : t < fix ? 1 : go(t, fix, 1, soft), L = p.later, over = L ? go(t, L.check, PASS, soft) : 0, wave = go(t, T.home + .55 + (p.at[0] + p.at[1]) * .13, .7, soft), seen = p.hero ? 1 : 1 - clamp(close * 1.3), tilt = p.i % 2 ? 1.6 : -2;
        const on = go(t, at, .5, spring), off = go(t, fix + .1, .25, soft), yes = go(t, fix + .26, .55, spring), q = clamp((t - at) / .7); jolt = q > 0 && q < 1 ? Math.sin(q * Math.PI) * Math.exp(-q * 1.2) * .6 : 0;
        put(p.ask, 'transform', `rotate(${tilt}deg) scale(${on.toFixed(4)})`); put(p.ask, 'opacity', (on > .01 ? (1 - off) * seen : 0).toFixed(3));
        put(p.answer, 'transform', `rotate(${tilt}deg) scale(${mix(.7, 1, yes).toFixed(4)})`); put(p.answer, 'opacity', (clamp(yes * 2) * seen * (1 - DIM[1] * dim(p)) * (L ? 1 - go(t, (L.note || L.check) - .05, .2, soft) : 1)).toFixed(3));
        const tag = (el, k, o) => { put(el, 'transform', `rotate(${tilt}deg) scale(${mix(.7, 1, k).toFixed(4)})`); put(el, 'opacity', (clamp(k * 2) * o).toFixed(3)); };
        if (L) { if (L.note) tag(p.note, go(t, L.note, .5, spring), 1 - go(t, L.check + .3, .2, soft)); tag(p.again, go(t, L.check + .45, .55, spring), 1 - DIM[1] * dim(p)); flag(p.el, 'is-c', t >= L.check + .4); }
        put(p.sheet, 'clipPath', w >= 1 ? 'none' : `inset(0 0 ${((1 - w) * 100).toFixed(2)}% 0)`); const sweep = w > 0 && w < 1 ? w : over > 0 && over < 1 ? over : wave > 0 && wave < 1 ? wave : -1; put(p.scan, 'transform', `translateY(${(Math.max(0, sweep) * 129).toFixed(2)}em)`); put(p.scan, 'opacity', sweep >= 0 ? '1' : '0');
        flag(p.el, 'is-b', t >= fix + .02); flag(p.el, 'is-new', t >= fix + .5);
      }
      const far = Math.max(0, Math.hypot(p.at[0] - 1.6, (p.at[1] - .7) * .9) - .5) * .16; { let k = p.hero ? 0 : mix(far, .93, close); focus.forEach((on, i) => { k = mix(k, p.later && p.later.i === i ? 0 : DIM[0], on); }); put(p.shade, 'opacity', k.toFixed(3)); }
      put(p.lift, 'transform', `translateZ(${(jolt * -7 + p.over * 9).toFixed(2)}em) rotate(${(jolt * (p.i % 2 ? 1.8 : -1.8)).toFixed(3)}deg)`);
    });
    drawPlan(t);

    // the sentence: it comes off the page, then Propagent takes it
    const drop = go(t, T.strip, .75, spring), dock = go(t, T.back + .25, 1.1, io), gone = go(t, T.ask + .04, .16, soft), aside = go(t, T.red + .1, .7, io) * (1 - dock);
    const from = phone ? { x: 5, y: 44, s: .9, r: -2.2 } : { x: 9, y: 30, s: 1, r: -2.4 }, to = { ...dockAt, r: 0 }; if (aside) { const q = phone ? { x: 3, y: 5, s: .7, r: -2.6 } : { x: 1.5, y: 3, s: .62, r: -2.6 }; for (const n in q) from[n] = mix(from[n], q[n], aside); }
    put(strip, 'transform', `translate(${mix(from.x, to.x, dock)}em,${(mix(from.y, to.y, dock) - (1 - drop) * 9).toFixed(3)}em) scale(${mix(from.s, to.s, dock).toFixed(4)}) rotate(${mix(from.r, to.r, dock).toFixed(3)}deg)`);
    put(strip, 'opacity', (clamp((t - T.strip) / .18) * (1 - gone)).toFixed(3)); put(strip, '--sh', (1 - dock).toFixed(3));
    const circle = go(t, T.ring, .55, soft); put(ring, 'strokeDashoffset', (1 - circle).toFixed(3)); put(ring, 'opacity', circle > .003 ? '1' : '0'); flag(strip, 'is-ours', t > T.back + .9);

    // Propagent
    const show = go(t, T.card, .6), hide = go(t, T.leave, .5, soft); put(card, 'opacity', (show * (1 - hide)).toFixed(3)); put(card, 'transform', `translate(${-hide * 5}em,${((1 - show) * 3).toFixed(3)}em)`); put(card, 'visibility', show > 0 && hide < 1 ? 'visible' : 'hidden');
    const step = (el, at, dy = 1.6) => { const k = go(t, at, .5); put(el, 'opacity', k.toFixed(3)); put(el, 'transform', `translateY(${((1 - k) * dy).toFixed(3)}em)`); };
    [T.r1, T.r2, T.r3, T.r4].forEach((at, i) => step(rows[i], at));
    const turnOver = go(t, T.ask, .2, soft); put(what, 'opacity', (1 - clamp(turnOver * 2)).toFixed(3)); put(askBox, 'opacity', turnOver.toFixed(3)); put(askBox, 'transform', `translateY(${(-raise).toFixed(3)}em)`);
    flag(old, 'is-out', t >= T.w[0] - .1); lines.forEach((el, i) => { step(el, T.w[i], .5); flag(el, 'is-new', t >= T.w[i] + .1); });
    { let h = [T.r1, T.r2, T.r3, T.r4].reduce((v, at, i) => v + (stops[i + 1] - stops[i]) * go(t, at - .12, .55), stops[0]); h = mix(h, tall, go(t, T.ask, .6, io)); put(back, 'height', h.toFixed(3) + 'em'); }
    const press01 = clamp(1 - Math.abs(t - T.click) / .14); put(btn, 'transform', `scale(${(1 - press01 * .04).toFixed(4)})`); flag(btn, 'is-hot', t > T.click - .25);
    const mv = go(t, T.move, 1, io), bye = go(t, T.click + .35, .3, soft);
    put(cursor, 'transform', `translate(${mix(press[0] + 17, press[0], mv).toFixed(3)}em,${(mix(press[1] + 16, press[1], mv) - Math.sin(mv * Math.PI) * 3).toFixed(3)}em) scale(${1 - press01 * .12})`); put(cursor, 'opacity', (go(t, T.move, .25, soft) * (1 - bye)).toFixed(3));

    // words (on a phone they step aside while the card fills the space)
    put(words, 'opacity', phone ? (1 - go(t, T.r3 - .3, .3, soft) + go(t, T.ask + .4, .3, soft)).toFixed(3) : '1');
    const at = [[0, 0], [T.r1, .02], [T.r2, .05], [T.r3, .08], [T.r4, .11], [T.leave, .115], [T.print + 2.8, .33], [T.c[0] - .9, .37], [T.c[0], .53], [T.c[0] + 1.95, .575], [T.c[1] - .7, .61], [T.c[1], .68], [T.c[1] + 1.95, .715], [T.c[2] - .6, .76], [T.c[2], .83], [T.c[2] + 1.95, .865], [T.home, .87], [T.last, .955]], j = Math.max(1, at.findIndex((x) => x[0] > t)), far = t >= T.last ? .955 : mix(at[j - 1][1], at[j][1], clamp((t - at[j - 1][0]) / (at[j][0] - at[j - 1][0])));
    put(run, 'transform', `scaleX(${far.toFixed(4)})`); dots.forEach((d, i) => flag(d, 'is-on', far >= DOTS[i]));
    const days = [[T.leave + .9, 'Three weeks to go'], [T.c[0] - .3, 'Two weeks to go'], [T.c[1] - .3, 'Nine days to go'], [T.c[2] - .3, 'Six days to go'], [T.home + .4, 'Three days to go'], [1e9, 'One day to go']];
    const lines2 = [[T.strip + .3, 'The first draft is in.'], [T.red - .1, 'It’s compliant.'], [T.back + .6, 'Is it good?'], [T.ask + .3, 'Propagent checks right away.'], [T.click + .4, 'Now it answers the client.'], [T.c[0] - .3, 'So does every section.'], [T.c[0] + WAIT[0], 'Then the move date changes.'], [T.c[1] - .3, 'Propagent checks again.'], [T.c[1] + WAIT[0], 'The architect changes.'], [T.c[2] - .3, 'And again.'], [T.c[2] + WAIT[0], 'The steel price changes.'], [T.home + .4, 'And again.'], [T.last, 'It’s more than compliant.'], [1e9, 'It’s your best work.']];
    const pick = (list) => list.find((x) => t < x[0])[1]; say(pick(days), pick(lines2));
  }
  let said = '';
  const say = (day, text) => { if (time.textContent !== day) time.textContent = day; if (text !== said) { said = text; line.textContent = text; if (!reduce.matches && line.animate) line.animate([{ opacity: 0, transform: 'translateY(.4em)' }, { opacity: 1, transform: 'none' }], { duration: 380, easing: 'cubic-bezier(.2,.8,.2,1)' }); } };

  // ---------- playing ----------
  // It keeps its own clock, so it waits while it is off screen, in a background tab, or paused.
  let raf = 0, clock = 0, last = 0, ready = false, hit = null, playing = false, inView = false;
  const ICON = { pause: 'M8 5v14M16 5v14', play: 'M8 5.500v13l10.500-6.500z', replay: 'M5 12a7 7 0 1 0 2.300-5.200M5 4.500v4h4' };
  const label = () => { const n = playing ? 'pause' : ready ? 'replay' : 'play'; button.dataset.state = n; button.setAttribute('aria-label', { pause: 'Pause the demo', play: 'Play the demo', replay: 'Replay the demo' }[n]); button.querySelector('path').setAttribute('d', ICON[n]); };
  const stop = () => { cancelAnimationFrame(raf); raf = 0; last = 0; };
  const settle = () => { stop(); playing = false; ready = true; clock = T.end; figure.classList.remove('is-moving'); draw(T.end); label(); };
  const tick = (ms) => { if (last) clock += Math.min((ms - last) / 1000, .1); last = ms; if (clock >= T.end) return settle(); draw(clock); raf = requestAnimationFrame(tick); };
  const roll = () => { if (playing && inView && !raf) raf = requestAnimationFrame(tick); };
  // Every photograph is decoded before the first frame, so nothing hitches when it comes into view.
  let loaded = null; const load = () => loaded || (loaded = Promise.race([Promise.all([...figure.querySelectorAll('img')].map((i) => i.decode().catch(() => {}))), new Promise((r) => setTimeout(r, 1500))]));
  const play = () => { if (ready) { stop(); release(); ready = false; clock = 0; draw(0); } playing = true; figure.classList.add('is-moving'); label(); load().then(roll); };
  const pause = () => { stop(); playing = false; figure.classList.remove('is-moving'); label(); };

  // Once it has finished: the wall follows the pointer a little, and any page tells you what happened to it.
  const tell = (p) => say(p.q || `Page ${p.n}`, p.did || 'No open questions here.');
  const glide = () => { raf = 0; let busy = Math.abs(px - sx) + Math.abs(py - sy) > .002; sx += (px - sx) * .09; sy += (py - sy) * .09; pages.forEach((p) => { const g = p === hit ? 1 : 0; if (Math.abs(g - p.over) > .004) busy = true; p.over += (g - p.over) * .16; }); draw(T.end); if (hit) tell(hit); if (busy && ready) raf = requestAnimationFrame(glide); };
  const wake = () => { if (ready && !raf) raf = requestAnimationFrame(glide); };
  function release() { hit = null; px = py = sx = sy = 0; pages.forEach((p) => { p.over = 0; }); figure.classList.remove('is-asking'); pages.forEach((p) => p.el.classList.remove('is-hit')); }
  const ask = (p) => { if (!ready || p === hit) return; if (hit) hit.el.classList.remove('is-hit'); hit = p; if (p) p.el.classList.add('is-hit'); figure.classList.toggle('is-asking', !!p); if (reduce.matches) { draw(T.end); if (p) tell(p); } else wake(); };
  const under = (e) => { const el = e.target.closest && e.target.closest('.pg'); return el ? pages[+el.dataset.i] : null; };
  figure.addEventListener('pointermove', (e) => { if (e.pointerType !== 'mouse' || !ready) return; ask(under(e)); if (reduce.matches) return; const b = figure.getBoundingClientRect(); px = (e.clientX - b.left) / b.width - .5; py = (e.clientY - b.top) / b.height - .5; wake(); });
  figure.addEventListener('pointerleave', () => { px = py = 0; ask(null); wake(); });
  figure.addEventListener('click', (e) => { const p = under(e); ask(p === hit && e.pointerType !== 'mouse' ? null : p); });

  const size = () => { const next = figure.offsetWidth < 520 && figure.offsetWidth > 0; if (next !== phone) { phone = next; figure.classList.toggle('is-phone', phone); } measure(); if (!raf) draw(now); };
  sheet.addEventListener('load', () => {
    if (reduce.matches) settle(); else { draw(0); label(); }
    new ResizeObserver(size).observe(figure); document.fonts.ready.then(size); size(); frame.style.visibility = ''; button.hidden = false;
    button.addEventListener('click', () => (playing ? pause() : play()));
    let met = false;                                         // plays by itself once, when enough of it is on screen
    new IntersectionObserver((seen) => { const e = seen[seen.length - 1]; inView = e.intersectionRatio >= .35; if (!e.isIntersecting && playing) stop(); if (!inView) return; if (!met && !reduce.matches) { met = true; play(); } else roll(); }, { threshold: [0, .35] }).observe(host);
  });
  host.demo = { frame: draw, seek: (t) => { stop(); playing = false; draw(t); }, end: T.end, get state() { return { clock, playing, inView, ready, raf }; } };      // for checking a single moment
})();
