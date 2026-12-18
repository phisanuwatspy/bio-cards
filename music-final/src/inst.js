/* ===== Instrument drawings (viewBox 0 0 200 140) =====
   Parts that animate only when an ancestor has class "play":
   .vib .vibx  string vibration     .bow  bow stroke
   .hit        mallet/stick strike   .rip  ripple at contact
   .air        air/sound dots        .slide trombone slide
   .bel/.pan   accordion bellows     .clash ching cup
   .keyp       key press flash       .wave sound arcs        */
const DEFS = `<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs>
<linearGradient id="gW" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#CF9354"/><stop offset=".55" stop-color="#9A5A27"/><stop offset="1" stop-color="#5E3415"/></linearGradient>
<linearGradient id="gWh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#5E3415"/><stop offset=".5" stop-color="#B7773A"/><stop offset="1" stop-color="#5E3415"/></linearGradient>
<linearGradient id="gWl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F1D8A4"/><stop offset=".6" stop-color="#D2A365"/><stop offset="1" stop-color="#A97738"/></linearGradient>
<linearGradient id="gRw" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7A3A1E"/><stop offset=".5" stop-color="#4E1F0E"/><stop offset="1" stop-color="#2E1207"/></linearGradient>
<linearGradient id="gCoco" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#7B4E2B"/><stop offset="1" stop-color="#3A2211"/></linearGradient>
<linearGradient id="gBr" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FBE6A2"/><stop offset=".45" stop-color="#D6A73F"/><stop offset="1" stop-color="#8C6212"/></linearGradient>
<linearGradient id="gBrh" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#8C6212"/><stop offset=".5" stop-color="#F7DD8C"/><stop offset="1" stop-color="#A97C1E"/></linearGradient>
<linearGradient id="gSi" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#FAFBFC"/><stop offset=".5" stop-color="#BFC6CD"/><stop offset="1" stop-color="#7C858E"/></linearGradient>
<linearGradient id="gSih" x1="0" y1="0" x2="1" y2="0"><stop offset="0" stop-color="#848D96"/><stop offset=".5" stop-color="#F4F6F8"/><stop offset="1" stop-color="#8E979F"/></linearGradient>
<linearGradient id="gBk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#555"/><stop offset=".45" stop-color="#1E1E1E"/><stop offset="1" stop-color="#050505"/></linearGradient>
<linearGradient id="gCu" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#F0B07E"/><stop offset=".5" stop-color="#B8693C"/><stop offset="1" stop-color="#6A3218"/></linearGradient>
<linearGradient id="gGrn" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4E7D6B"/><stop offset="1" stop-color="#22443A"/></linearGradient>
<linearGradient id="gRed" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#D9584A"/><stop offset="1" stop-color="#7E1E17"/></linearGradient>
<linearGradient id="gGourd" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#E9B26A"/><stop offset="1" stop-color="#8E5320"/></linearGradient>
<radialGradient id="gSk" cx=".4" cy=".35" r=".8"><stop offset="0" stop-color="#FFF8EA"/><stop offset="1" stop-color="#DCC79D"/></radialGradient>
<radialGradient id="gGong" cx=".38" cy=".35" r=".75"><stop offset="0" stop-color="#FFF0B8"/><stop offset=".5" stop-color="#D3A23A"/><stop offset="1" stop-color="#7D570F"/></radialGradient>
<radialGradient id="gVio" cx=".45" cy=".4" r=".7"><stop offset="0" stop-color="#E0893F"/><stop offset=".6" stop-color="#A94E17"/><stop offset="1" stop-color="#5C2509"/></radialGradient>
<radialGradient id="gBell" cx=".5" cy=".5" r=".55"><stop offset="0" stop-color="#4A3205"/><stop offset=".75" stop-color="#9C7218"/><stop offset="1" stop-color="#F3D27A"/></radialGradient>
</defs></svg>`;

const f1 = n => +n.toFixed(1);
// helpers
const air = (x, y, dx, dy, c = '#C0623A') => [0, 1, 2].map(i => `<circle class="air" cx="${x}" cy="${y}" r="${3 - i * .4}" fill="${c}" style="--dx:${dx}px;--dy:${dy}px;animation-delay:${i * .33}s"/>`).join('');
const rip = (x, y, r = 12, c = '#D9A441') => `<circle class="rip" cx="${x}" cy="${y}" r="${r}" fill="none" stroke="${c}" stroke-width="2.5"/>`;
const wave = (x, y, rot = 0) => `<g transform="translate(${x} ${y}) rotate(${rot})">${[0, 1, 2].map(i => `<path class="wave" d="M${i * 7} -${8 + i * 5} Q${8 + i * 9} 0 ${i * 7} ${8 + i * 5}" fill="none" stroke="#C0623A" stroke-width="2.2" stroke-linecap="round" style="animation-delay:${i * .25}s"/>`).join('')}</g>`;
const bowG = (x1, y1, x2, y2, cls = 'bow') => { const mx = (x1 + x2) / 2, my = (y1 + y2) / 2 - 12; return `<g class="${cls}"><path d="M${x1} ${y1} Q${mx} ${my} ${x2} ${y2}" stroke="#4A2A12" stroke-width="3.2" fill="none" stroke-linecap="round"/><path d="M${x1 + 4} ${y1 + 3} L${x2 - 4} ${y2 + 3}" stroke="#F3EBDD" stroke-width="1.3"/><rect x="${x1 - 3}" y="${y1 - 3}" width="7" height="8" rx="1.5" fill="#2A1A0C"/></g>`; };
const stick = (ox, oy, hx, hy, r = 6, head = '#3A2A20', cls = 'hit') => `<g class="${cls}" style="transform-origin:${ox}px ${oy}px"><line x1="${ox}" y1="${oy}" x2="${hx}" y2="${hy}" stroke="#7A4A22" stroke-width="3.2" stroke-linecap="round"/><circle cx="${hx}" cy="${hy}" r="${r}" fill="${head}"/></g>`;

