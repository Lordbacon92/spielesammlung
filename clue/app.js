// CLUE – Lösungen, Cheats und Notizen. Liest die Haben-Liste aus COLLECT, ändert dort nichts.
'use strict';
const VERSION = 'v1.4';
let uid = null, ich = '', HABEN = [], COVERS = {}, EIGENE = {}, D = {}, geladen = false;
let spiel = null, tab = '', suche = '', suchSpiel = '', filterP = '', mehr = 30, ziel = '';
firebase.initializeApp({
  apiKey: 'AIzaSyDOz7P4B5TpbhWTHraxx9T2bNYrGqPHwIs', authDomain: 'collect-spielesammlung.firebaseapp.com',
  projectId: 'collect-spielesammlung', storageBucket: 'collect-spielesammlung.firebasestorage.app',
  messagingSenderId: '588769569442', appId: '1:588769569442:web:f9f7abc99bbddecdff05fb'
});
const auth = firebase.auth(), db = firebase.firestore();
try { db.enablePersistence({ synchronizeTabs: true }).catch(() => {}); } catch (e) {}


const PLAT = {
  'Atari': ['Atari 2600', 'atari'], 'Commodore 64': ['C64', ''], 'NES': ['NES', 'nes'], 'Mastersystem': ['Master System', 'mastersystem'], 'SNES': ['SNES', 'snes'],
  'Megadrive': ['Mega Drive', 'megadrive'], 'PS1': ['PS1', 'ps1'], 'Saturn': ['Saturn', 'saturn'], 'N64': ['N64', 'n64'], 'Gamecube': ['GameCube', 'gamecube'], 'Ps2': ['PS2', 'ps2'],
  'PS3': ['PS3', 'ps3'], 'PS4': ['PS4', 'ps4'], 'PS5': ['PS5', 'ps5'], 'Switch': ['Switch', 'switch'], 'Switch2': ['Switch 2', 'switch2'], 'GB': ['Game Boy', 'gb'], 'GBC': ['Game Boy Color', 'gbc'],
  'GBA': ['Game Boy Advance', 'gba'], 'NDS': ['Nintendo DS', 'nds'], '3DS': ['Nintendo 3DS', '3ds'], 'Amiga 500': ['Amiga 500', 'amiga'], 'PC': ['PC', 'pc'], 'Xbox360': ['Xbox 360', '']
};

const IC = (d, x) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (x || '') + '>' + d + '</svg>';
const I = {
  sofa: IC('<path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v6H3z"/><path d="M6 18v2M18 18v2"/>'),
  pad: IC('<path d="M7 7h10a5 5 0 0 1 5 5.4c-.3 3.2-1 5.6-3 5.6s-2.500-3-4-3H9c-1.500 0-2 3-4 3s-2.700-2.400-3-5.600A5 5 0 0 1 7 7z"/><path d="M8 9.500v4M6 11.500h4M16 10.500h.01M18 12.500h.01"/>'),
  pokal: IC('<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H3.500c0 3 1.200 5 3.800 5M17 5h3.500c0 3-1.200 5-3.800 5M12 14v4M8 20h8"/>'),
  wuerfel: IC('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01"/>'),
  lupe: IC('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M20 20l-4.800-4.800"/>'), zu: IC('<path d="M5 5l14 14M19 5L5 19"/>'), zurueck: IC('<path d="M15 5l-7 7 7 7"/>'),
  muell: IC('<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>'), foto: IC('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>')
};
const PF = { u: 0, ur: 45, r: 90, dr: 135, d: 180, dl: 225, l: 270, ul: 315 };
const PFN = { u: 'hoch', d: 'runter', l: 'links', r: 'rechts', dr: 'schräg rechts unten', dl: 'schräg links unten', ur: 'schräg rechts oben', ul: 'schräg links oben' };
const N3DS = { cu: 'A', cl: 'X', cr: 'Y', cd: 'R', A: 'L' };


