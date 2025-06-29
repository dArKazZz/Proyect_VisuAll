/**
 * CARRITO DINÁMICO - VisuAll
 * Maneja toda la funcionalidad del carrito de compras
 */

class CarritoDinamico {
    constructor() {
        this.carrito = this.obtenerCarrito();
        this.IGV_PORCENTAJE = 0.18; // 18%
        this.init();
    }

    init() {
        this.cargarCarrito();
        this.configurarEventos();
        this.actualizarResumen();
    }

    /**
     * Obtiene el carrito del localStorage
     */
    obtenerCarrito() {
        try {
            const carritoGuardado = localStorage.getItem('carrito');
            return carritoGuardado ? JSON.parse(carritoGuardado) : [];
        } catch (error) {
            console.error('Error al obtener carrito:', error);
            return [];
        }
    }

    /**
     * Guarda el carrito en localStorage
     */
    guardarCarrito() {
        try {
            localStorage.setItem('carrito', JSON.stringify(this.carrito));
            this.actualizarContadorCarrito();
        } catch (error) {
            console.error('Error al guardar carrito:', error);
        }
    }

    /**
     * Actualiza el contador del carrito en el header
     */
    actualizarContadorCarrito() {
        const contadorCarrito = document.getElementById('cantidad-carrito');
        if (contadorCarrito) {
            const totalItems = this.carrito.reduce((total, item) => total + item.cantidad, 0);
            contadorCarrito.textContent = totalItems;
        }
    }

    /**
     * Carga el carrito en la tabla
     */
    cargarCarrito() {
        const productosContainer = document.getElementById('productos-carrito');
        const carritoVacio = document.getElementById('carrito-vacio');
        const resumenCompra = document.querySelector('.resumen-compra');

        if (!productosContainer) return;

        // Limpiar contenedor
        productosContainer.innerHTML = '';

        if (this.carrito.length === 0) {
            // Mostrar mensaje de carrito vacío
            if (carritoVacio) carritoVacio.style.display = 'block';
            if (resumenCompra) resumenCompra.style.display = 'none';
            return;
        }

        // Ocultar mensaje de carrito vacío
        if (carritoVacio) carritoVacio.style.display = 'none';
        if (resumenCompra) resumenCompra.style.display = 'flex';

        // Crear filas para cada producto
        this.carrito.forEach((producto, index) => {
            this.crearFilaProducto(producto, index);
        });
    }

    /**
     * Muestra mensaje cuando el carrito está vacío
     */
    mostrarCarritoVacio() {
        const contenedorTabla = document.querySelector('.contenedor-tabla');
        const mensajeVacio = document.createElement('div');
        mensajeVacio.className = 'carrito-vacio';
        mensajeVacio.innerHTML = `
            <h3>Tu carrito está vacío</h3>
            <p>¡Agrega algunos productos para comenzar tu compra!</p>
            <a href="productos.html" style="color: #F5A623; text-decoration: none; font-weight: 600;">
                Ver productos
            </a>
        `;
        contenedorTabla.appendChild(mensajeVacio);

        // Ocultar resumen si no hay productos
        const resumenCompra = document.querySelector('.resumen-compra');
        if (resumenCompra) {
            resumenCompra.style.display = 'none';
        }
    }

