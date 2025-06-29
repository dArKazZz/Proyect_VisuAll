document.addEventListener('DOMContentLoaded', function () {

    function actualizarContadorResultados() {
        const productosVisibles = document.querySelectorAll('.tarjeta-producto:not([style*="display: none"])');
        const totalProductos = productosVisibles.length;
        const todosLosContadores = document.querySelectorAll('.contador-resultados');
        const contadorFiltros = document.getElementById('total-productos');

        todosLosContadores.forEach(contador => {
            if (contador !== contadorFiltros && !contador.querySelector('#total-productos')) {
                contador.textContent = `Resultados (${totalProductos})`;
            }
        });

        return totalProductos;
    }

    function filtrarProductos() {
        const checkboxesSeleccionados = document.querySelectorAll('.checkbox-filtro:checked');
        const totalVisibles = actualizarContadorResultados();
    }

    actualizarContadorResultados();

    const todosLosCheckboxes = document.querySelectorAll('.checkbox-filtro');
    todosLosCheckboxes.forEach(checkbox => {
        checkbox.addEventListener('change', filtrarProductos);
    });

    const filtrosMobile = document.querySelectorAll('.filtro-mobile');
    filtrosMobile.forEach(filtro => {
        filtro.addEventListener('change', filtrarProductos);
    });

    const contenedorProductos = document.querySelector('.contenedor-productos');
    if (contenedorProductos) {
        const observer = new MutationObserver(function (mutations) {
            let shouldUpdate = false;
            mutations.forEach(function (mutation) {
                if (mutation.type === 'childList' ||
                    (mutation.type === 'attributes' && mutation.attributeName === 'style')) {
                    shouldUpdate = true;
                }
            });

            if (shouldUpdate) {
                setTimeout(actualizarContadorResultados, 100);
            }
        });

        observer.observe(contenedorProductos, {
            childList: true,
            subtree: true,
            attributes: true,
            attributeFilter: ['style', 'class']
        });
    }

    window.actualizarContadorResultados = actualizarContadorResultados;
});
