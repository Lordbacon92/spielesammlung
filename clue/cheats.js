// CLUE – Cheats
// Geprüfte Cheats. u d l r = Steuerkreuz, sonst Tastennamen. t = Text zum Eintippen
const KONAMI = 'u u d d l r l r B A';
const CHEATS = [
  { p: 'NES', n: /contra|probotector/, c: [{ w: '30 Leben', wo: 'Im Titelbild', k: KONAMI + ' Start' }, { w: '30 Leben zu zweit', wo: 'Im Titelbild', k: KONAMI + ' Select Start' }] },
  { p: 'NES', n: /^life force/, c: [{ w: '30 Leben', wo: 'Im Titelbild', k: KONAMI + ' Start' }] },
  { p: 'NES', n: /^gradius/, c: [{ w: 'Fast alle Extras', wo: 'Spiel pausieren, dann eingeben', k: KONAMI }] },
  { p: 'NES', n: /^castlevania iii/, c: [{ w: 'Mit 10 Leben starten', wo: 'Als Spielername eingeben, mit Leerzeichen', t: 'HELP ME' }] },
  { p: 'NES', n: /^metroid/, c: [{ w: 'Unendlich Energie und Raketen', wo: 'Als Passwort', t: 'NARPAS SWORD0 000000 000000' }, { w: 'Samus ohne Anzug, viele Raketen', wo: 'Als Passwort, Rest leer lassen', t: 'JUSTIN BAILEY' }] },
  { p: 'NES', n: /^star ?tropics/, c: [{ w: 'Code fürs U-Boot', wo: 'Steht eigentlich auf dem Brief in der OVP, den man nass machen muss', t: '747' }] },
  { p: 'NES', n: /^super mario bros$/, c: [{ w: 'Am Anfang der letzten Welt weitermachen', wo: 'Nach dem Game Over im Titelbild: A halten, dann Start', k: 'A + Start' }] },
  { p: 'SNES', n: /^gradius (3|iii)/, c: [{ w: 'Volle Ausrüstung', wo: 'Spiel pausieren, dann eingeben', k: 'u u d d L R L R B A' }, { w: 'Falle: sprengt dein Schiff', wo: 'Der normale Konami-Code ist hier eine Gemeinheit', k: KONAMI }] },
  { p: 'SNES', n: /^donkey kong country$/, c: [{ w: '50 Leben', wo: 'In der Spielstand-Auswahl „Erase Game“ markieren', k: 'B A R R A L' }, { w: 'Bonuslevel üben', wo: 'Im Intro, sobald Cranky am Grammofon steht', k: 'd Y d d Y' }, { w: 'Musik anhören', wo: '„Erase Game“ markieren', k: 'd A R B Y d A Y Select' }] },
  { p: 'SNES', n: /^donkey kong country 2/, c: [{ w: 'Cheat-Menü öffnen', wo: 'In der Modusauswahl „Two Player Contest“ markieren, dann 10-mal runter (nach 5-mal kommt der Musiktest)', k: 'd d d d d d d d d d' }, { w: '50 Leben', wo: 'Im Cheat-Menü', k: 'Y A Select A d l A d' }, { w: 'Schwer: keine DK-Fässer', wo: 'Im Cheat-Menü', k: 'B A r r A l A X' }] },
  { p: 'SNES', n: /^street fighter (ii|2)$/, c: [{ w: 'Beide dürfen denselben Kämpfer nehmen', wo: 'Schnell beim Capcom-Logo. Blauer Hintergrund = geklappt', k: 'd R u L Y B' }] },
  { p: 'Megadrive', n: /^sonic$|^sonic the hedgehog$/, c: [{ w: 'Levelauswahl', wo: 'Im Titelbild eingeben, dann A halten und Start', k: 'u d l r A + Start' }] },
  { p: 'Megadrive', n: /^sonic (ii|2)/, c: [{ w: 'Levelauswahl', wo: 'Optionen, Sound-Test: diese Töne abspielen. Zurück ins Titelbild, dann A halten und Start', t: '19 65 09 17' }] },
  { p: 'Megadrive', n: /^comix zone/, c: [{ w: 'Episode wählen', wo: 'Jukebox in den Optionen. „Oh yeah“ = geklappt, dann Titel 1 bis 6 wählen', t: '14 15 18 5 13 1 3 18 15 6' }, { w: 'Unendlich Energie', wo: 'Jukebox in den Optionen', t: '3 12 17 2 2 10 2 7 7 11' }] },
  { p: 'N64', n: /^turok/, c: [{ w: 'Alles freischalten', wo: 'Im Menü „Enter Cheat“', t: 'NTHGTHDGDCRTDTRK' }] },
  { p: 'PS1', n: /symphony of the night/, c: [{ w: 'Als Richter spielen', wo: 'Spiel einmal durchspielen, dann neues Spiel mit diesem Namen', t: 'RICHTER' }] },
  { p: 'Ps2', n: /^(grand theft auto|gta).*(iii|3)( platinum)?$/, c: [{ w: 'Alle Waffen', wo: 'Während des Spiels', k: 'R2 R2 L1 R2 l d r u l d r u' }, { w: 'Panzer', wo: 'Während des Spiels, ohne Waffe in der Hand', k: 'O O O O O O R1 L2 L1 △ O △' }] },
  { p: 'Ps2', n: /vice city/, c: [{ w: 'Waffen, Paket 1', wo: 'Während des Spiels', k: 'R1 R2 L1 R2 l d r u l d r u' }, { w: 'Volle Gesundheit', wo: 'Während des Spiels', k: 'R1 R2 L1 O l d r u l d r u' }, { w: 'Volle Panzerung', wo: 'Während des Spiels', k: 'R1 R2 L1 ✕ l d r u l d r u' }] },
  { p: 'Ps2', n: /san andreas/, c: [{ w: 'Gesundheit, Weste und 250.000 $', wo: 'Während des Spiels', k: 'R1 R2 L1 ✕ l d r u l d r u' }, { w: 'Waffen, Paket 1', wo: 'Während des Spiels', k: 'R1 R2 L1 R2 l d r u l d r u' }, { w: 'Jetpack', wo: 'Während des Spiels', k: 'l r L1 L2 R1 R2 u d l r' }] },
  { p: 'Ps2', n: /simpsons.*hit/, c: [{ w: 'Schnellere Autos', wo: 'Im Optionsmenü L1 + R1 halten', k: '□ □ □ □' }, { w: 'Unzerstörbares Auto', wo: 'Im Optionsmenü L1 + R1 halten', k: '△ ✕ △ ✕' }, { w: 'Hupe lässt das Auto springen', wo: 'Im Optionsmenü L1 + R1 halten', k: '□ □ □ △' }] },
  { p: 'Ps2', n: /pro skater 3/, c: [{ w: 'Cheat-Menü freischalten', wo: 'Optionen, Cheats, klein geschrieben. Danach im Pausemenü', t: 'backdoor' }] },
  { p: 'Ps2', n: /tony hawks underground$/, c: [{ w: 'Perfekte Grind-Balance', wo: 'Optionen, Cheats', t: 'letitslide' }, { w: 'Perfekte Manual-Balance', wo: 'Optionen, Cheats', t: 'keepitsteady' }] },
  { p: 'Ps2', n: /underground 2$/, not: /speed/, c: [{ w: 'Special immer voll', wo: 'Optionen, Cheat Codes', t: 'likepaulie' }, { w: 'Perfekte Grind-Balance', wo: 'Optionen, Cheat Codes', t: 'straightedge' }] },
  { p: 'PC', n: /^warcraft (2|ii)$/, c: [{ w: 'Gold, Holz und Öl', wo: 'Enter, tippen, Enter', t: 'glittering prizes' }, { w: 'Fast unverwundbar', wo: 'Enter, tippen, Enter', t: 'it is a good day to die' }, { w: 'Schneller bauen', wo: 'Enter, tippen, Enter', t: 'make it so' }, { w: 'Ganze Karte zeigen', wo: 'Enter, tippen, Enter', t: 'on screen' }] },
  { p: 'PC', n: /^warcraft (3|iii)/, c: [{ w: 'Gold und Holz', wo: 'Enter, tippen, Enter. Nur Einzelspieler', t: 'greedisgood 5000' }, { w: 'Unverwundbar, ein Schlag genügt', wo: 'Enter, tippen, Enter', t: 'whosyourdaddy' }, { w: 'Karte aufdecken', wo: 'Enter, tippen, Enter', t: 'iseedeadpeople' }] },
  { p: 'PC', n: /^gothic( 2| ii)?$/, c: [{ w: 'Marvin-Modus', wo: 'B drücken, blind eintippen, wieder B. Danach öffnet F2 die Konsole', t: 'marvin' }, { w: 'Unverwundbar', wo: 'In der Konsole (F2), Marvin-Modus muss an sein', t: 'cheat god' }, { w: 'Voll heilen', wo: 'In der Konsole (F2)', t: 'cheat full' }] }
];
