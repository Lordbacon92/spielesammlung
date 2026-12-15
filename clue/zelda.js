// CLUE – Zelda. G(id, Titel, Zuordnung, Teile)
// Teile: lieder [Name, Tasten, Wirkung, Wo] · loesung [Kapitel, [Schritte], Boss?] · liste [Name, Text] · tabelle
const GUIDES = [];
const G = (id, t, zu, teile) => GUIDES.push({ id, t, zu, teile });

G('oot', 'Zelda: Ocarina of Time', [['N64', /ocarina of time/], ['3DS', /ocarina of time/]], [
{ art: 'lieder', t: 'Lieder', l: [
  ['Zeldas Wiegenlied', 'cl cu cr cl cu cr', 'Beweist, dass du zur Königsfamilie gehörst. Überall probieren, wo ein Triforce am Boden ist.', 'Impa, nach dem Treffen mit Zelda im Schloss'],
  ['Eponas Lied', 'cu cl cr cu cl cr', 'Ruft Epona. Kühe geben dafür Milch.', 'Malon auf der Lon-Lon-Farm, als Kind'],
  ['Salias Lied', 'cd cr cl cd cr cl', 'Gespräch mit Salia. Muntert Darunia auf und überzeugt Mido.', 'Salia auf der Waldlichtung, nach dem Treffen mit Zelda'],
  ['Hymne der Sonne', 'cr cd cu cr cd cu', 'Macht Tag zu Nacht und umgekehrt. Lähmt Zombies.', 'Königsgrab auf dem Friedhof von Kakariko. Kann man verpassen'],
  ['Hymne der Zeit', 'cr A cd cr A cd', 'Öffnet das Zeitportal. Lässt blaue Zeitblöcke verschwinden.', 'Zelda, sobald du die Okarina der Zeit aus dem Burggraben holst'],
  ['Hymne des Sturms', 'A cd cu A cd cu', 'Lässt es regnen. Öffnet versteckte Löcher und leert den Brunnen.', 'Mann in der Windmühle von Kakariko, als Erwachsener'],
  ['Menuett des Waldes', 'A cu cl cr cl cr', 'Teleport zum Waldtempel', 'Shiek auf der Waldlichtung'],
  ['Bolero des Feuers', 'cd A cd A cr cd cr cd', 'Teleport zum Feuertempel', 'Shiek im Todeskrater, an der Brücke'],
  ['Serenade des Wassers', 'A cd cr cr cl', 'Teleport zum Hylia-See', 'Shiek in der Eishöhle, nach den Eisenstiefeln'],
  ['Nocturne des Schattens', 'cl cr cr A cl cr cd', 'Teleport zum Friedhof', 'Shiek in Kakariko, nach Wald-, Feuer- und Wassertempel'],
  ['Requiem der Geister', 'A cd A cr cd A', 'Teleport zum Wüstenkoloss', 'Shiek am Wüstenkoloss'],
  ['Kantate des Lichts', 'cu cr cu cr cl cu', 'Teleport zur Zitadelle der Zeit', 'Shiek in der Zitadelle, nach dem Waldtempel'],
  ['Vogelscheuchenlied', '', 'Frei wählbar, acht Töne. Als Kind am Hylia-See vorspielen, als Erwachsener wiederholen. Danach taucht die Vogelscheuche als Enterhaken-Ziel auf.', 'Vogelscheuche Pierre am Hylia-See']
]},
{ art: 'loesung', t: 'Komplettlösung', l: [
  ['Kokiri-Wald', ['Das Kokiri-Schwert liegt hinter dem Krabbelloch auf dem Übungsplatz im Südwesten. Dort der rollenden Kugel ausweichen und die Truhe öffnen.', '40 Rubine sammeln: unter Steinen, im hohen Gras, auf den Stegen. Im Laden den Deku-Schild kaufen.', 'Mit Schwert und Schild lässt Mido dich zum Deku-Baum.']],
  ['Im Deku-Baum', ['An den Ranken nach oben. In der Truhe liegt die Feenschleuder.', 'Ganz nach oben und mittig auf das große Spinnennetz am Boden springen. Es reißt, du landest im Keller.', 'Deku-Stab an einer Fackel anzünden und damit Spinnweben verbrennen.', 'Die drei Deku-Händler vor dem Boss in der Reihenfolge 2, 3, 1 treffen.'], 'Königin Gohma: Auge anvisieren, warten, bis es rot leuchtet, mit der Schleuder treffen. Dann mit dem Schwert zuschlagen. Larven sofort erledigen.'],
  ['Schloss Hyrule', ['Malon vor dem Schloss ansprechen, sie gibt dir das seltsame Ei. Bis zum Morgen warten, dann schlüpft ein Huhn.', 'An den Wachen vorbei über Ranken und Mauer zum Seitentor. Talon mit dem Huhn wecken.', 'Seine zwei Kisten vor das Wasserloch schieben und hineinkriechen.', 'Im Garten an den Patrouillen vorbei zu Zelda. Du bekommst ihren Brief und von Impa Zeldas Wiegenlied.']],
  ['Lon-Lon-Farm (freiwillig, lohnt sich)', ['Mit Malon in der Koppel reden, dann die Okarina auspacken: Eponas Lied.', 'Talon im Haus ansprechen und seine drei Superhühner aus der Schar finden. Belohnung: eine Flasche.']],
  ['Verlorene Wälder', ['Weg zur Waldlichtung: rechts, links, rechts, links, geradeaus, links, rechts. Merkhilfe: Wo die Musik lauter wird, geht es weiter.', 'Durchs Labyrinth zu Salia. Sie bringt dir Salias Lied bei.']],
  ['Kakariko und Goronia', ['Der Wache am Nordtor Zeldas Brief zeigen, dann auf den Todesberg.', 'Im Laden von Kakariko den Hylia-Schild kaufen. Als Kind schützt er vor allem gegen herabfallende Steine.', 'In Goronia ganz unten vor Darunias Tür Zeldas Wiegenlied spielen. Drinnen Salias Lied: Du bekommst das Goronen-Armband.', 'Damit am Vorsprung über Dodongos Höhle eine Donnerblume nehmen und auf den verschlossenen Eingang werfen.']],
  ['Dodongos Höhle', ['Die Bombentasche liegt oben über der Haupthalle.', 'Auf der Brücke über dem großen Schädel Bomben in beide Löcher fallen lassen, genau in die Augen. Das Maul öffnet sich.', 'Hinter dem Maul den Boden in der Mitte sprengen, um zum Boss zu kommen.'], 'König Dodongo: Bombe ins Maul werfen, wenn er einatmet, dann mit dem Schwert angreifen. Wenn er rollt, ganz an die Außenwand stellen.'],
  ['Zum Fischvolk der Zoras', ['Vor der großen Feenquelle auf dem Todesberg-Gipfel Zeldas Wiegenlied spielen: Wirbelattacke.', 'Zora-Fluss hoch bis zum Wasserfall, dort Zeldas Wiegenlied spielen.', 'Tauchspiel am Wasserfall gewinnen: Silberne Schuppe. Damit durch den Tunnel zum Hylia-See tauchen und die Flasche mit Rutos Brief holen.', 'Brief dem König geben. Einen Fisch in die Flasche, vor Jabu-Jabus Maul freilassen.']],
  ['Jabu-Jabus Bauch', ['Ruto tragen. Sie dient auch als Gewicht für Schalter.', 'Der Bumerang kappt die farbigen Fangarme, die Wege versperren.'], 'Barinade: erst mit dem Bumerang die Fangarme oben kappen, dann die Quallen, dann den Körper lähmen und zuschlagen.'],
  ['Zitadelle der Zeit', ['Mit allen drei heiligen Steinen zum Schloss. Nach der Szene mit Ganondorf die Okarina der Zeit aus dem Burggraben holen.', 'In der Zitadelle vor dem Altar die Hymne der Zeit spielen und das Master-Schwert ziehen. Du wachst sieben Jahre später auf.', 'Vorher noch erledigen: Hymne der Sonne aus dem Königsgrab.']],
  ['Enterhaken und Epona', ['Auf dem Friedhof von Kakariko ins offene Grab. Boris\' Geist beim Wettrennen folgen: Enterhaken.', 'Auf dem Rückweg kommst du in die Windmühle. Dem Mann dort die Okarina zeigen: Hymne des Sturms.', 'Auf der Lon-Lon-Farm Ingo Geld geben, Eponas Lied spielen und ihn zweimal im Rennen schlagen. Danach über den Zaun springen.']],
  ['Waldtempel', ['Mido in den Verlorenen Wäldern Salias Lied vorspielen. Hinter den Moblins bringt dir Shiek das Menuett bei, dann per Enterhaken an den Ast über der Treppe.', 'Vier Geisterschwestern haben die Fackeln gestohlen. Zwei verstecken sich in Gemälden: mit dem Bogen abschießen. Eine stellt ein Würfelpuzzle, die vierte teilt sich auf, die echte dreht sich beim Erscheinen.', 'Verdrehte Gänge lassen sich mit einem Pfeil auf den Augenschalter begradigen. Neuer Gang, neue Räume.', 'Alle vier Fackeln brennen: Aufzug zum Boss.'], 'Phantom-Ganon: In welchem Bild wird er größer? Pfeil drauf. Danach Energiekugeln mit dem Schwert zurückschlagen und nachsetzen.'],
  ['Feuertempel', ['In Goronia den rollenden Goronen mit einer Bombe stoppen und ihm sagen, dass du Angst hast oder wegen des Drachen fragst: Goronen-Rüstung.', 'In Darunias Zimmer die Statue wegziehen, dahinter geht es zum Todeskrater.', 'Jeden gefangenen Goronen befreien, dahinter liegen Schlüssel.', 'Der Stahlhammer wartet weit oben. Damit die Säulen und rostigen Schalter bearbeiten.'], 'Volvagia: Sobald der Drache aus einem Lavaloch schaut, Hammer auf den Kopf, dann Schwert.'],
  ['Eishöhle', ['Als Erwachsener in Zoras Quelle über die Eisschollen. Goronen-Rüstung hilft hier nicht, also Zeit sparen.', 'Blaues Feuer in Flaschen füllen, damit schmilzt rotes Eis. Mindestens eine Flasche voll mitnehmen.', 'Nach dem Weißwolf: Eisenstiefel und Serenade des Wassers. Mit dem blauen Feuer den Zora-König auftauen, er schenkt dir die Zora-Rüstung.']],
  ['Wassertempel', ['Der Wasserstand ändert sich an drei Stellen mit einem Triforce: dort Zeldas Wiegenlied spielen. Es gibt unten, Mitte und oben.', 'Bei jedem Wasserstand erst alle erreichbaren Räume leeren, dann ändern.', 'Der Schlüssel, den fast alle übersehen: Im mittleren Turm das Wasser auf „Mitte“ stellen. Unter dem aufgestiegenen Holzblock ist ein Loch im Boden, dort mit Eisenstiefeln hinunter.', 'Nach Schwarzer Link liegt der Langhaken bereit. Mit ihm zum Boss über die rutschigen Rampen.'], 'Schwarzer Link: Mit Hammer oder Dins Feuer ist er viel leichter als mit dem Schwert. Morpha: In einer Ecke stehen, den roten Kern mit dem Langhaken herausziehen und schlagen.'],
  ['Grund des Brunnens', ['Nach den drei Tempeln brennt Kakariko. Shiek lehrt dich die Nocturne.', 'Zurück in die Kindheit (Schwert in der Zitadelle zurückstecken). In der Windmühle die Hymne des Sturms spielen, der Brunnen läuft leer.', 'Viele Wände sind Trugbilder. Einfach durchlaufen. Im Keller warten Löcher im Boden, die du erst mit dem Auge der Wahrheit siehst.'], 'Zwischenboss Todeshand: Von einem Arm packen lassen, befreien, warten, bis der Kopf sich senkt, dann zuschlagen. Danach gehört dir das Auge der Wahrheit.'],
  ['Schattentempel', ['Per Nocturne zum Eingang. Mit Dins Feuer alle Fackeln gleichzeitig anzünden. Den Zauber gibt es als Kind bei der Fee neben dem Schloss.', 'Das Auge der Wahrheit zeigt echte Wände, Plattformen und Hände an der Decke.', 'Gleitstiefel gibt es nach der zweiten Todeshand. Danach sind die breiten Abgründe kein Problem mehr.', 'Auf dem Schiff Zeldas Wiegenlied spielen. Bevor es sinkt, links abspringen.'], 'Bongo Bongo: erst beide Hände mit Pfeilen lähmen, dann mit dem Auge der Wahrheit das rote Auge abschießen und zuschlagen.'],
  ['Gerudo-Festung', ['Über die kaputte Brücke springt Epona, oder du nimmst den Langhaken.', 'Vier Zimmerleute befreien. Vor jeder Zelle kämpfst du gegen eine Gerudo. Wachen lassen sich mit dem Bogen betäuben.', 'Danach hast du den Gerudo-Pass.', 'Geisterwüste: erst den Fahnen nach, ab dem Steinhaus mit dem Auge der Wahrheit dem Geist folgen.']],
  ['Geistertempel', ['Beim Koloss das Requiem lernen, dann als Kind zurückkehren und damit herteleportieren.', 'Kinderhälfte (links durchs Krabbelloch): Krafthandschuhe aus Silber.', 'Erwachsenenhälfte: mit den Handschuhen den Block schieben. Ziel ist der Spiegelschild, damit Sonnenlicht auf Schalter lenken.'], 'Twinrova: Feuer mit dem Spiegelschild auf die Eishexe lenken und umgekehrt. In der zweiten Phase dreimal dasselbe Element auffangen, dann entlädt sich der Schild von selbst. Danach zuschlagen.'],
  ['Ganons Schloss', ['In der Zitadelle der Zeit bekommst du von Zelda die Lichtpfeile.', 'Sechs Barrieren, eine pro Tempel. Am Ende jedes Wegs einen Lichtpfeil auf den Kern.', 'Im Schattenteil liegen die goldenen Handschuhe, damit kommst du im Lichtteil weiter. Mit ihnen hebst du draußen rechts vom Schloss den riesigen Stein, dahinter verdoppelt eine Fee deine Verteidigung.'], 'Ganondorf: seine Energiekugel zurückschlagen, Lichtpfeil, zuschlagen. Nach der Flucht kommt Ganon: Lichtpfeil ins Gesicht, dann den Schwanz treffen. Solange das Master-Schwert weg ist, den Hammer nehmen.']
]},
{ art: 'liste', t: 'Biggorons Schwert', l: [
  ['1. Ei', 'Als Erwachsener die Hühnerfrau in Kakariko ansprechen. Am nächsten Tag schlüpft ein Huhn.'],
  ['2. Huhn wecken lassen', 'Talon schläft in einem Haus in Kakariko. Huhn benutzen, danach der Hühnerfrau zeigen: Du bekommst Henni, das blaue Huhn.'],
  ['3. Verlorene Wälder', 'Dem schlafenden Mann am Anfang der Wälder das blaue Huhn zeigen. Er gibt dir einen Pilz.'],
  ['4. Zeitdruck: 3 Minuten', 'Pilz zur Hexe hinter dem Trankladen in Kakariko bringen. Dafür gibt es eine Medizin.'],
  ['5. Wieder in den Wald', 'Der Mann ist weg, ein Mädchen steht dort. Medizin gegen Säge tauschen.'],
  ['6. Gerudotal', 'Säge zum Boss der Zimmerleute im Zelt auf der anderen Seite der Schlucht. Du bekommst ein zerbrochenes Schwert.'],
  ['7. Todesberg-Gipfel', 'Biggoron das Schwert geben. Er braucht Augentropfen und gibt dir ein Rezept.'],
  ['8. Zora-König', 'Rezept zeigen, du bekommst den Glotzfrosch. Ab jetzt 3 Minuten zum Labor am Hylia-See. Nicht teleportieren.'],
  ['9. Labor am Hylia-See', 'Frosch gegen Augentropfen. 4 Minuten bis zum Todesberg, am besten mit Epona.'],
  ['10. Abholen', 'Biggoron gibt dir einen Abholschein. Nach drei Tagen wiederkommen (Hymne der Sonne hilft): Biggorons Schwert.']
]},
{ art: 'liste', t: 'Masken', l: [
  ['So geht es los', 'Als Kind der Wache in Kakariko Zeldas Brief zeigen, dann öffnet der Maskenladen in Hyrule-Stadt. Immer eine Maske verkaufen, Geld zurückbringen, nächste holen.'],
  ['1. Fuchsmaske', 'An die Wache am Tor zum Todesberg'],
  ['2. Schädelmaske', 'An das Horror Kid in den Verlorenen Wäldern: am Eingang links, auf dem Baumstumpf. Vorher Salias Lied spielen.'],
  ['3. Geistermaske', 'An den Jungen, der tagsüber auf dem Friedhof von Kakariko herumläuft'],
  ['4. Hasenohren', 'An den Läufer in der Hylianischen Steppe. Kommt erst, wenn du alle drei heiligen Steine hast. Er füllt dir die Börse.'],
  ['Belohnung: Maske der Wahrheit', 'Damit verstehst du die Mythensteine. Dazu gibt es Goronen-, Zora- und Gerudo-Maske zum Ausleihen.']
]},
{ art: 'liste', t: 'Flaschen und Feen', l: [
  ['Flasche 1: Kakariko', 'Als Kind alle sieben Hühner der Hühnerfrau einfangen'],
  ['Flasche 2: Lon-Lon-Farm', 'Talons Spiel mit den drei Superhühnern gewinnen'],
  ['Flasche 3: Hylia-See', 'Rutos Brief am Grund des Sees. Nach der Übergabe an den König bleibt die Flasche leer dir.'],
  ['Flasche 4: Nachtschwärmer', 'Als Erwachsener alle zehn großen Geister in der Steppe vom Pferd aus abschießen und beim Geisterhändler in der Stadt abgeben'],
  ['Wirbelattacke', 'Große Fee auf dem Gipfel des Todesbergs'],
  ['Doppelte Magie', 'Große Fee im Todeskrater, hinter den Felsen. Als Erwachsener mit dem Hammer.'],
  ['Dins Feuer', 'Große Fee neben Schloss Hyrule, als Kind, Felsen sprengen'],
  ['Farores Donnersturm', 'Große Fee in Zoras Quelle, Wand sprengen'],
  ['Nayrus Umarmung', 'Große Fee am Wüstenkoloss, Wand zwischen den Palmen sprengen']
]}]);

