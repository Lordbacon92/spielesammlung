// CLUE – Lösungen nachladen. Quelle: StrategyWiki (frei lizenziert, ohne Schlüssel abrufbar)
const Wiki = (() => {
  const API = 'https://strategywiki.org/w/api.php?format=json&formatversion=2&origin=*&';
  const n = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/['’´`]/g, '').replace(/&/g, ' and ').replace(/[^a-z0-9]+/g, ' ').trim();
  const ohneThe = s => n(s).replace(/\b(the|a)\b/g, '').replace(/\biii\b/g, '3').replace(/\bii\b/g, '2').replace(/\biv\b/g, '4').replace(/\s+/g, ' ').trim();
  const url = t => 'https://strategywiki.org/wiki/' + encodeURIComponent(t.replace(/ /g, '_')).replace(/%2F/g, '/').replace(/%3A/g, ':');
  // Deutsche und verkürzte Titel aus der Sammlung, unter denen dort nichts steht
  const NAMEN = [
    [/^(the legend of )?zelda (a )?link to the past/, 'The Legend of Zelda: A Link to the Past'], [/^zelda 2/, 'Zelda II: The Adventure of Link'], [/^(the legend of )?zelda :? ?wind waker|^the legend of zelda wind waker/, 'The Legend of Zelda: The Wind Waker'], [/^zelda (.+)/, (m, o) => 'The Legend of Zelda: ' + o.replace(/^.*?zelda:?\s*/i, '')],
    [/^baphomets fluch 2/, 'Broken Sword II: The Smoking Mirror'], [/^lylat wars/, 'Star Fox 64'], [/^starwing/, 'Star Fox'], [/^frontschweine|^hogs of war/, 'Hogs of War'], [/^probotector$/, 'Contra'], [/^super probotector/, 'Contra III: The Alien Wars'], [/contra probotector/, 'Contra'],
    [/^canis canem edit/, 'Bully'], [/^shadow warriors/, 'Ninja Gaiden'], [/^soleil/, 'Crusader of Centy'], [/^illusion of time/, 'Illusion of Gaia'], [/^joshis island|^yoshis island/, "Super Mario World 2: Yoshi's Island"], [/^project zero/, 'Fatal Frame'], [/^fahrenheit/, 'Indigo Prophecy'],
    [/^command conquer alarmstufe rot|^command and conquer alarmstufe rot/, 'Command & Conquer: Red Alert'], [/^turtles (ii|2)/, 'Teenage Mutant Ninja Turtles II: The Arcade Game'], [/^final fantasy 7/, 'Final Fantasy VII'], [/^final fantasy 9/, 'Final Fantasy IX'], [/^final fantasy 3/, 'Final Fantasy III'], [/^eco the dolphin/, 'Ecco the Dolphin'], [/^sonic$/, 'Sonic the Hedgehog'], [/^sonic (ii|2)/, 'Sonic the Hedgehog 2'],
    [/^super mario bros (ii|2)$/, 'Super Mario Bros. 2'], [/^super mario bros (iii|3)/, 'Super Mario Bros. 3'], [/^super mario bros$/, 'Super Mario Bros.'], [/^pokemon (rot|blau)/, 'Pokémon Red and Blue'], [/^pokemon gelb/, 'Pokémon Yellow'], [/^pokemon (gold|silber)/, 'Pokémon Gold and Silver'], [/^pokemon kristall/, 'Pokémon Crystal'], [/^pokemon (rubin|saphir)/, 'Pokémon Ruby and Sapphire'], [/^pokemon smaragd/, 'Pokémon Emerald'], [/^pokemon feuerrot/, 'Pokémon FireRed and LeafGreen'], [/^pokemon schwert/, 'Pokémon Sword and Shield'], [/^pokemon purpur/, 'Pokémon Scarlet and Violet'],
    [/^monkey island 2/, "Monkey Island 2: LeChuck's Revenge"], [/^monkey island/, 'The Secret of Monkey Island'], [/^day of the tentacle/, 'Maniac Mansion: Day of the Tentacle'], [/^indiana jones fate of atlantis/, 'Indiana Jones and the Fate of Atlantis'], [/^legacy of kain blood omen/, 'Blood Omen: Legacy of Kain'], [/^legacy of kain soul reaver/, 'Legacy of Kain: Soul Reaver'], [/^castlevania (iv|4)|^super castlevania/, 'Super Castlevania IV'], [/^castlevania (ii|2)$/, "Castlevania II: Simon's Quest"], [/^castlevania (iii|3)$/, "Castlevania III: Dracula's Curse"],
    [/^castlevania the new generation/, 'Castlevania: Bloodlines'], [/^crash bandicoot 2/, 'Crash Bandicoot 2: Cortex Strikes Back'], [/^spyro$/, 'Spyro the Dragon'], [/^earthbound/, 'EarthBound'], [/^prince of persia (the )?sands of time/, 'Prince of Persia: The Sands of Time'], [/^oddworld/, "Oddworld: Abe's Oddysee"], [/^tombi 2/, 'Tomba! 2: The Evil Swine Return'], [/^tombi/, 'Tomba!'], [/^resident evil (vii|7)/, 'Resident Evil 7: Biohazard'], [/^resident evil 4/, 'Resident Evil 4'], [/^grand theft auto (.+)/, (m, o) => 'Grand Theft Auto: ' + o.replace(/^grand theft auto:?\s*/i, '').replace(/ platinum/i, '')],
    [/^dark souls( remastered)?$/, 'Dark Souls'], [/^star tropics/, 'StarTropics'], [/^dragon warrior 4/, 'Dragon Warrior IV'], [/^kingsfield/, "King's Field"], [/^medievil/, 'MediEvil'], [/^harvest moon/, 'Harvest Moon'], [/^kirbys dream land/, "Kirby's Dream Land"], [/^metroid (ii|2)/, 'Metroid II: Return of Samus'], [/^mickeys magical quest|^magical quest/, 'The Magical Quest Starring Mickey Mouse'], [/^diablo (2|ii)/, 'Diablo II'], [/^warcraft (2|ii)/, 'Warcraft II: Tides of Darkness'], [/^warcraft (3|iii)/, 'Warcraft III: Reign of Chaos'], [/^gothic (2|ii)/, 'Gothic II'], [/^skyrim/, 'The Elder Scrolls V: Skyrim'], [/^morrowind/, 'The Elder Scrolls III: Morrowind']
  ];
  function titel(name) {
    const o = String(name).replace(/\((ovp|big box|steelbook|sealed|repro|ntsc|limited|platinum)[^)]*\)/ig, '').replace(/\s+x\d+$/i, /mega ?man/i.test(name) ? m => m : '').replace(/\s+/g, ' ').trim(), k = n(o);
    for (const [r, z] of NAMEN) if (r.test(k)) return typeof z === 'function' ? z(k, o) : z;
    return o;
  }
  async function hol(p, ms, api) {
    const c = new AbortController(), t = setTimeout(() => c.abort(), ms || 20000);
    try { const r = await fetch((api ? api + '?format=json&formatversion=2&origin=*&' : API) + p, { signal: c.signal, credentials: 'omit', referrerPolicy: 'no-referrer' }); if (!r.ok) throw Error('HTTP ' + r.status); return await r.json(); } finally { clearTimeout(t); }
  }
  // Spiele mit eigenem Wiki: [Titel, Anzeigename, Seiten]. Seiten: [Reiter, Wiki, Kategorie oder ^Anfang des Titels]. Viertes: Datei in daten/ mit fertigem Durchgang
  const F = h => h + '.fandom.com', WIKIS = [
    [/^elden ring$/, 'Elden Ring', [['DLC', 'eldenring.wiki.gg', '^Walkthrough/Shadow'], ['Bosse', F('eldenring'), 'Remembrance bosses']], 'eldenring'],
    [/^elden ring nightreign/, 'Elden Ring Nightreign', [['Nachtfürsten', F('eldenring'), 'Nightlords'], ['Bosse', F('eldenring'), 'Nightreign Bosses']]],
    [/^dark souls (3|iii)/, 'Dark Souls III', [['Bosse', F('darksouls'), 'Dark Souls III: Bosses']], 'ds3'], [/^dark souls (2|ii)/, 'Dark Souls II', [['Bosse', F('darksouls'), 'Dark Souls II: Bosses']], 'ds2'],
    [/^bloodborne/, 'Bloodborne', [['Bosse', F('bloodborne'), 'Bosses']], 'bloodborne'], [/^sekiro/, 'Sekiro', [['Bosse', F('sekiro-shadows-die-twice'), 'Bosses']]], [/^demons souls/, "Demon's Souls", [['Bosse', F('demonssouls'), 'Bosses']], 'demonssouls'], [/^lies of p/, 'Lies of P', [['Bosse', F('liesofp'), 'Bosses']]],
    [/^the witcher 3/, 'The Witcher 3', [['Hauptquests', F('witcher'), 'The Witcher 3 main quests'], ['Nebenquests', F('witcher'), 'The Witcher 3 secondary quests']]], [/^hollow knight$/, 'Hollow Knight', [['Quests', F('hollowknight'), 'Quests (Hollow Knight)'], ['Bosse', F('hollowknight'), 'Bosses (Hollow Knight)']]],
    [/^horizon zero dawn/, 'Horizon Zero Dawn', [['Hauptquests', F('horizon'), 'Horizon Zero Dawn Main Quests'], ['Nebenquests', F('horizon'), 'Horizon Zero Dawn Side Quests']]], [/^horizon forbidden west/, 'Horizon Forbidden West', [['Hauptquests', F('horizon'), 'Horizon Forbidden West Main Quests'], ['Nebenquests', F('horizon'), 'Horizon Forbidden West Side Quests']]],
    [/^kingdom come deliverance 2/, 'Kingdom Come: Deliverance II', [['Hauptquests', F('kingdom-come-deliverance'), 'KCD2: Main quests'], ['Nebenquests', F('kingdom-come-deliverance'), 'KCD2: Side quests']]], [/^hogwarts legacy/, 'Hogwarts Legacy', [['Hauptquests', F('hogwarts-legacy'), 'Main quests'], ['Nebenquests', F('hogwarts-legacy'), 'Side quests'], ['Beziehungen', F('hogwarts-legacy'), 'Relationship quests']]],
    [/^red dead redemption$/, 'Red Dead Redemption', [['Missionen', F('reddead'), 'Redemption Missions'], ['Fremde', F('reddead'), 'Stranger missions in Redemption']]], [/^fallout 3/, 'Fallout 3', [['Quests', F('fallout'), 'Fallout 3 quests'], ['Versteckte Quests', F('fallout'), 'Fallout 3 unmarked quests']]], [/^fallout 76/, 'Fallout 76', [['Quests', F('fallout'), 'Fallout 76 quests'], ['Nebenquests', F('fallout'), 'Fallout 76 side quests']]],
    [/^god of war$/, 'God of War', [['Bosse', F('godofwar'), 'God of War (2018) Bosses']]], [/^far cry 3/, 'Far Cry 3', [['Missionen', F('farcry'), 'Far Cry 3 missions']]], [/^far cry 5/, 'Far Cry 5', [['Story', F('farcry'), 'Far Cry 5 story missions'], ['Nebenmissionen', F('farcry'), 'Far Cry 5 side missions']]],
    [/^metal gear solid 2/, 'Metal Gear Solid 2', [['Walkthrough', F('metalgear'), 'Metal Gear Solid 2 Walkthrough'], ['Bosse', F('metalgear'), 'Bosses in Metal Gear Solid 2']]], [/^metal gear solid 3/, 'Metal Gear Solid 3', [['Walkthrough', F('metalgear'), 'Metal Gear Solid 3 Walkthrough'], ['Bosse', F('metalgear'), 'Bosses in Metal Gear Solid 3']]],
    [/^kingdom hearts( platinum)?$/, 'Kingdom Hearts', [['Walkthrough', F('kingdomhearts'), 'Walkthroughs for Kingdom Hearts'], ['Bosse', F('kingdomhearts'), 'Kingdom Hearts bosses']]], [/^final fantasy xii/, 'Final Fantasy XII', [['Bosse', F('finalfantasy'), 'Bosses in Final Fantasy XII']]], [/^final fantasy xv/, 'Final Fantasy XV', [['Bosse', F('finalfantasy'), 'Bosses in Final Fantasy XV']]]
  ];
  const wikiFuer = name => { const k = n(titel(name)); return WIKIS.find(w => w[0].test(k)) || null; };
  async function holeWiki(regel, melde, gestoppt) {
    const api = h => 'https://' + h + '/api.php', M = 160, alle = [], eigen = regel[3] ? await (await fetch('daten/' + regel[3] + '.json?v=1.6')).json() : null;
    for (const [reiter, h, was] of regel[2]) {
      const q = was[0] === '^' ? 'action=query&list=allpages&apnamespace=0&aplimit=200&apprefix=' + encodeURIComponent(was.slice(1)) : 'action=query&list=categorymembers&cmtype=page&cmnamespace=0&cmlimit=200&cmtitle=' + encodeURIComponent('Category:' + was);
      let z = {}; try { z = (await hol(q, 20000, api(h))).query || {}; } catch (e) { if (!eigen) throw e; } (z.allpages || z.categorymembers || []).forEach(p => alle.push({ reiter, h, t: p.title, kurz: was[0] === '^' ? p.title.split('/').pop() : p.title }));
    }
    const liste = alle.slice(0, M); if (!liste.length && !eigen) return null; let i = 0, fertig = 0, fehler = 0;
    const lauf = async () => { while (i < liste.length && !(gestoppt && gestoppt())) { const x = liste[i++]; try { const s = await hol('action=parse&prop=text&redirects=1&disableeditsection=1&disabletoc=1&page=' + encodeURIComponent(x.t), 25000, api(x.h)); if (s.parse) x.z = seite(s.parse.text); } catch (e) { fehler++; } melde && melde(++fertig, liste.length); } };
    await Promise.all([lauf(), lauf(), lauf(), lauf()]);
    const reiter = []; let gross = 0, weg = alle.length - liste.length;
    if (eigen) [['Durchgang', eigen.loesung]].concat(eigen.extra).forEach(([n2, l]) => { gross += new Blob([JSON.stringify(l)]).size; reiter.push([n2, l, { n: eigen.spiel + ' von ' + eigen.von, u: eigen.urls[0], l: eigen.lizenz }]); });
    for (const x of liste) { if (!x.z || x.z.join('').length < 120) continue; const b = new Blob([JSON.stringify(x.z)]).size; if (gross + b > 700000) { weg++; continue; } gross += b; let r = reiter.find(y => y[0] === x.reiter); if (!r) reiter.push(r = [x.reiter, [], { n: x.h, u: 'https://' + x.h, l: 'CC BY-SA' }]); r[1].push([x.kurz, x.z]); }
    if (!reiter.length) return null;
    return { spiel: regel[1], urls: [...new Set(reiter.map(x => x[2].u))], reiter, fehler, weg };
  }
  // Passende Spiele: [{t: Titel, genau: bool}]
  async function suche(q) {
    const [a, b] = await Promise.all([hol('action=opensearch&redirects=resolve&limit=15&search=' + encodeURIComponent(q)), hol('action=query&list=search&srlimit=20&srsearch=' + encodeURIComponent(q))]);
    const alle = [...new Set((a[1] || []).concat(((b.query || {}).search || []).map(x => x.title)).map(t => t.split('/')[0]))].filter(t => !/^(Category|User|Template|Guide|Help|File|StrategyWiki|Talk):/i.test(t));
    const z = ohneThe(q), w = z.split(' ');
    return alle.map(t => { const k = ohneThe(t), kw = k.split(' '); return { t, genau: k === z, p: (k === z ? 100 : 0) + w.filter(x => kw.includes(x)).length * 10 / w.length - Math.abs(kw.length - w.length) }; }).filter(x => x.p > 2).sort((x, y) => y.p - x.p).slice(0, 8);
  }
  const text = el => el.textContent.replace(/ /g, ' ').replace(/\[edit[^\]]*\]/g, '').replace(/\s+/g, ' ').trim();
  function seite(html) {
    const d = new DOMParser().parseFromString(html, 'text/html'), w = d.querySelector('.mw-parser-output') || d.body;
    w.querySelectorAll('.hatnote,.dablink,.cquote,.quote,.references,.mw-references-wrap,style,script,link,aside,.portable-infobox,.infobox,.infoboxtable,.header_nav,.nav_box,.noprint,.mw-editsection,.toc,#toc,.navbox,.footer_nav,.ambox,.messagebox,.mbox,.notice,.reference,.thumb,figure,.gallery,sup.reference,audio,video').forEach(x => x.remove());
    w.querySelectorAll('img').forEach(i => { const a = (i.alt || '').trim(); i.replaceWith(a && a.length < 26 && !/\.(png|gif|jpe?g|svg)/i.test(a) ? ' ' + a + ' ' : ''); });
    const out = [];
    (function geh(el) {
      for (const k of el.children) {
        const T = k.tagName;
        if (/^H[2-6]$/.test(T)) { const t = text(k); if (t) out.push('## ' + t); }
        else if (k.matches('.mw-heading')) { const t = text(k); if (t) out.push('## ' + t); }
        else if (/^(P|DT|BLOCKQUOTE|PRE)$/.test(T)) { const t = text(k); if (t.length > 2) out.push(t); }
        else if (/^(LI|DD)$/.test(T)) { const u = [...k.children].filter(x => /^(UL|OL|DL)$/.test(x.tagName)), c = k.cloneNode(true); [...c.children].forEach(x => { if (/^(UL|OL|DL)$/.test(x.tagName)) x.remove(); }); const t = text(c); if (t.length > 2) out.push(t); u.forEach(geh); }
        else if (T === 'TABLE') { if (k.querySelector('p,li,h3') && k.querySelectorAll('tr').length < 4) geh(k); else [...k.querySelectorAll('tr')].slice(0, 150).forEach(r => { const z = [...r.children].map(text).filter(Boolean).join(' | '); if (z.length > 2) out.push(z); }); }
        else geh(k);
      }
    })(w);
    while (out.length && out[out.length - 1].startsWith('## ')) out.pop();
    return out.filter((x, i) => !(x.startsWith('## ') && (out[i + 1] || '## ').startsWith('## ') && i === out.length - 1));
  }
  // Inhaltsverzeichnis: Seiten unter „Walkthrough“ und „Appendices“ in Reihenfolge
  function verzeichnis(html, spiel) {
    const d = new DOMParser().parseFromString(html, 'text/html'); d.querySelectorAll('.header_nav').forEach(x => x.remove());
    const w = [], x = []; let wo = '', offen = 0, da = new Set(); const hatWeg = [...d.querySelectorAll('.toc_h2')].some(k => /walkthrough/i.test(k.textContent));
    d.querySelectorAll('.toc_h2,a').forEach(k => {
      if (k.matches('.toc_h2')) { const t = text(k).toLowerCase(); wo = /append/.test(t) ? 'x' : /gameplay|getting started|basics|introduction/.test(t) ? 'g' : hatWeg && !/walkthrough/.test(t) ? 'x' : 'w'; return; }
      if (k.classList.contains('new') && wo === 'w' && !k.closest('.toc_h2')) { offen++; return; }
      if (k.closest('.toc_h2') || k.classList.contains('new') || !k.title || !wo || wo === 'g') return;
      const t = k.title.split('#')[0]; if (!t.startsWith(spiel + '/') || da.has(t) || /\/(Table of Contents|Walkthrough|Controls|Gameplay|Credits|Version differences)$/i.test(t)) return;
      da.add(t); (wo === 'x' ? x : w).push([t, text(k) || t.split('/').pop()]);
    });
    return { w, x, offen };
  }
  const lies = async t => { const r = await hol('action=parse&prop=text&redirects=1&disableeditsection=1&disabletoc=1&page=' + encodeURIComponent(t), 25000); return r.parse ? r.parse : null; };
  async function hole(spiel, melde, gestoppt) {
    let g = spiel, toc = await lies(g + '/Table of Contents');
    if (!toc) { const s = await lies(g); if (!s) return null; if (s.title !== g) { g = s.title.split('/')[0]; toc = await lies(g + '/Table of Contents'); } }
    const { w, x, offen } = toc ? verzeichnis(toc.text, g) : { w: [], x: [], offen: 0 };
    const teil = (t, k) => [t, k];
    if (!w.length) for (const p of [g + '/Walkthrough', g]) {
      const s = await lies(p); if (!s) continue; const z = seite(s.text);
      if (z.join('').length < 900) continue;
      const kap = []; let a = [p === g ? 'Überblick' : 'Los geht es', []]; z.forEach(y => { if (y.startsWith('## ')) { if (a[1].length) kap.push(a); a = [y.slice(3), []]; } else a[1].push(y); }); if (a[1].length) kap.push(a);
      if (p !== g || kap.length > 2) { const teile = kap.slice(0, 80).map(y => teil(y[0], y[1])); return { spiel: g, url: url(p), loesung: teile, extra: [], luecken: 0 }; }
    }
    const alle = w.map(y => ['w', ...y]).concat(x.map(y => ['x', ...y])).slice(0, 90), erg = Array(alle.length); let i = 0, fertig = 0, fehler = 0;
    const lauf = async () => { while (i < alle.length && !(gestoppt && gestoppt())) { const j = i++; try { const s = await lies(alle[j][1]); if (s) erg[j] = seite(s.text); } catch (e) { try { const s = await lies(alle[j][1]); if (s) erg[j] = seite(s.text); } catch (e2) { fehler++; } } melde && melde(++fertig, alle.length); } };
    await Promise.all([lauf(), lauf(), lauf()]);
    const los = [], ext = []; let gross = 0, gekuerzt = false;
    alle.forEach((y, j) => { const z = erg[j]; if (!z || z.join('').length < 80) return; const b = new Blob([JSON.stringify(z)]).size; if (gross + b > 700000) { gekuerzt = true; return; } gross += b; (y[0] === 'w' ? los : ext).push(teil(y[2], z)); });
    if (!los.length && ext.length < 3) return null; // nur Randinfos sind keine Lösung
    return { spiel: g, url: url(g), loesung: los, extra: ext, gekuerzt, fehler, luecken: offen + w.length - los.length };
  }
  const umfang = async t => { const s = await lies(t + '/Table of Contents'); if (!s) return null; const v = verzeichnis(s.text, s.title.split('/')[0]); return [v.w.length, v.x.length, v.offen]; };
  return { titel, suche, hole, umfang, wikiFuer, holeWiki, url, norm: n };
})();

