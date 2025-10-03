function Load() { // OLDAL BETÖLTÉSE / OLDAL VÁLTÁSA

        jelenlegiOldal = window.location.pathname.split('/').pop(); // Jelenlegi tartózkodási hely lekérése

        gomb = document.querySelectorAll(".menuButton");
        text = document.querySelectorAll(".menuText");

        switch (jelenlegiOldal) { // Oldalak megkülönböztetése
            case "index.html":
                if (elozoOldal == "library") menuAktivalas1(gomb[1], "#525255", text[1], "white", "15%");
                else if (elozoOldal == "profile") menuAktivalas2(gomb[2], "#525255", text[2], "white", "rotate(-30deg)", "rotate(30deg)", "5%", "64%");
                
                setTimeout(function() {
                    if (elozoOldal == "library") menuAktivalas1(gomb[1], "", text[1], "", "");
                    else if (elozoOldal == "profile") menuAktivalas2(gomb[2], "", text[2], "", "", "", "", "");
                    
                }, 100);

                dinamikusKartyaGeneralas(kartyak, "mainDiv");
                break;

            case "library.html":
                if (elozoOldal == "index") menuAktivalas1(gomb[0], "#525255", text[0], "white", "15%");
                else if (elozoOldal == "profile") menuAktivalas2(gomb[2], "#525255", text[2], "white", "rotate(-30deg)", "rotate(30deg)", "5%", "64%");

                setTimeout(function() {
                    if (elozoOldal == "index") menuAktivalas1(gomb[0], "", text[0], "", "");
                    else if (elozoOldal == "profile") menuAktivalas2(gomb[2], "", text[2], "", "", "", "", "");
                    
                }, 100);

                dinamikusKartyaGeneralas("konyvtar", "mainDiv");
                break;

            case "profile.html":
                if (elozoOldal == "index") menuAktivalas1(gomb[0], "#525255", text[0], "white", "15%");
                else if (elozoOldal == "library") menuAktivalas1(gomb[1], "#525255", text[1], "white", "15%");

                document.getElementById("avatar").src = "Images/" + localStorage.getItem("avatar") + ".png";
                document.getElementById("collected").innerHTML = (((localStorage.getItem("konyvtar")).split('|')).slice(1)).length;
                document.getElementById("spentMoney").innerHTML = "$" + szamFormalas(Number(localStorage.getItem("totalSpent")));
                document.getElementById("balance").innerHTML = "$" + szamFormalas(Number(localStorage.getItem("penz")));
                document.getElementById("cartItems").innerHTML = (((localStorage.getItem("kosar")).split('|')).slice(1)).length;

                setTimeout(function() {
                    if (elozoOldal == "index") menuAktivalas1(gomb[0], "", text[0], "", "");
                    else if (elozoOldal == "library") menuAktivalas1(gomb[1], "", text[1], "", "");
                    
                }, 100);
                break;

            case "aboutGame.html":
                dinamikusAdatGeneralas();
                break;
            
            case "cart.html":
                dinamikusKartyaGeneralas("kosar", "cartDiv");
                break;

            default: break;
        }

        button = document.querySelectorAll(".menuButton");
        if (tema % 2 == 0) { // Sötét téma
            document.getElementById("logo").src = "Images/Logo_White.png";
            if (jelenlegiOldal == "library.html") {
                document.querySelectorAll(".downloadIcon").forEach(function(icon) {
                    icon.src = "Images/DownloadIcon.png";
                });
            }

            document.documentElement.style.setProperty('--betuSzin', '#DDDDDE');
            document.documentElement.style.setProperty('--hatterSzin', '#101014');
            document.documentElement.style.setProperty('--cimSzin', 'white');

            document.getElementById("titleDiv").style.backgroundImage = "linear-gradient(to top, rgba(15, 15, 19, 0.1) 0.5%, rgba(15, 15, 19, 0.2) 1%, rgba(15, 15, 19, 0.5) 2%, rgba(15, 15, 19, 1) 5%, var(--hatterSzin) 30%";
        } 
        else { //Világos téma
            document.getElementById("logo").src = "Images/Logo.png";
            if (jelenlegiOldal == "library.html") {
                document.querySelectorAll(".downloadIcon").forEach(function(icon) {
                    icon.src = "Images/DownloadIcon_Black.png";
                });
            }

            document.documentElement.style.setProperty('--betuSzin', '#525252');
            document.documentElement.style.setProperty('--hatterSzin', 'white');
            document.documentElement.style.setProperty('--cimSzin', 'black');

            document.getElementById("titleDiv").style.backgroundImage = "linear-gradient(to top, rgba(255, 255, 255, 0.1) 0.5%, rgba(255, 255, 255, 0.2) 1%, rgba(255, 255, 255, 0.5) 2%, rgba(255, 255, 255, 1) 5%, var(--hatterSzin) 30%";
        }
}
document.addEventListener("DOMContentLoaded", Load); // Várja meg, amíg minden betöltődik (ID-k is)

