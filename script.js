// ==========================================
// 1. CODE NUR FÜR DIE STARTSEITE (index.html)
// ==========================================
const datetimeEl = document.getElementById('datetime');
if (datetimeEl) {
    const welcomeEl = document.getElementById('welcome-text');
    
    if (welcomeEl) {
            // Wenn ja: Direkt "1912" dauerhaft anzeigen
            welcomeEl.innerText = "welcome";
            welcomeEl.style.display = 'block';
            welcomeEl.style.opacity = '1';
       
            // Nach 4 Sekunden sanft ausblenden und dauerhaft gegen "1912" austauschen
            setTimeout(() => {
                welcomeEl.style.opacity = '0';
                setTimeout(() => {
                    welcomeEl.innerText = "1912";
                    welcomeEl.style.opacity = '1';
                    localStorage.setItem('schonBesucht', 'true');
                }, 1500); // Wartet, bis das Ausblenden fertig ist
            }, 4000);
        }
    

    // Live-Uhrzeit & Datum
    function updateDateTime() {
        const jetzt = new Date();
        const optionen = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
        const datumString = jetzt.toLocaleDateString('de-DE', optionen);
        const zeitString = jetzt.toLocaleTimeString('de-DE', { hour: '2-digit', minute: '2-digit' });
        
        document.getElementById('datetime').innerHTML = datumString + "<br><span style='font-size: 1.2rem; opacity: 0.7; font-weight: 300;'>" + zeitString + " Uhr</span>";
    }

    const sprueche = [
        "Wenn die Haltelinie..ach keine Ahnung was er sagen wollte.  ",
        "Montag = Arbeitszeitsbetrugtag! 💪",
        "Der zweite Schritt ist getan. Du bist auf dem richtigen Weg! ✨",
        "Revolution Day! Time to take over the world🎉",
        "Das Wochenende ist schon in Sicht, bleib dran! ☕",
        "Hoch die Hände, Wochenende",
        "Genieße deinen Tag und mach das, was dich glücklich macht! ☀️"
    ];

    const wochentag = new Date().getDay();
    const quoteEl = document.getElementById('quote');
    if (quoteEl) {
        quoteEl.innerText = sprueche[wochentag];
    }

    updateDateTime();
    setInterval(updateDateTime, 1000);
} 

// ==========================================
// 2. STREAK- & SPIEL-LOGIK (seite_2.html)
// ==========================================
function getDatumKey(offsetDays) {
    const d = new Date();
    d.setDate(d.getDate() + offsetDays);
    return d.toISOString().slice(0, 10);
}

const heuteKey = getDatumKey(0);
const gesternKey = getDatumKey(-1);

let streak = parseInt(localStorage.getItem('eulen_streak')) || 0;
let lastWinDate = localStorage.getItem('eulen_last_win') || "";

if (lastWinDate !== heuteKey && lastWinDate !== gesternKey) {
    streak = 0;
    localStorage.setItem('eulen_streak', 0);
}

function updateStreakUI() {
    const countEl = document.getElementById('streak-count');
    if (!countEl) return;
    
    const anzeige = Math.min(streak, 7);
    countEl.innerText = anzeige + " / 7 Tage";
    
    const alleKreise = document.querySelectorAll('.kreis');
    alleKreise.forEach((kreis, index) => {
        if (index < anzeige) {
            kreis.innerText = "🔥";
            kreis.classList.add('aktiv');
        } else {
            kreis.innerText = "";
            kreis.classList.remove('aktiv');
        }
    });

    const secretBtn = document.getElementById('secret-btn');
    if (secretBtn && streak >= 7) {
        secretBtn.disabled = false;
        secretBtn.classList.add('unlocked');
        secretBtn.innerText = "🔓 Geheim-Spiel starten! 🌟";
        secretBtn.onclick = startSecretGame;
    }
}

const heuteDatum = new Date().toISOString().slice(0, 10);

// Lädt die Liste der Spiele, die HEUTE schon gewonnen wurden
let erledigteSpieleHeute = JSON.parse(localStorage.getItem('daily_done_' + heuteDatum)) || [];

// Markiert bereits gespielte Karten auf seite_2.html als gesperrt
function updateDailyCardsUI() {
    const karten = document.querySelectorAll('.daily-card');
    karten.forEach(karte => {
        const spielName = karte.getAttribute('data-game');
        if (erledigteSpieleHeute.includes(spielName)) {
            karte.classList.add('gesperrt');
            const badge = karte.querySelector('.daily-badge');
            if (badge) badge.innerText = "✅ Erledigt";
        }
    });
}

