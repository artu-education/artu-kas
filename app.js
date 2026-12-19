(() => {
'use strict';
const KEY = 'artukas.v1';

/* ---------- Ikon (garis, 24x24) ---------- */
const P = {
  home:'<path d="M3 11l9-8 9 8"/><path d="M5 10v10h14V10"/><path d="M10 20v-6h4v6"/>',
  receipt:'<path d="M6 3h12v18l-3-2-3 2-3-2-3 2z"/><path d="M9 8h6M9 12h6"/>',
  chart:'<rect x="4" y="11" width="4.5" height="9" rx="1.4"/><rect x="9.8" y="4" width="4.5" height="16" rx="1.4"/><rect x="15.5" y="8" width="4.5" height="12" rx="1.4"/>',
  wallet:'<path d="M3 7a2 2 0 0 1 2-2h13v4"/><path d="M3 7v11a2 2 0 0 0 2 2h15V9H5a2 2 0 0 1-2-2z"/><circle cx="16.5" cy="14.5" r="1"/>',
  mountain:'<path d="M3 20l6-11 4 6 3-4 5 9z"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6"/>',
  down:'<path d="M17 7L7 17M7 17h9M7 17V8"/>',
  up:'<path d="M7 17L17 7M17 7H8M17 7v9"/>',
  clip:'<rect x="6" y="4" width="12" height="17" rx="2"/><path d="M9 4h6v3H9zM9 12h6M9 16h4"/>',
  help:'<circle cx="12" cy="12" r="9"/><path d="M9.5 9.5a2.5 2.5 0 1 1 3.5 2.3c-.7.4-1 1-1 1.7M12 17h.01"/>',
  sliders:'<path d="M4 6h8M18 6h2M4 12h2M12 12h8M4 18h10M20 18h0"/><circle cx="15" cy="6" r="2"/><circle cx="9" cy="12" r="2"/><circle cx="17" cy="18" r="2"/>',
  eye:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/>',
  eyeoff:'<path d="M2 12s4-7 10-7 10 7 10 7-4 7-10 7S2 12 2 12z"/><circle cx="12" cy="12" r="3"/><path d="M3 3l18 18"/>',
  right:'<path d="M9 6l6 6-6 6"/>', left:'<path d="M15 6l-6 6 6 6"/>',
  plus:'<path d="M12 5v14M5 12h14"/>', check:'<path d="M5 12l5 5 9-10"/>', x:'<path d="M6 6l12 12M18 6L6 18"/>',
  search:'<circle cx="11" cy="11" r="7"/><path d="M20 20l-4-4"/>',
  download:'<path d="M12 4v11M7 11l5 5 5-5M5 20h14"/>', upload:'<path d="M12 16V5M7 9l5-5 5 5M5 20h14"/>',
  trash:'<path d="M4 7h16M9 7V4h6v3M6 7l1 13h10l1-13"/>',
  shield:'<path d="M12 3l8 3v6c0 5-3.5 8-8 9-4.5-1-8-4-8-9V6z"/>',
  warn:'<path d="M12 3l10 18H2z"/><path d="M12 10v5M12 18v.5"/>',
  xc:'<circle cx="12" cy="12" r="9"/><path d="M9 9l6 6M15 9l-6 6"/>',
  okc:'<circle cx="12" cy="12" r="9"/><path d="M8 12l3 3 5-6"/>',
  bulb:'<path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>',
  utensils:'<path d="M7 3v8a2 2 0 0 0 2 2v8M5 3v6M9 3v6M17 21V3c-2 1-3 4-3 8h3"/>',
  car:'<path d="M5 16l1.5-6a2 2 0 0 1 2-1.5h7a2 2 0 0 1 2 1.5L19 16"/><rect x="3" y="16" width="18" height="4" rx="1.5"/><circle cx="7" cy="18" r=".8"/><circle cx="17" cy="18" r=".8"/>',
  bag:'<path d="M5 8h14l-1 12H6z"/><path d="M9 8a3 3 0 0 1 6 0"/>',
  zap:'<path d="M13 2L4 14h7l-1 8 9-12h-7z"/>',
  cross:'<path d="M10 4h4v6h6v4h-6v6h-4v-6H4v-4h6z"/>',
  book:'<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4zM20 4h-6a2 2 0 0 0-2 2v14a2 2 0 0 1 2-2h6z"/>',
  users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5M16 5a3.5 3.5 0 0 1 0 6.5M18 14.8c2.4.6 4 2.2 4 5.2"/>',
  film:'<rect x="3" y="5" width="18" height="14" rx="2"/><path d="M10 9.5v5l4.5-2.5z"/>',
  box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/><path d="M3 8l9 5 9-5M12 13v8"/>',
  briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M9 7V5a2 2 0 0 1 2-2h2a2 2 0 0 1 2 2v2M3 13h18"/>',
  award:'<circle cx="12" cy="9" r="6"/><path d="M8.5 14L7 21l5-3 5 3-1.5-7"/>',
  laptop:'<rect x="4" y="5" width="16" height="11" rx="2"/><path d="M2 20h20"/>',
  leaf:'<path d="M12 21v-9M12 12C12 7 8 5 4 5c0 4 2 7 8 7zM12 14c0-4 3-6 8-6 0 4-2 6-8 6z"/>',
  gift:'<rect x="3" y="9" width="18" height="12" rx="1.5"/><path d="M3 13h18M12 9v12M12 9c-2-4-6-4-6-1s4 1 6 1zM12 9c2-4 6-4 6-1s-4 1-6 1z"/>',
  coins:'<circle cx="9" cy="9" r="6"/><path d="M15 9.5a6 6 0 1 1-5.5 5.5"/>',
  heart:'<path d="M12 20s-8-5-8-10.5A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 8 2.5C20 15 12 20 12 20z"/>',
  landmark:'<path d="M3 10l9-6 9 6zM5 10v8M9 10v8M15 10v8M19 10v8M3 21h18"/>',
  star:'<path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z"/>',
  plane:'<path d="M2 12l20-8-6 17-4-7z"/>',
  cap:'<path d="M2 9l10-5 10 5-10 5z"/><path d="M6 11.5V16c0 1.5 3 3 6 3s6-1.5 6-3v-4.5"/>',
  smile:'<circle cx="12" cy="12" r="9"/><path d="M8 14c1 2 7 2 8 0M9 9.5h.01M15 9.5h.01"/>',
  diamond:'<path d="M6 3h12l3 6-9 12L3 9z"/>',
  moon:'<path d="M20 14A8 8 0 1 1 10 4a6.5 6.5 0 0 0 10 10z"/>',
  target:'<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><circle cx="12" cy="12" r="1"/>',
  trendup:'<path d="M4 17l6-6 4 4 6-8M14 7h6v6"/>', trenddown:'<path d="M4 7l6 6 4-4 6 8M14 17h6v-6"/>',
  file:'<path d="M6 3h9l4 4v14H6z"/><path d="M14 3v5h5M9 13h6M9 17h6"/>',
  bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4"/>',
  edit:'<path d="M4 20h4L19 9l-4-4L4 16z"/>', refresh:'<path d="M20 12a8 8 0 1 1-2.5-5.8M20 4v5h-5"/>'
};
P.navhome='<path d="M3 11.5L12 4l9 7.5"/><path d="M5.5 10v10h13V10"/><rect x="10" y="14" width="4" height="6" rx="1"/><path d="M16.5 7V4.5h2V9"/>';
P.navstats='<path d="M4 20h16"/><rect x="5" y="14" width="3.6" height="6" rx="1"/><rect x="10.2" y="11" width="3.6" height="9" rx="1"/><rect x="15.4" y="12.5" width="3.6" height="7.5" rx="1"/><path d="M4.5 9l4-3 4 2.4L19 3"/><path d="M15.5 3H19v3.5"/>';
P.navbudget='<path d="M11 5a8 8 0 1 0 8 8h-8z"/><path d="M14 3.5a7 7 0 0 1 6.5 6.5H14z"/>';
P.navgoals='<circle cx="11" cy="13" r="8"/><circle cx="11" cy="13" r="4.5"/><circle cx="11" cy="13" r="1"/><path d="M11 13l9-9M16.5 4H20v3.5"/>';
P.navprofile='<circle cx="11" cy="8" r="4"/><path d="M3 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5"/><path d="M18.5 2.5l.8 1.7 1.8.3-1.3 1.3.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.3 1.8-.3z"/>';
P.cal='<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/><path d="M3.5 10h17M8 3v3.5M16 3v3.5"/>';
const FILL2 = {
  navhome:'<rect x="10" y="14" width="4" height="6" rx="1"/>', navbudget:'<path d="M14 3.5a7 7 0 0 1 6.5 6.5H14z"/>', navgoals:'<circle cx="11" cy="13" r="4.5"/>',
  navstats:'<rect x="10.2" y="11" width="3.6" height="9" rx="1"/>', navprofile:'<path d="M18.5 2.5l.8 1.7 1.8.3-1.3 1.3.3 1.8-1.6-.9-1.6.9.3-1.8-1.3-1.3 1.8-.3z"/>',
  cal:'<path d="M3.5 8.5A3.5 3.5 0 0 1 7 5h10a3.5 3.5 0 0 1 3.5 3.5V10h-17z"/>'
};
const FILL = {
  navhome:'<path d="M5.5 10.5L12 5l6.5 5.5V20h-13z"/>', navstats:'<rect x="5" y="14" width="3.6" height="6" rx="1"/><rect x="10.2" y="11" width="3.6" height="9" rx="1"/><rect x="15.4" y="12.5" width="3.6" height="7.5" rx="1"/>',
  navbudget:'<path d="M11 5a8 8 0 1 0 8 8h-8z"/>', navgoals:'<circle cx="11" cy="13" r="8"/>', navprofile:'<circle cx="11" cy="8" r="4"/><path d="M3 21c0-4 3.6-6.5 8-6.5s8 2.5 8 6.5z"/>', cal:'<rect x="3.5" y="5" width="17" height="15.5" rx="3.5"/>',
  home:'<path d="M4 11l8-7 8 7v9H4z"/>', wallet:'<path d="M3 9h17v11H5a2 2 0 0 1-2-2z"/>',
  chart:'<rect x="4" y="11" width="4.5" height="9" rx="1.4"/><rect x="9.8" y="4" width="4.5" height="16" rx="1.4"/><rect x="15.5" y="8" width="4.5" height="12" rx="1.4"/>',
  user:'<circle cx="12" cy="8" r="4"/><path d="M4 21c0-4 4-6 8-6s8 2 8 6z"/>',
  clip:'<rect x="6" y="4" width="12" height="17" rx="2"/>', help:'<circle cx="12" cy="12" r="9"/>', okc:'<circle cx="12" cy="12" r="9"/>', xc:'<circle cx="12" cy="12" r="9"/>',
  smile:'<circle cx="12" cy="12" r="9"/>', target:'<circle cx="12" cy="12" r="9"/>', coins:'<circle cx="9" cy="9" r="6"/>', award:'<circle cx="12" cy="9" r="6"/>',
  bag:'<path d="M5 8h14l-1 12H6z"/>', book:'<path d="M4 4h6a2 2 0 0 1 2 2v14a2 2 0 0 0-2-2H4z"/>', users:'<circle cx="9" cy="8" r="3.5"/><path d="M2 20c0-3.5 3-5.5 7-5.5s7 2 7 5.5z"/>',
  film:'<rect x="3" y="5" width="18" height="14" rx="2"/>', box:'<path d="M3 8l9-5 9 5v8l-9 5-9-5z"/>', briefcase:'<rect x="3" y="7" width="18" height="13" rx="2"/>',
  laptop:'<rect x="4" y="5" width="16" height="11" rx="2"/>', gift:'<rect x="3" y="9" width="18" height="12" rx="1.5"/>', car:'<rect x="3" y="16" width="18" height="4" rx="1.5"/><path d="M5 16l1.5-6a2 2 0 0 1 2-1.5h7a2 2 0 0 1 2 1.5L19 16z"/>',
  utensils:'<path d="M5 3h4v6a2 2 0 0 1-4 0z"/>', leaf:'<path d="M12 12C12 7 8 5 4 5c0 4 2 7 8 7zM12 14c0-4 3-6 8-6 0 4-2 6-8 6z"/>', landmark:'<path d="M3 10l9-6 9 6z"/>',
  bulb:'<path d="M12 3a6 6 0 0 0-4 10.5c.7.7 1 1.5 1 2.5h6c0-1 .3-1.8 1-2.5A6 6 0 0 0 12 3z"/>', cap:'<path d="M2 9l10-5 10 5-10 5z"/>',
  receipt:null, mountain:null, zap:null, cross:null, shield:null, star:null, diamond:null, moon:null, plane:null, heart:null, warn:'<path d="M12 3l10 18H2z"/>', file:'<path d="M6 3h9l4 4v14H6z"/>', edit:null, bell:'<path d="M6 16V11a6 6 0 0 1 12 0v5l2 2H4z"/>'
};
const AUTO = ['receipt','mountain','zap','cross','shield','star','diamond','moon','plane','heart'];
const I = (n, s) => { const f = AUTO.includes(n) ? '<path d="' + ((P[n].match(/d="([^"]+)"/) || [])[1] || '') + '"/>' : FILL[n]; return `<svg class="i" viewBox="0 0 24 24" width="${s || 20}" height="${s || 20}" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${f ? '<g class="f" fill="currentColor" fill-opacity=".2" stroke="none">' + f + '</g>' : ''}${FILL2[n] ? '<g class="f2" fill="currentColor" fill-opacity=".5" stroke="none">' + FILL2[n] + '</g>' : ''}${P[n] || P.box}</svg>`; };
const W_ = '<path d="M7 22a5 5 0 0 1 5-5h24a5 5 0 0 1 5 5v15a5 5 0 0 1-5 5H12a5 5 0 0 1-5-5z" fill="url(#g%)"/><path d="M7 27h34v-5a5 5 0 0 0-5-5H12a5 5 0 0 0-5 5z" fill="#fff" fill-opacity=".16"/><rect x="28" y="28" width="15" height="9.5" rx="4.75" fill="#fff" fill-opacity=".93"/><circle cx="33.5" cy="32.75" r="2.2" fill="#12805c"/>';
const COIN = (x, y, r, arrow) => `<circle cx="${x}" cy="${y}" r="${r}" fill="url(#gY)"/><circle cx="${x}" cy="${y}" r="${r - 3.2}" fill="none" stroke="#fff" stroke-opacity=".75" stroke-width="1.6"/><path d="${arrow === 'd' ? `M${x} ${y - 3.2}v6.4m-2.6-2.6L${x} ${y + 3.2}l2.6-2.6` : `M${x} ${y + 3.2}v-6.4m-2.6 2.6L${x} ${y - 3.2}l2.6 2.6`}" fill="none" stroke="#9a6200" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>`;
const SPARK = (x, y, k) => `<path d="M${x} ${y - 4 * k}l${1.1 * k} ${2.9 * k} ${2.9 * k} ${1.1 * k}-${2.9 * k} ${1.1 * k}-${1.1 * k} ${2.9 * k}-${1.1 * k}-${2.9 * k}-${2.9 * k}-${1.1 * k} ${2.9 * k}-${1.1 * k}z" fill="#f7c545"/>`;
const FI_ = {
  inc: COIN(22, 13, 9.5, 'd') + W_.replace('%', 'G') + SPARK(40, 10, 1.3) + SPARK(8, 8, .9),
  out: W_.replace('%', 'O') + COIN(33, 12, 9, 'u') + '<path d="M5 10h10M8 15h8" stroke="#f7a23b" stroke-width="2.4" stroke-linecap="round" opacity=".75"/>' + SPARK(9, 27, .0),
  plan: '<rect x="6" y="9" width="36" height="33" rx="9" fill="#eef4ff" stroke="#c3d4f5" stroke-width="1.5"/><path d="M6 18a9 9 0 0 1 9-9h18a9 9 0 0 1 9 9v2H6z" fill="url(#gB)"/><rect x="14" y="5" width="4.4" height="10" rx="2.2" fill="#2a4a8a"/><rect x="29.6" y="5" width="4.4" height="10" rx="2.2" fill="#2a4a8a"/><rect x="12" y="26" width="15" height="3.6" rx="1.8" fill="#b6c8ee"/><rect x="12" y="33" width="10" height="3.6" rx="1.8" fill="#d3def5"/><circle cx="35" cy="35" r="9.5" fill="url(#gG)" stroke="#fff" stroke-width="2.5"/><path d="M30.6 35.2l3.1 3.1 5.6-6.2" fill="none" stroke="#fff" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"/>',
  ask: '<rect x="22.4" y="12" width="3.2" height="28" rx="1.6" fill="#3d5a4d"/><rect x="13" y="39" width="22" height="4.5" rx="2.25" fill="#3d5a4d"/><path d="M8 17.5L40 11.5" stroke="#3d5a4d" stroke-width="3.2" stroke-linecap="round"/><circle cx="24" cy="14.5" r="3" fill="#f7c545"/><path d="M8.5 18L3.5 31h10zM39.5 12l-5 13h10z" fill="none" stroke="#3d5a4d" stroke-width="1.4" stroke-linejoin="round"/><path d="M2 31h13a6.5 5 0 0 1-13 0z" fill="url(#gG)"/><path d="M33 25h13a6.5 5 0 0 1-13 0z" fill="url(#gO)"/><circle cx="8.5" cy="26.5" r="4.2" fill="url(#gY)"/><path d="M6.6 26.6l1.4 1.4 2.6-3" fill="none" stroke="#9a6200" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>'
};
const FI = (n, s) => `<svg class="fi" viewBox="0 0 48 48" width="${s || 34}" height="${s || 34}" aria-hidden="true">${FI_[n]}</svg>`;
const DEFS = '<svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><linearGradient id="gG" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#34d399"/><stop offset="1" stop-color="#0f8a5f"/></linearGradient><linearGradient id="gO" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffa94d"/><stop offset="1" stop-color="#ea4a3c"/></linearGradient><linearGradient id="gY" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#ffe08a"/><stop offset="1" stop-color="#f0a21a"/></linearGradient><linearGradient id="gB" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#6c8cff"/><stop offset="1" stop-color="#3b5bdb"/></linearGradient></defs></svg>';
const grad = c => `background:linear-gradient(140deg,${c},color-mix(in srgb,${c} 60%,#001a10));box-shadow:0 6px 12px ${c}44`;
const gt = (ic, c, s) => `<span class="ti g" style="${grad(c)}">${I(ic, s || 22)}</span>`;

/* ---------- Konfigurasi ---------- */
const OUT = [
  {id:'makan',n:'Makan & Minum',i:'utensils',c:'#0f8a5f'},
  {id:'transport',n:'Transportasi',i:'car',c:'#4f6bed'},
  {id:'belanja',n:'Belanja',i:'bag',c:'#f59e0b'},
  {id:'tagihan',n:'Tagihan & Listrik',i:'zap',c:'#e5484d'},
  {id:'kesehatan',n:'Kesehatan',i:'cross',c:'#0d9488'},
  {id:'pendidikan',n:'Pendidikan',i:'book',c:'#8b5cf6'},
  {id:'keluarga',n:'Keluarga & Anak',i:'users',c:'#ec4899'},
  {id:'sedekah',n:'Zakat, Infak & Sedekah',i:'heart',c:'#0ea5e9'},
  {id:'hiburan',n:'Hiburan',i:'film',c:'#f97316'},
  {id:'lain_o',n:'Lainnya',i:'box',c:'#64748b'}
];
const INC = [
  {id:'gaji',n:'Gaji',i:'briefcase',c:'#0f8a5f'},
  {id:'honor',n:'Honor & Tunjangan',i:'award',c:'#4f6bed'},
  {id:'usaha',n:'Usaha & Produk Digital',i:'laptop',c:'#8b5cf6'},
  {id:'kebun',n:'Kebun & Sawit',i:'leaf',c:'#65a30d'},
  {id:'hadiah',n:'Hadiah & Bonus',i:'gift',c:'#ec4899'},
  {id:'lain_i',n:'Lainnya',i:'coins',c:'#64748b'}
];
const POS = [
  {id:'ibadah',n:'Ibadah & Sedekah',i:'heart',c:'#0ea5e9'},
  {id:'need',n:'Kebutuhan',i:'home',c:'#0f8a5f'},
  {id:'want',n:'Keinginan',i:'star',c:'#f97316'},
  {id:'save',n:'Tabungan & Target',i:'landmark',c:'#8b5cf6'}
];
const POS_OF = {sedekah:'ibadah',makan:'need',transport:'need',tagihan:'need',kesehatan:'need',pendidikan:'need',keluarga:'need',belanja:'want',hiburan:'want',lain_o:'want'};
const VAR_CATS = ['usaha','kebun','hadiah','lain_i'];
const DEF_SPLIT = {tetap:{ibadah:5,need:50,want:15,save:30}, var:{ibadah:5,need:25,want:10,save:60}};
const PRIO = {high:{n:'Wajib',c:'#e5484d'}, mid:{n:'Penting',c:'#d98a00'}, low:{n:'Boleh ditunda',c:'#5b7a6d'}};
const PRANK = {high:0, mid:1, low:2};
const GOAL_ICONS = ['target','shield','home','car','moon','cap','laptop','plane','smile','diamond'];
const EMOJI_MAP = {'🎯':'target','🛡️':'shield','🏠':'home','🚗':'car','🕋':'moon','🎓':'cap','💻':'laptop','✈️':'plane','👶':'smile','💍':'diamond'};
const MON = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const MON3 = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const catOf = (type,id) => { const l = type === 'in' ? INC : OUT; return l.find(c => c.id === id) || l[l.length-1]; };
const tile = (c, s) => gt(c.i, c.c, s);

/* ---------- Util ---------- */
const $ = s => document.querySelector(s);
const uid = () => Date.now().toString(36) + Math.random().toString(36).slice(2,6);
const esc = s => String(s).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const sum = a => a.reduce((s,t) => s + (t.amount || 0), 0);
const dot = n => String(Math.round(Math.abs(n))).replace(/\B(?=(\d{3})+(?!\d))/g, '.');
const fmt = n => (n < 0 ? '-' : '') + 'Rp ' + dot(n);
const iso = d => { const z = new Date(d.getTime() - d.getTimezoneOffset()*6e4); return z.toISOString().slice(0,10); };
const todayISO = () => iso(new Date());
const curYM = () => todayISO().slice(0,7);
const shiftMonth = (ym,d) => { let [y,m] = ym.split('-').map(Number); m += d; while (m < 1) { m += 12; y--; } while (m > 12) { m -= 12; y++; } return y + '-' + String(m).padStart(2,'0'); };
const monthLabel = ym => MON[+ym.slice(5,7)-1] + ' ' + ym.slice(0,4);
const daysIn = ym => new Date(+ym.slice(0,4), +ym.slice(5,7), 0).getDate();
const dLabel = d => {
  const t = todayISO(); if (d === t) return 'Hari ini';
  const y = new Date(); y.setDate(y.getDate()-1); if (d === iso(y)) return 'Kemarin';
  return (+d.slice(8,10)) + ' ' + MON3[+d.slice(5,7)-1] + (d.slice(0,4) !== t.slice(0,4) ? ' ' + d.slice(0,4) : '');
};
const pct1 = x => (Math.round(x * 10) / 10).toString().replace('.', ',');
const compact = n => {
  const c = (x,s) => (Math.round(x*10)/10).toString().replace('.',',') + s;
  return n >= 1e9 ? c(n/1e9,' M') : n >= 1e6 ? c(n/1e6,' jt') : n >= 1e3 ? c(n/1e3,' rb') : String(Math.round(n));
};
function terbilang(n) {
  n = Math.floor(n);
  const s = ['','satu','dua','tiga','empat','lima','enam','tujuh','delapan','sembilan','sepuluh','sebelas'];
  if (n < 12) return s[n];
  if (n < 20) return terbilang(n-10) + ' belas';
  if (n < 100) return terbilang(Math.floor(n/10)) + ' puluh' + (n%10 ? ' ' + terbilang(n%10) : '');
  if (n < 200) return 'seratus' + (n-100 ? ' ' + terbilang(n-100) : '');
  if (n < 1000) return terbilang(Math.floor(n/100)) + ' ratus' + (n%100 ? ' ' + terbilang(n%100) : '');
  if (n < 2000) return 'seribu' + (n-1000 ? ' ' + terbilang(n-1000) : '');
  if (n < 1e6) return terbilang(Math.floor(n/1e3)) + ' ribu' + (n%1e3 ? ' ' + terbilang(n%1e3) : '');
  if (n < 1e9) return terbilang(Math.floor(n/1e6)) + ' juta' + (n%1e6 ? ' ' + terbilang(n%1e6) : '');
  if (n < 1e12) return terbilang(Math.floor(n/1e9)) + ' miliar' + (n%1e9 ? ' ' + terbilang(n%1e9) : '');
  return terbilang(Math.floor(n/1e12)) + ' triliun' + (n%1e12 ? ' ' + terbilang(n%1e12) : '');
}
const moneyVal = id => { const e = $('#' + id); return e ? parseInt((e.value || '').replace(/\D/g,'') || '0', 10) : 0; };
const moneyField = (id,val,ph) => `<div class="mg"><div class="money"><b>Rp</b><input id="${id}" data-money type="text" inputmode="numeric" autocomplete="off" placeholder="${ph || '0'}" value="${val ? dot(val) : ''}"></div><div class="say">${val ? terbilang(val) + ' rupiah' : ''}</div></div>`;

/* ---------- Data ---------- */
function clean(d) {
  d = d && typeof d === 'object' ? d : {};
  const o = {tx:[], budgets:{}, goals:[], settings:{name:'', onboarded:false, hide:false, split:JSON.parse(JSON.stringify(DEF_SPLIT))}};
  if (Array.isArray(d.tx)) for (const t of d.tx) {
    const a = Number(t && t.amount);
    if (!t || !isFinite(a) || a <= 0 || a > 1e13) continue;
    if (t.type !== 'in' && t.type !== 'out') continue;
    if (!/^\d{4}-\d{2}-\d{2}$/.test(String(t.date))) continue;
    o.tx.push({id:String(t.id || uid()), type:t.type, amount:Math.round(a), cat:String(t.cat || ''), title:String(t.title || '').slice(0,80), date:t.date,
      status: t.type === 'out' && t.status === 'plan' ? 'plan' : 'done', prio: PRANK[t.prio] !== undefined ? t.prio : 'mid', note:String(t.note || '').slice(0,200)});
  }
  if (d.budgets && typeof d.budgets === 'object') for (const k of Object.keys(d.budgets)) {
    const v = Number(d.budgets[k]); if (OUT.some(c => c.id === k) && isFinite(v) && v > 0) o.budgets[k] = Math.round(v);
  }
  if (Array.isArray(d.goals)) for (const g of d.goals) {
    const tg = Number(g && g.target); if (!g || !isFinite(tg) || tg <= 0) continue;
    const log = Array.isArray(g.log) ? g.log.filter(l => l && /^\d{4}-\d{2}-\d{2}$/.test(String(l.d)) && isFinite(Number(l.a)) && Number(l.a) > 0).map(l => ({d:l.d, a:Math.round(Number(l.a))})) : [];
    let ic = EMOJI_MAP[g.emoji] || g.emoji; if (!GOAL_ICONS.includes(ic)) ic = 'target';
    o.goals.push({id:String(g.id || uid()), name:String(g.name || 'Target').slice(0,50), target:Math.round(tg), saved:Math.max(0, Math.round(Number(g.saved) || 0)), emoji:ic, log});
  }
  const s = d.settings;
  if (s && typeof s === 'object') {
    o.settings.name = String(s.name || '').slice(0,30); o.settings.onboarded = !!s.onboarded; o.settings.hide = !!s.hide;
    for (const p of ['tetap','var']) if (s.split && s.split[p]) {
      const v = {}; let ok = true, tot = 0;
      for (const k of POS) { const n = Math.round(Number(s.split[p][k.id])); if (!isFinite(n) || n < 0 || n > 100) ok = false; v[k.id] = n; tot += n; }
      if (ok && tot === 100) o.settings.split[p] = v;
    }
  }
  return o;
}
let db;
function load() { try { return clean(JSON.parse(localStorage.getItem(KEY))); } catch (e) { return clean({}); } }
function save() { try { localStorage.setItem(KEY, JSON.stringify(db)); } catch (e) { toast('Gagal menyimpan. Penyimpanan penuh?'); } }
db = load();
try { if (navigator.storage && navigator.storage.persist) navigator.storage.persist(); } catch (e) {}

/* ---------- Hitungan ---------- */
const dn = t => t.status !== 'plan';
const inM = (t,m) => t.date.startsWith(m);
const byDateDesc = (a,b) => b.date.localeCompare(a.date) || b.id.localeCompare(a.id);
const balance = () => sum(db.tx.filter(t => dn(t) && t.type === 'in')) - sum(db.tx.filter(t => dn(t) && t.type === 'out'));
const goalsSaved = () => db.goals.reduce((s,g) => s + g.saved, 0);
const spendable = () => balance() - goalsSaved();
function stats(m) {
  const tx = db.tx.filter(t => inM(t,m) && dn(t));
  return {inc:sum(tx.filter(t => t.type === 'in')), out:sum(tx.filter(t => t.type === 'out'))};
}
function avgMonthly() {
  const cur = curYM();
  let used = [1,2,3].map(i => shiftMonth(cur,-i)).filter(m => db.tx.some(t => dn(t) && inM(t,m)));
  const hist = used.length > 0;
  if (!hist) used = [cur];
  const f = type => sum(db.tx.filter(t => dn(t) && t.type === type && used.some(m => inM(t,m)))) / used.length;
  return {out:f('out'), inc:f('in'), hist};
}
const spentCat = (cat,m) => sum(db.tx.filter(t => t.type === 'out' && dn(t) && t.cat === cat && inM(t,m)));
const profileOf = c => VAR_CATS.includes(c) ? 'var' : 'tetap';
function allocFor(m) {
  const a = {ibadah:0,need:0,want:0,save:0}; let fixed = 0, vari = 0;
  for (const t of db.tx) if (t.type === 'in' && dn(t) && inM(t,m)) {
    const p = profileOf(t.cat); if (p === 'var') vari += t.amount; else fixed += t.amount;
    const sp = db.settings.split[p];
    for (const k of POS) a[k.id] += t.amount * sp[k.id] / 100;
  }
  return {a, fixed, vari, inc:fixed + vari};
}
function spentPos(m) {
  const s = {ibadah:0,need:0,want:0,save:0};
  for (const t of db.tx) if (t.type === 'out' && dn(t) && inM(t,m)) { const p = POS_OF[t.cat] || 'want'; s[p] += t.amount; }
  for (const g of db.goals) for (const l of g.log) if (l.d.startsWith(m)) s.save += l.a;
  return s;
}
const plansSorted = () => db.tx.filter(t => t.status === 'plan').sort((a,b) => PRANK[a.prio] - PRANK[b.prio] || a.date.localeCompare(b.date));
const emergencyGoal = () => db.goals.find(g => /darurat/i.test(g.name));

function advise(amount, cat, prio, exId) {
  const h = avgMonthly(), sp = spendable(), m = curYM();
  const must = sum(db.tx.filter(t => t.status === 'plan' && t.id !== exId && t.prio === 'high'));
  const buf = Math.round(h.out * 0.25);
  const free = sp - must - buf;
  const lines = []; let lvl = 'ok', title = 'Aman dibayar';
  const rank = {ok:0,warn:1,no:2};
  const bump = (l,t) => { if (rank[l] > rank[lvl]) { lvl = l; title = t; } };
  if (amount > sp) {
    bump('no','Saldo bebas belum cukup');
    lines.push('Saldo bebas ' + fmt(sp) + ', kurang ' + fmt(amount - sp) + '.');
  } else if (sp - amount - must < 0) {
    if (prio === 'high') { bump('warn','Cukup, tapi menggeser rencana Wajib lain'); lines.push('Rencana Wajib lain senilai ' + fmt(must) + ' bisa tidak tertutup.'); }
    else { bump('no','Jangan dulu, ada rencana Wajib'); lines.push('Rencana Wajib lain senilai ' + fmt(must) + ' perlu didahulukan.'); }
  } else if (amount > free) {
    if (prio === 'high') { bump('warn','Boleh, tapi cadangan menipis'); lines.push('Sisa saldo bebas setelah ini ' + fmt(sp - amount) + ', di bawah cadangan ' + fmt(buf) + '.'); }
    else if (prio === 'mid') { bump('warn','Sebaiknya tunda sampai ada pemasukan'); lines.push('Akan menyisakan cadangan kurang dari ' + fmt(buf) + '.'); }
    else { bump('no','Tunda dulu'); lines.push('Ini bukan prioritas, sedangkan cadangan akan menipis.'); }
  }
  const bud = db.budgets[cat];
  if (bud) { const left = bud - spentCat(cat,m); if (amount > left) { bump('warn','Melewati anggaran kategori'); lines.push('Sisa anggaran ' + catOf('out',cat).n + ' bulan ini ' + fmt(Math.max(0,left)) + '.'); } }
  const al = allocFor(m); const ps = POS_OF[cat] || 'want';
  if (al.a[ps] > 0) {
    const left = al.a[ps] - spentPos(m)[ps];
    if (amount > left) {
      const pn = POS.find(p => p.id === ps).n;
      if (ps === 'want') bump('warn','Melewati jatah Keinginan');
      lines.push('Jatah pos ' + pn + ' dari pemasukan bulan ini tersisa ' + fmt(Math.max(0,left)) + '.');
    }
  }
  if (h.inc > 0 && prio === 'low' && amount > h.inc * 0.3) { bump('warn','Besar untuk pengeluaran non-prioritas'); lines.push('Nilainya lebih dari 30% pemasukan rata-rata bulanan (' + fmt(h.inc) + ').'); }
  if (!h.hist) lines.push('Belum ada riwayat bulan lalu, penilaian memakai saldo saat ini saja.');
  lines.push('Saldo bebas setelah ini: ' + fmt(sp - amount) + '.');
  return {lvl, title, lines, maxSafe:Math.max(0,free), buf, must, sp};
}
function simulate() {
  const buf = Math.round(avgMonthly().out * 0.25); let run = spendable(); const res = {};
  for (const t of plansSorted()) {
    let l;
    if (run < t.amount) l = 'no';
    else if (run - t.amount < buf) l = t.prio === 'low' ? 'no' : 'warn';
    else l = 'ok';
    if (l !== 'no') run -= t.amount;
    res[t.id] = l;
  }
  return res;
}
const VL = {ok:{i:'okc',n:'Bisa dibayar'}, warn:{i:'warn',n:'Tipis'}, no:{i:'xc',n:'Tunggu dana'}};
const vchip = l => `<span class="vb ${l}">${I(VL[l].i, 13)}${VL[l].n}</span>`;
function advBox(a, amount) {
  if (!amount) return '';
  const ic = {ok:'okc',warn:'warn',no:'xc'}[a.lvl];
  return `<div class="adv ${a.lvl}"><b>${I(ic, 18)}${esc(a.title)}</b><ul>${a.lines.map(l => '<li>' + esc(l) + '</li>').join('')}</ul><small>Batas aman untuk pengeluaran ini: <b>${fmt(a.maxSafe)}</b></small></div>`;
}
function healthScore(m) {
  const al = allocFor(m), st = stats(m), sp = spentPos(m), inc = al.inc;
  if (inc <= 0) return null;
  const checks = []; let score = 0;
  const ok1 = st.out <= inc; score += ok1 ? 25 : 0; checks.push([ok1, 'Pengeluaran tidak melebihi pemasukan', fmt(st.out) + ' dari ' + fmt(inc)]);
  const sr = sp.save / inc; score += Math.round(25 * Math.min(1, sr / 0.2)); checks.push([sr >= 0.2, 'Menabung minimal 20% pemasukan', Math.round(sr * 100) + '% bulan ini']);
  const nr = sp.need / inc; score += Math.round(20 * (nr <= 0.5 ? 1 : nr <= 0.6 ? 0.5 : 0)); checks.push([nr <= 0.5, 'Kebutuhan maksimal 50% pemasukan', Math.round(nr * 100) + '% bulan ini']);
  const eg = emergencyGoal(); const p4 = eg ? Math.min(1, eg.saved / eg.target) : 0; score += Math.round(20 * p4); checks.push([p4 >= 1, 'Dana darurat terpenuhi', eg ? Math.round(p4 * 100) + '% dari target' : 'belum ada target']);
  const ir = sp.ibadah / inc; const p5 = ir >= 0.025 ? 1 : 0; score += p5 * 10; checks.push([p5 === 1, 'Zakat, infak, sedekah minimal 2,5%', pct1(ir * 100) + '% bulan ini']);
  return {score, checks};
}
const healthLabel = s => s >= 80 ? 'Sangat baik' : s >= 60 ? 'Baik' : s >= 40 ? 'Cukup' : 'Perlu perhatian';

/* ---------- UI state ---------- */
let ui = {tab:'home', month:curYM(), period:'month', filter:'all', q:'', sel:null, btab:'budget', gtab:'mine'};
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400); }
const REDUCE = !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
function countUp(el) {
  const v = Number(el.dataset.count); if (!isFinite(v) || REDUCE) return;
  const t0 = performance.now(), dur = 850;
  const tick = now => { const t = Math.min(1, (now - t0) / dur), e = 1 - Math.pow(1 - t, 4); el.textContent = fmt(v * e); if (t < 1) requestAnimationFrame(tick); else el.textContent = fmt(v); };
  requestAnimationFrame(tick);
}

/* ---------- Ilustrasi ---------- */
const SVG_CITY = `<svg viewBox="0 0 340 250" role="img" aria-label="Ilustrasi kota saat matahari terbit"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe9f5"/><stop offset=".6" stop-color="#ffe9c7"/><stop offset="1" stop-color="#ffd7a8"/></linearGradient><linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fb584"/><stop offset="1" stop-color="#0f6b4b"/></linearGradient></defs><rect width="340" height="250" fill="url(#sk)"/><circle cx="252" cy="130" r="38" fill="#fff4c9" opacity=".8"/><circle cx="252" cy="130" r="24" fill="#ffd36b"/><g fill="#8fb9c9" opacity=".65"><rect x="36" y="118" width="20" height="70"/><rect x="60" y="100" width="24" height="88"/><rect x="88" y="128" width="18" height="60"/><rect x="110" y="108" width="22" height="80"/><rect x="136" y="134" width="20" height="54"/></g><path d="M0 188 C60 166 120 192 180 178 C240 164 290 186 340 172 L340 250 L0 250Z" fill="url(#hl)"/><path d="M0 222 C70 202 140 226 220 210 C270 202 310 214 340 206 L340 250 L0 250Z" fill="#0a4a35"/><g><rect x="58" y="164" width="6" height="34" rx="3" fill="#7a4a2a"/><circle cx="61" cy="158" r="18" fill="#1f9d6e"/><circle cx="49" cy="167" r="12" fill="#2fb584"/><circle cx="74" cy="167" r="12" fill="#17835c"/></g><g transform="translate(150 150)"><circle cx="14" cy="8" r="7" fill="#f3c9a5"/><path d="M6 6c0-8 16-8 16 0 0 3-1 4-2 5-2-3-10-3-12-5z" fill="#3b2a20"/><path d="M4 30c0-8 4-14 10-14s10 6 10 14v8H4z" fill="#f2b92f"/><rect x="18" y="22" width="9" height="15" rx="2" fill="#12251d"/></g></svg>`;
const SVG_MOUNT = `<svg viewBox="0 -56 340 206" role="img" aria-label="Ilustrasi pegunungan"><defs><linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa3df"/><stop offset="1" stop-color="#bfe3f7"/></linearGradient></defs><rect y="-56" width="340" height="206" fill="url(#ms)"/><circle cx="292" cy="-14" r="16" fill="#fff6d0" opacity=".9"/><path d="M0 150 L70 62 L110 104 L190 28 L290 150Z" fill="#5d7f99"/><path d="M190 28 L162 62 L178 58 L190 74 L204 58 L220 66Z" fill="#fff"/><path d="M70 62 L52 86 L66 80 L78 92 L90 78Z" fill="#fff" opacity=".95"/><path d="M0 150 L120 92 L210 150Z" fill="#3f6b5a"/><path d="M150 150 L250 84 L340 150Z" fill="#2d5a49"/></svg>`;
const CARD_ART = `<svg class="cardart" viewBox="0 0 120 76" aria-hidden="true"><defs><linearGradient id="ca" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#1c9c6e"/><stop offset="1" stop-color="#0b3f2e"/></linearGradient></defs><rect width="120" height="76" rx="11" fill="url(#ca)" stroke="rgba(255,255,255,.4)"/><circle cx="96" cy="-6" r="34" fill="rgba(255,255,255,.1)"/><rect x="12" y="16" width="20" height="14" rx="3" fill="#f2b92f"/><path d="M12 23h20M22 16v14" stroke="#c28a10" stroke-width="1"/><text x="12" y="60" font-size="10" font-weight="800" fill="#fff" letter-spacing="1.5">ARTU KAS</text><circle cx="98" cy="58" r="8" fill="#f2b92f" opacity=".95"/><circle cx="106" cy="58" r="8" fill="#fff" opacity=".7"/></svg>`;

/* ---------- Komponen ---------- */
function monthNav() {
  return `<div class="mnav"><button class="ic" data-a="mprev" aria-label="Bulan sebelumnya">${I('left',18)}</button><span class="mc">${I('cal',17)}${monthLabel(ui.month)}</span><button class="ic" data-a="mnext" aria-label="Bulan berikutnya">${I('right',18)}</button></div>`;
}
const prioBadge = p => `<i class="pr" style="color:${PRIO[p].c};background:${PRIO[p].c}1a">${PRIO[p].n}</i>`;
function row(t, v) {
  const c = catOf(t.type, t.cat), plan = t.status === 'plan';
  return `<button class="tx" data-a="edit" data-id="${esc(t.id)}">${tile(c)}<span class="tm"><b>${esc(t.title || c.n)}</b><small>${esc(c.n)} • ${dLabel(t.date)}</small>${t.note ? `<small class="nt">${esc(t.note)}</small>` : ''}${plan ? `<span class="vrow">${prioBadge(t.prio)}${v ? vchip(v) : ''}</span>` : ''}</span><span class="ta ${t.type === 'in' ? 'inc' : 'out'}">${t.type === 'in' ? '+' : '-'} ${fmt(t.amount)}</span></button>`;
}
function donut(items, total, center) {
  let off = 0;
  const segs = items.filter(i => i.v > 0).map(i => { const p = i.v / total * 100; const s = `<circle r="15.9155" cx="21" cy="21" fill="none" stroke="${i.c}" stroke-width="5" stroke-dasharray="${p.toFixed(3)} ${(100-p).toFixed(3)}" stroke-dashoffset="${(25-off).toFixed(3)}"/>`; off += p; return s; }).join('');
  return `<div class="donut"><svg viewBox="0 0 42 42" aria-hidden="true"><circle r="15.9155" cx="21" cy="21" fill="none" stroke="#e8f0ed" stroke-width="5"/>${segs}</svg><div class="dc">${center}</div></div>`;
}
function groupByDate(list, vmap) {
  const g = {}; list.forEach(t => (g[t.date] = g[t.date] || []).push(t));
  return Object.keys(g).sort().reverse().map(d => `<div class="dh">${dLabel(d)}</div>` + g[d].map(t => row(t, vmap && vmap[t.id])).join('')).join('');
}
const greet = () => { const h = new Date().getHours(); return h < 11 ? 'Selamat pagi' : h < 15 ? 'Selamat siang' : h < 18 ? 'Selamat sore' : 'Selamat malam'; };
const initial = () => (db.settings.name || 'A').trim().charAt(0).toUpperCase() || 'A';

/* ---------- Beranda ---------- */
function vHome() {
  const st = stats(ui.month), bal = balance(), gs = goalsSaved(), hide = db.settings.hide;
  const mk = s => hide ? 'Rp ••••••' : s, name = db.settings.name;
  const plans = plansSorted(), vm = simulate();
  const recent = db.tx.filter(dn).sort(byDateDesc).slice(0,5);
  const net = st.inc - st.out;
  const chip = st.inc > 0 ? `<span class="hchip ${net < 0 ? 'neg' : ''}">${I(net < 0 ? 'trenddown' : 'trendup', 14)}${net < 0 ? '-' : '+'} ${fmt(Math.abs(net))} (${pct1(Math.abs(net) / st.inc * 100)}%) bulan ini</span>` : `<span class="hchip">Belum ada pemasukan bulan ini</span>`;
  return `
  <header class="top"><div><div class="gl">${greet()},</div><div class="gn">${esc(name || 'Bos')}</div></div><button class="avatar" data-a="tab" data-t="profile" aria-label="Profil">${esc(initial())}</button></header>
  ${monthNav()}
  <section class="hero"><div class="hmain"><div>
    <div class="hl">Total saldo <button class="eye" data-a="eye" aria-label="Tampilkan atau sembunyikan saldo">${I(hide ? 'eyeoff' : 'eye', 16)}</button></div>
    <div class="hv" ${hide ? '' : `data-count="${bal}"`}>${mk(fmt(bal))}</div></div>${CARD_ART}</div>${chip}
    <div class="hrow"><button data-a="hist" data-f="in"><small><em class="bg">${I('down',11)}</em>Pemasukan</small><b ${hide ? '' : `data-count="${st.inc}"`}>${mk(fmt(st.inc))}</b><u>Lihat riwayat</u></button><button data-a="hist" data-f="out"><small><em class="bg out">${I('up',11)}</em>Pengeluaran</small><b ${hide ? '' : `data-count="${st.out}"`}>${mk(fmt(st.out))}</b><u>Lihat riwayat</u></button></div>
    ${gs > 0 ? `<div class="hsub">${I('landmark',14)}Di target tabungan ${mk(fmt(gs))} • Bebas dipakai ${mk(fmt(bal - gs))}</div>` : ''}
  </section>
  <div class="qa">
    <button data-a="add" data-type="in"><i>${FI('inc',48)}</i>Pemasukan</button>
    <button data-a="add" data-type="out"><i>${FI('out',48)}</i>Pengeluaran</button>
    <button data-a="add" data-type="out" data-plan="1"><i>${FI('plan',48)}</i>Rencana</button>
    <button data-a="check"><i>${FI('ask',48)}</i>Boleh?</button>
  </div>
  ${plans.length ? `<div class="card"><div class="ch"><h2>Rencana pengeluaran</h2><button class="link" data-a="filter" data-f="plan">Lihat semua</button></div>
    ${plans.slice(0,4).map(t => { const c = catOf('out',t.cat); return `<div class="tx">${tile(c)}<span class="tm"><b>${esc(t.title || c.n)}</b><small>${dLabel(t.date)} • ${fmt(t.amount)}</small><span class="vrow">${prioBadge(t.prio)}${vchip(vm[t.id])}</span></span><button class="pay" data-a="pay" data-id="${esc(t.id)}">Bayar</button></div>`; }).join('')}
    <div class="note">Diurutkan menurut prioritas, dinilai dari saldo bebas setelah rencana di atasnya.</div></div>` : ''}
  <div class="sec"><h2>Transaksi terbaru</h2><button class="link" data-a="tab" data-t="tx">Lihat semua</button></div>
  <div class="card">${recent.length ? recent.map(t => row(t)).join('') : `<div class="empty"><div class="eb">${I('receipt',30)}</div><div>Belum ada transaksi.<br>Tekan tombol + untuk mencatat.</div></div>`}</div>`;
}

/* ---------- Transaksi ---------- */
function txList() {
  let list = db.tx.slice(); const f = ui.filter, q = ui.q.trim().toLowerCase();
  if (f === 'plan') list = list.filter(t => t.status === 'plan');
  else { list = list.filter(t => dn(t) && inM(t, ui.month)); if (f === 'in' || f === 'out') list = list.filter(t => t.type === f); }
  if (q) list = list.filter(t => (t.title + ' ' + catOf(t.type,t.cat).n + ' ' + t.note).toLowerCase().includes(q));
  if (!list.length) return `<div class="empty"><div class="eb">${I('search',30)}</div><div>Tidak ada data.</div></div>`;
  if (f === 'plan') { const vm = simulate(); const ids = new Set(list.map(t => t.id)); return plansSorted().filter(t => ids.has(t.id)).map(t => row(t, vm[t.id])).join(''); }
  return groupByDate(list.sort(byDateDesc));
}
function txSummary() {
  const f = ui.filter; if (f !== 'in' && f !== 'out') return '';
  const l = db.tx.filter(t => dn(t) && t.type === f && inM(t, ui.month));
  return `<div class="sumbar ${f}"><div><small>Total ${f === 'in' ? 'pemasukan' : 'pengeluaran'} ${monthLabel(ui.month)}</small><b>${fmt(sum(l))}</b></div><span>${l.length} catatan</span></div>`;
}
function vTx() {
  const F = [['all','Semua'],['in','Pemasukan'],['out','Pengeluaran'],['plan','Rencana']];
  return `<header class="top"><button class="ic" data-a="tab" data-t="home" aria-label="Kembali">${I('left',20)}</button><div class="tt">Transaksi</div><button class="ic" data-a="export-csv" aria-label="Ekspor CSV">${I('download',20)}</button></header>
  ${ui.filter === 'plan' ? '' : monthNav()}
  <div class="chips">${F.map(([k,n]) => `<button class="chip ${ui.filter === k ? 'on' : ''}" data-a="filter" data-f="${k}">${n}</button>`).join('')}</div>
  ${txSummary()}
  <label class="search">${I('search',18)}<input id="q" type="search" placeholder="Cari transaksi..." value="${esc(ui.q)}"></label>
  <div class="card" id="txlist">${txList()}</div>`;
}

/* ---------- Analitik ---------- */
function inRange(period, back) {
  const now = new Date();
  if (period === 'week') {
    const d = new Date(now); d.setDate(d.getDate() - (d.getDay() + 6) % 7 - 7 * back);
    const days = [...Array(7)].map((_,i) => { const x = new Date(d); x.setDate(d.getDate() + i); return iso(x); });
    return t => days.indexOf(t.date) >= 0;
  }
  if (period === 'year') { const y = String(+ui.month.slice(0,4) - back); return t => t.date.startsWith(y); }
  const m = shiftMonth(ui.month, -back); return t => t.date.startsWith(m);
}
function bucketsDef() {
  const p = ui.period, now = new Date();
  if (p === 'week') {
    const d = new Date(now); d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    const days = [...Array(7)].map((_,i) => { const x = new Date(d); x.setDate(d.getDate() + i); return iso(x); });
    return {labels:['Sen','Sel','Rab','Kam','Jum','Sab','Min'], n:7, idx:t => days.indexOf(t.date), title:'Minggu ini', vs:'minggu lalu', sel:i => ['Senin','Selasa','Rabu','Kamis','Jumat','Sabtu','Minggu'][i]};
  }
  if (p === 'year') {
    const y = ui.month.slice(0,4);
    return {labels:MON3, n:12, idx:t => t.date.startsWith(y) ? +t.date.slice(5,7) - 1 : -1, title:'Tahun ' + y, vs:'tahun lalu', sel:i => MON[i]};
  }
  const dim = daysIn(ui.month), n = Math.ceil(dim / 7);
  return {labels:[...Array(n)].map((_,i) => (i*7+1) + '-' + Math.min(dim, i*7+7)), n, idx:t => t.date.startsWith(ui.month) ? Math.floor((+t.date.slice(8,10) - 1) / 7) : -1, title:monthLabel(ui.month), vs:'bulan lalu', sel:i => 'Tgl ' + ((i*7+1) + '-' + Math.min(dim, i*7+7))};
}
function chartSvg(b, out) {
  const W = 340, H = 190, pl = 40, pb = 24, pt = 30, max = Math.max(1, ...out);
  const pw = Math.pow(10, Math.floor(Math.log10(max))), fr = max / pw;
  const nice = (fr <= 1 ? 1 : fr <= 2 ? 2 : fr <= 4 ? 4 : fr <= 8 ? 8 : 10) * pw;
  const ih = H - pb - pt, iw = W - pl - 6, step = iw / b.n, bw = Math.min(26, step * 0.56);
  let s = '', tag = '';
  for (let i = 0; i <= 4; i++) { const y = pt + ih * (1 - i/4); s += `<line x1="${pl}" x2="${W-4}" y1="${y}" y2="${y}" stroke="#eef3f1" stroke-width="1"/><text x="${pl-8}" y="${y+3.5}" text-anchor="end" font-size="10" fill="#8a9a93">${compact(nice*i/4)}</text>`; }
  for (let i = 0; i < b.n; i++) {
    const cx = pl + step * (i + .5), h = out[i] / nice * ih, on = ui.sel === i, y = pt + ih - h;
    s += `<rect x="${cx - bw/2}" y="${y}" width="${bw}" height="${Math.max(h, out[i] ? 3 : 0)}" rx="6" fill="${on ? '#0f6b4b' : '#8fdcbc'}" class="bb"/>`;
    s += `<text x="${cx}" y="${H - 7}" text-anchor="middle" font-size="10.5" fill="${on ? '#0f6b4b' : '#8a9a93'}" font-weight="${on ? 700 : 500}">${b.labels[i]}</text><rect data-a="bar" data-i="${i}" x="${cx - step/2}" y="${pt - 6}" width="${step}" height="${ih + pb + 6}" fill="transparent"/>`;
    if (on) { const txt = compact(out[i]); const tw = Math.max(40, txt.length * 7 + 18), tx = Math.min(Math.max(cx - tw/2, pl), W - tw - 2); tag = `<g><rect x="${tx}" y="${Math.max(2, y - 28)}" width="${tw}" height="22" rx="8" fill="#0f6b4b"/><text x="${tx + tw/2}" y="${Math.max(2, y - 28) + 15}" text-anchor="middle" font-size="11" font-weight="700" fill="#fff">${txt}</text></g>`; }
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik pengeluaran">${s}${tag}</svg>`;
}
function histList(type, b) {
  const l = db.tx.filter(t => dn(t) && t.type === type && b.idx(t) >= 0).sort(byDateDesc);
  return l.length ? l.map(t => row(t)).join('') : `<div class="empty"><div class="eb">${I(type === 'in' ? 'down' : 'up', 30)}</div><div>Belum ada ${type === 'in' ? 'pemasukan' : 'pengeluaran'} pada periode ini.</div></div>`;
}
function vStats() {
  const b = bucketsDef(), inc = Array(b.n).fill(0), out = Array(b.n).fill(0), catOut = {}, catIn = {};
  db.tx.filter(dn).forEach(t => {
    const i = b.idx(t); if (i < 0) return;
    if (t.type === 'in') { inc[i] += t.amount; catIn[t.cat] = (catIn[t.cat] || 0) + t.amount; }
    else { out[i] += t.amount; catOut[t.cat] = (catOut[t.cat] || 0) + t.amount; }
  });
  const totOut = out.reduce((a,c) => a + c, 0), totIn = inc.reduce((a,c) => a + c, 0);
  const prevT = inRange(ui.period, 1), prevOut = sum(db.tx.filter(t => dn(t) && t.type === 'out' && prevT(t)));
  let delta = '';
  if (prevOut > 0) { const d = (totOut - prevOut) / prevOut * 100; delta = `<span class="delta ${d > 0 ? 'bad' : ''}">${I(d > 0 ? 'up' : 'down', 14)}${pct1(Math.abs(d))}% dibanding ${b.vs}</span>`; }
  else delta = `<span class="delta" style="color:#8a9a93">Belum ada data ${b.vs}</span>`;
  if (ui.sel == null || ui.sel >= b.n) ui.sel = Math.max(0, out.indexOf(Math.max(...out)));
  const i = ui.sel;
  const outL = Object.keys(catOut).map(k => ({k, v:catOut[k], c:catOf('out',k)})).sort((a,c) => c.v - a.v);
  const inL = Object.keys(catIn).map(k => ({k, v:catIn[k], c:catOf('in',k)})).sort((a,c) => c.v - a.v);
  return `<header class="top"><div class="tt">Analitik pengeluaran</div><span class="ic" aria-hidden="true">${I('chart',20)}</span></header>
  <div class="seg">${[['week','Minggu'],['month','Bulan'],['year','Tahun']].map(([k,n]) => `<button class="${ui.period === k ? 'on' : ''}" data-a="period" data-p="${k}">${n}</button>`).join('')}</div>
  ${ui.period === 'month' ? monthNav() : ''}
  <div class="card"><div class="sub">Total pengeluaran</div><div class="big" data-count="${totOut}">${fmt(totOut)}</div>${delta}
    ${chartSvg(b, out)}
    <div class="note" style="margin-top:2px">${esc(b.sel(i))}: keluar ${fmt(out[i])} • masuk ${fmt(inc[i])}</div></div>
  <div class="card"><div class="ch"><h2>Pemasukan dan selisih</h2></div><div class="hrow" style="margin:0">
    <div style="background:#e8f6ef;color:#0a4a35"><small>${I('down',13)}Pemasukan</small><b data-count="${totIn}">${fmt(totIn)}</b></div>
    <div style="background:${totIn - totOut < 0 ? '#fdecec' : '#e8f6ef'};color:${totIn - totOut < 0 ? '#8e1f23' : '#0a4a35'}"><small>${I('wallet',13)}Selisih</small><b>${fmt(totIn - totOut)}</b></div></div></div>
  <div class="card"><div class="ch"><h2>Kategori teratas</h2></div>
    ${outL.length ? outL.map(x => `<div class="cr">${tile(x.c)}<div class="cb"><div class="l"><span>${esc(x.c.n)}</span><span class="r">${fmt(x.v)}<small>${Math.round(x.v / totOut * 100)}%</small></span></div><div class="bar"><i style="width:${Math.round(x.v / totOut * 100)}%;background:${x.c.c}"></i></div></div></div>`).join('') : `<div class="empty"><div class="eb">${I('chart',30)}</div><div>Belum ada pengeluaran pada periode ini.</div></div>`}</div>
  <div class="card"><div class="ch"><h2>Riwayat pemasukan</h2><button class="link" data-a="hist" data-f="in">Buka di Transaksi</button></div>${histList('in', b)}</div>
  <div class="card"><div class="ch"><h2>Pemasukan dari mana</h2></div>
    ${inL.length ? inL.map(x => `<div class="cr">${tile(x.c)}<div class="cb"><div class="l"><span>${esc(x.c.n)}</span><span class="r">${fmt(x.v)}<small>${Math.round(x.v / totIn * 100)}%</small></span></div><div class="bar"><i style="width:${Math.round(x.v / totIn * 100)}%;background:${x.c.c}"></i></div></div></div>`).join('') : `<div class="empty"><div class="eb">${I('down',30)}</div><div>Belum ada pemasukan pada periode ini.</div></div>`}</div>`;
}

/* ---------- Anggaran + Pembagian ---------- */
function vBudget() {
  return `<header class="top"><div class="tt">Anggaran</div><button class="ic" data-a="tab" data-t="profile" aria-label="Pengaturan">${I('sliders',20)}</button></header>
    <div class="seg"><button class="${ui.btab === 'budget' ? 'on' : ''}" data-a="btab" data-b="budget">Batas kategori</button><button class="${ui.btab === 'split' ? 'on' : ''}" data-a="btab" data-b="split">Pembagian uang</button></div>${monthNav()}` + (ui.btab === 'split' ? vSplitTab() : vBudgetTab());
}
function vBudgetTab() {
  const m = ui.month, spent = {};
  db.tx.filter(t => t.type === 'out' && dn(t) && inM(t,m)).forEach(t => spent[t.cat] = (spent[t.cat] || 0) + t.amount);
  const totB = Object.values(db.budgets).reduce((a,c) => a + c, 0);
  const used = Object.keys(db.budgets).reduce((a,k) => a + (spent[k] || 0), 0);
  const pct = totB ? Math.min(100, Math.round(used / totB * 100)) : 0;
  const cls = p => p >= 100 ? 'd' : p >= 80 ? 'w' : '';
  const outL = OUT.map(c => ({c, v:spent[c.id] || 0})).filter(x => x.v > 0).sort((a,b) => b.v - a.v), totS = outL.reduce((a,x) => a + x.v, 0);
  const ratio = totB ? used / totB * 100 : 0;
  const tip = !totB ? ['Atur batas dulu', 'Tentukan batas per kategori supaya pengeluaran lebih terkendali.']
    : ratio >= 100 ? ['Anggaran terlampaui', 'Tahan dulu pengeluaran non-prioritas sampai pemasukan berikutnya.']
    : ratio >= 80 ? ['Hampir habis', 'Pemakaian sudah ' + Math.round(ratio) + '% dari anggaran. Pilih yang paling penting saja.']
    : ['Bagus, pertahankan!', 'Usahakan pengeluaran tetap di bawah 70% dari anggaran bulanan.'];
  return `<div class="bhero"><div class="row"><small>Anggaran bulanan</small><button class="edit" data-a="budget-all">${I('edit',14)}Atur</button></div><div class="big" data-count="${totB}">${fmt(totB)}</div><div class="bar ${cls(ratio)}"><i style="width:${pct}%"></i></div><div class="row" style="margin-top:8px"><small>${fmt(used)} terpakai</small><small>${fmt(totB - used)} tersisa</small></div></div>
  <div class="card"><div class="ch"><h2>Rincian pengeluaran</h2></div>
    ${totS ? `<div class="dwrap">${donut(outL.map(x => ({v:x.v, c:x.c.c})), totS, `<b>${compact(totS)}</b><small>bulan ini</small>`)}<div class="dl">${outL.slice(0,6).map(x => `<div><i style="background:${x.c.c}"></i><span>${esc(x.c.n)}</span><b>${Math.round(x.v / totS * 100)}%</b></div>`).join('')}</div></div>` : `<div class="empty"><div class="eb">${I('chart',30)}</div><div>Belum ada pengeluaran bulan ini.</div></div>`}</div>
  <div class="tip"><span class="ti">${I('bulb',20)}</span><div><b>${tip[0]}</b><p>${tip[1]}</p></div></div>
  <div class="card"><div class="ch"><h2>Batas per kategori</h2></div>
    ${OUT.map(c => { const b = db.budgets[c.id], s = spent[c.id] || 0, p = b ? s / b * 100 : 0;
      return `<button class="cr" data-a="budget-edit" data-c="${c.id}">${tile(c)}<div class="cb"><div class="l"><span>${esc(c.n)}</span><em>${b ? fmt(s) + ' / ' + fmt(b) : (s ? fmt(s) + ' • atur batas' : 'atur batas')}</em></div>${b ? `<div class="bar ${cls(p)}"><i style="width:${Math.min(100, Math.round(p))}%"></i></div>` : ''}</div></button>`; }).join('')}</div>`;
}
function vSplitTab() {
  const m = ui.month, al = allocFor(m), sp = spentPos(m), h = healthScore(m), h2 = avgMonthly();
  const eg = emergencyGoal(), target = Math.round(h2.out * 6);
  return `<div class="card"><div class="ch"><h2>Pembagian pemasukan</h2><button class="link" data-a="split-cfg">Atur persen</button></div>
    ${al.inc ? `<div class="sub" style="margin-bottom:6px">Pemasukan tetap ${fmt(al.fixed)} • tidak tetap ${fmt(al.vari)}</div>
    ${POS.map(p => { const a = al.a[p.id], s = sp[p.id], pc = a ? s / a * 100 : 0; const over = p.id !== 'save' && s > a;
      return `<div class="cr">${tile(p)}<div class="cb"><div class="l"><span>${p.n}</span><em>${fmt(s)} / ${fmt(a)}</em></div><div class="bar ${over ? 'd' : (p.id !== 'save' && pc >= 80 ? 'w' : '')}"><i style="width:${Math.min(100, Math.round(pc))}%;${p.id === 'save' ? 'background:' + p.c : ''}"></i></div></div></div>`; }).join('')}
    <div class="note">Pos Tabungan & Target terisi saat Bos menyetor ke Target. Pos lain terisi dari pengeluaran sesuai kategori.</div>` : `<div class="empty"><div class="eb">${I('down',30)}</div><div>Catat pemasukan bulan ini dulu, lalu pembagian per pos muncul di sini.</div></div>`}</div>
  ${h ? `<div class="card"><div class="ch"><h2>Skor kesehatan keuangan</h2></div><div class="dwrap">${donut([{v:h.score, c:h.score >= 70 ? '#118a60' : h.score >= 40 ? '#f5a524' : '#e5484d'}, {v:100 - h.score, c:'#e8f0ed'}], 100, `<b>${h.score}</b><small>dari 100</small>`)}<div class="dl">${h.checks.map(c => `<div style="align-items:flex-start"><span style="white-space:normal;line-height:1.3;color:${c[0] ? '#0a6a46' : '#8a5a00'}">${esc(c[1])}<br><small style="color:#6f8078">${esc(c[2])}</small></span></div>`).join('')}</div></div></div>` : ''}
  <div class="card"><div class="ch"><h2>Dana darurat</h2></div>
    <div class="note" style="margin:0 0 8px">Disarankan 3 sampai 6 kali pengeluaran bulanan. Karena sebagian pemasukan tidak tetap dan sudah berkeluarga, acuan di sini 6 bulan.</div>
    ${h2.out > 0 ? `<div class="cb"><div class="l"><span>Target 6 bulan</span><span>${fmt(target)}</span></div></div>
      <div class="note" style="margin-top:2px">Rata-rata pengeluaran ${fmt(h2.out)} per bulan.</div>
      ${eg ? `<div class="bar"><i style="width:${Math.min(100, Math.round(eg.saved / eg.target * 100))}%"></i></div><div class="note">Terkumpul ${fmt(eg.saved)} dari target ${fmt(eg.target)}.</div>` : `<button class="btn ghost" data-a="mk-darurat" data-t="${target}">Buat target Dana Darurat ${fmt(target)}</button>`}`
      : '<div class="note">Catat pengeluaran beberapa hari dulu agar target bisa dihitung otomatis.</div>'}</div>
  <div class="card"><div class="ch"><h2>Aturan umum yang dipakai</h2></div>
    <div class="rule"><b>50/30/20</b><p>Kira-kira 50% pemasukan untuk kebutuhan, 30% keinginan, 20% tabungan. Di aplikasi ini disesuaikan: ibadah 5% dan tabungan ditambah target.</p></div>
    <div class="rule"><b>Bayar diri sendiri dulu</b><p>Begitu pemasukan masuk, sisihkan bagian tabungan lebih dulu, baru sisanya dibelanjakan.</p></div>
    <div class="rule"><b>Dana darurat 3 sampai 6 bulan</b><p>Semakin tidak tentu pemasukan, semakin besar sebaiknya cadangannya.</p></div>
    <div class="rule"><b>Pemasukan tidak tetap</b><p>Hasil jualan produk digital dibagi lebih banyak ke tabungan dan dana darurat, supaya kebutuhan rutin tetap ditopang gaji dan tunjangan.</p></div>
    <div class="rule"><b>Amplop keluarga</b><p>Uang dipisah per pos (ibadah, kebutuhan, keinginan, tabungan) agar mudah dipantau.</p></div>
    <div class="note">Ini panduan umum berdasarkan catatan Bos, bukan nasihat keuangan profesional. Persentase bisa diatur sendiri.</div></div>`;
}

/* ---------- Target ---------- */
function vGoals() {
  const h = avgMonthly(), target = Math.round(h.out * 6);
  const sugg = [
    {n:'Dana Darurat', i:'shield', t:target || 0, d:'Cadangan 6 kali pengeluaran bulanan'},
    {n:'Pendidikan Anak', i:'cap', t:0, d:'Menabung untuk biaya sekolah'},
    {n:'Dana Keluarga & Liburan', i:'plane', t:0, d:'Waktu bersama keluarga'},
    {n:'Kendaraan', i:'car', t:0, d:'Uang muka atau beli tunai'},
    {n:'Rumah', i:'home', t:0, d:'Uang muka atau renovasi'}
  ].filter(s => !db.goals.some(g => g.name.toLowerCase() === s.n.toLowerCase()));
  return `<header class="top"><div class="tt">Target keuangan</div><button class="ic" data-a="goal-new" aria-label="Target baru">${I('plus',20)}</button></header>
  <div class="banner">${SVG_MOUNT}<div><h2>Bangun masa depan</h2><p>Tetapkan tujuan, pantau kemajuan, dan setor sedikit demi sedikit.</p></div></div>
  <div class="seg"><button class="${ui.gtab === 'mine' ? 'on' : ''}" data-a="gtab" data-g="mine">Target saya</button><button class="${ui.gtab === 'sugg' ? 'on' : ''}" data-a="gtab" data-g="sugg">Saran</button></div>
  <div class="card">${ui.gtab === 'sugg' ? (sugg.length ? sugg.map((s,k) => `<button class="mr" data-a="goal-sugg" data-k="${k}">${gt(s.i,"#13a073",22)}<span class="tm"><b>${esc(s.n)}</b><small>${esc(s.d)}${s.t ? ' • ' + fmt(s.t) : ''}</small></span>${I('plus',18)}</button>`).join('') : `<div class="empty"><div class="eb">${I('okc',30)}</div><div>Semua saran sudah Bos buat.</div></div>`)
    : (db.goals.length ? db.goals.map(g => { const p = Math.min(100, Math.round(g.saved / g.target * 100));
      return `<button class="goal" data-a="goal-edit" data-id="${esc(g.id)}"><div class="gt">${gt(g.emoji,"#13a073",22)}<div><b>${esc(g.name)}</b><small>${fmt(g.saved)} / ${fmt(g.target)}</small></div><span class="gp">${p}%${I('right',16)}</span></div><div class="bar"><i style="width:${p}%"></i></div></button>`; }).join('')
      : `<div class="empty"><div class="eb">${I('mountain',30)}</div><div>Belum ada target.<br>Buka tab Saran atau tekan + untuk membuat.</div></div>`)}</div>`;
}

/* ---------- Profil ---------- */
function vProfile() {
  const h = healthScore(curYM()), name = db.settings.name;
  const sc = h ? h.score : 0;
  const R = 15.9155, off = 25;
  return `<header class="top"><div class="tt">Profil</div><button class="ic" data-a="tab" data-t="home" aria-label="Beranda">${I('home',20)}</button></header>
  <div class="card pcard"><div class="avatar">${esc(initial())}</div><div><b>${esc(name || 'Belum ada nama')}</b><span class="sub">${db.tx.length} transaksi tercatat</span></div></div>
  <div class="fh"><div><small>Kesehatan keuangan</small><div class="fv">${h ? healthLabel(sc) : 'Belum ada data'}</div><p>${h ? 'Skor bulan ini berdasarkan pemasukan, tabungan, dan dana darurat.' : 'Catat pemasukan bulan ini untuk melihat skor.'}</p></div>
    <div class="ring"><svg viewBox="0 0 42 42"><circle r="${R}" cx="21" cy="21" fill="none" stroke="rgba(255,255,255,.22)" stroke-width="4"/><circle r="${R}" cx="21" cy="21" fill="none" stroke="#fff" stroke-width="4" stroke-linecap="round" stroke-dasharray="${sc} ${100 - sc}" stroke-dashoffset="${off}"/></svg><b>${h ? sc + '%' : '-'}</b></div></div>
  <div class="card">
    <button class="mr" data-a="edit-name">${gt('user',"#13a073",20)}<b>Nama panggilan</b>${I('right',18).replace('class="i"','class="i ch2"')}</button>
    <button class="mr" data-a="split-cfg">${gt('sliders','#7c5cf0',20)}<b>Persen pembagian pemasukan</b>${I('right',18).replace('class="i"','class="i ch2"')}</button>
    <button class="mr" data-a="to-split">${gt('bulb','#e9a417',20)}<b>Aturan dan panduan keuangan</b>${I('right',18).replace('class="i"','class="i ch2"')}</button>
    <button class="mr" data-a="export-csv">${gt('file','#1e9be0',20)}<b>Ekspor ke Excel (CSV)</b>${I('right',18).replace('class="i"','class="i ch2"')}</button>
    <button class="mr" data-a="backup">${gt('download',"#13a073",20)}<b>Cadangkan data</b>${I('right',18).replace('class="i"','class="i ch2"')}</button>
    <button class="mr" data-a="import">${gt('upload',"#13a073",20)}<b>Pulihkan dari cadangan</b>${I('right',18).replace('class="i"','class="i ch2"')}</button>
    <input id="imp" type="file" accept=".json,application/json" hidden>
    <button class="mr dng" data-a="wipe">${gt('trash','#e5484d',20)}<b>Hapus semua data</b></button></div>
  <div class="note" style="text-align:center">Data hanya tersimpan di perangkat ini, tidak dikirim ke server mana pun. Cadangkan secara berkala, terutama sebelum mengganti HP atau membersihkan data browser.</div>`;
}

/* ---------- Modal ---------- */
function setModal(html) {
  const m = $('#modal');
  if (html) { m.innerHTML = `<div class="bd" data-a="close"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div></div>`; document.body.style.overflow = 'hidden'; document.body.classList.add('modal'); return; }
  const bd = m.querySelector('.bd');
  document.body.style.overflow = ''; document.body.classList.remove('modal');
  if (bd && !REDUCE) { bd.classList.add('out'); clearTimeout(setModal.t); setModal.t = setTimeout(() => { if (bd.classList.contains('out')) m.innerHTML = ''; }, 230); } else m.innerHTML = '';
}
const closeModal = () => setModal('');
function chipsGroup(gid, list, val, cat) { return `<div class="cgrid" id="${gid}" data-val="${esc(val)}">${list.map(c => `<button type="button" class="chip ${cat ? 'cat' : ''} ${c.id === val ? 'on' : ''}" data-a="pick" data-g="${gid}" data-v="${esc(c.id)}">${cat ? `<span class="ci g" style="${grad(c.c)}">${I(c.i,15)}</span>` : ''}${esc(c.n)}</button>`).join('')}</div>`; }
const PRIO_LIST = [{id:'high',n:'Wajib'},{id:'mid',n:'Penting'},{id:'low',n:'Boleh ditunda'}];

function mTx(type, id, pre) {
  const t = id ? db.tx.find(x => x.id === id) : null; if (t) type = t.type; pre = pre || {};
  const cats = type === 'in' ? INC : OUT, catId = t ? catOf(type, t.cat).id : (pre.cat || cats[0].id);
  const isPlan = t ? t.status === 'plan' : !!pre.plan, prio = t ? t.prio : (pre.prio || 'mid');
  const amount = t ? t.amount : (pre.amount || 0);
  setModal(`<div id="tx-root" data-type="${type}" data-id="${t ? esc(t.id) : ''}">
    <h3>${t ? 'Ubah' : 'Catat'} ${type === 'in' ? 'pemasukan' : 'pengeluaran'}</h3>
    ${t ? '' : `<div class="seg"><button class="${type === 'in' ? 'on' : ''}" data-a="swtype" data-type="in">Pemasukan</button><button class="${type === 'out' ? 'on' : ''}" data-a="swtype" data-type="out">Pengeluaran</button></div>`}
    <label class="fl" style="margin-top:0">Nominal (Rupiah)</label>${moneyField('f-amt', amount)}
    ${type === 'out' ? `<div id="f-adv"></div>` : ''}
    <label class="fl">${type === 'in' ? 'Pemasukan dari mana?' : 'Untuk apa?'}</label>
    <input id="f-title" type="text" maxlength="80" placeholder="${type === 'in' ? 'mis. Gaji Desember, jualan di lynk.id' : 'mis. Beli beras, bayar listrik'}" value="${t ? esc(t.title) : esc(pre.title || '')}">
    <label class="fl">Kategori</label>${chipsGroup('f-cat', cats, catId, true)}
    ${type === 'out' ? `<label class="fl">Status</label>
      <div class="seg" id="f-status" data-val="${isPlan ? 'plan' : 'done'}" style="margin-bottom:0"><button type="button" class="${!isPlan ? 'on' : ''}" data-a="pick" data-g="f-status" data-v="done">Sudah dibayar</button><button type="button" class="${isPlan ? 'on' : ''}" data-a="pick" data-g="f-status" data-v="plan">Rencana</button></div>
      <div id="f-prio-wrap" class="${isPlan ? '' : 'hide'}"><label class="fl">Skala prioritas</label>${chipsGroup('f-prio', PRIO_LIST, prio, false)}</div>` : ''}
    <label class="fl">Tanggal</label><input id="f-date" type="date" value="${t ? t.date : todayISO()}">
    <label class="fl">Catatan (opsional)</label><input id="f-note" type="text" maxlength="200" value="${t ? esc(t.note) : ''}">
    <button class="btn" data-a="save-tx">Simpan</button>
    ${t && t.status === 'plan' ? `<button class="btn ghost" data-a="pay" data-id="${esc(t.id)}">Tandai sudah dibayar</button>` : ''}
    ${t ? `<button class="btn danger" data-a="del-tx" data-id="${esc(t.id)}">Hapus</button>` : ''}</div>`);
  updateAdv(); setTimeout(() => { const e = $('#f-amt'); if (e && !t) e.focus(); }, 80);
}
function updateAdv() {
  const root = $('#tx-root'), box = $('#f-adv'); if (!root || !box) return;
  const amt = moneyVal('f-amt'), cat = ($('#f-cat') || {dataset:{}}).dataset.val;
  const prio = $('#f-status') && $('#f-status').dataset.val === 'plan' ? ($('#f-prio') || {dataset:{}}).dataset.val || 'mid' : 'high';
  box.innerHTML = advBox(advise(amt, cat, prio, root.dataset.id || null), amt);
}
function mCheck(pre) {
  pre = pre || {};
  setModal(`<div id="ck-root"><h3>Boleh nggak, ya?</h3><div class="note" style="margin:-6px 0 8px">Masukkan rencana pengeluaran, aplikasi menilainya dari saldo dan prioritas Bos.</div>
    <label class="fl">Nominal (Rupiah)</label>${moneyField('c-amt', pre.amount || 0)}
    <label class="fl">Kategori</label>${chipsGroup('c-cat', OUT, pre.cat || OUT[0].id, true)}
    <label class="fl">Seberapa prioritas?</label>${chipsGroup('c-prio', PRIO_LIST, pre.prio || 'mid', false)}
    <div id="c-adv" style="margin-top:12px"></div>
    <button class="btn" data-a="check-plan">Jadikan rencana</button><button class="btn ghost" data-a="close-btn">Tutup</button></div>`);
  updateCheck(); setTimeout(() => { const e = $('#c-amt'); if (e) e.focus(); }, 80);
}
function updateCheck() {
  const box = $('#c-adv'); if (!box) return;
  const amt = moneyVal('c-amt'); box.innerHTML = amt ? advBox(advise(amt, $('#c-cat').dataset.val, $('#c-prio').dataset.val, null), amt) : '';
}
function mSplit(txId) {
  const t = db.tx.find(x => x.id === txId); if (!t) return;
  const sp = db.settings.split[profileOf(t.cat)], pv = k => Math.round(t.amount * sp[k] / 100);
  const gl = db.goals.map(g => ({id:g.id, n:g.name}));
  const def = (emergencyGoal() || db.goals[0] || {}).id || '';
  setModal(`<div id="sp-root" data-amt="${pv('save')}"><h3>Bagi pemasukan ini?</h3>
    <div class="note" style="margin:-6px 0 10px">${fmt(t.amount)} dari ${esc(t.title || catOf('in', t.cat).n)} • pembagian ${profileOf(t.cat) === 'var' ? 'pemasukan tidak tetap' : 'pemasukan tetap'}</div>
    ${POS.map(p => `<div class="cr">${tile(p)}<div class="cb"><div class="l"><span>${p.n}</span><span class="r">${fmt(pv(p.id))}<small>${sp[p.id]}%</small></span></div></div></div>`).join('')}
    ${gl.length ? `<label class="fl">Sisihkan ${fmt(pv('save'))} ke target:</label><div class="cgrid" id="sp-goal" data-val="${esc(def)}">${gl.map(g => `<button type="button" class="chip ${g.id === def ? 'on' : ''}" data-a="pick" data-g="sp-goal" data-v="${esc(g.id)}">${esc(g.n)}</button>`).join('')}</div>
      <button class="btn" data-a="split-do">Sisihkan sekarang</button>` : '<div class="note" style="margin-top:10px">Belum ada target tabungan. Buat dulu di tab Target agar bisa disisihkan.</div>'}
    <button class="btn ghost" data-a="close-btn">Nanti saja</button></div>`);
}
function mBudget(cat) {
  const c = catOf('out', cat), b = db.budgets[cat] || 0;
  setModal(`<div id="bd-root" data-cat="${c.id}"><h3>Batas ${esc(c.n)}</h3><label class="fl" style="margin-top:0">Batas per bulan (Rupiah)</label>${moneyField('b-amt', b)}
    <button class="btn" data-a="save-budget">Simpan</button>${b ? '<button class="btn danger" data-a="del-budget">Hapus batas</button>' : ''}</div>`);
  setTimeout(() => { const e = $('#b-amt'); if (e) e.focus(); }, 80);
}
function mBudgetAll() {
  setModal(`<div id="ba-root"><h3>Atur anggaran bulanan</h3><div class="note" style="margin:-6px 0 4px">Kosongkan kolom untuk tanpa batas.</div>
    ${OUT.map(c => `<label class="fl" style="display:flex;align-items:center;gap:8px"><span class="ti g" style="width:28px;height:28px;border-radius:9px;${grad(c.c)}">${I(c.i,16)}</span>${esc(c.n)}</label>${moneyField('ba-' + c.id, db.budgets[c.id] || 0)}`).join('')}
    <button class="btn" data-a="save-budget-all">Simpan semua</button><button class="btn ghost" data-a="close-btn">Batal</button></div>`);
}
function mGoal(id, pre) {
  const g = id ? db.goals.find(x => x.id === id) : null; pre = pre || {};
  const ic = g ? g.emoji : (pre.icon || 'target');
  setModal(`<div id="g-root" data-id="${g ? esc(g.id) : ''}" data-emoji="${esc(ic)}"><h3>${g ? 'Ubah target' : 'Target baru'}</h3>
    <label class="fl" style="margin-top:0">Nama target</label><input id="g-name" type="text" maxlength="50" placeholder="mis. Dana Darurat, Naik haji" value="${g ? esc(g.name) : esc(pre.name || '')}">
    <label class="fl">Ikon</label><div class="cgrid" id="g-emoji">${GOAL_ICONS.map(e => `<button type="button" class="chip ${ic === e ? 'on' : ''}" data-a="goal-emoji" data-v="${e}" aria-label="${e}">${I(e,20)}</button>`).join('')}</div>
    <label class="fl">Nominal target (Rupiah)</label>${moneyField('g-target', g ? g.target : (pre.target || 0))}
    <label class="fl">Sudah terkumpul (Rupiah)</label>${moneyField('g-saved', g ? g.saved : 0)}
    ${g ? `<label class="fl">Tambah setoran (Rupiah)</label>${moneyField('g-add', 0)}` : ''}
    <button class="btn" data-a="save-goal">Simpan</button>${g ? `<button class="btn danger" data-a="del-goal" data-id="${esc(g.id)}">Hapus target</button>` : ''}</div>`);
}
function mName() {
  setModal(`<div><h3>Nama panggilan</h3><input id="s-name" type="text" maxlength="30" value="${esc(db.settings.name)}" placeholder="mis. Rizky"><button class="btn" data-a="save-settings">Simpan</button><button class="btn ghost" data-a="close-btn">Batal</button></div>`);
  setTimeout(() => { const e = $('#s-name'); if (e) e.focus(); }, 80);
}
function mSplitCfg() {
  const grp = (p, title) => `<div class="fl" style="margin-top:16px">${title}</div><div class="pgrid">${POS.map(k => `<label>${k.n}<input class="pc" data-p="${p}" data-k="${k.id}" type="text" inputmode="numeric" maxlength="3" value="${db.settings.split[p][k.id]}"></label>`).join('')}</div><div class="note" id="sum-${p}"></div>`;
  setModal(`<div id="cfg-root"><h3>Persen pembagian pemasukan</h3><div class="note" style="margin:-6px 0 0">Tiap kelompok harus berjumlah 100%.</div>
    ${grp('tetap','Pemasukan tetap (gaji, tunjangan, honor)')}${grp('var','Pemasukan tidak tetap (usaha, kebun, hadiah, lainnya)')}
    <button class="btn" data-a="save-cfg">Simpan</button><button class="btn ghost" data-a="reset-cfg">Kembalikan ke standar</button><button class="btn ghost" data-a="close-btn">Batal</button></div>`);
  updateCfgSums();
}
function updateCfgSums() {
  for (const p of ['tetap','var']) { let tot = 0; document.querySelectorAll(`.pc[data-p="${p}"]`).forEach(i => tot += parseInt(i.value.replace(/\D/g,'') || '0', 10)); const e = $('#sum-' + p); if (e) { e.textContent = 'Jumlah: ' + tot + '%'; e.style.color = tot === 100 ? '#118a60' : '#e5484d'; } }
}

/* ---------- Render ---------- */
function vOnboard() {
  return `<div class="obx"><div class="obh">${SVG_CITY}</div><div class="lg"><img src="icon-192.png" alt="" width="44" height="44"><b>ARTU Kas</b></div>
    <h1>Kendalikan keuanganmu</h1><p>Catat pemasukan dan pengeluaran, pantau grafiknya, dan dapat saran apakah suatu pengeluaran layak dilakukan.</p>
    <label class="fl">Nama panggilan Bos</label><input id="s-name" class="in" type="text" maxlength="30" placeholder="mis. Rizky">
    <button class="btn" data-a="start">Mulai ${I('right',18)}</button><div class="note" style="text-align:center">Data tersimpan di perangkat ini saja dan tetap bisa dipakai tanpa internet.</div></div>`;
}
const NAV = [['home','Beranda','navhome'],['stats','Analitik','navstats'],['budget','Anggaran','navbudget'],['goals','Target','navgoals'],['profile','Profil','navprofile']];
function buildNav() { if (!$('#defs')) { const d = document.createElement('div'); d.id = 'defs'; d.innerHTML = DEFS; document.body.prepend(d); } $('#nav').innerHTML = '<span class="ind" aria-hidden="true"></span>' + NAV.map(n => `<button data-a="tab" data-t="${n[0]}">${I(n[2],22)}<span>${n[1]}</span></button>`).join(''); }
function render(mode) {
  const view = $('#view');
  document.body.classList.toggle('onb', !db.settings.onboarded);
  view.className = mode === true ? 'enter' : mode === 'soft' ? 'soft' : '';
  if (!db.settings.onboarded) { view.className = 'enter'; view.innerHTML = vOnboard(); return; }
  const V = {home:vHome, tx:vTx, stats:vStats, budget:vBudget, goals:vGoals, profile:vProfile};
  view.innerHTML = V[ui.tab]();
  const ids = NAV.map(n => n[0]), at = ids.indexOf(ui.tab);
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.t === ui.tab));
  const ind = $('#nav .ind'); if (ind) { ind.style.transform = 'translateX(' + Math.max(0, at) * 100 + '%)'; ind.style.opacity = at < 0 ? 0 : 1; }
  if (mode) view.querySelectorAll('[data-count]').forEach(countUp);
}

/* ---------- Ekspor / cadangan ---------- */
const CAN_DL = (() => { try { return window.self === window.top; } catch (e) { return false; } })();
function mOut(name, text) {
  window.__out = text;
  setModal(`<div><h3>${esc(name)}</h3><div class="note" style="margin:-6px 0 8px">Unduhan file tidak tersedia di tampilan ini. Salin teks di bawah, lalu tempel ke file di komputer Bos.</div><textarea id="o-text" class="in" rows="9" readonly style="font-size:12px;font-family:monospace"></textarea><button class="btn" data-a="copy-out">Salin semua</button><button class="btn ghost" data-a="close-btn">Tutup</button></div>`);
  $('#o-text').value = text;
}
function dl(name, text, type) {
  if (!CAN_DL) { mOut(name, text); return; }
  const b = new Blob([text], {type}), u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3000);
}
function csvCell(v) { let s = String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }
function exportCsv() {
  const rows = [['Tanggal','Jenis','Kategori','Keterangan','Nominal','Status','Prioritas','Catatan']];
  db.tx.slice().sort((a,b) => a.date.localeCompare(b.date)).forEach(t => rows.push([t.date, t.type === 'in' ? 'Pemasukan' : 'Pengeluaran', catOf(t.type,t.cat).n, t.title, t.amount, t.status === 'plan' ? 'Rencana' : 'Selesai', t.type === 'out' && t.status === 'plan' ? PRIO[t.prio].n : '', t.note]));
  dl('artu-kas-' + todayISO() + '.csv', '\ufeff' + rows.map(r => r.map((v,i) => i === 4 ? String(v) : csvCell(v)).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
  if (CAN_DL) toast('File CSV diunduh');
}

/* ---------- Aksi ---------- */
const val = id => { const e = $('#' + id); return e ? e.value.trim() : ''; };
function saveTx() {
  const r = $('#tx-root'), type = r.dataset.type, id = r.dataset.id, amt = moneyVal('f-amt');
  if (amt <= 0) { toast('Isi nominalnya dulu'); $('#f-amt').focus(); return; }
  const date = val('f-date'); if (!/^\d{4}-\d{2}-\d{2}$/.test(date)) { toast('Tanggal belum benar'); return; }
  const cat = $('#f-cat').dataset.val, plan = type === 'out' && $('#f-status').dataset.val === 'plan';
  const rec = {type, amount:amt, cat, title:val('f-title') || catOf(type,cat).n, date, status:plan ? 'plan' : 'done', prio:plan ? $('#f-prio').dataset.val : 'mid', note:val('f-note')};
  let newId = id;
  if (id) Object.assign(db.tx.find(t => t.id === id), rec); else { newId = uid(); db.tx.push(Object.assign({id:newId}, rec)); }
  save(); closeModal();
  if (type === 'in' && !id && db.settings.onboarded) { render('soft'); mSplit(newId); return; }
  toast('Tersimpan'); render('soft');
}
function act(a, el, ev) {
  switch (a) {
    case 'tab': ui.tab = el.dataset.t; ui.sel = null; render(true); try { window.scrollTo({top:0}); } catch (x) {} break;
    case 'mprev': ui.month = shiftMonth(ui.month,-1); render('soft'); break;
    case 'mnext': ui.month = shiftMonth(ui.month,1); render('soft'); break;
    case 'eye': db.settings.hide = !db.settings.hide; save(); render(); break;
    case 'add': mTx(el.dataset.type, null, {plan:!!el.dataset.plan}); break;
    case 'check': mCheck(); break;
    case 'edit': mTx(null, el.dataset.id); break;
    case 'swtype': mTx(el.dataset.type, null, {}); break;
    case 'pick': {
      const c = el.parentElement; c.dataset.val = el.dataset.v; c.querySelectorAll('button').forEach(b => b.classList.toggle('on', b === el));
      if (el.dataset.g === 'f-status') $('#f-prio-wrap').classList.toggle('hide', el.dataset.v !== 'plan');
      if (el.dataset.g === 'f-cat' || el.dataset.g === 'f-prio' || el.dataset.g === 'f-status') updateAdv();
      if (el.dataset.g === 'c-cat' || el.dataset.g === 'c-prio') updateCheck();
      break; }
    case 'save-tx': saveTx(); break;
    case 'del-tx':
      if (!el.dataset.arm) { el.dataset.arm = 1; el.textContent = 'Tekan lagi untuk menghapus'; break; }
      db.tx = db.tx.filter(t => t.id !== el.dataset.id); save(); closeModal(); toast('Dihapus'); render('soft'); break;
    case 'pay': { const t = db.tx.find(x => x.id === el.dataset.id); if (t) { t.status = 'done'; t.date = todayISO(); save(); closeModal(); toast('Ditandai sudah dibayar'); render('soft'); } break; }
    case 'check-plan': { const amt = moneyVal('c-amt'); if (!amt) { toast('Isi nominalnya dulu'); break; } mTx('out', null, {plan:true, amount:amt, cat:$('#c-cat').dataset.val, prio:$('#c-prio').dataset.val}); break; }
    case 'hist': ui.filter = el.dataset.f; ui.q = ''; ui.tab = 'tx'; render(true); try { window.scrollTo({top:0}); } catch (x) {} break;
    case 'filter': ui.filter = el.dataset.f; ui.tab = 'tx'; render(true); break;
    case 'period': ui.period = el.dataset.p; ui.sel = null; render(true); break;
    case 'bar': ui.sel = +el.dataset.i; render(); break;
    case 'btab': ui.btab = el.dataset.b; render(true); break;
    case 'gtab': ui.gtab = el.dataset.g; render('soft'); break;
    case 'to-split': ui.tab = 'budget'; ui.btab = 'split'; render(true); break;
    case 'budget-edit': mBudget(el.dataset.c); break;
    case 'budget-all': mBudgetAll(); break;
    case 'save-budget': { const v = moneyVal('b-amt'), c = $('#bd-root').dataset.cat; if (v > 0) db.budgets[c] = v; else delete db.budgets[c]; save(); closeModal(); toast('Tersimpan'); render('soft'); break; }
    case 'save-budget-all': OUT.forEach(c => { const v = moneyVal('ba-' + c.id); if (v > 0) db.budgets[c.id] = v; else delete db.budgets[c.id]; }); save(); closeModal(); toast('Anggaran tersimpan'); render('soft'); break;
    case 'del-budget': delete db.budgets[$('#bd-root').dataset.cat]; save(); closeModal(); render('soft'); break;
    case 'goal-new': mGoal(null); break;
    case 'goal-edit': mGoal(el.dataset.id); break;
    case 'goal-sugg': {
      const h = avgMonthly(), tg = Math.round(h.out * 6);
      const S = [{n:'Dana Darurat', i:'shield', t:tg}, {n:'Pendidikan Anak', i:'cap', t:0}, {n:'Dana Keluarga & Liburan', i:'plane', t:0}, {n:'Kendaraan', i:'car', t:0}, {n:'Rumah', i:'home', t:0}]
        .filter(s => !db.goals.some(g => g.name.toLowerCase() === s.n.toLowerCase()))[+el.dataset.k];
      if (S) mGoal(null, {name:S.n, icon:S.i, target:S.t}); break; }
    case 'goal-emoji': { const r = $('#g-root'); r.dataset.emoji = el.dataset.v; document.querySelectorAll('#g-emoji .chip').forEach(b => b.classList.toggle('on', b === el)); break; }
    case 'save-goal': {
      const r = $('#g-root'), name = val('g-name'), target = moneyVal('g-target');
      if (!name) { toast('Isi nama target'); break; } if (target <= 0) { toast('Isi nominal target'); break; }
      const saved = moneyVal('g-saved'), add = moneyVal('g-add');
      if (r.dataset.id) { const g = db.goals.find(x => x.id === r.dataset.id); Object.assign(g, {name, target, emoji:r.dataset.emoji, saved:saved + add}); if (add) g.log.push({d:todayISO(), a:add}); }
      else db.goals.push({id:uid(), name, target, saved, emoji:r.dataset.emoji, log:[]});
      save(); closeModal(); toast('Tersimpan'); ui.gtab = 'mine'; render('soft'); break; }
    case 'del-goal':
      if (!el.dataset.arm) { el.dataset.arm = 1; el.textContent = 'Tekan lagi untuk menghapus'; break; }
      db.goals = db.goals.filter(g => g.id !== el.dataset.id); save(); closeModal(); render('soft'); break;
    case 'mk-darurat': mGoal(null, {name:'Dana Darurat', icon:'shield', target:+el.dataset.t}); break;
    case 'split-do': {
      const r = $('#sp-root'), gid = $('#sp-goal').dataset.val, amt = +r.dataset.amt, g = db.goals.find(x => x.id === gid);
      if (g && amt > 0) { g.saved += amt; g.log.push({d:todayISO(), a:amt}); save(); toast(fmt(amt) + ' disisihkan ke ' + g.name); }
      closeModal(); render('soft'); break; }
    case 'split-cfg': mSplitCfg(); break;
    case 'save-cfg': {
      const nv = {};
      for (const p of ['tetap','var']) { nv[p] = {}; let tot = 0; document.querySelectorAll(`.pc[data-p="${p}"]`).forEach(i => { const n = parseInt(i.value.replace(/\D/g,'') || '0', 10); nv[p][i.dataset.k] = n; tot += n; }); if (tot !== 100) { toast('Jumlah tiap kelompok harus 100%'); return; } }
      db.settings.split = nv; save(); closeModal(); toast('Tersimpan'); render('soft'); break; }
    case 'reset-cfg': db.settings.split = JSON.parse(JSON.stringify(DEF_SPLIT)); save(); closeModal(); toast('Dikembalikan ke standar'); render('soft'); break;
    case 'export-csv': exportCsv(); break;
    case 'backup': dl('artu-kas-cadangan-' + todayISO() + '.json', JSON.stringify(db), 'application/json'); if (CAN_DL) toast('Cadangan diunduh'); break;
    case 'import': $('#imp').click(); break;
    case 'wipe':
      if (!el.dataset.arm) { el.dataset.arm = 1; el.querySelector('b').textContent = 'Yakin? Tekan lagi untuk menghapus semua'; break; }
      db = clean({}); db.settings.onboarded = true; save(); toast('Semua data dihapus'); render('soft'); break;
    case 'edit-name': mName(); break;
    case 'save-settings': db.settings.name = val('s-name').slice(0,30); save(); closeModal(); render('soft'); break;
    case 'start': db.settings.name = val('s-name').slice(0,30); db.settings.onboarded = true; save(); render(true); break;
    case 'close-btn': closeModal(); break;
    case 'copy-out': { const ta = $('#o-text'); const done = () => toast('Tersalin'); try { navigator.clipboard.writeText(window.__out).then(done, () => { ta.select(); toast('Teks terpilih, tekan salin'); }); } catch (x) { ta.select(); toast('Teks terpilih, tekan salin'); } break; }
    case 'close': if (el === ev.target) closeModal(); break;
  }
}
document.addEventListener('click', e => { const el = e.target.closest('[data-a]'); if (el) act(el.dataset.a, el, e); });
document.addEventListener('input', e => {
  const i = e.target;
  if (i.matches && i.matches('[data-money]')) {
    const pos = i.selectionStart, before = i.value, nb = before.slice(0,pos).replace(/\D/g,'').length;
    const d = before.replace(/\D/g,'').replace(/^0+(?=\d)/,'').slice(0,13), f = d.replace(/\B(?=(\d{3})+(?!\d))/g,'.');
    i.value = f; let c = 0, cnt = 0; while (c < f.length && cnt < nb) { if (/\d/.test(f[c])) cnt++; c++; }
    try { i.setSelectionRange(c,c); } catch (x) {}
    const say = i.closest('.mg').querySelector('.say'); say.textContent = d && +d ? terbilang(+d) + ' rupiah' : '';
    if (i.id === 'f-amt') updateAdv(); if (i.id === 'c-amt') updateCheck();
  } else if (i.id === 'q') { ui.q = i.value; $('#txlist').innerHTML = txList(); }
  else if (i.classList && i.classList.contains('pc')) updateCfgSums();
});
document.addEventListener('change', e => {
  if (e.target.id !== 'imp' || !e.target.files[0]) return;
  const f = e.target.files[0], r = new FileReader();
  r.onload = () => { try { const d = clean(JSON.parse(r.result)); if (!d.tx.length && !d.goals.length) throw 0; d.settings.onboarded = true; db = d; save(); toast('Data dipulihkan'); render('soft'); } catch (x) { toast('File cadangan tidak valid'); } };
  r.readAsText(f);
});
buildNav();
render(true);
if ('serviceWorker' in navigator && location.protocol.startsWith('http') && CAN_DL) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
