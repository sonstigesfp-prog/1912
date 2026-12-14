// Datei: daten/fragen.js

  // Wissenquiz
       const fragen = [
        { text: "Monsta X wurden durch die Survival-Show 'NO.MERCY' gegründet, die Ende 2014 startete.", antwort: true },
        { text: "Das ursprüngliche Debüt-Lineup von Stray Kids bestand aus 8 Mitgliedern.", antwort: false }, 
        { text: "Der offizielle Fandom-Name von Cravity lautet 'LUVITY'.", antwort: true },
        { text: "Jedes der 4 aespa-Mitglieder hat einen eigenen virtuellen Avatar (ae) in der digitalen Welt 'KWANGYA'.", antwort: true },
        { text: "Das Instrument von Xdinary Heroes' Schlagzeuger Gun-il ist der Bass.", antwort: false }, // Er spielt Schlagzeug (Drums), Jooyeon spielt Bass
        { text: "Die Boygroup NEXZ entstand aus der zweiten Staffel der Survival-Show 'Nizi Project'.", antwort: true },
        { text: "NiziU hat ihr offizielles Debüt mit dem Song 'Make you happy' gefeiert.", antwort: false }, // Fangfrage: Das war Pre-Debut, das offizielle Debüt war 'Step and a step'
        { text: "Die Produktionseinheit von Stray Kids (Bang Chan, Changbin, Han) nennt sich '3RACHA'.", antwort: true },
        { text: "Die Mitglieder von Monsta X lebten nach ihrem Debüt noch über 5 Jahre lang alle zusammen in einem einzigen Dorm.", antwort: true },
        { text: "ILLIT sollte ursprünglich mit 6 Mitgliedern debütieren, bevor Youngseo die Gruppe vor dem Debüt verließ.", antwort: true },
        { text: "Bei IVE waren genau drei Mitglieder zuvor Teil der Projektgruppe IZ*ONE.", antwort: false }, // Es waren zwei: Wonyoung und Yujin
        { text: "Der Song 'SHEESH' von BABYMONSTER war die erste Veröffentlichung, bei der Ahyeon wieder als 7. Mitglied dabei war.", antwort: true },
        { text: "TWICE wurde 2015 durch die Survival-Show 'SIXTEEN' geformt.", antwort: true },
        { text: "Das Fandom von Xdinary Heroes heißt offiziell 'Villains'.", antwort: true },
        { text: "Monsta X veröffentlichten ihr erstes komplett englischsprachiges Studioalbum 'All About Luv' im Jahr 2020.", antwort: true },
        { text: "SHINee waren 2008 mit 'Replay' die erste Gruppe, die den Begriff 'Noona' im Titel eines Debüt-Songs populär machte.", antwort: true },
        { text: "Die Boygroup EXO startete ursprünglich als zwei getrennte Sub-Units: EXO-K und EXO-M.", antwort: true },
        { text: "BLACKPINK hatten bei ihrem Debüt im August 2016 einen offiziellen Leader namens Jisoo.", antwort: false }, // BLACKPINK hat offiziell keinen Leader
        { text: "BTS waren die erste K-Pop-Gruppe, die bei den Grammy Awards aufgetreten ist.", antwort: true },
        { text: "Der Song 'Gee' von Girls' Generation hielt 2009 einen Rekord mit 9 aufeinanderfolgenden Siegen bei 'Music Bank'.", antwort: true },
        { text: "SEVENTEEN besteht aus insgesamt 17 Mitgliedern.", antwort: false }, // Es sind 13 Mitglieder (13 + 3 Units + 1 Team = 17)
        { text: "BoA wird aufgrund ihres frühen Erfolgs in Japan oft als 'Queen of K-Pop' bezeichnet.", antwort: true },
        { text: "Die Boygroup BIGBANG entwarf die allerersten offiziellen K-Pop-Lightsticks (den 'Bang Bong').", antwort: true },
        { text: "Red Velvet debütierten im August 2014 ursprünglich zu fünft mit dem Song 'Happiness'.", antwort: false }, // Yeri kam erst 2015 bei 'Ice Cream Cake' dazu
        { text: "ATEEZ hießen vor ihrem offiziellen Debüt noch 'KQ Fellaz'.", antwort: true },
        { text: "Das offizielle Fandom von TXT (TOMORROW X TOGETHER) heißt 'MOA'.", antwort: true },
        { text: "Der Debüt-Song von NewJeans ('Attention') wurde komplett ohne vorherige Teaser veröffentlicht.", antwort: true },
        { text: "ITZY waren die erste K-Pop-Girlgroup, die einen 'Rookie Grand Slam' (alle großen Rookie-Awards eines Jahres) gewann.", antwort: true },
        { text: "Die Gruppe LOONA stellte jedes ihrer 12 Mitglieder vor dem Debüt mit einer eigenen Solo-Single vor.", antwort: true },
        { text: "Taemin von SHINee war der erste Künstler von SM Entertainment, der als Solist debütierte, während er noch aktiv in einer Gruppe war.", antwort: true },
        { text: "ENHYPEN wurden durch die erste Staffel der Survival-Show 'I-LAND' gegründet.", antwort: true },
        { text: "Das Fandom von MAMAMOO nennt sich offiziell 'MooMoo' und ihr Lightstick hat die Form eines Rettichs.", antwort: true },
        { text: "IU hat ihren Künstlernamen aus den englischen Wörtern 'I' und 'You' zusammengesetzt.", antwort: true },
        { text: "NCT hat ein festes Limit von maximal 20 Mitgliedern.", antwort: false }, // Das Konzept war ursprünglich auf unbegrenzte Erweiterung ausgelegt
        { text: "Der Song 'Growl' von EXO war das erste K-Pop-Album seit 12 Jahren, das sich über eine Million Mal verkaufte.", antwort: true },
        { text: "LE SSERAFIM debütierten unter dem Sub-Label ADOR.", antwort: false }, // Sie sind bei Source Music (HYBE), ADOR ist NewJeans
        { text: "G-Dragon von BIGBANG schrieb und produzierte den Hit 'Lies' komplett selbst.", antwort: true },
        { text: "Die Girlgroup Dreamcatcher debütierte ursprünglich 2014 unter dem Namen 'MINX' mit einem niedlichen Konzept.", antwort: true },
        { text: "Die koreanische Musikshow 'M Countdown' wird vom Sender KBS ausgestrahlt.", antwort: false }, // Sie läuft auf Mnet (KBS ist Music Bank)
        { text: "Suga von BTS veröffentlicht seine Solo-Mixtapes unter dem Künstlernamen 'Agust D'.", antwort: true },
        { text: "Die Girlgroup (G)I-DLE wird maßgeblich von ihrer Leaderin Soyeon selbst produziert und getextet.", antwort: true },
        { text: "KARD ist eine der wenigen bekannten gemischten (Co-Ed) K-Pop-Gruppen mit zwei Männern und zwei Frauen.", antwort: true },
        { text: "Das Wort 'Maknae' bezeichnet in einer K-Pop-Gruppe immer den Haupt-Tänzer.", antwort: false }, // Es bezeichnet das jüngste Mitglied
        { text: "GOT7 verließen JYP Entertainment im Jahr 2021, behielten aber alle Rechte an ihrem Gruppennamen.", antwort: true },
        { text: "Die erste K-Pop-Gruppe der modernen Era gilt als 'Seo Taiji and Boys' aus dem Jahr 1992.", antwort: true }
       ];