// Diese Funktion wird aufgerufen, wenn ein Daily-Spiel gewonnen wurde
function registerDailyWin(spielId) {
    // Ermittelt automatisch den Seitennamen (z.B. "montag"), falls keine ID übergeben wurde
    if (!spielId) {
        const pfad = window.location.pathname.toLowerCase();
        const tage = ["montag", "dienstag", "mittwoch", "donnerstag", "freitag", "samstag", "sonntag"];
        spielId = tage.find(tag => pfad.includes(tag)) || "daily";
    }

    // Nur zählen und Flamme geben, wenn dieses Spiel heute noch nicht gewonnen wurde!
    if (!erledigteSpieleHeute.includes(spielId)) {
        erledigteSpieleHeute.push(spielId);
        localStorage.setItem('daily_done_' + heuteDatum, JSON.stringify(erledigteSpieleHeute));

        let streak = (parseInt(localStorage.getItem('eulen_streak')) || 0) + 1;
        localStorage.setItem('eulen_streak', streak);
        
        if (typeof updateStreakUI === "function") updateStreakUI();

        if (streak === 7) {
            alert("🔥 Wahnsinn! 7 Flammen gesammelt! Das Geheim-Spiel auf der Übersicht ist jetzt frei!");
        }
    }
}

updateDailyCardsUI();

updateStreakUI();

// Geheim-Spiel (Eulen-Schatzjagd)
function startSecretGame() {
    const area = document.getElementById('secret-game-area');
    let punkte = 0, zeit = 15;
    let gridHTML = '<p id="secret-status" style="margin: 10px 0 5px 0; font-weight: bold;">Fange die Eulen & Sterne! (15s)</p><div class="secret-grid">';
    for (let i = 0; i < 9; i++) {
        gridHTML += `<button class="secret-cell" id="scell-${i}"></button>`;
    }
    gridHTML += '</div>';
    area.innerHTML = gridHTML;

    const pop = setInterval(() => {
        for (let i = 0; i < 9; i++) {
            const c = document.getElementById('scell-' + i);
            if (c) { c.innerText = ""; c.onclick = null; }
        }
        const ziel = document.getElementById('scell-' + Math.floor(Math.random() * 9));
        if (ziel) {
            ziel.innerText = Math.random() > 0.3 ? "🦉" : "🌟";
            ziel.onclick = () => {
                punkte += (ziel.innerText === "🌟" ? 30 : 15);
                ziel.innerText = "✨";
                ziel.onclick = null;
            };
        }
    }, 650);

    const timer = setInterval(() => {
        zeit--;
        const st = document.getElementById('secret-status');
        if (zeit > 0) {
            if (st) st.innerText = `Zeit: ${zeit}s | Punkte: ${punkte}`;
        } else {
            clearInterval(pop);
            clearInterval(timer);
            if (st) st.innerText = `🏆 Geschafft! Endstand: ${punkte} Punkte!`;
        }
    }, 1000);
}

// ==========================================
// 3. ALLE 7 MINI-SPIELE (OHNE TAGESSPERRE)
// ==========================================

// --- 1. MONTAG: MATHE-SPRINT ---
const moArea = document.getElementById('mo-area');
if (moArea) {
    let richtigCount = 0;
    function neueMatheAufgabe() {
        const a = Math.floor(Math.random() * 15) + 1;
        const b = Math.floor(Math.random() * 15) + 1;
        const loesung = a + b;
        moArea.innerHTML = `<span style="font-size:1.2rem; margin-right:8px;">${a} + ${b} =</span>
            <input type="number" id="mo-in" class="game-input">
            <button class="game-btn" id="mo-ok">OK</button>`;
        document.getElementById('mo-ok').onclick = () => {
            const val = parseInt(document.getElementById('mo-in').value);
            const status = document.getElementById('mo-status');
            if (val === loesung) {
                richtigCount++;
                if (richtigCount >= 3) {
                    status.innerHTML = `<span style="color:#4dff88; font-weight:bold;">🎉 3/3 richtig! +1 Flamme!</span>`;
                    registerDailyWin();
                    richtigCount = 0;
                } else {
                    status.innerText = `Richtig! (${richtigCount} / 3 geschafft) ✨`;
                }
                neueMatheAufgabe();
            } else {
                status.innerText = "Leider falsch, probier die nächste! ❌";
                neueMatheAufgabe();
            }
        };
    }
    neueMatheAufgabe();
}