    /**
     * Crea una fila de producto en la tabla
     */
    crearFilaProducto(producto, index) {
        const productosContainer = document.getElementById('productos-carrito');
        const fila = document.createElement('div');
        fila.className = 'fila-producto';
        fila.dataset.index = index;

        const precioUnitario = parseFloat(producto.precio);
        const cantidad = parseInt(producto.cantidad);
        const total = precioUnitario * cantidad;

        fila.innerHTML = `
            <div class="info-producto">
                <img src="${producto.imagen || '../img/productos/placeholder.jpg'}" 
                     alt="${producto.nombre}" 
                     class="imagen-producto-carrito"
                     onerror="this.src='../img/productos/placeholder.jpg'">
                <div class="datos-producto">
                    <h3 class="nombre-producto-carrito">${producto.nombre}</h3>
                </div>
            </div>
            
            <!-- Datos para Desktop -->
            <div class="columna-precio-valor">S/. ${precioUnitario.toFixed(2)}</div>
            <div class="controles-cantidad">
                <div class="cantidad-controls">
                    <button class="boton-cantidad btn-decrementar" data-index="${index}">-</button>
                    <span class="numero-cantidad">${cantidad}</span>
                    <button class="boton-cantidad btn-incrementar" data-index="${index}">+</button>
                </div>
            </div>
            <div class="columna-total-valor">S/. ${total.toFixed(2)}</div>
            
            <!-- Datos para Mobile -->
            <div class="datos-carrito-mobile">
                <div class="fila-info-mobile">
                    <span class="label-mobile">Precio unitario:</span>
                    <span class="valor-mobile">S/. ${precioUnitario.toFixed(2)}</span>
                </div>
                <div class="fila-info-mobile">
                    <span class="label-mobile">Cantidad:</span>
                    <div class="cantidad-controls">
                        <button class="boton-cantidad btn-decrementar" data-index="${index}">-</button>
                        <span class="numero-cantidad">${cantidad}</span>
                        <button class="boton-cantidad btn-incrementar" data-index="${index}">+</button>
                    </div>
                </div>
                <div class="fila-info-mobile">
                    <span class="label-mobile">Total:</span>
                    <span class="valor-mobile">S/. ${total.toFixed(2)}</span>
                </div>
            </div>
            
            <!-- Datos para Tablet -->
            <div class="datos-carrito-tablet">
                <div class="fila-info-tablet">
                    <span class="label-tablet">Precio unitario:</span>
                    <span class="valor-tablet">S/. ${precioUnitario.toFixed(2)}</span>
                </div>
                <div class="fila-info-tablet">
                    <span class="label-tablet">Cantidad:</span>
                    <div class="cantidad-controls">
                        <button class="boton-cantidad btn-decrementar" data-index="${index}">-</button>
                        <span class="numero-cantidad">${cantidad}</span>
                        <button class="boton-cantidad btn-incrementar" data-index="${index}">+</button>
                    </div>
                </div>
                <div class="fila-info-tablet">
                    <span class="label-tablet">Total:</span>
                    <span class="valor-tablet">S/. ${total.toFixed(2)}</span>
                </div>
            </div>
            
            <div class="columna-eliminar">
                <button class="boton-eliminar" data-index="${index}">Eliminar</button>
            </div>
        `;

        productosContainer.appendChild(fila);
    }