function menuAktivalas1(elem1, bg_color, elem2, color, margin) { // 1. Módszer

    elem1.style.backgroundColor = bg_color;
    elem2.style.color = color;
    elem2.style.marginLeft = margin;
}

function menuAktivalas2(elem1, bg_color, elem2, color, rotate_l, rotate_r, margin_l, margin_r) { // 2. Módszer

    p_left = document.getElementById("profile_left");
    p_right = document.getElementById("profile_right");

    elem1.style.backgroundColor = bg_color;
    elem2.style.color = color;

    p_left.style.transform = rotate_l;
    p_left.style.marginLeft = margin_l;

    p_right.style.transform = rotate_r;
    p_right.style.marginLeft = margin_r;
}

let osszeg = 0;
function dinamikusKartyaGeneralas(lista, div) { // Kártyák dinamikus létrehozása

    const mainDiv = document.getElementById(div);

    let mode = 0;
    let oszlop = 4;

    // Kosár
    let ar_ = 0;
    let ado = 0;
    penzosszeg = Number(localStorage.getItem("penz"));

    if (["kosar", "konyvtar"].includes(lista)) { // Kosár tartalmának létrehozása
        
        elemek = ((localStorage.getItem(lista)).split("|")).slice(1);
        if (lista == "kosar") {
            mode = 1;
            oszlop = 3;
        }
        else mode = 2;

        lista = [];
        for (var i = 0; i < elemek.length; i++) {
            lista.push(kartyak[elemek[i]]);
        }        
    }

    for (var i = 0; i < lista.length; i++) {
        // Elemek létrehozása
        const ujKartyaBorder = document.createElement("div");
        const ujKartya = document.createElement("div");
        const karakter = document.createElement("img");
        const tipus = document.createElement("p");
        const cim = document.createElement("p");
        const ar = document.createElement("p");

        // Classok hozzárendelése
        ujKartya.className = "game_card";
        karakter.className = "character";
        tipus.className = "game_type";
        cim.className = "game_name";
        ar.className = "game_price";
        if (i % oszlop == 0) ujKartyaBorder.className = "card_border first_card";
        else ujKartyaBorder.className = "card_border";

        // További beállítások
        ujKartya.style.backgroundImage = "url('Images/Games/" + (lista[i])[0] + "_BG.png')";
        karakter.src = "Images/Games/"+ (lista[i])[0] +"_Character.png";
        tipus.innerHTML = (lista[i])[1];
        cim.innerHTML = (lista[i])[2];

        ar.innerHTML = "";
        let konyvtar_ = [];
        konyvtar_ = ((localStorage.getItem("konyvtar")).split('|')).slice(1);
        
        if ((lista[i])[3] == 0) ar.innerHTML = "Free";
        if (konyvtar_.includes((lista[i])[4]).toString()) {
            for (var j = 0; j < konyvtar_.length; j++) {
                if (konyvtar_[j] == (lista[i])[4]) {
                    ar.innerHTML = "You Own This Item";
                }
            }
        }
        
        if (ar.innerHTML == "") ar.innerHTML = "$" + (lista[i])[3];

        ujKartyaBorder.id = (lista[i])[4];
        ujKartyaBorder.addEventListener('click', function() {
            localStorage.setItem("gameIndex", ujKartyaBorder.id);
            window.location.href='aboutGame.html?page=aboutGame';
        });

        // Szülőkhöz rendelés
        ujKartyaBorder.appendChild(ujKartya);
        ujKartyaBorder.appendChild(karakter);
        ujKartyaBorder.appendChild(tipus);
        ujKartyaBorder.appendChild(cim);
        ujKartyaBorder.appendChild(ar);

        if (mode == 1) { // Elem törlése gomb hozzáadás
            const levetelBtn = document.createElement("button");
            levetelBtn.className = "levetelGomb";
            levetelBtn.innerHTML = "Remove";

            levetelBtn.addEventListener('click', function(event) {
                let elem_index;
                for (var j=0; j<elemek.length; j++) {
                    if (ujKartyaBorder.id == elemek[j]) {
                        elem_index = j;
                        break;
                    }
                }
                elemek.splice(elem_index, 1); // Elem törlése

                var k = ""; // Új kosár
                for (var j = 0; j < elemek.length; j++) k += "|" + elemek[j];

                // Kosár frissítése
                localStorage.setItem("kosar", k);
                window.location.href='cart.html?page=Cart';
                event.stopPropagation();
            });

            ar_ += (lista[i])[3];
            ado += ar_ * 0.20; // 20%-os adó játékonként

            ujKartyaBorder.appendChild(levetelBtn);
        }
        if (mode == 2) {
            const downloadIcon = document.createElement("img");
            downloadIcon.src = "Images/DownloadIcon.png";
            downloadIcon.className = "downloadIcon";

            downloadIcon.addEventListener('click', function(event) {
                event.stopPropagation();
            });

            ujKartyaBorder.appendChild(downloadIcon);
        }

        if (oszlop == 3) document.documentElement.style.setProperty('--kartyaWidth', '19.942%');

        mainDiv.appendChild(ujKartyaBorder);
    }
    
    if (oszlop == 3) {
        osszeg = ar_ + ado;
        document.getElementById("befizetoAr").innerHTML = "$" + szamFormalas(ar_);
        document.getElementById("befizetoAdo").innerHTML = "$" + szamFormalas(ado);
        document.getElementById("befizetoOsszeg").innerHTML = "$" + szamFormalas(osszeg);
        document.getElementById("jelenlegiPenz").innerHTML = "$" + szamFormalas(penzosszeg);
        document.getElementById("vasarlasUtaniPenz").innerHTML = "$" + szamFormalas(penzosszeg - osszeg);

        if ((penzosszeg - osszeg) >= 0) {
            document.documentElement.style.setProperty('--gombSzin', '#3B338A');
        }
        else {
            document.documentElement.style.setProperty('--gombSzin', '#bf0000');
        }
    }
}

