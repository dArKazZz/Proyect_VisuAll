// =================================
// FUNCIONALIDAD PÁGINA MIS PEDIDOS
// =================================

document.addEventListener('DOMContentLoaded', function () {

    // Elementos de la página
    const inputBusqueda = document.getElementById('buscar-pedidos');
    const botonBuscar = document.getElementById('boton-buscar-pedidos');
    const listaPedidos = document.querySelector('.lista-pedidos');
    const selectorTipo = document.getElementById('selector-tipo-compra');
    const selectorTiempo = document.getElementById('selector-tiempo');
    const pestanas = document.querySelectorAll('.pestana');

    // Variables globales
    let todosPedidos = []; // Array que contendrá los elementos del DOM después del renderizado
    let datosOriginales = []; // Array con los datos originales del JSON

    // Filtros activos
    let filtroActual = {
        estado: 'todos',
        tipo: 'todos',
        tiempo: 'todos',
        busqueda: ''
    };

    // Función para formatear fecha
    function formatearFecha(fecha) {
        const date = new Date(fecha);
        const dia = date.getDate().toString().padStart(2, '0');
        const mes = (date.getMonth() + 1).toString().padStart(2, '0');
        const año = date.getFullYear();
        return `${dia}/${mes}/${año}`;
    }

    // Función para formatear precio
    function formatearPrecio(precio) {
        return `S/. ${precio.toFixed(2)}`;
    }

    // Función para renderizar un pedido desde los datos JSON
    function renderizarPedido(pedido) {
        const primerProducto = pedido.productos[0]; // Asumimos que hay al menos un producto

        const divPedido = document.createElement('div');
        divPedido.className = `item-pedido ${pedido.estado}`;
        divPedido.setAttribute('data-estado', pedido.estado);
        divPedido.setAttribute('data-tipo', pedido.tipoCompra);
        divPedido.setAttribute('data-fecha', pedido.fechaCompra);
        divPedido.setAttribute('data-numero', pedido.numeroOrden);

        // Determinar la fecha de entrega según el estado
        let fechaEntregaTexto = '';
        let fechaEntregaClase = 'fecha-entrega-mobile';
        let fechaEntregaTextoDesktop = '';

        if (pedido.estado === 'cancelado') {
            fechaEntregaTexto = `Cancelado: ${formatearFecha(pedido.fechaCancelacion)}`;
            fechaEntregaTextoDesktop = `Cancelado: ${formatearFecha(pedido.fechaCancelacion)}`;
            fechaEntregaClase = 'fecha-cancelacion-mobile';
        } else if (pedido.estado === 'en_curso') {
            fechaEntregaTexto = `Entrega aprox: ${formatearFecha(pedido.fechaEntregaAproximada)}`;
            fechaEntregaTextoDesktop = `Entrega aprox: ${formatearFecha(pedido.fechaEntregaAproximada)}`;
        } else {
            fechaEntregaTexto = `Fecha de entrega: ${formatearFecha(pedido.fechaEntrega)}`;
            fechaEntregaTextoDesktop = `Fecha de entrega: ${formatearFecha(pedido.fechaEntrega)}`;
        }

        // Determinar el estado de los botones
        const estadoBotones = obtenerEstadoBotones(pedido.estado);

        divPedido.innerHTML = `
            <!-- Columna 1: Imagen y nombre del producto -->
            <div class="columna-producto-info">
                <div class="imagen-producto">
                    <img src="${primerProducto.imagen}" alt="${primerProducto.nombre}">
                </div>
                <h3 class="nombre-producto">${primerProducto.nombre}</h3>
            </div>

            <!-- Información del producto para mobile/tablet -->
            <div class="info-mobile">
                <div class="info-principal">
                    <h3 class="nombre-producto-mobile">${primerProducto.nombre}</h3>
                    <div class="precio-cantidad-mobile">
                        <p class="precio-unitario-mobile">${formatearPrecio(primerProducto.precioUnitario)}</p>
                        <div class="cantidad-producto-mobile">${primerProducto.cantidad} und.</div>
                    </div>
                </div>
                <div class="info-secundaria">
                    <div class="total-precio-mobile">${formatearPrecio(primerProducto.total)}</div>
                    <div class="fechas-mobile">
                        <div class="fecha-compra-mobile">Fecha de compra: ${formatearFecha(pedido.fechaCompra)}</div>
                        <div class="${fechaEntregaClase}">${fechaEntregaTexto}</div>
                    </div>
                </div>
                <div class="acciones-mobile">
                    <button class="boton-recomprar" ${estadoBotones.recomprar.disabled ? 'disabled' : ''} 
                            title="${estadoBotones.recomprar.tooltip}">
                        ${estadoBotones.recomprar.texto}
                    </button>
                    <button class="boton-calificar" ${estadoBotones.calificar.disabled ? 'disabled' : ''} 
                            title="${estadoBotones.calificar.tooltip}">
                        ${estadoBotones.calificar.texto}
                    </button>
                </div>
            </div>

            <!-- Columna 2: Precio unitario -->
            <div class="columna-precio-unitario">
                <p class="precio-unitario">${formatearPrecio(primerProducto.precioUnitario)}</p>
            </div>

            <!-- Columna 3: Cantidad -->
            <div class="columna-cantidad-info">
                <div class="cantidad-producto">${primerProducto.cantidad} und.</div>
            </div>

            <!-- Columna 4: Total y fechas -->
            <div class="columna-total-fechas">
                <div class="total-precio">${formatearPrecio(primerProducto.total)}</div>
                <div class="fecha-compra">Fecha de compra: ${formatearFecha(pedido.fechaCompra)}</div>
                <div class="${fechaEntregaClase.replace('-mobile', '')}">${fechaEntregaTextoDesktop}</div>
            </div>

            <!-- Columna 5: Acciones -->
            <div class="columna-acciones">
                <button class="boton-recomprar" ${estadoBotones.recomprar.disabled ? 'disabled' : ''} 
                        title="${estadoBotones.recomprar.tooltip}">
                    ${estadoBotones.recomprar.texto}
                </button>
                <button class="boton-calificar" ${estadoBotones.calificar.disabled ? 'disabled' : ''} 
                        title="${estadoBotones.calificar.tooltip}">
                    ${estadoBotones.calificar.texto}
                </button>
            </div>
        `;

        return divPedido;
    }

    // Función para determinar el estado de los botones según el estado del pedido
    function obtenerEstadoBotones(estado) {
        switch (estado) {
            case 'entregado':
                return {
                    recomprar: {
                        disabled: false,
                        texto: 'Volver a comprar',
                        tooltip: 'Agregar este producto al carrito nuevamente'
                    },
                    calificar: {
                        disabled: false,
                        texto: 'Calificar',
                        tooltip: 'Calificar este producto'
                    }
                };
            case 'en_curso':
                return {
                    recomprar: {
                        disabled: false,
                        texto: 'Volver a comprar',
                        tooltip: 'Agregar este producto al carrito nuevamente'
                    },
                    calificar: {
                        disabled: true,
                        texto: 'Calificar',
                        tooltip: 'No puedes calificar un pedido que aún no has recibido'
                    }
                };
            case 'cancelado':
                return {
                    recomprar: {
                        disabled: false,
                        texto: 'Volver a comprar',
                        tooltip: 'Agregar este producto al carrito nuevamente'
                    },
                    calificar: {
                        disabled: true,
                        texto: 'Calificar',
                        tooltip: 'No puedes calificar un pedido cancelado'
                    }
                };
            default:
                return {
                    recomprar: {
                        disabled: false,
                        texto: 'Volver a comprar',
                        tooltip: 'Agregar este producto al carrito nuevamente'
                    },
                    calificar: {
                        disabled: false,
                        texto: 'Calificar',
                        tooltip: 'Calificar este producto'
                    }
                };
        }
    }

    // Función para renderizar todos los pedidos
    function renderizarTodosPedidos(pedidos) {
        // Limpiar pedidos existentes (mantener solo el encabezado de tabla)
        const encabezadoTabla = listaPedidos.querySelector('.encabezado-tabla');
        listaPedidos.innerHTML = '';
        if (encabezadoTabla) {
            listaPedidos.appendChild(encabezadoTabla);
        }

        // Renderizar cada pedido
        pedidos.forEach(pedido => {
            const elementoPedido = renderizarPedido(pedido);
            listaPedidos.appendChild(elementoPedido);
        });

        // Actualizar la lista de elementos del DOM
        todosPedidos = document.querySelectorAll('.item-pedido');

        // Configurar event listeners para los nuevos elementos
        configurarEventListenersBotones();
    }

    // Función para configurar event listeners de los botones
    function configurarEventListenersBotones() {
        const botonesRecomprar = document.querySelectorAll('.boton-recomprar');
        const botonesCalificar = document.querySelectorAll('.boton-calificar');

        botonesRecomprar.forEach(boton => {
            boton.addEventListener('click', function () {
                const pedido = this.closest('.item-pedido');
                const numeroOrden = pedido.getAttribute('data-numero');
                alert(`Volviendo a comprar el pedido ${numeroOrden} - Función en desarrollo`);
            });
        });

        botonesCalificar.forEach(boton => {
            boton.addEventListener('click', function () {
                const pedido = this.closest('.item-pedido');
                const numeroOrden = pedido.getAttribute('data-numero');
                alert(`Calificando el pedido ${numeroOrden} - Función en desarrollo`);
            });
        });
    }

    // Función para filtrar pedidos
    function filtrarPedidos() {
        let pedidosEncontrados = 0;

        todosPedidos.forEach(pedido => {
            let mostrar = true;

            // Filtro por estado (pestañas)
            if (filtroActual.estado !== 'todos') {
                const estadoPedido = pedido.getAttribute('data-estado');
                if (estadoPedido !== filtroActual.estado) {
                    mostrar = false;
                }
            }

            // Filtro por tipo (selector)
            if (filtroActual.tipo !== 'todos') {
                const tipoPedido = pedido.getAttribute('data-tipo');
                if (tipoPedido !== filtroActual.tipo) {
                    mostrar = false;
                }
            }

            // Filtro por tiempo
            if (filtroActual.tiempo !== 'todos') {
                const fechaPedido = new Date(pedido.getAttribute('data-fecha'));
                const fechaActual = new Date();
                const diferenciaTiempo = fechaActual - fechaPedido;
                const diasDiferencia = diferenciaTiempo / (1000 * 60 * 60 * 24);

                switch (filtroActual.tiempo) {
                    case 'ultimo_mes':
                        if (diasDiferencia > 30) mostrar = false;
                        break;
                    case 'ultimos_3_meses':
                        if (diasDiferencia > 90) mostrar = false;
                        break;
                    case 'ultimo_ano':
                        if (diasDiferencia > 365) mostrar = false;
                        break;
                    case 'mas_de_un_ano':
                        if (diasDiferencia <= 365) mostrar = false;
                        break;
                }
            }

            // Filtro por búsqueda
            if (filtroActual.busqueda.trim() !== '') {
                const nombreProducto = pedido.querySelector('.nombre-producto, .nombre-producto-mobile');
                const numeroOrden = pedido.getAttribute('data-numero');
                const textoProducto = nombreProducto ? nombreProducto.textContent.toLowerCase() : '';
                const terminoBusqueda = filtroActual.busqueda.toLowerCase();

                if (!textoProducto.includes(terminoBusqueda) &&
                    !numeroOrden.toLowerCase().includes(terminoBusqueda)) {
                    mostrar = false;
                }
            }

            // Mostrar u ocultar pedido
            if (mostrar) {
                pedido.style.display = '';
                pedidosEncontrados++;
            } else {
                pedido.style.display = 'none';
            }
        });

        // Mostrar mensaje si no hay resultados
        mostrarMensajeNoResultados(pedidosEncontrados);
    }

    // Función para mostrar mensaje de "no se encontraron resultados"
    function mostrarMensajeNoResultados(pedidosEncontrados) {
        // Remover mensaje anterior si existe
        const mensajeAnterior = document.querySelector('.mensaje-no-resultados');
        if (mensajeAnterior) {
            mensajeAnterior.remove();
        }

        if (pedidosEncontrados > 0) return;

        const mensaje = document.createElement('div');
        mensaje.className = 'mensaje-no-resultados';

        let textoMensaje = 'No se encontraron pedidos';
        if (filtroActual.busqueda.trim() !== '') {
            textoMensaje += ` que coincidan con "<strong>${filtroActual.busqueda}</strong>"`;
        }

        mensaje.innerHTML = `
            <p>${textoMensaje}</p>
            <p>Intenta con otros filtros o términos de búsqueda</p>
        `;

        // Insertar el mensaje después del encabezado de la tabla
        const encabezadoTabla = document.querySelector('.encabezado-tabla');
        if (encabezadoTabla) {
            encabezadoTabla.insertAdjacentElement('afterend', mensaje);
        } else {
            listaPedidos.appendChild(mensaje);
        }
    }

    // Función de carga dinámica desde JSON
    async function cargarPedidosDesdeJSON() {
        try {
            console.log('Iniciando carga de pedidos desde JSON...');
            const response = await fetch('../data/compras.json');

            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const data = await response.json();
            console.log('Datos de pedidos cargados:', data);

            // Guardar datos originales
            datosOriginales = data.pedidos;

            // Renderizar todos los pedidos
            renderizarTodosPedidos(datosOriginales);

            console.log('Pedidos renderizados exitosamente');

        } catch (error) {
            console.error('Error al cargar los datos de pedidos:', error);

            // Mostrar mensaje de error al usuario
            const mensajeError = document.createElement('div');
            mensajeError.className = 'mensaje-error';
            mensajeError.innerHTML = `
                <p>Error al cargar los pedidos. Por favor, recarga la página.</p>
                <p>Detalles: ${error.message}</p>
            `;

            const encabezadoTabla = document.querySelector('.encabezado-tabla');
            if (encabezadoTabla) {
                encabezadoTabla.insertAdjacentElement('afterend', mensajeError);
            }
        }
    }

    // Event listeners para la búsqueda
    if (inputBusqueda) {
        // Búsqueda en tiempo real mientras se escribe
        inputBusqueda.addEventListener('input', function () {
            filtroActual.busqueda = this.value;

            // Añadir clase para indicar que se está buscando
            if (this.value.trim()) {
                this.classList.add('buscando');
            } else {
                this.classList.remove('buscando');
            }

            filtrarPedidos();
        });

        // Búsqueda al presionar Enter
        inputBusqueda.addEventListener('keypress', function (e) {
            if (e.key === 'Enter') {
                e.preventDefault();
                filtroActual.busqueda = this.value;
                filtrarPedidos();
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
                filtroActual.busqueda = inputBusqueda.value;
                filtrarPedidos();
            }
        });
    }

    // Event listeners para los selectores
    if (selectorTipo) {
        selectorTipo.addEventListener('change', function () {
            filtroActual.tipo = this.value;
            filtrarPedidos();
        });
    }

    if (selectorTiempo) {
        selectorTiempo.addEventListener('change', function () {
            filtroActual.tiempo = this.value;
            filtrarPedidos();
        });
    }

    // Funcionalidad para las pestañas de estado
    pestanas.forEach(pestana => {
        pestana.addEventListener('click', function () {
            // Remover clase activa de todas las pestañas
            pestanas.forEach(p => p.classList.remove('activa'));

            // Añadir clase activa a la pestaña clickeada
            this.classList.add('activa');

            // Establecer filtro por estado usando data attribute
            filtroActual.estado = this.getAttribute('data-estado');

            // Aplicar filtros
            filtrarPedidos();

            // Limpiar búsqueda cuando se cambia de pestaña
            if (inputBusqueda) {
                inputBusqueda.value = '';
                filtroActual.busqueda = '';
                inputBusqueda.classList.remove('buscando');
            }
        });
    });

    // Función para inicializar el selector de tipo de compra
    function inicializarSelectorTipo() {
        if (selectorTipo) {
            selectorTipo.innerHTML = `
                <option value="todos">Todos</option>
                <option value="producto">Productos</option>
                <option value="servicio">Servicios</option>
            `;
        }
    }

    // Cargar datos al inicio
    inicializarSelectorTipo();
    cargarPedidosDesdeJSON();
});
