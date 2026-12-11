/* ==========================================================================
   Black Clover · Web de fans · M0373 RA2 P2 (Juan Limam)
   JavaScript del lloc (vanilla, sense llibreries). Un sol fitxer per a totes
   les pàgines: cada funció comprova si el seu element existeix abans d'actuar.

     1. Marca que JavaScript funciona
     2. Menú hamburguesa (mòbil)
     3. Filtre de personatges
     4. Galeria: visor amb imatge anterior / següent
     5. Formulari: missatges d'error al costat de cada camp
     6. Botó "tornar a dalt"
   ========================================================================== */

"use strict";

/* 1. MARCA QUE JAVASCRIPT FUNCIONA ======================================== */
// El CSS només amaga el menú del mòbil si existeix la classe "js".
// Així, si el JavaScript falla, el menú continua visible i la web es pot fer servir.
document.documentElement.classList.add("js");


/* 2. MENÚ HAMBURGUESA ===================================================== */
function iniciaMenu() {
    const boto = document.querySelector(".boto-menu");
    const menu = document.getElementById("menu-principal");
    if (!boto || !menu) return;

    boto.addEventListener("click", function () {
        const obert = menu.classList.toggle("obert");
        boto.setAttribute("aria-expanded", obert ? "true" : "false");
        boto.textContent = obert ? "✕ Tanca" : "☰ Menú";
    });
}


/* 3. FILTRE DE PERSONATGES ================================================ */
// Crea uns botons a partir de l'atribut data-grup de cada targeta
// i amaga les que no són del grup triat.
function iniciaFiltre() {
    const llista = document.querySelector("[data-filtrable]");
    if (!llista) return;

    const targetes = llista.querySelectorAll("[data-grup]");
    const grups = [
        { valor: "tots", text: "Tots" },
        { valor: "black-bulls", text: "Black Bulls" },
        { valor: "golden-dawn", text: "Golden Dawn" },
        { valor: "altres", text: "Altres" }
    ];

    // Contenidor dels botons, situat just abans de la llista
    const filtre = document.createElement("div");
    filtre.className = "filtre";
    filtre.setAttribute("role", "group");
    filtre.setAttribute("aria-label", "Filtra els personatges per esquadró");

    grups.forEach(function (grup) {
        const boto = document.createElement("button");
        boto.type = "button";
        boto.textContent = grup.text;
        boto.dataset.valor = grup.valor;
        boto.setAttribute("aria-pressed", grup.valor === "tots" ? "true" : "false");
        filtre.appendChild(boto);
    });

    llista.before(filtre);

    filtre.addEventListener("click", function (event) {
        const boto = event.target.closest("button");
        if (!boto) return;
        const valor = boto.dataset.valor;

        // Marca el botó actiu
        filtre.querySelectorAll("button").forEach(function (b) {
            b.setAttribute("aria-pressed", b === boto ? "true" : "false");
        });

        // Mostra o amaga cada targeta
        targetes.forEach(function (targeta) {
            const coincideix = valor === "tots" || targeta.dataset.grup === valor;
            targeta.classList.toggle("amagat", !coincideix);
        });
    });
}


/* 4. GALERIA: VISOR AMB ANTERIOR / SEGÜENT ================================ */
function iniciaGaleria() {
    const visor = document.getElementById("visor");
    if (!visor) return;

    const botons = Array.from(document.querySelectorAll(".ampliar"));
    const imatge = document.getElementById("visor-imatge");
    const titol = document.getElementById("visor-titol");
    let actual = 0;

    // Mostra al visor la imatge número "posicio"
    function mostra(posicio) {
        actual = (posicio + botons.length) % botons.length;   // dona la volta
        const img = botons[actual].querySelector("img");
        imatge.src = img.src;
        imatge.alt = img.alt;
        titol.textContent = botons[actual].closest("figure").querySelector("figcaption").textContent;
    }

    botons.forEach(function (boto, posicio) {
        boto.addEventListener("click", function () {
            mostra(posicio);
            visor.showModal();                 // la tecla Esc també el tanca
        });
    });

    document.getElementById("visor-anterior").addEventListener("click", function () {
        mostra(actual - 1);
    });
    document.getElementById("visor-seguent").addEventListener("click", function () {
        mostra(actual + 1);
    });
    document.getElementById("visor-tancar").addEventListener("click", function () {
        visor.close();
    });

    // Fletxes del teclat per passar d'imatge
    visor.addEventListener("keydown", function (event) {
        if (event.key === "ArrowLeft") mostra(actual - 1);
        if (event.key === "ArrowRight") mostra(actual + 1);
    });

    // Clic fora de la imatge (sobre el fons fosc) per tancar
    visor.addEventListener("click", function (event) {
        if (event.target === visor) visor.close();
    });
}


