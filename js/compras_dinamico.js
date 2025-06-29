// =================================
// CARGA DINÁMICA DE PEDIDOS DESDE JSON
// =================================

document.addEventListener('DOMContentLoaded', async function () {

    // Función para cargar y mostrar pedidos dinámicamente
    async function cargarPedidosDinamicos() {
        try {
            const response = await fetch('../data/compras.json');
            const data = await response.json();

            console.log('Pedidos cargados:', data.pedidos);

            // Contenedor donde insertar los pedidos
            const contenedorPedidos = document.querySelector('.lista-pedidos');
            if (!contenedorPedidos) {
                console.error('No se encontró el contenedor de pedidos');
                return;
            }

            // Limpiar contenido existente (mantener solo el encabezado)
            const encabezado = contenedorPedidos.querySelector('.encabezado-tabla');
            contenedorPedidos.innerHTML = '';
            if (encabezado) {
                contenedorPedidos.appendChild(encabezado);
            }

            // Generar HTML para cada pedido
            data.pedidos.forEach(pedido => {
                pedido.productos.forEach(producto => {
                    const itemPedido = crearElementoPedido(pedido, producto);
                    contenedorPedidos.appendChild(itemPedido);
                });
            });

            console.log('Pedidos renderizados dinámicamente');

        } catch (error) {
            console.error('Error al cargar los pedidos:', error);
        }
    }

    // Función para crear un elemento de pedido
    function crearElementoPedido(pedido, producto) {
        const div = document.createElement('div');
        div.className = 'item-pedido';
        div.setAttribute('data-estado', pedido.estado);
        div.setAttribute('data-tipo', pedido.tipoCompra);
        div.setAttribute('data-fecha', pedido.fechaCompra);
        div.setAttribute('data-numero', pedido.numeroOrden);

        const fechaCompraFormateada = formatearFecha(pedido.fechaCompra);
        const fechaEntregaFormateada = formatearFecha(pedido.fechaEntrega);

        div.innerHTML = `
            <!-- Columna 1: Imagen y nombre del producto -->
            <div class="columna-producto-info">
                <div class="imagen-producto">
                    <img src="${producto.imagen}" alt="${producto.nombre}">
                </div>
                <h3 class="nombre-producto">${producto.nombre}</h3>
            </div>

            <!-- Información del producto para mobile/tablet -->
            <div class="info-mobile">
                <div class="info-principal">
                    <h3 class="nombre-producto-mobile">${producto.nombre}</h3>
                    <div class="precio-cantidad-mobile">
                        <p class="precio-unitario-mobile">S/. ${producto.precioUnitario.toFixed(2)}</p>
                        <div class="cantidad-producto-mobile">${producto.cantidad} und.</div>
                    </div>
                </div>
                <div class="info-secundaria">
                    <div class="total-precio-mobile">S/. ${producto.total.toFixed(2)}</div>
                    <div class="fechas-mobile">
                        <div class="fecha-compra-mobile">Fecha de compra: ${fechaCompraFormateada}</div>
                        <div class="fecha-entrega-mobile">Fecha de entrega: ${fechaEntregaFormateada}</div>
                    </div>
                </div>
                <div class="acciones-mobile">
                    <button class="boton-recomprar">Volver a comprar</button>
                    <button class="boton-calificar">Calificar</button>
                </div>
            </div>

            <!-- Columna 2: Precio unitario -->
            <div class="columna-precio-unitario">
                <p class="precio-unitario">S/. ${producto.precioUnitario.toFixed(2)}</p>
            </div>

            <!-- Columna 3: Cantidad -->
            <div class="columna-cantidad-info">
                <div class="cantidad-producto">${producto.cantidad} und.</div>
            </div>

            <!-- Columna 4: Total y fechas -->
            <div class="columna-total-fechas">
                <div class="total-precio">S/. ${producto.total.toFixed(2)}</div>
                <div class="fecha-compra">Fecha de compra: ${fechaCompraFormateada}</div>
                <div class="fecha-entrega">Fecha de entrega: ${fechaEntregaFormateada}</div>
            </div>

            <!-- Columna 5: Acciones -->
            <div class="columna-acciones">
                <button class="boton-recomprar">Volver a comprar</button>
                <button class="boton-calificar">Calificar</button>
            </div>
        `;

        return div;
    }

    // Función para formatear fechas
    function formatearFecha(fecha) {
        const date = new Date(fecha);
        return date.toLocaleDateString('es-ES', {
            day: '2-digit',
            month: '2-digit',
            year: 'numeric'
        });
    }

    // Función para obtener estadísticas de pedidos
    function mostrarEstadisticas(pedidos) {
        const stats = {
            total: pedidos.length,
            entregados: pedidos.filter(p => p.estado === 'entregado').length,
            en_curso: pedidos.filter(p => p.estado === 'en_curso').length,
            cancelados: pedidos.filter(p => p.estado === 'cancelado').length
        };

        console.log('Estadísticas de pedidos:', stats);
        return stats;
    }

    // Cargar pedidos al inicializar la página
    await cargarPedidosDinamicos();
});
