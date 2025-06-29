$(function () {

    const idProducto = $('.tarjeta-producto-principal').attr('data-id');

    const $cantidadCarrito = $('#cantidad-carrito');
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

    function actualizarCantidadCarrito() {
        let cantidad = 0;

        if (localStorage.length !== 0) {
            for (let i = 0; i < localStorage.length; i++) {
                const keyId = localStorage.key(i);
                const cantidadItem = parseInt(localStorage.getItem(keyId));
                cantidad += cantidadItem;
            }
        }
        $cantidadCarrito.text(cantidad);

    }

    function animarViajeProducto($img) {
        const imgRect = $img[0].getBoundingClientRect();
        const cartRect = $cantidadCarrito[0].getBoundingClientRect();
        const $flyImg = $img.clone().appendTo('body')
            .css({
                position: 'fixed',
                left: imgRect.left,
                top: imgRect.top,
                width: imgRect.width,
                height: imgRect.height,
                zIndex: 9999,
                pointerEvents: 'none'
            });
        gsap.to($flyImg, {
            duration: 0.7,
            x: cartRect.left - imgRect.left + (cartRect.width / 2 - imgRect.width / 2),
            y: cartRect.top - imgRect.top + (cartRect.height / 2 - imgRect.height / 2),
            scale: 0.1,
            autoAlpha: 0,
            ease: 'power1.inOut',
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

    actualizarCantidadCarrito();

    // Agregar producto
    $btnAgregarPrincipal.on('click', function () {
        let cantidad = parseInt($cantidadProducto.text());
        $cantidadProducto.text(1);
        agregarProducto(idProducto, cantidad);

        const $img = $('.imagen-principal');
        animarViajeProducto($img);
    });

    $('.boton-agregar-carrito').on('click', function (e) {
        e.stopPropagation();
        console.log('bbb');
        const $producto = $(this).closest('.tarjeta-producto');
        const idSeq = $producto.attr('data-id');
        agregarProducto(idSeq, 1);

        const $img = $producto.find('.imagen-producto img');
        animarViajeProducto($img);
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


    $('.tarjeta-producto').on('click', function () {
        const id = $(this).data('id');
        console.log(id);
        const src = $(this).data('src');
        console.log(src);
        if (src) {
            window.location.href = src;
        } else {
            console.warn('Esta tarjeta no tiene data-src');
        }
    });


});