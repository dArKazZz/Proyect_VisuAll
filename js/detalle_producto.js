$(function () {

    const idProducto = $('.tarjeta-producto-principal').attr('data-id');
    const $cantidadProducto = $('#cantidad-producto');
    const $btnAgregarPrincipal = $('#btnAgregarPrincipal');

    ////////// ---------- FUNCIONES ---------- //////////

    // Agregar producto a
    function agregarProducto(id, cantidad) {
        let cantidad_existente = 0;
        let raw = localStorage.getItem(id);
        if (raw !== null) {
            cantidad_existente = parseInt(raw);
        }
        localStorage.setItem(id, cantidad + cantidad_existente);
    };

    ////////// ---------- EVENTOS ---------- //////////

    // Agregar producto
    $btnAgregarPrincipal.on('click', function () {
        let cantidad = parseInt($cantidadProducto.text());

        $cantidadProducto.text(1);

        agregarProducto(idProducto, cantidad);

    });

    $('.boton-agregar-carrito').on('click', function () {
        const $producto = $(this).closest('.tarjeta-producto');
        const idSeq = $producto.attr('data-id');
        agregarProducto(idSeq, 1);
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