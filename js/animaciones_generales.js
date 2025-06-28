$(function () {
    ////////// ---------- botones ---------- //////////
    $('.boton-g').on('click', function () {
        gsap.fromTo($(this),
            { scale: 1 },
            { scale: 1.4, duration: 0.1, repeat: 1, yoyo: true }
        );
    });

    $('.boton-m').on('click', function () {
        gsap.fromTo($(this),
            { scale: 1 },
            { scale: 1.2, duration: 0.2, repeat: 1, yoyo: true }
        );
    });

    $('.boton-p').on('click', function () {
        gsap.fromTo($(this),
            { scale: 1 },
            { scale: 1.1, duration: 0.2, repeat: 1, yoyo: true }
        );
    });


});