// --- 2. DIENSTAG: FARB-CHECK ---
const diArea = document.getElementById('di-area');
if (diArea) {
    const farben = [{name: "ROT", code: "#ff4d4d"}, {name: "BLAU", code: "#4da6ff"}, {name: "GRÜN", code: "#4dff88"}, {name: "GELB", code: "#ffff4d"}];
    let farbenStreak = 0;
    function neueFarbe() {
        const wort = farben[Math.floor(Math.random() * farben.length)];
        const schrift = farben[Math.floor(Math.random() * farben.length)];
        const stimmt = wort.name === schrift.name;
        diArea.innerHTML = `<div style="font-size:1.5rem; font-weight:bold; color:${schrift.code}; margin-bottom:8px;">${wort.name}</div>
            <button class="game-btn" id="di-ja">Passt</button>
            <button class="game-btn" id="di-nein">Passt nicht</button>`;
        document.getElementById('di-ja').onclick = () => pruefeFarbe(true === stimmt);
        document.getElementById('di-nein').onclick = () => pruefeFarbe(false === stimmt);
    }
    function pruefeFarbe(richtig) {
        const status = document.getElementById('di-status');
        if (richtig) {
            farbenStreak++;
            if (farbenStreak >= 3) {
                status.innerHTML = `<span style="color:#4dff88; font-weight:bold;">🎉 3 Treffer in Folge! +1 Flamme!</span>`;
                registerDailyWin();
                farbenStreak = 0;
            } else {
                status.innerText = `Super! (${farbenStreak} / 3 Treffer) ✨`;
            }
        } else {
            farbenStreak = 0;
            status.innerText = "Daneben! Serie startet bei 0. ❌";
        }
        neueFarbe();
    }
    neueFarbe();
}


// --- 3. MITTWOCH: ZAHLEN-WORDLE (5 VERSUCHE, 1-100) ---
const miBoard = document.getElementById('mi-board');
if (miBoard) {
    let zielZahl = Math.floor(Math.random() * 100) + 1;
    let versuch = 0;
    const maxVersuche = 5;
    let spielVorbei = false;

    // 5 leere Reihen wie bei Wordle aufbauen
    for (let i = 0; i < maxVersuche; i++) {
        const row = document.createElement('div');
        row.className = 'mi-row';
        row.id = `mi-row-${i}`;
        miBoard.appendChild(row);
    }

    const inputEl = document.getElementById('mi-input');
    const btnEl = document.getElementById('mi-btn');
    const status = document.getElementById('mi-status');

    function pruefeZahl() {
        if (spielVorbei) return;
        const tipp = parseInt(inputEl.value);

        if (isNaN(tipp) || tipp < 1 || tipp > 100) {
            status.innerText = "⚠️ Bitte eine Zahl zwischen 1 und 100 eingeben!";
            return;
        }

        const aktuelleReihe = document.getElementById(`mi-row-${versuch}`);
        versuch++;
        inputEl.value = "";

        if (tipp === zielZahl) {
            spielVorbei = true;
            aktuelleReihe.innerHTML = `${tipp} 🎉`;
            aktuelleReihe.classList.add('richtig');
            status.innerHTML = `<span style="color:#4dff88; font-weight:bold;">🎉 Erraten in ${versuch}/${maxVersuche} Versuchen! +1 Flamme!</span>`;
            registerDailyWin();
        } else {
            const pfeil = tipp < zielZahl ? "⬆️" : "⬇️";
            const hinweis = tipp < zielZahl ? "Zu niedrig! Höher raten" : "Zu hoch! Tiefer raten";
            aktuelleReihe.innerHTML = `${tipp} ${pfeil}`;
            aktuelleReihe.classList.add('falsch');

            if (versuch >= maxVersuche) {
                spielVorbei = true;
                status.innerHTML = `Leider vorbei! Die Zahl war <b>${zielZahl}</b>.<br><button class="game-btn" onclick="location.reload()" style="margin-top:8px;">Nochmal spielen</button>`;
            } else {
                const rest = maxVersuche - versuch;
                status.innerText = `${hinweis} (noch ${rest} ${rest === 1 ? 'Versuch' : 'Versuche'})`;
                inputEl.focus();
            }
        }
    }

    btnEl.onclick = pruefeZahl;
    inputEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') pruefeZahl();
    });
}

// --- 4. DONNERSTAG: EULEN-QUIZ (WAHR ODER FALSCH) ---
const doFrageEl = document.getElementById('do-frage');
if (doFrageEl) {
    let richtigInFolge = 0;
    let aktuelleFrage = null;

    const wahrBtn = document.getElementById('do-wahr');
    const falschBtn = document.getElementById('do-falsch');
    const statusEl = document.getElementById('do-status');

    function naechsteFrage() {
        aktuelleFrage = fragen[Math.floor(Math.random() * fragen.length)];
        doFrageEl.innerText = aktuelleFrage.text;
    }

    function pruefeAntwort(spielerAntwort) {
        if (!aktuelleFrage) return;

        if (spielerAntwort === aktuelleFrage.antwort) {
            richtigInFolge++;
            if (richtigInFolge >= 3) {
                statusEl.innerHTML = `<span style="color:#4dff88; font-weight:bold;">🎉 3/3 richtig! +1 Flamme! 🔥</span>`;
                registerDailyWin();
                richtigInFolge = 0;
            } else {
                statusEl.innerText = `Richtig! ✨ (${richtigInFolge} / 3 geschafft)`;
            }
        } else {
            richtigInFolge = 0;
            statusEl.innerHTML = `<span style="color:#ff4d4d;">Leider falsch! ❌</span> Serie startet wieder bei 0.`;
        }
        naechsteFrage();
    }

    if (wahrBtn) wahrBtn.onclick = () => pruefeAntwort(true);
    if (falschBtn) falschBtn.onclick = () => pruefeAntwort(false);

    naechsteFrage();
}