/* ---------- Thai ---------- */
function jakhe() {
  const top = x => x <= 120 ? 46 + (x - 30) * 6 / 90 : 52 + (x - 120) * 6 / 64;
  const sy = x => 39 + (x - 24) * 10 / 162;
  let frets = '';
  for (let i = 0; i < 11; i++) { const x = 64 + i * 10.5, t = sy(x) + 4.6, b = top(x); frets += `<rect x="${f1(x)}" y="${f1(t)}" width="3.4" height="${f1(b - t)}" rx="1" fill="#F0E0B8" stroke="#8C6A3A" stroke-width=".5"/>`; }
  const str = [0, 2.3, 4.6].map(d => `<line x1="24" y1="${39 + d}" x2="186" y2="${49 + d}" stroke="#F7F1E2" stroke-width="1.1"/>`).join('');
  return `<path d="M8 66 Q8 46 30 46 L120 52 L184 58 Q192 59 192 66 L192 74 Q192 81 184 82 L120 88 L30 94 Q8 93 8 74Z" fill="url(#gW)" stroke="#4A2A10" stroke-width="1.4"/>
<path d="M14 64 Q16 51 32 50.5 L120 56 L182 61.5" fill="none" stroke="#EBC28A" stroke-width="1.4" opacity=".7"/>
<circle cx="26" cy="70" r="7" fill="none" stroke="#E6B97E" stroke-width="1.2" opacity=".7"/><circle cx="26" cy="70" r="2.5" fill="#E6B97E" opacity=".7"/>
<rect x="20" y="92" width="9" height="15" rx="2" fill="#4A2A10"/><rect x="52" y="90" width="9" height="14" rx="2" fill="#4A2A10"/>
<rect x="158" y="83" width="8" height="12" rx="2" fill="#4A2A10"/><rect x="178" y="81" width="8" height="12" rx="2" fill="#4A2A10"/>
<rect x="22" y="39" width="4" height="9" fill="#5A3214"/>${frets}${str}
<rect x="176" y="47" width="10" height="4" rx="1" fill="#3A2210"/><rect x="178" y="51" width="10" height="4" rx="1" fill="#3A2210"/><rect x="180" y="55" width="10" height="4" rx="1" fill="#3A2210"/>
<path class="vib" d="M40 42.3 Q108 34 176 52.3" stroke="#C0623A" stroke-width="1.6" fill="none"/>
<g class="hit" style="transform-origin:62px 26px"><rect x="44" y="30" width="20" height="4" rx="2" transform="rotate(20 54 32)" fill="#F4EBD2" stroke="#9A8460" stroke-width=".6"/></g>`;
}
function krajappi() {
  let frets = ''; for (let i = 0; i < 8; i++) { const x = 96 + i * 9.5; frets += `<line x1="${x}" y1="${71 + i * .15}" x2="${x}" y2="${82 - i * .3}" stroke="#F0E0B8" stroke-width="2.2"/>`; }
  const str = [0, 1, 2, 3].map(i => `<line x1="30" y1="${72.5 + i * 3.3}" x2="176" y2="${72 + i * 1.6}" stroke="#F7F1E2" stroke-width=".9"/>`).join('');
  return `<g transform="translate(6 12) rotate(-20 100 75) scale(.94)">
<ellipse cx="52" cy="78" rx="42" ry="36" fill="url(#gW)" stroke="#4A2A10" stroke-width="1.4"/>
<ellipse cx="50" cy="76" rx="35" ry="29" fill="#C98A4C"/><ellipse cx="46" cy="70" rx="20" ry="12" fill="#E0AE70" opacity=".55"/>
<path d="M86 71 L176 69 L176 77 L86 85 Z" fill="#5A3214"/>${frets}
<path d="M174 66 Q190 60 194 44 Q196 34 187 36 Q186 52 172 64Z" fill="#4A2A10"/>
<rect x="184" y="44" width="11" height="3" rx="1.5" fill="#2A170A"/><rect x="181" y="52" width="11" height="3" rx="1.5" fill="#2A170A"/>
<rect x="27" y="70" width="4" height="15" rx="1" fill="#3A2210"/>${str}
<path class="vib" d="M34 77 Q104 71 174 74.4" stroke="#C0623A" stroke-width="1.5" fill="none"/></g>`;
}
function fiddleTop(pegs, h = 8) {
  return pegs.map((y, i) => `<rect x="${i % 2 ? 100 : 82}" y="${y}" width="18" height="5" rx="2.5" fill="#3A2210"/><circle cx="${i % 2 ? 118 : 82}" cy="${y + 2.5}" r="3.2" fill="#2A170A"/>`).join('');
}
function sodueng() {
  return `<rect x="97" y="${8}" width="6" height="124" rx="2" fill="url(#gWh)"/><path d="M95 10 Q100 0 105 10Z" fill="#4A2A10"/>
${fiddleTop([18, 32])}
<g><rect x="80" y="96" width="44" height="26" rx="3" fill="url(#gW)" stroke="#4A2A10" stroke-width="1.2"/>
<rect x="80" y="100" width="44" height="2.4" fill="#E9C38B" opacity=".7"/><rect x="80" y="116" width="44" height="2.4" fill="#E9C38B" opacity=".7"/>
<ellipse cx="80" cy="109" rx="6" ry="13" fill="url(#gSk)" stroke="#8C6A3A" stroke-width=".8"/></g>
<line x1="101" y1="22" x2="99.5" y2="96" stroke="#F6EEDC" stroke-width="1"/><line x1="103.5" y1="36" x2="102.5" y2="96" stroke="#F6EEDC" stroke-width="1"/>
<ellipse cx="102" cy="62" rx="4.5" ry="2" fill="none" stroke="#8B5A2B" stroke-width="1.6"/><rect x="97" y="93" width="8" height="3" rx="1" fill="#E6D4AE"/>
${bowG(34, 84, 166, 84)}`;
}
function sou() {
  let holes = ''; for (let i = 0; i < 7; i++) holes += `<circle cx="${80 + i * 6.7}" cy="${112 + Math.abs(i - 3) * 1.2}" r="1.6" fill="#1C1008"/>`;
  return `<rect x="97" y="8" width="6" height="124" rx="2" fill="url(#gWh)"/><path d="M95 10 Q100 0 105 10Z" fill="#4A2A10"/>
${fiddleTop([18, 32])}
<path d="M68 92 Q68 126 100 126 Q132 126 132 92 Z" fill="url(#gCoco)" stroke="#2A170A" stroke-width="1.2"/>${holes}
<ellipse cx="100" cy="92" rx="32" ry="7" fill="url(#gSk)" stroke="#8C6A3A" stroke-width="1"/>
<line x1="101" y1="22" x2="99" y2="90" stroke="#F6EEDC" stroke-width="1.1"/><line x1="103.5" y1="36" x2="103" y2="90" stroke="#F6EEDC" stroke-width="1.1"/>
<ellipse cx="102" cy="60" rx="4.5" ry="2" fill="none" stroke="#8B5A2B" stroke-width="1.6"/><rect x="96" y="87.5" width="9" height="3" rx="1" fill="#C9A574"/>
${bowG(32, 80, 168, 80)}`;
}
function sosamsai() {
  return `<rect x="98" y="6" width="5" height="114" rx="2" fill="url(#gWh)"/>
<path d="M96 8 L100.5 -2 L105 8Z" fill="#C9A24A"/><circle cx="100.5" cy="10" r="3" fill="#C9A24A"/>
<rect x="84" y="16" width="16" height="4.5" rx="2" fill="#3A2210"/><rect x="101" y="24" width="16" height="4.5" rx="2" fill="#3A2210"/><rect x="84" y="32" width="16" height="4.5" rx="2" fill="#3A2210"/>
<path d="M64 86 Q68 68 100.5 70 Q133 68 137 86 Q134 110 100.5 116 Q67 110 64 86Z" fill="url(#gCoco)" stroke="#2A170A" stroke-width="1.2"/>
<path d="M76 74 Q88 82 100 76 Q112 82 125 74" fill="none" stroke="#C9A24A" stroke-width="1.2" opacity=".8"/>
<circle cx="100.5" cy="104" r="3" fill="#C9A24A"/><circle cx="84" cy="98" r="2" fill="#C9A24A"/><circle cx="117" cy="98" r="2" fill="#C9A24A"/>
<ellipse cx="100.5" cy="84" rx="24" ry="8" fill="url(#gSk)" stroke="#8C6A3A" stroke-width="1"/>
<rect x="99" y="116" width="3.5" height="22" fill="#C9A24A"/>
${[0, 2, 4].map(d => `<line x1="${99 + d * .6}" y1="${18 + d * 4}" x2="${98.5 + d}" y2="82" stroke="#F6EEDC" stroke-width=".9"/>`).join('')}
${bowG(14, 62, 186, 62)}`;
}
function salo() {
  let carve = ''; for (let a = 0; a < 8; a++) { const t = a / 8 * Math.PI * 2; carve += `<circle cx="${f1(100 + Math.cos(t) * 14)}" cy="${f1(102 + Math.sin(t) * 14)}" r="2.2" fill="#1C1008"/>`; }
  return `<rect x="98" y="10" width="5" height="114" rx="2" fill="url(#gWh)"/><path d="M96 12 Q100.5 2 105 12Z" fill="#4A2A10"/>
<rect x="84" y="20" width="16" height="4.5" rx="2" fill="#3A2210"/><rect x="101" y="30" width="16" height="4.5" rx="2" fill="#3A2210"/>
<circle cx="100" cy="102" r="26" fill="url(#gCoco)" stroke="#2A170A" stroke-width="1.2"/>${carve}
<circle cx="100" cy="102" r="6" fill="#1C1008"/><ellipse cx="100" cy="78" rx="16" ry="4" fill="#D9AE72" stroke="#6E4520" stroke-width=".8"/>
<line x1="101" y1="24" x2="99.5" y2="77" stroke="#F6EEDC" stroke-width="1"/><line x1="103" y1="34" x2="102.5" y2="77" stroke="#F6EEDC" stroke-width="1"/>
${bowG(36, 68, 164, 68)}`;
}
function ranat() {
  let bars = '';
  for (let i = 0; i < 14; i++) {
    const t = .07 + i * .066, x = 14 + 172 * t, y = 62 + 80 * t * (1 - t) - 7, h = 27 - i * .75;
    bars += `<rect x="${f1(x - 4.6)}" y="${f1(y)}" width="9.2" height="${f1(h)}" rx="1.6" fill="${i % 2 ? '#B97A3E' : '#A8692F'}" stroke="#4A2A10" stroke-width=".6"/><rect x="${f1(x - 3.4)}" y="${f1(y + 1)}" width="2.2" height="${f1(h - 2)}" fill="#E5B47A" opacity=".55"/>`;
  }
  return `<path d="M76 104 L124 104 L136 134 L64 134 Z" fill="url(#gW)" stroke="#4A2A10"/>
<path d="M12 58 Q100 100 188 58 L180 84 Q100 124 20 84 Z" fill="url(#gW)" stroke="#4A2A10" stroke-width="1.3"/>
<path d="M18 74 Q100 112 182 74" fill="none" stroke="#E2B57A" stroke-width="1.5" opacity=".7"/>
<path d="M12 58 Q4 50 10 44 Q16 48 14 56" fill="#4A2A10"/><path d="M188 58 Q196 50 190 44 Q184 48 186 56" fill="#4A2A10"/>
${bars}<path d="M22 63 Q100 93 178 63" fill="none" stroke="#2A170A" stroke-width=".8"/>
${stick(56, 30, 74, 58, 6.5)}${stick(158, 26, 124, 66, 6.5)}${rip(124, 74, 10)}`;
}
function khong() {
  const cx = 100, cy = 78; let ring = '', gongs = [];
  const pts = (rx, ry) => { const p = []; for (let a = 112; a <= 428; a += 4) { const t = a * Math.PI / 180; p.push(`${f1(cx + rx * Math.cos(t))},${f1(cy + ry * Math.sin(t))}`); } return p.join(' '); };
  ring = `<polyline points="${pts(88, 42)}" fill="none" stroke="#8E5E2E" stroke-width="7" stroke-linecap="round"/><polyline points="${pts(68, 29)}" fill="none" stroke="#8E5E2E" stroke-width="5" stroke-linecap="round"/>`;
  for (let a = 118; a <= 422; a += 19) { const t = a * Math.PI / 180, x = cx + 78 * Math.cos(t), y = cy + 35 * Math.sin(t); gongs.push([x, y]); }
  gongs.sort((a, b) => a[1] - b[1]);
  const g = gongs.map(([x, y]) => { const s = .8 + (y - 43) / 70 * .45; return `<g transform="translate(${f1(x)} ${f1(y)}) scale(${f1(s)})"><ellipse rx="10" ry="7" fill="url(#gGong)" stroke="#6A4A0C" stroke-width=".8"/><ellipse cy="-1" rx="4" ry="3" fill="#F3D27A" stroke="#7D570F" stroke-width=".8"/></g>`; }).join('');
  return ring + g + stick(176, 22, 152, 94, 5.5, '#F1E4C8') + rip(152, 104, 11);
}
function khim() {
  let str = '', br = '';
  for (let i = 0; i < 14; i++) { const y = 44 + i * 4.6, f = (y - 36) / 72, xl = 36 - 24 * f + 4, xr = 164 + 24 * f - 4; str += `<line x1="${f1(xl)}" y1="${f1(y)}" x2="${f1(xr)}" y2="${f1(y)}" stroke="#EEF0F2" stroke-width=".8"/>`; if (i % 2 === 0) { br += `<rect x="${f1(78 - 8 * f)}" y="${f1(y - 1.5)}" width="4" height="3" fill="#F3E3BE"/>`; } else { br += `<rect x="${f1(124 + 8 * f)}" y="${f1(y - 1.5)}" width="4" height="3" fill="#F3E3BE"/>`; } }
  const rose = (x, y) => `<circle cx="${x}" cy="${y}" r="9" fill="#5A3214"/><circle cx="${x}" cy="${y}" r="6" fill="none" stroke="#E9C38B" stroke-dasharray="2 2"/>`;
  return `<path d="M34 34 L166 34 L192 112 L8 112 Z" fill="url(#gW)" stroke="#4A2A10" stroke-width="1.4"/>
<path d="M40 40 L160 40 L182 106 L18 106 Z" fill="#C88A4C"/>${rose(64, 74)}${rose(136, 74)}${str}${br}
<g class="hit" style="transform-origin:40px 8px"><line x1="40" y1="8" x2="88" y2="58" stroke="#D9B178" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="90" cy="60" rx="4" ry="2.6" fill="#7A4A22"/></g>
<line x1="160" y1="10" x2="124" y2="30" stroke="#D9B178" stroke-width="2.4" stroke-linecap="round"/><ellipse cx="122" cy="31" rx="4" ry="2.6" fill="#7A4A22"/>${rip(90, 63, 9)}`;
}
function ching() {
  return `<path d="M42 76 Q24 30 70 28 Q100 26 130 28 Q176 30 158 76" fill="none" stroke="#B3362C" stroke-width="2.4"/>
<path d="M44 78 Q44 54 66 54 L70 54 L70 102 L66 102 Q44 102 44 78Z" fill="url(#gGong)" stroke="#6A4A0C"/><ellipse cx="70" cy="78" rx="6" ry="24" fill="#F6DC8A" stroke="#7D570F"/>
<g class="clash"><path d="M156 78 Q156 54 134 54 L130 54 L130 102 L134 102 Q156 102 156 78Z" fill="url(#gGong)" stroke="#6A4A0C"/><ellipse cx="130" cy="78" rx="6" ry="24" fill="#F6DC8A" stroke="#7D570F"/></g>
${rip(100, 78, 14)}<text x="100" y="128" text-anchor="middle" font-size="11" fill="#7A6A5E">ฉิ่ง (เปิด) · ฉับ (ปิด)</text>`;
}
function pi() {
  const holes = [0, 1, 2, 3, 4, 5].map(i => `<ellipse cx="${74 + i * 10.5}" cy="70" rx="2.6" ry="2.2" fill="#140A04"/>`).join('');
  const rings = [40, 52, 148, 160].map(x => `<path d="M${x} ${x < 100 ? 60 + (x - 40) * -.2 : 57 + (x - 148) * .3} Q${x + 2} 70 ${x} ${x < 100 ? 80 - (x - 40) * -.2 : 83 - (x - 148) * .3}" fill="none" stroke="#E8C28B" stroke-width="1.6"/>`).join('');
  return `<path d="M18 63 Q100 44 182 63 L182 77 Q100 96 18 77 Z" fill="url(#gRw)" stroke="#1C0C04" stroke-width="1.2"/>
<path d="M30 63 Q100 50 170 63" fill="none" stroke="#B06A3E" stroke-width="2" opacity=".6"/>${rings}${holes}
<rect x="6" y="67" width="12" height="6" rx="1" fill="#E9D3A4"/><rect x="12" y="66" width="6" height="8" fill="#B3362C"/>
${air(184, 70, 16, 0)}`;
}
function khlui() {
  const holes = [0, 1, 2, 3, 4, 5, 6].map(i => `<circle cx="${82 + i * 12.5}" cy="69" r="2.8" fill="#2A170A"/>`).join('');
  return `<rect x="10" y="60" width="180" height="18" rx="9" fill="url(#gWl)" stroke="#8C6A3A" stroke-width="1.2"/>
<path d="M20 66 Q40 63 56 67 M110 66 Q128 63 140 67 M150 72 Q166 70 176 73" fill="none" stroke="#8C5A2A" stroke-width="1.6" opacity=".55"/>
<rect x="62" y="60" width="3" height="18" fill="#A97738" opacity=".7"/><rect x="128" y="60" width="3" height="18" fill="#A97738" opacity=".7"/>
<rect x="10" y="60" width="10" height="18" rx="5" fill="#6E4520"/><rect x="34" y="64" width="8" height="5" rx="1" fill="#2A170A"/>
${holes}${air(38, 62, 4, -18)}`;
}
function khaen() {
  let p = '';
  for (let i = 0; i < 14; i++) { const x = 66 + i * 5, d = Math.abs(i - 6.5), t = 8 + d * 3.2, b = 132 - d * 2; p += `<rect x="${x}" y="${f1(t)}" width="4.4" height="${f1(b - t)}" rx="2" fill="url(#gWl)" stroke="#8C6A3A" stroke-width=".5"/>`; }
  return `${p}<rect x="64" y="38" width="72" height="4" fill="#5A3214"/><rect x="64" y="118" width="72" height="4" fill="#5A3214"/>
<ellipse cx="100" cy="92" rx="26" ry="11" fill="url(#gRw)" stroke="#1C0C04"/><path d="M62 88 L76 89 L76 95 L62 96 Q56 92 62 88Z" fill="#3A1A0A"/>
${air(80, 14, 0, -14)}${air(120, 14, 0, -14)}`;
}
function wot() {
  let p = ''; const L = [30, 46, 38, 52, 34, 48, 40, 54, 32, 44, 36, 50];
  L.forEach((l, i) => { const a = i / 12 * Math.PI * 2 + .2, x2 = 100 + Math.cos(a) * l * .9, y2 = 72 + Math.sin(a) * l * .9; p += `<line x1="100" y1="72" x2="${f1(x2)}" y2="${f1(y2)}" stroke="#8C6A3A" stroke-width="7" stroke-linecap="round"/><line x1="100" y1="72" x2="${f1(x2)}" y2="${f1(y2)}" stroke="#E2BC82" stroke-width="5" stroke-linecap="round"/>`; });
  return `<rect x="98" y="8" width="4" height="128" rx="2" fill="#6E4520"/>${p}<ellipse cx="100" cy="72" rx="13" ry="11" fill="#2E1E12"/><ellipse cx="97" cy="69" rx="4" ry="3" fill="#5A4030"/>${air(150, 40, 14, -10)}`;
}
function phin() {
  return `<path d="M34 62 Q34 104 64 104 Q94 104 94 62 Z" fill="url(#gGourd)" stroke="#6A3A12"/><ellipse cx="64" cy="62" rx="30" ry="5.5" fill="#3A2210"/>
<line x1="64" y1="56" x2="64" y2="58" stroke="#3A2210" stroke-width="2"/>
<line x1="14" y1="56" x2="186" y2="48" stroke="#6E3D1A" stroke-width="7" stroke-linecap="round"/>
<path d="M184 48 Q196 40 190 30" fill="none" stroke="#4A2A10" stroke-width="5" stroke-linecap="round"/>
<line x1="20" y1="50.5" x2="184" y2="43" stroke="#F7F1E2" stroke-width="1"/><rect x="118" y="44" width="4" height="5" fill="#F0E0B8"/>
<path class="vib" d="M24 50.3 Q102 42 182 43.2" stroke="#C0623A" stroke-width="1.5" fill="none"/>`;
}
function taphon() {
  let lace = 'M44 54'; for (let i = 0; i < 12; i++) lace += ` L${50 + i * 9.6} ${i % 2 ? 54 - (i < 6 ? i : 11 - i) * .9 : 102 + (i < 6 ? i : 11 - i) * .9}`;
  return `<line x1="64" y1="104" x2="50" y2="134" stroke="#4A2A10" stroke-width="5"/><line x1="140" y1="104" x2="154" y2="134" stroke="#4A2A10" stroke-width="5"/><rect x="44" y="124" width="116" height="5" fill="#4A2A10"/>
<path d="M40 48 Q102 34 164 50 L164 104 Q102 120 40 106 Z" fill="url(#gW)" stroke="#4A2A10" stroke-width="1.3"/>
<path d="${lace}" fill="none" stroke="#5A2E10" stroke-width="1.8"/>
<ellipse cx="40" cy="77" rx="11" ry="29" fill="url(#gSk)" stroke="#4A2A10" stroke-width="1.5"/><ellipse cx="164" cy="77" rx="9" ry="27" fill="url(#gSk)" stroke="#4A2A10" stroke-width="1.5"/>
<circle cx="40" cy="77" r="5" fill="#3A2A20" opacity=".6"/>${rip(40, 77, 14)}`;
}