function szamFormalas(ertek) {
    return parseFloat(ertek.toFixed(5)).toString();
}

function dinamikusAdatGeneralas() { // Játékok adatainak megjelenítése ID alapján

    index = localStorage.getItem("gameIndex");

    let konyvtar_ = [];
    konyvtar_ = ((localStorage.getItem("konyvtar")).split('|')).slice(1);
    
    let sikeresTalalat = false;
    if (konyvtar_.includes(index.toString())) {
        for (var j = 0; j < konyvtar_.length; j++) {
            if (konyvtar_[j] == index.toString()) {
                document.getElementById("toCart").style.display = "none";
                document.getElementById("buy").innerHTML = "View In Library";
                document.getElementById("BefizetoDiv").style.display = "none";
                document.documentElement.style.setProperty('--gombSzin', '#3B338A');
                document.getElementById("gameDiv_r").style.marginTop = "8%";
                document.getElementById("gameDiv_r").style.top = "0";
                sikeresTalalat = true;
            }
        }
    }
    else if (sikeresTalalat == false) {
        elemek = ((localStorage.getItem("kosar")).split("|")).slice(1);
        if (elemek.includes(index)) document.getElementById("toCart").innerHTML = "View In Cart";

        ar_ = (kartyak[index])[3];
        ado = ar_ * 0.20;
        osszeg = ar_ + ado;
        penzosszeg = Number(localStorage.getItem("penz"));

        document.getElementById("befizetoAr").innerHTML = "$" + szamFormalas(ar_);
        document.getElementById("befizetoAdo").innerHTML = "$" + szamFormalas(ado);
        document.getElementById("befizetoOsszeg").innerHTML = "$" + szamFormalas(osszeg);
        document.getElementById("jelenlegiPenz").innerHTML = "$" + szamFormalas(penzosszeg);
        document.getElementById("vasarlasUtaniPenz").innerHTML = "$" + szamFormalas(penzosszeg - osszeg);
        document.getElementById("BefizetoDiv").querySelector('h1').innerHTML = "Summary";

        if ((penzosszeg - osszeg) >= 0) 
            document.documentElement.style.setProperty('--gombSzin', '#3B338A');
        else 
            document.documentElement.style.setProperty('--gombSzin', '#bf0000');
    }
    
    document.getElementById("game_trailer").src = (kartya_adatok[index])[0];
    document.getElementById("game_info").innerHTML = (kartya_adatok[index])[1];
    document.getElementById("game_title").innerHTML = (kartyak[index])[5];
}

