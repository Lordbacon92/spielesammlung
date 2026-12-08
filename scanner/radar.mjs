// COLLECT Ahnungslos-Radar (v2.56)
// Sucht unabhängig von der Brauchen-Liste nach Angeboten von Leuten, die sich mit Retro-Spielen nicht auskennen:
// Dachbodenfunde, Nachlässe, „keine Ahnung was das wert ist“, Tippfehler im Titel, falsche Kategorie, vage Kisten.
// Jedes Angebot bekommt einen Ahnungslos-Score (0–100) plus die Gründe dafür.
import { readFileSync } from 'node:fs';
import { norm, detectPlatforms, titleMatches, parseItem, junkReason, dealId } from './lib.mjs';

export const CAT_ROOT = '1249';            // eBay.de „PC- & Videospiele“ (inkl. Konsolen)
const GAME_CATS = new Set(['1249', '139973', '139971', '54968', '171831', '187']);

// ── Suchaufträge (eBay: max. 100 Zeichen pro Suche) ─────────────────────────
const CLUE_Q = '(dachboden, keller, nachlass, opa, papa, ungetestet, unbekannt, aufräumen)';
export const RADAR_QUERIES = [
  { id: 'nin', q: 'nintendo ' + CLUE_Q, cat: CAT_ROOT },
  { id: 'gb', q: 'gameboy ' + CLUE_Q, cat: CAT_ROOT },
  { id: 'ps', q: 'playstation ' + CLUE_Q, cat: CAT_ROOT },
  { id: 'sega', q: '(sega, atari, commodore) ' + CLUE_Q, cat: CAT_ROOT },
  { id: 'ahnung', q: '(spiele, videospiele, konsole) (keine ahnung, kenne mich nicht aus, kein plan, laie)', cat: CAT_ROOT },
  { id: 'kiste', q: '(alte, uralte) (videospiele, konsolenspiele, spiele) (kiste, karton, sammlung, paket)', cat: CAT_ROOT },
  { id: 'konsole', q: 'konsole mit spielen (alt, alte, dachboden, keller, kinderzimmer)', cat: CAT_ROOT },
  { id: 'aufl', q: '(nintendo, sega, gameboy) (kinderzimmer, flohmarkt, haushaltsauflösung, wohnungsauflösung)', cat: CAT_ROOT },
  // Tippfehler: ohne Kategorie, weil solche Verkäufer oft auch falsch einsortieren
  { id: 't-nin', q: '(nintento, nintedo, nitendo, nientendo, nindendo, nintendu, nintnedo, ninetndo)', cat: null },
  { id: 't-ps', q: '(playstaion, playstatin, plastation, playstaition, plasytation, palystation)', cat: null },
  { id: 't-gb', q: '(gamboy, gameboi, gaemboy, gambeboy, gameboj, gamebay, gamboi)', cat: null },
  { id: 't-misc', q: '(super nintedo, segga, sega mega drife, gamecub, gamecupe, atary, comodore)', cat: null },
  { id: 'pickup', q: '(nintendo, sega, playstation, gameboy, atari, konsole, videospiele)', cat: CAT_ROOT, pickup: true }
];