// --- 5. FREITAG: SCHERE, STEIN, PAPIER ---
const wahlNamen = ["🪨 Stein", "📄 Papier", "✂️ Schere"];
window.playSSP = function(spielerWahl) {
    const euleWahl = Math.floor(Math.random() * 3);
    const statusEl = document.getElementById('game-status');
    if (!statusEl) return;

    if (spielerWahl === euleWahl) {
        statusEl.innerHTML = `Unentschieden! Ihr hattet beide <b>${wahlNamen[spielerWahl]}</b>.`;
    } else if ((spielerWahl === 0 && euleWahl === 2) || (spielerWahl === 1 && euleWahl === 0) || (spielerWahl === 2 && euleWahl === 1)) {
        statusEl.innerHTML = `🎉 Gewonnen! Eule hatte <b>${wahlNamen[euleWahl]}</b>. <span style="color:#4dff88; font-weight:bold;">+1 Flamme!</span>`;
        registerDailyWin();
    } else {
        statusEl.innerHTML = `Verloren! Eule hatte <b>${wahlNamen[euleWahl]}</b>. Nochmal! 😉`;
    }
};

// -// --- 6. SAMSTAG: EULEN-WORDLE ---
const wordleBoard = document.getElementById('wordle-board');
if (wordleBoard) {
    // Wortliste (du kannst hier jederzeit eigene 5-Buchstaben-Wörter hinzufügen!)
    const zielWort = woerter[Math.floor(Math.random() * woerter.length)];
    let versuch = 0;
    let spielVorbei = false;

    // 6x5 leere Kästchen aufbauen
    for (let r = 0; r < 6; r++) {
        const row = document.createElement('div');
        row.className = 'wordle-row';
        for (let c = 0; c < 5; c++) {
            const cell = document.createElement('div');
            cell.className = 'wordle-cell';
            cell.id = `w-${r}-${c}`;
            row.appendChild(cell);
        }
        wordleBoard.appendChild(row);
    }

    const inputEl = document.getElementById('wordle-input');
    const btnEl = document.getElementById('wordle-btn');
    const statusEl = document.getElementById('wordle-status');

    function pruefeWort() {
        if (spielVorbei) return;
        const tipp = inputEl.value.trim().toUpperCase();

        if (tipp.length !== 5) {
            statusEl.innerText = "Bitte genau 5 Buchstaben eingeben! ✍️";
            return;
        }

        const zielArr = zielWort.split('');
        const tippArr = tipp.split('');
        const farben = Array(5).fill('falsch');

        // 1. Durchlauf: Exakte Treffer (Grün) prüfen
        for (let i = 0; i < 5; i++) {
            if (tippArr[i] === zielArr[i]) {
                farben[i] = 'richtig';
                zielArr[i] = null; // Verhindert doppelte Wertung
            }
        }

        // 2. Durchlauf: Vorhandene Buchstaben an falscher Stelle (Gelb) prüfen
        for (let i = 0; i < 5; i++) {
            if (farben[i] !== 'richtig' && zielArr.includes(tippArr[i])) {
                farben[i] = 'vorhanden';
                zielArr[zielArr.indexOf(tippArr[i])] = null;
            }
        }

        // Kästchen im Gitter einfärben
        for (let i = 0; i < 5; i++) {
            const cell = document.getElementById(`w-${versuch}-${i}`);
            cell.innerText = tippArr[i];
            cell.classList.add(farben[i]);
        }

        versuch++;
        inputEl.value = "";

        if (tipp === zielWort) {
            spielVorbei = true;
            statusEl.innerHTML = `<span style="color:#4dff88; font-weight:bold;">🎉 Erraten! Das Wort war ${zielWort}! +1 Flamme!</span>`;
            registerDailyWin();
        } else if (versuch >= 6) {
            spielVorbei = true;
            statusEl.innerHTML = `Leider vorbei! Das Wort war <b>${zielWort}</b>. <br><button class="game-btn" onclick="location.reload()" style="margin-top:8px;">Nochmal spielen</button>`;
        } else {
            statusEl.innerText = `Versuch ${versuch} von 6 – weiter so!`;
        }
    }

    btnEl.onclick = pruefeWort;
    inputEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') pruefeWort();
    });
}