G('mm', "Zelda: Majora's Mask", [['N64', /majoras mask/], ['3DS', /majoras mask/]], [
{ art: 'lieder', t: 'Lieder', l: [
  ['Hymne der Zeit', 'cr A cd cr A cd', 'Zurück zum ersten Tag. Auf dem N64 wird dabei gespeichert. Masken und wichtige Gegenstände bleiben, Rubine, Pfeile und Bomben sind weg.', 'Sobald du dem Horror Kid die Okarina abnimmst'],
  ['Hymne der Zeit, rückwärts', 'cd A cr cd A cr', 'Die Zeit läuft langsamer. In jedem Durchgang als Erstes spielen!', 'Kannst du sofort, sagt dir aber keiner'],
  ['Hymne der Zeit, jeder Ton doppelt', 'cr cr A A cd cd', 'Springt auf die nächste 6-Uhr-Marke, morgens oder abends', 'Kannst du sofort'],
  ['Sonate der Befreiung', 'cl cr cd cl cr cd', 'Erlöst gequälte Seelen und macht daraus Masken', 'Maskenhändler im Uhrturm'],
  ['Gesang des Fluges (Song of Soaring)', 'cd cl cu cd cl cu', 'Teleport zu jeder Eulenstatue, die du mit dem Schwert aktiviert hast', 'Steintafel im Sumpf, kurz vor dem Deku-Palast, neben der Eule'],
  ['Eponas Lied', 'cu cl cr cu cl cr', 'Ruft Epona', 'Romani auf der Ranch, am ersten Tag'],
  ['Hymne des Sturms', 'A cd cu A cd cu', 'Regen. Lässt Wundererbsen wachsen, löst Flüche.', 'Im Grab auf dem Friedhof von Ikana, erste Nacht, mit der Maske des Hauptmanns'],
  ['Sonate des Erwachens (Sonata of Awakening)', 'cu cl cu cl A cr A', 'Öffnet den Dämmerwald-Tempel. Als Deku spielen.', 'Gefangener Affe im Deku-Palast'],
  ['Goronisches Schlummerlied', 'A cr cl A cr cl cr A', 'Schläfert Goronen ein. Als Gorone spielen.', 'Anfang vom alten Goronen, Rest von seinem weinenden Sohn'],
  ['Bossa Nova der Kaskaden', 'cl cu cl cr cd cl cr', 'Weckt die Riesenschildkröte. Als Zora spielen.', 'Sieben Zora-Eier im Labor der Schädelbucht'],
  ['Elegie der Leere (Elegy of Emptiness)', 'cr cl cr cd cr cu cl', 'Hinterlässt eine Statue von dir, die Schalter gedrückt hält. Geht in jeder Gestalt.', 'König Igos in der Burg von Ikana'],
  ['Ruf der Giganten (Oath to Order)', 'cr cd A cd cr cu', 'Ruft die vier Giganten. Nur auf dem Uhrturm in der letzten Nacht.', 'Nach dem ersten besiegten Tempel-Boss']
]},
{ art: 'loesung', t: 'Komplettlösung', l: [
  ['Die ersten drei Tage als Deku', ['In Unruh-Stadt die verirrte Fee fangen: tagsüber am Waschplatz, nachts im Osten. Zur Feenquelle im Norden bringen, dafür gibt es Magie.', 'Den Ballon im Norden mit einer Seifenblase abschießen und mit der Bomber-Bande Verstecken spielen. Alle fünf finden, dann bekommst du den Code fürs Versteck. Er ist in jedem Spielstand anders.', 'Durchs Versteck zur Sternwarte. Durchs Fernrohr schauen, am Uhrturm entdeckst du das Horror Kid. Danach die Mondträne aufheben.', 'Mondträne dem Deku-Händler vor dem Uhrturm geben. Seine Blume bringt dich nach oben zur Plattform.', 'Dritter Tag, Mitternacht: Der Turm öffnet sich. Mit einer Seifenblase die Okarina aus der Hand des Horror Kids schießen, dann die Hymne der Zeit spielen.', 'Im Uhrturm lehrt dich der Maskenhändler die Sonate der Befreiung. Du wirst wieder Link.']],
  ['Immer zuerst', ['Hymne der Zeit rückwärts spielen. So hast du dreimal so viel Zeit.', 'Rubine auf die Bank im Westen von Unruh-Stadt. Das Guthaben überlebt die Zeitreise.', 'Jede Eulenstatue mit dem Schwert aktivieren.', 'Ist ein Boss einmal besiegt, kannst du ihn später am Tempeleingang direkt erneut herausfordern.']],
  ['Süden: Sumpf und Deku-Palast', ['Im Wald hinter dem Sumpf liegt die Hexe Koume. Von ihrer Schwester Kotake im Trankladen einen roten Trank holen und ihr bringen. Danach fährst du gratis Boot.', 'Im Deku-Palast als Deku an den Wachen vorbei in den Innenhof, über die Blumen nach oben in den Käfigraum des Affen.', 'Dem Affen als Deku die Okarina zeigen, er bringt dir die Sonate des Erwachens bei.', 'In Dämmerwald als Deku auf der Plattform die Sonate spielen. Der Tempel steigt auf.']],
  ['Dämmerwald-Tempel', ['Viel fliegen als Deku, dazwischen Fackeln anzünden.', 'Der Bogen wartet nach dem Dinolfos. Mit Pfeilen durch Feuer schießen zündet entfernte Fackeln an.', 'Das giftige Wasser wird sauber, sobald die Fackel im Hauptraum brennt.'], 'Odolwa: mit Pfeilen lähmen, dann zuschlagen. Oder als Deku aus der Blume Nüsse auf ihn werfen. Danach die Deku-Prinzessin in eine Flasche und zum Palast bringen.'],
  ['Norden: Pic Hibernia', ['Die Eiszapfen am Weg mit Pfeilen abschießen, den Schneeball als Nächstes mit einer Bombe.', 'Im Bergdorf der Eule über unsichtbare Plattformen folgen: Auge der Wahrheit.', 'Damit siehst du den Geist von Darmani. Ihm zu seinem Grab folgen, Sonate der Befreiung spielen: Goronen-Haut.', 'Hinter dem Grab entsteht heißes Quellwasser. Damit den eingefrorenen Alten auf dem Weg zum Goronendorf auftauen, er gibt dir den Anfang des Schlummerlieds. Den Rest bringt dir sein weinender Sohn im Schrein bei.', 'Auf dem schmalen Grat zum Tempel bläst ein unsichtbarer Gorone. Schlummerlied spielen, dann rollen.']],
  ['Tempel des Pic Hibernia', ['In der Mitte steht eine Säule. Von ganz oben kann ein Gorone mit Schlägen Stücke herausbrechen, sie wird kürzer.', 'Feuerpfeile schmelzen das Eis vor den Türen.', 'Als Gorone mit Stacheln über Rampen rollen, das frisst Magie.'], 'Goht: erst mit Feuerpfeil auftauen, dann als Gorone rollend jagen und rammen. Magie-Krüge am Rand einsammeln.'],
  ['Ranch und Epona', ['Der Felsen auf der Milchstraße ist erst am dritten Tag weg. Früher geht es mit einem Pulverfass: Das bekommst du als Gorone beim Bombenhändler im Goronendorf, sobald dort nach dem Tempel Frühling ist.', 'Am ersten Tag mit Romani üben, sie bringt dir Eponas Lied bei.', 'Nachts ab 2 Uhr die Kühe gegen die Besucher verteidigen, bis die Sonne aufgeht: Flasche mit Milch.']],
  ['Westen: Schädelbucht', ['Mit Epona über den Zaun zum Strand. Den verletzten Zora im Wasser an Land schieben und die Sonate der Befreiung spielen: Zora-Schuppen.', 'Sieben Eier holen: vier in der Piratenfestung, drei an der Felsnadel bei den Seeschlangen. Ein Ei pro Flasche.', 'In der Festung liegt auch der Enterhaken. Das Bienennest im Thronsaal abschießen, dann fliehen alle.', 'Eier ins Labor bringen, aus ihnen wird ein Lied. Als Zora vor Lulu spielen, die Schildkröte erwacht. Mit dem Enterhaken an ihre Palmen.']],
  ['Tempel der Schädelbucht', ['Rohre folgen: Grün und Rot führen Wasser, Ventile schalten sie. In jedem Raum schauen, wohin das Rohr läuft.', 'Eispfeile machen aus Wasser Plattformen und stoppen Wasserräder.', 'Im großen Strudel das Wasserrad umkehren, dann erreichst du neue Gänge.'], 'Gyorg: von der Plattform aus mit Pfeilen lähmen, dann als Zora mit elektrischem Schild rammen. Sofort wieder raus aus dem Wasser.'],
  ['Osten: Ikana', ['Garos Maske für den Weg in die Schlucht: beim Pferderennen gegen die Gorman-Brüder gewinnen.', 'Friedhof: Den riesigen Skelett-Hauptmann mit der Sonate des Erwachens wecken und jagen. Seine Maske lässt Skelette gehorchen. In der ersten Nacht ein Grab öffnen lassen: Hymne des Sturms.', 'In der Höhle am trockenen Fluss den Sturm spielen, dann dreht sich das Haus mit der Spieluhr. Pamelas Vater erlösen: Gibdo-Maske.', 'Brunnen: Gibdos wollen Dinge wie Bohnen, Bomben, Fisch, Wasser und Milch. Am Ende gibt es den Spiegelschild.', 'Burg von Ikana: mit dem Schild Licht lenken, König Igos besiegen, Elegie lernen.']],
  ['Felsenturm', ['Beim Aufstieg mit der Elegie Statuen von Link, Gorone, Zora und Deku auf Schalter stellen.', 'Im Tempel findest du die Lichtpfeile.', 'Vor dem Tempel einen Lichtpfeil auf den roten Edelstein: Alles steht kopf. Danach neue Wege gehen. Noch ein Pfeil dreht es zurück.'], 'Twinmold: Die Maske des Giganten aufsetzen und die Köpfe oder Schwanzspitzen schlagen. Frisst Magie, die Steinblöcke liefern Nachschub.'],
  ['Der Mond', ['Letzte Nacht, Mitternacht, Uhrturm: Ruf der Giganten spielen.', 'Vorher auffüllen: Feen in Flaschen, Pfeile, Romanis Milch für endlose Magie.', 'Auf dem Mond geben dir die Kinder vier Prüfungen gegen deine Masken. Wer alle zwanzig normalen Masken verschenkt, bekommt die Maske der grimmigen Gottheit.'], 'Majora: erst die Maske mit Pfeilen lähmen und ihren Rücken treffen. Dann der Tänzer: Pfeile, zuschlagen. Zuletzt die Peitschenform: Abstand halten, Lichtpfeile. Mit der grimmigen Gottheit ist alles in einer Minute vorbei.']
]},
{ art: 'liste', t: 'Alle 24 Masken', l: [
  ['Deku-Schale', 'Uhrturm. Beim Maskenhändler, nachdem du die Okarina zurückhast.'],
  ['Goronen-Haut', 'Goronengrab im Norden. Mit dem Auge der Wahrheit Darmani folgen, Sonate der Befreiung spielen.'],
  ['Zora-Schuppen', 'Schädelbucht. Mikau an Land bringen, Sonate der Befreiung spielen.'],
  ['Maske der großen Fee', 'Feenquelle im Norden von Unruh-Stadt. Als Link noch einmal mit der verirrten Fee hin. Zieht Feen in Tempeln an.'],
  ['Ka-Bumm-Maske', 'Norden von Unruh-Stadt, erste Nacht um Mitternacht. Den Dieb stoppen, der der alten Frau die Tasche klaut.'],
  ['Kafeis Maske', 'Haus des Bürgermeisters, tagsüber. Mit Frau Aroma sprechen.'],
  ['Bremer Maske', 'Waschplatz, erste oder zweite Nacht. Dem Musiker zuhören.'],
  ['Hasenohren', 'Hühnerstall der Romani-Ranch. Mit der Bremer Maske alle zehn Küken einsammeln. Schneller laufen und weiter springen, beste Maske im Alltag.'],
  ['Kamaros Maske', 'Termina-Ebene im Norden, nachts auf dem Pilzfelsen. Dem Tänzer die Sonate der Befreiung spielen.'],
  ['Steinmaske', 'N64: am Weg nach Ikana. Mit dem Auge der Wahrheit den Soldaten im Steinkreis finden, roten oder blauen Trank geben. 3DS: in der Piratenfestung.'],
  ['Maske der Wahrheit', 'Spinnenhaus im Sumpf. Alle 30 goldenen Skulltulas besiegen.'],
  ['Maske der Düfte', 'Deku-Schrein. Prinzessin zurückbringen, dann dem Butler durchs Labyrinth folgen.'],
  ["Don Geros Maske", 'Bergdorf. Im Goronendorf alle Fackeln anzünden, als Gorone den Kronleuchter treffen, das Fleisch dem frierenden Goronen auf dem Vorsprung bringen.'],
  ['Romani-Maske', 'Ranch. Erst nachts die Kühe verteidigen, dann am zweiten Abend Cremias Milchwagen mit Pfeilen beschützen. Türöffner für die Milchbar.'],
  ['Maske des Zirkusdirektors', 'Milchbar, erste oder zweite Nacht, mit der Romani-Maske. Mit Toto in allen vier Gestalten musizieren.'],
  ['Garos Maske', 'Gorman-Rennbahn. Mit Epona beide Brüder schlagen.'],
  ['Maske des Hauptmanns', 'Friedhof von Ikana. Sonate des Erwachens, den Riesen einholen und besiegen.'],
  ['Gibdo-Maske', 'Haus mit der Spieluhr in Ikana. Pamela herauslocken, hineingehen, ihren Vater mit der Sonate der Befreiung heilen.'],
  ['Maske des Giganten', 'Im umgedrehten Felsenturm. Wirkt nur gegen Twinmold.'],
  ['Fuchsmaske', 'Dritter Tag nachmittags, Hinterzimmer des Ladens. Teil der Geschichte von Anju und Kafei.'],
  ['Maske der Nacht', 'Laden im Westen, letzte Nacht ab 22 Uhr für 500 Rubine. Nur wenn du den Dieb in der ersten Nacht gestoppt hast.'],
  ['Postbotenhut', 'Letzter Tag nach 18 Uhr. Eilbrief von Kafei über den Postboten an Frau Aroma in der Milchbar, danach den Postboten im Osten abpassen.'],
  ['Maske der Liebenden', 'Ganze Geschichte von Anju und Kafei, siehe Abschnitt „Anju und Kafei“'],
  ['Maske der grimmigen Gottheit', 'Auf dem Mond. Alle zwanzig normalen Masken an die Kinder verschenken.']
]},
{ art: 'liste', t: 'Anju und Kafei', l: [
  ['Vorbereitung', 'Kafeis Maske vom Bürgermeisterhaus, Garos Maske und Enterhaken. In diesem Durchgang den Dieb in der ersten Nacht NICHT aufhalten.'],
  ['Tag 1, nachmittags', 'Im Gasthof Anju mit Kafeis Maske ansprechen. Sie will dich um 23:30 Uhr in der Küche treffen.'],
  ['Nacht 1, 23:30 Uhr', 'In der Küche bekommst du einen Brief. Vorher unbedingt in den Gasthof, später ist abgeschlossen.'],
  ['Tag 2, früh', 'Brief in irgendeinen Briefkasten werfen.'],
  ['Tag 2, ab 15 Uhr', 'Am Waschplatz läutet der Postbote. Durch die Hintertür, Kafei gibt dir den Anhänger.'],
  ['Danach', 'Anhänger Anju im Gasthof geben.'],
  ['Tag 3, ab 13 Uhr', 'Im Hinterzimmer am Waschplatz: Fuchsmaske und Eilbrief.'],
  ['Tag 3, 18 Uhr', 'In Ikana beim Versteck des Diebes auf Kafei warten, gemeinsam hinein. Förderband-Rätsel zügig lösen.'],
  ['Tag 3, Nacht', 'Im Gasthof bei Anju warten. Etwa anderthalb Stunden vor Schluss kommt Kafei.']
]}]);