/* ---------- Western: strings ---------- */
const VBODY = 'M30 0 C46 0 54 6 54 18 C54 28 45 32 45 40 C45 48 58 52 58 68 C58 88 46 100 30 100 C14 100 2 88 2 68 C2 52 15 48 15 40 C15 32 6 28 6 18 C6 6 14 0 30 0 Z';
function vio(endpin) {
  return `<path d="${VBODY}" fill="url(#gVio)" stroke="#3A1606" stroke-width="1.6"/>
<path d="M30 3 C44 3 51 8 51 18" fill="none" stroke="#F2A862" stroke-width="1.4" opacity=".6"/>
<path d="M18 44 Q14 52 19 60 Q22 64 19 68" fill="none" stroke="#1A0A02" stroke-width="1.6"/><path d="M42 44 Q46 52 41 60 Q38 64 41 68" fill="none" stroke="#1A0A02" stroke-width="1.6"/>
<rect x="25.5" y="-48" width="9" height="88" rx="3" fill="#141414"/>
<path d="M27 -48 L33 -48 L33 -56 Q38 -58 37 -64 Q35 -70 30 -68 Q25 -66 27 -60Z" fill="#7A3A10"/>
<rect x="22" y="-60" width="4" height="2.4" fill="#2A170A"/><rect x="34" y="-58" width="4" height="2.4" fill="#2A170A"/><rect x="22" y="-54" width="4" height="2.4" fill="#2A170A"/><rect x="34" y="-52" width="4" height="2.4" fill="#2A170A"/>
<rect x="22" y="62" width="16" height="3" rx="1" fill="#E9D3A4"/>
<path d="M25 72 L35 72 L33 94 L27 94Z" fill="#141414"/>
${[0, 1, 2, 3].map(i => `<line x1="${27.6 + i * 1.6}" y1="-48" x2="${26 + i * 2.7}" y2="78" stroke="#F1F1F1" stroke-width=".55"/>`).join('')}
${endpin ? '<line x1="30" y1="100" x2="30" y2="122" stroke="#8C949C" stroke-width="2.4"/>' : ''}`;
}
function violin() {
  return `<g transform="translate(104 84) rotate(-58) scale(.78) translate(-30 -40)">${vio(false)}</g>
<g transform="translate(100 86) rotate(32)"><g class="bow"><line x1="-82" y1="0" x2="72" y2="0" stroke="#4A2A12" stroke-width="2.6" stroke-linecap="round"/><line x1="-78" y1="3" x2="68" y2="3" stroke="#F3EBDD" stroke-width="1.2"/><rect x="-86" y="-3" width="9" height="8" rx="1.5" fill="#1A0E06"/></g></g>`;
}
function cello() {
  return `<g transform="translate(76 52) scale(.74)">${vio(true)}</g>
<g transform="translate(98 104) rotate(-6)"><g class="bow"><line x1="-74" y1="0" x2="74" y2="0" stroke="#4A2A12" stroke-width="2.6" stroke-linecap="round"/><line x1="-70" y1="3" x2="70" y2="3" stroke="#F3EBDD" stroke-width="1.2"/><rect x="-80" y="-3" width="9" height="8" rx="1.5" fill="#1A0E06"/></g></g>`;
}
function guitar() {
  return `<g transform="translate(6 30)"><path d="M0 40 C0 8 30 -2 50 10 C62 17 70 17 82 12 C106 2 126 18 126 40 C126 62 106 78 82 68 C70 63 62 63 50 70 C30 82 0 72 0 40Z" fill="url(#gWl)" stroke="#6A4518" stroke-width="1.6"/>
<circle cx="90" cy="40" r="13" fill="#1E120A"/><circle cx="90" cy="40" r="16" fill="none" stroke="#7A4A22" stroke-width="2"/>
<rect x="28" y="32" width="7" height="16" rx="2" fill="#3A2210"/></g>
<rect x="128" y="64" width="56" height="12" fill="#5A3214"/>${[0, 1, 2, 3, 4, 5, 6].map(i => `<line x1="${136 + i * 7}" y1="64" x2="${136 + i * 7}" y2="76" stroke="#D9DDE1" stroke-width="1"/>`).join('')}
<path d="M184 62 L198 58 L198 82 L184 78Z" fill="#3A2210"/>
${[0, 1, 2, 3, 4, 5].map(i => `<line x1="38" y1="${64.5 + i * 2.2}" x2="186" y2="${65 + i * 2}" stroke="#F1F1F1" stroke-width=".7"/>`).join('')}
<path class="vib" d="M44 70.2 Q114 64 184 70" stroke="#C0623A" stroke-width="1.4" fill="none"/>`;
}
function harp() {
  let s = '';
  for (let i = 0; i < 14; i++) { const x = 48 + i * 8.2, ty = x < 100 ? 24 - Math.sin((x - 34) / 66 * Math.PI) * 10 + (x - 34) * .03 : 26 + Math.sin((x - 100) / 68 * Math.PI) * 12, by = 128 - (x - 56) * 98 / 112; if (by > ty + 6) s += `<line x1="${f1(x)}" y1="${f1(ty)}" x2="${f1(x)}" y2="${f1(by)}" stroke="${i % 7 === 3 ? '#C0392B' : '#F2EEE6'}" stroke-width="1"/>`; }
  return `<rect x="22" y="124" width="70" height="9" rx="2" fill="url(#gBr)"/><rect x="28" y="22" width="9" height="106" rx="2" fill="url(#gBrh)"/>
<path d="M28 22 Q32 8 44 14" fill="#C9A24A"/>
<path d="M168 30 L52 128" stroke="url(#gW)" stroke-width="16" stroke-linecap="round"/><path d="M168 30 L52 128" stroke="#B7773A" stroke-width="16" stroke-linecap="round" opacity=".9"/>
${s}<path d="M32 24 Q66 4 100 26 Q134 46 170 28" fill="none" stroke="#6E3D1A" stroke-width="9" stroke-linecap="round"/>
<line class="vibx" x1="88" y1="22" x2="88" y2="81" stroke="#C0623A" stroke-width="1.6"/><line class="vibx" x1="113" y1="32" x2="113" y2="60" stroke="#C0623A" stroke-width="1.6"/>`;
}
/* ---------- Western: woodwind ---------- */
function flute() {
  const keys = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle cx="${70 + i * 12}" cy="68.5" r="4.4" fill="url(#gSi)" stroke="#6E767E" stroke-width=".7"/>`).join('');
  return `<rect x="8" y="64" width="186" height="9" rx="4" fill="url(#gSi)" stroke="#6E767E" stroke-width=".8"/>
<line x1="60" y1="62" x2="182" y2="62" stroke="#9AA2AA" stroke-width="1.4"/>${keys}
<ellipse cx="30" cy="67" rx="7" ry="4" fill="url(#gSi)" stroke="#6E767E"/><ellipse cx="30" cy="67" rx="2.6" ry="1.6" fill="#333"/>
<rect x="54" y="63" width="3" height="11" fill="#9AA2AA"/><rect x="150" y="63" width="3" height="11" fill="#9AA2AA"/>${air(30, 58, 10, -12)}`;
}
function clarinet() {
  const k = [0, 1, 2, 3, 4, 5, 6, 7].map(i => `<circle cx="${56 + i * 12.5}" cy="70" r="${i % 3 ? 2.6 : 3.6}" fill="${i % 3 ? '#0A0A0A' : 'url(#gSi)'}" stroke="#8C949C" stroke-width="1"/>`).join('');
  return `<path d="M6 66.5 L28 64 L28 76 L6 73.5Z" fill="#111"/><rect x="18" y="63" width="7" height="14" rx="1" fill="url(#gSi)"/>
<rect x="28" y="62.5" width="12" height="15" rx="3" fill="url(#gBk)"/><rect x="40" y="64" width="116" height="12" fill="url(#gBk)"/>
<rect x="40" y="62.5" width="3" height="15" fill="url(#gSi)"/><rect x="96" y="62.5" width="3" height="15" fill="url(#gSi)"/>
<path d="M154 63 Q176 60 194 46 L194 94 Q176 80 154 77 Z" fill="url(#gBk)"/><ellipse cx="194" cy="70" rx="3" ry="24" fill="#2E2E2E"/>
<line x1="50" y1="76.5" x2="150" y2="76.5" stroke="#BFC6CD" stroke-width="1.2"/>${k}${air(190, 46, 6, -16)}`;
}
function oboe() {
  const k = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<circle cx="${50 + i * 11}" cy="69" r="${i % 2 ? 2.2 : 3}" fill="${i % 2 ? '#0A0A0A' : 'url(#gSi)'}" stroke="#8C949C" stroke-width=".8"/>`).join('');
  return `<path d="M4 67.5 L16 66.8 L16 71.2 L4 70.5Z" fill="#D8B77A"/><line x1="4" y1="69" x2="16" y2="69" stroke="#8C6A3A" stroke-width=".6"/>
<rect x="16" y="65.8" width="8" height="6.4" rx="1" fill="#B3362C"/><rect x="24" y="66" width="6" height="6" fill="#C9A574"/>
<path d="M30 65.5 L166 64.5 L166 73.5 L30 72.5 Z" fill="url(#gBk)"/>
<path d="M60 63 L160 62 M60 75 L160 76" stroke="#BFC6CD" stroke-width="1"/>${k}
<path d="M164 64 Q178 62 186 56 L186 82 Q178 76 164 74 Z" fill="url(#gBk)"/><ellipse cx="186" cy="69" rx="2.4" ry="13" fill="#2E2E2E"/>
<text x="10" y="58" font-size="9" fill="#7A6A5E">ลิ้นคู่</text><line x1="12" y1="60" x2="10" y2="66" stroke="#7A6A5E" stroke-width=".8"/>${air(184, 56, 8, -12)}`;
}
function ehorn() {
  const k = [0, 1, 2, 3, 4, 5, 6, 7, 8].map(i => `<circle cx="${58 + i * 11.5}" cy="78" r="${i % 2 ? 2.2 : 3}" fill="${i % 2 ? '#0A0A0A' : 'url(#gSi)'}" stroke="#8C949C" stroke-width=".8"/>`).join('');
  return `<path d="M10 40 L20 39.4 L20 43.4 L10 42.6Z" fill="#D8B77A"/><rect x="20" y="38.6" width="6" height="5.6" fill="#B3362C"/>
<path d="M26 41.4 Q42 42 44 56 Q46 72 50 74" fill="none" stroke="url(#gSih)" stroke-width="3"/><path d="M26 41.4 Q42 42 44 56 Q46 72 50 74" fill="none" stroke="#BFC6CD" stroke-width="2.4"/>
<path d="M48 73.5 L162 72.5 L162 83.5 L48 82.5 Z" fill="url(#gWh)"/><path d="M48 73.5 L162 72.5 L162 83.5 L48 82.5 Z" fill="#3A1A0A" opacity=".75"/>${k}
<path d="M160 72 Q172 60 186 68 Q196 78 186 88 Q172 96 160 84Z" fill="#3A1A0A"/><ellipse cx="176" cy="78" rx="7" ry="9" fill="#2A1206" opacity=".7"/>
<text x="118" y="106" font-size="10" fill="#7A6A5E" text-anchor="middle">ปลายกระเปาะ · ท่อลมโค้ง</text>`;
}
function bassoon() {
  const k = [0, 1, 2, 3, 4].map(i => `<circle cx="104" cy="${30 + i * 14}" r="2.4" fill="url(#gSi)" stroke="#8C949C" stroke-width=".7"/>`).join('');
  return `<rect x="96" y="4" width="18" height="118" rx="3" fill="url(#gWh)"/><rect x="96" y="4" width="18" height="118" rx="3" fill="#6E2E1A" opacity=".55"/>
<rect x="94" y="4" width="22" height="5" rx="1.5" fill="url(#gSih)"/><rect x="80" y="50" width="15" height="72" rx="3" fill="#7A3620"/>
<path d="M78 108 L118 108 L118 128 Q118 136 108 136 L88 136 Q78 136 78 128Z" fill="#5E2614"/><rect x="78" y="112" width="40" height="3" fill="url(#gSih)"/>
<path d="M87 52 Q86 38 70 34 Q56 30 46 36" fill="none" stroke="#BFC6CD" stroke-width="2.6"/>
<path d="M36 36 L46 34.5 L46 38.5 L36 38Z" fill="#D8B77A"/><rect x="44" y="34" width="4" height="5" fill="#B3362C"/>${k}
<text x="26" y="60" font-size="9" fill="#7A6A5E">ลิ้นคู่</text>${air(105, 2, 0, -10)}`;
}
function sax() {
  const keys = [0, 1, 2, 3, 4, 5].map(i => `<circle cx="${77 - i * 1.6}" cy="${50 + i * 11}" r="3.6" fill="#F4EEDD" stroke="#9C7218" stroke-width="1.2"/>`).join('');
  return `<path d="M74 34 L62 108 Q60 130 86 131 L118 131 Q142 130 143 108 L147 70 Q151 54 170 44 L140 36 Q134 52 130 68 L125 106 Q123 114 113 114 L92 114 Q84 114 85 106 L90 34 Z" fill="url(#gBrh)" stroke="#7A5510" stroke-width="1.2"/>
<path d="M76 36 Q66 104 68 112" fill="none" stroke="#FFF2C2" stroke-width="2" opacity=".6"/>
<ellipse cx="155" cy="40" rx="16" ry="5.5" transform="rotate(16 155 40)" fill="#5A3E0A" stroke="#F3D27A" stroke-width="2"/>
<path d="M82 34 Q80 16 56 18 L44 20" fill="none" stroke="#C9A24A" stroke-width="5.5"/><rect x="34" y="17" width="12" height="6" rx="2" fill="#111"/>${keys}
${wave(170, 36, -60)}`;
}
/* ---------- Western: brass ---------- */
function trumpet() {
  return `<rect x="4" y="64" width="16" height="5" rx="2" fill="url(#gSi)"/>
<path d="M60 88 L60 104 Q60 112 68 112 L114 112 Q122 112 122 104 L122 88" fill="none" stroke="#C9A24A" stroke-width="5"/>
<path d="M66 66 L36 66 Q26 66 26 56 Q26 46 36 46 L116 46" fill="none" stroke="#C9A24A" stroke-width="5"/>
<line x1="20" y1="66.5" x2="70" y2="66.5" stroke="#D6A73F" stroke-width="5.5"/>
${[74, 90, 106].map(x => `<rect x="${x}" y="50" width="12" height="40" rx="2" fill="url(#gBrh)" stroke="#7A5510" stroke-width=".8"/><rect x="${x + 3}" y="42" width="6" height="8" fill="url(#gSi)"/><ellipse cx="${x + 6}" cy="41" rx="6" ry="2.4" fill="#F4EEDD" stroke="#9C7218"/>`).join('')}
<path d="M118 63 L150 61 Q172 58 186 38 L186 94 Q172 74 150 71 L118 70 Z" fill="url(#gBr)" stroke="#7A5510" stroke-width="1"/><ellipse cx="186" cy="66" rx="4" ry="28" fill="url(#gBell)"/>${wave(190, 66)}`;
}
function trombone() {
  return `<path d="M120 94 L170 94 Q186 94 186 76 Q186 58 170 58 L72 58" fill="none" stroke="#D6A73F" stroke-width="5"/>
<path d="M74 55 Q54 54 40 34 L40 82 Q54 62 74 61Z" fill="url(#gBr)" stroke="#7A5510"/><ellipse cx="40" cy="58" rx="4" ry="24" fill="url(#gBell)"/>
<line x1="92" y1="82" x2="128" y2="82" stroke="#C9A24A" stroke-width="4"/><line x1="92" y1="94" x2="122" y2="94" stroke="#C9A24A" stroke-width="4"/>
<rect x="126" y="79" width="12" height="5" rx="2" fill="url(#gSi)"/>
<g class="slide"><path d="M100 82 L22 82 Q12 82 12 88 Q12 94 22 94 L100 94" fill="none" stroke="#E2B44C" stroke-width="5.5"/><rect x="60" y="80" width="4" height="16" fill="#9C7218"/></g>
${wave(34, 58, 180)}`;
}
function euph() {
  return `<path d="M144 50 L144 110 Q144 128 124 128 L102 128 Q84 128 84 110 L84 92" fill="none" stroke="#B8891F" stroke-width="17" stroke-linecap="round"/>
<path d="M144 50 L144 110 Q144 128 124 128 L102 128 Q84 128 84 110 L84 92" fill="none" stroke="#F0CE6A" stroke-width="5" opacity=".8"/>
<path d="M134 54 Q136 30 150 14 L184 8 Q166 30 158 56 Z" fill="url(#gBrh)" stroke="#7A5510"/>
<ellipse cx="167" cy="11" rx="18" ry="5" transform="rotate(-10 167 11)" fill="url(#gBell)" stroke="#F3D27A" stroke-width="1.5"/>
${[62, 72, 82, 92].map(x => `<rect x="${x}" y="56" width="9" height="38" rx="2" fill="url(#gBrh)" stroke="#7A5510" stroke-width=".8"/><rect x="${x + 2.5}" y="48" width="4" height="8" fill="url(#gSi)"/><ellipse cx="${x + 4.5}" cy="47" rx="5" ry="2" fill="#F4EEDD" stroke="#9C7218"/>`).join('')}
<path d="M62 70 Q40 70 36 50 L30 34" fill="none" stroke="#C9A24A" stroke-width="4"/><rect x="24" y="26" width="9" height="9" rx="2" fill="url(#gSi)" transform="rotate(-20 28 30)"/>
<path d="M102 94 L102 110 Q102 116 112 116 L126 116 Q132 116 132 108 L132 70" fill="none" stroke="#C9A24A" stroke-width="4"/>${wave(170, 0, -90)}`;
}
function sousa() {
  return `<circle cx="80" cy="84" r="42" fill="none" stroke="#B8891F" stroke-width="13"/><circle cx="80" cy="84" r="42" fill="none" stroke="#F0CE6A" stroke-width="4" opacity=".8"/>
<path d="M104 52 Q116 40 128 40 L132 56 Q118 58 112 64Z" fill="#C9A24A"/>
<ellipse cx="152" cy="44" rx="36" ry="38" fill="url(#gBr)" stroke="#7A5510" stroke-width="1.5"/><ellipse cx="154" cy="44" rx="29" ry="31" fill="url(#gBell)"/>
${[40, 50, 60].map(x => `<rect x="${x}" y="100" width="8" height="26" rx="2" fill="url(#gBrh)" stroke="#7A5510" stroke-width=".8"/><ellipse cx="${x + 4}" cy="99" rx="5" ry="2" fill="#F4EEDD" stroke="#9C7218"/>`).join('')}
<path d="M40 112 Q18 108 16 86" fill="none" stroke="#C9A24A" stroke-width="4"/><rect x="11" y="78" width="9" height="9" rx="2" fill="url(#gSi)"/>${wave(192, 44)}`;
}
function horn() {
  return `<circle cx="88" cy="70" r="42" fill="none" stroke="#C9A24A" stroke-width="7"/><circle cx="88" cy="70" r="32" fill="none" stroke="#D6A73F" stroke-width="5"/><circle cx="88" cy="70" r="23" fill="none" stroke="#B8891F" stroke-width="4"/>
<path d="M118 98 Q146 112 156 134 L198 134 Q170 116 126 88 Z" fill="url(#gBr)" stroke="#7A5510"/><ellipse cx="177" cy="133" rx="21" ry="5" fill="url(#gBell)"/>
${[[76, 58], [88, 54], [100, 58]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="6" fill="url(#gSi)" stroke="#6E767E"/><circle cx="${x}" cy="${y}" r="2" fill="#6E767E"/>`).join('')}
<path d="M70 50 L52 34 L34 26" fill="none" stroke="#C9A24A" stroke-width="3.5"/><rect x="24" y="20" width="10" height="8" rx="2" fill="url(#gSi)"/>${wave(186, 118, 40)}`;
}
/* ---------- Western: keyboard ---------- */
function keyRow(x0, y0, n, w, h, white = '#FBFAF6', black = '#111', bh = .6) {
  let s = ''; for (let i = 0; i < n; i++) s += `<rect x="${f1(x0 + i * w)}" y="${y0}" width="${f1(w)}" height="${h}" fill="${white}" stroke="#555" stroke-width=".35"/>`;
  for (let i = 0; i < n - 1; i++) { if ([2, 6].includes(i % 7)) continue; s += `<rect x="${f1(x0 + (i + 1) * w - w * .32)}" y="${y0}" width="${f1(w * .64)}" height="${f1(h * bh)}" fill="${black}"/>`; }
  return s;
}
function piano() {
  return `<path d="M22 64 L116 14 Q184 18 190 64 Z" fill="url(#gBk)" stroke="#000"/><path d="M30 63 L116 20 Q176 24 184 63Z" fill="#3A2A1C" opacity=".8"/>
