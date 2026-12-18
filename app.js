(() => {
'use strict';
const KEY = 'artukas.v1';

/* ---------- Konfigurasi ---------- */
const OUT = [
  {id:'makan',n:'Makan & Minum',e:'🍽️',c:'#0f8a5f'},
  {id:'transport',n:'Transportasi',e:'🚗',c:'#4f6bed'},
  {id:'belanja',n:'Belanja',e:'🛍️',c:'#f5a524'},
  {id:'tagihan',n:'Tagihan & Listrik',e:'💡',c:'#e5484d'},
  {id:'kesehatan',n:'Kesehatan',e:'💊',c:'#14b8a6'},
  {id:'pendidikan',n:'Pendidikan',e:'📚',c:'#8b5cf6'},
  {id:'keluarga',n:'Keluarga & Anak',e:'👨‍👩‍👧',c:'#ec4899'},
  {id:'sedekah',n:'Zakat, Infak & Sedekah',e:'🤲',c:'#0ea5e9'},
  {id:'hiburan',n:'Hiburan',e:'🎬',c:'#f97316'},
  {id:'lain_o',n:'Lainnya',e:'📦',c:'#94a3b8'}
];
const INC = [
  {id:'gaji',n:'Gaji',e:'💼',c:'#0f8a5f'},
  {id:'honor',n:'Honor & Tunjangan',e:'🏷️',c:'#4f6bed'},
  {id:'usaha',n:'Usaha & Produk Digital',e:'💻',c:'#8b5cf6'},
  {id:'kebun',n:'Kebun & Sawit',e:'🌴',c:'#65a30d'},
  {id:'hadiah',n:'Hadiah & Bonus',e:'🎁',c:'#ec4899'},
  {id:'lain_i',n:'Lainnya',e:'💰',c:'#94a3b8'}
];
const POS = [
  {id:'ibadah',n:'Ibadah & Sedekah',e:'🤲',c:'#0ea5e9'},
  {id:'need',n:'Kebutuhan',e:'🏠',c:'#0f8a5f'},
  {id:'want',n:'Keinginan',e:'🎉',c:'#f97316'},
  {id:'save',n:'Tabungan & Target',e:'🏦',c:'#8b5cf6'}
];
const POS_OF = {sedekah:'ibadah',makan:'need',transport:'need',tagihan:'need',kesehatan:'need',pendidikan:'need',keluarga:'need',belanja:'want',hiburan:'want',lain_o:'want'};
const VAR_CATS = ['usaha','kebun','hadiah','lain_i'];
const DEF_SPLIT = {tetap:{ibadah:5,need:50,want:15,save:30}, var:{ibadah:5,need:25,want:10,save:60}};
const PRIO = {high:{n:'Wajib',c:'#e5484d'}, mid:{n:'Penting',c:'#d98a00'}, low:{n:'Boleh ditunda',c:'#5b7a6d'}};
const PRANK = {high:0, mid:1, low:2};
const GOAL_EMOJI = ['🎯','🛡️','🏠','🚗','🕋','🎓','💻','✈️','👶','💍'];
const MON = ['Januari','Februari','Maret','April','Mei','Juni','Juli','Agustus','September','Oktober','November','Desember'];
const MON3 = ['Jan','Feb','Mar','Apr','Mei','Jun','Jul','Agu','Sep','Okt','Nov','Des'];
const catOf = (type,id) => { const l = type === 'in' ? INC : OUT; return l.find(c => c.id === id) || l[l.length-1]; };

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
  const yr = d.slice(0,4);
  return (+d.slice(8,10)) + ' ' + MON3[+d.slice(5,7)-1] + (yr !== t.slice(0,4) ? ' ' + yr : '');
};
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
    o.goals.push({id:String(g.id || uid()), name:String(g.name || 'Target').slice(0,50), target:Math.round(tg), saved:Math.max(0, Math.round(Number(g.saved) || 0)), emoji:String(g.emoji || '🎯').slice(0,4), log});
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
    else if (run - t.amount < buf) l = t.prio === 'high' ? 'warn' : (t.prio === 'mid' ? 'warn' : 'no');
    else l = 'ok';
    if (l !== 'no') run -= t.amount;
    res[t.id] = l;
  }
  return res;
}
const VL = {ok:{i:'✅',n:'Bisa dibayar'}, warn:{i:'⚠️',n:'Tipis'}, no:{i:'⛔',n:'Tunggu dana'}};
function advBox(a, amount) {
  if (!amount) return '';
  const ic = {ok:'✅',warn:'⚠️',no:'⛔'}[a.lvl];
  return `<div class="adv ${a.lvl}"><b>${ic} ${esc(a.title)}</b><ul>${a.lines.map(l => '<li>' + esc(l) + '</li>').join('')}</ul><small>Batas aman untuk pengeluaran ini: <b>${fmt(a.maxSafe)}</b></small></div>`;
}

/* ---------- UI state ---------- */
let ui = {tab:'home', month:curYM(), period:'month', filter:'all', q:'', sel:null, btab:'budget', modal:null};
function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('show'); clearTimeout(toast.t); toast.t = setTimeout(() => t.classList.remove('show'), 2400); }

