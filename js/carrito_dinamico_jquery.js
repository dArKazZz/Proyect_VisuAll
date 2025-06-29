/**
 * CARRITO DINÁMICO - VisuAll (Con jQuery)
 * Maneja toda la funcionalidad del carrito de compras
 * ACTUALIZADO: 2025-06-28 8:44 PM
 */

$(document).ready(function () {
    // Solo inicializar en la página del carrito
    if ($('.contenedor-carrito').length > 0) {
        window.carritoDinamico = new CarritoDinamico();
    }

    // Actualizar contador en todas las páginas
    actualizarContadorCarrito();
});

class CarritoDinamico {
    constructor() {
        this.carrito = this.obtenerCarrito();
        this.IGV_PORCENTAJE = 0.18; // 18%
        this.productosData = null;
        this.init();
    }

    async init() {
        await this.cargarProductosData();
        this.cargarCarrito();
        this.configurarEventos();
        this.actualizarResumen();
    }

    /**
     * Carga los datos de productos desde el JSON
     */
    async cargarProductosData() {
        try {
            const response = await fetch('../data/productos.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            this.productosData = await response.json();
            console.log('Productos data cargada:', this.productosData.length);
        } catch (error) {
            console.error('Error al cargar productos data:', error);
            this.productosData = [];
        }
    }

    /**
     * Obtiene el carrito del localStorage
     */
    obtenerCarrito() {
        try {
            const carritoIds = this.obtenerCarritoIds();
            return carritoIds;
        } catch (error) {
            console.error('Error al obtener carrito:', error);
            return [];
        }
    }

    /**
     * Obtiene los IDs y cantidades del localStorage (sistema actual)
     */
    obtenerCarritoIds() {
        const carritoIds = [];
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            const cantidad = parseInt(localStorage.getItem(key));

            // Solo agregar si es un ID numérico válido
            if (!isNaN(key) && !isNaN(cantidad) && cantidad > 0) {
                carritoIds.push({
                    id: parseInt(key),
                    cantidad: cantidad
                });
            }
        }
        console.log('Carrito IDs encontrados:', carritoIds);
        return carritoIds;
    }

    /**
     * Obtiene los datos completos del producto por ID
     */
    obtenerProductoPorId(id) {
        if (!this.productosData) return null;
        return this.productosData.find(producto => producto.id === id);
    }

    /**
     * Carga el carrito en la tabla
     */
    cargarCarrito() {
        const $productosContainer = $('#productos-carrito');
        const $carritoVacio = $('#carrito-vacio');
        const $resumenCompra = $('.resumen-compra');

        if ($productosContainer.length === 0) return;

        // Limpiar contenedor
        $productosContainer.empty();

        // Actualizar carrito con datos actuales del localStorage
        this.carrito = this.obtenerCarritoIds();

        if (this.carrito.length === 0) {
            // Mostrar mensaje de carrito vacío
            $carritoVacio.show();
            $resumenCompra.hide();
            return;
        }

        // Ocultar mensaje de carrito vacío
        $carritoVacio.hide();
        $resumenCompra.show();

        // Crear filas para cada producto
        this.carrito.forEach((item, index) => {
            const producto = this.obtenerProductoPorId(item.id);
            if (producto) {
                this.crearFilaProducto(producto, item.cantidad, index);
            } else {
                console.warn(`Producto con ID ${item.id} no encontrado en los datos`);
            }
        });
    }

