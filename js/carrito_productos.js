// Script para integrar la funcionalidad del carrito en la página de productos
$(document).ready(function () {

    // Función para detectar si estamos en desktop
    function esDesktop() {
        return window.innerWidth >= 1024; // Breakpoint para desktop
    }

    // Función para agregar producto al carrito
    function agregarProducto(id, cantidad) {
        let cantidad_existente = 0;
        let raw = localStorage.getItem(id);
        if (raw !== null) {
            cantidad_existente = parseInt(raw);
        }
        localStorage.setItem(id, cantidad + cantidad_existente);
    }

    // Función para actualizar el contador del carrito
    function actualizarCantidadCarrito() {
        let cantidad = 0;

        if (localStorage.length !== 0) {
            for (let i = 0; i < localStorage.length; i++) {
                const keyId = localStorage.key(i);
                const cantidadItem = parseInt(localStorage.getItem(keyId));
                cantidad += cantidadItem;
            }
        }
        $('#cantidad-carrito').text(cantidad);
    }

    // Función para animar el producto volando al carrito (solo en desktop)
    function animarViajeProducto($tarjeta) {
        // Solo ejecutar animación en desktop
        if (!esDesktop()) {
            actualizarCantidadCarrito();
            return;
        }

        // Verificar que la tarjeta existe y es válida
        if (!$tarjeta || $tarjeta.length === 0) {
            console.log('No se encontró tarjeta para animar');
            actualizarCantidadCarrito();
            return;
        }

        const $cantidadCarrito = $('#cantidad-carrito');

        // Verificar que el carrito existe
        if (!$cantidadCarrito || $cantidadCarrito.length === 0) {
            console.log('No se encontró el elemento cantidad-carrito');
            actualizarCantidadCarrito();
            return;
        }

        try {
            const tarjetaRect = $tarjeta[0].getBoundingClientRect();
            const cartRect = $cantidadCarrito[0].getBoundingClientRect();

            console.log('Iniciando animación de tarjeta desde:', tarjetaRect, 'hacia:', cartRect);

            // Clonar toda la tarjeta del producto
            const $flyTarjeta = $tarjeta.clone().appendTo('body')
                .css({
                    position: 'fixed',
                    left: tarjetaRect.left,
                    top: tarjetaRect.top,
                    width: tarjetaRect.width,
                    height: tarjetaRect.height,
                    zIndex: 9999,
                    pointerEvents: 'none',
                    borderRadius: '8px',
                    boxShadow: '0 8px 25px rgba(0,0,0,0.2)',
                    opacity: 1
                });

            // Animar la tarjeta completa hacia el carrito
            gsap.to($flyTarjeta, {
                duration: 1,
                x: cartRect.left - tarjetaRect.left + (cartRect.width / 2 - tarjetaRect.width / 2),
                y: cartRect.top - tarjetaRect.top + (cartRect.height / 2 - tarjetaRect.height / 2),
                scale: 0.1,
                opacity: 0,
                rotation: 720, // Dos giros completos para que sea más visible
                ease: 'power2.inOut',
                transformOrigin: 'center center',
                onStart: () => {
                    console.log('Animación iniciada');
                },
                onComplete: () => {
                    console.log('Animación completada');
                    $flyTarjeta.remove();
                    actualizarCantidadCarrito();
                    gsap.fromTo($cantidadCarrito,
                        { scale: 1 },
                        { scale: 1.4, duration: 0.3, yoyo: true, repeat: 1, ease: 'back.out(1.7)' }
                    );
                }
            });
        } catch (error) {
            console.error('Error en la animación:', error);
            actualizarCantidadCarrito();
        }


    }

    // Función global para agregar al carrito (reemplaza la del generador_productos.js)
    window.agregarAlCarrito = function (id) {
        console.log(`Agregando producto ${id} al carrito`);
        console.log(`Es desktop: ${esDesktop()}`);

        // Agregar el producto al carrito primero
        agregarProducto(id.toString(), 1);

        // Solo animar en desktop
        if (esDesktop()) {
            // Buscar la tarjeta del producto
            const $producto = $(`.tarjeta-producto[data-id="${id}"]`);
            console.log(`Tarjetas encontradas con data-id="${id}":`, $producto.length);

            if ($producto.length > 0) {
                console.log(`Tarjeta encontrada para animar:`, $producto[0]);

                // Animar toda la tarjeta del producto
                animarViajeProducto($producto);
            } else {
                console.log(`No se encontró tarjeta con data-id="${id}"`);
                // Buscar todas las tarjetas para debug
                const todasLasTarjetas = $('.tarjeta-producto');
                console.log(`Total de tarjetas en la página:`, todasLasTarjetas.length);
                todasLasTarjetas.each(function () {
                    console.log(`Tarjeta con data-id:`, $(this).attr('data-id'));
                });

                // Si no se encuentra la tarjeta, solo actualizar contador
                actualizarCantidadCarrito();
            }
        } else {
            // En mobile/tablet, solo actualizar el contador
            actualizarCantidadCarrito();
        }
    };

    // Inicializar el contador al cargar la página
    actualizarCantidadCarrito();
});