    /**
     * Configura los eventos de la página
     */
    configurarEventos() {
        // Delegación de eventos para botones dinámicos
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('btn-incrementar')) {
                const index = parseInt(e.target.dataset.index);
                this.incrementarCantidad(index);
            } else if (e.target.classList.contains('btn-decrementar')) {
                const index = parseInt(e.target.dataset.index);
                this.decrementarCantidad(index);
            } else if (e.target.classList.contains('boton-eliminar')) {
                const index = parseInt(e.target.dataset.index);
                this.eliminarProducto(index);
            }
        });

        // Botón ir a pagar
        const botonPagar = document.querySelector('.boton-pagar');
        if (botonPagar) {
            botonPagar.addEventListener('click', () => this.irAPagar());
        }

        // Botón vaciar carrito
        const botonVaciar = document.getElementById('boton-vaciar-carrito');
        if (botonVaciar) {
            botonVaciar.addEventListener('click', () => this.limpiarCarrito());
        }

        // Botón atrás
        const botonAtras = document.querySelector('.boton-retroceso');
        if (botonAtras) {
            botonAtras.addEventListener('click', () => {
                window.history.back();
            });
        }
    }

    /**
     * Incrementa la cantidad de un producto
     */
    incrementarCantidad(index) {
        if (this.carrito[index]) {
            this.carrito[index].cantidad += 1;
            this.guardarCarrito();
            this.actualizarFilaProducto(index);
            this.actualizarResumen();
        }
    }

    /**
     * Decrementa la cantidad de un producto
     */
    decrementarCantidad(index) {
        if (this.carrito[index]) {
            if (this.carrito[index].cantidad > 1) {
                this.carrito[index].cantidad -= 1;
                this.guardarCarrito();
                this.actualizarFilaProducto(index);
                this.actualizarResumen();
            } else {
                this.eliminarProducto(index);
            }
        }
    }

    /**
     * Actualiza una fila específica del producto
     */
    actualizarFilaProducto(index) {
        const fila = document.querySelector(`[data-index="${index}"]`);
        if (!fila || !this.carrito[index]) return;

        const producto = this.carrito[index];
        const precioUnitario = parseFloat(producto.precio);
        const cantidad = parseInt(producto.cantidad);
        const total = precioUnitario * cantidad;

        // Actualizar cantidad
        const numeroCantidad = fila.querySelector('.numero-cantidad');
        if (numeroCantidad) {
            numeroCantidad.textContent = cantidad;
        }

        // Actualizar total
        const totalElement = fila.querySelector('.columna-total-valor');
        if (totalElement) {
            totalElement.textContent = `S/. ${total.toFixed(2)}`;
        }

        // Actualizar índices de botones
        fila.querySelectorAll('[data-index]').forEach(btn => {
            btn.dataset.index = index;
        });
    }

    /**
     * Elimina un producto del carrito
     */
    eliminarProducto(index) {
        if (confirm('¿Estás seguro de que quieres eliminar este producto?')) {
            const fila = document.querySelector(`[data-index="${index}"]`);

            // Animación de eliminación
            if (fila) {
                fila.classList.add('producto-eliminando');
                setTimeout(() => {
                    this.carrito.splice(index, 1);
                    this.guardarCarrito();
                    this.cargarCarrito(); // Recargar toda la tabla
                    this.actualizarResumen();
                }, 300);
            } else {
                this.carrito.splice(index, 1);
                this.guardarCarrito();
                this.cargarCarrito();
                this.actualizarResumen();
            }
        }
    }

    /**
     * Calcula el subtotal del carrito
     */
    calcularSubtotal() {
        return this.carrito.reduce((total, producto) => {
            return total + (parseFloat(producto.precio) * parseInt(producto.cantidad));
        }, 0);
    }

    /**
     * Calcula el IGV (18%)
     */
    calcularIGV(subtotal) {
        return subtotal * this.IGV_PORCENTAJE;
    }

    /**
     * Calcula el total final (sin envío)
     */
    calcularTotal() {
        const subtotal = this.calcularSubtotal();
        const igv = this.calcularIGV(subtotal);
        return subtotal + igv;
    }

    /**
     * Actualiza el resumen de compra
     */
    actualizarResumen() {
        const resumenCompra = document.querySelector('.resumen-compra');
        if (!resumenCompra) return;

        if (this.carrito.length === 0) {
            resumenCompra.style.display = 'none';
            return;
        }

        resumenCompra.style.display = 'flex';

        const subtotal = this.calcularSubtotal();
        const igv = this.calcularIGV(subtotal);
        const envio = 20.00; // Costo fijo de envío
        const total = subtotal + igv + envio;

        // Actualizar valores específicos por ID
        const subtotalValor = document.getElementById('subtotal-valor');
        const envioValor = document.getElementById('envio-valor');
        const igvValor = document.getElementById('igv-valor');
        const totalValor = document.getElementById('total-valor');

        if (subtotalValor) subtotalValor.textContent = `S/. ${subtotal.toFixed(2)}`;
        if (envioValor) envioValor.textContent = `S/. ${envio.toFixed(2)}`;
        if (igvValor) igvValor.textContent = `S/. ${igv.toFixed(2)}`;
        if (totalValor) totalValor.textContent = `S/. ${total.toFixed(2)}`;

        // Actualizar estado del botón vaciar carrito
        const botonVaciar = document.getElementById('boton-vaciar-carrito');
        if (botonVaciar) {
            botonVaciar.disabled = this.carrito.length === 0;
        }

        // Actualizar estado del botón pagar
        const botonPagar = document.getElementById('boton-pagar');
        if (botonPagar) {
            botonPagar.disabled = this.carrito.length === 0;
        }
    }

    /**
     * Proceder al pago
     */
    irAPagar() {
        if (this.carrito.length === 0) {
            alert('Tu carrito está vacío. Agrega algunos productos antes de proceder al pago.');
            return;
        }

        // Guardar información para la página de pago
        const resumenPago = {
            productos: this.carrito,
            subtotal: this.calcularSubtotal(),
            igv: this.calcularIGV(this.calcularSubtotal()),
            envio: 20.00,
            total: this.calcularTotal() + 20.00,
            fecha: new Date().toISOString()
        };

        localStorage.setItem('resumenPago', JSON.stringify(resumenPago));

        // Redirigir a página de pago (o mostrar modal)
        window.location.href = 'compras.html';
    }

    /**
     * Agregar producto al carrito (función pública para usar desde otras páginas)
     */
    static agregarProducto(producto) {
        try {
            const carrito = JSON.parse(localStorage.getItem('carrito') || '[]');

            // Verificar si el producto ya existe
            const productoExistente = carrito.find(item => item.id === producto.id);

            if (productoExistente) {
                productoExistente.cantidad += 1;
            } else {
                carrito.push({
                    id: producto.id,
                    nombre: producto.nombre,
                    precio: producto.precio,
                    imagen: producto.imagen,
                    cantidad: 1
                });
            }

            localStorage.setItem('carrito', JSON.stringify(carrito));

            // Actualizar contador si existe
            const contadorCarrito = document.getElementById('cantidad-carrito');
            if (contadorCarrito) {
                const totalItems = carrito.reduce((total, item) => total + item.cantidad, 0);
                contadorCarrito.textContent = totalItems;
            }

            return true;
        } catch (error) {
            console.error('Error al agregar producto:', error);
            return false;
        }
    }

    /**
     * Obtener cantidad total de productos en el carrito
     */
    static obtenerCantidadTotal() {
        try {
            const carrito = JSON.parse(localStorage.getItem('carrito') || '[]');
            return carrito.reduce((total, item) => total + item.cantidad, 0);
        } catch (error) {
            console.error('Error al obtener cantidad total:', error);
            return 0;
        }
    }

    /**
     * Limpiar carrito completamente
     */
    limpiarCarrito() {
        if (confirm('¿Estás seguro de que quieres vaciar todo el carrito?')) {
            this.carrito = [];
            this.guardarCarrito();
            this.cargarCarrito();
            this.actualizarResumen();
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    // Solo inicializar en la página del carrito
    if (document.querySelector('.contenedor-carrito')) {
        window.carritoDinamico = new CarritoDinamico();

        // Si el carrito está vacío, agregar algunos productos de ejemplo para demostración
        if (window.carritoDinamico.carrito.length === 0) {
            const productosEjemplo = [
                {
                    id: 1,
                    nombre: "El principito en Braille",
                    precio: 60.00,
                    imagen: "../img/productos/libro-braille.jpg",
                    cantidad: 1
                },
                {
                    id: 2,
                    nombre: "Lentes Inteligentes",
                    precio: 200.00,
                    imagen: "../img/productos/lentes-inteligentes.jpg",
                    cantidad: 1
                },
                {
                    id: 3,
                    nombre: "Bastón retráctil",
                    precio: 50.00,
                    imagen: "../img/productos/baston-retractil.jpg",
                    cantidad: 1
                }
            ];

            // Solo agregar productos de ejemplo si estamos en modo desarrollo
            // Comentar esta línea en producción
            // window.carritoDinamico.carrito = productosEjemplo;
            // window.carritoDinamico.guardarCarrito();
            // window.carritoDinamico.cargarCarrito();
        }
    }

    // Actualizar contador en todas las páginas
    const contadorCarrito = document.getElementById('cantidad-carrito');
    if (contadorCarrito) {
        const totalItems = CarritoDinamico.obtenerCantidadTotal();
        contadorCarrito.textContent = totalItems;
    }
});

// Exportar para uso global
window.CarritoDinamico = CarritoDinamico;