// ── Erkennung ───────────────────────────────────────────────────────────────
const TYPOS = [
  [/\b(nintento|nintedo|nitendo|nientendo|nindendo|nintendu|nintnedo|ninetndo|nintedno|nintndo|nintend)\b/, 'nintendo'],
  [/\b(playstaion|playstatin|plastation|playstaition|plasytation|palystation|playstaton|playstatoin|plystation|playsation)\b/, 'playstation'],
  [/\b(gamboy|gameboi|gaemboy|gambeboy|gameboj|gamebay|gamboi|gameboey)\b/, 'gameboy'],
  [/\b(segga|sgea)\b/, 'sega'],
  [/\b(mega drife|megadrife)\b/, 'mega drive'],
  [/\b(gamecub|gamecupe|gamekube|game qube)\b/, 'gamecube'],
  [/\b(atary|atarie)\b/, 'atari'],
  [/\b(comodore|commodor)\b/, 'commodore'],
  [/\b(saturm)\b/, 'saturn']
];
// Text ist schon normalisiert (klein, ohne Umlaute)
const CLUES = [
  [/\b(keine ahnung|kenne mich (damit |da |hier )?nicht aus|kein plan|bin laie|als laie|nicht mein gebiet|keine kenntnisse|weiss nicht (was|ob|wie)|wert unbekannt|was das wert ist)\b/, 'Keine Ahnung', 22],
  [/\b(dachboden\w*|speicherfund|kellerfund|aus dem keller|im keller gefunden|vom speicher)\b/, 'Dachbodenfund', 15],
  [/\b(opa|oma|papa|vater|onkel|nachlass|verstorben\w*|geerbt|erbe)\b/, 'Familie / Nachlass', 12],
  [/\b(haushaltsaufl\w*|wohnungsaufl\w*|entrumpel\w*|aufraum\w*|ausmisten|flohmarkt|kinderzimmer|sohn|tochter|meiner kinder)\b/, 'Ausmisten', 8],
  [/\b(ungetestet|nicht getestet|nicht gepruft|nicht geprueft|ohne gewahr|kann nicht testen|konnte nicht testen|unbekannt)\b/, 'Ungetestet', 8],
  [/\b(kiste|karton|sack|sammelsurium|wuhlkiste|krabbelkiste|gemischt|diverse|verschiedene|bunt gemischt)\b/, 'Gemischte Kiste', 7],
  [/\b(uralt|uralte|alte spiele|alte konsole|alte videospiele|80er|90er)\b/, 'Vage beschrieben', 6]
];
const PRO = [
  [/\b(rar|rare|selten|raritat|raritaet|sammlerstuck|sammlerstueck|sammlerwert|wertanlage|wertvoll|pricecharting|graded|wata|vga|ukv|hidden gem)\b/, 'Kennt den Wert', -22],
  [/\b(cib|complete in box|pal version|pal ger|top zustand|neuwertig|sammlung aufgelost von sammler)\b/, 'Sammler-Vokabular', -8]
];
const RADAR_JUNK = /\b(brettspiel\w*|gesellschaftsspiel\w*|kartenspiel\w*|puzzle|holzspiel\w*|ravensburger|schmidt spiele|hasbro|monopoly|playmobil|tiptoi|lego|duplo|kosmos|haba|plusch|pluesch|kuscheltier|buch|bucher|dvd film|blu ray|vinyl|schallplatte|tamagotchi|handy|smartphone|iphone|tablet|ipad|fernseher|tv gerat|kamera|spielteppich|tischkicker|dart)\b/;
const RETRO_WORD = /\b(nintendo|sega|atari|playstation|gameboy|game boy|konsole|konsolen|videospiel\w*|konsolenspiel\w*|commodore|amiga|c64|neo geo|dreamcast|famicom|modul|module|cartridge|joypad|controller)\b/;
// Nur die Marke genannt („Nintendo Spiele“) → alle passenden Retro-Plattformen durchsuchen
const BRANDS = [
  [/\bnintendo\b/, 'Nintendo', ['NES', 'SNES', 'N64', 'GB', 'GBC', 'GBA', 'Gamecube', 'NDS']],
  [/\bsega\b/, 'Sega', ['Megadrive', 'Mastersystem', 'Saturn']],
  [/\bplaystation\b/, 'PlayStation', ['PS1', 'Ps2']]
];
const MODERN = new Set(['PS3', 'PS4', 'PS5', 'Switch', 'Switch2', 'Xbox 360', 'Xbox One']);

export function fixPlatformTypos(nText) {
  let out = nText, typo = null;
  for (const [re, good] of TYPOS) {
    const m = out.match(re);
    if (m) { typo = typo || m[1]; out = out.replace(new RegExp(re.source, 'g'), good); }
  }
  return { text: out, typo };
}

// Marktwerte (lose / CIB) aus rarity-prices.json, nach Plattform gruppiert
let VALUES = null;
export function loadValues(path) {
  if (VALUES) return VALUES;
  VALUES = {};
  try {
    const j = JSON.parse(readFileSync(path || new URL('../rarity-prices.json', import.meta.url), 'utf8'));
    for (const [k, v] of Object.entries(j.prices || {})) {
      const i = k.indexOf('::');
      const p = k.slice(0, i), g = k.slice(i + 2);
      (VALUES[p] = VALUES[p] || []).push([g, v]);
    }
  } catch (e) { /* ohne Datei: nur Signale, keine Wertschätzung */ }
  return VALUES;
}

// Welche bekannten Titel stehen im Text? → [{ platform, game, value }]
export function recognize(text, platforms, values, brauchen) {
  const hits = [];
  const plats = platforms.length ? platforms : [];
  for (const p of plats) {
    const list = (values[p] || []).slice();
    for (const g of (brauchen[p] || [])) if (!list.some(x => x[0] === g)) list.push([g, null]);
    for (const [g, v] of list) {
      const toks = norm(g).split(' ').filter(Boolean);
      if (toks.length < 2 && toks.join('').length < 7) continue;   // „Tennis“, „Combat“ … zu allgemein
      if (titleMatches(text, g)) hits.push({ platform: p, game: g, v });
    }
  }
  // „Donkey Kong Land“ nicht zusätzlich zu „Donkey Kong Land 2“
  const out = [], names = new Set();
  // Brauchen-Treffer zuerst, gleicher Titel auf mehreren Plattformen nur einmal
  hits.sort((a, b) => ((brauchen[b.platform] || []).includes(b.game) ? 1 : 0) - ((brauchen[a.platform] || []).includes(a.game) ? 1 : 0));
  for (const h of hits) {
    if (hits.some(o => o !== h && o.platform === h.platform && o.game.length > h.game.length && norm(o.game).startsWith(norm(h.game)))) continue;
    const k = norm(h.game);
    if (names.has(k)) continue;
    names.add(k); out.push(h);
  }
  return out;
}