function kosarba() { // Hozzáadás egy játékot a kosárba
    
    index = localStorage.getItem("gameIndex");

    kosar = localStorage.getItem("kosar");
    elemek = kosar.split('|');

    if (!elemek.includes(index)) {
        localStorage.setItem("kosar", kosar + "|" + index);
        document.getElementById("toCart").innerHTML = "View In Cart";
    }
    else {
        window.location.href="cart.html?page=Cart";
    }
}
function vasarlas(id) { // Termék vásárlás
    
    index = localStorage.getItem("gameIndex");

    if ((localStorage.getItem("konyvtar")).includes(index)) {
        window.location.href='library.html?page=Library';
        menuValtozas('library');
    }
    else {
        if (id == "toCart") {
            elemek = localStorage.getItem("kosar");
            if (penzosszeg - osszeg >= 0 && elemek.length > 0) {
        
                konyvtar = localStorage.getItem("konyvtar");
                localStorage.setItem("konyvtar", konyvtar + elemek);
                localStorage.setItem("kosar", "");
                localStorage.setItem("penz", penzosszeg-osszeg);
                localStorage.setItem("totalSpent", Number(localStorage.getItem("totalSpent")) + osszeg);

                window.location.href="cart.html?page=Cart";
            }
        }
        else if (penzosszeg - osszeg >= 0) {
            konyvtar = localStorage.getItem("konyvtar");
            localStorage.setItem("konyvtar", konyvtar + "|" + index);
            localStorage.setItem("penz", penzosszeg-osszeg);
            localStorage.setItem("totalSpent", Number(localStorage.getItem("totalSpent")) + osszeg);

            elemek = ((localStorage.getItem("kosar")).split("|")).slice(1);
            let elem_index;
            for (var j=0; j<elemek.length; j++) {
                if ((kartyak[index])[4] == elemek[j]) {
                    elem_index = j;
                    break;
                }
            }
            if (elem_index != null) {
                elemek.splice(elem_index, 1);

                var k = ""; // Új kosár
                for (var j = 0; j < elemek.length; j++) k += "|" + elemek[j];

                // Kosár frissítése
                localStorage.setItem("kosar", k);
            }

            window.location.href="aboutGame.html?page=aboutGame";
        }
    }
}


function menuValtozas(oldal) { // Menügomb váltás
    elozoOldal = localStorage.getItem("elozoOldal");
    localStorage.setItem("elozoOldal", oldal);
}


document.addEventListener("DOMContentLoaded", function() { // TÉMA VÁLTÁS (sötét/világos)
    const elem = document.getElementById("logo");
    let fogas = false;
    let huzas = false;

    elem.addEventListener("mousedown", (event) => {
        fogas = true;
        huzas = false;

        // Csak egyszer fusson le, ha az egér mozog
        elem.addEventListener("mousemove", function mouseMove(event) {
            if (fogas && !huzas) {
                huzas = true;

                document.getElementById("logo").style.transition = "0.7s";
                document.getElementById("logo").style.transform = "rotate(1080deg)";

                setTimeout(function() {
                    document.getElementById("logo").style.transition = "0s";
                    document.getElementById("logo").style.transform = "rotate(0deg)";
                    location.reload(); // Oldal újratöltése
                }, 700);

                tema++;
                localStorage.setItem("tema", tema);
                elem.removeEventListener("mousemove", mouseMove);
            }
        });
    });

    elem.addEventListener("mouseup", () => {
        fogas = false;
        if (!huzas) return;
    });
});

function avatarCsere() {
    const avatarElem = document.getElementById("avatar");
    avatarElem.style.transition = "var(--globalTransition)";
    avatarElem.style.transform = "rotateY(450deg)";

    setTimeout(function() {
            
        if (localStorage.getItem("avatar") == "Boy") localStorage.setItem("avatar", "Girl");
        else localStorage.setItem("avatar", "Boy");

        avatar = localStorage.getItem("avatar");
        avatarElem.src = "Images/" + avatar + ".png";
        avatarElem.style.transform = "rotateY(720deg)";
        
    }, 700);
    setTimeout(function() {
        avatarElem.style.transition = "0s";
        avatarElem.style.transform = "rotateY(0deg)";
    }, 1400);
}