// ── Helfer ──
const $ = s => document.querySelector(s);
const e = s => String(s == null ? '' : s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’´`]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
const neuId = n => Array.from(crypto.getRandomValues(new Uint8Array(n || 10))).map(b => 'abcdefghijkmnpqrstuvwxyz23456789'[b % 32 % 31]).join('');
const key = g => g.p + '::' + g.n;
function hash(s) { let a = 5381, b = 52711; for (const c of s) { a = (a * 33 ^ c.codePointAt(0)) >>> 0; b = (b * 31 + c.codePointAt(0)) >>> 0; } return a.toString(36) + b.toString(36); }
const plat = p => (PLAT[p] || [p])[0];
const datum = t => new Date(t).toLocaleDateString('de-DE', { day: 'numeric', month: 'long', year: 'numeric' });
const misch = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const zahl = n => Number(n).toLocaleString('de-DE');
let toastT; function toast(m) { const t = $('#toast'); t.textContent = m; t.classList.add('da'); clearTimeout(toastT); toastT = setTimeout(() => t.classList.remove('da'), 2600); }


const sammlung = () => db.collection('users').doc(uid).collection('zocken');
const fotos = () => db.collection('users').doc(uid).collection('zockenFotos');
function fehler(x) { console.warn(x); toast(x && x.code === 'permission-denied' ? 'Speichern nicht erlaubt. Bitte neu anmelden.' : 'Konnte nicht gespeichert werden. Prüf die Verbindung.'); }
function sichern(id, obj) { D[id] = obj; sammlung().doc(id).set(JSON.parse(JSON.stringify(obj))).catch(fehler); }
function loeschen(id) { delete D[id]; sammlung().doc(id).delete().catch(fehler); }


// ── Cover ──
function cover(g) { const k = key(g), o = EIGENE[k]; const u = o !== undefined ? (o === 'none' ? '' : o) : COVERS[k]; return /^https?:\/\//.test(u || '') ? u : ''; }
const klein = (u, w) => 'https://images.weserv.nl/?url=' + encodeURIComponent(u) + '&w=' + (w || 260) + '&h=' + (w || 260) + '&fit=inside&output=webp&q=78';
const huelle = g => { const u = cover(g); return '<span class="huelle">' + (u ? '<img loading="lazy" alt="" data-n="' + e(g.n) + '" src="' + e(klein(u)) + '">' : '<span class="ohne">' + e(g.n) + '</span>') + '</span>'; };
document.addEventListener('error', ev => {
  const t = ev.target; if (t.tagName !== 'IMG') return;
  if (t.classList.contains('hinter')) t.remove();
  else if (t.dataset.n) { const s = document.createElement('span'); s.className = t.classList.contains('cover') ? 'titel' : 'ohne'; s.textContent = t.dataset.n; t.replaceWith(s); }
}, true);


function tasten(k, p) {
  const F = p === 'SNES' ? { A: 'rot', B: 'gelb', X: 'blau', Y: 'gruen' } : p === 'NES' ? { A: 'rot', B: 'rot' } : {};
  const PS = { '△': ['dreieck', 'Dreieck', '<path d="M12 4l9 15H3z"/>'], 'O': ['kreis', 'Kreis', '<circle cx="12" cy="12" r="8.500"/>'], '✕': ['kreuzx', 'Kreuz', '<path d="M5 5l14 14M19 5L5 19"/>'], '□': ['quadrat', 'Quadrat', '<rect x="4" y="4" width="16" height="16"/>'] };
  return '<span class="tasten">' + k.split(' ').map(t => {
    if (p === '3DS' && N3DS[t]) t = N3DS[t];
    if (/^c[udlr]$/.test(t)) return '<span class="ta gelb" role="img" aria-label="C ' + PFN[t[1]] + '"><svg viewBox="0 0 24 24" fill="currentColor" style="transform:rotate(' + PF[t[1]] + 'deg)"><path d="M12 4l9 15H3z"/></svg></span>';
    if (p === 'N64' && t === 'A') return '<span class="ta blau">A</span>';
    if (t in PF) return '<span class="ta kreuz" role="img" aria-label="' + PFN[t] + '"><svg viewBox="0 0 24 24" fill="currentColor" style="transform:rotate(' + PF[t] + 'deg)"><path d="M12 3l8.500 9.500H15.500V21h-7v-8.500H3.500z"/></svg></span>';
    if (PS[t]) return '<span class="ta ' + PS[t][0] + '" role="img" aria-label="' + PS[t][1] + '">' + IC(PS[t][2]) + '</span>';
    if (t === '+') return '<span class="ta plus">+</span>';
    return '<span class="ta ' + (F[t] || '') + (t.length > 1 || ((t === 'L' || t === 'R') && p === 'SNES') ? ' breit' : '') + '">' + e(t) + '</span>';
  }).join('') + '</span>';
}

let letzterFokus = null;
function blatt(h) { const offen = !$('#sheet').hidden; if (!offen) letzterFokus = document.activeElement; $('#sheet').innerHTML = '<div role="dialog" aria-modal="true"' + (offen ? ' style="animation:none"' : '') + '>' + '<button class="zu" data-a="zu" aria-label="Schließen">' + I.zu + '</button>' + h + '</div>'; $('#sheet').hidden = false; document.body.style.overflow = 'hidden'; }
function zu() { $('#sheet').hidden = true; $('#gross').hidden = true; $('#sheet').innerHTML = $('#gross').innerHTML = ''; document.body.style.overflow = ''; if (letzterFokus && letzterFokus.isConnected) letzterFokus.focus({ preventScroll: true }); }
function gross(t, u, inhalt) { letzterFokus = document.activeElement; $('#gross').innerHTML = '<button class="zu" data-a="zu" aria-label="Schließen">' + I.zu + '</button><h2>' + e(t) + '</h2>' + (u ? '<p>' + e(u) + '</p>' : '') + '<div class="mitte">' + inhalt + '</div>'; $('#gross').hidden = false; document.body.style.overflow = 'hidden'; }
let wach = null; async function wachBleiben(an) { try { if (an && !wach && navigator.wakeLock) { wach = await navigator.wakeLock.request('screen'); wach.addEventListener('release', () => wach = null); } else if (!an && wach) await wach.release(); } catch (x) {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && spiel) wachBleiben(true); });


// ── Fotos ──
function fotoFeld(t) { return '<label class="knopf" style="margin-top:14px;cursor:pointer">' + I.foto + '<span id="fotoText">' + t + '</span><input type="file" accept="image/*" id="foto" style="position:absolute;opacity:0;width:1px;height:1px"></label><img id="vorschau" class="foto" alt="" hidden style="margin-top:10px;max-height:220px">'; }
let fotoDaten = '';
async function fotoLesen(f) {
  const u = URL.createObjectURL(f);
  try {
    const b = await new Promise((ok, nein) => { const i = new Image(); i.onload = () => ok(i); i.onerror = nein; i.src = u; });
    let max = 1280, q = .72, d;
    do { const s = Math.min(1, max / Math.max(b.width, b.height)), c = document.createElement('canvas'); c.width = Math.round(b.width * s); c.height = Math.round(b.height * s); c.getContext('2d').drawImage(b, 0, 0, c.width, c.height); d = c.toDataURL('image/jpeg', q); max *= .8; q -= .06; } while (d.length > 700000 && max > 400);
    return d;
  } finally { URL.revokeObjectURL(u); }
}
function fotoSichern() { if (!fotoDaten) return ''; const id = neuId(14); fotos().doc(id).set({ d: fotoDaten }).catch(fehler); fotoDaten = ''; return id; }
async function fotoZeigen(id, t) { gross(t || 'Foto', '', '<p>Lädt …</p>'); try { const s = await fotos().doc(id).get(); const d = s.exists && s.data().d; $('#gross .mitte').innerHTML = d && d.startsWith('data:image/') ? '<img alt="' + e(t || 'Foto') + '" src="' + e(d) + '">' : '<p>Das Foto gibt es nicht mehr.</p>'; } catch (x) { $('#gross .mitte').innerHTML = '<p>Das Foto lässt sich gerade nicht laden. Prüf die Verbindung.</p>'; } }


I.haken = IC('<path d="M5 12.5l4.500 4.500L19 7"/>');
const TRUHE = '<svg class="truhe" viewBox="0 0 150 112" aria-hidden="true"><path class="schein" d="M28 58L4 2h142l-24 56z" fill="#FFD76A" opacity="0"/><g class="schatz" opacity="0"><circle cx="58" cy="52" r="9" fill="#F2B92F"/><circle cx="76" cy="47" r="10" fill="#FFD35C"/><circle cx="94" cy="52" r="9" fill="#F2B92F"/></g><path d="M22 56h106v46a5 5 0 0 1-5 5H27a5 5 0 0 1-5-5z" fill="#8A4F22"/><path d="M22 72h106M22 88h106" stroke="#6A3A17" stroke-width="3"/><path d="M32 56h11v51H32zM107 56h11v51h-11z" fill="#E0AE35"/><g class="deckel"><path d="M22 58V40c0-15 12-24 27-24h52c15 0 27 9 27 24v18z" fill="#A05E2A"/><path d="M24 42h102" stroke="#6A3A17" stroke-width="3"/><path d="M32 58V24c3-4 7-6 11-7v41zM107 58V17c4 1 8 3 11 7v34z" fill="#E0AE35"/><rect x="64" y="45" width="22" height="24" rx="4" fill="#F2C650"/><circle cx="75" cy="54" r="3.500" fill="#53300F"/><path d="M73.500 55h3l1 8h-5z" fill="#53300F"/></g></svg>';
const FACKEL = '<svg class="fackel" viewBox="0 0 40 96" aria-hidden="true"><circle cx="20" cy="24" r="20" fill="#FFB23E" opacity=".16"/><path class="flamme" d="M20 2c8 9 12 16 12 23 0 8-5 13-12 13S8 33 8 25c0-5 3-8 5-12 1 3 3 5 4 5 2-4 1-10 3-16z" fill="#FF8A2B"/><path class="flamme" d="M20 16c4 5 6 9 6 13 0 5-3 8-6 8s-6-3-6-8c0-4 4-7 6-13z" fill="#FFE07A"/><path d="M9 38h22l-3 9H12z" fill="#C98F28"/><path d="M15 47h10l-2 40h-6z" fill="#6A4020"/><path d="M8 60h24v6H8z" fill="#2A2C28"/></svg>';

// ── Spielhilfen den eigenen Spielen zuordnen ──
const sauber = n => /mega ?man/i.test(n) ? n.trim() : n.replace(/\s+x\d+$/i, '').trim();
const hilfen = g => { const n = norm(sauber(g.n)); return GUIDES.filter(x => x.zu.some(z => z[0] === g.p && z[1].test(n))); };
const cheatsFuer = g => { const n = norm(sauber(g.n)), c = CHEATS.find(x => x.p === g.p && x.n.test(n) && !(x.not && x.not.test(n))); return c ? c.c : []; };
const akteId = g => 'spiel_' + hash(key(g));
const akte = g => Object.assign({ p: g.p, n: g.n, stand: [], codes: [], ok: [], at: 0 }, D[akteId(g)]);
// Nachgeladene Lösungen: users/{uid}/loesungen/{hash} = { j: JSON }, Übersicht in zocken/loesungen
const LOES = {}, loesDb = () => db.collection('users').doc(uid).collection('loesungen'), loesMeta = g => ((D.loesungen && D.loesungen.l) || {})[hash(key(g))];
const geholt = g => { const x = loesMeta(g) && LOES[hash(key(g))]; return x ? x.teile : []; };
const teileVon = g => hilfen(g).flatMap(h => h.teile.map((t, i) => ({ id: h.id + '.' + i, t }))).concat(geholt(g).map((t, i) => ({ id: t.id, t })));
async function loesLaden(g) {
  const h = hash(key(g)), m = loesMeta(g); if (!m || (LOES[h] && LOES[h].at >= m.at)) return false;
  for (const source of ['cache', 'server']) { try { const s = await loesDb().doc(h).get({ source }); if (s.exists) { const x = JSON.parse(s.data().j); if (x.at >= m.at || source === 'server') { LOES[h] = x; return true; } } } catch (x) { if (source === 'server') console.warn(x); } }
  return false;
}
let alleGeladen = false;
async function alleLoesungen() { if (alleGeladen) return; alleGeladen = true; let neu = false; for (const g of HABEN) if (loesMeta(g) && await loesLaden(g)) neu = true; if (neu) { indexBauen(); if (!spiel && suche) $('#inhalt').innerHTML = startInhalt(); } }
const LISTE_HAKEN = /Masken|Tausch|Biggoron|Flaschen|Flöten|Rüstung|Anju|übersehen|Fundorte|Schalter|Ausrüstung/;
const finde = k => HABEN.find(g => key(g) === k) || (() => { const i = k.indexOf('::'); return { p: k.slice(0, i), n: k.slice(i + 2) }; })();

let INDEX = [];
function indexBauen() {
  INDEX = [];
  HABEN.forEach(g => {
    teileVon(g).forEach(({ id, t }) => t.l.forEach((l, i) => {
      const text = t.art === 'loesung' ? l[1].join(' ') + (l[2] ? ' ' + l[2] : '') : t.art === 'lieder' ? l[2] + ' ' + l[3] : t.art === 'tasten' ? l[2] : l.slice(1).join(', ');
      INDEX.push({ g, teil: id, i, kat: t.t, titel: l[0], text, k: l[1], art: t.art });
    }));
    cheatsFuer(g).forEach((c, i) => INDEX.push({ g, teil: 'cheats', i, kat: 'Cheat', titel: c.w, text: c.wo + (c.t ? ' ' + c.t : ''), k: c.k, art: 'cheat' }));
  });
  INDEX.forEach(x => { x.nt = norm(x.titel); x.nx = norm(x.titel + ' ' + x.kat + ' ' + x.text); x.ng = norm(x.g.n + ' ' + plat(x.g.p) + ' ' + x.g.p); });
}
const FUELL = new Set('wie wo was der die das den dem des ein eine einen in im ist und zu zum zur mit von vom fur bei ich man komme bekomme finde besiege gegen geht es'.split(' '));
const woerter = q => { const w = norm(q).split(' ').filter(Boolean), v = w.filter(x => !FUELL.has(x)); return v.length ? v : w; };
function suchen(q, nur) {
  const w = woerter(q); if (!w.length) return [];
  const eigen = [];
  (nur ? [nur] : HABEN).forEach(g => { const a = D[akteId(g)]; if (!a) return; (a.stand || []).forEach(s => eigen.push({ g, teil: 'notizen', titel: 'Deine Notiz', kat: datum(s.at), text: s.t || '', nt: 'deine notiz', nx: norm(s.t || ''), ng: norm(g.n) })); (a.codes || []).forEach(c => eigen.push({ g, teil: 'notizen', titel: c.w || 'Dein Passwort', kat: 'Passwort', text: c.t || 'Foto', nt: norm(c.w || ''), nx: norm((c.w || '') + ' ' + (c.t || '')), ng: norm(g.n) })); });
  return INDEX.filter(x => !nur || key(x.g) === key(nur)).concat(eigen).map(x => {
    let p = 0, treffer = 0;
    for (const s of w) { const it = x.nt.includes(s), ix = x.nx.includes(s), ig = x.ng.includes(s); if (!it && !ix && !ig) return null; if (it) { p += (' ' + x.nt).includes(' ' + s) ? 12 : 7; treffer++; } else if (ix) { p += (' ' + x.nx).includes(' ' + s) ? 4 : 1; treffer++; } if (ig) p += 2; }
    return treffer ? Object.assign({ punkte: p }, x) : null;
  }).filter(Boolean).sort((a, b) => b.punkte - a.punkte);
}
// Treffer markieren und einen Ausschnitt um die Fundstelle zeigen
function marke(t, q) { const w = woerter(q).filter(x => x.length > 1); let h = e(t); if (!w.length) return h; const frei = { a: '[aä]', o: '[oóö]', u: '[uü]', e: '[eé]' }; const re = new RegExp('(' + w.map(x => x.split('').map(c => frei[c] || c).join("['’]?")).join('|') + ')', 'gi'); return h.split(/(&[a-z0-9#]+;)/).map(s => /^&.*;$/.test(s) ? s : s.replace(re, '<mark>$1</mark>')).join(''); }
function ausschnitt(t, q) { const w = woerter(q), n = t.toLowerCase(); let i = -1; for (const x of w) { i = n.indexOf(x); if (i >= 0) break; } if (t.length < 150) return t; const a = Math.max(0, i - 50), s = a ? t.indexOf(' ', a) + 1 : 0; return (s ? '… ' : '') + t.slice(s, s + 150).replace(/\s\S*$/, '') + ' …'; }

// ── Startseite ──
const kachel = (g, s) => '<button class="spiel" data-a="oeffnen" data-k="' + e(key(g)) + '">' + huelle(g) + '<b>' + e(g.n) + '</b><small>' + e(s || plat(g.p)) + '</small></button>';
function trefferListe(q, nur) {
  const t = suchen(q, nur).slice(0, nur ? 40 : 30);
  return t.map(x => '<button class="fund" data-a="zum" data-k="' + e(key(x.g)) + '" data-t="' + e(x.teil) + '" data-i="' + (x.i == null ? '' : x.i) + '"><small>' + (nur ? '' : e(x.g.n) + ', ') + e(x.kat) + '</small><b>' + marke(x.titel, q) + '</b>' + ((x.art === 'lieder' || x.art === 'cheat' || x.art === 'tasten') && x.k ? tasten(x.k, x.g.p) : '<span>' + marke(ausschnitt(x.text, q), q) + '</span>') + '</button>').join('');
}
function startInhalt() {
  if (woerter(suche).length) {
    const t = trefferListe(suche), w = woerter(suche), sp = HABEN.filter(g => w.every(x => norm(g.n + ' ' + plat(g.p) + ' ' + g.p).includes(x))).slice(0, 12);
    return (sp.length ? '<h2 class="ab">Spiele</h2><div class="regal">' + sp.map(g => kachel(g)).join('') + '</div>' : '') + (t ? '<h2 class="ab">Antworten</h2><div class="funde">' + t + '</div>' : '') +
      (!sp.length && !t ? '<div class="block"><h2>Dazu steht hier noch nichts</h2><p class="leise">Versuch es mit einem einzelnen Wort, zum Beispiel dem Namen des Gegners oder Ortes.</p><a class="knopf" style="margin-top:12px" target="_blank" rel="noopener noreferrer" href="https://www.google.com/search?q=' + encodeURIComponent(suche + ' Komplettlösung') + '">Im Netz suchen</a></div>' : '');
  }
  const neu = Object.keys(D).filter(k => k.startsWith('spiel_')).map(k => D[k]).filter(x => x.at && x.n).sort((a, b) => b.at - a.at).slice(0, 8);
  const umfang = g => teileVon(g).reduce((n, x) => n + JSON.stringify(x.t.l).length, 0), mit = HABEN.filter(g => hilfen(g).length || loesMeta(g)).sort((a, b) => umfang(b) - umfang(a)), pl = [...new Set(HABEN.map(g => g.p))], alle = HABEN.filter(g => !filterP || g.p === filterP);
  return (neu.length ? '<h2 class="ab">Weiterspielen</h2><div class="weiter">' + neu.map(x => kachel(x, fortschritt(x) || plat(x.p))).join('') + '</div>' : '') +
    (mit.length ? '<h2 class="ab">Mit ausführlicher Hilfe</h2><div class="weiter">' + mit.map(g => kachel(g)).join('') + '</div>' : '') +
    '<h2 class="ab">Alle Spiele</h2><div class="leiste"><button class="chip" data-a="filter" data-v="" aria-pressed="' + !filterP + '">Alle</button>' + pl.map(p => '<button class="chip" data-a="filter" data-v="' + e(p) + '" aria-pressed="' + (filterP === p) + '">' + e(plat(p)) + '</button>').join('') + '</div>' +
    (alle.length ? '<div class="regal" style="margin-top:10px">' + alle.slice(0, mehr).map(g => kachel(g)).join('') + '</div>' : '<p class="leise">Deine Haben-Liste in COLLECT ist leer. Trag dort Spiele ein, dann stehen sie auch hier.</p>') + (alle.length > mehr ? '<button class="knopf" style="margin-top:16px" data-a="mehr">Weitere zeigen</button>' : '') +
    '<p class="fussnote">CLUE ' + VERSION + '<br><button class="textknopf" data-a="abmelden">Abmelden (' + e(ich) + ')</button></p>';
}
const apps = '<nav class="apps" aria-label="Deine Apps"><a href="../">COLLECT</a><a href="../couch/">COUCH</a></nav>';
const held = (t, u, feld) => '<div class="gewoelbe' + (suche ? ' offen' : '') + '"><div class="kopfzeile"><span class="logo">CLUE</span>' + (feld ? apps : '') + '</div><div class="szene">' + FACKEL + TRUHE + FACKEL + '</div><h1>' + t + '</h1>' + (u ? '<p>' + u + '</p>' : '') + (feld ? '<label class="suche">' + I.lupe + '<input id="suche" type="search" enterkeyhint="search" placeholder="Boss, Ort, Lied oder Spiel" autocomplete="off" aria-label="In allen Spielen suchen" value="' + e(suche) + '"></label>' : '') + '</div>';
const startSeite = () => held('Wo hängst du fest?', '', true) + '<main class="inhalt" id="inhalt">' + startInhalt() + '</main>';
function fortschritt(g) { const l = teileVon(g).find(x => x.t.art === 'loesung'); if (l && l.t.lose) return ''; if (!l) { const m = loesMeta(g); if (!m || !m.n) return ''; const n = akte(g).ok.filter(x => x.startsWith('q.0-')).length; return n ? n + ' von ' + m.n + ' geschafft' : ''; } const n = akte(g).ok.filter(x => x.startsWith(l.id + '-')).length; return n ? n + ' von ' + l.t.l.length + ' geschafft' : ''; }

// ── Spielseite ──
function tabsFuer(g) { const t = teileVon(g).map(x => [x.id, x.t.t]); if (cheatsFuer(g).length) t.push(['cheats', 'Cheats']); t.push(['notizen', 'Notizen'], ['netz', 'Mehr']); return t; }
function teilInhalt(g, id) {
  const a = akte(g), ok = new Set(a.ok);
  if (id === 'notizen') return notizen(g, a);
  if (id === 'netz') return netz(g);
  if (id === 'cheats') return '<div class="block"><p class="leise mini">Antippen für die große Ansicht.</p>' + cheatsFuer(g).map((x, i) => '<button class="cheat" id="z' + i + '" data-a="cheatGross" data-i="' + i + '"><b>' + e(x.w) + '</b><small>' + e(x.wo) + '</small>' + (x.k ? tasten(x.k, g.p) : '<span class="tippen">' + e(x.t) + '</span>') + '</button>').join('') + '</div>';
  const T = teileVon(g).find(x => x.id === id).t, kopf = (T.geholt ? herkunft(g, T) : '') + (T.hinweis ? '<p class="leise" style="margin-bottom:12px">' + e(T.hinweis) + '</p>' : '');
  if (T.art === 'loesung') {
        const n = T.l.filter((x, i) => ok.has(id + '-' + i)).length, dran = T.l.findIndex((x, i) => !ok.has(id + '-' + i));
    return kopf + (T.lose ? '' : '<div class="balken" role="img" aria-label="' + n + ' von ' + T.l.length + ' Kapiteln geschafft"><i style="width:' + Math.round(n / T.l.length * 100) + '%"></i></div><p class="leise mini" style="margin:6px 0 12px">' + (n === T.l.length ? 'Durchgespielt. Respekt.' : n + ' von ' + T.l.length + ' Kapiteln geschafft') + '</p>') +
      T.l.map((k, i) => { const f = ok.has(id + '-' + i); return '<details' + (T.lang === 'en' && !(T.de && T.de[i]) ? ' lang="en"' : '') + ' class="kapitel' + (f ? ' fertig' : '') + '" id="z' + i + '"' + ((i === dran && !T.lose) || ziel === String(i) ? ' open' : '') + '><summary><span class="nr">' + (f ? I.haken : i + 1) + '</span><span>' + e(k[0]) + (i === dran && n ? '<small>Hier geht es weiter</small>' : '') + '</span></summary><div><ul>' + k[1].map(s => s.startsWith('## ') ? '<li class="zw">' + e(s.slice(3)) + '</li>' : '<li>' + e(s) + '</li>').join('') + '</ul>' + (k[2] ? '<div class="boss"><b>Boss</b>' + e(k[2]) + '</div>' : '') + (T.lose ? '' : '<button class="knopf" data-a="haken" data-id="' + id + '-' + i + '">' + (f ? 'Doch noch nicht geschafft' : 'Geschafft') + '</button>') + '</div></details>'; }).join('');
  }
  if (T.art === 'lieder' || T.art === 'tasten') return kopf + '<div class="block">' + T.l.map((x, i) => '<button class="cheat" id="z' + i + '" data-a="liedGross" data-t="' + id + '" data-i="' + i + '"><b>' + e(x[0]) + '</b>' + (x[1] ? tasten(x[1], g.p) : '') + '<small style="margin:9px 0 0">' + e(x[2]) + '</small>' + (x[3] ? '<small class="wo">' + e(x[3]) + '</small>' : '') + '</button>').join('') + '</div>';
  if (T.art === 'tabelle') return kopf + '<div class="block tab"><table><thead><tr>' + T.kopf.map(x => '<th scope="col">' + e(x) + '</th>').join('') + '</tr></thead><tbody>' + T.l.map((z, i) => '<tr id="z' + i + '">' + z.map((x, j) => j ? '<td>' + e(x) + '</td>' : '<th scope="row">' + e(x) + '</th>').join('') + '</tr>').join('') + '</tbody></table></div>';
  const H = LISTE_HAKEN.test(T.t), n = T.l.filter((x, i) => ok.has(id + '-' + i)).length;
  return kopf + '<div class="block">' + (H && n ? '<p class="leise mini">' + n + ' von ' + T.l.length + ' abgehakt</p>' : '') + T.l.map((x, i) => { const f = ok.has(id + '-' + i); return '<div class="punkt' + (f ? ' fertig' : '') + '" id="z' + i + '">' + (H ? '<button class="kasten" role="checkbox" aria-checked="' + f + '" aria-label="' + e(x[0]) + ' abhaken" data-a="haken" data-id="' + id + '-' + i + '">' + (f ? I.haken : '') + '</button>' : '') + '<div><b>' + e(x[0]) + '</b><p>' + e(x[1]) + '</p></div></div>'; }).join('') + '</div>';
}
function notizen(g, a) {
  const s = a.stand[0];
  return '<div class="block"><h2>Hier war ich</h2>' + (s ? '<div class="stand">' + e(s.t) + '</div><p class="leise mini">' + datum(s.at) + '</p>' + (s.foto ? '<button data-a="fotoZeigen" data-f="' + e(s.foto) + '" class="textknopf">Foto ansehen</button>' : '') : '<p class="leise">Schreib kurz auf, wo du stehst. In drei Monaten bist du froh drum.</p>') + '<button class="knopf" style="margin-top:12px" data-a="standNeu">' + (s ? 'Neuen Stand notieren' : 'Stand notieren') + '</button>' +
    (s ? '<details style="margin-top:8px"><summary class="textknopf" style="cursor:pointer">Alle Einträge</summary>' + a.stand.map((x, i) => '<div class="eintrag"><div>' + e(x.t || 'Foto') + '<small>' + datum(x.at) + '</small></div><button class="weg" data-a="standWeg" data-i="' + i + '" aria-label="Eintrag löschen">' + I.muell + '</button></div>').join('') + '</details>' : '') + '</div>' +
    '<div class="block"><h2>Meine Passwörter</h2>' + (a.codes.length ? '<div>' + a.codes.map(x => '<div class="eintrag"><div><button data-a="codeGross" data-id="' + e(x.id) + '" style="text-align:left;padding:0"><b>' + e(x.w || 'Ohne Titel') + '</b>' + (x.t ? '<br><span class="tippen">' + e(x.t) + '</span>' : '<br><span class="leise">Foto, zum Ansehen tippen</span>') + '</button></div><button class="weg" data-a="codeWeg" data-id="' + e(x.id) + '" aria-label="Passwort löschen">' + I.muell + '</button></div>').join('') + '</div>' : '<p class="leise">Passwort vom Bildschirm abfotografieren oder eintippen. Beim nächsten Mal steht es groß auf dem Handy.</p>') + '<button class="knopf" style="margin-top:12px" data-a="codeNeu">' + I.foto + 'Passwort sichern</button></div>';
}
const quellenListe = q => '<ul class="quellen">' + q.map(u => '<li><a target="_blank" rel="noopener noreferrer" href="' + e(u) + '">' + e(u.replace(/^https:\/\/(www\.)?/, '').split('/')[0]) + '</a></li>').join('') + '</ul>';
function herkunft(g, T) {
  const x = LOES[hash(key(g))]; if (!x) return '';
  const ext = (u, t) => '<a target="_blank" rel="noopener noreferrer" href="' + e(u) + '">' + e(t) + '</a>', LZ = { MIT: 'daten/LIZENZEN.txt', 'CC BY-NC-SA 4.0': 'https://creativecommons.org/licenses/by-nc-sa/4.0/deed.de' }, q = T.q || { n: 'StrategyWiki: ' + x.spiel, u: x.quellen[0], l: 'CC BY-SA' };
  const n = T.l.filter((k, i) => T.de && T.de[i]).length, en = x.art === 'wiki' && T.lang === 'en' && n < T.l.length;
  return '<div class="herkunft">' + (x.art === 'wiki' ? 'Von ' + ext(q.u, q.n) + ', Lizenz ' + ext(LZ[q.l] || 'https://creativecommons.org/licenses/by-sa/4.0/deed.de', q.l) + ', gekürzt' + (T.lang === 'de' || n ? ' und maschinell übersetzt' : '') + '.' + (x.luecken > 0 ? ' Unvollständig: ' + (x.luecken === 1 ? 'Ein Kapitel fehlt' : x.luecken + ' Kapitel fehlen') + ' dort noch.' : '') : 'Mit KI erstellt und von dir eingefügt, bitte mit Vorsicht genießen.' + (x.quellen.length ? quellenListe(x.quellen) : '')) +
    (en ? Dolm.erlaubt() ? '<div class="zwei"><button class="knopf" data-a="uebersetzen">Ganzen Abschnitt übersetzen</button></div><p class="leise mini" style="margin-top:8px">Kapitel werden beim Öffnen übersetzt.</p>' : '<div class="zwei"><button class="knopf haupt" data-a="deutsch">Auf Deutsch anzeigen</button></div><p class="leise mini" style="margin-top:8px">Lädt einmalig 22 MB. Die Übersetzung läuft danach auf deinem Gerät.</p>' : '') + '</div>';
}
function holBlock(g) {
  const m = loesMeta(g), hat = hilfen(g).length;
  if (m) return '<div class="block"><h2>Geholte Lösung</h2><p class="leise">Gespeichert am ' + datum(m.at) + ', auf allen deinen Geräten.</p><button class="knopf" style="margin-top:12px" data-a="loesungSuchen">Neu suchen</button><button class="knopf" data-a="claudeFragen">Auf Deutsch mit Claude</button><button class="textknopf" data-a="loesungWeg">Lösung löschen</button></div>';
  return '<div class="block"><h2>' + (hat ? 'Noch mehr Hilfe holen' : 'Noch keine Lösung hier') + '</h2><p class="leise">CLUE sucht im Netz und trägt die Lösung hier ein. Danach ist sie durchsuchbar und auf allen deinen Geräten da.</p><button class="knopf haupt" style="margin-top:12px" data-a="loesungSuchen">' + I.lupe + 'Lösung suchen</button><button class="knopf" data-a="claudeFragen">Auf Deutsch mit Claude</button></div>';
}
// ── Lösung holen ──
let holLauf = 0;
async function loesSpeichern(g, x) {
  const h = hash(key(g)); x.at = Date.now();
  const alt = akte(g), ok = alt.ok.filter(i => !i.startsWith('q.')); LOES[h] = x;
  const l = Object.assign({}, (D.loesungen && D.loesungen.l) || {}); const los = x.teile.find(t => t.id === 'q.0'); l[h] = { at: x.at, n: los && !los.lose ? los.l.length : 0, p: g.p, s: g.n };
  // Erst der Inhalt, dann der Eintrag in der Übersicht. Ohne Netz liefert Firestore später nach
  const j = JSON.stringify(x); if (new Blob([j]).size > 1000000) throw Error('zu groß');
  loesDb().doc(h).set({ j }).catch(fehler); sichern('loesungen', { l });
  if (ok.length !== alt.ok.length) { alt.ok = ok; sichern(akteId(g), alt); }
  indexBauen();
}
async function holen(g, titel, regel) {
  const lauf = ++holLauf, weg = () => lauf !== holLauf || $('#sheet').hidden;
  blatt('<h2>Lösung wird geholt</h2><p class="leise" id="holText" role="status" style="margin:8px 0 12px">' + e(titel) + '</p><div class="balken"><i id="holBalken" style="width:4%"></i></div><button class="knopf" style="margin-top:16px" data-a="zu">Abbrechen</button>');
  let r; const fort = (a, b) => { if (weg()) return; $('#holText').textContent = 'Kapitel ' + a + ' von ' + b; $('#holBalken').style.width = Math.round(a / b * 100) + '%'; };
  try { r = regel ? await Wiki.holeWiki(regel, fort, weg) : await Wiki.hole(titel, fort, weg); } catch (x) { console.warn(x); if (!weg()) holFehler(); return; }
  if (weg()) return;
  if (!r) return nichtsGefunden(g, 'Zu „' + titel + '“ gibt es dort noch keine ausgearbeitete Lösung.');
  const teile = []; if (r.reiter) r.reiter.forEach((y, i) => teile.push({ id: 'q.' + (i ? i + 2 : 0), art: 'loesung', t: y[0], lang: 'en', geholt: 1, l: y[1], q: y[2], lose: y[0] === 'Durchgang' ? 0 : 1 })); else if (r.loesung.length) teile.push({ id: 'q.0', art: 'loesung', t: 'Lösung', lang: 'en', geholt: 1, l: r.loesung }); if (r.extra && r.extra.length) teile.push({ id: 'q.1', art: 'loesung', t: 'Extras', lang: 'en', geholt: 1, l: r.extra, lose: 1 });
  try { await loesSpeichern(g, { art: 'wiki', lang: 'en', spiel: r.spiel, quellen: r.urls || [r.url], wo: r.urls ? 'Wiki' : 'StrategyWiki', weg: r.weg || 0, luecken: r.luecken || 0, teile }); } catch (x) { console.warn(x); return nichtsGefunden(g, 'Diese Lösung ist zu groß zum Speichern.'); }
  zu(); tab = teile[0].id; suchSpiel = ''; zeige(); scrollTo(0, 0); toast(r.fehler ? 'Gespeichert, ' + r.fehler + ' Seiten fehlen' : 'Lösung gespeichert');
}
const holFehler = () => blatt('<h2>Keine Verbindung zu StrategyWiki</h2><p class="leise" style="margin:8px 0 12px">Prüf dein Netz. Auch ein Werbeblocker oder privates DNS kann die Seite sperren.</p><button class="knopf haupt" data-a="loesungSuchen">Noch mal versuchen</button><button class="knopf" data-a="claudeFragen">Auf Deutsch mit Claude</button>');
const nichtsGefunden = (g, t) => blatt('<h2>Nichts Passendes gefunden</h2><p class="leise" style="margin:8px 0 12px">' + e(t) + '</p><button class="knopf haupt" data-a="claudeFragen">Auf Deutsch mit Claude</button><form data-f="holSuche"><label for="hq">Oder unter anderem Namen suchen, am besten englisch</label><input class="feld" id="hq" maxlength="80" autocomplete="off" value="' + e(Wiki.titel(g.n)) + '"><button class="knopf" style="margin-top:10px">Suchen</button></form>');
async function holSuchen(g, q) {
  const lauf = ++holLauf; blatt('<h2>Ich suche …</h2><p class="leise" role="status" style="margin-top:8px">' + e(q) + '</p>');
  let s; try { s = await Wiki.suche(q); } catch (x) { console.warn(x); if (lauf === holLauf && !$('#sheet').hidden) holFehler(); return; }
  if (lauf !== holLauf || $('#sheet').hidden) return;
  if (s.length && s[0].genau) return holen(g, s[0].t);
  if (!s.length) return nichtsGefunden(g, 'Unter „' + q + '“ steht dort nichts.');
  blatt('<h2>Welches Spiel ist es?</h2><div class="links" style="margin-top:12px">' + s.map(x => '<button class="knopf" data-a="holen" data-v="' + e(x.t) + '">' + e(x.t) + '</button>').join('') + '</div><button class="textknopf" data-a="keinsDavon">Keins davon</button>');
}
const dolmOffen = {}, dolmLauf = new Map(); // laufende Übersetzungen: Reiter-Objekt → Kapitel
function dolmSichern(g) { clearTimeout(dolmOffen[key(g)]); dolmOffen[key(g)] = setTimeout(() => { delete dolmOffen[key(g)]; const h = hash(key(g)), x = LOES[h], l = Object.assign({}, (D.loesungen && D.loesungen.l) || {}); if (!x || !l[h]) return; x.at = Date.now(); l[h] = Object.assign({}, l[h], { at: x.at }); const j = JSON.stringify(x); if (new Blob([j]).size > 1000000) return toast('Zu groß zum Speichern. Die Übersetzung gilt nur bis zum Schließen.'); loesDb().doc(h).set({ j }).catch(fehler); sichern('loesungen', { l }); indexBauen(); }, 3000); }
async function dolmKapitel(g, T, i) {
  if (T.lang !== 'en' || (T.de && T.de[i])) return; const L = dolmLauf.get(T) || new Map(); dolmLauf.set(T, L); if (L.has(i)) return L.get(i);
  const k = T.l[i], p = (async () => { const neu = await Dolm.liste([k[0]].concat(k[1])); k[0] = neu[0]; k[1] = neu.slice(1); (T.de = T.de || {})[i] = 1; if (T.l.every((y, j) => T.de[j])) { T.lang = 'de'; delete T.de; } dolmSichern(g); })();
  L.set(i, p); try { await p; } finally { L.delete(i); if (!L.size) dolmLauf.delete(T); }
}
const dolmFehler = y => { console.warn(y); toast('Übersetzen klappt gerade nicht. Prüf die Verbindung.'); };
// Beim Aufklappen übersetzen
document.addEventListener('toggle', async ev => {
  const d = ev.target; if (!d.open || !d.classList || !d.classList.contains('kapitel') || !spiel || !Dolm.erlaubt()) return;
  const g = spiel, id = tab, y = teileVon(g).find(x => x.id === id), T = y && y.t, i = +d.id.slice(1); if (!T || T.lang !== 'en' || (T.de && T.de[i])) return;
  const p = document.createElement('p'); p.className = 'leise dolm'; p.setAttribute('role', 'status'); p.textContent = 'Wird übersetzt …'; d.querySelector('summary').after(p);
  try { await dolmKapitel(g, T, i); if (spiel === g && tab === id) nurWennRuhig(); } catch (x) { p.remove(); dolmFehler(x); }
}, true);
async function uebersetze(g) {
  const id = tab, T = teileVon(g).find(x => x.id === id).t, lauf = ++holLauf, weg = () => lauf !== holLauf || $('#sheet').hidden;
  blatt('<h2>Wird übersetzt</h2><p class="leise" id="holText" role="status" style="margin:8px 0 12px">Das dauert je nach Handy ein paar Minuten. Du kannst jederzeit abbrechen, Fertiges bleibt.</p><div class="balken"><i id="holBalken" style="width:3%"></i></div><button class="knopf" style="margin-top:16px" data-a="zu">Abbrechen</button>');
  try { for (let i = 0; i < T.l.length; i++) { await dolmKapitel(g, T, i); if (weg()) break; $('#holBalken').style.width = Math.round((i + 1) / T.l.length * 100) + '%'; $('#holText').textContent = 'Kapitel ' + (i + 1) + ' von ' + T.l.length; } if (!weg()) zu(); } catch (x) { if (!weg()) zu(); dolmFehler(x); }
  if (spiel === g) zeige();
}
function netz(g) {
  const q = encodeURIComponent(sauber(g.n).replace(/\(.*?\)|\/.*/g, '').trim()), Q = t => 'https://www.google.com/search?q=' + q + '+' + encodeURIComponent(plat(g.p) + ' ' + t), quellen = hilfen(g).flatMap(h => h.quellen || []);
  return holBlock(g) + (quellen.length ? '<div class="block"><h2>Abgeglichen mit</h2>' + quellenListe(quellen) + '</div>' : '') +
    '<div class="block"><h2>Im Netz nachsehen</h2><div class="links">' + [[Q('Komplettlösung'), 'Komplettlösung suchen'], [Q('map'), 'Karten suchen'], [Q('cheats'), 'Cheats suchen'], ['https://strategywiki.org/w/index.php?search=' + q, 'StrategyWiki (englisch)'], ['https://www.youtube.com/results?search_query=' + q + '+' + encodeURIComponent(plat(g.p)) + '+longplay', 'Longplay auf YouTube']].map(x => '<a class="knopf" target="_blank" rel="noopener noreferrer" href="' + x[0] + '">' + x[1] + '</a>').join('') + '</div></div>';
}
function spielSeite(g) {
  const T = tabsFuer(g); if (!T.some(x => x[0] === tab)) tab = T[0][0] === 'notizen' ? 'netz' : T[0][0];
  const gibts = T.length > 2;
  return '<div class="spielkopf"><button class="zurueck" data-a="zurueck">' + I.zurueck + 'Alle Spiele</button><div>' + huelle(g) + '<div><h1>' + e(g.n) + '</h1><p>' + e(plat(g.p)) + (fortschritt(g) ? '<br>' + fortschritt(g) : '') + '</p></div></div></div>' +
    '<div class="klebe">' + (gibts ? '<label class="suche">' + I.lupe + '<input id="suchSpiel" type="search" enterkeyhint="search" placeholder="In diesem Spiel suchen" autocomplete="off" aria-label="In diesem Spiel suchen" value="' + e(suchSpiel) + '"></label>' : '') + '<div class="leiste" id="tabs">' + T.map(x => '<button class="chip" data-a="tab" data-v="' + x[0] + '" aria-pressed="' + (tab === x[0] && !suchSpiel) + '">' + e(x[1]) + '</button>').join('') + '</div></div><main class="inhalt" id="inhalt">' + spielInhalt(g) + '</main>';
}
function spielInhalt(g) { if (woerter(suchSpiel).length) { const t = trefferListe(suchSpiel, g); return t ? '<div class="funde">' + t + '</div>' : '<p class="leise">Dazu steht in diesem Spiel nichts. Versuch ein einzelnes Wort.</p>'; } return teilInhalt(g, tab); }

// ── Anzeige ──
function zeige() {
  if (!uid || !geladen) return;
  const l = $('#tabs'), x = l ? l.scrollLeft : 0;
  $('#app').innerHTML = spiel ? spielSeite(spiel) : startSeite();
  if (spiel && $('#tabs')) { $('#tabs').scrollLeft = x; const b = $('#tabs [aria-pressed="true"]'); if (b) { const r = b.getBoundingClientRect(); if (r.right > innerWidth - 10 || r.left < 10) $('#tabs').scrollLeft += r.left - 16; } }
}
function springe() { if (ziel === '') return; const z = document.getElementById('z' + ziel); ziel = ''; if (!z) return; const k = $('.klebe'); scrollTo({ top: z.getBoundingClientRect().top + scrollY - (k ? k.offsetHeight : 0) - 14 }); z.classList.add('blink'); }
function oeffne(g, t, i) { const neu = !spiel; spiel = g; tab = t || ''; ziel = i == null ? '' : String(i); suchSpiel = ''; if (neu) history.pushState({ s: 1 }, ''); const a = akte(g); a.at = Date.now(); sichern(akteId(g), a); const auf = () => { zeige(); if (ziel !== '') springe(); else scrollTo(0, 0); }; if (loesMeta(g) && !LOES[hash(key(g))]) loesLaden(g).then(x => { if (x) { indexBauen(); if (spiel === g && $('#sheet').hidden) { tab = t || ''; ziel = i == null ? '' : String(i); auf(); } } }); auf(); wachBleiben(true); }
window.addEventListener('popstate', () => { if (!$('#sheet').hidden || !$('#gross').hidden) { zu(); if (spiel) history.pushState({ s: 1 }, ''); } else if (spiel) { spiel = null; wachBleiben(false); zeige(); scrollTo(0, 0); } });
let frageJa = null; function frage(t, u, ja, f) { frageJa = f; blatt('<h2>' + e(t) + '</h2><p class="leise" style="margin:8px 0 6px">' + e(u) + '</p><button class="knopf haupt" data-a="ja">' + e(ja) + '</button><button class="knopf" data-a="zu">Abbrechen</button>'); }

const A = {
  loesungSuchen() { const w = Wiki.wikiFuer(spiel.n); if (w) return holen(spiel, w[1], w); holSuchen(spiel, Wiki.titel(spiel.n)); }, holen(b) { holen(spiel, b.dataset.v); }, keinsDavon() { nichtsGefunden(spiel, 'Such unter einem anderen Namen oder frag Claude.'); }, uebersetzen() { uebersetze(spiel); },
  async deutsch(b) { const g = spiel; b.disabled = true; b.textContent = 'Lädt …'; try { await Dolm.bereit(); Dolm.erlaube(); if (spiel === g) { const auf = [...document.querySelectorAll('.kapitel')].map(k => k.open); zeige(); const l = document.querySelectorAll('.kapitel'); l.forEach((k, i) => { k.open = false; }); setTimeout(() => l.forEach((k, i) => { if (auf[i]) k.open = true; }), 30); } } catch (x) { b.disabled = false; b.textContent = 'Auf Deutsch anzeigen'; dolmFehler(x); } },
  loesungWeg() { const g = spiel; frage('Lösung löschen?', 'Du kannst sie jederzeit neu suchen. Deine Notizen bleiben.', 'Löschen', () => { const h = hash(key(g)), l = Object.assign({}, D.loesungen.l); delete l[h]; delete LOES[h]; loesDb().doc(h).delete().catch(fehler); sichern('loesungen', { l }); indexBauen(); zeige(); }); },
  claudeFragen() {
    holLauf++; const t = frageText(sauber(spiel.n).replace(/\((OVP|Big Box|Steelbook)\)/gi, '').trim(), plat(spiel.p));
    blatt('<h2>Auf Deutsch mit Claude</h2><p class="leise" style="margin:8px 0 12px"><b>1.</b> Tippen: Die Frage wird kopiert und Claude öffnet sich. Falls das Feld dort leer ist, einfach einfügen und abschicken.</p><a class="knopf haupt" data-a="frageKopieren" target="_blank" rel="noopener noreferrer" href="https://claude.ai/new?q=' + encodeURIComponent(t) + '">Claude fragen</a><button class="textknopf" data-a="frageKopieren">Nur kopieren, für eine andere KI</button><form data-f="antwort"><label for="aw"><b>2.</b> Antwort dort kopieren und hier einfügen</label><textarea class="feld" id="aw" style="min-height:110px" placeholder="KAPITEL: …"></textarea><button type="button" class="knopf" style="margin-top:10px" data-a="einfuegen">Aus der Zwischenablage einfügen</button><button class="knopf haupt">Lösung speichern</button></form>');
    $('#sheet').dataset.frage = t;
  },
  frageKopieren() { const t = $('#sheet').dataset.frage; (navigator.clipboard ? navigator.clipboard.writeText(t) : Promise.reject()).then(() => toast('Frage kopiert'), () => toast('Kopieren hat nicht geklappt.')); },
  async einfuegen() { try { const t = await navigator.clipboard.readText(); $('#aw').value = t; if (!antwortLesen(t)) toast('Das ist noch nicht die Antwort von Claude.'); } catch (x) { $('#aw').focus(); toast('Halt das Feld gedrückt und tipp auf Einfügen.'); } },
  zu, ja() { const f = frageJa; zu(); if (f) f(); },
  oeffnen(b) { oeffne(finde(b.dataset.k)); }, zurueck() { history.back(); },
  zum(b) { oeffne(finde(b.dataset.k), b.dataset.t, b.dataset.i === '' ? null : b.dataset.i); },
  tab(b) { tab = b.dataset.v; suchSpiel = ''; zeige(); const k = $('.spielkopf').offsetHeight; if (scrollY > k) scrollTo(0, k); },
  filter(b) { const x = b.parentNode.scrollLeft; filterP = b.dataset.v; mehr = 30; $('#inhalt').innerHTML = startInhalt(); $('.leiste').scrollLeft = x; }, mehr() { mehr += 45; $('#inhalt').innerHTML = startInhalt(); },
  haken(b) { const a = akte(spiel), i = b.dataset.id, y = scrollY, an = !a.ok.includes(i); a.ok = an ? a.ok.concat(i) : a.ok.filter(x => x !== i); a.at = Date.now(); sichern(akteId(spiel), a); zeige(); scrollTo(0, y); if (b.classList.contains('knopf') && an) { const n = document.querySelector('.kapitel[open]:not(.fertig)'); if (n) { const k = $('.klebe'); scrollTo({ top: n.getBoundingClientRect().top + scrollY - k.offsetHeight - 14, behavior: 'smooth' }); } } },
  cheatGross(b) { const x = cheatsFuer(spiel)[+b.dataset.i]; gross(x.w, x.wo, x.k ? tasten(x.k, spiel.p) : '<span class="tippen">' + e(x.t) + '</span>'); },
  liedGross(b) { const x = teileVon(spiel).find(y => y.id === b.dataset.t).t.l[+b.dataset.i]; if (x[1]) gross(x[0], x[2], tasten(x[1], spiel.p)); },
  standNeu() { fotoDaten = ''; blatt('<h2>Wo bist du gerade?</h2><form data-f="stand"><label for="st">Notiz</label><textarea class="feld" id="st" maxlength="1500" placeholder="Level 21, vor dem Höhleneingang. Erst noch Heiltränke kaufen."></textarea>' + fotoFeld('Foto vom Bildschirm') + '<button class="knopf haupt" style="margin-top:16px">Speichern</button></form>'); $('#st').focus(); },
  codeNeu() { fotoDaten = ''; blatt('<h2>Passwort sichern</h2><form data-f="code">' + fotoFeld('Bildschirm abfotografieren') + '<label for="cw">Wofür ist es?</label><input class="feld" id="cw" maxlength="60" autocomplete="off" placeholder="Level 5 mit allen Waffen"><label for="ct">Oder eintippen</label><input class="feld" id="ct" maxlength="300" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="knopf haupt" style="margin-top:16px">Speichern</button></form>'); },
  standWeg(b) { const g = spiel, i = +b.dataset.i; frage('Eintrag löschen?', 'Das lässt sich nicht rückgängig machen.', 'Löschen', () => { const a = akte(g), x = a.stand.splice(i, 1)[0]; if (x && x.foto) fotos().doc(x.foto).delete().catch(fehler); sichern(akteId(g), a); zeige(); }); },
  codeWeg(b) { const g = spiel, i = b.dataset.id; frage('Passwort löschen?', 'Das lässt sich nicht rückgängig machen.', 'Löschen', () => { const a = akte(g), x = a.codes.find(y => y.id === i); a.codes = a.codes.filter(y => y.id !== i); if (x && x.foto) fotos().doc(x.foto).delete().catch(fehler); sichern(akteId(g), a); zeige(); }); },
  codeGross(b) { const x = akte(spiel).codes.find(y => y.id === b.dataset.id); if (x.foto) fotoZeigen(x.foto, x.w || spiel.n); else gross(x.w || spiel.n, '', '<span class="tippen">' + e(x.t) + '</span>'); },
  fotoZeigen(b) { fotoZeigen(b.dataset.f, spiel.n); },
  abmelden() { frage('Abmelden?', 'Du wirst auch in COLLECT und COUCH abgemeldet.', 'Abmelden', () => auth.signOut()); }
};
const F = {
  holSuche() { const q = $('#hq').value.trim(); if (q) holSuchen(spiel, q); },
  async antwort() {
    const x = antwortLesen($('#aw').value); if (!x) return toast('Darin stehen keine Kapitel. Kopier die ganze Antwort.');
    const teile = []; if (x.loesung.length) teile.push({ id: 'q.0', art: 'loesung', t: 'Lösung', lang: 'de', geholt: 1, l: x.loesung }); if (x.tipps.length) teile.push({ id: 'q.2', art: 'liste', t: 'Tipps', geholt: 1, l: x.tipps });
    try { await loesSpeichern(spiel, { art: 'ki', lang: 'de', spiel: spiel.n, quellen: x.quellen, teile }); } catch (y) { return toast('Die Antwort ist zu lang zum Speichern.'); }
    zu(); tab = teile[0].id; suchSpiel = ''; zeige(); scrollTo(0, 0); toast('Lösung gespeichert');
  },
  stand() { const t = $('#st').value.trim(); if (!t && !fotoDaten) return toast('Schreib etwas oder mach ein Foto.'); const a = akte(spiel); a.stand = [{ t, at: Date.now(), foto: fotoSichern() }].concat(a.stand); a.at = Date.now(); sichern(akteId(spiel), a); zu(); zeige(); toast('Stand gespeichert'); },
  code() { const t = $('#ct').value.trim(), w = $('#cw').value.trim(); if (!t && !fotoDaten) return toast('Mach ein Foto oder tipp das Passwort ein.'); const a = akte(spiel); a.codes = [{ id: neuId(), w, t, foto: fotoSichern(), at: Date.now() }].concat(a.codes); a.at = Date.now(); sichern(akteId(spiel), a); zu(); zeige(); toast('Passwort gespeichert'); },
  async login(f) {
    const n = $('#ln').value.trim().toLowerCase(), k = f.querySelector('button'); $('#lf').textContent = ''; k.disabled = true;
    try { await auth.signInWithEmailAndPassword(n + '@collect-app.internal', $('#lp').value); } catch (x) { k.disabled = false; $('#lf').textContent = x.code === 'auth/network-request-failed' ? 'Keine Verbindung. Versuch es gleich noch mal.' : x.code === 'auth/too-many-requests' ? 'Zu viele Versuche. Warte ein paar Minuten.' : 'Benutzername oder Passwort stimmt nicht.'; }
  }
};
document.addEventListener('click', ev => { if (ev.target.id === 'sheet') return zu(); const b = ev.target.closest('[data-a]'); if (b && !b.disabled && Object.hasOwn(A, b.dataset.a)) A[b.dataset.a](b); });
document.addEventListener('submit', ev => { ev.preventDefault(); const f = ev.target; if (Object.hasOwn(F, f.dataset.f)) F[f.dataset.f](f); });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && (!$('#sheet').hidden || !$('#gross').hidden)) zu(); if (ev.key === 'Enter' && /^such/.test(ev.target.id)) ev.target.blur(); });
document.addEventListener('input', ev => {
  if (ev.target.id === 'suche') { alleLoesungen(); suche = ev.target.value; mehr = 30; $('.gewoelbe').classList.toggle('offen', !!suche.trim()); $('#inhalt').innerHTML = startInhalt(); }
  else if (ev.target.id === 'suchSpiel') { suchSpiel = ev.target.value; $('#inhalt').innerHTML = spielInhalt(spiel); document.querySelectorAll('#tabs button').forEach(b => b.setAttribute('aria-pressed', !suchSpiel && b.dataset.v === tab)); const k = $('.spielkopf').offsetHeight; if (scrollY > k) scrollTo(0, k); }
});
document.addEventListener('change', async ev => { if (ev.target.id !== 'foto' || !ev.target.files[0]) return; $('#fotoText').textContent = 'Foto wird verkleinert …'; try { fotoDaten = await fotoLesen(ev.target.files[0]); const v = $('#vorschau'); if (v) { v.src = fotoDaten; v.hidden = false; $('#fotoText').textContent = 'Anderes Foto'; } } catch (x) { if ($('#fotoText')) $('#fotoText').textContent = 'Foto nicht lesbar, anderes wählen'; } });

// ── Start ──
function loginSeite() { $('#app').innerHTML = held('Wer bist du?', 'Melde dich mit deinem COLLECT-Konto an.', false) + '<form class="login" data-f="login"><label for="ln">Benutzername</label><input class="feld" id="ln" autocomplete="username" autocapitalize="none" required><label for="lp">Passwort</label><input class="feld" id="lp" type="password" autocomplete="current-password" required><p class="fehler" id="lf" role="alert"></p><button class="knopf haupt" style="margin-top:14px">Anmelden</button></form>'; }
let abo = [], wunschSpiel = new URLSearchParams(location.search).get('s');
function nurWennRuhig() { const f = document.activeElement; if (f && /^such/.test(f.id)) return; const y = scrollY, auf = [...document.querySelectorAll('.kapitel')].map(k => k.open); zeige(); if (auf.length) document.querySelectorAll('.kapitel').forEach((k, i) => k.open = auf[i]); scrollTo(0, y); }
function start(u) {
  uid = u.uid; let a = false, b = false;
  const los = () => { if (!a || !b) return; geladen = true; indexBauen(); if (wunschSpiel && HABEN.some(g => key(g) === wunschSpiel)) { const k = wunschSpiel; wunschSpiel = ''; history.replaceState(null, '', location.pathname); zeige(); oeffne(finde(k)); } else nurWennRuhig(); };
  fetch('../covers.json').then(r => r.json()).then(j => { COVERS = j.covers || {}; nurWennRuhig(); }).catch(() => {});
  abo.push(db.collection('users').doc(uid).onSnapshot(s => {
    const d = s.data() || {}, h = (d.data && d.data.Haben) || {}; ich = d.displayName || u.email.split('@')[0]; EIGENE = d.covers || {};
    const ord = Object.keys(PLAT), rang = p => { const i = ord.indexOf(p); return i < 0 ? 99 : i; };
    HABEN = Object.keys(h).filter(p => p !== 'Konsole/Parts').sort((x, y) => rang(x) - rang(y)).flatMap(p => (h[p] || []).filter(Boolean).map(n => ({ p, n }))); a = true; los();
  }, x => { $('#app').innerHTML = '<div class="start-load">Deine Sammlung lässt sich gerade nicht laden. Prüf die Verbindung und lade die Seite neu.</div>'; console.warn(x); }));
  abo.push(sammlung().onSnapshot(q => { const n = {}; q.forEach(s => n[s.id] = s.data()); const gleich = b && Object.keys(n).length === Object.keys(D).length && Object.keys(n).every(k => D[k] && D[k].at === n[k].at && JSON.stringify(D[k]).length === JSON.stringify(n[k]).length); D = n; if (!gleich) { b = true; los(); } }, x => { b = true; los(); fehler(x); }));
}
auth.onAuthStateChanged(u => { abo.forEach(f => f()); abo = []; uid = null; D = {}; HABEN = []; geladen = false; spiel = null; if (u) start(u); else loginSeite(); });

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  caches.keys().then(async ks => { const k = ks.find(x => x.startsWith('collect-shell-')); if (!k) return; const c = await caches.open(k), z = new URL('../index.html', location).href, d = await c.match(z); if (d && /<title>(COUCH|CLUE)/.test(await d.text())) { const f = await fetch(z, { cache: 'reload' }); if (f.ok) await c.put(z, f); } }).catch(() => {});
}