// Score 0–100 + Gründe. ctx: { wrongCat, pickupOnly, values, brauchen, now }
export function scoreRadar(p, extraText, ctx) {
  const reasons = [];
  let s = 15;
  const nTitle = norm(p.title);
  const { text: fixedTitle, typo } = fixPlatformTypos(nTitle);
  const nAll = norm(p.title + ' . ' + (extraText || ''));
  const { text: fixedAll } = fixPlatformTypos(nAll);
  if (RADAR_JUNK.test(fixedAll.replace(/\b(nintendo|gameboy) (puzzle|buch)\b/, ''))) return null;
  if (junkReason(p.title, '', { excludeNtsc: false })) return null;
  const plats = [...detectPlatforms(fixedTitle)];
  if (!plats.length && !typo && !RETRO_WORD.test(fixedTitle)) return null;           // wohl kein Videospiel
  if (plats.length && plats.every(x => MODERN.has(x))) return null;                    // Radar ist für Retro
  const retroPlats = plats.filter(x => !MODERN.has(x));

  if (typo) { s += 25; reasons.push('Tippfehler „' + typo + '“'); }
  for (const [re, label, pts] of CLUES) if (re.test(fixedAll)) { s += pts; reasons.push(label); }
  for (const [re, label, pts] of PRO) if (re.test(fixedAll)) { s += pts; reasons.push('− ' + label); }
  if (ctx.wrongCat) { s += 12; reasons.push('Falsche Kategorie'); }
  if (ctx.pickupOnly) { s += 10; reasons.push('Nur Abholung'); }
  if (nTitle.split(' ').length <= 4) { s += 5; reasons.push('Kurzer Titel'); }
  if (p.sellerFb != null) {
    if (p.sellerFb < 20) { s += 10; reasons.push('Neuer Verkäufer'); }
    else if (p.sellerFb < 100) s += 5;
    else if (p.sellerFb > 3000) { s -= 12; reasons.push('− Vielverkäufer'); }
  }
  if (p.type === 'auction') {
    const left = p.endsAt ? (Date.parse(p.endsAt) - ctx.now) / 3600000 : Infinity;
    if (!(left > 0)) return null;
    if (!p.bids && left <= 12) { s += 10; reasons.push('Auktion ohne Gebote'); }
    if (p.price <= 1.5) { s += 4; reasons.push('Start 1 €'); }
  }
  if (p.total <= 25) s += 8; else if (p.total <= 50) s += 4;

  // Inhalt erkennen und grob bewerten
  let brand = null, searchPlats = retroPlats;
  if (!retroPlats.length) for (const [re, label, list] of BRANDS) if (re.test(fixedTitle)) { brand = label; searchPlats = list; break; }
  const hits = recognize(fixedAll, searchPlats, ctx.values, ctx.brauchen);
  const cib = / (ovp|cib|komplett|boxed|mit anleitung|originalverpackung) /.test(' ' + fixedTitle + ' ');
  let est = 0;
  for (const h of hits) if (h.v) est += h.v[cib ? 1 : 0] || h.v[0] || 0;
  const wanted = hits.filter(h => (ctx.brauchen[h.platform] || []).includes(h.game));
  if (wanted.length) { s += 15; reasons.push('Auf deiner Brauchen-Liste'); }
  let ratio = null;
  if (est >= 10) {
    ratio = p.total / est;
    if (ratio <= 0.5) { s += 25; reasons.push('Weit unter Wert'); }
    else if (ratio <= 0.8) { s += 12; reasons.push('Unter Wert'); }
    else if (ratio > 1.5) s -= 15;
  } else if (!hits.length && (retroPlats.length || typo)) { s += 8; reasons.push('Inhalt unklar'); }

  s = Math.max(0, Math.min(100, Math.round(s)));
  return {
    radar: s, reasons, typo: typo || null,
    platform: retroPlats[0] || (hits[0] && hits[0].platform) || 'Konsole/Parts', platforms: retroPlats, brand,
    matched: hits.map(h => h.game), wanted: wanted.map(h => h.game),
    est: est ? Math.round(est) : null, score: ratio ? Math.round(ratio * 100) / 100 : null
  };
}