/* ---------- Ilustrasi SVG ---------- */
const SVG_CITY = `<svg viewBox="0 0 340 230" role="img" aria-label="Ilustrasi kota saat matahari terbit"><defs><linearGradient id="sk" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#bfe9f5"/><stop offset=".55" stop-color="#ffe9c7"/><stop offset="1" stop-color="#ffd7a8"/></linearGradient><linearGradient id="hl" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2fb584"/><stop offset="1" stop-color="#0f6b4b"/></linearGradient></defs><rect width="340" height="230" fill="url(#sk)"/><circle cx="250" cy="120" r="34" fill="#fff4c9"/><circle cx="250" cy="120" r="22" fill="#ffd36b"/><g fill="#8fb9c9" opacity=".7"><rect x="40" y="110" width="18" height="60"/><rect x="62" y="95" width="22" height="75"/><rect x="88" y="120" width="16" height="50"/><rect x="108" y="100" width="20" height="70"/><rect x="132" y="125" width="18" height="45"/></g><path d="M0 170 C60 150 120 175 180 162 C240 150 290 170 340 158 L340 230 L0 230Z" fill="url(#hl)"/><path d="M0 200 C70 182 140 205 220 190 C270 182 310 195 340 188 L340 230 L0 230Z" fill="#0a4a35"/><g><rect x="60" y="150" width="6" height="30" rx="3" fill="#7a4a2a"/><circle cx="63" cy="146" r="16" fill="#1f9d6e"/><circle cx="52" cy="154" r="11" fill="#2fb584"/><circle cx="75" cy="154" r="11" fill="#17835c"/></g></svg>`;
const SVG_MOUNT = `<svg viewBox="0 0 340 150" role="img" aria-label="Ilustrasi pegunungan"><defs><linearGradient id="ms" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#4aa3df"/><stop offset="1" stop-color="#bfe3f7"/></linearGradient></defs><rect width="340" height="150" fill="url(#ms)"/><circle cx="285" cy="38" r="16" fill="#fff6d0" opacity=".9"/><path d="M0 150 L70 62 L110 104 L190 28 L290 150Z" fill="#5d7f99"/><path d="M190 28 L162 62 L178 58 L190 74 L204 58 L220 66Z" fill="#fff"/><path d="M70 62 L52 86 L66 80 L78 92 L90 78Z" fill="#fff" opacity=".95"/><path d="M0 150 L120 92 L210 150Z" fill="#3f6b5a"/><path d="M150 150 L250 84 L340 150Z" fill="#2d5a49"/></svg>`;

/* ---------- Komponen ---------- */
function monthNav() {
  return `<div class="mnav"><button class="ic" data-a="mprev" aria-label="Bulan sebelumnya">‹</button><span>${monthLabel(ui.month)}</span><button class="ic" data-a="mnext" aria-label="Bulan berikutnya">›</button></div>`;
}
function prioBadge(p) { return `<i class="pr" style="color:${PRIO[p].c};background:${PRIO[p].c}1a">${PRIO[p].n}</i>`; }
function row(t, v) {
  const c = catOf(t.type, t.cat), plan = t.status === 'plan';
  const extra = plan ? ' • ' + prioBadge(t.prio) : '';
  const vb = plan && v ? `<span class="vb ${v}">${VL[v].i} ${VL[v].n}</span>` : '';
  return `<button class="tx" data-a="edit" data-id="${esc(t.id)}"><span class="ti" style="background:${c.c}22">${c.e}</span><span class="tm"><b>${esc(t.title || c.n)}</b><small>${esc(c.n)} • ${dLabel(t.date)}${extra}</small>${vb}</span><span class="ta ${t.type}">${t.type === 'in' ? '+' : '-'} ${fmt(t.amount)}</span></button>`;
}
function donut(items, total, center) {
  let off = 0;
  const segs = items.filter(i => i.v > 0).map(i => { const p = i.v / total * 100; const s = `<circle r="15.9155" cx="21" cy="21" fill="none" stroke="${i.c}" stroke-width="5.5" stroke-dasharray="${p.toFixed(3)} ${(100-p).toFixed(3)}" stroke-dashoffset="${(25-off).toFixed(3)}"/>`; off += p; return s; }).join('');
  return `<div class="donut"><svg viewBox="0 0 42 42" aria-hidden="true"><circle r="15.9155" cx="21" cy="21" fill="none" stroke="#e8efec" stroke-width="5.5"/>${segs}</svg><div class="dc">${center}</div></div>`;
}
function groupByDate(list, vmap) {
  const g = {}; list.forEach(t => (g[t.date] = g[t.date] || []).push(t));
  return Object.keys(g).sort().reverse().map(d => `<div class="dh">${dLabel(d)}</div>` + g[d].map(t => row(t, vmap && vmap[t.id])).join('')).join('');
}

/* ---------- Tampilan: Beranda ---------- */
function vHome() {
  const st = stats(ui.month), bal = balance(), gs = goalsSaved(), hide = db.settings.hide;
  const mk = s => hide ? 'Rp ••••••' : s, name = db.settings.name;
  const plans = plansSorted(), vm = simulate();
  const recent = db.tx.filter(dn).sort(byDateDesc).slice(0,5);
  return `
  <header class="top"><div class="brand"><img src="icon-192.png" alt="" width="40" height="40"><div><div class="hi">Assalamu'alaikum${name ? ', ' + esc(name) : ''}</div><div class="sub">ARTU Kas • catatan keuanganmu</div></div></div><button class="ic" data-a="settings" aria-label="Pengaturan">⚙️</button></header>
  ${monthNav()}
  <section class="hero">
    <div class="hl">Total saldo <button class="eye" data-a="eye" aria-label="Tampilkan atau sembunyikan saldo">${hide ? '🙈' : '👁️'}</button></div>
    <div class="hv">${mk(fmt(bal))}</div>
    <div class="hrow"><div><small>⬇ Pemasukan</small><b>${mk(fmt(st.inc))}</b></div><div><small>⬆ Pengeluaran</small><b>${mk(fmt(st.out))}</b></div></div>
    ${gs > 0 ? `<div class="hsub">🏦 Di target tabungan ${mk(fmt(gs))} • Bebas dipakai ${mk(fmt(bal - gs))}</div>` : ''}
  </section>
  <div class="qa">
    <button data-a="add" data-type="in"><i>💵</i>Pemasukan</button>
    <button data-a="add" data-type="out"><i>🛒</i>Pengeluaran</button>
    <button data-a="add" data-type="out" data-plan="1"><i>📝</i>Rencana</button>
    <button data-a="check"><i>🤔</i>Boleh?</button>
  </div>
  ${plans.length ? `<div class="card"><div class="ch"><h2>Rencana pengeluaran</h2><button class="link" data-a="filter" data-f="plan">Lihat semua</button></div>
    ${plans.slice(0,4).map(t => { const c = catOf('out',t.cat); return `<div class="tx"><span class="ti" style="background:${c.c}22">${c.e}</span><span class="tm"><b>${esc(t.title || c.n)}</b><small>${prioBadge(t.prio)} • ${dLabel(t.date)} • ${fmt(t.amount)}</small><span class="vb ${vm[t.id]}">${VL[vm[t.id]].i} ${VL[vm[t.id]].n}</span></span><button class="pay" data-a="pay" data-id="${esc(t.id)}">Bayar</button></div>`; }).join('')}
    <div class="note">Urutan menurut prioritas, dinilai dari saldo bebas setelah rencana di atasnya.</div></div>` : ''}
  <div class="card"><div class="ch"><h2>Transaksi terbaru</h2><button class="link" data-a="tab" data-t="tx">Lihat semua</button></div>
    ${recent.length ? recent.map(t => row(t)).join('') : '<div class="empty"><b>🧾</b>Belum ada transaksi.<br>Tekan tombol + untuk mencatat.</div>'}</div>`;
}