<line x1="150" y1="64" x2="138" y2="30" stroke="#222" stroke-width="2.4"/>
<path d="M16 64 L120 64 Q188 64 194 78 L194 96 L16 96 Z" fill="url(#gBk)" stroke="#000"/>
<rect x="16" y="66" width="98" height="14" fill="#1A1A1A"/>${keyRow(18, 67, 19, 5, 12)}<rect class="keyp" x="48" y="67" width="5" height="12" fill="#C0623A"/>
<rect x="22" y="96" width="7" height="30" fill="url(#gBk)"/><rect x="104" y="96" width="7" height="30" fill="url(#gBk)"/><rect x="178" y="96" width="7" height="30" fill="url(#gBk)"/>
<rect x="90" y="96" width="10" height="26" fill="#1A1A1A"/><rect x="86" y="120" width="18" height="4" fill="#C9A24A"/>${wave(150, 40, -90)}`;
}
function harpsi() {
  return `<path d="M16 66 L132 22 Q148 18 152 26 L190 88 Z" fill="#EAD9B4" stroke="#C9A24A" stroke-width="2"/>
<path d="M60 52 Q90 38 120 44 Q140 46 160 60 L176 86 L40 62 Z" fill="#9EB89A" opacity=".7"/><path d="M90 40 Q104 30 118 36" fill="none" stroke="#fff" stroke-width="3" opacity=".7"/>
<path d="M14 68 L134 68 L190 92 L190 104 L14 104 Z" fill="url(#gGrn)" stroke="#C9A24A" stroke-width="2"/>
<rect x="14" y="68" width="74" height="22" fill="#2E2014"/>
${keyRow(16, 70, 14, 5, 8, '#1A1410', '#F3EBDA', .62)}${keyRow(16, 80, 14, 5, 8, '#1A1410', '#F3EBDA', .62)}
${[0, 1, 2, 3, 4].map(i => `<line class="${i === 2 ? 'vib' : ''}" x1="${92 + i * 3}" y1="${74 + i * 2}" x2="${186 - i * 2}" y2="${96 - i * .2}" stroke="#E8DFC8" stroke-width=".7"/>`).join('')}
<path d="M98 80 Q140 88 180 94" stroke="#C0623A" stroke-width="1.4" fill="none" class="vib"/>
${[22, 80, 176].map(x => `<rect x="${x}" y="104" width="5" height="26" fill="#22443A"/><circle cx="${x + 2.5}" cy="116" r="4" fill="#C9A24A"/><circle cx="${x + 2.5}" cy="131" r="2.5" fill="#C9A24A"/>`).join('')}
<text x="52" y="122" font-size="9" fill="#7A6A5E" text-anchor="middle">ลิ่มนิ้ว 2 ชั้น</text>`;
}
function organ() {
  let p = ''; for (let i = 0; i < 13; i++) { const x = 38 + i * 10, d = Math.abs(i - 6), t = 8 + d * 4.6; p += `<rect x="${x}" y="${f1(t)}" width="8" height="${f1(68 - t)}" rx="1" fill="url(#gSih)" stroke="#6E767E" stroke-width=".5"/><path d="M${x + 1} ${62 - d} L${x + 7} ${62 - d} L${x + 4} ${57 - d}Z" fill="#333"/>`; }
  return `${p}<rect x="28" y="68" width="144" height="62" rx="2" fill="url(#gW)" stroke="#4A2A10"/>