// Lokális tárolók létrehozása
let penzosszeg = localStorage.getItem("penz");
if (penzosszeg === null) {
    penzosszeg = 300;
    localStorage.setItem("penz", penzosszeg);
}
let gameIndex = localStorage.getItem("gameIndex");
if (gameIndex === null) {
    gameIndex = 0;
    localStorage.setItem("gameIndex", gameIndex);
}
let kosar = localStorage.getItem("kosar");
if (kosar === null) {
    kosar = "";
    localStorage.setItem("kosar", kosar);
}
let tema = localStorage.getItem("tema");
if (tema === null) {
    tema = 0;
    localStorage.setItem("tema", tema);
}
let elozoOldal = localStorage.getItem("elozoOldal");
if (elozoOldal === null) {
    elozoOldal = "index";
    localStorage.setItem("elozoOldal", elozoOldal);
}
let konyvtar = localStorage.getItem("konyvtar");
if (konyvtar === null) {
    konyvtar = "";
    localStorage.setItem("konyvtar", konyvtar);
}
let avatar = localStorage.getItem("avatar");
if (avatar === null) {
    avatar = "Boy";
    localStorage.setItem("avatar", avatar);
}
let totalSpent = localStorage.getItem("totalSpent");
if (totalSpent === null) {
    totalSpent = 0;
    localStorage.setItem("totalSpent", totalSpent);
}

// Lokális tárolók resetelése
function localStorage_reset() {

    localStorage.removeItem("tema");
    localStorage.removeItem("elozoOldal");
    localStorage.removeItem("kosar");
    localStorage.removeItem("gameIndex");
    localStorage.removeItem("penz");
    localStorage.removeItem("konyvtar");
    localStorage.removeItem("avatar");
    localStorage.removeItem("totalSpent");

    alert("Reset: LocalStorage");
}
document.addEventListener("keydown", function(event) {
    if (event.ctrlKey && event.key === "x" && window.location.pathname.split('/').pop() == "index.html") {
        event.preventDefault();
        localStorage_reset();
    }
});