G('alttp', 'Zelda: A Link to the Past', [['SNES', /link to the past/], ['GBA', /link to the past/]], [
{ art: 'loesung', t: 'Komplettlösung', l: [
  ['Prolog', ['Laterne aus der Truhe im Haus nehmen. Rechts vor dem Schloss den Busch hochheben und ins Loch fallen.', 'Schwert vom Onkel. Im Schloss nach unten zu Zelda, Wache mit der Kette erledigen.', 'Im Thronsaal das Regal wegschieben und durch die Kanalisation zur Kirche.', 'Kakariko und Dorfältester Sahasrahla: Das Versteck liegt am Ostpalast.']],
  ['Ostpalast', ['Der Bogen liegt in der großen Truhe.'], 'Armos-Ritter: pro Ritter drei Pfeile. Der letzte wird rot und springt. Belohnung: Amulett des Mutes. Sahasrahla gibt dir danach die Pegasus-Stiefel.'],
  ['Wüstenpalast', ['In der Bibliothek von Kakariko gegen das Regal rennen: Buch Mudora.', 'Damit den Stein am Wüstenpalast lesen. Drinnen gibt es die Krafthandschuhe.'], 'Lanmolas: Köpfe treffen, wenn sie aus dem Sand kommen. Pfeile helfen.'],
  ['Turm von Hera', ['Durch die Höhle auf den Todesberg, dem alten Mann den Weg leuchten: Er schenkt dir den Magischen Spiegel.', 'Mit dem Spiegel über die Schattenwelt zum Turm. Darin liegt die Mondperle. Nicht vergessen!'], 'Moldorm: nur die Schwanzspitze zählt. Wer runterfällt, fängt von vorn an.'],
  ['Master-Schwert', ['Mit allen drei Amuletten in die Verlorenen Wälder. Das echte Schwert steht ganz im Nordwesten.', 'Zurück zum Schloss, Zelda ist entführt. Barriere am Turm mit dem Schwert zerschlagen.'], 'Agahnim: Energiekugeln zurückschlagen. Den Blitz kannst du nicht abwehren, dann zur Seite.'],
  ['Palast der Dunkelheit', ['Schattenwelt, ganz im Osten. Der Affe Kiki öffnet für 110 Rubine.', 'Hammer aus der großen Truhe.'], 'Helmasaurus-König: Maske mit Hammer oder Bomben zertrümmern, dann Pfeile auf den grünen Stein.'],
  ['Sumpfpalast', ['Vorher in der Lichtwelt im Haus am Damm den rechten Hebel ziehen. Dann steht Wasser im Palast.', 'Schwimmflossen kosten 500 Rubine bei König Zora. Enterhaken liegt im Palast.'], 'Arrghus: mit dem Enterhaken die Bällchen abziehen, dann Schwert.'],
  ['Skelettwald', ['Mehrere Eingänge im Boden. Feuerstab holen.', 'Den letzten Eingang mit dem Feuerstab aufbrennen.'], 'Mothula: Der Boden bewegt sich, Stacheln außen. Feuerstab oder Schwert.'],
  ['Versteck der Diebe', ['Im Dorf der Ausgestoßenen an der Gargoyle-Statue ziehen.', 'Das Mädchen im Verlies mitnehmen, aber nicht zum Ausgang. Im Raum darüber ein Loch in den Boden sprengen, damit Licht einfällt.'], 'Blind: Kopf treffen. Abgetrennte Köpfe fliegen weiter und schießen. Vorher Titanhandschuh aus der großen Truhe.'],
  ['Eispalast', ['Mit den Flossen und dem Titanhandschuh über den Hylia-See. Feuerstab oder Bombos-Medaillon ist Pflicht.', 'Das Blaue Gewand halbiert fast den Schaden.'], 'Kholdstare: Eis mit Feuer schmelzen, dann auf die Augen.'],
  ['Wüste der Qualen (Misery Mire)', ['Vor dem Eingang das Äther-Medaillon einsetzen. Es liegt auf dem Todesberg neben dem Turm von Hera, Buch und Master-Schwert nötig.', 'Darin: Somaria-Stab.'], 'Vitreous: erst die kleinen Augen, dann das große mit Schwert und Pfeilen.'],
  ['Schildkrötenfelsen', ['Beben-Medaillon auf dem Felsen einsetzen. Du bekommst es vom Wels im Osten der Schattenwelt, wenn du etwas in den Steinkreis wirfst.', 'Feuer- und Eisstab sind Pflicht. Der Spiegelschild liegt drinnen.'], 'Trinexx: roten Kopf mit Eis, blauen mit Feuer, dann Schwert. Am Ende die leuchtende Mitte treffen.'],
  ['Ganons Turm und Finale', ['Mit allen sieben Kristallen öffnet sich der Turm auf dem Todesberg. Darin liegt das Rote Gewand.', 'Vorher holen: goldenes Schwert und Silberpfeile. Beides gibt es bei der dicken Fee in der Pyramide. Superbombe nach Eispalast und Misery Mire im Bombenladen kaufen, zur Wand der Pyramide führen, Schwert und Bogen in den Brunnen werfen.'], 'Agahnim zu dritt: nur den kräftig gefärbten beachten. Ganon: In der letzten Phase beide Fackeln anzünden, mit dem Schwert treffen, sofort ein Silberpfeil. Vier Treffer.']
]},
{ art: 'liste', t: 'Leicht zu übersehen', l: [
  ['Bombos-Medaillon', 'Steintafel in der Wüste, über die Schattenwelt mit dem Spiegel erreichbar. Buch Mudora und Master-Schwert nötig.'],
  ['Halber Magieverbrauch', 'Links vor der Schmiede in Kakariko die Pflöcke einhämmern, in die Höhle springen, Magiepulver auf den Altar streuen.'],
  ['Zauberpulver', 'Pilz aus den Verlorenen Wäldern zur Hexe nordöstlich vom Schloss bringen, später im Laden abholen.'],
  ['Flasche 1', 'Händler in Kakariko, 100 Rubine'], ['Flasche 2', 'Hinterzimmer der Kneipe in Kakariko, von Norden hinein'],
  ['Flasche 3', 'Mann unter der Brücke östlich von Links Haus, zum Schwimmen'], ['Flasche 4', 'Verschlossene Truhe aus der Schattenwelt-Schmiede zum Mann in der Wüste bringen'],
  ['Magischer Umhang', 'Grab oben rechts auf dem Friedhof. Mit Titanhandschuh über die Schattenwelt oder schweren Stein heben.'],
  ['Flöte und Vogel', 'In der Schattenwelt im Hain mit dem Flötenspieler reden, er gibt dir eine Schaufel. In der Lichtwelt an derselben Stelle graben. Flöte vor dem Wetterhahn in Kakariko spielen: Schnellreise.']
]}]);