<rect x="48" y="80" width="104" height="9" fill="#222"/>${keyRow(50, 81, 20, 5, 8)}<rect x="48" y="94" width="104" height="9" fill="#222"/>${keyRow(50, 95, 20, 5, 8)}
${[0, 1, 2].map(i => `<circle cx="38" cy="${82 + i * 9}" r="3" fill="#F3EBDA"/><circle cx="162" cy="${82 + i * 9}" r="3" fill="#F3EBDA"/>`).join('')}
${wave(100, 4, -90)}`;
}
function accordion() {
  let pl = 'M0 0'; for (let i = 0; i <= 12; i++) pl += ` L${i * 6} ${i % 2 ? 4 : 0}`;
  let pleats = ''; for (let i = 0; i < 12; i++) pleats += `<rect x="${i * 6}" y="2" width="6" height="88" fill="${i % 2 ? '#1E1E1E' : '#3A3A3A'}"/>`;
  return `<g class="pan"><rect x="18" y="26" width="40" height="92" rx="4" fill="url(#gRed)" stroke="#5A0E0A"/>${[0, 1, 2, 3, 4, 5].map(r => [0, 1, 2].map(c => `<circle cx="${28 + c * 10}" cy="${40 + r * 13}" r="3.2" fill="#F4EEDD"/>`).join('')).join('')}<rect x="18" y="24" width="40" height="4" fill="url(#gSih)"/></g>
