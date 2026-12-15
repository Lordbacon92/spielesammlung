'use strict';
// Gemeinsames Verhalten von COUCH und CLUE: Kopfgrafik, Ladebildschirm, Animationen.
// Diese Datei liegt in beiden Ordnern und muss dort identisch sein.
const Retro = (() => {
  const W = document.documentElement, APP = W.dataset.app, L = k => { try { return localStorage.getItem(k); } catch (e) { return null; } };
  // Hell/Dunkel, Farbschema und Animationen kommen aus den Einstellungen von COLLECT
  const wenig = matchMedia('(prefers-reduced-motion: reduce)');
  const aus = () => L('pref_anims') === 'off' || wenig.matches || !Element.prototype.animate;
  function stil() {
    const d = L('theme') === 'dark'; W.dataset.theme = d ? 'dark' : 'light';
    if (L('palette') === 'purple') W.dataset.palette = 'purple'; else delete W.dataset.palette;
    W.classList.toggle('no-anim', aus());
    const m = document.querySelector('meta[name="theme-color"]'); if (m) m.content = d ? '#111111' : '#F2EDE4';
  }
  stil(); addEventListener('storage', stil); addEventListener('pageshow', stil); document.addEventListener('visibilitychange', stil); wenig.addEventListener('change', stil);

  const boden = [124, 146, 168, 190, 212, 234, 256, 278, 300, 322, 344, 366, 388, 410, 432, 454, 476].map((x, i) => '<path d="M' + x + ' 160L' + (-580 + i * 110) + ' 230"/>').join('');
  const logo = '<svg viewBox="0 0 600 230" role="img" aria-label="' + APP + '"><defs><linearGradient id="aSun" x2="0" y2="1"><stop offset="0" style="stop-color:var(--logo-sun1)"/><stop offset=".5" style="stop-color:var(--logo-sun2)"/><stop offset="1" style="stop-color:var(--logo-sun3)"/></linearGradient>' +
    '<linearGradient id="aGrid" gradientUnits="userSpaceOnUse" x1="0" y1="160" x2="0" y2="230"><stop offset="0" style="stop-color:var(--logo-grid);stop-opacity:.9"/><stop offset="1" style="stop-color:var(--logo-grid2);stop-opacity:.25"/></linearGradient>' +
    '<mask id="aCut"><path fill="#fff" d="M0 0h600v230H0z"/><path d="M0 112h600v3H0zM0 124h600v4H0zM0 136h600v6H0zM0 148h600v8H0z"/></mask><linearGradient id="aFG"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".18" stop-color="#fff"/><stop offset=".82" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="aFade"><path fill="url(#aFG)" d="M0 0h600v230H0z"/></mask>' +
    '<linearGradient id="aFV" x2="0" y2="1"><stop offset=".82" stop-color="#fff"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient><mask id="aFB"><path fill="url(#aFV)" d="M0 0h600v230H0z"/></mask><clipPath id="aSky"><path d="M0 0h600v160H0z"/></clipPath></defs>' +
    '<g clip-path="url(#aSky)"><circle cx="300" cy="150" r="86" fill="url(#aSun)" mask="url(#aCut)"/></g><g mask="url(#aFB)"><g mask="url(#aFade)"><path d="M60 160L140 118 190 140 250 100 300 160zM300 160L360 108 410 132 470 96 540 160z" style="fill:var(--logo-mtn)" opacity=".9"/><path d="M0 160h600v70H0z" style="fill:var(--logo-ground)"/><g stroke="url(#aGrid)" stroke-width="1.6" fill="none"><path d="M0 160h600" style="stroke:var(--logo-grid)" stroke-width="2.5"/>' +
    [166, 175, 188, 206, 228].map(y => '<path d="M0 ' + y + 'L600 ' + (y + .01) + '"/>').join('') + boden + '</g></g></g><text x="300" y="214" text-anchor="middle" font-family="Barlow Condensed, sans-serif" font-weight="800" font-size="30" letter-spacing="14" fill="#fff" opacity=".92">' + APP + '</text></svg>';
  const kopf = '<header class="kopfbild"><h1>' + logo + '</h1></header>';

  // ── Bewegung ──
  const kurve = 'cubic-bezier(.2,.8,.2,1)', sichtbar = x => x.offsetParent !== null && x.getBoundingClientRect().top < innerHeight;
  function reihe(s, start, dt, dauer, bilder, max) { let i = 0; for (const x of document.querySelectorAll(s)) if (sichtbar(x)) { x.animate(bilder, { duration: dauer, delay: start + Math.min(i++, max || 24) * dt, easing: 'ease-out', fill: 'backwards' }); } }
  const POP = [{ opacity: 0, transform: 'translate3d(0,-10px,0) scale(.9)' }, { opacity: 1, transform: 'translate3d(0,2px,0) scale(1.03)', offset: .7 }, { opacity: 1, transform: 'none' }], REIN = [{ opacity: 0, transform: 'translate3d(0,-14px,0)' }, { opacity: 1, transform: 'none' }];
  // Seite baut sich von oben nach unten auf
  function auftritt(start, mitKopf) {
    if (aus()) return; start = start || 0;
    if (mitKopf) reihe('.kopfbild, .tab-bar, .such-kopf, .platte', start, 110, 420, REIN);
    const s = start + (mitKopf ? 280 : 0);
    reihe('.zimmer .tv, .zimmer .sofa, .login, .inhalt > .block, .inhalt > .ab, .inhalt > .kapitel, .inhalt .fund', s, 70, 380, REIN, 8);
    reihe('#app .spiel, .chip, .wahl button', s + 60, 26, 340, POP);
  }
  // Einschalten wie eine Bildröhre
  const ROEHRE = [{ transform: 'scale(0,.03)', filter: 'brightness(4) saturate(0)', offset: 0 }, { transform: 'scale(1,.03)', filter: 'brightness(4) saturate(0)', offset: .3 }, { transform: 'scale(1,1.08)', filter: 'brightness(1.8) saturate(.6)', offset: .55 }, { transform: 'scale(1,.97)', filter: 'brightness(.85)', offset: .66 }, { transform: 'none', filter: 'brightness(1.25)', offset: .74 }, { transform: 'none', filter: 'none', offset: 1 }];
  function roehre(x) { if (x && !aus()) x.animate(ROEHRE, { duration: 750, easing: 'ease-out' }); }
  function schacht(x) { if (!x || aus()) return; x.classList.add('schacht'); x.animate([{ transform: 'none', filter: 'none' }, { transform: 'translateY(-5px) scale(1.015)', filter: 'brightness(1.2)', offset: .3 }, { transform: 'translateY(3px)', filter: 'brightness(.9)', offset: .65 }, { transform: 'none', filter: 'none' }], { duration: 520, easing: 'ease-out' }); setTimeout(() => x.classList.remove('schacht'), 950); }
  function einschalten(danach) {
    if (aus()) { if (danach) danach(); return; }
    const T = 900, k = document.createElement('div'), h = 'position:absolute;left:0;right:0;height:calc(50% + 2px);background:#000;will-change:transform;';
    k.style.cssText = 'position:fixed;inset:0;z-index:9000;pointer-events:none;overflow:hidden;contain:strict';
    k.innerHTML = '<div style="' + h + 'top:0"></div><div style="' + h + 'bottom:0"></div><div style="position:absolute;inset:0;background:#fff;opacity:0"></div><div style="position:absolute;left:0;right:0;top:50%;height:3px;margin-top:-1.5px;background:#fff;box-shadow:0 0 12px 3px rgba(255,255,255,.9),0 0 40px 10px rgba(180,160,255,.55);transform:scaleX(0)"></div>';
    document.body.append(k); if (danach) danach();
    const [o, u, b, l] = k.children, opt = { duration: T, fill: 'forwards' };
    const auf = v => [{ transform: 'none', offset: 0 }, { transform: 'none', offset: .38, easing: 'cubic-bezier(.5,0,.2,1)' }, { transform: 'translateY(' + v + '102%)', offset: .62 }, { transform: 'translateY(' + v + '102%)', offset: 1 }];
    requestAnimationFrame(() => requestAnimationFrame(() => {
      l.animate([{ transform: 'scaleX(0)', opacity: 1, offset: 0 }, { transform: 'scaleX(.015)', opacity: 1, offset: .1 }, { transform: 'scaleX(1)', opacity: 1, offset: .38 }, { transform: 'scaleX(1) scaleY(6)', opacity: 0, offset: .56 }, { transform: 'scaleX(1) scaleY(6)', opacity: 0, offset: 1 }], Object.assign({ easing: 'cubic-bezier(.3,0,.3,1)' }, opt));
      o.animate(auf('-'), opt); u.animate(auf(''), opt);
      b.animate([{ opacity: 0, offset: 0 }, { opacity: 0, offset: .38 }, { opacity: .75, offset: .5 }, { opacity: 0, offset: .78 }, { opacity: 0, offset: 1 }], opt);
      auftritt(T * .5, true);
    }));
    setTimeout(() => k.remove(), T + 400);
  }

  // ── Ladebildschirm: einmal pro Sitzung in voller Länge, danach nur so lange wie nötig ──
  const TEXTE = APP === 'COUCH' ? ['Kissen werden aufgeschüttelt …', 'Controller werden verteilt …', 'Chips werden geöffnet …', 'Kabel werden entwirrt …', 'Plätze werden freigehalten …'] : ['Geheimgänge werden gesucht …', 'Karten werden entfaltet …', 'Truhen werden geöffnet …', 'Passwörter werden notiert …', 'Endgegner werden beobachtet …'];
  const app = document.getElementById('app'), lader = document.getElementById('lader');
  let offen = !!lader, da = false;
  if (lader) {
    const v = lader.querySelector('video'), bar = lader.querySelector('.lo-bar i'), txt = lader.querySelectorAll('.lo-row span'); let t = Math.floor(Math.random() * TEXTE.length), kurz = false, v_ok = false;
    try { kurz = !!sessionStorage.getItem('retro-lader'); sessionStorage.setItem('retro-lader', '1'); } catch (e) {}
    if (aus()) kurz = true;
    const dauer = kurz ? 550 : 3000, t0 = performance.now(); txt[0].textContent = TEXTE[t];
    if (!aus()) { v.playbackRate = 2; v.play().then(() => { v_ok = true; v.playbackRate = 2; }, () => {}); }
    const wechsel = setInterval(() => { t = (t + 1) % TEXTE.length; txt[0].textContent = TEXTE[t]; }, 1100);
    const takt = setInterval(() => {
      const um = performance.now() - t0; let p = !kurz && v_ok && v.duration && um < 7000 ? (v.ended ? 100 : v.currentTime / v.duration * 100) : Math.min(100, um / dauer * 100);
      if (aus()) p = 100; if (!da) p = Math.min(p, 95);
      bar.style.width = p + '%'; txt[1].textContent = Math.round(p) + ' %';
      if (da && p >= 100) { clearInterval(takt); clearInterval(wechsel); setTimeout(() => einschalten(() => { offen = false; lader.remove(); }), aus() ? 0 : 180); }
    }, 30);
  }
  // Erste echte Seite ist da, oder nach dem Anmelden: Röhre an
  let warLogin = false;
  new MutationObserver(() => {
    const login = !!app.querySelector('.login'); da = true;
    if (!offen && warLogin && !login) einschalten(); warLogin = login;
  }).observe(app, { childList: true });

  // Seitenwechsel: neue Seite baut sich auf (nur nach einem Tippen, nie beim stillen Aktualisieren)
  document.addEventListener('click', ev => { const b = ev.target.closest('[data-a]'); if (!b || offen) return; const a = b.dataset.a; if (['seite', 'oeffnen', 'zum', 'zurueck', 'tab', 'filter', 'filtern'].includes(a)) setTimeout(() => { if (a === 'filter' || a === 'filtern') { if (!aus()) reihe('#app .regal .spiel', 0, 26, 340, POP); } else auftritt(0, a === 'oeffnen' || a === 'zum'); }, a === 'zurueck' ? 60 : 0); });

  const sp = [...document.querySelectorAll('.pixel svg')], tempo = [.04, .07, .05, .08, .06, .03];
  addEventListener('scroll', () => { if (aus()) return; const y = scrollY; sp.forEach((s, i) => { s.style.transform = 'translateY(' + y * tempo[i] + 'px)'; }); }, { passive: true });
  const FARBE = {'Atari': '#DB4434', 'Commodore 64': '#6C5EB5', 'NES': '#C8102E', 'Mastersystem': '#E4002B', 'SNES': '#745CD0', 'Megadrive': '#17569B', 'PS1': '#8C9DB8', 'Saturn': '#5C6BC0', 'N64': '#1B9E4B', 'Gamecube': '#485CC7', 'Ps2': '#003791', 'PS3': '#6B7B8C', 'PS4': '#0070D1', 'PS5': '#3D8BFF', 'Switch': '#E60012', 'Switch2': '#00B7E3', 'GB': '#7FA32F', 'GBC': '#C98A00', 'GBA': '#3548C8', 'NDS': '#A0A0A0', '3DS': '#D52B1E', 'Konsole/Parts': '#888888', 'Amiga 500': '#0055AA', 'PC': '#0F8B8D'};
  const pf = p => ' style="--pf:' + (FARBE[p] || '#888888') + '"';
  return { kopf, pf, auftritt, roehre, schacht, einschalten, aus };
})();