/* 5. FORMULARI: MISSATGES D'ERROR ========================================= */
// La validació la fa l'HTML5 (required, type, pattern, minlength...).
// JavaScript només tradueix l'error a un missatge clar sota cada camp.
function missatgeError(camp) {
    const v = camp.validity;
    if (v.valueMissing) return camp.type === "checkbox" ? "Has de marcar aquesta casella." : "Aquest camp és obligatori.";
    if (v.typeMismatch) return "Escriu un correu vàlid, per exemple nom@exemple.cat.";
    if (v.tooShort) return "Ha de tenir com a mínim " + camp.minLength + " caràcters (ara en té " + camp.value.length + ").";
    if (v.patternMismatch) return "Només pots fer servir lletres i espais.";
    if (v.rangeUnderflow || v.rangeOverflow) return "Ha de ser un número entre " + camp.min + " i " + camp.max + ".";
    if (v.badInput) return "Escriu un número.";
    return "";
}

function iniciaFormulari() {
    const formulari = document.getElementById("formulari-contacte");
    if (!formulari) return;

    const camps = formulari.querySelectorAll("input, select, textarea");
    const missatge = document.getElementById("missatge");
    const comptador = document.getElementById("comptador");
    const avisEnviat = document.getElementById("missatge-enviat");

    // Escriu (o esborra) l'error d'un camp al seu <p class="error-camp">
    function revisa(camp) {
        const caixa = document.getElementById("error-" + camp.id);
        if (caixa) caixa.textContent = camp.checkValidity() ? "" : missatgeError(camp);
    }

    camps.forEach(function (camp) {
        camp.addEventListener("blur", function () { revisa(camp); });     // en sortir del camp
        camp.addEventListener("input", function () {                     // mentre s'escriu, només si ja hi havia error
            const caixa = document.getElementById("error-" + camp.id);
            if (caixa && caixa.textContent) revisa(camp);
        });
        camp.addEventListener("invalid", function () { revisa(camp); });  // en intentar enviar
    });

    // Comptador de caràcters del missatge
    if (missatge && comptador) {
        missatge.addEventListener("input", function () {
            comptador.textContent = missatge.value.length;
        });
    }

    // Només arriba aquí si tots els camps són vàlids
    formulari.addEventListener("submit", function (event) {
        event.preventDefault();                // demostratiu: no s'envia res
        avisEnviat.hidden = false;
        formulari.reset();
        if (comptador) comptador.textContent = "0";
        avisEnviat.focus();
    });

    formulari.addEventListener("reset", function () {
        if (comptador) comptador.textContent = "0";
        formulari.querySelectorAll(".error-camp").forEach(function (caixa) {
            caixa.textContent = "";
        });
    });
}


/* 6. BOTÓ "TORNAR A DALT" ================================================= */
function iniciaTornarDalt() {
    const boto = document.createElement("button");
    boto.type = "button";
    boto.className = "tornar-dalt";
    boto.setAttribute("aria-label", "Torna a dalt de tot");
    boto.textContent = "↑";
    document.body.appendChild(boto);

    // Apareix quan s'ha baixat més de 400px
    window.addEventListener("scroll", function () {
        boto.classList.toggle("visible", window.scrollY > 400);
    });

    boto.addEventListener("click", function () {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}


/* Arrencada: s'executa quan l'HTML ja està carregat (atribut defer) */
iniciaMenu();
iniciaFiltre();
iniciaGaleria();
iniciaFormulari();
iniciaTornarDalt();