<g class="bel" style="transform-origin:130px 72px"><g transform="translate(58 26)">${pleats}<path d="${pl}" fill="none" stroke="#C9A24A" stroke-width="1"/><path d="${pl}" transform="translate(0 88)" fill="none" stroke="#C9A24A" stroke-width="1"/></g></g>
<rect x="130" y="22" width="34" height="100" rx="4" fill="url(#gRed)" stroke="#5A0E0A"/>
<g transform="translate(166 26) rotate(90)">${keyRow(0, 0, 16, 5.6, 16)}</g><rect x="130" y="20" width="34" height="4" fill="url(#gSih)"/>`;
}
function harmonica() {
  return `<rect x="16" y="52" width="168" height="36" rx="5" fill="url(#gSi)" stroke="#6E767E"/>
<rect x="18" y="64" width="164" height="12" fill="#3A2A1C"/>${[0, 1, 2, 3, 4, 5, 6, 7, 8, 9].map(i => `<rect x="${24 + i * 16}" y="66" width="10" height="8" rx="1" fill="#0A0A0A"/>`).join('')}
<line x1="22" y1="58" x2="178" y2="58" stroke="#fff" stroke-width="1.2" opacity=".7"/><text x="100" y="62" font-size="7" fill="#6E767E" text-anchor="middle">1 2 3 4 5 6 7 8 9 10</text>
${air(100, 96, 0, 16)}`;
}
/* ---------- Western: percussion ---------- */
function marimba() {
  let b = '';
  for (let i = 0; i < 14; i++) { const x = 16 + i * 12, h = 40 - i * 1.4, L = 58 - i * 3; b += `<rect x="${x + 2}" y="72" width="6" height="${f1(L)}" rx="3" fill="url(#gSih)"/><rect x="${x}" y="${f1(52 - h / 2)}" width="10" height="${f1(h)}" rx="2" fill="url(#gRw)" stroke="#1C0C04" stroke-width=".6"/><rect x="${x + 2}" y="${f1(53 - h / 2)}" width="2" height="${f1(h - 2)}" fill="#B06A3E" opacity=".55"/>`; }
  return `<rect x="10" y="68" width="180" height="5" fill="#4A2A10"/>${b}<rect x="10" y="128" width="180" height="4" fill="#4A2A10"/>
