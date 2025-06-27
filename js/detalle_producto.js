$(function () {


    ////////// EVENTOS //////////

    // Cambiar imagen
    $('.imagen-alternativa').on('click', function () {
        var nuevaSrc = $(this).attr('src');
        $('.imagen-principal').fadeOut(150, function () {
            $(this).attr('src', nuevaSrc).fadeIn(150);
        });
    });


    //Modificar cantidad
    $('.div-cantidad').each(function () {
        const $btnMas = $(this).find('.btn-aumentar');
        const $btnMenos = $(this).find('.btn-disminuir');
        const $cantidad = $(this).find('.cantidad-actual');
        $btnMas.on('click', function () {
            let cantidad = parseInt($cantidad.text());
            $cantidad.text(cantidad + 1);
        });
        $btnMenos.on('click', function () {
            let cantidad = parseInt($cantidad.text());
            if (cantidad > 1) $cantidad.text(cantidad - 1);
        });
    });

});