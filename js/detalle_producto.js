$(function () {
    // Obtener id del parámetro URL o usar el data-id por defecto
    const params = new URLSearchParams(window.location.search);
    let idProducto = parseInt(params.get('id'), 10);
    if (!Number.isInteger(idProducto)) {
        idProducto = parseInt($('.tarjeta-producto-principal').attr('data-id'), 10);
    }
    // Actualizar el atributo en el DOM
    $('.tarjeta-producto-principal').attr('data-id', idProducto);

    const $cantidadCarrito = $('#cantidad-carrito');
    const $cantidadProducto = $('#cantidad-producto');
    const $btnAgregarPrincipal = $('#btnAgregarPrincipal');
    const $btnCarrito = $('#boton-carrito');

    ////////// ---------- FUNCIONES ---------- //////////

    // Agrega producto al localStorage
    function agregarProducto(id, cantidad) {
        let cantidad_existente = 0;
        const raw = localStorage.getItem(id);
        if (raw !== null) {
            cantidad_existente = parseInt(raw, 10);
        }
        localStorage.setItem(id, cantidad + cantidad_existente);
    }

    // Actualiza el contador del carrito
    function actualizarCantidadCarrito() {
        let total = 0;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (Number(key)) total += parseInt(localStorage.getItem(key), 10);
        }
        $cantidadCarrito.text(total);
    }

    // Anima el vuelo de la imagen al carrito
    function animarViajeProducto($img) {
        const imgRect = $img[0].getBoundingClientRect();
        const cartRect = $cantidadCarrito[0].getBoundingClientRect();
        const $flyImg = $img.clone().appendTo('body').css({
            position: 'fixed', left: imgRect.left, top: imgRect.top,
            width: imgRect.width, height: imgRect.height,
            zIndex: 9999, pointerEvents: 'none'
        });
        gsap.to($flyImg, {
            duration: 0.7,
            x: cartRect.left - imgRect.left + (cartRect.width / 2 - imgRect.width / 2),
            y: cartRect.top - imgRect.top + (cartRect.height / 2 - imgRect.height / 2),
            scale: 0.1, autoAlpha: 0, ease: 'power1.inOut',
            onComplete: () => {
                $flyImg.remove();
                actualizarCantidadCarrito();
                gsap.fromTo($cantidadCarrito,
                    { scale: 1 },
                    { scale: 1.4, duration: 0.2, yoyo: true, repeat: 1, ease: 'power1.inOut' }
                );
            }
        });
    }

    ////////// ---------- EVENTOS ---------- //////////

    // Inicializa contador al cargar
    actualizarCantidadCarrito();

    // Botón agregar en tarjeta principal
    $btnAgregarPrincipal.on('click', function () {
        const cantidad = parseInt($cantidadProducto.text(), 10) || 1;
        $cantidadProducto.text(1);
        agregarProducto(idProducto, cantidad);
        const $img = $('.imagen-principal');
        animarViajeProducto($img);
    });

    // Botones agregar en tarjetas secundarias
    $('.boton-agregar-carrito').on('click', function (e) {
        e.stopPropagation();
        const $tarj = $(this).closest('.tarjeta-producto');
        const idSeq = parseInt($tarj.data('id'), 10);
        agregarProducto(idSeq, 1);
        const $img = $tarj.find('.imagen-producto img');
        animarViajeProducto($img);
    });

    // Modificar cantidad en producto principal
    $('.div-cantidad').each(function () {
        const $btnMas = $(this).find('.btn-aumentar');
        const $btnMenos = $(this).find('.btn-disminuir');
        const $cant = $(this).find('.cantidad-actual');
        $btnMas.on('click', function () {
            const val = parseInt($cant.text(), 10) + 1;
            $cant.text(val);
        });
        $btnMenos.on('click', function () {
            let val = parseInt($cant.text(), 10);
            if (val > 1) $cant.text(val - 1);
        });
    });

    // Click en tarjetas relacionadas: recargar con nuevo id
    $('.tarjeta-producto').on('click', function () {
        const idSeq = $(this).data('id');
        const url = new URL(window.location.href);
        url.searchParams.set('id', idSeq);
        window.location.href = url.toString();
    });

    $btnCarrito.on('click', function () {
        window.location.href = "../carrito.html";
    });

});