    /**
     * Crea una fila de producto en la tabla
     */
    crearFilaProducto(producto, cantidad, index) {
        const $productosContainer = $('#productos-carrito');

        const precioUnitario = parseFloat(producto.precio);
        const total = precioUnitario * cantidad;

        // Obtener imagen principal
        const imagenPrincipal = producto.imagenes && producto.imagenes.length > 0 && producto.imagenes[0] !== ""
            ? producto.imagenes[0]
            : '../img/productos/placeholder.jpg';

        const filaHtml = `
            <div class="fila-producto" data-id="${producto.id}" data-index="${index}">
                <!-- Sección superior: imagen + nombre -->
                <div class="info-producto">
                    <img src="${imagenPrincipal}" 
                         alt="${producto.nombre}" 
                         class="imagen-producto-carrito"
                         onerror="this.src='../img/productos/placeholder.jpg'">
                    <div class="datos-producto">
                        <h3 class="nombre-producto-carrito">${producto.nombre}</h3>
                    </div>
                </div>
                
                <!-- Datos organizados para mobile -->
                <div class="datos-carrito-mobile">
                    <div class="fila-info-mobile">
                        <span class="label-mobile">Precio unitario:</span>
                        <span class="valor-mobile">S/. ${precioUnitario.toFixed(2)}</span>
                    </div>
                    <div class="fila-info-mobile cantidad-eliminar">
                        <span class="label-mobile">Cantidad:</span>
                        <div class="controles-con-eliminar">
                            <div class="cantidad-controls">
                                <button class="boton-cantidad btn-decrementar" data-id="${producto.id}">-</button>
                                <span class="numero-cantidad">${cantidad}</span>
                                <button class="boton-cantidad btn-incrementar" data-id="${producto.id}">+</button>
                            </div>
                            <button class="boton-eliminar-mobile" data-id="${producto.id}"><img src="../img/trash.svg" alt="Eliminar" style="padding:5px;"></button>
                        </div>
                    </div>
                    <div class="fila-info-mobile">
                        <span class="label-mobile">Total:</span>
                        <span class="valor-mobile valor-total-mobile">S/. ${total.toFixed(2)}</span>
                    </div>
                </div>
                
                <!-- Datos organizados para tablet -->
                <div class="datos-carrito-tablet">
                    <div class="fila-info-tablet">
                        <span class="label-tablet">Precio unitario:</span>
                        <span class="valor-tablet">S/. ${precioUnitario.toFixed(2)}</span>
                    </div>
                    <div class="fila-info-tablet cantidad-eliminar">
                        <span class="label-tablet">Cantidad:</span>
                        <div class="controles-con-eliminar">
                            <div class="cantidad-controls">
                                <button class="boton-cantidad btn-decrementar" data-id="${producto.id}">-</button>
                                <span class="numero-cantidad">${cantidad}</span>
                                <button class="boton-cantidad btn-incrementar" data-id="${producto.id}">+</button>
                            </div>
                            <button class="boton-eliminar-tablet" data-id="${producto.id}"><img src="../img/trash.svg" alt="Eliminar" style="padding:5px;"></button>
                        </div>
                    </div>
                    <div class="fila-info-tablet">
                        <span class="label-tablet">Total:</span>
                        <span class="valor-tablet valor-total-tablet">S/. ${total.toFixed(2)}</span>
                    </div>
                </div>

                <!-- Elementos originales para desktop (ocultos en responsive) -->
                <div class="columna-precio-valor">S/. ${precioUnitario.toFixed(2)}</div>
                <div class="controles-cantidad">
                    <div class="cantidad-controls">
                        <button class="boton-cantidad btn-decrementar" data-id="${producto.id}">-</button>
                        <span class="numero-cantidad">${cantidad}</span>
                        <button class="boton-cantidad btn-incrementar" data-id="${producto.id}">+</button>
                    </div>
                </div>
                <div class="columna-total-valor">S/. ${total.toFixed(2)}</div>
                
                <!-- Botón eliminar -->
                <div class="columna-eliminar">
                    <button class="boton-eliminar" data-id="${producto.id}">Eliminar</button>
                </div>
            </div>
        `;

        $productosContainer.append(filaHtml);
    }

    /**
     * Configura los eventos de la página
     */
    configurarEventos() {
        const self = this;

        // Delegación de eventos para botones dinámicos
        $(document).on('click', '.btn-incrementar', function () {
            const id = parseInt($(this).data('id'));
            self.incrementarCantidad(id);
        });

        $(document).on('click', '.btn-decrementar', function () {
            const id = parseInt($(this).data('id'));
            self.decrementarCantidad(id);
        });

        $(document).on('click', '.boton-eliminar', function () {
            const id = parseInt($(this).data('id'));
            self.eliminarProducto(id);
        });

        $(document).on('click', '.boton-eliminar-tablet', function () {
            const id = parseInt($(this).data('id'));
            self.eliminarProducto(id);
        });

        $(document).on('click', '.boton-eliminar-mobile', function () {
            const id = parseInt($(this).data('id'));
            self.eliminarProducto(id);
        });

        // Botón ir a pagar
        $('#boton-pagar').on('click', function () {
            self.irAPagar();
        });

        // Botón atrás
        $('.boton-retroceso').on('click', function () {
            window.history.back();
        });
    }

    /**
     * Incrementa la cantidad de un producto
     */
    incrementarCantidad(id) {
        const cantidadActual = parseInt(localStorage.getItem(id.toString()) || '0');
        localStorage.setItem(id.toString(), (cantidadActual + 1).toString());

        this.cargarCarrito();
        this.actualizarResumen();
        actualizarContadorCarrito();
    }

