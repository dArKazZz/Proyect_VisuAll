$(function () {

    const idProducto = $('.tarjeta-producto-principal').attr('data-id');
    const $cantidadProducto = $('#cantidad-producto');
    const $btnAgregarPrincipal = $('#btnAgregarPrincipal');

    ////////// EVENTOS //////////

    // 
    function agregarProducto(id, cantidad) {
        let cantidad_existente = 0;
        let raw = localStorage.getItem(id);
        if (raw !== null) {
            cantidad_existente = parseInt(raw);
        }
        localStorage.setItem(id, cantidad + cantidad_existente);
    };

    // 
    $btnAgregarPrincipal.on('click', function () {
        let cantidad = parseInt($cantidadProducto.text());

        $cantidadProducto.text(1);

        agregarProducto(idProducto, cantidad);

    });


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