// COUCH v1.0 – Zockerabend und Couch-Begleiter. Liest die Haben-Liste aus COLLECT, ändert dort nichts.
'use strict';
const VERSION = 'v1.0';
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
const FARBEN = ['#D8402B', '#2E6FC4', '#F0BE2E', '#2C9457', '#D66BA0', '#7B5CC0', '#3BB3B8', '#F4F1E8'];
// Haar, Haut, Schnitt
const LOOKS = [['#E5C05B', '#F0BE98', 'kurz'], ['#4A2E1D', '#EDB88F', 'kurz'], ['#1E1A1A', '#8A5535', 'kurz'], ['#7A4424', '#F0BE98', 'lang'], ['#1E1A1A', '#C98D62', 'lang'], ['#C3562A', '#F3C6A5', 'dutt'], ['#2B3A67', '#EDB88F', 'kappe'], ['#EDB88F', '#EDB88F', 'glatze']];
const MODUS = { vs: 'gegeneinander', koop: 'zusammen', reihum: 'abwechselnd' };

const IC = (d, x) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"' + (x || '') + '>' + d + '</svg>';
const I = {
  sofa: IC('<path d="M5 11V7a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v4"/><path d="M3 12a2 2 0 0 1 4 0v2h10v-2a2 2 0 0 1 4 0v6H3z"/><path d="M6 18v2M18 18v2"/>'),
  pad: IC('<path d="M7 7h10a5 5 0 0 1 5 5.4c-.3 3.2-1 5.6-3 5.6s-2.500-3-4-3H9c-1.500 0-2 3-4 3s-2.700-2.400-3-5.600A5 5 0 0 1 7 7z"/><path d="M8 9.500v4M6 11.500h4M16 10.500h.01M18 12.500h.01"/>'),
  pokal: IC('<path d="M7 4h10v5a5 5 0 0 1-10 0z"/><path d="M7 5H3.500c0 3 1.200 5 3.800 5M17 5h3.500c0 3-1.200 5-3.800 5M12 14v4M8 20h8"/>'),
  wuerfel: IC('<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8.500 8.500h.01M15.500 8.500h.01M12 12h.01M8.500 15.500h.01M15.500 15.500h.01"/>'),
  lupe: IC('<circle cx="10.500" cy="10.500" r="6.500"/><path d="M20 20l-4.800-4.800"/>'), zu: IC('<path d="M5 5l14 14M19 5L5 19"/>'), zurueck: IC('<path d="M15 5l-7 7 7 7"/>'),
  muell: IC('<path d="M5 7h14M9 7V4h6v3M7 7l1 13h8l1-13"/>'), foto: IC('<path d="M4 8h3l2-3h6l2 3h3v11H4z"/><circle cx="12" cy="13" r="3.500"/>')
};
const PF = { u: 0, r: 90, d: 180, l: 270 };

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

// ── Zustand ──
let uid = null, ich = '', HABEN = [], COVERS = {}, EIGENE = {}, D = {}, geladen = false;
let seite = 'abend', spiel = null, suche = '', filterP = '', mehr = 60, rollt = null, neuerPlatz = '';
let wahl = { min: 0, p: '', wechsel: true };
try { Object.assign(wahl, JSON.parse(localStorage.getItem('couch_wahl') || '{}')); } catch (x) {}
const merkWahl = () => { try { localStorage.setItem('couch_wahl', JSON.stringify(wahl)); } catch (x) {} };

const sammlung = () => db.collection('users').doc(uid).collection('zocken');
const fotos = () => db.collection('users').doc(uid).collection('zockenFotos');
function fehler(x) { console.warn(x); toast(x && x.code === 'permission-denied' ? 'Speichern nicht erlaubt. Bitte neu anmelden.' : 'Konnte nicht gespeichert werden. Prüf die Verbindung.'); }
function sichern(id, obj) { D[id] = obj; sammlung().doc(id).set(JSON.parse(JSON.stringify(obj))).catch(fehler); }
function loeschen(id) { delete D[id]; sammlung().doc(id).delete().catch(fehler); }

const leute = () => (D.leute && D.leute.liste) || [];
const person = id => leute().find(x => x.id === id) || { id, name: 'Gelöscht', farbe: '#888888', look: 1 };
const abend = () => D.abend || { id: '', start: 0, da: [], runden: [], turnier: null, jetzt: null, share: '' };
function setzeAbend(a) { sichern('abend', a); teile(); }

// ── Spielwissen ──
const WISSEN = {};
SPIEL_DATEN.trim().split('\n').forEach(z => { const [p, m, max, min, t] = z.split('|'); t.split(';').forEach(n => { WISSEN[p + '::' + norm(n)] = { m, max: +max, min: +min }; }); });
const sauber = n => n.replace(/\s+x\d+$/i, '').trim();
const wissen = g => ((D.zusatz && D.zusatz.regeln) || {})[hash(key(g))] || WISSEN[g.p + '::' + norm(g.n)] || WISSEN[g.p + '::' + norm(sauber(g.n))] || null;
const cheatsFuer = g => { const n = norm(sauber(g.n)), c = CHEATS.find(x => x.p === g.p && x.n.test(n) && !(x.not && x.not.test(n))); return c ? c.c : []; };
function missionFuer(g) { const n = sauber(g.n); if (MISSIONEN[n]) return MISSIONEN[n]; const a = MISSION_ALLG[wissen(g).m]; return a[Math.floor(Math.random() * a.length)]; }
function passend() {
  const n = abend().da.length || 2;
  return HABEN.filter(g => {
    const w = wissen(g); if (!w) return false;
    if (wahl.p && g.p !== wahl.p) return false;
    if (wahl.min === 10 && w.min > 10) return false;
    if (wahl.min === 20 && w.min > 20) return false;
    if (w.m === 'reihum') return wahl.wechsel;
    return n <= w.max || wahl.wechsel;
  });
}
function besetzung(g) { const w = wissen(g); if (!w) return ''; if (w.m === 'reihum') return 'Einer spielt, dann geht das Pad weiter'; return (w.max === 2 ? 'Zu zweit ' : 'Bis zu ' + w.max + ' ') + MODUS[w.m]; }