G('la', "Zelda: Link's Awakening", [['GBC', /links awakening/], ['GB', /links awakening/], ['Switch', /links awakening/]], [
{ art: 'liste', t: 'Tauschgeschäfte', l: [
  ['1. Yoshi-Puppe', 'Kranspiel im Südosten von Mövendorf, 10 Rubine pro Versuch'],
  ['2. Schleife', 'Puppe an Mamasha, Familienhaus im Norden von Mövendorf'],
  ['3. Hundefutter', 'Schleife an den kleinen Kettenhund im Anbau bei Madame MiouMiou'],
  ['4. Bananen', 'Hundefutter an Krokodil Erwin am Toronga-Strand'],
  ['5. Stock', 'Bananen an den Affen östlich von Schloss Kanalet'],
  ['6. Honigwabe', 'Stock an Tarin in der Urunga-Steppe, unter dem Baum'],
  ['7. Ananas', 'Honigwabe an den Koch-Bären im Zoodorf'],
  ['8. Hibiskus', 'Ananas an Papahl im Tal-Tal-Gebirge'],
  ['9. Brief', 'Hibiskus an Ziege Christine im Zoodorf'],
  ['10. Besen', 'Brief an Dr. Wright am nördlichen Zauberwald'],
  ['11. Angelhaken', 'Besen an Oma in Mövendorf, später im Zoodorf'],
  ['12. Perlenkette', 'Angelhaken an den Fischer unter der Brücke in der Bucht. Man muss tauchen.'],
  ['13. Schuppe', 'Kette an die Meerjungfrau links vom Zoodorf'],
  ['14. Magische Lupe', 'Schuppe in die Meerjungfrauen-Statue einsetzen, darunter liegt die Lupe. Danach tauscht der Händler in der Höhle am Strand: Schaufel oder ein anderer Gegenstand gegen den Bumerang.']
]},
{ art: 'loesung', t: 'Verliese', l: [
  ['1. Wurmpalast', ['Wurmschlüssel: Truhe im Zauberwald. Der Waschbär verwirrt dich, bis du Zauberpulver auf ihn streust (Pilz zur Hexe bringen).', 'Wichtigster Fund: Greifenfeder zum Springen. Instrument: Muschelgeige.'], 'Moldorm: Schwanzende treffen.'],
  ['2. Djinngrotte', ['Erst den entführten Kettenhund aus der Moblin-Höhle retten. Er frisst die Pflanzen im Schleimsumpf vor dem Eingang.', 'Wichtigster Fund: Kraftarmband. Instrument: Tritonshorn.'], 'Djinn: Flasche mit dem Armband greifen und gegen die Wand werfen, dann den Geist angreifen.'],
  ['3. Teufelsvilla', ['Fünf Goldene Blätter in Schloss Kanalet sammeln, Richard gibt dafür den Weg frei. Schlüssel im Schicksalsacker ausgraben.', 'Wichtigster Fund: Pegasus-Stiefel. Instrument: Nixenglöckchen.'], 'Schleimauge: hängt an der Decke, mit den Stiefeln gegen die Wand rennen. Dann in der Mitte durchteilen.'],
  ['4. Wundertunnel', ['Schlüssel: Lanmola in der Durstwüste besiegen, ins Loch im Treibsand fallen. Marin muss vorher das Walross wecken.', 'Wichtigster Fund: Schwimmflossen. Instrument: Neptunharfe.'], 'Piranha-Killer: wenn er aus der Wand schaut, zuschlagen oder Bomben.'],
  ['5. Fischmaul', ['Eingang in der Zwergenbucht, hintauchen.', 'Wichtigster Fund: Enterhaken. Skelettritter Stalfos viermal jagen, nach dem Zusammenfallen eine Bombe drauf. Instrument: Korallenxylophon.'], 'Schleimaal: mit dem Enterhaken aus der Wand ziehen, das Herz treffen.'],
  ['6. Maskentempel', ['Maskenschlüssel liegt im Alten Schrein südöstlich davon.', 'Wichtigster Fund: starkes Kraftarmband. Instrument: Seesterntriangel.'], 'Dämonenfratze: Bombe ins Gesicht, wenn es sichtbar wird. Rote Kacheln meiden.'],
  ['7. Adlerfestung', ['Den fliegenden Hahn mit dem Krötenrap (Lied vom Froschkönig Mamu) aus dem Grab in Mövendorf erwecken. Mit ihm über den Abgrund zum Schlüssel.', 'Mit der Eisenkugel alle vier Säulen umwerfen, dann sackt das obere Stockwerk ab. Wichtigster Fund: Spiegelschild. Instrument: Poseidonorgel.'], 'Teufelsadler: Spiegelschild gegen die Federn, Schwert, wenn er angreift.'],
  ['8. Reptilfelsen', ['Vor dem Kopf den Krötenrap spielen, der Fels erwacht. Besiegen, dann ist der Eingang frei.', 'Wichtigster Fund: Somariastab, er verschießt Feuer. Instrument: Oktopustrommel.'], 'Irrlicht: mit dem Somariastab treffen, wenn es aus der Lava springt.'],
  ['Windfisch-Ei', ['Mit allen acht Instrumenten vor dem Ei die Ballade des Windfischs spielen.', 'Der Weg durchs Labyrinth steht im Buch in der Bücherei von Mövendorf. Lesbar erst mit der Lupe, in jedem Spielstand eine von mehreren Varianten. Am besten gleich bei „Notizen“ sichern.'], 'Alptraum: 1. Blob: Zauberpulver. 2. Agahnim: Kugeln zurückschlagen. 3. Moldorm: Schwanz. 4. Ganon: mit Stiefeln und Schwert rammen. 5. Lanmola: ein Pfeil reicht. 6. Dethl: Pfeil oder Bumerang ins offene Auge.']
]}]);
