// CLUE – Englisch nach Deutsch, direkt im Browser (Bergamot, MPL 2.0). Das Sprachmodell (22 MB) wird einmal geladen
const Dolm = (() => {
  let T = null;
  // Spielbegriffe vorab ersetzen, sonst wird aus dem Boss ein Chef und aus der Truhe eine Brust
  const VOR = [[/\bboss ?fights?\b/gi, 'Bosskampf'], [/\bboss ?rooms?\b/gi, 'Bossraum'], [/\bmini-?boss(es)?\b/gi, 'Zwischenboss'], [/\bbosses\b/gi, 'Bosse'], [/\bboss\b/gi, 'Boss'], [/\bsites? of (lost )?grace\b/gi, 'Ort der Gnade'], [/\b(the|a|that|this|starting|last|nearby|next) graces?\b/g, '$1 Ort der Gnade'], [/\b(the|a|that|this|starting|last|nearby|next) Graces?\b/g, '$1 Ort der Gnade'], [/\b(the|a|to|next|last|first|nearest|nearby|this|that) bonfires?\b/g, '$1 Leuchtfeuer'],
    [/\b(treasure )?chests\b/gi, 'Truhen'], [/\b(treasure )?chest\b/gi, 'Truhe'], [/\bfog (gate|door|wall)s?\b/gi, 'Nebelwand'], [/\bshortcuts\b/gi, 'Abkürzungen'], [/\bshortcut\b/gi, 'Abkürzung'], [/\b(head|make your way|proceed) (back |over |further |just )?(?=(north|south|east|west|to|up|down|through|into|towards?|left|right|outside|inside)\b)/gi, (m, a, b) => (/[A-Z]/.test(a[0]) ? 'Go ' : 'go ') + (b || '')], [/\bmobs\b/gi, 'enemies'], [/\bmob\b/gi, 'enemy'],
    [/\breload\b(?! (the|your) (weapon|gun))/g, 'load the game again'], [/\bReload\b(?! (the|your) (weapon|gun))/g, 'Load the game again'], [/\bgrab\b/g, 'take'], [/\bGrab\b/g, 'Take'], [/\bloot\b/g, 'collect'], [/\bLoot\b/g, 'Collect'], [/\bdrop down\b/gi, 'jump down'], [/\bNPCs?\b/g, 'NPC'], [/\bside ?quests?\b/gi, 'Nebenquest'], [/\bHP\b/g, 'HP'], [/\blevers\b/gi, 'Hebel']];
  const NACH = [[/\b[Bb]onfir(e|es|s)?\b/g, 'Leuchtfeuer'], [/\bChef(s)?\b/g, 'Boss'], [/\bFahren Sie (?=(nach|weiter|zur|zum|in|über|die|den|fort|nur)\b)/g, 'Gehen Sie '], [/\bfahren Sie (?=(nach|weiter|zur|zum|in|über|die|den)\b)/g, 'gehen Sie ']];
  const wende = (s, l) => l.reduce((t, [a, b]) => t.replace(a, b), s);
  async function start() {
    const u = x => new URL(x, location.href).href, { BatchTranslator } = await import('./uebersetzer/translator.js?v=1.6');
    const t = new BatchTranslator({ registryUrl: u('uebersetzer/modelle.json?v=1.6'), workerUrl: u('uebersetzer/worker/translator-worker.js'), downloadTimeout: 0, workers: 1 });
    await t.translate({ from: 'en', to: 'de', text: 'Hello.' }); return t;
  }
  const bereit = () => T || (T = start().catch(e => { T = null; throw e; }));
  async function text(s) { const t = await bereit(), z = s.startsWith('## '), r = (await t.translate({ from: 'en', to: 'de', text: wende(z ? s.slice(3) : s, VOR) })).target.text; return (z ? '## ' : '') + (wende(r, NACH).trim() || s); }
  const erlaubt = () => { try { return localStorage.getItem('clue_de') === '1'; } catch (e) { return false; } };
  const erlaube = () => { try { localStorage.setItem('clue_de', '1'); } catch (e) {} };
  return { bereit, text, erlaubt, erlaube, liste: l => Promise.all(l.map(text)) };
})();
