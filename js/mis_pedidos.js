// =================================
// FUNCIONALIDAD PÁGINA MIS PEDIDOS
// =================================

document.addEventListener('DOMContentLoaded', function () {

    // Elementos de la página
    const inputBusqueda = document.getElementById('buscar-pedidos');
    const botonBuscar = document.getElementById('boton-buscar-pedidos');
    const listaPedidos = document.querySelector('.lista-pedidos');
    const todosPedidos = document.querySelectorAll('.item-pedido');

    // Función para filtrar pedidos
    function filtrarPedidos(termino) {
        const terminoBusqueda = termino.toLowerCase().trim();
        let pedidosEncontrados = 0;

        todosPedidos.forEach(pedido => {
            const nombreProducto = pedido.querySelector('.nombre-producto, .nombre-producto-mobile');
            const textoProducto = nombreProducto ? nombreProducto.textContent.toLowerCase() : '';

            // Buscar en el nombre del producto
            if (textoProducto.includes(terminoBusqueda) || terminoBusqueda === '') {
                pedido.style.display = '';
                pedidosEncontrados++;
            } else {
                pedido.style.display = 'none';
            }
        });

        // Mostrar mensaje si no hay resultados
        mostrarMensajeNoResultados(terminoBusqueda, pedidosEncontrados);
    }

    // Función para mostrar mensaje de "no se encontraron resultados"
    function mostrarMensajeNoResultados(termino, pedidosEncontrados) {
        // Remover mensaje anterior si existe
        const mensajeAnterior = document.querySelector('.mensaje-no-resultados');
        if (mensajeAnterior) {
            mensajeAnterior.remove();
        }

        if (termino === '' || pedidosEncontrados > 0) return;

        const mensaje = document.createElement('div');
        mensaje.className = 'mensaje-no-resultados';
        mensaje.innerHTML = `
            <p>No se encontraron pedidos que coincidan con "<strong>${termino}</strong>"</p>
            <p>Intenta con otro término de búsqueda o verifica la ortografía</p>
        `;

        // Insertar el mensaje después del encabezado de la tabla
        const encabezadoTabla = document.querySelector('.encabezado-tabla');
        if (encabezadoTabla) {
            encabezadoTabla.insertAdjacentElement('afterend', mensaje);
        } else {
            listaPedidos.appendChild(mensaje);
        }
    }

    // Event listeners para la búsqueda
    if (inputBusqueda) {
        // Búsqueda en tiempo real mientras se escribe
        inputBusqueda.addEventListener('input', function () {
            // Añadir clase para indicar que se está buscando
            if (this.value.trim()) {
                this.classList.add('buscando');
            } else {
                this.classList.remove('buscando');
            }

            filtrarPedidos(this.value);
        });

        // Búsqueda al presionar Enter
        inputBusqueda.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                filtrarPedidos(this.value);
            }
        });

        // Remover clase al perder el foco
        inputBusqueda.addEventListener('blur', function () {
            this.classList.remove('buscando');
        });
    }

    // Event listener para el botón de búsqueda
    if (botonBuscar) {
        botonBuscar.addEventListener('click', function () {
            if (inputBusqueda) {
                filtrarPedidos(inputBusqueda.value);
            }
        });
    }

    // Funcionalidad para las pestañas de estado
    const pestanas = document.querySelectorAll('.pestana');

    pestanas.forEach(pestana => {
        pestana.addEventListener('click', function () {
            // Remover clase activa de todas las pestañas
            pestanas.forEach(p => p.classList.remove('activa'));

            // Añadir clase activa a la pestaña clickeada
            this.classList.add('activa');

            // Aquí puedes añadir lógica para filtrar por estado
            // Por ahora solo muestra todos los pedidos
            todosPedidos.forEach(pedido => {
                pedido.style.display = '';
            });

            // Limpiar búsqueda cuando se cambia de pestaña
            if (inputBusqueda) {
                inputBusqueda.value = '';
            }

            // Remover mensaje de no resultados
            const mensajeAnterior = document.querySelector('.mensaje-no-resultados');
            if (mensajeAnterior) {
                mensajeAnterior.remove();
            }
        });
    });

    // Funcionalidad para los botones de acción
    const botonesRecomprar = document.querySelectorAll('.boton-recomprar');
    const botonesCalificar = document.querySelectorAll('.boton-calificar');

    botonesRecomprar.forEach(boton => {
        boton.addEventListener('click', function () {
            alert('Función "Volver a comprar" - En desarrollo');
        });
    });

    botonesCalificar.forEach(boton => {
        boton.addEventListener('click', function () {
            alert('Función "Calificar" - En desarrollo');
        });
    });
});
