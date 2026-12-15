// COUCH – Spielwissen. Format: Plattform | Modus | max. Spieler | Minuten | Titel; Titel …
// vs = gegeneinander, koop = zusammen, reihum = einer spielt, Pad geht weiter
const SPIEL_DATEN = `
Atari|vs|2|5|Combat; Air Sea Battle; Tennis; Real Sports Tennis; Football; Pelé's Soccer
Atari|reihum|8|5|Bowling; Decathlon; Pac-Man; Pitfall; Pitfall 2; Centipede; Defender; Atlantis; Carnival; Moon Patrol; Phoenix; Pole Position; Donkey Kong 2600; Donkey Kong 7800; Kung-Fu Master; Solaris; E.T
NES|koop|2|15|Contra/Probotector; Chip 'n Dale; Life Force; Battletoads; Snake Rattle ’n’ Roll; Turtles II; Snake's Revenge
NES|vs|2|5|Ice Climber
NES|reihum|8|10|Super Mario Bros; Super Mario Bros III; KungFu; Gradius; Paperboy; Paperboy 2; Rad Racer; Mega Man 2; Castlevania
SNES|vs|2|10|Super Mario Kart; Street Fighter II; Rock n Roll Racing; Topgear; Metal Warriors
SNES|vs|4|10|Streetracer
SNES|koop|2|20|Super Probotector; Goof Troop; Joe & Mac 2; Donkey Kong Country; Donkey Kong Country 2; Donkey Kong Country 3; Zombies; The Lost Vikings; Asterix & Obelix
SNES|koop|3|40|Secret of Mana
SNES|reihum|8|10|F-Zero; Parodius; Starwing; Super Ghouls 'n Ghosts; Super R-Type; R-Type 3; Gradius 3; Axelay; Super Mario World; Paperboy 2; Bubsy
Megadrive|koop|2|30|ToeJam & Earl; ToeJam & Earl: Panik auf Funkotron
Megadrive|vs|2|5|Sonic II
Megadrive|reihum|8|10|Sonic; Comix Zone
N64|vs|4|10|Mario Kart 64; Super Smash Bros; Diddy Kong Racing; F-Zero X; Lylat Wars; Beetle Adventure Racing; Chameleon Twist; Pokémon Stadium
N64|vs|4|20|Conker bad fur day; Donkey Kong 64; Quake 2; Superstar Soccer 64; NHL 99; World Cup 98
N64|vs|2|10|Wave Race 64; Cruisin' USA
N64|reihum|8|10|Pokémon Snap
Gamecube|vs|4|10|Mario Kart: Double Dash; Super Smash Bros: Melee Platinum; Star Fox Assault; Metroid Prime 2 Echoes
Gamecube|vs|2|10|SSX Tricky
Saturn|vs|2|5|Virtuafighter; Virtuafighter: Kids; Sega Rally
PS1|vs|2|5|Tekken; Tekken 2; Tekken 3; Toh Shin Den
PS1|vs|2|10|Gran Turismo 2; Need for Speed 3; Speed Freaks; Formel 1 97
PS1|vs|4|30|Frontschweine; Hogs of War
PS1|koop|2|20|Metal Slug X; Rapid Reload; In the Hunt; Hercs Adventure
PS1|reihum|8|10|Crash Bandicoot 2: Cortex Strikes Back; Pepsi Man; Time Crisis; Wipeout; Wipeout 2; PGA Tour 97; Road Rash; Rayman; Einhänder
Ps2|vs|2|5|Tekken 5; Soulcalibur 2; Soulcalibur 3; DragonBall Z: Budokai Platinum; DragonBall Z: Budokai 2 Platinum; DragonBall Z: Budokai Tenkaichi; DragonBall Z: Budokai Tenkaichi 2; Naruto Ultimate Ninja; Naruto: Ultimate Ninja 2
Ps2|vs|2|10|Tony Hawk's Pro Skater 3; Tony Hawk's Pro Skater 4; Tony Hawk's Underground; Tony Hawk's Underground 2; Need for Speed: Most Wanted; Need for Speed: Underground; Need for Speed: Underground 2; Midnight Club 3: Dub Edition; Auto Modellista; Formel Eins 04; Juiced; Red Faction; Unreal Tournament; Katamari
Ps2|vs|4|20|Pro Evolution Soccer; FIFA Football 2002; FIFA Football 2005; FIFA Street; This is Football 2002; Simpsons - Hit and Run; GoldenEye: Rogue Agent
Ps2|koop|2|40|Baldurs Gate Dark Alliance 1+2; Metal Slug 5; Serious Sam: Next Encounter
Ps2|koop|4|40|Champions of Norrath
Ps2|reihum|8|10|Eye Toy Play; SingStar: Die Toten Hosen; RTL Skispringen 2003; RTL Biathlon 2007; Ski Alpin 2006
PS3|vs|4|15|Call of Duty Modern Warfare; Call of Duty Modern Warfare 2; Call of Duty: Black Ops; Call of Duty: Black Ops 2; Call of Duty: World at War
PS3|vs|2|5|DragonBall Z: Burst Limit
PS3|koop|4|20|Little Big Planet; AC/DC Live: Rockband
PS3|koop|2|20|Rocksmith 2014
PS4|koop|2|40|Borderlands 3
PS5|vs|4|15|FIFA 22
Switch|koop|2|20|Cuphead; Children of Morta; Super Mario Odyssey
Switch|koop|4|20|Brotato
Switch|reihum|8|10|Ring Fit Adventure (mit Ring)
Xbox|vs|4|15|Halo; Halo 2; Conker: Live & Reloaded; Jet Set Radio Future; Unreal Championship
Xbox|vs|2|10|Star Wars Battlefront; Star Wars Battlefront II; Need for Speed Underground; Need for Speed Underground 2; Unreal Championship 2
Xbox360|vs|4|15|Halo 3; Halo 4; Call of Duty: Black Ops 2
Xbox360|vs|2|5|Dead or Alive 5
Xbox360|koop|4|15|Guitar Hero: Warriors of Rock
Xbox360|koop|2|40|Halo 3: ODST; Halo: Combat Evolved Anniversary; Kameo: Elements of Power; Fable 2
Amiga 500|reihum|8|10|Turrican; Turrican 2; Soccer Kid
GB|reihum|8|5|Tetris; Dr.Mario; Super Mario Land
NDS|reihum|8|5|Sophies Freunde: Modern Dance
`;

