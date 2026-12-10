/* ==========================================================================
   Portafolis de Juan Limam · M0373 RA2 P2
   JavaScript del lloc:
     1. Visualització ampliada de les imatges de la galeria (<dialog>)
     2. Formulari demostratiu: comptador de caràcters i missatge final
   ========================================================================== */

"use strict";

/* 1. GALERIA: IMATGE AMPLIADA ============================================= */
const visor = document.getElementById("visor");

if (visor) {
    const visorImatge = document.getElementById("visor-imatge");
    const visorTitol = document.getElementById("visor-titol");
    const botoTancar = document.getElementById("visor-tancar");

    // Cada botó de la galeria obre el visor amb la seva imatge
    document.querySelectorAll(".ampliar").forEach(function (boto) {
        boto.addEventListener("click", function () {
            const imatge = boto.querySelector("img");
            const titol = boto.closest("figure").querySelector("figcaption").textContent;
            visorImatge.src = imatge.src;
            visorImatge.alt = imatge.alt;
            visorTitol.textContent = titol;
            visor.showModal();                    // la tecla Esc també el tanca
        });
    });

    botoTancar.addEventListener("click", function () {
        visor.close();
    });

    // Tanca el visor si es fa clic fora de la imatge (sobre el fons)
    visor.addEventListener("click", function (event) {
        if (event.target === visor) {
            visor.close();
        }
    });
}


/* 2. FORMULARI DEMOSTRATIU ================================================ */
const formulari = document.getElementById("formulari-contacte");

if (formulari) {
    const missatge = document.getElementById("missatge");
    const comptador = document.getElementById("comptador");
    const avisEnviat = document.getElementById("missatge-enviat");

    // Comptador de caràcters del missatge
    missatge.addEventListener("input", function () {
        comptador.textContent = missatge.value.length;
    });

    // L'esdeveniment submit només arriba aquí si la validació HTML5 és correcta
    formulari.addEventListener("submit", function (event) {
        event.preventDefault();                   // no s'envia res: és demostratiu
        avisEnviat.hidden = false;
        formulari.reset();
        comptador.textContent = "0";
        avisEnviat.focus();
    });

    formulari.addEventListener("reset", function () {
        comptador.textContent = "0";
    });
}