// 2. Deine Wordle-Wörter (für Samstag)
 const woerter = ["EULEN", "PARTY", "WAAGE", "GLANZ", "TRAUM", "LIEBE", "STERN", "BLUME", "KERZE",
                  "TORTE", "GLÜCK", "SONNE","ESSEN", 
                  "ROUTE", "TIERE", "YACHT", "UNTEN", "INSEL", "FEIND", "FORST", "HUFEN", "KOBRA",
                  "RINNE", "SALBE", "SPULE", "VORAB","TUPEL", "WÄRME","POKAL", "OPFER"
                 ];
// 3. Familien duell
 const duellFragen = [
        {
            frage: "Nenne etwas, das auf keiner Geburtstags-Party fehlen darf!",
            antworten: [
                { text: "Kuchen / Torte", punkte: 38, akzeptiert: ["kuchen", "torte", "geburtstagskuchen", "geburtstagstorte"] },
                { text: "Musik", punkte: 24, akzeptiert: ["musik", "lieder", "songs", "playlist"] },
                { text: "Geschenke", punkte: 18, akzeptiert: ["geschenke", "geschenk"] },
                { text: "Getränke / Alkohol", punkte: 12, akzeptiert: ["getränke", "alkohol", "drinks", "sekt", "bier", "cocktails"] },
                { text: "Luftballons / Deko", punkte: 8, akzeptiert: ["luftballons", "ballons", "deko", "dekoration", "kerzen"] }
            ]
        },
        {
            frage: "Nenne etwas, das man morgens als Erstes nach dem Aufwachen macht!",
            antworten: [
                { text: "Aufs Handy schauen", punkte: 35, akzeptiert: ["handy", "aufs handy schauen", "smartphone", "wecker", "uhr", "nachrichten"] },
                { text: "Auf die Toilette gehen", punkte: 26, akzeptiert: ["toilette", "klo", "pipi", "bad", "badezimmer"] },
                { text: "Kaffee / Tee trinken", punkte: 19, akzeptiert: ["kaffee", "tee", "trinken", "wasser"] },
                { text: "Zähne putzen", punkte: 12, akzeptiert: ["zähne putzen", "zähneputzen", "waschen", "duschen"] },
                { text: "Strecken / Gähnen", punkte: 8, akzeptiert: ["strecken", "gähnen", "aufstehen", "augen öffnen"] }
            ]
        },
        {
            frage: "Nenne etwas, das man auf ein K-Pop-Konzert mitnimmt!",
            antworten: [
                { text: "Lightstick", punkte: 42, akzeptiert: ["lightstick", "leuchtstab", "army bomb", "nachimbong"] },
                { text: "Handy / Powerbank", punkte: 25, akzeptiert: ["handy", "powerbank", "kamera", "smartphone"] },
                { text: "Ticket / Ausweis", punkte: 15, akzeptiert: ["ticket","tickets", "karte", "eintrittskarte", "ausweis"] },
                { text: "Photocards", punkte: 10, akzeptiert: ["photocards", "photocard", "fotokarten", "karten"] },
                { text: "Banner / Plakat", punkte: 8, akzeptiert: ["banner", "plakat", "schild", "poster"] }
            ]
        },
        {
            frage: "Nenne ein Tier, das nachtaktiv ist!",
            antworten: [
                { text: "Eule", punkte: 40, akzeptiert: ["eule", "eulen", "uhu", "kauz"] },
                { text: "Fledermaus", punkte: 27, akzeptiert: ["fledermaus", "fledermäuse"] },
                { text: "Katze", punkte: 15, akzeptiert: ["katze", "katzen", "kater"] },
                { text: "Fuchs / Waschbär", punkte: 11, akzeptiert: ["fuchs", "waschbär", "igel", "dachs"] },
                { text: "Wolf", punkte: 7, akzeptiert: ["wolf", "wölfe"] }
            ]
        },
          {
            frage: "Nenne etwas, das Kinder nicht mögen",
            antworten: [
                { text: "Hausarbeit", punkte: 40, akzeptiert: ["putzen", "aufräumen", "hausarbeit"] },
                { text: "Gemüse", punkte: 27, akzeptiert: ["brokoli", "gemüse", "Karotte"] },
                { text: "Regen", punkte: 15, akzeptiert: ["schlechtes Wetter","regen"] },
                { text: "Schule", punkte: 11, akzeptiert: ["uni", "schule", "lernen"] },
                { text: "Hausaufgaben", punkte: 7, akzeptiert: ["aufgaben","hausaufgaben"] }
            ]
        },
          {
            frage: "Nenne eine bekannte Sportschuhemarke",
            antworten: [
                { text: "Nike", punkte: 35, akzeptiert: ["nike"] },
                { text: "Adidas", punkte: 22, akzeptiert: ["adidas"] },
                { text: "Puma", punkte: 15, akzeptiert: ["puma"] },
                { text: "Reebok", punkte: 8, akzeptiert: ["reebook"] },
                { text: "New Balance", punkte: 7, akzeptiert: ["new balance"] }
            ]
        },
          {
            frage: "Nenne etwas, das wir tun wenn wir traurig sind",
            antworten: [
                { text: "weinen", punkte: 40, akzeptiert: ["weinen", "heulen"] },
                { text: "essen", punkte: 27, akzeptiert: ["essen", "snacken"] },
                { text: "musik hören", punkte: 15, akzeptiert: ["musik", "musik hören"] },
                { text: "Schlafen", punkte: 11, akzeptiert: ["schlafen", "nappen", "nickerchen"] },
                { text: "trinken", punkte: 7, akzeptiert: ["trinken"] }
            ]
      },
          {
            frage: "Deine Lieblingseissorte",
            antworten: [
                { text: "Schokolade", punkte: 37, akzeptiert: ["schokolade"] },
                { text: "Vanille", punkte: 28, akzeptiert: ["vanille"] },
                { text: "Stracciatella", punkte: 13, akzeptiert: ["stracciatella"] },
                { text: "Zitrone", punkte: 12, akzeptiert: ["zitrone"] },
                { text: "Pistazie", punkte: 10, akzeptiert: ["Pistazie"] }
            ]
      },
          {
            frage: "Was findest du im Badzimmer",
            antworten: [
                { text: "Zahnbrüste", punkte: 44, akzeptiert: ["zahnbrüste", "bürste"] },
                { text: "Toilette", punkte: 23 , akzeptiert: ["wc", "toilette", "klo"] },
                { text: "Seife", punkte: 14, akzeptiert: ["seife", "shampoo", "duschgel"] },
                { text: "Dusche", punkte: 10, akzeptiert: ["dusche", "bad",] },
                { text: "Handtücher", punkte: 9, akzeptiert: ["handtücher"] }
            ]
        },
          {
            frage: "Wenn du an die CDU denkst, dann denkst du an?",
            antworten: [
                { text: "Korruption", punkte: 40, akzeptiert: ["korruption", "sendenaffäre"] },
                { text: "Angela Merkel", punkte: 27, akzeptiert: ["merkel", "angela merkel", "angela"] },
                { text: "weiße Männer", punkte: 15, akzeptiert: ["weiße männer", "männer"] },
                { text: "Armin Laschet", punkte: 11, akzeptiert: ["armin lascht", "lascht", "armin"] },
                { text: "Friedrich Merz", punkte: 7, akzeptiert: ["friedrich merz", "merz"] }
            ] 
        },
                {
            frage: "Nenne eine der bekanntesten K-Pop-Boygroups aller Zeiten!",
            antworten: [
                { text: "BTS", punkte: 42, akzeptiert: ["bts", "bangtan", "bangtan boys"] },
                { text: "Stray Kids", punkte: 24, akzeptiert: ["stray kids", "skz", "straykids"] },
                { text: "EXO", punkte: 15, akzeptiert: ["exo"] },
                { text: "SEVENTEEN", punkte: 11, akzeptiert: ["seventeen", "svt"] },
                { text: "BIGBANG", punkte: 8, akzeptiert: ["bigbang", "big bang"] }
            ]
        },
        {
            frage: "Nenne eine der bekanntesten K-Pop-Girlgroups!",
            antworten: [
                { text: "BLACKPINK", punkte: 40, akzeptiert: ["blackpink", "black pink", "bp"] },
                { text: "TWICE", punkte: 25, akzeptiert: ["twice"] },
                { text: "aespa", punkte: 15, akzeptiert: ["aespa"] },
                { text: "IVE", punkte: 12, akzeptiert: ["ive"] },
                { text: "Red Velvet", punkte: 8, akzeptiert: ["red velvet", "rv"] }
            ]
        },
        {
            frage: "Nenne eines der großen K-Pop-Labels (Entertainment-Agenturen)!",
            antworten: [
                { text: "HYBE", punkte: 36, akzeptiert: ["hybe", "big hit", "bighit"] },
                { text: "JYP Entertainment", punkte: 26, akzeptiert: ["jyp", "jyp entertainment"] },
                { text: "SM Entertainment", punkte: 20, akzeptiert: ["sm", "sm entertainment"] },
                { text: "YG Entertainment", punkte: 11, akzeptiert: ["yg", "yg entertainment"] },
                { text: "Starship", punkte: 7, akzeptiert: ["starship", "starship entertainment"] }
            ]
        },
        {
            frage: "Nenne etwas, das man als K-Pop-Fan sammelt!",
            antworten: [
                { text: "Photocards", punkte: 44, akzeptiert: ["photocards", "photocard", "fotokarten", "karten", "pcs"] },
                { text: "Alben / CDs", punkte: 25, akzeptiert: ["alben", "album", "cds", "cd"] },
                { text: "Lightsticks", punkte: 14, akzeptiert: ["lightsticks", "lightstick", "leuchtstab"] },
                { text: "Poster", punkte: 10, akzeptiert: ["poster", "plakate", "plakat"] },
                { text: "Merch / Plüschtiere", punkte: 7, akzeptiert: ["merch", "plüschtiere", "kleidung", "hoodies"] }
            ]
        },
        {
            frage: "Nenne einen typischen Begriff aus der K-Pop-Welt!",
            antworten: [
                { text: "Bias", punkte: 35, akzeptiert: ["bias", "ult", "ultimate bias", "bias wrecker"] },
                { text: "Comeback", punkte: 25, akzeptiert: ["comeback", "cb"] },
                { text: "Maknae", punkte: 18, akzeptiert: ["maknae"] },
                { text: "Fandom / Stan", punkte: 13, akzeptiert: ["fandom", "stan", "stans"] },
                { text: "Idol", punkte: 9, akzeptiert: ["idol", "trainee", "visual", "leader"] }
            ]
        },
        {
            frage: "Nenne eine Position, die ein K-Pop-Idol in einer Gruppe haben kann!",
            antworten: [
                { text: "Leader", punkte: 34, akzeptiert: ["leader", "anführer"] },
                { text: "Main Vocalist", punkte: 24, akzeptiert: ["vocal", "vocalist", "main vocal", "sänger", "gesang"] },
                { text: "Main Dancer", punkte: 20, akzeptiert: ["dancer", "main dancer", "tänzer", "tanzen"] },
                { text: "Main Rapper", punkte: 14, akzeptiert: ["rapper", "main rapper", "rap"] },
                { text: "Visual / Center", punkte: 8, akzeptiert: ["visual", "center", "face of the group", "maknae"] }
            ]
        },
        {
            frage: "Nenne einen K-Pop song, den fast jeder kennt!",
            antworten: [
                { text: "Gangnam Style (PSY)", punkte: 40, akzeptiert: ["gangnam style", "psy"] },
                { text: "Dynamite", punkte: 24, akzeptiert: ["dynamite"] },
                { text: "Kill This Love", punkte: 16, akzeptiert: ["kill this love"] },
                { text: "God's Menu", punkte: 12, akzeptiert: ["gods menu", "god's menu"] },
                { text: "OMG.", punkte: 8, akzeptiert: ["omg"] }
            ]
        },
        {
            frage: "Nenne einen der bekanntesten Shonen-Anime aller Zeiten!",
            antworten: [
                { text: "Naruto", punkte: 36, akzeptiert: ["naruto", "naruto shippuden"] },
                { text: "One Piece", punkte: 28, akzeptiert: ["one piece", "onepiece"] },
                { text: "Dragon Ball", punkte: 18, akzeptiert: ["dragon ball", "dragonball", "dragon ball z", "dbz"] },
                { text: "Attack on Titan", punkte: 11, akzeptiert: ["attack on titan", "aot", "shingeki no kyojin"] },
                { text: "Demon Slayer / Jujutsu Kaisen", punkte: 7, akzeptiert: ["demon slayer", "kimetsu no yaiba", "jujutsu kaisen", "jjk", "my hero academia", "bleach"] }
            ]
        },
        {
            frage: "Nenne einen extrem bekannten Anime-Hauptcharakter!",
            antworten: [
                { text: "Son Goku", punkte: 35, akzeptiert: ["goku", "son goku"] },
                { text: "Naruto Uzumaki", punkte: 27, akzeptiert: ["naruto", "naruto uzumaki"] },
                { text: "Monkey D. Ruffy (Luffy)", punkte: 20, akzeptiert: ["ruffy", "luffy", "monkey d ruffy", "monkey d luffy"] },
                { text: "Ash Ketchum / Pikachu", punkte: 11, akzeptiert: ["ash", "ash ketchum", "pikachu"] },
                { text: "Eren Jäger / Tanjiro / Gojo", punkte: 7, akzeptiert: ["eren", "eren jäger", "tanjiro", "gojo", "satoru gojo", "ichigo", "deku"] }
            ]
        },
        {
            frage: "Nenne einen berühmten Studio-Ghibli-Film!",
            antworten: [
                { text: "Chihiros Reise ins Zauberland", punkte: 38, akzeptiert: ["chihiro", "chihiros reise ins zauberland", "spirited away"] },
                { text: "Mein Nachbar Totoro", punkte: 26, akzeptiert: ["totoro", "mein nachbar totoro"] },
                { text: "Das wandelnde Schloss", punkte: 18, akzeptiert: ["das wandelnde schloss", "wandelndes schloss", "howls moving castle"] },
                { text: "Prinzessin Mononoke", punkte: 11, akzeptiert: ["mononoke", "prinzessin mononoke"] },
                { text: "Ponyo / Kikis kleiner Lieferservice", punkte: 7, akzeptiert: ["ponyo", "kiki", "kikis kleiner lieferservice", "die letzten glühwürmchen"] }
            ]
        },
        {
            frage: "Nenne etwas, das in fast jedem Anime vorkommt!",
            antworten: [
                { text: "Ein episches Intro / Opening", punkte: 32, akzeptiert: ["opening", "intro", "musik", "song"] },
                { text: "Ein Strand- oder Onsen-Folge (Filler)", punkte: 25, akzeptiert: ["strandfolge", "strand", "onsen", "filler", "badehaus"] },
                { text: "Überkräfte / Spezialattacken", punkte: 20, akzeptiert: ["superkräfte", "kräfte", "magie", "attacken", "kämpfe", "kampf"] },
                { text: "Bunte Haare / Verrückte Frisuren", punkte: 14, akzeptiert: ["bunte haare", "haare", "frisuren", "haarfarben"] },
                { text: "Essen (Ramen, Onigiri, Bento)", punkte: 9, akzeptiert: ["essen", "ramen", "onigiri", "bento", "nudeln"] }
            ]
        },
        {
            frage: "Nenne ein japanisches Gericht, das man ständig in Anime sieht!",
            antworten: [
                { text: "Ramen (Nudelsuppe)", punkte: 42, akzeptiert: ["ramen", "nudelsuppe", "nudeln"] },
                { text: "Onigiri (Reisbällchen)", punkte: 24, akzeptiert: ["onigiri", "reisbällchen", "reis"] },
                { text: "Sushi", punkte: 16, akzeptiert: ["sushi"] },
                { text: "Bento-Box", punkte: 11, akzeptiert: ["bento", "bento box", "bentobox"] },
                { text: "Takoyaki / Dango / Mochi", punkte: 7, akzeptiert: ["takoyaki", "dango", "mochi", "curry", "katsudon", "matcha"] }
            ]
        },
        {
            frage: "Nenne eine Plattform, auf der man Anime schaut!",
            antworten: [
                 { text: "Crunchyroll", punkte: 48, akzeptiert: ["crunchyroll", "crunchy"] },
                    { text: "Netflix", punkte: 28, akzeptiert: ["netflix"] },
                    { text: "Amazon Prime Video", punkte: 10, akzeptiert: ["prime", "amazon", "amazon prime"] },
                    { text: "Disney+", punkte: 8, akzeptiert: ["disney", "disney plus", "disney+"] },
                    { text: "ADN / ProSieben MAXX", punkte: 6, akzeptiert: ["adn", "prosieben maxx", "pro7 maxx", "wakanim", "youtube"] }
            ]
        },
         {
                frage: "Nenne mir meist gesuchten Female Idols in 2021",
                antworten: [
                { text: "Lisa", punkte: 48, akzeptiert: ["lisa", "lalisa"] },
                { text: "jennie", punkte: 28, akzeptiert: ["jennie"] },
                { text: "iu", punkte: 10, akzeptiert: ["iu", "Ji eun"] },
                { text: "suzy", punkte: 8, akzeptiert: ["suzy", "suji"]},
                { text: "Irene, punkte: 6, akzeptiert: ["Irene", "bae joohyeon", "joohyeon"]
                ]
            },
        {
            frage: "Nenne ein typisches Anime-Genre!",
            antworten: [
                { text: "Shonen (Action / Abenteuer)", punkte: 36, akzeptiert: ["shonen", "action", "abenteuer"] },
                { text: "Romance (Romantik)", punkte: 26, akzeptiert: ["romance", "romantik", "liebe"] },
                { text: "Isekai (Andere Welt)", punkte: 18, akzeptiert: ["isekai", "fantasy"] },
                { text: "Slice of Life", punkte: 12, akzeptiert: ["slice of life", "alltag", "comedy"] },
                { text: "Horror / Mystery / Shojo", punkte: 8, akzeptiert: ["horror", "mystery", "shojo", "seinen", "sports", "mecha"] }
            ]

        }
    ];