// Beschreibung nachladen: Händler raus, Signale aus dem Text dazu
export function applyDescription(ev, item, p, ctx) {
  const seller = item && item.seller && item.seller.sellerAccountType ? String(item.seller.sellerAccountType).toUpperCase() : '';
  if (seller === 'BUSINESS') return null;
  const desc = item ? [item.shortDescription, item.description ? String(item.description).replace(/<[^>]+>/g, ' ') : ''].filter(Boolean).join(' . ') : '';
  const again = scoreRadar(p, desc, ctx);
  if (!again) return null;
  if (desc.replace(/\s+/g, ' ').trim().length < 120) { again.radar = Math.min(100, again.radar + 5); again.reasons.push('Kaum Beschreibung'); }
  again.sellerType = seller;
  again.descChecked = true;
  return again;
}

// ── Ein Radar-Durchgang ─────────────────────────────────────────────────────
// Gibt { deals: Map(id → doc), used, cursor, stats } zurück. Doc-IDs beginnen mit „r_“.
export async function runRadar({ ebay, opts, brauchen, existing, cursor = 0, calls = 6, descCalls = 4, now = Date.now(), log = console.log, valuesPath }) {
  const values = loadValues(valuesPath);
  const deals = new Map();
  const stats = { calls: 0, items: 0, hits: 0, desc: 0 };
  const queries = RADAR_QUERIES.filter(q => !q.pickup || opts.zip);
  if (!queries.length || calls <= 0) return { deals, used: 0, cursor, stats };
  const cands = [];
  let used = 0;
  for (let i = 0; i < calls && i < queries.length; i++) {
    const Q = queries[(cursor + i) % queries.length];
    try {
      const items = await ebay.search({
        q: Q.q, sort: 'newlyListed', category: Q.cat, limit: 100, maxPrice: opts.radarMax, extended: true,
        pickup: Q.pickup ? { zip: opts.zip, radius: opts.pickupRadius } : null
      });
      used++; stats.calls++; stats.items += items.length;
      for (const raw of items) {
        const p = parseItem(raw);
        if (!isFinite(p.price) || p.price <= 0 || p.total > opts.radarMax) continue;
        if (p.country && p.country !== 'DE') continue;
        const cats = (raw.categories || []).map(c => String(c.categoryId));
        const pickupOnly = !!Q.pickup && !(raw.shippingOptions || []).length;
        if (Q.pickup) { p.pickup = true; if (pickupOnly) { p.shipping = 0; p.shipKnown = true; p.total = p.price; } }
        const ctx = { wrongCat: cats.length > 0 && !cats.some(c => GAME_CATS.has(c)), pickupOnly, values, brauchen, now };
        const ev = scoreRadar(p, raw.shortDescription || '', ctx);
        if (!ev || ev.radar < opts.radarMin - 10) continue;     // Beschreibung kann noch etwas drauflegen
        cands.push([p, ev, ctx, Q.id]);
      }
    } catch (e) {
      log('  ! Radar ' + Q.id + ': ' + e.message);
      used++;
      if (/Token/.test(e.message)) throw e;
    }
  }
  // Beste zuerst, Beschreibung für die Top-Kandidaten
  cands.sort((a, b) => b[1].radar - a[1].radar);
  let dc = 0;
  const done = new Set();
  for (const [p, ev0, ctx, qid] of cands) {
    const id = 'r_' + dealId(p.itemId);
    if (done.has(id)) continue;
    done.add(id);
    const old = existing.get(id);
    let ev = ev0;
    if (old && old.descChecked) {
      ev = Object.assign({}, ev0, { radar: old.radar, reasons: old.reasons, sellerType: old.sellerType || '', descChecked: true });
    } else if (ebay.getItem && dc < descCalls) {
      try {
        dc++; used++; stats.desc++;
        const it = await ebay.getItem(p.itemId);
        if (!it) continue;
        ev = applyDescription(ev0, it, p, ctx);
        if (!ev) continue;
        if (p.pickup && it.itemLocation && it.itemLocation.city) p.city = it.itemLocation.city;
      } catch (e) { log('  ! Radar-Beschreibung: ' + e.message); }
    }
    if (ev.radar < opts.radarMin) continue;
    stats.hits++;
    deals.set(id, Object.assign({}, p, ev, {
      kind: 'radar', src: qid, game: ev.matched.length ? ev.matched.join(' · ') : 'Inhalt unklar – Fotos checken'
    }));
  }
  return { deals, used, cursor: (cursor + Math.min(calls, queries.length)) % queries.length, stats };
}