/* ---------- Tampilan: Transaksi ---------- */
function txList() {
  let list = db.tx.slice(); const f = ui.filter, q = ui.q.trim().toLowerCase();
  if (f === 'plan') list = list.filter(t => t.status === 'plan');
  else {
    list = list.filter(t => dn(t) && inM(t, ui.month));
    if (f === 'in' || f === 'out') list = list.filter(t => t.type === f);
  }
  if (q) list = list.filter(t => (t.title + ' ' + catOf(t.type,t.cat).n + ' ' + t.note).toLowerCase().includes(q));
  if (!list.length) return '<div class="empty"><b>🔍</b>Tidak ada data.</div>';
  if (f === 'plan') { const vm = simulate(); const ids = new Set(list.map(t => t.id)); return plansSorted().filter(t => ids.has(t.id)).map(t => row(t, vm[t.id])).join(''); }
  return groupByDate(list.sort(byDateDesc));
}
function vTx() {
  const F = [['all','Semua'],['in','Pemasukan'],['out','Pengeluaran'],['plan','Rencana']];
  return `<header class="top"><div><div class="hi">Transaksi</div><div class="sub">Semua catatan pemasukan dan pengeluaran</div></div><button class="ic" data-a="export-csv" aria-label="Ekspor CSV">⬇️</button></header>
  ${ui.filter === 'plan' ? '' : monthNav()}
  <div class="chips">${F.map(([k,n]) => `<button class="chip ${ui.filter === k ? 'on' : ''}" data-a="filter" data-f="${k}">${n}</button>`).join('')}</div>
  <input id="q" class="search" type="search" placeholder="Cari transaksi..." value="${esc(ui.q)}">
  <div class="card" id="txlist">${txList()}</div>`;
}

/* ---------- Tampilan: Analitik ---------- */
function bucketsDef() {
  const p = ui.period, now = new Date();
  if (p === 'week') {
    const d = new Date(now); d.setDate(d.getDate() - (d.getDay() + 6) % 7);
    const days = [...Array(7)].map((_,i) => { const x = new Date(d); x.setDate(d.getDate() + i); return iso(x); });
    return {labels:['Sen','Sel','Rab','Kam','Jum','Sab','Min'], n:7, idx:t => days.indexOf(t.date), title:'Minggu ini', sel:i => days[i]};
  }
  if (p === 'year') {
    const y = ui.month.slice(0,4);
    return {labels:MON3, n:12, idx:t => t.date.startsWith(y) ? +t.date.slice(5,7) - 1 : -1, title:'Tahun ' + y, sel:i => MON[i]};
  }
  const dim = daysIn(ui.month), n = Math.ceil(dim / 7);
  return {labels:[...Array(n)].map((_,i) => (i*7+1) + '-' + Math.min(dim, i*7+7)), n, idx:t => t.date.startsWith(ui.month) ? Math.floor((+t.date.slice(8,10) - 1) / 7) : -1, title:monthLabel(ui.month), sel:i => 'Tanggal ' + ((i*7+1) + '-' + Math.min(dim, i*7+7))};
}
function chartSvg(b, inc, out) {
  const W = 340, H = 180, pl = 40, pb = 22, pt = 10, max = Math.max(1, ...inc, ...out);
  const pw = Math.pow(10, Math.floor(Math.log10(max))), fr = max / pw;
  const nice = (fr <= 1 ? 1 : fr <= 2 ? 2 : fr <= 4 ? 4 : fr <= 8 ? 8 : 10) * pw;
  const ih = H - pb - pt, iw = W - pl - 4, step = iw / b.n, bw = Math.min(14, step * 0.32);
  let s = '';
  for (let i = 0; i <= 4; i++) { const y = pt + ih * (1 - i/4); s += `<line x1="${pl}" x2="${W-4}" y1="${y}" y2="${y}" stroke="#e8efec" stroke-width="1"/><text x="${pl-6}" y="${y+3.5}" text-anchor="end" font-size="10" fill="#6b7c75">${compact(nice*i/4)}</text>`; }
  for (let i = 0; i < b.n; i++) {
    const cx = pl + step * (i + .5), hi = inc[i] / nice * ih, ho = out[i] / nice * ih, on = ui.sel === i;
    if (on) s += `<rect x="${cx - step/2 + 1}" y="${pt}" width="${step - 2}" height="${ih}" rx="6" fill="#e3f5ec"/>`;
    s += `<rect x="${cx - bw - 1}" y="${pt + ih - hi}" width="${bw}" height="${Math.max(hi, inc[i] ? 2 : 0)}" rx="3" fill="#8fdcbc"/><rect x="${cx + 1}" y="${pt + ih - ho}" width="${bw}" height="${Math.max(ho, out[i] ? 2 : 0)}" rx="3" fill="#0f6b4b"/>`;
    s += `<text x="${cx}" y="${H - 6}" text-anchor="middle" font-size="10" fill="#6b7c75">${b.labels[i]}</text><rect data-a="bar" data-i="${i}" x="${cx - step/2}" y="${pt}" width="${step}" height="${ih + pb}" fill="transparent"/>`;
  }
  return `<svg viewBox="0 0 ${W} ${H}" width="100%" role="img" aria-label="Grafik pemasukan dan pengeluaran">${s}</svg>`;
}
function vStats() {
  const b = bucketsDef(), inc = Array(b.n).fill(0), out = Array(b.n).fill(0), catOut = {}, catIn = {};
  db.tx.filter(dn).forEach(t => {
    const i = b.idx(t); if (i < 0) return;
    if (t.type === 'in') { inc[i] += t.amount; catIn[t.cat] = (catIn[t.cat] || 0) + t.amount; }
    else { out[i] += t.amount; catOut[t.cat] = (catOut[t.cat] || 0) + t.amount; }
  });
  const totOut = out.reduce((a,c) => a + c, 0), totIn = inc.reduce((a,c) => a + c, 0);
  if (ui.sel == null || ui.sel >= b.n) ui.sel = Math.max(0, out.indexOf(Math.max(...out)));
  const i = ui.sel;
  const outL = Object.keys(catOut).map(k => ({k, v:catOut[k], c:catOf('out',k)})).sort((a,c) => c.v - a.v);
  const inL = Object.keys(catIn).map(k => ({k, v:catIn[k], c:catOf('in',k)})).sort((a,c) => c.v - a.v);
  return `<header class="top"><div><div class="hi">Analitik</div><div class="sub">${esc(b.title)}</div></div></header>
  <div class="seg">${[['week','Minggu'],['month','Bulan'],['year','Tahun']].map(([k,n]) => `<button class="${ui.period === k ? 'on' : ''}" data-a="period" data-p="${k}">${n}</button>`).join('')}</div>
  ${ui.period === 'month' ? monthNav() : ''}
  <div class="card"><div class="sub">Total pengeluaran</div><div class="big">${fmt(totOut)}</div>
    <div class="up">Pemasukan ${fmt(totIn)} • Selisih <span class="${totIn - totOut < 0 ? 'neg' : ''}">${fmt(totIn - totOut)}</span></div>
    ${chartSvg(b, inc, out)}
    <div class="legend"><span><i style="background:#8fdcbc"></i>Pemasukan</span><span><i style="background:#0f6b4b"></i>Pengeluaran</span></div>
    <div class="note">${esc(b.sel(i))}: masuk ${fmt(inc[i])} • keluar ${fmt(out[i])}</div></div>
  <div class="card"><div class="ch"><h2>Pengeluaran per kategori</h2></div>
    ${outL.length ? `<div class="dwrap">${donut(outL.map(x => ({v:x.v, c:x.c.c})), totOut, `<b>${compact(totOut)}</b><small>total</small>`)}<div class="dl">${outL.slice(0,6).map(x => `<div><i style="background:${x.c.c}"></i><span>${esc(x.c.n)}</span><b>${Math.round(x.v / totOut * 100)}%</b></div>`).join('')}</div></div>
    <div style="margin-top:8px">${outL.map(x => `<div class="cr"><span class="ti" style="background:${x.c.c}22">${x.c.e}</span><div class="cb"><div class="l"><span>${esc(x.c.n)}</span><span>${fmt(x.v)}</span></div><div class="bar"><i style="width:${Math.round(x.v / totOut * 100)}%;background:${x.c.c}"></i></div></div></div>`).join('')}</div>` : '<div class="empty"><b>📉</b>Belum ada pengeluaran pada periode ini.</div>'}</div>
  <div class="card"><div class="ch"><h2>Pemasukan dari mana</h2></div>
    ${inL.length ? inL.map(x => `<div class="cr"><span class="ti" style="background:${x.c.c}22">${x.c.e}</span><div class="cb"><div class="l"><span>${esc(x.c.n)}</span><span>${fmt(x.v)}</span></div><div class="bar"><i style="width:${Math.round(x.v / totIn * 100)}%;background:${x.c.c}"></i></div></div></div>`).join('') : '<div class="empty"><b>💵</b>Belum ada pemasukan pada periode ini.</div>'}</div>`;
}