// Antwort von Claude (oder einer anderen KI) einlesen. Zeilen: KAPITEL: / - Schritt / BOSS: / TIPP: Name | Text / QUELLE:
function frageText(name, konsole) {
  return 'Schreib mir eine Komplettlösung auf Deutsch für das Videospiel „' + name + '“ (' + konsole + '). Nutze die Websuche und gleiche wichtige Angaben wie Codes, Rätsel und Bosse mit mindestens zwei Quellen ab. Erfinde nichts: Was du nicht belegen kannst, lässt du weg. Formuliere in eigenen Worten, nutze die Namen der deutschen Fassung. Hat das Spiel keine Geschichte, gib statt Kapiteln die besten Tipps.\n\n' +
    'Antworte nur mit einem einzigen Codeblock in genau diesem Format, eine Angabe pro Zeile:\n\nKAPITEL: Name des Abschnitts\n- Schritt\n- Schritt\nBOSS: Name und Taktik\nTIPP: Stichwort | Text\nQUELLE: https://…\n\nAlle Kapitel zuerst, dann 5 bis 15 TIPP-Zeilen (Geheimnisse, Verpassbares, Codes), am Ende die QUELLE-Zeilen. 8 bis 25 Kapitel, je 3 bis 8 kurze Schritte.';
}
function antwortLesen(t) {
  const l = [], tipps = [], q = []; let k = null;
  String(t).split(/\r?\n/).forEach(z => {
    z = z.replace(/\*\*/g, '').replace(/^[\s>#`]+/, '').trim(); if (!z) return; let m;
    if ((m = z.match(/^[-•*]?\s*KAPITEL\s*\d*\s*:\s*(.+)/i))) l.push(k = [m[1].slice(0, 120), []]);
    else if ((m = z.match(/^[-•*]?\s*BOSS\s*:\s*(.+)/i))) { if (k) k[2] = (k[2] ? k[2] + ' ' : '') + m[1].slice(0, 2000); }
    else if ((m = z.match(/^[-•*]?\s*TIPP\s*:\s*(.+)/i))) { const i = m[1].indexOf('|'); tipps.push(i > 0 ? [m[1].slice(0, i).trim().slice(0, 120), m[1].slice(i + 1).trim().slice(0, 2000)] : ['Tipp', m[1].slice(0, 2000)]); }
    else if ((m = z.match(/^[-•*]?\s*QUELLEN?\s*:\s*(.*)/i))) { const u = m[1].match(/https:\/\/[^\s)\]<>"]+/); if (u) q.push(u[0]); }
    else if ((m = z.match(/^(?:[-•*]|\d+[.)])\s*(.+)/)) && k) k[1].push(m[1].slice(0, 2000));
  });
  const voll = l.filter(x => x[1].length || x[2]);
  return voll.length || tipps.length ? { loesung: voll.slice(0, 80), tipps: tipps.slice(0, 80), quellen: [...new Set(q)].slice(0, 12) } : null;
}