    /**
     * Decrementa la cantidad de un producto
     */
    decrementarCantidad(id) {
        const cantidadActual = parseInt(localStorage.getItem(id.toString()) || '0');

        if (cantidadActual > 1) {
            localStorage.setItem(id.toString(), (cantidadActual - 1).toString());
            this.cargarCarrito();
            this.actualizarResumen();
            actualizarContadorCarrito();
        } else {
            this.eliminarProducto(id);
        }
    }

    /**
     * Elimina un producto del carrito
     */
    eliminarProducto(id) {
        if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
            const $fila = $(`.fila-producto[data-id="${id}"]`);

            // Animación de eliminación
            $fila.addClass('producto-eliminando');

            gsap.fromTo($fila,
                { scale: 1 },
                { scale: 0.5, duration: 0.5, repeat: 1, ease: 'power1.inOut' }
            );

            setTimeout(() => {
                localStorage.removeItem(id.toString());
                this.cargarCarrito();
                this.actualizarResumen();
                actualizarContadorCarrito();
            }, 300);
        }
    }

    /**
     * Calcula el subtotal del carrito
     */
    calcularSubtotal() {
        let subtotal = 0;
        this.carrito = this.obtenerCarritoIds();

        this.carrito.forEach(item => {
            const producto = this.obtenerProductoPorId(item.id);
            if (producto) {
                subtotal += parseFloat(producto.precio) * item.cantidad;
            }
        });

        return subtotal;
    }

    /**
     * Calcula el IGV (18%)
     */
    calcularIGV(subtotal) {
        return subtotal * this.IGV_PORCENTAJE;
    }

    /**
     * Actualiza el resumen de compra
     */
    actualizarResumen() {
        const $resumenCompra = $('.resumen-compra');
        if ($resumenCompra.length === 0) return;

        // Actualizar carrito con datos actuales
        this.carrito = this.obtenerCarritoIds();

        if (this.carrito.length === 0) {
            $resumenCompra.hide();
            return;
        }

        $resumenCompra.show();

        const subtotal = this.calcularSubtotal();
        const igv = this.calcularIGV(subtotal);
        const envio = 20.00; // Costo fijo de envío
        const total = subtotal + igv + envio;

        // Actualizar valores específicos por ID
        $('#subtotal-valor').text(`S/. ${subtotal.toFixed(2)}`);
        $('#envio-valor').text(`S/. ${envio.toFixed(2)}`);
        $('#igv-valor').text(`S/. ${igv.toFixed(2)}`);
        $('#total-valor').text(`S/. ${total.toFixed(2)}`);

        // Actualizar estado de botones
        $('#boton-pagar').prop('disabled', this.carrito.length === 0);
    }

    /**
     * Proceder al pago
     */
    irAPagar() {
        if (this.carrito.length === 0) {
            alert('Tu carrito está vacío. Agrega algunos productos antes de proceder al pago.');
            return;
        }

        // Preparar datos para la página de pago
        const productosParaPago = this.carrito.map(item => {
            const producto = this.obtenerProductoPorId(item.id);
            return {
                ...producto,
                cantidad: item.cantidad
            };
        });

        const resumenPago = {
            productos: productosParaPago,
            subtotal: this.calcularSubtotal(),
            igv: this.calcularIGV(this.calcularSubtotal()),
            envio: 20.00,
            total: this.calcularSubtotal() + this.calcularIGV(this.calcularSubtotal()) + 20.00,
            fecha: new Date().toISOString()
        };

        localStorage.setItem('resumenPago', JSON.stringify(resumenPago));

        // Redirigir a página de pago
        window.location.href = 'compras.html';
    }

}

/**
 * Función global para actualizar el contador del carrito
 */
function actualizarContadorCarrito() {
    let cantidad = 0;

    for (let i = 0; i < localStorage.length; i++) {
        const key = localStorage.key(i);
        const valor = parseInt(localStorage.getItem(key));

        // Solo contar si es un ID numérico válido
        if (!isNaN(key) && !isNaN(valor) && valor > 0) {
            cantidad += valor;
        }
    }

    $('#cantidad-carrito').text(cantidad);
}

// Exportar para uso global
window.CarritoDinamico = CarritoDinamico;
window.actualizarContadorCarrito = actualizarContadorCarrito;
