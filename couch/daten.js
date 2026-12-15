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
