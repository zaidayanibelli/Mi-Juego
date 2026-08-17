document.addEventListener("DOMContentLoaded", function () {

    console.log("JavaScript funcionando correctamente");


    /* =========================================
       BUSCAR LOS SLIDES
    ========================================= */

    const slideInicio =
        document.getElementById("slideInicio");

    const slidePersonajes =
        document.getElementById("slidePersonajes");

    const slideKris =
        document.getElementById("slideKris");

    const slideSusie =
        document.getElementById("slideSusie");


    /* =========================================
       BUSCAR LOS BOTONES
    ========================================= */

    const btnJugar =
        document.getElementById("btnJugar");

    const btnKris =
        document.getElementById("btnKris");

    const btnSusie =
        document.getElementById("btnSusie");


    /* =========================================
       FUNCIÓN PARA CAMBIAR DE SLIDE
    ========================================= */

    function irA(slide) {

        /*
         * Ocultar todos los slides
         */

        slideInicio.classList.remove("active");

        slidePersonajes.classList.remove("active");

        slideKris.classList.remove("active");

        slideSusie.classList.remove("active");


        /*
         * Mostrar solamente el seleccionado
         */

        slide.classList.add("active");
    }


    /* =========================================
       BOTÓN JUGAR
       
       INICIO
          ↓
       PERSONAJAJES
    ========================================= */

    btnJugar.onclick = function () {

        console.log("JUGAR");

        irA(slidePersonajes);

    };


    /* =========================================
       BOTÓN KRIS

       PERSONAJES
           ↓
       KRIS
    ========================================= */

    btnKris.onclick = function () {

        console.log("KRIS");

        irA(slideKris);

    };


    /* =========================================
       BOTÓN SUSIE

       PERSONAJES
           ↓
       SUSIE
    ========================================= */

    btnSusie.onclick = function () {

        console.log("SUSIE");

        irA(slideSusie);

    };


});