// Hausregel fürs jeweilige Spiel – sonst kommt eine allgemeine
const MISSIONEN = {
  'Mario Kart 64': 'Block Fort, drei Ballons. Wer zuerst raus ist, holt Getränke.',
  'Super Mario Kart': '50 ccm, Rainbow Road. Jeder Sturz wird laut mitgezählt.',
  'Mario Kart: Double Dash': 'Zwei pro Kart. Nach jeder Runde wird getauscht.',
  'Super Smash Bros': 'Alle nehmen denselben Charakter. Fünf Leben, keine Ausreden.',
  'Super Smash Bros: Melee Platinum': 'Zufallscharakter, drei Leben. Beschweren kostet ein Leben.',
  'Street Fighter II': 'Best of 3. Der Verlierer wählt die nächsten beiden Kämpfer.',
  'Bowling': 'Ein komplettes Spiel pro Person. Siegerpose ist Pflicht.',
  'Decathlon': '100 Meter. Wer danach noch normal atmet, hat nicht alles gegeben.',
  'Pac-Man': 'Ein Leben pro Person. Höchste Punktzahl gewinnt.',
  'E.T': 'Wer länger als drei Minuten durchhält, gewinnt automatisch Respekt.',
  'Combat': 'Panzer, zwei Minuten sechzehn. Revanche ist erlaubt, aber nur eine.',
  'Contra/Probotector': 'So weit wie möglich ohne den 30-Leben-Code. Beim Pad weitergeben nicht verhandeln.',
  'Battletoads': 'Bis zum Turbotunnel. Wer dort zuerst flucht, gibt das Pad ab.',
  'Ice Climber': 'Wer zuerst oben ist, gewinnt den Berg. Drei Berge.',
  'Super Mario Bros': 'Ein Leben, dann geht das Pad weiter. Weiteste Welt gewinnt.',
  'Tekken 3': 'Best of 3, Zufallskämpfer. Wer Eddy wählt, spielt mit einer Hand.',
  'Eye Toy Play': 'Fensterputzen. Höchste Punktzahl gewinnt, Publikum darf nicht ins Bild.',
  'SingStar: Die Toten Hosen': 'Ein Lied pro Person. Das Publikum wählt den Song.',
  'RTL Skispringen 2003': 'Zwei Sprünge pro Person. Alle anderen machen die Windgeräusche.',
  'Sophies Freunde: Modern Dance': 'Ein Tanz pro Person, todernst. Lachen ist ein Punkt Abzug.',
  'Tetris': 'Ein Durchgang pro Person. Meiste Linien gewinnt.',
  'Pokémon Stadium': 'Nur Minispiele. Drei Siege reichen.',
  'Pokémon Snap': 'Eine Fahrt pro Person. Bestes Foto des Abends gewinnt.',
  'Conker bad fur day': 'Mehrspieler, Modus per Zufall. Zehn Minuten.',
  'ToeJam & Earl': 'Bis Level 5. Wer runterfällt, entschuldigt sich beim anderen.',
  'Pro Evolution Soccer': 'Ein Spiel, zehn Minuten. Keine Superteams.',
  'FIFA 22': 'Ein Spiel, sechs Minuten pro Halbzeit. Teams werden ausgelost.',
  'Frontschweine': 'Eine Schlacht. Wer sich selbst sprengt, scheidet mit Würde aus.',
  'Tekken 5': 'Gewinner bleibt sitzen. Drei Siege am Stück beenden die Runde.',
  'Streetracer': 'Alle gleichzeitig, drei Rennen. Wer Letzter wird, wählt die nächste Strecke.'
};
const MISSION_ALLG = {
  vs: ['Best of 3. Wer verliert, wählt beim nächsten Mal zuerst.', 'Drei Runden. Der letzte Platz holt Getränke.', 'Gewinner bleibt sitzen, der Nächste fordert ihn heraus.'],
  koop: ['Zusammen so weit wie möglich. Nach jedem Game Over wird getauscht.', 'Ein Level ohne Schuldzuweisungen. Danach sind sie erlaubt.'],
  reihum: ['Ein Leben pro Person, dann geht das Pad weiter.', 'Jeder hat fünf Minuten. Bestes Ergebnis gewinnt.', 'Höchste Punktzahl gewinnt. Tipps aus dem Publikum sind verboten.']
};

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
