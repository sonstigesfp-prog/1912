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