<circle cx="14" cy="135" r="3" fill="#333"/><circle cx="186" cy="135" r="3" fill="#333"/>
${stick(150, 4, 102, 38, 6.5, '#5E4B8B')}<g transform="translate(-20 0)">${stick(60, 2, 86, 36, 6.5, '#5E4B8B', '')}</g>${rip(102, 44, 10)}`;
}
function tbell() {
  let t = ''; for (let i = 0; i < 8; i++) { const x = 46 + i * 14, L = 104 - i * 5; t += `<line x1="${x + 4}" y1="20" x2="${x + 4}" y2="24" stroke="#555" stroke-width="1"/><rect x="${x}" y="24" width="8" height="${L}" rx="2" fill="url(#gSih)" stroke="#7C858E" stroke-width=".5"/><rect x="${x - 1}" y="24" width="10" height="5" rx="1" fill="url(#gBrh)"/>`; }
  return `<rect x="30" y="12" width="140" height="8" rx="2" fill="url(#gW)"/><rect x="30" y="12" width="7" height="124" fill="#4A2A10"/><rect x="163" y="12" width="7" height="124" fill="#4A2A10"/>${t}
${stick(118, 70, 88, 32, 5, '#E9D3A4')}${rip(88, 28, 10)}`;
}
function timpani() {
  return `<line x1="50" y1="104" x2="40" y2="134" stroke="#6E767E" stroke-width="4"/><line x1="150" y1="104" x2="160" y2="134" stroke="#6E767E" stroke-width="4"/><line x1="100" y1="118" x2="100" y2="134" stroke="#6E767E" stroke-width="4"/><rect x="84" y="128" width="30" height="7" rx="2" fill="#333"/>
<path d="M28 54 Q30 118 100 124 Q170 118 172 54 Z" fill="url(#gCu)" stroke="#5A2810"/>
<path d="M44 66 Q52 104 92 112" fill="none" stroke="#F6C89E" stroke-width="3" opacity=".5"/>
${[40, 70, 100, 130, 160].map(x => `<line x1="${x}" y1="58" x2="${x}" y2="${78 + (x === 100 ? 6 : 0)}" stroke="url(#gSih)" stroke-width="3"/>`).join('')}
<ellipse cx="100" cy="54" rx="73" ry="14" fill="url(#gSk)" stroke="#9AA2AA" stroke-width="3"/>
${stick(150, 14, 118, 50, 6, '#F1E4C8')}${rip(118, 54, 14)}`;
}
function drumset() {
  return `<line x1="24" y1="48" x2="24" y2="132" stroke="#9AA2AA" stroke-width="2"/><line x1="172" y1="34" x2="166" y2="132" stroke="#9AA2AA" stroke-width="2"/>
<ellipse cx="24" cy="46" rx="18" ry="3.5" fill="url(#gBr)"/><ellipse cx="24" cy="50" rx="18" ry="3.5" fill="url(#gBr)"/>
<ellipse cx="170" cy="32" rx="24" ry="4" transform="rotate(-8 170 32)" fill="url(#gBr)"/>
<circle cx="100" cy="98" r="32" fill="#8B1E1E"/><circle cx="100" cy="98" r="26" fill="url(#gSk)"/><text x="100" y="102" font-size="9" text-anchor="middle" fill="#8B1E1E" font-weight="700">BASS</text>
<rect x="68" y="46" width="28" height="18" rx="3" fill="#8B1E1E"/><ellipse cx="82" cy="46" rx="14" ry="4" fill="url(#gSk)" stroke="#9AA2AA"/>
<rect x="104" y="46" width="28" height="18" rx="3" fill="#8B1E1E"/><ellipse cx="118" cy="46" rx="14" ry="4" fill="url(#gSk)" stroke="#9AA2AA"/>
<rect x="138" y="80" width="34" height="38" rx="3" fill="#8B1E1E"/><ellipse cx="155" cy="80" rx="17" ry="5" fill="url(#gSk)" stroke="#9AA2AA"/><line x1="142" y1="118" x2="140" y2="134" stroke="#9AA2AA" stroke-width="2"/><line x1="168" y1="118" x2="170" y2="134" stroke="#9AA2AA" stroke-width="2"/>
<rect x="34" y="80" width="36" height="16" rx="2" fill="url(#gSih)"/><ellipse cx="52" cy="80" rx="18" ry="5" fill="url(#gSk)" stroke="#9AA2AA"/><line x1="52" y1="96" x2="44" y2="134" stroke="#9AA2AA" stroke-width="2"/><line x1="52" y1="96" x2="60" y2="134" stroke="#9AA2AA" stroke-width="2"/>
<g class="hit" style="transform-origin:86px 30px"><line x1="86" y1="30" x2="54" y2="76" stroke="#D9B178" stroke-width="3" stroke-linecap="round"/></g>${rip(54, 80, 12)}`;
}
function bongo() {
  return `<path d="M36 56 L46 126 L102 126 L112 56 Z" fill="url(#gW)" stroke="#4A2A10"/><path d="M118 64 L126 122 L170 122 L178 64 Z" fill="url(#gW)" stroke="#4A2A10"/>