/* ---------- Tampilan: Anggaran + Pembagian ---------- */
function vBudget() {
  const head = `<header class="top"><div><div class="hi">Anggaran</div><div class="sub">Atur batas dan pembagian uang</div></div></header>
    <div class="seg"><button class="${ui.btab === 'budget' ? 'on' : ''}" data-a="btab" data-b="budget">Batas kategori</button><button class="${ui.btab === 'split' ? 'on' : ''}" data-a="btab" data-b="split">Pembagian 50/30/20</button></div>${monthNav()}`;
  return head + (ui.btab === 'split' ? vSplitTab() : vBudgetTab());
}
function vBudgetTab() {
  const m = ui.month, spent = {};
  db.tx.filter(t => t.type === 'out' && dn(t) && inM(t,m)).forEach(t => spent[t.cat] = (spent[t.cat] || 0) + t.amount);
  const totB = Object.values(db.budgets).reduce((a,c) => a + c, 0);
  const used = Object.keys(db.budgets).reduce((a,k) => a + (spent[k] || 0), 0);
  const pct = totB ? Math.min(100, Math.round(used / totB * 100)) : 0;
  const cls = p => p >= 100 ? 'd' : p >= 80 ? 'w' : '';
  const outL = OUT.map(c => ({c, v:spent[c.id] || 0})).filter(x => x.v > 0).sort((a,b) => b.v - a.v), totS = outL.reduce((a,x) => a + x.v, 0);
  return `<div class="bhero"><small>Anggaran bulanan</small><div class="big">${fmt(totB)}</div><div class="bar ${cls(totB ? used / totB * 100 : 0)}"><i style="width:${pct}%"></i></div><small>${fmt(used)} terpakai • ${fmt(totB - used)} tersisa</small></div>
  <div class="card"><div class="ch"><h2>Rincian pengeluaran</h2></div>
    ${totS ? `<div class="dwrap">${donut(outL.map(x => ({v:x.v, c:x.c.c})), totS, `<b>${compact(totS)}</b><small>bulan ini</small>`)}<div class="dl">${outL.slice(0,6).map(x => `<div><i style="background:${x.c.c}"></i><span>${esc(x.c.n)}</span><b>${Math.round(x.v / totS * 100)}%</b></div>`).join('')}</div></div>` : '<div class="empty"><b>🍩</b>Belum ada pengeluaran bulan ini.</div>'}</div>
  <div class="card"><div class="ch"><h2>Batas per kategori</h2></div><div class="note" style="margin:-4px 0 6px">Ketuk kategori untuk mengatur batas bulanan.</div>
    ${OUT.map(c => { const b = db.budgets[c.id], s = spent[c.id] || 0, p = b ? s / b * 100 : 0;
      return `<button class="cr" data-a="budget-edit" data-c="${c.id}"><span class="ti" style="background:${c.c}22">${c.e}</span><div class="cb"><div class="l"><span>${esc(c.n)}</span><em>${b ? fmt(s) + ' / ' + fmt(b) : (s ? fmt(s) + ' • atur batas' : 'atur batas')}</em></div>${b ? `<div class="bar ${cls(p)}"><i style="width:${Math.min(100, Math.round(p))}%"></i></div>` : ''}</div></button>`; }).join('')}</div>`;
}
function healthScore(m) {
  const al = allocFor(m), st = stats(m), sp = spentPos(m), inc = al.inc;
  if (inc <= 0) return null;
  const checks = []; let score = 0;
  const ok1 = st.out <= inc; score += ok1 ? 25 : 0; checks.push([ok1, 'Pengeluaran tidak melebihi pemasukan', fmt(st.out) + ' dari ' + fmt(inc)]);
  const sr = sp.save / inc; const p2 = Math.min(1, sr / 0.2); score += Math.round(25 * p2); checks.push([sr >= 0.2, 'Menabung minimal 20% pemasukan', Math.round(sr * 100) + '% bulan ini']);
  const nr = sp.need / inc; const p3 = nr <= 0.5 ? 1 : nr <= 0.6 ? 0.5 : 0; score += Math.round(20 * p3); checks.push([nr <= 0.5, 'Kebutuhan maksimal 50% pemasukan', Math.round(nr * 100) + '% bulan ini']);
  const eg = emergencyGoal(); const p4 = eg ? Math.min(1, eg.saved / eg.target) : 0; score += Math.round(20 * p4); checks.push([p4 >= 1, 'Dana darurat terpenuhi', eg ? Math.round(p4 * 100) + '% dari target' : 'belum ada target']);
  const ir = sp.ibadah / inc; const p5 = ir >= 0.025 ? 1 : 0; score += p5 * 10; checks.push([p5 === 1, 'Zakat, infak, sedekah minimal 2,5%', (Math.round(ir * 1000) / 10).toString().replace('.',',') + '% bulan ini']);
  return {score, checks};
}
function vSplitTab() {
  const m = ui.month, al = allocFor(m), sp = spentPos(m), h = healthScore(m), h2 = avgMonthly();
  const eg = emergencyGoal(), target = Math.round(h2.out * 6);
  return `<div class="card"><div class="ch"><h2>Pembagian pemasukan</h2><button class="link" data-a="split-cfg">Atur persen</button></div>
    ${al.inc ? `<div class="note" style="margin:-4px 0 10px">Pemasukan tetap ${fmt(al.fixed)} • tidak tetap ${fmt(al.vari)}</div>
    ${POS.map(p => { const a = al.a[p.id], s = sp[p.id], pc = a ? s / a * 100 : 0; const over = p.id !== 'save' && s > a;
      return `<div class="cr"><span class="ti" style="background:${p.c}22">${p.e}</span><div class="cb"><div class="l"><span>${p.n}</span><em>${fmt(s)} / ${fmt(a)}</em></div><div class="bar ${over ? 'd' : (p.id !== 'save' && pc >= 80 ? 'w' : '')}"><i style="width:${Math.min(100, Math.round(pc))}%;${p.id === 'save' ? 'background:' + p.c : ''}"></i></div></div></div>`; }).join('')}
    <div class="note">Pos Tabungan & Target terisi saat Bos menyetor ke Target. Pos lain terisi dari pengeluaran sesuai kategori.</div>` : '<div class="empty"><b>💵</b>Catat pemasukan bulan ini dulu, lalu pembagian per pos akan muncul di sini.</div>'}</div>
  ${h ? `<div class="card"><div class="ch"><h2>Skor kesehatan keuangan</h2></div><div class="dwrap">${donut([{v:h.score, c:h.score >= 70 ? '#118a60' : h.score >= 40 ? '#f5a524' : '#e5484d'}, {v:100 - h.score, c:'#e8efec'}], 100, `<b>${h.score}</b><small>dari 100</small>`)}<div class="dl">${h.checks.map(c => `<div><span style="white-space:normal">${c[0] ? '✅' : '⚠️'} ${esc(c[1])}<br><small style="color:#6b7c75">${esc(c[2])}</small></span></div>`).join('')}</div></div></div>` : ''}
  <div class="card"><div class="ch"><h2>Dana darurat</h2></div>
    <div class="note" style="margin:0 0 8px">Disarankan 3 sampai 6 kali pengeluaran bulanan. Karena sebagian pemasukan Bos tidak tetap dan sudah berkeluarga, acuan di sini 6 bulan.</div>
    ${h2.out > 0 ? `<div class="l" style="display:flex;justify-content:space-between;font-weight:600"><span>Target 6 bulan</span><span>${fmt(target)}</span></div>
      <div class="note">Rata-rata pengeluaran ${fmt(h2.out)} per bulan.</div>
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

/* ---------- Tampilan: Target ---------- */
function vGoals() {
  const h = avgMonthly(), target = Math.round(h.out * 6);
  return `<header class="top"><div><div class="hi">Target</div><div class="sub">Tabungan dan impian</div></div><button class="ic" data-a="goal-new" aria-label="Target baru">＋</button></header>
  <div class="banner">${SVG_MOUNT}<div><h2>Wujudkan targetmu</h2><p>Tetapkan tujuan, pantau kemajuan, dan setor sedikit demi sedikit.</p></div></div>
  ${!emergencyGoal() && h.out > 0 ? `<div class="card"><b>🛡️ Belum ada Dana Darurat</b><div class="note">Disarankan ${fmt(target)} (6 kali rata-rata pengeluaran bulanan).</div><button class="btn ghost" data-a="mk-darurat" data-t="${target}">Buat sekarang</button></div>` : ''}
  <div class="card">${db.goals.length ? db.goals.map(g => { const p = Math.min(100, Math.round(g.saved / g.target * 100));
    return `<button class="goal" data-a="goal-edit" data-id="${esc(g.id)}"><div class="gt"><span class="ti" style="background:#e3f5ec">${esc(g.emoji)}</span><div><b>${esc(g.name)}</b><small>${fmt(g.saved)} / ${fmt(g.target)}</small></div><span class="gp">${p}%</span></div><div class="bar"><i style="width:${p}%"></i></div></button>`; }).join('')
    : '<div class="empty"><b>🏔️</b>Belum ada target.<br>Tekan + untuk membuat target pertama.</div>'}</div>`;
}

/* ---------- Modal ---------- */
function setModal(html) { $('#modal').innerHTML = html ? `<div class="bd" data-a="close"><div class="sheet" role="dialog" aria-modal="true"><div class="grab"></div>${html}</div></div>` : ''; document.body.style.overflow = html ? 'hidden' : ''; }
const closeModal = () => setModal('');
function chipsGroup(gid, list, val, cat) { return `<div class="cgrid" id="${gid}" data-val="${esc(val)}">${list.map(c => `<button type="button" class="chip ${cat ? 'cat' : ''} ${c.id === val ? 'on' : ''}" data-a="pick" data-g="${gid}" data-v="${esc(c.id)}">${cat ? c.e + ' ' : ''}${esc(c.n)}</button>`).join('')}</div>`; }
const PRIO_LIST = [{id:'high',n:'Wajib'},{id:'mid',n:'Penting'},{id:'low',n:'Boleh ditunda'}];

function mTx(type, id, pre) {
  const t = id ? db.tx.find(x => x.id === id) : null; if (t) type = t.type; pre = pre || {};
  const cats = type === 'in' ? INC : OUT, catId = t ? catOf(type, t.cat).id : (pre.cat || cats[0].id);
  const isPlan = t ? t.status === 'plan' : !!pre.plan, prio = t ? t.prio : (pre.prio || 'mid');
  const amount = t ? t.amount : (pre.amount || 0);
  setModal(`<div id="tx-root" data-type="${type}" data-id="${t ? esc(t.id) : ''}">
    <h3>${t ? 'Ubah' : 'Catat'} ${type === 'in' ? 'pemasukan' : 'pengeluaran'}</h3>
    ${t ? '' : `<div class="seg"><button class="${type === 'in' ? 'on' : ''}" data-a="swtype" data-type="in">Pemasukan</button><button class="${type === 'out' ? 'on' : ''}" data-a="swtype" data-type="out">Pengeluaran</button></div>`}
    <label class="fl">Nominal (Rupiah)</label>${moneyField('f-amt', amount)}
    ${type === 'out' ? `<div id="f-adv"></div>` : ''}
    <label class="fl">${type === 'in' ? 'Pemasukan dari mana?' : 'Untuk apa?'}</label>
    <input id="f-title" type="text" maxlength="80" placeholder="${type === 'in' ? 'mis. Gaji Desember, jualan di lynk.id' : 'mis. Beli beras, bayar listrik'}" value="${t ? esc(t.title) : esc(pre.title || '')}">
    <label class="fl">Kategori</label>${chipsGroup('f-cat', cats, catId, true)}
    ${type === 'out' ? `<label class="fl">Status</label>
      <div class="seg" id="f-status" data-val="${isPlan ? 'plan' : 'done'}"><button type="button" class="${!isPlan ? 'on' : ''}" data-a="pick" data-g="f-status" data-v="done">Sudah dibayar</button><button type="button" class="${isPlan ? 'on' : ''}" data-a="pick" data-g="f-status" data-v="plan">Rencana</button></div>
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
  setModal(`<div id="ck-root"><h3>🤔 Boleh nggak, ya?</h3><div class="note" style="margin:-6px 0 8px">Masukkan rencana pengeluaran, aplikasi menilainya dari saldo dan prioritas Bos.</div>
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
  const gl = db.goals.map(g => ({id:g.id, n:g.emoji + ' ' + g.name}));
  const def = (emergencyGoal() || db.goals[0] || {}).id || '';
  setModal(`<div id="sp-root" data-amt="${pv('save')}"><h3>Bagi pemasukan ini?</h3>
    <div class="note" style="margin:-6px 0 10px">${fmt(t.amount)} dari ${esc(t.title || catOf('in', t.cat).n)} • pembagian ${profileOf(t.cat) === 'var' ? 'pemasukan tidak tetap' : 'pemasukan tetap'}</div>
    ${POS.map(p => `<div class="cr"><span class="ti" style="background:${p.c}22">${p.e}</span><div class="cb"><div class="l"><span>${p.n}</span><span>${fmt(pv(p.id))}</span></div><em style="font-style:normal;font-size:12px;color:#6b7c75">${sp[p.id]}%</em></div></div>`).join('')}
    ${gl.length ? `<label class="fl">Sisihkan ${fmt(pv('save'))} ke target:</label><div class="cgrid" id="sp-goal" data-val="${esc(def)}">${gl.map(g => `<button type="button" class="chip ${g.id === def ? 'on' : ''}" data-a="pick" data-g="sp-goal" data-v="${esc(g.id)}">${esc(g.n)}</button>`).join('')}</div>
      <button class="btn" data-a="split-do">Sisihkan sekarang</button>` : '<div class="note" style="margin-top:10px">Belum ada target tabungan. Buat dulu di tab Target agar bisa disisihkan.</div>'}
    <button class="btn ghost" data-a="close-btn">Nanti saja</button></div>`);
}
function mBudget(cat) {
  const c = catOf('out', cat), b = db.budgets[cat] || 0;
  setModal(`<div id="bd-root" data-cat="${c.id}"><h3>${c.e} Batas ${esc(c.n)}</h3><label class="fl">Batas per bulan (Rupiah)</label>${moneyField('b-amt', b)}
    <button class="btn" data-a="save-budget">Simpan</button>${b ? '<button class="btn danger" data-a="del-budget">Hapus batas</button>' : ''}</div>`);
  setTimeout(() => { const e = $('#b-amt'); if (e) e.focus(); }, 80);
}
function mGoal(id, pre) {
  const g = id ? db.goals.find(x => x.id === id) : null; pre = pre || {};
  setModal(`<div id="g-root" data-id="${g ? esc(g.id) : ''}" data-emoji="${esc(g ? g.emoji : (pre.emoji || '🎯'))}"><h3>${g ? 'Ubah target' : 'Target baru'}</h3>
    <label class="fl">Nama target</label><input id="g-name" type="text" maxlength="50" placeholder="mis. Dana Darurat, Naik haji" value="${g ? esc(g.name) : esc(pre.name || '')}">
    <label class="fl">Ikon</label><div class="cgrid" id="g-emoji">${GOAL_EMOJI.map(e => `<button type="button" class="chip ${(g ? g.emoji : (pre.emoji || '🎯')) === e ? 'on' : ''}" data-a="goal-emoji" data-v="${e}">${e}</button>`).join('')}</div>
    <label class="fl">Nominal target (Rupiah)</label>${moneyField('g-target', g ? g.target : (pre.target || 0))}
    <label class="fl">Sudah terkumpul (Rupiah)</label>${moneyField('g-saved', g ? g.saved : 0)}
    ${g ? `<label class="fl">Tambah setoran (Rupiah)</label>${moneyField('g-add', 0)}` : ''}
    <button class="btn" data-a="save-goal">Simpan</button>${g ? `<button class="btn danger" data-a="del-goal" data-id="${esc(g.id)}">Hapus target</button>` : ''}</div>`);
}
function mSettings() {
  setModal(`<div id="st-root"><h3>Pengaturan</h3>
    <label class="fl">Nama panggilan</label><input id="s-name" type="text" maxlength="30" value="${esc(db.settings.name)}">
    <button class="btn" data-a="save-settings">Simpan nama</button>
    <button class="btn ghost" data-a="split-cfg">Atur persen pembagian pemasukan</button>
    <button class="btn ghost" data-a="export-csv">Ekspor ke Excel (CSV)</button>
    <button class="btn ghost" data-a="backup">Cadangkan data (file JSON)</button>
    <button class="btn ghost" data-a="import">Pulihkan dari cadangan</button>
    <input id="imp" type="file" accept=".json,application/json" hidden>
    <button class="btn danger" data-a="wipe">Hapus semua data</button>
    <div class="note">Data hanya tersimpan di perangkat ini, tidak dikirim ke server mana pun. Cadangkan secara berkala, terutama sebelum mengganti HP atau membersihkan data browser.</div></div>`);
}
function mSplitCfg() {
  const grp = (p, title) => `<div class="fl" style="margin-top:16px">${title}</div><div class="pgrid">${POS.map(k => `<label>${k.e} ${k.n}<input class="pc" data-p="${p}" data-k="${k.id}" type="text" inputmode="numeric" maxlength="3" value="${db.settings.split[p][k.id]}"></label>`).join('')}</div><div class="note" id="sum-${p}"></div>`;
  setModal(`<div id="cfg-root"><h3>Persen pembagian pemasukan</h3><div class="note" style="margin:-6px 0 0">Tiap kelompok harus berjumlah 100%.</div>
    ${grp('tetap','Pemasukan tetap (gaji, tunjangan, honor)')}${grp('var','Pemasukan tidak tetap (usaha, kebun, hadiah, lainnya)')}
    <button class="btn" data-a="save-cfg">Simpan</button><button class="btn ghost" data-a="reset-cfg">Kembalikan ke standar</button><button class="btn ghost" data-a="close-btn">Batal</button></div>`);
  updateCfgSums();
}
function updateCfgSums() {
  for (const p of ['tetap','var']) { let tot = 0; document.querySelectorAll(`.pc[data-p="${p}"]`).forEach(i => tot += parseInt(i.value.replace(/\D/g,'') || '0', 10)); const e = $('#sum-' + p); if (e) { e.textContent = 'Jumlah: ' + tot + '%'; e.style.color = tot === 100 ? '#118a60' : '#e5484d'; } }
}

/* ---------- Render utama ---------- */
function vOnboard() {
  return `<div class="obx"><div class="obh">${SVG_CITY}</div><div class="lg"><img src="icon-192.png" alt="" width="46" height="46"><b>ARTU Kas</b></div>
    <h1>Atur uang dengan tenang</h1><p>Catat pemasukan dan pengeluaran, pantau grafiknya, dan dapat saran apakah suatu pengeluaran layak dilakukan.</p>
    <label class="fl">Nama panggilan Bos</label><input id="s-name" type="text" maxlength="30" placeholder="mis. Rizky">
    <button class="btn" data-a="start">Mulai</button><div class="note">Data tersimpan di perangkat ini saja dan tetap bisa dipakai tanpa internet.</div></div>`;
}
function render() {
  const view = $('#view');
  document.body.classList.toggle('onb', !db.settings.onboarded);
  if (!db.settings.onboarded) { view.innerHTML = vOnboard(); return; }
  const V = {home:vHome, tx:vTx, stats:vStats, budget:vBudget, goals:vGoals};
  view.innerHTML = V[ui.tab]();
  document.querySelectorAll('#nav button').forEach(b => b.classList.toggle('on', b.dataset.t === ui.tab));
}

/* ---------- Ekspor / cadangan ---------- */
function dl(name, text, type) { const b = new Blob([text], {type}), u = URL.createObjectURL(b), a = document.createElement('a'); a.href = u; a.download = name; document.body.appendChild(a); a.click(); a.remove(); setTimeout(() => URL.revokeObjectURL(u), 3000); }
function csvCell(v) { let s = String(v); if (/^[=+\-@\t\r]/.test(s)) s = "'" + s; return '"' + s.replace(/"/g, '""') + '"'; }
function exportCsv() {
  const rows = [['Tanggal','Jenis','Kategori','Keterangan','Nominal','Status','Prioritas','Catatan']];
  db.tx.slice().sort((a,b) => a.date.localeCompare(b.date)).forEach(t => rows.push([t.date, t.type === 'in' ? 'Pemasukan' : 'Pengeluaran', catOf(t.type,t.cat).n, t.title, t.amount, t.status === 'plan' ? 'Rencana' : 'Selesai', t.type === 'out' && t.status === 'plan' ? PRIO[t.prio].n : '', t.note]));
  dl('artu-kas-' + todayISO() + '.csv', '\ufeff' + rows.map(r => r.map((v,i) => i === 4 ? String(v) : csvCell(v)).join(',')).join('\r\n'), 'text/csv;charset=utf-8');
  toast('File CSV diunduh');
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
  if (type === 'in' && !id && db.settings.onboarded) { render(); mSplit(newId); return; }
  toast('Tersimpan'); render();
}
function act(a, el, ev) {
  switch (a) {
    case 'tab': ui.tab = el.dataset.t; ui.sel = null; render(); window.scrollTo(0,0); break;
    case 'goto': ui.tab = el.dataset.t; render(); break;
    case 'mprev': ui.month = shiftMonth(ui.month,-1); render(); break;
    case 'mnext': ui.month = shiftMonth(ui.month,1); render(); break;
    case 'eye': db.settings.hide = !db.settings.hide; save(); render(); break;
    case 'settings': mSettings(); break;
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
      db.tx = db.tx.filter(t => t.id !== el.dataset.id); save(); closeModal(); toast('Dihapus'); render(); break;
    case 'pay': { const t = db.tx.find(x => x.id === el.dataset.id); if (t) { t.status = 'done'; t.date = todayISO(); save(); closeModal(); toast('Ditandai sudah dibayar'); render(); } break; }
    case 'check-plan': { const amt = moneyVal('c-amt'); if (!amt) { toast('Isi nominalnya dulu'); break; } mTx('out', null, {plan:true, amount:amt, cat:$('#c-cat').dataset.val, prio:$('#c-prio').dataset.val}); break; }
    case 'filter': ui.filter = el.dataset.f; ui.tab = 'tx'; render(); break;
    case 'period': ui.period = el.dataset.p; ui.sel = null; render(); break;
    case 'bar': ui.sel = +el.dataset.i; render(); break;
    case 'btab': ui.btab = el.dataset.b; render(); break;
    case 'budget-edit': mBudget(el.dataset.c); break;
    case 'save-budget': { const v = moneyVal('b-amt'), c = $('#bd-root').dataset.cat; if (v > 0) db.budgets[c] = v; else delete db.budgets[c]; save(); closeModal(); toast('Tersimpan'); render(); break; }
    case 'del-budget': delete db.budgets[$('#bd-root').dataset.cat]; save(); closeModal(); render(); break;
    case 'goal-new': mGoal(null); break;
    case 'goal-edit': mGoal(el.dataset.id); break;
    case 'goal-emoji': { const r = $('#g-root'); r.dataset.emoji = el.dataset.v; document.querySelectorAll('#g-emoji .chip').forEach(b => b.classList.toggle('on', b === el)); break; }
    case 'save-goal': {
      const r = $('#g-root'), name = val('g-name'), target = moneyVal('g-target');
      if (!name) { toast('Isi nama target'); break; } if (target <= 0) { toast('Isi nominal target'); break; }
      const saved = moneyVal('g-saved'), add = moneyVal('g-add');
      if (r.dataset.id) { const g = db.goals.find(x => x.id === r.dataset.id); Object.assign(g, {name, target, emoji:r.dataset.emoji, saved:saved + add}); if (add) g.log.push({d:todayISO(), a:add}); }
      else db.goals.push({id:uid(), name, target, saved, emoji:r.dataset.emoji, log:[]});
      save(); closeModal(); toast('Tersimpan'); render(); break; }
    case 'del-goal':
      if (!el.dataset.arm) { el.dataset.arm = 1; el.textContent = 'Tekan lagi untuk menghapus'; break; }
      db.goals = db.goals.filter(g => g.id !== el.dataset.id); save(); closeModal(); render(); break;
    case 'mk-darurat': mGoal(null, {name:'Dana Darurat', emoji:'🛡️', target:+el.dataset.t}); break;
    case 'split-do': {
      const r = $('#sp-root'), gid = $('#sp-goal').dataset.val, amt = +r.dataset.amt, g = db.goals.find(x => x.id === gid);
      if (g && amt > 0) { g.saved += amt; g.log.push({d:todayISO(), a:amt}); save(); toast(fmt(amt) + ' disisihkan ke ' + g.name); }
      closeModal(); render(); break; }
    case 'split-cfg': mSplitCfg(); break;
    case 'save-cfg': {
      const nv = {};
      for (const p of ['tetap','var']) { nv[p] = {}; let tot = 0; document.querySelectorAll(`.pc[data-p="${p}"]`).forEach(i => { const n = parseInt(i.value.replace(/\D/g,'') || '0', 10); nv[p][i.dataset.k] = n; tot += n; }); if (tot !== 100) { toast('Jumlah tiap kelompok harus 100%'); return; } }
      db.settings.split = nv; save(); closeModal(); toast('Tersimpan'); render(); break; }
    case 'reset-cfg': db.settings.split = JSON.parse(JSON.stringify(DEF_SPLIT)); save(); closeModal(); toast('Dikembalikan ke standar'); render(); break;
    case 'export-csv': exportCsv(); break;
    case 'backup': dl('artu-kas-cadangan-' + todayISO() + '.json', JSON.stringify(db), 'application/json'); toast('Cadangan diunduh'); break;
    case 'import': $('#imp').click(); break;
    case 'wipe':
      if (!el.dataset.arm) { el.dataset.arm = 1; el.textContent = 'Yakin? Tekan lagi untuk menghapus semua'; break; }
      db = clean({}); db.settings.onboarded = true; save(); closeModal(); toast('Semua data dihapus'); render(); break;
    case 'save-settings': db.settings.name = val('s-name').slice(0,30); save(); closeModal(); render(); break;
    case 'start': db.settings.name = val('s-name').slice(0,30); db.settings.onboarded = true; save(); render(); break;
    case 'close-btn': closeModal(); break;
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
  r.onload = () => { try { const d = clean(JSON.parse(r.result)); if (!d.tx.length && !d.goals.length) throw 0; d.settings.onboarded = true; db = d; save(); closeModal(); toast('Data dipulihkan'); render(); } catch (x) { toast('File cadangan tidak valid'); } };
  r.readAsText(f);
});
render();
if ('serviceWorker' in navigator && location.protocol.startsWith('http')) navigator.serviceWorker.register('sw.js').catch(() => {});
})();