// ── Cover ──
function cover(g) { const k = key(g), o = EIGENE[k]; const u = o !== undefined ? (o === 'none' ? '' : o) : COVERS[k]; return /^https?:\/\//.test(u || '') ? u : ''; }
const klein = (u, w) => 'https://images.weserv.nl/?url=' + encodeURIComponent(u) + '&w=' + (w || 260) + '&h=' + (w || 260) + '&fit=inside&output=webp&q=78';
const huelle = g => { const u = cover(g); return '<span class="huelle">' + (u ? '<img loading="lazy" alt="" data-n="' + e(g.n) + '" src="' + e(klein(u)) + '">' : '<span class="ohne">' + e(g.n) + '</span>') + '</span>'; };
document.addEventListener('error', ev => {
  const t = ev.target; if (t.tagName !== 'IMG') return;
  if (t.classList.contains('hinter')) t.remove();
  else if (t.dataset.n) { const s = document.createElement('span'); s.className = t.classList.contains('cover') ? 'titel' : 'ohne'; s.textContent = t.dataset.n; t.replaceWith(s); }
}, true);

// ── Figuren ──
function figur(x, rund) {
  const [haar, haut, schnitt] = LOOKS[x.look] || LOOKS[0];
  const hemd = /^#[0-9a-f]{6}$/i.test(x.farbe) ? x.farbe : '#888888';
  const H = {
    kurz: '<path d="M13 27C12 12 21 6 32 6s20 6 19 21c-.6 9-4 17-8 20H21c-4-3-7.400-11-8-20z" fill="' + haar + '"/>',
    lang: '<path d="M11 30C10 12 20 5 32 5s22 7 21 25c0 12 3 22 1 32-7 4-37 4-44 0-2-10 1-20 1-32z" fill="' + haar + '"/><path d="M24 14c-2 14-2 30-1 48M40 14c2 14 2 30 1 48" stroke="#000" stroke-opacity=".16" stroke-width="2" fill="none"/>',
    dutt: '<circle cx="32" cy="6" r="8" fill="' + haar + '"/><path d="M13 29C12 15 21 9 32 9s20 6 19 20c-.6 8-4 15-8 18H21c-4-3-7.400-10-8-18z" fill="' + haar + '"/>',
    kappe: '<path d="M14 30c0 8 3 14 7 17h22c4-3 7-9 7-17z" fill="#4A2E1D"/><path d="M12 31C11 13 20 6 32 6s21 7 20 25c-12-3-28-3-40 0z" fill="' + haar + '"/><path d="M25 30c0-7 14-7 14 0z" fill="#4A2E1D"/>',
    glatze: '<path d="M13 27C12 12 21 6 32 6s20 6 19 21c-.6 9-4 17-8 20H21c-4-3-7.400-11-8-20z" fill="' + haut + '"/><path d="M22 14c3-3 7-4 10-4" stroke="#fff" stroke-opacity=".6" stroke-width="3" stroke-linecap="round" fill="none"/>'
  };
  return '<svg viewBox="' + (rund ? '2 2 60 60' : '0 -3 64 81') + '" aria-hidden="true">' + (rund ? '<rect width="64" height="64" fill="#2E6A7D"/>' : '') +
    '<path d="M24 42h16v18H24z" fill="' + haut + '"/><ellipse cx="12.500" cy="31" rx="4" ry="6" fill="' + haut + '"/><ellipse cx="51.500" cy="31" rx="4" ry="6" fill="' + haut + '"/>' +
    '<path d="M2 80c0-19 12-25 22-26 4 5 12 5 16 0 10 1 22 7 22 26z" fill="' + hemd + '"/>' + H[schnitt] + '</svg>';
}
const rund = x => '<span class="kopf">' + figur(x, true) + '</span>';
const FREI = '<svg viewBox="0 -3 64 81" aria-hidden="true"><circle cx="32" cy="43" r="20" fill="#fff" fill-opacity=".16" stroke="#fff" stroke-width="2.500" stroke-dasharray="5 5"/><path d="M32 34v18M23 43h18" stroke="#fff" stroke-width="4" stroke-linecap="round"/></svg>';
const KRONE = '<svg class="krone" viewBox="0 0 28 18" aria-hidden="true"><path d="M2 16L1 4l7 5 6-8 6 8 7-5-1 12z" fill="#FFD24A" stroke="#8A5A00" stroke-width="1.500" stroke-linejoin="round"/></svg>';
const LAMPE = '<svg class="lampe" viewBox="0 0 34 92" aria-hidden="true"><path d="M17 0v24" stroke="#10262E" stroke-width="2"/><rect x="11" y="22" width="12" height="5" fill="#241512"/><rect x="2" y="26" width="30" height="46" rx="14" fill="#D83A22"/><path d="M3 36h28M2 44h30M2 52h30M3 60h28" stroke="#A3230F" stroke-width="1.500"/><rect x="11" y="71" width="12" height="5" fill="#241512"/><path d="M17 76v12" stroke="#F0BE2E" stroke-width="3"/></svg>';
const POSTER = '<svg class="poster" viewBox="0 0 38 52" aria-hidden="true"><rect width="38" height="52" fill="#F4F1E8"/><rect x="3" y="3" width="32" height="36" fill="#E39A2D"/><circle cx="19" cy="19" r="9" fill="#D8402B"/><path d="M3 39l9-13 7 8 6-10 10 15z" fill="#173C49"/><path d="M6 44h26M10 48h18" stroke="#173C49" stroke-width="2"/></svg>';

function zimmer(bild, da, gast, krone) {
  let k = '', s = '';
  da.forEach(x => {
    const t = gast ? 'div' : 'button', n = e(x.name);
    k += '<' + t + ' class="platz' + (neuerPlatz === x.id ? ' rein' : '') + '"' + (gast ? '' : ' data-a="platz" data-id="' + e(x.id) + '" aria-label="' + n + ' bearbeiten"') + '>' + (krone === x.id ? KRONE : '') + figur(x) + '</' + t + '>';
    s += '<div class="schild">' + n + '</div>';
  });
  if (!gast && da.length < 8) {
    const frei = da.length ? 1 : 3;
    for (let i = 0; i < frei; i++) { k += '<button class="platz neu" data-a="neuePerson" aria-label="Person dazusetzen">' + FREI + '</button>'; s += '<div class="schild">&nbsp;</div>'; }
  }
  return '<div class="zimmer">' + LAMPE + POSTER + '<div class="kopfzeile"><span class="logo">COUCH</span>' + (gast ? '' : '<a href="../">Zu COLLECT</a>') + '</div>' +
    '<div class="moebel"><div class="tv"><div class="bild" id="bild">' + bild + '</div></div><div class="fuss"></div></div>' +
    '<div class="sofa"><div class="koepfe">' + k + '</div><div class="lehne">' + s + '</div></div></div>';
}
const tvText = (a, b) => '<div class="titel">' + e(a) + (b ? '<span class="klein">' + e(b) + '</span>' : '') + '</div>';
const tvCover = (u, n) => u ? '<img class="hinter" alt="" src="' + e(klein(u, 120)) + '"><img class="cover" alt="' + e(n) + '" data-n="' + e(n) + '" src="' + e(klein(u, 520)) + '">' : tvText(n);

// ── Punkte ──
function punkteFuer(r) {
  const p = {}; if (r.zus) { r.rang.forEach(i => p[i] = 2); return p; }
  const s = r.n_ <= 2 ? [3] : r.n_ === 3 ? [3, 1] : [3, 2, 1];
  r.rang.forEach((i, x) => p[i] = s[x] || 0); return p;
}
function tabelle(runden, ids) {
  const t = {}; ids.forEach(i => t[i] = { id: i, pkt: 0, siege: 0 });
  runden.forEach(r => { const p = r.punkte || {}; for (const i in p) { t[i] = t[i] || { id: i, pkt: 0, siege: 0 }; t[i].pkt += p[i]; } if (!r.zus && r.rang[0] && t[r.rang[0]]) t[r.rang[0]].siege++; });
  return Object.values(t).sort((a, b) => b.pkt - a.pkt || b.siege - a.siege);
}
const fuehrt = t => t.length > 1 && t[0].pkt > t[1].pkt ? t[0].id : '';
const siegText = n => n === 1 ? '1 Sieg' : n + ' Siege';
const rangliste = (t, extra) => '<ol class="rang">' + t.map((x, i) => { const p = x.name ? x : person(x.id), nr = t.findIndex(y => y.pkt === x.pkt && y.siege === x.siege) + 1; return '<li><span class="nr">' + nr + '</span>' + rund(p) + '<span class="wer">' + e(p.name) + '<small>' + (extra ? extra(x) : siegText(x.siege)) + '</small></span><span class="pkt">' + x.pkt + ' <small>Pkt.</small></span></li>'; }).join('') + '</ol>';

// ── Seite: Zockerabend ──
function abendSeite() {
  const a = abend(), da = a.da.map(person), t = tabelle(a.runden, a.da), j = a.jetzt;
  const offen = a.turnier && naechstesDuell(a.turnier), zahlP = passend().length;
  let bild;
  if (a.turnier) bild = offen ? tvText(person(offen.a).name + ' gegen ' + person(offen.b).name, rundenName(a.turnier, offen.r)) : tvText(person(turnierSieger(a.turnier)).name + ' gewinnt!', 'Turnier beendet');
  else if (j) bild = tvCover(cover(j), j.n);
  else if (!da.length) bild = tvText('Wer ist da?', 'Tippt auf einen freien Platz.');
  else bild = tvText('Was zocken wir?', zahlP + (zahlP === 1 ? ' Spiel passt' : ' Spiele passen') + ' gerade.');
  let h = zimmer(bild, da, false, fuehrt(t)) + '<main class="inhalt">';

  if (!da.length) {
    const alle = leute();
    h += '<div class="block"><h2>Setzt euch</h2>' + (alle.length ? '<p class="leise">Schon mal da gewesen:</p><div class="wahl" style="margin-top:10px">' + alle.map(p => '<button data-a="setzen" data-id="' + e(p.id) + '">' + e(p.name) + '</button>').join('') + '</div>' : '<p class="leise">Jeder bekommt einen Platz auf der Couch. Danach lost der Fernseher ein Spiel aus deiner Sammlung aus.</p>') +
      '<button class="knopf haupt" style="margin-top:16px" data-a="neuePerson">Person dazusetzen</button></div>';
  } else if (a.turnier) h += turnierBlock(a);
  else if (j) {
    const w = wissen(j);
    h += '<div class="block ergebnis"><h2>' + e(j.n) + '</h2><div class="daten">' + platBild(j.p) + '<span>' + e(plat(j.p)) + '</span>' + (w ? '<span>' + besetzung(j) + '</span><span>ca. ' + w.min + ' Min.</span>' : '') + '</div>' +
      (j.mission ? '<div class="mission"><b>Hausregel</b>' + e(j.mission) + '</div>' : '<div style="height:14px"></div>') +
      '<button class="knopf haupt" data-a="ergebnis">Wer hat gewonnen?</button>' +
      '<div class="zwei"><button class="knopf" data-a="wuerfeln">' + I.wuerfel + 'Anderes</button><button class="knopf" data-a="turnierNeu"' + (da.length < 3 ? ' disabled' : '') + '>' + I.pokal + 'Turnier</button></div>' +
      (da.length < 3 ? '<p class="leise mini" style="margin-top:8px">Ein Turnier geht ab drei Leuten.</p>' : '') +
      '<div class="zwei" style="margin-top:4px"><button class="textknopf" data-a="oeffnen" data-k="' + e(key(j)) + '">Cheats und Notizen</button><button class="textknopf" data-a="keinSpiel">Auswahl ändern</button></div></div>';
  } else {
    const pl = [...new Set(HABEN.filter(wissen).map(g => g.p))];
    h += '<div class="block"><button class="knopf haupt" style="margin-bottom:18px" data-a="wuerfeln"' + (zahlP ? '' : ' disabled') + '>' + I.wuerfel + 'Spiel auslosen</button><p class="frage" style="margin-top:0">Wie viel Zeit habt ihr?</p><div class="wahl">' + [[10, 'Kurze Runde'], [20, 'Etwas länger'], [0, 'Egal']].map(x => '<button data-a="zeit" data-v="' + x[0] + '" aria-pressed="' + (wahl.min === x[0]) + '">' + x[1] + '</button>').join('') + '</div>' +
      '<p class="frage">Auf welcher Konsole?</p><div class="leiste"><button class="chip" data-a="konsole" data-v="" aria-pressed="' + !wahl.p + '">Alle</button>' + pl.map(p => '<button class="chip" data-a="konsole" data-v="' + e(p) + '" aria-pressed="' + (wahl.p === p) + '">' + e(plat(p)) + '</button>').join('') + '</div>' +
      '<button class="schalter" role="switch" aria-checked="' + !!wahl.wechsel + '" data-a="wechsel"><span><b>Abwechseln ist okay</b><br><span class="leise mini">Aus: nur Spiele, bei denen alle gleichzeitig dran sind</span></span><i></i></button>' +
      (zahlP ? '' : '<p class="leise mini" style="margin-top:10px">Dazu passt kein Spiel. Nimm eine andere Konsole oder erlaube Abwechseln.</p>') +
      '<button class="textknopf" data-a="selbst" style="width:100%">Spiel selbst aussuchen</button></div>';
  }
  if (da.length && (a.runden.length || a.start)) {
    h += a.runden.length ? '<div class="block"><h2>Stand heute Abend</h2>' + rangliste(t) + '<div>' + a.runden.slice(-4).reverse().map(r => '<div class="eintrag"><div>' + e(r.n) + '<small>' + (r.zus ? 'Gemeinsam geschafft' : (r.turnier ? 'Turniersieg: ' : 'Gewonnen: ') + e(person(r.rang[0]).name)) + '</small></div></div>').join('') + '</div><button class="textknopf" data-a="rundeWeg">Letzte Runde löschen</button></div>' : '';
  }
  if (da.length) h += '<div class="zwei" style="margin-bottom:14px"><button class="knopf" data-a="einladen">Handys dazuholen</button><button class="knopf" data-a="ende">Abend beenden</button></div>';
  return h + '<p class="fussnote">COUCH ' + VERSION + '</p></main>';
}
const platBild = p => { const f = (PLAT[p] || [])[1]; return f ? '<img src="../img/' + f + '.png" alt="">' : ''; };

function wuerfeln() {
  const a = JSON.parse(JSON.stringify(abend())), alle = passend(); if (!alle.length || rollt) return;
  const gespielt = new Set(a.runden.map(r => r.p + '::' + r.n)); if (a.jetzt) gespielt.add(key(a.jetzt));
  const frisch = alle.filter(g => !gespielt.has(key(g))), topf = frisch.length ? frisch : alle;
  // Erst die Konsole, dann das Spiel: so gewinnt nicht immer die größte Sammlung
  const pl = [...new Set(topf.map(g => g.p))], p = pl[Math.floor(Math.random() * pl.length)], dort = topf.filter(g => g.p === p), g = dort[Math.floor(Math.random() * dort.length)];
  const fertig = () => { rollt = null; a.start = a.start || Date.now(); a.id = a.id || neuId(); a.jetzt = { p: g.p, n: g.n, mission: missionFuer(g) }; setzeAbend(a); if (seite === 'abend') { zeige(); } };
  window.scrollTo({ top: 0, behavior: 'smooth' });
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return fertig();
  const u = cover(g); if (u) new Image().src = klein(u, 520);
  const b = $('#bild'); b.innerHTML = '<canvas width="80" height="60"></canvas>'; const c = b.firstChild, x = c.getContext('2d'); let n = 0; const proben = misch(topf).slice(0, 5);
  rollt = setInterval(() => {
    const d = x.createImageData(80, 60); for (let i = 0; i < d.data.length; i += 4) { const v = Math.random() * 235; d.data[i] = d.data[i + 1] = d.data[i + 2] = v; d.data[i + 3] = 255; } x.putImageData(d, 0, 0);
    if (n % 4 === 3 && proben[(n - 3) / 4]) { let t = b.querySelector('.titel'); if (!t) { t = document.createElement('div'); t.className = 'titel'; t.style.background = '#0C2B36'; b.append(t); } t.textContent = proben[(n - 3) / 4].n; }
    if (++n > 21) { clearInterval(rollt); fertig(); }
  }, 60);
}

// ── Turnier ──
function turnierBau(ids, g) {
  const l = misch(ids); let gr = 2; while (gr < l.length) gr *= 2;
  const d = []; for (let i = 0; i < gr / 2; i++) { const a = l[i], b = l[gr - 1 - i] || ''; d.push({ a, b, w: b ? '' : a }); }
  // Duelle so anordnen, dass Freilose auf beide Hälften verteilt sind
  const o = []; for (let i = 0; i < d.length / 2; i++) { o.push(d[i]); if (d.length - 1 - i !== i) o.push(d[d.length - 1 - i]); }
  const t = { p: g.p, n: g.n, runden: [{ d: o.length ? o : d }] };
  for (let k = t.runden[0].d.length / 2; k >= 1; k /= 2) t.runden.push({ d: Array.from({ length: k }, () => ({ a: '', b: '', w: '' })) });
  return rueckt(t);
}
function rueckt(t) { for (let r = 0; r < t.runden.length - 1; r++) t.runden[r].d.forEach((x, i) => { const z = t.runden[r + 1].d[i >> 1], f = i % 2 ? 'b' : 'a'; if (z[f] !== x.w) { z[f] = x.w; z.w = ''; } }); return t; }
function naechstesDuell(t) { for (let r = 0; r < t.runden.length; r++) for (const x of t.runden[r].d) if (x.a && x.b && !x.w) return { a: x.a, b: x.b, r }; return null; }
const turnierSieger = t => t.runden[t.runden.length - 1].d[0].w;
const rundenName = (t, r) => ({ 1: 'Finale', 2: 'Halbfinale', 3: 'Viertelfinale' }[t.runden.length - r] || 'Runde ' + (r + 1));
function baum(t, wer, fest) {
  const n = naechstesDuell(t);
  return '<div class="baum">' + t.runden.map((r, ri) => '<div><h3>' + rundenName(t, ri) + '</h3>' + r.d.map((x, i) => '<div class="duell' + (n && n.r === ri && n.a === x.a && n.b === x.b ? ' dran' : '') + '">' + ['a', 'b'].map(f => {
    const id = x[f], p = id && wer(id);
    return '<button data-a="duell" data-r="' + ri + '" data-i="' + i + '" data-f="' + f + '"' + (fest || !x.a || !x.b ? ' disabled' : '') + ' class="' + (x.w && x.w === id ? 'sieg' : x.w ? 'raus' : '') + '">' + (p ? rund(p) + '<span>' + e(p.name) + '</span>' : '<span class="leise">' + (ri === 0 ? 'Freilos' : 'offen') + '</span>') + '</button>';
  }).join('') + '</div>').join('') + '</div>').join('') + '</div>';
}
function turnierBlock(a) {
  const t = a.turnier, s = turnierSieger(t);
  return '<div class="block"><h2>' + e(t.n) + '</h2><p class="leise">' + (s ? 'Das Turnier ist entschieden.' : 'Tippt auf den Namen, der das Duell gewonnen hat.') + '</p>' + baum(t, person) +
    (s ? '<button class="knopf haupt" data-a="turnierFertig">Punkte gutschreiben</button>' : '') + '<button class="textknopf" data-a="turnierWeg">Turnier abbrechen</button></div>';
}

// ── Seite: Begleiter ──
const akteId = g => 'spiel_' + hash(key(g));
const akte = g => D[akteId(g)] || { p: g.p, n: g.n, stand: [], codes: [], at: 0 };
const kachel = (g, s) => '<button class="spiel" data-a="oeffnen" data-k="' + e(key(g)) + '">' + huelle(g) + '<b>' + e(g.n) + '</b><small>' + e(s || plat(g.p)) + '</small></button>';
function treffer() { const q = norm(suche).split(' ').filter(Boolean); return HABEN.filter(g => (!filterP || g.p === filterP) && q.every(w => norm(g.n + ' ' + plat(g.p) + ' ' + g.p).includes(w))); }
function regal() {
  const t = treffer();
  if (!HABEN.length) return '<p class="leise">Deine Haben-Liste in COLLECT ist leer. Trag dort Spiele ein, dann stehen sie auch hier.</p>';
  if (!t.length) return '<p class="leise">Kein Spiel gefunden. Prüf die Schreibweise oder wähl eine andere Konsole.</p>';
  return '<div class="regal">' + t.slice(0, mehr).map(g => kachel(g)).join('') + '</div>' + (t.length > mehr ? '<button class="knopf" style="margin-top:16px" data-a="mehr">Weitere zeigen</button>' : '');
}
function begleiterSeite() {
  const neu = Object.keys(D).filter(k => k.startsWith('spiel_')).map(k => D[k]).filter(x => x.at).sort((a, b) => b.at - a.at).slice(0, 8);
  const pl = [...new Set(HABEN.map(g => g.p))];
  return '<div class="spielkopf"><div style="display:block"><div class="kopfzeile" style="padding:10px 0"><span class="logo">COUCH</span><a href="../">Zu COLLECT</a></div><h1>Was spielst du gerade?</h1><p>Cheats, Passwörter und dein letzter Stand.</p></div></div><main class="inhalt">' +
    (neu.length ? '<div class="block"><h2>Weiterspielen</h2><div class="weiter">' + neu.map(x => kachel(x, datum(x.at).replace(/ \d{4}$/, ''))).join('') + '</div></div>' : '') +
    '<label class="suche" style="margin-top:0">' + I.lupe + '<input id="suche" type="search" placeholder="Spiel suchen" autocomplete="off" aria-label="Spiel suchen" value="' + e(suche) + '"></label>' +
    '<div class="leiste" style="margin-bottom:12px"><button class="chip" data-a="filter" data-v="" aria-pressed="' + !filterP + '">Alle</button>' + pl.map(p => '<button class="chip" data-a="filter" data-v="' + e(p) + '" aria-pressed="' + (filterP === p) + '">' + e(plat(p)) + '</button>').join('') + '</div>' +
    '<div id="regal">' + regal() + '</div></main>';
}

// Tasten im Look des jeweiligen Pads
function tasten(k, p) {
  const F = p === 'SNES' ? { A: 'rot', B: 'gelb', X: 'blau', Y: 'gruen' } : p === 'NES' ? { A: 'rot', B: 'rot' } : {};
  const PS = { '△': ['dreieck', 'Dreieck', '<path d="M12 4l9 15H3z"/>'], 'O': ['kreis', 'Kreis', '<circle cx="12" cy="12" r="8.500"/>'], '✕': ['kreuzx', 'Kreuz', '<path d="M5 5l14 14M19 5L5 19"/>'], '□': ['quadrat', 'Quadrat', '<rect x="4" y="4" width="16" height="16"/>'] };
  return '<span class="tasten">' + k.split(' ').map(t => {
    if (t in PF) return '<span class="ta kreuz" role="img" aria-label="' + { u: 'hoch', d: 'runter', l: 'links', r: 'rechts' }[t] + '"><svg viewBox="0 0 24 24" fill="currentColor" style="transform:rotate(' + PF[t] + 'deg)"><path d="M12 3l8.500 9.500H15.500V21h-7v-8.500H3.500z"/></svg></span>';
    if (PS[t]) return '<span class="ta ' + PS[t][0] + '" role="img" aria-label="' + PS[t][1] + '">' + IC(PS[t][2]) + '</span>';
    if (t === '+') return '<span class="ta plus">+</span>';
    return '<span class="ta ' + (F[t] || '') + (t.length > 1 || ((t === 'L' || t === 'R') && p === 'SNES') ? ' breit' : '') + '">' + e(t) + '</span>';
  }).join('') + '</span>';
}
function spielSeite(g) {
  const a = akte(g), c = cheatsFuer(g), s = a.stand[0], w = wissen(g), q = encodeURIComponent(sauber(g.n).replace(/\(.*?\)|\/.*/g, '').trim()), Q = t => 'https://www.google.com/search?q=' + q + '+' + encodeURIComponent(plat(g.p) + ' ' + t);
  const rek = rekorde().filter(r => r.p === g.p && r.n === g.n);
  let h = '<div class="spielkopf"><button class="zurueck" data-a="zurueck">' + I.zurueck + 'Alle Spiele</button><div>' + huelle(g) + '<div><h1>' + e(g.n) + '</h1><p>' + e(plat(g.p)) + (w ? '<br>' + besetzung(g) : '') + '</p></div></div></div><main class="inhalt">';
  h += '<div class="block"><h2>Hier war ich</h2>' + (s ? '<div class="stand">' + e(s.t) + '</div><p class="leise mini">' + datum(s.at) + '</p>' + (s.foto ? '<button data-a="fotoZeigen" data-f="' + e(s.foto) + '" class="textknopf">Foto ansehen</button>' : '') : '<p class="leise">Schreib kurz auf, wo du stehst. In drei Monaten bist du froh drum.</p>') +
    '<button class="knopf" style="margin-top:12px" data-a="standNeu">' + (s ? 'Neuen Stand notieren' : 'Stand notieren') + '</button>' +
    (s ? '<details style="margin-top:8px"><summary class="textknopf" style="cursor:pointer">Alle Einträge</summary>' + a.stand.map((x, i) => '<div class="eintrag"><div>' + e(x.t || 'Foto') + '<small>' + datum(x.at) + '</small></div><button class="weg" data-a="standWeg" data-i="' + i + '" aria-label="Eintrag löschen">' + I.muell + '</button></div>').join('') + '</details>' : '') + '</div>';
  h += '<div class="block"><h2>Meine Passwörter</h2>' + (a.codes.length ? '<div>' + a.codes.map(x => '<div class="eintrag">' + '<div><button data-a="codeGross" data-id="' + e(x.id) + '" style="text-align:left;padding:0"><b>' + e(x.w || 'Ohne Titel') + '</b>' + (x.t ? '<br><span class="tippen">' + e(x.t) + '</span>' : '<br><span class="leise">Foto, zum Ansehen tippen</span>') + '</button></div><button class="weg" data-a="codeWeg" data-id="' + e(x.id) + '" aria-label="Passwort löschen">' + I.muell + '</button></div>').join('') + '</div>' : '<p class="leise">Passwort vom Bildschirm abfotografieren oder eintippen. Beim nächsten Mal steht es groß auf dem Handy.</p>') +
    '<button class="knopf" style="margin-top:12px" data-a="codeNeu">' + I.foto + 'Passwort sichern</button></div>';
  h += '<div class="block"><h2>Cheats</h2>' + (c.length ? '<p class="leise mini">Antippen für die große Ansicht.</p>' + c.map((x, i) => '<button class="cheat" data-a="cheatGross" data-i="' + i + '"><b>' + e(x.w) + '</b><small>' + e(x.wo) + '</small>' + (x.k ? tasten(x.k, g.p) : '<span class="tippen">' + e(x.t) + '</span>') + '</button>').join('') : '<p class="leise">Für dieses Spiel sind keine geprüften Cheats hinterlegt. Über die Links unten findest du welche und kannst sie oben bei deinen Passwörtern sichern.</p>') + '</div>';
  h += '<div class="block"><h2>Highscores</h2>' + (rek.length ? rekordListe(rek) : '<p class="leise">Noch kein Highscore eingetragen.</p>') + '<button class="knopf" style="margin-top:12px" data-a="rekordNeu">Highscore eintragen</button></div>';
  h += '<div class="block"><h2>Ich hänge fest</h2><div class="links">' + [[Q('Komplettlösung'), 'Komplettlösung suchen'], [Q('map'), 'Karten suchen'], [Q('cheats'), 'Weitere Cheats suchen'], ['https://strategywiki.org/w/index.php?search=' + q, 'Bei StrategyWiki nachsehen (englisch)'], ['https://www.youtube.com/results?search_query=' + q + '+' + encodeURIComponent(plat(g.p)) + '+longplay', 'Longplay auf YouTube']].map(x => '<a class="knopf" target="_blank" rel="noopener noreferrer" href="' + x[0] + '">' + x[1] + '</a>').join('') + '</div></div>';
  h += '<div class="block"><h3>Für den Zockerabend</h3><p class="leise">' + (w ? besetzung(g) + ', ca. ' + w.min + ' Minuten pro Runde.' : 'Dieses Spiel wird bisher nicht ausgelost.') + '</p><button class="textknopf" data-a="regel">' + (w ? 'Anpassen' : 'In die Auslosung aufnehmen') + '</button></div>';
  return h + '</main>';
}

// ── Seite: Rekorde ──
const rekorde = () => Object.keys(D).filter(k => k.startsWith('rekord_')).map(k => Object.assign({ id: k }, D[k])).sort((a, b) => b.wert - a.wert);
const rekordListe = r => '<div>' + r.map((x, i) => '<div class="eintrag">' + '<div><b>' + (i === 0 ? 'Rekord: ' : '') + zahl(x.wert) + '</b><small>' + e(x.wer) + ', ' + datum(x.at) + '</small>' + (x.foto ? '<button class="textknopf" style="min-height:36px;padding:4px 0" data-a="fotoZeigen" data-f="' + e(x.foto) + '">Beweisfoto</button>' : '') + '</div><button class="weg" data-a="rekordWeg" data-id="' + e(x.id) + '" aria-label="Highscore löschen">' + I.muell + '</button></div>').join('') + '</div>';
function rekordSeite() {
  const ab = Object.keys(D).filter(k => k.startsWith('abend_')).map(k => D[k]).sort((a, b) => b.start - a.start), t = {};
  ab.forEach(a => { for (const i in a.punkte) { t[i] = t[i] || { id: i, pkt: 0, siege: 0, ab: 0 }; t[i].pkt += a.punkte[i]; t[i].siege += (a.siege || {})[i] || 0; t[i].ab++; } });
  const l = Object.values(t).filter(x => leute().some(p => p.id === x.id)).sort((a, b) => b.pkt - a.pkt), g = {}; rekorde().forEach(r => (g[r.p + '::' + r.n] = g[r.p + '::' + r.n] || []).push(r));
  return '<div class="spielkopf"><div style="display:block"><div class="kopfzeile" style="padding:10px 0"><span class="logo">COUCH</span><a href="../">Zu COLLECT</a></div><h1>Ruhm und Ehre</h1></div></div><main class="inhalt">' +
    '<div class="block"><h2>Ewige Bestenliste</h2>' + (l.length ? rangliste(l, x => siegText(x.siege) + ' an ' + x.ab + (x.ab === 1 ? ' Abend' : ' Abenden')) : '<p class="leise">Beendet einen Zockerabend, dann zählen seine Punkte hier mit.</p>') + '</div>' +
    '<div class="block"><h2>Highscores</h2>' + (Object.keys(g).length ? Object.keys(g).map(k => '<h3 style="margin-top:16px">' + e(g[k][0].n) + ' <span class="leise" style="font-size:17px">' + e(plat(g[k][0].p)) + '</span></h3>' + rekordListe(g[k].slice(0, 5))).join('') : '<p class="leise">Öffne ein Spiel im Begleiter und trag dort den ersten Highscore ein.</p>') + '</div>' +
    (ab.length ? '<div class="block"><h2>Vergangene Abende</h2><div>' + ab.slice(0, 20).map(a => '<div class="eintrag"><div><b>' + datum(a.start) + '</b><small>' + (a.sieger ? 'Gewonnen: ' + e(person(a.sieger).name) + '. ' : 'Unentschieden. ') + a.spiele.slice(0, 5).map(e).join(', ') + '</small></div></div>').join('') + '</div></div>' : '') +
    '<button class="textknopf" data-a="abmelden">Abmelden (' + e(ich) + ')</button></main>';
}

// ── Anzeige ──
function zeige() {
  if (!uid) return;
  if (!geladen) return;
  $('#app').innerHTML = (spiel ? spielSeite(spiel) : seite === 'abend' ? abendSeite() : seite === 'begleiter' ? begleiterSeite() : rekordSeite()) +
    '<nav class="unten" aria-label="Bereiche">' + [['abend', I.sofa, 'Zockerabend'], ['begleiter', I.pad, 'Begleiter'], ['rekorde', I.pokal, 'Rekorde']].map(x => '<button data-a="seite" data-v="' + x[0] + '"' + (seite === x[0] ? ' aria-current="page"' : '') + '>' + x[1] + x[2] + '</button>').join('') + '</nav>';
  neuerPlatz = '';
}
let letzterFokus = null;
function blatt(h) { const offen = !$('#sheet').hidden; if (!offen) letzterFokus = document.activeElement; $('#sheet').innerHTML = '<div role="dialog" aria-modal="true"' + (offen ? ' style="animation:none"' : '') + '>' + '<button class="zu" data-a="zu" aria-label="Schließen">' + I.zu + '</button>' + h + '</div>'; $('#sheet').hidden = false; document.body.style.overflow = 'hidden'; }
function zu() { $('#sheet').hidden = true; $('#gross').hidden = true; $('#sheet').innerHTML = $('#gross').innerHTML = ''; document.body.style.overflow = ''; if (letzterFokus && letzterFokus.isConnected) letzterFokus.focus({ preventScroll: true }); }
function gross(t, u, inhalt) { letzterFokus = document.activeElement; $('#gross').innerHTML = '<button class="zu" data-a="zu" aria-label="Schließen">' + I.zu + '</button><h2>' + e(t) + '</h2>' + (u ? '<p>' + e(u) + '</p>' : '') + '<div class="mitte">' + inhalt + '</div>'; $('#gross').hidden = false; document.body.style.overflow = 'hidden'; }
let wach = null; async function wachBleiben(an) { try { if (an && !wach && navigator.wakeLock) { wach = await navigator.wakeLock.request('screen'); wach.addEventListener('release', () => wach = null); } else if (!an && wach) await wach.release(); } catch (x) {} }
document.addEventListener('visibilitychange', () => { if (!document.hidden && spiel) wachBleiben(true); });

// Handy-Zurück-Taste: erst Fenster schließen, dann Spiel verlassen
function oeffne(g) { spiel = g; const a = akte(g); if (D[akteId(g)]) { a.at = Date.now(); sichern(akteId(g), a); } seite = 'begleiter'; history.pushState({ s: 1 }, ''); zeige(); scrollTo(0, 0); wachBleiben(true); }
window.addEventListener('popstate', () => { if (!$('#sheet').hidden || !$('#gross').hidden) { zu(); if (spiel) history.pushState({ s: 1 }, ''); } else if (spiel) { spiel = null; wachBleiben(false); zeige(); } });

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

// ── Zuschauen per Link ──
function schnappschuss(ende) {
  const a = abend(), t = tabelle(a.runden, a.da), ids = new Set(a.da.concat(t.map(x => x.id)));
  return { owner: uid, kind: 'couch', name: ich, updated: new Date().toISOString(), ende: !!ende, da: a.da,
    leute: [...ids].map(i => { const p = person(i), x = t.find(y => y.id === i) || { pkt: 0, siege: 0 }; return { id: i, name: p.name, farbe: p.farbe, look: p.look, pkt: x.pkt, siege: x.siege }; }),
    jetzt: a.jetzt ? { n: a.jetzt.n, plat: plat(a.jetzt.p), mission: a.jetzt.mission || '', cover: cover(a.jetzt) } : null, runden: a.runden.slice(-12).map(r => ({ n: r.n, zus: !!r.zus, sieger: r.rang[0] || '' })), turnier: a.turnier || null };
}
function teile(ende) { const a = abend(); if (a.share) db.collection('shares').doc(a.share).set(JSON.parse(JSON.stringify(schnappschuss(ende)))).catch(x => console.warn(x)); }
async function einladen() {
  const a = JSON.parse(JSON.stringify(abend())); if (!a.share) { a.share = neuId(16); a.start = a.start || Date.now(); a.id = a.id || neuId(); }
  blatt('<h2>Handys dazuholen</h2><p class="leise" style="margin-top:6px">Code mit der Kamera scannen. Alle sehen live Spiel, Stand und Turnierbaum. Eintragen kannst nur du.</p><div class="qr" id="qr"></div><button class="knopf" data-a="linkKopieren">Link kopieren</button>');
  try {
    D.abend = a; await db.collection('shares').doc(a.share).set(JSON.parse(JSON.stringify(schnappschuss()))); sichern('abend', a);
    if (!window.qrcode) await new Promise((ok, nein) => { const s = document.createElement('script'); s.src = 'qrcode.js'; s.onload = ok; s.onerror = nein; document.head.append(s); });
    const q = qrcode(0, 'M'); q.addData(gastLink(a.share)); q.make(); const z = $('#qr'); if (z) z.innerHTML = q.createSvgTag({ cellSize: 4, margin: 0, scalable: true });
  } catch (x) { a.share = ''; D.abend = a; const z = $('#qr'); if (z) z.outerHTML = '<p style="margin:16px 0">Der Link konnte nicht erstellt werden. Prüf die Verbindung und versuch es noch mal.</p>'; }
}
const gastLink = id => location.origin + location.pathname.replace(/[^/]*$/, '') + '?g=' + id;

// ── Fenster ──
function personBlatt(p) {
  const neu = !p.id, frei = leute().filter(x => !abend().da.includes(x.id));
  blatt('<h2>' + (neu ? 'Wer setzt sich dazu?' : e(p.name)) + '</h2>' + (neu && frei.length ? '<div class="wahl" style="margin-top:12px">' + frei.map(x => '<button data-a="setzen" data-id="' + e(x.id) + '">' + e(x.name) + '</button>').join('') + '</div>' : '') +
    '<form data-f="person" data-id="' + e(p.id || '') + '"><label for="pn">' + (neu ? 'Neuer Name' : 'Name') + '</label><input class="feld" id="pn" maxlength="14" autocomplete="off" value="' + e(p.name || '') + '" required>' +
    '<label>Shirt</label><div class="farben">' + FARBEN.map(f => '<button type="button" data-a="farbe" data-v="' + f + '" style="background:' + f + '" aria-label="Farbe ' + (FARBEN.indexOf(f) + 1) + '" aria-pressed="' + (f === p.farbe) + '"></button>').join('') + '</div>' +
    '<label>Hinterkopf</label><div class="farben" id="looks">' + LOOKS.map((l, i) => '<button type="button" data-a="look" data-v="' + i + '" style="padding:0;overflow:hidden" aria-label="Frisur ' + (i + 1) + '" aria-pressed="' + (i === p.look) + '">' + figur({ look: i, farbe: p.farbe }, true) + '</button>').join('') + '</div>' +
    '<button class="knopf haupt" style="margin-top:20px">' + (neu ? 'Hinsetzen' : 'Speichern') + '</button></form>' + (neu ? '' : '<button class="knopf" data-a="aufstehen" data-id="' + e(p.id) + '">Geht nach Hause</button><button class="textknopf" data-a="personWeg" data-id="' + e(p.id) + '">Ganz aus COUCH löschen</button>'));
}
let reihe = [];
function ergebnisBlatt() {
  const a = abend(), w = wissen(a.jetzt), zus = w && w.m === 'koop', P = punkteFuer({ rang: reihe, n_: a.da.length });
  blatt('<h2>' + (reihe.length ? (reihe.length < a.da.length ? 'Und danach?' : 'Stimmt das so?') : 'Wer hat gewonnen?') + '</h2><p class="leise" style="margin-top:5px">Der Reihe nach antippen. Nur der erste Platz ist Pflicht.</p><div class="reihen">' +
    a.da.map(i => { const x = reihe.indexOf(i), p = person(i); return '<button data-a="reihen" data-id="' + e(i) + '" class="' + (x >= 0 ? 'an' : '') + '">' + rund(p) + '<span>' + e(p.name) + '</span>' + (x >= 0 ? '<span class="pl">' + (x + 1) + '. Platz' + (P[i] ? ', +' + P[i] : '') + '</span>' : '') + '</button>'; }).join('') + '</div>' +
    '<button class="knopf haupt" data-a="reiheFertig"' + (reihe.length ? '' : ' disabled') + '>Eintragen</button>' + (zus || !w ? '<button class="knopf" data-a="gemeinsam">Gemeinsam geschafft, 2 Punkte für alle</button>' : '') + '<button class="textknopf" data-a="niemand">Nicht werten</button>');
}
function rundeDazu(a, r) { r.punkte = punkteFuer(r); delete r.n_; r.at = Date.now(); a.runden.push(r); a.jetzt = null; a.turnier = null; setzeAbend(a); }
const kopie = () => JSON.parse(JSON.stringify(abend()));
let frageJa = null; function frage(t, u, ja, f) { frageJa = f; blatt('<h2>' + e(t) + '</h2><p class="leise" style="margin:8px 0 6px">' + e(u) + '</p><button class="knopf haupt" data-a="ja">' + e(ja) + '</button><button class="knopf" data-a="zu">Abbrechen</button>'); }
const finde = k => HABEN.find(g => key(g) === k) || (() => { const i = k.indexOf('::'); return { p: k.slice(0, i), n: k.slice(i + 2) }; })();
let auswahl = '';
function auswahlListe() { const q = norm(auswahl).split(' ').filter(Boolean); const l = HABEN.filter(g => q.every(w => norm(g.n + ' ' + plat(g.p)).includes(w))).sort((a, b) => !!wissen(b) - !!wissen(a)).slice(0, 24); return l.length ? '<div class="regal">' + l.map(g => kachel(g).replace('data-a="oeffnen"', 'data-a="nimm"')).join('') + '</div>' : '<p class="leise">Kein Spiel gefunden.</p>'; }

const A = {
  zu, ja() { const f = frageJa; zu(); if (f) f(); },
  seite(b) { if (spiel) { spiel = null; wachBleiben(false); history.back(); } seite = b.dataset.v; zeige(); scrollTo(0, 0); },
  neuePerson() { const n = leute().length; personBlatt({ farbe: FARBEN[n % FARBEN.length], look: n % LOOKS.length }); },
  platz(b) { personBlatt(person(b.dataset.id)); },
  setzen(b) { const a = kopie(); if (!a.da.includes(b.dataset.id) && a.da.length < 8) a.da.push(b.dataset.id); neuerPlatz = b.dataset.id; setzeAbend(a); zu(); zeige(); },
  farbe(b) { b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); $('#looks').querySelectorAll('button').forEach((x, i) => x.innerHTML = figur({ look: i, farbe: b.dataset.v }, true)); },
  look(b) { b.parentNode.querySelectorAll('button').forEach(x => x.setAttribute('aria-pressed', x === b)); },
  aufstehen(b) { const a = kopie(); if (a.turnier) return toast('Erst das Turnier beenden.'); a.da = a.da.filter(i => i !== b.dataset.id); setzeAbend(a); zu(); zeige(); },
  personWeg(b) { const i = b.dataset.id; if (abend().turnier) return toast('Erst das Turnier beenden.'); frage(person(i).name + ' löschen?', 'Die Punkte in der ewigen Bestenliste verschwinden damit auch.', 'Löschen', () => { const a = kopie(); a.da = a.da.filter(x => x !== i); sichern('leute', { liste: leute().filter(x => x.id !== i) }); setzeAbend(a); zeige(); }); },
  zeit(b) { wahl.min = +b.dataset.v; merkWahl(); zeige(); }, wechsel() { wahl.wechsel = !wahl.wechsel; merkWahl(); zeige(); },
  konsole(b) { const x = b.parentNode.scrollLeft; wahl.p = b.dataset.v; merkWahl(); zeige(); const l = $('.leiste'); if (l) l.scrollLeft = x; },
  wuerfeln, selbst() { auswahl = ''; blatt('<h2>Spiel aussuchen</h2><label class="suche" style="margin:14px 0">' + I.lupe + '<input id="auswahl" type="search" placeholder="Spiel suchen" autocomplete="off" aria-label="Spiel suchen"></label><div id="auswahlListe">' + auswahlListe() + '</div>'); },
  nimm(b) { const g = finde(b.dataset.k), a = kopie(); a.start = a.start || Date.now(); a.id = a.id || neuId(); a.jetzt = { p: g.p, n: g.n, mission: wissen(g) ? missionFuer(g) : '' }; setzeAbend(a); zu(); zeige(); scrollTo(0, 0); },
  keinSpiel() { const a = kopie(); a.jetzt = null; setzeAbend(a); zeige(); },
  ergebnis() { reihe = []; if (abend().da.length === 1) return toast('Allein gewinnt man immer. Setz noch jemanden dazu.'); ergebnisBlatt(); },
  reihen(b) { const i = b.dataset.id, x = reihe.indexOf(i); if (x >= 0) reihe.splice(x, 1); else reihe.push(i); if (reihe.length === abend().da.length - 1 && x < 0) reihe.push(abend().da.find(y => !reihe.includes(y))); ergebnisBlatt(); },
  reiheFertig() { const a = kopie(), g = a.jetzt; if (!g || !reihe.length) return; const s = person(reihe[0]).name; rundeDazu(a, { p: g.p, n: g.n, rang: reihe.slice(), n_: a.da.length }); zu(); zeige(); scrollTo({ top: 0 }); toast('Punkte für ' + s + ' eingetragen'); },
  gemeinsam() { const a = kopie(), g = a.jetzt; rundeDazu(a, { p: g.p, n: g.n, rang: a.da.slice(), zus: true }); zu(); zeige(); toast('2 Punkte für alle eingetragen'); },
  niemand() { zu(); A.keinSpiel(); },
  rundeWeg() { const r = abend().runden.slice(-1)[0]; if (r) frage('Letzte Runde löschen?', r.n + ' zählt dann nicht mehr.', 'Runde löschen', () => { const a = kopie(); a.runden.pop(); setzeAbend(a); zeige(); }); },
  turnierNeu() { const a = kopie(); if (a.da.length < 3) return; a.turnier = turnierBau(a.da, a.jetzt); setzeAbend(a); zeige(); scrollTo(0, 0); },
  duell(b) { const a = kopie(), x = a.turnier.runden[+b.dataset.r].d[+b.dataset.i]; if (!x.a || !x.b) return; x.w = x.w === x[b.dataset.f] ? '' : x[b.dataset.f]; rueckt(a.turnier); setzeAbend(a); const s = ($('.baum') || {}).scrollLeft; zeige(); if ($('.baum')) $('.baum').scrollLeft = s; },
  turnierFertig() { const a = kopie(), t = a.turnier, s = turnierSieger(t), f = t.runden[t.runden.length - 1].d[0]; rundeDazu(a, { p: t.p, n: t.n, turnier: true, rang: [s, f.a === s ? f.b : f.a], n_: a.da.length }); zeige(); scrollTo(0, 0); toast('Punkte für ' + person(s).name + ' eingetragen'); },
  turnierWeg() { frage('Turnier abbrechen?', 'Die bisherigen Duelle gehen verloren.', 'Turnier abbrechen', () => { const a = kopie(); a.turnier = null; setzeAbend(a); zeige(); }); },
  einladen, async linkKopieren() { try { await navigator.clipboard.writeText(gastLink(abend().share)); toast('Link kopiert'); } catch (x) { prompt('Link zum Kopieren:', gastLink(abend().share)); } },
  ende() {
    const a = abend(), t = tabelle(a.runden, a.da), s = fuehrt(t);
    if (!a.runden.length) return frage('Couch räumen?', 'Es ist noch keine Runde eingetragen, deshalb wird nichts gespeichert.', 'Couch räumen', () => A.abschluss());
    blatt('<div class="siegerbild">' + (s ? figur(person(s)) : I.pokal) + '<h2>' + (s ? e(person(s).name) + ' gewinnt den Abend' : 'Unentschieden') + '</h2></div>' + rangliste(t) + '<button class="knopf haupt" data-a="abschluss">Abend speichern und beenden</button><button class="knopf" data-a="zu">Eine Runde geht noch</button>');
  },
  abschluss() {
    const a = abend(), t = tabelle(a.runden, a.da);
    if (a.runden.length) { const p = {}, s = {}; t.forEach(x => { p[x.id] = x.pkt; s[x.id] = x.siege; }); sichern('abend_' + (a.id || neuId()), { start: a.start || Date.now(), ende: Date.now(), punkte: p, siege: s, sieger: fuehrt(t), spiele: [...new Set(a.runden.map(r => r.n))] }); }
    teile(true); sichern('abend', { id: '', start: 0, da: [], runden: [], turnier: null, jetzt: null, share: '' }); zu(); seite = a.runden.length ? 'rekorde' : 'abend'; zeige(); scrollTo(0, 0);
  },
  filter(b) { const x = b.parentNode.scrollLeft; filterP = b.dataset.v; mehr = 60; zeige(); $('.leiste').scrollLeft = x; }, mehr() { mehr += 60; $('#regal').innerHTML = regal(); },
  oeffnen(b) { oeffne(finde(b.dataset.k)); }, zurueck() { history.back(); },
  standNeu() { fotoDaten = ''; blatt('<h2>Wo bist du gerade?</h2><form data-f="stand"><label for="st">Notiz</label><textarea class="feld" id="st" maxlength="1500" placeholder="Level 21, vor dem Höhleneingang. Erst noch Heiltränke kaufen."></textarea>' + fotoFeld('Foto vom Bildschirm') + '<button class="knopf haupt" style="margin-top:16px">Speichern</button></form>'); $('#st').focus(); },
  codeNeu() { fotoDaten = ''; blatt('<h2>Passwort sichern</h2><form data-f="code">' + fotoFeld('Bildschirm abfotografieren') + '<label for="cw">Wofür ist es?</label><input class="feld" id="cw" maxlength="60" autocomplete="off" placeholder="Level 5 mit allen Waffen"><label for="ct">Oder eintippen</label><input class="feld" id="ct" maxlength="300" autocomplete="off" autocapitalize="characters" spellcheck="false"><button class="knopf haupt" style="margin-top:16px">Speichern</button></form>'); },
  standWeg(b) { const g = spiel, i = +b.dataset.i; frage('Eintrag löschen?', 'Das lässt sich nicht rückgängig machen.', 'Löschen', () => { const a = akte(g), x = a.stand.splice(i, 1)[0]; if (x && x.foto) fotos().doc(x.foto).delete().catch(fehler); sichern(akteId(g), a); zeige(); }); },
  codeWeg(b) { const g = spiel, i = b.dataset.id; frage('Passwort löschen?', 'Das lässt sich nicht rückgängig machen.', 'Löschen', () => { const a = akte(g), x = a.codes.find(y => y.id === i); a.codes = a.codes.filter(y => y.id !== i); if (x && x.foto) fotos().doc(x.foto).delete().catch(fehler); sichern(akteId(g), a); zeige(); }); },
  codeGross(b) { const x = akte(spiel).codes.find(y => y.id === b.dataset.id); if (x.foto) fotoZeigen(x.foto, x.w || spiel.n); else gross(x.w || spiel.n, '', '<span class="tippen">' + e(x.t) + '</span>'); },
  cheatGross(b) { const x = cheatsFuer(spiel)[+b.dataset.i]; gross(x.w, x.wo, x.k ? tasten(x.k, spiel.p) : '<span class="tippen">' + e(x.t) + '</span>'); },
  fotoZeigen(b) { fotoZeigen(b.dataset.f, spiel ? spiel.n : 'Beweisfoto'); },
  rekordNeu() { fotoDaten = ''; const l = leute(); blatt('<h2>Highscore eintragen</h2><form data-f="rekord"><label for="rw">Punkte</label><input class="feld" id="rw" inputmode="numeric" autocomplete="off" required><label for="rn">Wer war das?</label><input class="feld" id="rn" maxlength="14" list="namen" autocomplete="off" required value="' + e(l.length === 1 ? l[0].name : '') + '"><datalist id="namen">' + l.map(p => '<option value="' + e(p.name) + '">').join('') + '</datalist>' + fotoFeld('Beweisfoto') + '<button class="knopf haupt" style="margin-top:16px">Eintragen</button></form>'); },
  rekordWeg(b) { const i = b.dataset.id; frage('Highscore löschen?', 'Auch das Beweisfoto wird gelöscht.', 'Löschen', () => { const f = D[i] && D[i].foto; if (f) fotos().doc(f).delete().catch(fehler); loeschen(i); zeige(); }); },
  regel() { const w = wissen(spiel) || { m: 'vs', max: 2, min: 10 }, o = (v, t, s) => '<option value="' + v + '"' + (v == s ? ' selected' : '') + '>' + t + '</option>'; blatt('<h2>Für den Zockerabend</h2><form data-f="regel"><label for="gm">Wie spielt man es?</label><select class="feld" id="gm">' + o('vs', 'Gegeneinander', w.m) + o('koop', 'Zusammen', w.m) + o('reihum', 'Einer spielt, dann abwechseln', w.m) + '</select><label for="gx">Wie viele gleichzeitig?</label><select class="feld" id="gx">' + [2, 3, 4, 8].map(n => o(n, n === 8 ? 'Bis zu 8' : n, w.max)).join('') + '</select><label for="gt">Wie lange dauert eine Runde?</label><select class="feld" id="gt">' + [5, 10, 15, 20, 30, 40].map(n => o(n, n + ' Minuten', w.min)).join('') + '</select><button class="knopf haupt" style="margin-top:18px">Speichern</button></form>'); },
  abmelden() { frage('Abmelden?', 'Du wirst auch in COLLECT abgemeldet.', 'Abmelden', () => auth.signOut()); }
};
const F = {
  person(f) {
    const name = $('#pn').value.trim(); if (!name) return; const farbe = f.querySelector('[data-a="farbe"][aria-pressed="true"]').dataset.v, look = +f.querySelector('[data-a="look"][aria-pressed="true"]').dataset.v, l = leute().slice(); let id = f.dataset.id;
    if (l.some(x => x.id !== id && x.name.toLowerCase() === name.toLowerCase())) return toast(name + ' gibt es schon. Nimm einen anderen Namen.');
    if (id) l[l.findIndex(x => x.id === id)] = { id, name, farbe, look }; else { id = neuId(); l.push({ id, name, farbe, look }); }
    const a = kopie(); if (!a.da.includes(id)) { a.da.push(id); neuerPlatz = id; } sichern('leute', { liste: l }); setzeAbend(a); zu(); zeige();
  },
  stand() { const t = $('#st').value.trim(); if (!t && !fotoDaten) return toast('Schreib etwas oder mach ein Foto.'); const a = akte(spiel); a.stand.unshift({ t, at: Date.now(), foto: fotoSichern() }); a.at = Date.now(); sichern(akteId(spiel), a); zu(); zeige(); toast('Stand gespeichert'); },
  code() { const t = $('#ct').value.trim(), w = $('#cw').value.trim(); if (!t && !fotoDaten) return toast('Mach ein Foto oder tipp das Passwort ein.'); const a = akte(spiel); a.codes.unshift({ id: neuId(), w, t, foto: fotoSichern(), at: Date.now() }); a.at = Date.now(); sichern(akteId(spiel), a); zu(); zeige(); toast('Passwort gespeichert'); },
  rekord() { const z = $('#rw').value.replace(/[.\s']/g, ''), wer = $('#rn').value.trim(); if (!/^\d{1,15}$/.test(z)) return toast('Bitte nur Ziffern eingeben.'); if (!wer) return; sichern('rekord_' + neuId(), { p: spiel.p, n: spiel.n, wert: +z, wer, at: Date.now(), foto: fotoSichern() }); zu(); zeige(); toast('Highscore eingetragen'); },
  regel() { const r = Object.assign({}, D.zusatz && D.zusatz.regeln); r[hash(key(spiel))] = { m: $('#gm').value, max: +$('#gx').value, min: +$('#gt').value }; sichern('zusatz', { regeln: r }); zu(); zeige(); toast('Gespeichert'); },
  async login(f) {
    const n = $('#ln').value.trim().toLowerCase(), k = f.querySelector('button'); $('#lf').textContent = ''; k.disabled = true;
    try { await auth.signInWithEmailAndPassword(n + '@collect-app.internal', $('#lp').value); } catch (x) { k.disabled = false; $('#lf').textContent = x.code === 'auth/network-request-failed' ? 'Keine Verbindung. Versuch es gleich noch mal.' : x.code === 'auth/too-many-requests' ? 'Zu viele Versuche. Warte ein paar Minuten.' : 'Benutzername oder Passwort stimmt nicht.'; }
  }
};
document.addEventListener('click', ev => { if (ev.target.id === 'sheet') return zu(); const b = ev.target.closest('[data-a]'); if (b && !b.disabled && Object.hasOwn(A, b.dataset.a)) A[b.dataset.a](b); });
document.addEventListener('submit', ev => { ev.preventDefault(); const f = ev.target; if (Object.hasOwn(F, f.dataset.f)) F[f.dataset.f](f); });
document.addEventListener('keydown', ev => { if (ev.key === 'Escape' && (!$('#sheet').hidden || !$('#gross').hidden)) zu(); });
document.addEventListener('input', ev => { if (ev.target.id === 'suche') { suche = ev.target.value; mehr = 60; $('#regal').innerHTML = regal(); } else if (ev.target.id === 'auswahl') { auswahl = ev.target.value; $('#auswahlListe').innerHTML = auswahlListe(); } });
document.addEventListener('change', async ev => { if (ev.target.id !== 'foto' || !ev.target.files[0]) return; $('#fotoText').textContent = 'Foto wird verkleinert …'; try { fotoDaten = await fotoLesen(ev.target.files[0]); const v = $('#vorschau'); if (v) { v.src = fotoDaten; v.hidden = false; $('#fotoText').textContent = 'Anderes Foto'; } } catch (x) { if ($('#fotoText')) $('#fotoText').textContent = 'Foto nicht lesbar, anderes wählen'; } });

// ── Start ──
const ladeCover = () => fetch('../covers.json').then(r => r.json()).then(j => { COVERS = j.covers || {}; }).catch(() => {});
function loginSeite() {
  $('#app').innerHTML = zimmer(tvText('Wer bist du?', 'Melde dich mit deinem COLLECT-Konto an.'), [], true) + '<form class="login" data-f="login"><label for="ln">Benutzername</label><input class="feld" id="ln" autocomplete="username" autocapitalize="none" required><label for="lp">Passwort</label><input class="feld" id="lp" type="password" autocomplete="current-password" required><p class="fehler" id="lf" role="alert"></p><button class="knopf haupt" style="margin-top:14px">Anmelden</button></form>';
}
let abo = [];
function start(u) {
  uid = u.uid; let a = false, b = false; const los = () => { if (a && b) { geladen = true; nurWennRuhig(); } };
  ladeCover().then(() => nurWennRuhig());
  abo.push(db.collection('users').doc(uid).onSnapshot(s => {
    const d = s.data() || {}, h = (d.data && d.data.Haben) || {}; ich = d.displayName || u.email.split('@')[0]; EIGENE = d.covers || {};
    const ord = Object.keys(PLAT), rang = p => { const i = ord.indexOf(p); return i < 0 ? 99 : i; };
    HABEN = Object.keys(h).filter(p => p !== 'Konsole/Parts').sort((x, y) => rang(x) - rang(y)).flatMap(p => (h[p] || []).filter(Boolean).map(n => ({ p, n }))); a = true; los();
  }, x => { $('#app').innerHTML = '<div class="start-load">Deine Sammlung lässt sich gerade nicht laden. Prüf die Verbindung und lade die Seite neu.</div>'; console.warn(x); }));
  abo.push(sammlung().onSnapshot(q => { const n = {}; q.forEach(s => n[s.id] = s.data()); const alt = JSON.stringify(D); D = n; if (!b || alt !== JSON.stringify(D)) { b = true; los(); } }, x => { b = true; los(); fehler(x); }));
}
// Nicht neu zeichnen, während gerade getippt oder gelost wird
function nurWennRuhig() { const f = document.activeElement; if (rollt || (f && f.id === 'suche' && suche)) return; const y = scrollY; zeige(); scrollTo(0, y); }

function gast(id) {
  document.body.classList.add('gast');
  db.collection('shares').doc(id).onSnapshot(s => {
    const d = s.exists && s.data();
    if (!d || d.kind !== 'couch') { $('#app').innerHTML = zimmer(tvText('Kein Signal', 'Diesen Zockerabend gibt es nicht mehr.'), [], true); return; }
    const wer = i => d.leute.find(x => x.id === i) || { name: '', farbe: '#888888', look: 1 }, t = d.leute.slice().sort((a, b) => b.pkt - a.pkt || b.siege - a.siege), da = d.da.map(wer), T = d.turnier, n = T && naechstesDuell(T);
    const bild = d.ende ? tvText(fuehrt(t) ? wer(t[0].id).name + ' gewinnt den Abend' : 'Abend beendet') : T ? (n ? tvText(wer(n.a).name + ' gegen ' + wer(n.b).name, rundenName(T, n.r)) : tvText(wer(turnierSieger(T)).name + ' gewinnt!')) : d.jetzt ? tvCover(/^https?:\/\//.test(d.jetzt.cover || '') ? d.jetzt.cover : '', d.jetzt.n) : tvText('Gleich geht es weiter', 'Das nächste Spiel wird ausgesucht.');
    $('#app').innerHTML = zimmer(bild, da, true, fuehrt(t)) + '<main class="inhalt">' + (d.jetzt && !T && !d.ende ? '<div class="block ergebnis"><h2>' + e(d.jetzt.n) + '</h2><p class="leise">' + e(d.jetzt.plat) + '</p>' + (d.jetzt.mission ? '<div class="mission" style="margin-bottom:0"><b>Hausregel</b>' + e(d.jetzt.mission) + '</div>' : '') + '</div>' : '') +
      (T && !d.ende ? '<div class="block"><h2>' + e(T.n) + '</h2>' + baum(T, wer, true) + '</div>' : '') + '<div class="block"><h2>' + (d.ende ? 'Endstand' : 'Stand heute Abend') + '</h2>' + rangliste(t) + '</div>' +
      (d.runden.length ? '<div class="block"><h2>Bisher gespielt</h2><div>' + d.runden.slice().reverse().map(r => '<div class="eintrag"><div>' + e(r.n) + '<small>' + (r.zus ? 'Gemeinsam geschafft' : 'Gewonnen: ' + e(wer(r.sieger).name)) + '</small></div></div>').join('') + '</div></div>' : '') + '<p class="fussnote">Zuschauer bei ' + e(d.name) + '. Aktualisiert sich von selbst.</p></main>';
  }, () => { $('#app').innerHTML = zimmer(tvText('Kein Signal', 'Prüf deine Verbindung und lade die Seite neu.'), [], true); });
}
const gastId = new URLSearchParams(location.search).get('g');
if (gastId && /^[a-z0-9]{6,40}$/.test(gastId)) gast(gastId);
else auth.onAuthStateChanged(u => { abo.forEach(f => f()); abo = []; uid = null; D = {}; HABEN = []; geladen = false; spiel = null; if (u) start(u); else loginSeite(); });

if ('serviceWorker' in navigator) {
  navigator.serviceWorker.register('sw.js').catch(() => {});
  // COLLECTs Offline-Seite wiederherstellen, falls dessen Service Worker beim ersten Besuch COUCH darunter abgelegt hat
  caches.keys().then(async ks => { const k = ks.find(x => x.startsWith('collect-shell-')); if (!k) return; const c = await caches.open(k), z = new URL('../index.html', location).href, d = await c.match(z); if (d && (await d.text()).includes('<title>COUCH')) { const f = await fetch(z, { cache: 'reload' }); if (f.ok) await c.put(z, f); } }).catch(() => {});
}