// --- 7. SONNTAG: GUESS THE SONG ---
const songPlayer = document.getElementById('song-player');
if (songPlayer) {
    // Hier deine 12 MP3-Dateien & Lösungen eintragen (Kommas zwischen den Blöcken sind ergänzt!):
    const songs = [
        {
            datei: "song1.mp3",
            anzeige: "stray kids - thunderous",
            akzeptiert: ["thunderous", "skz thunderous", "stray kids - thunderous"]
        },
        {
            datei: "song2.mp3",
            anzeige: "aespa - Supernova",
            akzeptiert: ["supernova", "aespa supernova", "aespa - supernove"]
        },
        {
            datei: "song3.mp3",
            anzeige: "Cravity - Awake",
            akzeptiert: ["awake", "cravity awake", "cravity - awake"]
        },
        {
            datei: "song4.mp3",
            anzeige: "Monsta X - Rush Hour",
            akzeptiert: ["rush hour", "monsta x rush hour", "monstax rush hour"]
        },
        {
            datei: "song5.mp3",
            anzeige: "illit - its  Me",
            akzeptiert: ["its Me", "illit its Me", "it's Me"]
        },
        {
            datei: "song6.mp3",
            anzeige: "Ive - Baddie",
            akzeptiert: ["baddie", "ive baddie", "ive - baddie"]
        },
        {
            datei: "song7.mp3",
            anzeige: "nexz - saucin",
            akzeptiert: ["saucin", "nexz saucin", "nexz saucin"]
        },
        {
            datei: "song8.mp3",
            anzeige: "niziu - heartis",
            akzeptiert: ["heartis", "niziu heartis "]
        },
        {
            datei: "song9.mp3",
            anzeige: "Baby Monsters - sheesh",
            akzeptiert: ["sheesh", "shesh", "baby monster sheesh"]
        },
        {
            datei: "song10.mp3",
            anzeige: "Twice - What is love?",
            akzeptiert: ["what is love", "twice - what is love", "what is love?"]
        },
        {
            datei: "song11.mp3",
            anzeige: "xdinary heros - supernatural",
            akzeptiert: ["xdinary heros - supernatural", "xdinary heros supernatural", "supernatural"]
        },
        {
            datei: "song12.mp3",
            anzeige: "Miley Cyrus - Flowers",
            akzeptiert: ["flowers", "miley cyrus flowers", "miley cyrus - flowers"]
        }
    ];

    let aktuellerIndex = Math.floor(Math.random() * songs.length);
    let punkte = 0;

    const playBtn = document.getElementById('play-song-btn');
    const inputEl = document.getElementById('song-input');
    const checkBtn = document.getElementById('song-check-btn');
    const statusEl = document.getElementById('song-status');

    function ladeSong() {
        const s = songs[aktuellerIndex];
        songPlayer.src = s.datei;
        playBtn.innerText = "▶️ Song abspielen";
        if (inputEl) inputEl.value = "";
    }

    playBtn.onclick = () => {
        if (songPlayer.paused) {
            songPlayer.play();
            playBtn.innerText = "⏸️ Pause";
        } else {
            songPlayer.pause();
            playBtn.innerText = "▶️ Weiterhören";
        }
    };

    function pruefeEingabe() {
        const tipp = inputEl.value.trim().toLowerCase();
        if (!tipp) return;

        songPlayer.pause();
        const s = songs[aktuellerIndex];

        if (s.akzeptiert.includes(tipp)) {
            punkte++;
            if (punkte >= 3) {
                statusEl.innerHTML = `<span style="color:#4dff88; font-weight:bold;">🎉 3/3 Songs erraten! +1 Flamme! 🔥</span>`;
                registerDailyWin();
                punkte = 0;
            } else {
                statusEl.innerHTML = `Richtig! Es war <b>${s.anzeige}</b> 🎶 (${punkte} / 3 geschafft)`;
            }
        } else {
            statusEl.innerHTML = `<span style="color:#ff4d4d;">Leider falsch! ❌</span> Es war <b>${s.anzeige}</b>.`;
        }

        let naechsterIndex;
            do {
                naechsterIndex = Math.floor(Math.random() * songs.length);
                } while (naechsterIndex === aktuellerIndex && songs.length > 1);
        setTimeout(ladeSong, 2000);
    }

    if (checkBtn) checkBtn.onclick = pruefeEingabe;
    if (inputEl) {
        inputEl.addEventListener('keypress', (e) => {
            if (e.key === 'Enter') pruefeEingabe();
        });
    }

    ladeSong();
}
// ==========================================
// EXTRA-SEITE: FAMILIEN-DUELL
// ==========================================
const fdBoard = document.getElementById('fd-board');
if (fdBoard) {
    // Hier kannst du jederzeit eigene Fragen & Top-5-Antworten (Summe = 100) ergänzen!

      let aktuelleRunde = null;
    let zeitUebrig = 60;
    let timerInterval = null;
    let gesamtPunkte = 0;
    let aufgedeckt = [false, false, false, false, false];
    let rundeVorbei = false;

    const frageEl = document.getElementById('fd-frage');
    const timerEl = document.getElementById('fd-timer');
    const punkteEl = document.getElementById('fd-punkte');
    const inputEl = document.getElementById('fd-input');
    const btnEl = document.getElementById('fd-btn');
    const statusEl = document.getElementById('fd-status');

    function starteNeueRunde() {
        // Alten Timer stoppen, falls noch einer läuft
        clearInterval(timerInterval);

        let neueRunde;
        do {
            neueRunde = duellFragen[Math.floor(Math.random() * duellFragen.length)];
        } while (neueRunde === aktuelleRunde && duellFragen.length > 1);
        aktuelleRunde = neueRunde;

        zeitUebrig = 60;
        gesamtPunkte = 0;
        aufgedeckt = [false, false, false, false, false];
        rundeVorbei = false;

        frageEl.innerText = aktuelleRunde.frage;
        if (timerEl) {
            timerEl.innerText = `⏳ Zeit: 60s`;
            timerEl.style.color = "#ffd700";
        }
        punkteEl.innerText = `Punkte: 0 / 100`;
        statusEl.innerText = "Die Uhr läuft! Gib deine Antwort ein! 🦉";
        inputEl.value = "";
        inputEl.disabled = false;
        btnEl.innerText = "Antwort loggen";
        btnEl.onclick = pruefeDuellAntwort;

        zeichneBoard(false);

        // 60-Sekunden-Countdown starten
        timerInterval = setInterval(() => {
            zeitUebrig--;
            updateTimerUI();

            if (zeitUebrig <= 0) {
                beendeRunde("⏰ Die Zeit ist abgelaufen!");
            }
        }, 1000);
    }

    function updateTimerUI() {
        if (!timerEl) return;
        const anzeigeZeit = Math.max(0, zeitUebrig);
        timerEl.innerText = `⏳ Zeit: ${anzeigeZeit}s`;
        // Färbt die Uhr rot, wenn unter 15 Sekunden übrig sind
        timerEl.style.color = anzeigeZeit <= 15 ? "#ff4d4d" : "#ffd700";
    }

    function beendeRunde(grundText) {
        if (rundeVorbei) return;
        rundeVorbei = true;
        clearInterval(timerInterval);
        inputEl.disabled = true;
        zeichneBoard(true); // Deckt alle fehlenden Antworten auf

        if (gesamtPunkte >= 60) {
            statusEl.innerHTML = `${grundText}<br><span style="color:#4dff88; font-weight:bold;">🏆 Stark! Du hast ${gesamtPunkte} von 100 Punkten geholt! +1 Flamme! 🔥</span>`;
            if (typeof registerDailyWin === "function") registerDailyWin();
        } else {
            statusEl.innerHTML = `${grundText}<br>Du hast <b>${gesamtPunkte} von 100 Punkten</b> geholt. (Ab 60 Pkt. gibt's die Flamme!)`;
        }

        btnEl.innerText = "🔄 Neue Frage spielen";
        btnEl.onclick = starteNeueRunde;
    }

    function zeichneBoard(allesZeigen) {
        fdBoard.innerHTML = aktuelleRunde.antworten.map((ant, idx) => {
            if (aufgedeckt[idx]) {
                return `<div class="fd-row aufgedeckt">
                    <span>${idx + 1}. ${ant.text}</span>
                    <span class="fd-punkte-badge">${ant.punkte}</span>
                </div>`;
            } else if (allesZeigen) {
                return `<div class="fd-row verpasst">
                    <span>${idx + 1}. ${ant.text}</span>
                    <span class="fd-punkte-badge">${ant.punkte}</span>
                </div>`;
            } else {
                return `<div class="fd-row">
                    <span>${idx + 1}. • • • • • • • •</span>
                    <span class="fd-punkte-badge">?</span>
                </div>`;
            }
        }).join("");
    }

    function pruefeDuellAntwort() {
        if (rundeVorbei) return;
        const tipp = inputEl.value.trim().toLowerCase();
        if (!tipp) return;

        inputEl.value = "";
        let trefferIndex = -1;

        aktuelleRunde.antworten.forEach((ant, idx) => {
            if (ant.akzeptiert.includes(tipp)) {
                trefferIndex = idx;
            }
        });

        if (trefferIndex !== -1 && aufgedeckt[trefferIndex]) {
            statusEl.innerHTML = `⚠️ <b>${aktuelleRunde.antworten[trefferIndex].text}</b> hast du schon! (Keine Zeitstrafe)`;
            return;
        }

        if (trefferIndex !== -1) {
            aufgedeckt[trefferIndex] = true;
            const gewonnenePunkte = aktuelleRunde.antworten[trefferIndex].punkte;
            gesamtPunkte += gewonnenePunkte;
            punkteEl.innerText = `Punkte: ${gesamtPunkte} / 100`;
            statusEl.innerHTML = `<span style="color:#4dff88; font-weight:bold;">✅ Top-Antwort! +${gewonnenePunkte} Punkte!</span>`;
            zeichneBoard(false);

            // Wenn alle 5 erraten wurden, Runde sofort gewinnen
            if (aufgedeckt.every(val => val === true)) {
                beendeRunde(`🎉 Alle 5 Antworten in Rekordzeit gefunden!`);
            }
        } else {
            // 5 Sekunden Zeitstrafe bei falscher Antwort!
            zeitUebrig -= 5;
            updateTimerUI();
            statusEl.innerHTML = `<span style="color:#ff4d4d; font-weight:bold;">❌ Falsch! -5 Sekunden Strafe! ⏳</span>`;

            if (zeitUebrig <= 0) {
                beendeRunde("⏰ Durch die Zeitstrafe ist die Zeit abgelaufen!");
            }
        }
    }

    inputEl.addEventListener('keypress', (e) => {
        if (e.key === 'Enter') pruefeDuellAntwort();
    });

    starteNeueRunde();
}
// ==========================================
// ORDNE ES! - DRAG & DROP SORTIERSPIEL
// ==========================================
// ==========================================
// ORDNE ES! - DRAG & DROP SORTIERSPIEL
// ==========================================
const listEl = document.getElementById('sort-list');
if (listEl) {
    const sortierRunden = [
        {
            titel: "Ordne die K-Pop-Companies nach ihrem Gründungsjahr!",
            hinweis: "⬆️ Oben = <b>Älteste</b> | ⬇️ Unten = <b>Neueste</b>",
            elemente: [
                { name: "SM Entertainment", info: "1995" },
                { name: "YG Entertainment", info: "1996" },
                { name: "JYP Entertainment", info: "1997" },
                { name: "Starship Entertainment", info: "2008" },
                { name: "KQ Entertainment", info: "2013" }
            ]
        },
        {
            titel: "Ordne diese K-Pop-Companies (Generation 2) nach Gründung!",
            hinweis: "⬆️ Oben = <b>Älteste</b> | ⬇️ Unten = <b>Neueste</b>",
            elemente: [
                { name: "DSP Media", info: "1991" },
                { name: "Big Hit (heute HYBE)", info: "2005" },
                { name: "Cube Entertainment", info: "2006" },
                { name: "Pledis Entertainment", info: "2007" },
                { name: "Source Music", info: "2009" }
            ]
        },
        {
            titel: "Ordne diese K-Pop-Gruppen nach ihrem Debüt-Datum!",
            hinweis: "⬆️ Oben = <b>Frühestes Debüt</b> | ⬇️ Unten = <b>Neuestes Debüt</b>",
            elemente: [
                { name: "Monsta X", info: "Mai 2015" },
                { name: "TWICE", info: "Okt. 2015" },
                { name: "Stray Kids", info: "März 2018" },
                { name: "aespa", info: "Nov. 2020" },
                { name: "ILLIT", info: "März 2024" }
            ]
        },
        {
            titel: "Ordne diese Anime nach dem Start ihrer TV-Serie!",
            hinweis: "⬆️ Oben = <b>Ältester Anime</b> | ⬇️ Unten = <b>Neuester Anime</b>",
            elemente: [
                { name: "Dragon Ball", info: "1986" },
                { name: "One Piece", info: "1999" },
                { name: "Naruto", info: "2002" },
                { name: "Attack on Titan", info: "2013" },
                { name: "Jujutsu Kaisen", info: "2020" }
            ]
        }
    ];

    let aktuelleRunde = null;
    let aktuelleReihenfolge = [];
    let rundeGeloest = false;

    const frageEl   = document.getElementById('sort-frage');
    const checkBtn  = document.getElementById('sort-check-btn');
    const statusEl  = document.getElementById('sort-status');

    function ladeSortierRunde() {
        let neueRunde;
        do {
            neueRunde = sortierRunden[Math.floor(Math.random() * sortierRunden.length)];
        } while (neueRunde === aktuelleRunde && sortierRunden.length > 1);

        aktuelleRunde = neueRunde;
        rundeGeloest = false;

        if (frageEl) frageEl.innerText = aktuelleRunde.titel;
        statusEl.innerText = "Ziehe die Karten an die richtige Position! 🦉";
        checkBtn.innerText = "Reihenfolge prüfen";

        do {
            aktuelleReihenfolge = [...aktuelleRunde.elemente].sort(() => Math.random() - 0.5);
        } while (istReihenfolgeRichtig());

        zeichneListe(false);
    }

    function istReihenfolgeRichtig() {
        return aktuelleReihenfolge.every((item, idx) => item.name === aktuelleRunde.elemente[idx].name);
    }

    function zeichneListe(mitAufloesung) {
        if (!listEl) return;
        listEl.innerHTML = "";

        aktuelleReihenfolge.forEach((item, index) => {
            const div = document.createElement('div');
            div.className = 'sort-item';
            div.dataset.index = index;

            if (mitAufloesung) {
                const istKorrekt = item.name === aktuelleRunde.elemente[index].name;
                div.classList.add(istKorrekt ? 'richtig' : 'falsch');
                div.innerHTML = `
                    <span>${index + 1}. ${item.name}</span>
                    <span style="font-size: 0.85rem; opacity: 0.9;">(${item.info}) ${istKorrekt ? '✅' : '❌'}</span>
                `;
            } else {
                div.innerHTML = `
                    <span>☰ ${item.name}</span>
                    <div class="sort-arrows">
                        <button class="arrow-btn" onclick="verschiebeKarte(${index}, -1)" ${index === 0 ? 'disabled style="opacity:0.3;"' : ''}>⬆️</button>
                        <button class="arrow-btn" onclick="verschiebeKarte(${index}, 1)" ${index === aktuelleReihenfolge.length - 1 ? 'disabled style="opacity:0.3;"' : ''}>⬇️</button>
                    </div>
                `;
                aktiviereTouchDrag(div, index);
            }

            listEl.appendChild(div);
        });
    }

    window.verschiebeKarte = function(index, richtung) {
        if (rundeGeloest) return;
        const zielIndex = index + richtung;
        if (zielIndex < 0 || zielIndex >= aktuelleReihenfolge.length) return;

        const temp = aktuelleReihenfolge[index];
        aktuelleReihenfolge[index] = aktuelleReihenfolge[zielIndex];
        aktuelleReihenfolge[zielIndex] = temp;

        zeichneListe(false);
    };

    function aktiviereTouchDrag(element, startIndex) {
        element.addEventListener('pointerdown', (e) => {
            if (e.target.closest('.arrow-btn') || rundeGeloest) return;

            element.classList.add('dragging');
            element.setPointerCapture(e.pointerId);

            const onPointerMove = (moveEvent) => {
                const karten = [...listEl.querySelectorAll('.sort-item')];
                karten.forEach((karte, zielIndex) => {
                    if (zielIndex === startIndex) return;
                    const rect = karte.getBoundingClientRect();
                    const mitteY = rect.top + rect.height / 2;

                    if ((startIndex < zielIndex && moveEvent.clientY > mitteY) ||
                        (startIndex > zielIndex && moveEvent.clientY < mitteY)) {
                        
                        const bewegt = aktuelleReihenfolge.splice(startIndex, 1)[0];
                        aktuelleReihenfolge.splice(zielIndex, 0, bewegt);
                        startIndex = zielIndex;
                        zeichneListe(false);
                        
                        const neueKarte = listEl.querySelectorAll('.sort-item')[startIndex];
                        if (neueKarte) neueKarte.classList.add('dragging');
                    }
                });
            };

            const onPointerUp = () => {
                element.classList.remove('dragging');
                listEl.querySelectorAll('.sort-item').forEach(k => k.classList.remove('dragging'));
                window.removeEventListener('pointermove', onPointerMove);
                window.removeEventListener('pointerup', onPointerUp);
            };

            window.addEventListener('pointermove', onPointerMove);
            window.addEventListener('pointerup', onPointerUp);
        });
    }

    if (checkBtn) {
        checkBtn.onclick = () => {
            if (rundeGeloest) {
                ladeSortierRunde();
                return;
            }

            const alleRichtig = istReihenfolgeRichtig();
            zeichneListe(true);

            if (alleRichtig) {
                rundeGeloest = true;
                statusEl.innerHTML = `<span style="color:#4dff88; font-weight:bold;">🎉 Perfekt sortiert! Alles in der richtigen Reihenfolge!</span>`;
                checkBtn.innerText = "🔄 Nächste Sortier-Runde";
            } else {
                statusEl.innerHTML = `<span style="color:#ff4d4d; font-weight:bold;">Noch nicht ganz! ❌</span> Rote Karten sind am falschen Platz.`;
                checkBtn.innerText = "Nochmal sortieren";
                setTimeout(() => {
                    if (!rundeGeloest) {
                        zeichneListe(false);
                        checkBtn.innerText = "Reihenfolge prüfen";
                    }
                }, 2200);
            }
        };
    }

    ladeSortierRunde();
}