// Kártya adatok
var kartyak = [
    /*Karakter kép forrás név, Játék típusa, Játék neve, Játék ára, Játék azonosítója, Teljes név*/
    ["Wukong", "Base Game", "Black Myth: Wukong", 59.99, 0, "Black Myth Wukong"],
    ["Ants", "Base Game", "Empire of the Ants", 39.99, 1, "Empire of the Ants"],
    ["FinalF", "Base Game", "FINAL FANTASY XVI", 49.99, 2, "FINAL FANTASY XVI"],
    ["Stalker2", "Base Game", "S.T.A.L.K.E.R.2: HoC", 59.99, 3, "S.T.A.L.K.E.R.2: Heart of Chornobyl"],
    ["AC_Odyssey", "Base Game", "AC: Odyssey", 59.99, 4, "Assasin's Creed: Odyssey"],
    ["GodofWar", "Base Game", "God of War", 49.99, 5, "God of War"],
    ["Goo", "Base Game", "World of Goo", 14.99, 6, "World of Goo"],
    ["Destiny", "Base Game", "Destiny 2", 0, 7, "Destiny 2"],

    ["AmongUs", "Base Game", "Among Us", 4.49, 8, "Among Us"],
    ["Witcher", "Base Game", "The Witcher 3", 49.96, 9, "The Witcher 3"],
    ["Cyberpunk", "Base Game", "Cyberpunk 2077", 59.99, 10, "Cyberpunk 2077"],
    ["FallGuy", "Base Game", "Fall Guys", 0, 11, "Fall Guys"],
    ["Achilles", "Base Game", "Achilles: LU", 24.99, 12, "Achilles: Legends Untold"],
    ["TombRaider", "Base Game", "Tomb Raider", 19.99, 13, "Tomb Raider"],
    ["DeadDaylight", "Base Game", "Dead by Daylight", 19.99, 14, "Dead by Daylight"],
    ["Horizon", "Base Game", "Horizon Zero Down", 39.99, 15, "Horizon Zero Down"],
]
var kartya_adatok = [
    // YouTube Trailer link, Játék ismertetője
    ["https://www.youtube.com/embed/pnSsgRJmsCc?si=xF3KyAy_wB5JTop3", "Black Myth: Wukong is an action RPG rooted in Chinese mythology. The story is based on Journey to the West, one of the Four Great Classical Novels of Chinese literature. You shall set out as the Destined One to venture into the challenges and marvels ahead, to uncover the obscured truth beneath the veil of a glorious legend from the past."],
    ["https://www.youtube.com/embed/xJDlwPZqv28?si=P1MFOzMl3ctDAO5w", "Conquer enemy nests and lead your colony through the perils of the forest in this groundbreaking RTS. Empire of the Ants is a photorealistic, third-person real-time strategy game where you command your insect legions in epic battles."],
    ["https://www.youtube.com/embed/aPT26Dd3OzE?si=C75q49zBRVYZDL79", "An epic dark fantasy where fates are decided by mighty Eikons and the Dominants who wield them. This is the tale of Clive Rosfield, a tragic warrior who swears revenge on the Dark Eikon Ifrit, a mysterious entity that brings calamity in its wake."],
    ["https://www.youtube.com/embed/1dHmayETd4c?si=lQ1HCVLsP5DRo3Al", "S.T.A.L.K.E.R. 2: Heart of Chornobyl is the unforgiving FPS survival adventure in a dark science-fiction open world. Scavenge for gear and resources, hunt for wonders, make hard decisions to survive and pave the path through the Chornobyl Anomalous Zone."],
    ["https://www.youtube.com/embed/6F8L3d_OIE0?si=5uDAdUnD4RLHfPoh", "From outcast to living legend, embark on an odyssey to uncover the secrets of your past and change the fate of Ancient Greece."],
    ["https://www.youtube.com/embed/K0u_kAWLJOA?si=L_BlhQ918jEBYGuk", "His vengeance against the Gods of Olympus years behind him, Kratos now lives as a man in the realm of Norse Gods and monsters. It is in this harsh, unforgiving world that he must fight to surviv and teach his son to do the same."],
    ["https://www.youtube.com/embed/3YL7uguvtlE?si=lrKOMmMfLs_Jl_7c", "Beautiful and surprising, the millions of Goo Balls who live in the World of Goo are curious to explore - but they don't know that they are in a game, or that they are extremely delicious. <br><br>Welcome to the multiple 'Game of The Year' award-winning puzzle game - World of Goo. Drag and drop living globs of goo to build structures, bridges, cannonballs, zeppelins, and giant tongues."],
    ["https://www.youtube.com/embed/dZrxWFrd1zQ?si=rpzHXe_brbEb3zHm", "Destiny 2 is an action MMO with a single evolving world that you and your friends can join anytime, anywhere, absolutely free."],
    
    ["https://www.youtube.com/embed/CermGp8bwFE?si=SIf0GF0zkEPWh-Mi", "Play with 4-15 players online or via local WiFi as you attempt to prepare your spaceship for departure, but beware as one or more random players among the Crew are Impostors bent on killing everyone!"],
    ["https://www.youtube.com/embed/53MyR_Z3i1w?si=uGUZ6-cecedWvoFD", "The most awarded game of a generation, now enhanced for the next! Experience The Witcher 3: Wild Hunt and its expansions in this definitive collection, boasting improved visuals and performance, new additional content, Photo Mode, and more!"],   
    ["https://www.youtube.com/embed/LembwKDo1Dk?si=XtPKltzJxr3_9EoQ", "Cyberpunk 2077 is an open-world, action-adventure RPG set in the dark future of Night City — a dangerous megalopolis obsessed with power, glamor, and ceaseless body modification."],
    ["https://www.youtube.com/embed/Wj3dUvGLjNQ?si=u1uVIl2dDvaDwmhk", "Fall Guys is a free, cross-platform massively multiplayer party royale game. Clumsily compete in absurd obstacle courses with friends or build your very own chaotic course to share with the community."],
    ["https://www.youtube.com/embed/TUrOitPk868?si=iLe7VuUobe1_1tMw", "Prepare for an legendary Action RPG with intense souls-like combat. Master blocking and dodging, explore vast open world with countless challenges. Rise stronger after setbacks, acquire skills, wield blazing swords or a poisoned spear. Are you ready for unforgettable adventure?"],
    ["https://www.youtube.com/embed/XYtyeqVQnRI?si=-ZWseUFdGW-e7-Jt", "Armed only with raw instincts and the ability to push beyond the limits of human endurance, Lara must fight to unravel the dark history of a forgotten island to escape its relentless hold."],
    ["https://www.youtube.com/embed/hi4G67TUV_Q?si=h6Jw767FEtflgJmZ", "Dead by Daylight is a multiplayer (4vs1) horror game where one player takes on the role of the savage Killer, and the other four players play as Survivors, trying to escape the Killer and avoid being caught and killed."],
    ["https://www.youtube.com/embed/PMmb1ct5kuE?si=zePPf1BnvgG-VdG_", "Experience Aloy’s legendary quest to unravel the mysteries of a future Earth ruled by Machines. Use devastating tactical attacks against your prey and explore a majestic open world in this award-winning action RPG!"],
]