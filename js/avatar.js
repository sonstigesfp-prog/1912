// ==========================================
// SCHWEINCHEN-AVATAR LOGIK
// ==========================================

// Werte aus dem Speicher laden (Startwert: 80%)
let stats = {
    essen:    parseInt(localStorage.getItem('pig_essen'))    || 80,
    waschen:  parseInt(localStorage.getItem('pig_waschen'))  || 80,
    schlafen: parseInt(localStorage.getItem('pig_schlafen')) || 80,
    spielen:  parseInt(localStorage.getItem('pig_spielen'))  || 80
};

let aktuellesOutfit = localStorage.getItem('pig_outfit') || "";

// HIER SPÄTER DEINE EIGENEN ESSENS- & KLEIDUNGS-BILDER EINTRAGEN:
const ESSEN_LISTE = [
    { name: "Apfel",    icon: "🍎", bild: "", plusEssen: 15 },
    { name: "Erdbeere", icon: "🍓", bild: "", plusEssen: 15 },
    { name: "Kuchen",   icon: "🍰", bild: "", plusEssen: 25 }
];

const KLEIDUNG_LISTE = [
    { name: "Krone",    icon: "👑", bild: "" },
    { name: "Schleife", icon: "🎀", bild: "" },
    { name: "Brille",   icon: "🕶️", bild: "" },
    { name: "Ausziehen",icon: "❌", bild: "clear" }
];

const statusText = document.getElementById('pig-status-text');
const pigChar    = document.getElementById('pig-character');
const pigMouth   = document.getElementById('pig-mouth');
const pigCloth   = document.getElementById('pig-cloth');
const subMenuBox = document.getElementById('sub-menu-box');

function updateAllCircles() {
    for (let key in stats) {
        stats[key] = Math.min(100, Math.max(0, stats[key]));
        localStorage.setItem('pig_' + key, stats[key]);
        
        const circleEl = document.getElementById('circle-' + key);
        if (circleEl) {
            circleEl.style.setProperty('--p', stats[key]);
        }
    }

    // Kleidung anzeigen
    if (pigCloth) pigCloth.innerHTML = aktuellesOutfit;

    // Wenn Schlaf-Balken unter 30% fällt: Schwein setzt sich müde hin!
    if (pigChar) {
        if (stats.schlafen <= 30) {
            pigChar.classList.add('sitting');
        } else {
            pigChar.classList.remove('sitting');
        }
    }
}

// Untermenü für Essen oder Kleidung öffnen
window.openSubMenu = function(typ) {
    subMenuBox.style.display = "flex";
    if (typ === 'essen') {
        subMenuBox.innerHTML = ESSEN_LISTE.map((item, idx) => 
            `<button class="game-btn outfit-btn" onclick="feedPig(${idx})">${item.icon} ${item.name}</button>`
        ).join("");
    } else if (typ === 'kleidung') {
        subMenuBox.innerHTML = KLEIDUNG_LISTE.map((item, idx) => 
            `<button class="game-btn outfit-btn" onclick="wearCloth(${idx})">${item.icon} ${item.name}</button>`
        ).join("");
    }
};

// 1. ESSEN -> Öffnet den Mund!
window.feedPig = function(index) {
    const food = ESSEN_LISTE[index];
    if (stats.essen >= 100) {
        statusText.innerText = "Oink! Ich bin schon pappsatt! 🐷✨";
        return;
    }

    stats.essen += food.plusEssen;
    stats.waschen -= 5; // Essen macht ein kleines bisschen schmutzig
    statusText.innerText = `Mjam! Lecker ${food.name}! *Mampf* ${food.icon}`;
    
    // Mund weit öffnen für 1,2 Sekunden
    if (pigMouth) {
        pigMouth.setAttribute('rx', '8');
        pigMouth.setAttribute('ry', '7');
        setTimeout(() => {
            pigMouth.setAttribute('rx', '5');
            pigMouth.setAttribute('ry', '1.5');
        }, 1200);
    }

    updateAllCircles();
};

// 2. WASCHEN
window.actionWash = function() {
    subMenuBox.style.display = "none";
    stats.waschen += 25;
    statusText.innerText = "Plitsch platsch! Jetzt bin ich wieder blitzblank! 🫧✨";
    updateAllCircles();
};

// 3. SCHLAFEN -> Setzt sich hin und lädt Energie auf
window.actionSleep = function() {
    subMenuBox.style.display = "none";
    stats.schlafen += 30;
    statusText.innerText = "Zzz... *setzt sich hin und ruht sich aus* 💤";
    
    if (pigChar) {
        pigChar.classList.add('sitting');
        setTimeout(() => updateAllCircles(), 1500);
    }
};

// 4. SPIELEN -> Hüpft fröhlich
window.actionPlay = function() {
    subMenuBox.style.display = "none";
    if (stats.schlafen <= 20) {
        statusText.innerText = "Ich bin zu müde zum Spielen... 💤";
        return;
    }
    stats.spielen += 20;
    stats.schlafen -= 15;
    stats.essen -= 10;
    statusText.innerText = "Juhu! Spielen macht Spaß! 🧶🐷";

    if (pigChar) {
        pigChar.classList.remove('jumping');
        void pigChar.offsetWidth;
        pigChar.classList.add('jumping');
    }
    updateAllCircles();
};

// 5. KLEIDUNG ANZIEHEN
window.wearCloth = function(index) {
    const cloth = KLEIDUNG_LISTE[index];
    if (cloth.bild === "clear") {
        aktuellesOutfit = "";
        statusText.innerText = "Kleidung ausgezogen! 🐷";
    } else {
        // Wenn du später ein eigenes Bild einträgst, wird automatisch das <img> genutzt!
        aktuellesOutfit = cloth.bild ? `<img src="${cloth.bild}" style="width:65px;">` : cloth.icon;
        statusText.innerText = `Steht mir super: ${cloth.name}! ✨`;
    }
    localStorage.setItem('pig_outfit', aktuellesOutfit);
    updateAllCircles();
};

// Beim Laden alles anzeigen
updateAllCircles();