<rect x="106" y="80" width="18" height="18" rx="2" fill="#4A2A10"/>
<ellipse cx="74" cy="56" rx="38" ry="10" fill="url(#gSk)" stroke="url(#gSih)" stroke-width="4"/><ellipse cx="148" cy="64" rx="30" ry="8" fill="url(#gSk)" stroke="url(#gSih)" stroke-width="4"/>
${[46, 74, 102].map(x => `<rect x="${x - 2}" y="62" width="4" height="22" fill="url(#gSih)"/>`).join('')}${[126, 148, 170].map(x => `<rect x="${x - 2}" y="70" width="4" height="18" fill="url(#gSih)"/>`).join('')}
${rip(74, 56, 16)}${rip(148, 64, 12)}`;
}

/* ---------- catalogue ---------- */
// cat: Thai = ดีด/สี/ตี/เป่า · Western fam = S/W/B/K/P
const INS = {
  jakhe: { th: 'จะเข้', cat: 'ดีด', d: jakhe, f: 'ใช้ไม้ดีดสาย · รูปร่างคล้ายจระเข้ · อยู่ในวงเครื่องสาย และวงมโหรี' },
  krajappi: { th: 'กระจับปี่', cat: 'ดีด', d: krajappi, f: '★ ชื่อมี "ปี่" แต่ไม่ได้เป่า เป็นเครื่องดีด · ใช้ไม้ดีดสาย', star: 1 },
  phin: { th: 'พิณน้ำเต้า', cat: 'ดีด', d: phin, f: 'สายเดียว มีผลน้ำเต้าครึ่งลูกเป็นกล่องเสียง' },
  sodueng: { th: 'ซอด้วง', cat: 'สี', d: sodueng, f: 'กะโหลกทรงกระบอก เสียงแหลม · ผู้นำวงเครื่องสาย คู่กับขลุ่ย' },
  sou: { th: 'ซออู้', cat: 'สี', d: sou, f: 'กะโหลกทำจากกะลามะพร้าว เสียงทุ้ม' },
  sosamsai: { th: 'ซอสามสาย', cat: 'สี', d: sosamsai, f: 'มี 3 สาย · ผู้นำวงมโหรี · ร.2 ซอสามสาย "ซอสายฟ้าฟาด"' },
  salo: { th: 'สะล้อ', cat: 'สี', d: salo, f: 'เครื่องสีพื้นบ้านภาคเหนือ · มักเป็นตัวลวงในข้อสอบ' },
  ranat: { th: 'ระนาดเอก', cat: 'ตี', d: ranat, f: 'รางโค้งคล้ายเรือ ลูกระนาดไม้ · นำวงปี่พาทย์' },
  khong: { th: 'ฆ้องวงใหญ่', cat: 'ตี', d: khong, f: 'ลูกฆ้องเรียงบนร้านวงกลม · ดำเนินทำนองหลักของวงปี่พาทย์' },
  khim: { th: 'ขิม', cat: 'ตี', d: khim, f: 'กับดัก: มีสาย แต่ใช้ไม้ตี → เครื่องตี' },
  ching: { th: 'ฉิ่ง', cat: 'ตี', d: ching, f: '★ คุมอัตราจังหวะ · สามชั้น ช้า · สองชั้น กลาง · ชั้นเดียว เร็ว', star: 1 },
  taphon: { th: 'ตะโพน', cat: 'ตี', d: taphon, f: 'กลองสองหน้า · ควบคุมจังหวะหน้าทับในวงปี่พาทย์' },
  pi: { th: 'ปี่ใน', cat: 'เป่า', d: pi, f: 'ลำตัวป่องกลาง ลิ้นปี่ทำจากใบตาล · ผู้นำวงปี่พาทย์ คู่กับระนาดเอก' },
  khlui: { th: 'ขลุ่ย', cat: 'เป่า', d: khlui, f: 'ท่อไม้ไผ่มีรูนิ้ว · ผู้นำวงเครื่องสาย คู่กับซอด้วง' },
  khaen: { th: 'แคน', cat: 'เป่า', d: khaen, f: 'ลูกแคนไม้ไผ่ต่อเต้า · เครื่องเป่าพื้นบ้านอีสาน' },
  wot: { th: 'โหวด', cat: 'เป่า', d: wot, f: 'ลูกโหวดเรียงรอบแกน · เครื่องเป่าพื้นบ้านอีสาน' },
  violin: { th: 'Violin', cat: 'S', d: violin, f: '★ String แบบสี · เสียงสูงสุดในกลุ่มสาย', star: 1 },
  cello: { th: 'Cello', cat: 'S', d: cello, f: '★ String แบบสี · ตั้งพื้น นั่งเล่น', star: 1 },
  guitar: { th: 'Guitar', cat: 'S', d: guitar, f: 'String แบบดีด' },
  harp: { th: 'Harp', cat: 'S', d: harp, f: 'String แบบดีด' },
  flute: { th: 'Flute', cat: 'W', d: flute, f: 'Woodwind ไม่มีลิ้น · ทำจากโลหะแต่เป็น Woodwind' },
  clarinet: { th: 'Clarinet', cat: 'W', d: clarinet, f: 'Woodwind ลิ้นเดี่ยว · ปากเป่าดำ ปลายบานกว้าง' },
  sax: { th: 'Saxophone', cat: 'W', d: sax, f: 'Woodwind ลิ้นเดี่ยว · ทำจากทองเหลืองแต่เป็น Woodwind' },
  oboe: { th: 'Oboe', cat: 'W', d: oboe, f: '★ Woodwind ลิ้นคู่ Double reed · ท่อตรงเรียว', star: 1 },
  ehorn: { th: 'English horn', cat: 'W', d: ehorn, f: '★ Woodwind ลิ้นคู่ · ชื่ออื่น Cor anglais · ปลายเป็นกระเปาะ', star: 1 },
  bassoon: { th: 'Bassoon', cat: 'W', d: bassoon, f: '★ Woodwind ลิ้นคู่ · ท่อยาวพับครึ่ง เสียงต่ำ', star: 1 },
  trumpet: { th: 'Trumpet', cat: 'B', d: trumpet, f: 'Brass · 3 ลูกสูบ เสียงสูงสดใส' },
  trombone: { th: 'Trombone', cat: 'B', d: trombone, f: 'Brass · ใช้ท่อสไลด์เลื่อนเปลี่ยนเสียง' },
  euph: { th: 'Euphonium', cat: 'B', d: euph, f: '★ Brass · หน้าตาเหมือน Tuba ตัวเล็ก ปากลำโพงหงายขึ้น', star: 1 },
  sousa: { th: 'Sousaphone', cat: 'B', d: sousa, f: 'Brass · คล้องรอบตัว ใช้ในวงเดินขบวน' },
  horn: { th: 'French horn', cat: 'B', d: horn, f: 'Brass · ท่อขดเป็นวงกลม' },
  piano: { th: 'Piano', cat: 'K', d: piano, f: 'Keyboard · ค้อน "ตี" สาย · เริ่มนิยมยุค Classic' },
  harpsi: { th: 'Harpsichord', cat: 'K', d: harpsi, f: '★ Keyboard ยุค Baroque · กลไก "ดีด" สาย · ลิ่มนิ้ว 2 ชั้น สีสลับกับเปียโน', star: 1 },
  organ: { th: 'Organ', cat: 'K', d: organ, f: 'Keyboard · ลมผ่านท่อโลหะ' },
  accordion: { th: 'Accordion', cat: 'K', d: accordion, f: 'Keyboard · หีบเพลงชัก' },
  harmonica: { th: 'Harmonica', cat: 'K', d: harmonica, f: 'Keyboard ตามสไลด์ · หีบเพลงปาก' },
  marimba: { th: 'Marimba', cat: 'P', d: marimba, f: 'Percussion · ลิ่มไม้ + ท่อกำทอน ใช้ไม้ตี' },
  tbell: { th: 'Tubular bell', cat: 'P', d: tbell, f: 'Percussion · ระฆังท่อ ใช้ค้อนตี' },
  timpani: { th: 'Timpani', cat: 'P', d: timpani, f: 'Percussion · กลองหม้อทองแดง มีระดับเสียง' },
  drumset: { th: 'Drumset', cat: 'P', d: drumset, f: 'Percussion · ส่วนหนึ่งของ Rhythm section · ใช้ในวง Jazz · Shadow · Combo' },
  bongo: { th: 'Bongo', cat: 'P', d: bongo, f: 'Percussion · กลองคู่ ใช้มือตี' }
};
const svgOf = (k, cls = '') => `<svg class="ins ${cls}" viewBox="0 0 200 140" role="img" aria-label="${INS[k].th}">${INS[k].d()}</svg>`;
