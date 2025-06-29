// Sistema de paginación para productos
class PaginacionProductos {
    constructor() {
        this.paginaActual = 1;
        this.productosPorPagina = 9;
        this.totalProductos = 0;
        this.productos = [];
        this.totalPaginas = 0;
        this.ordenamientoActual = 'recomendados'; // Guardar el ordenamiento actual

        this.inicializar();
    }

    inicializar() {
        // Obtener productos del almacenamiento local o cargar desde JSON
        this.cargarProductos();
        this.configurarEventos();
        this.actualizarPaginacion();
    }

    async cargarProductos() {
        try {
            // Esperar a que los productos estén disponibles
            let intentos = 0;
            while ((!window.productosData || window.productosData.length === 0) && intentos < 10) {
                await new Promise(resolve => setTimeout(resolve, 500));
                intentos++;
            }

            if (window.productosData && window.productosData.length > 0) {
                this.productos = window.productosData;
            } else {
                // Cargar desde el archivo JSON como fallback
                const response = await fetch('../data/productos.json');
                const data = await response.json();
                const categoriaActual = this.obtenerCategoriaActual();
                this.productos = data.filter(producto =>
                    producto.id !== 0 &&
                    producto['categoria-producto'] === categoriaActual
                );
                window.productosData = this.productos;
            }

            this.totalProductos = this.productos.length;
            this.totalPaginas = Math.ceil(this.totalProductos / this.productosPorPagina);
            this.actualizarPaginacion();
            this.mostrarProductosPagina();
        } catch (error) {
            console.error('Error al cargar productos:', error);
        }
    }

    obtenerCategoriaActual() {
        const urlParams = new URLSearchParams(window.location.search);
        const categoria = urlParams.get('categoria');
        return categoria || 'bastones';
    }

    configurarEventos() {
        // Botones anterior/siguiente superiores
        const btnAnterior = document.getElementById('anterior');
        const btnSiguiente = document.getElementById('siguiente');

        // Botones anterior/siguiente inferiores
        const btnAnteriorInf = document.getElementById('anterior-inferior');
        const btnSiguienteInf = document.getElementById('siguiente-inferior');

        if (btnAnterior) {
            btnAnterior.addEventListener('click', () => this.irPaginaAnterior());
        }
        if (btnSiguiente) {
            btnSiguiente.addEventListener('click', () => this.irPaginaSiguiente());
        }
        if (btnAnteriorInf) {
            btnAnteriorInf.addEventListener('click', () => this.irPaginaAnterior());
        }
        if (btnSiguienteInf) {
            btnSiguienteInf.addEventListener('click', () => this.irPaginaSiguiente());
        }

        // Dropdown de ordenación
        const selectOrdenar = document.getElementById('ordenar-productos');
        if (selectOrdenar) {
            selectOrdenar.addEventListener('change', (e) => {
                this.ordenarProductos(e.target.value);
            });
        }

        // Delegar eventos para los números de página
        document.addEventListener('click', (e) => {
            if (e.target.classList.contains('numero-pagina') && !e.target.classList.contains('puntos-suspension')) {
                const numeroPagina = parseInt(e.target.textContent);
                if (!isNaN(numeroPagina)) {
                    this.irPagina(numeroPagina);
                }
            }
        });
    }

    irPaginaAnterior() {
        if (this.paginaActual > 1) {
            this.paginaActual--;
            this.actualizarPaginacion();
            this.mostrarProductosPagina();
        }
    }

    irPaginaSiguiente() {
        if (this.paginaActual < this.totalPaginas) {
            this.paginaActual++;
            this.actualizarPaginacion();
            this.mostrarProductosPagina();
        }
    }

    irPagina(numeroPagina) {
        if (numeroPagina >= 1 && numeroPagina <= this.totalPaginas) {
            this.paginaActual = numeroPagina;
            this.actualizarPaginacion();
            this.mostrarProductosPagina();
        }
    }

    ordenarProductos(tipoOrden) {
        // console.log('Ordenando productos por:', tipoOrden);

        // Guardar el tipo de ordenamiento actual
        this.ordenamientoActual = tipoOrden;

        // Mostrar indicador de carga (opcional)
        const contenedorProductos = document.querySelector('.contenedor-productos');
        if (contenedorProductos) {
            contenedorProductos.style.opacity = '0.5';
        }

        // Aplicar ordenamiento
        this.aplicarOrdenamiento(tipoOrden);

        // Volver a la primera página después de ordenar
        this.paginaActual = 1;
        this.actualizarPaginacion();
        this.mostrarProductosPagina();

        // Restaurar opacidad
        setTimeout(() => {
            if (contenedorProductos) {
                contenedorProductos.style.opacity = '1';
            }
        }, 100);

        // Scroll suave hacia arriba
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    obtenerCalificacionNumerica(calificacion) {
        // Si ya es un número, devolverlo
        if (typeof calificacion === 'number') {
            return calificacion;
        }

        // Si es string con estrellas, contar las estrellas llenas
        if (typeof calificacion === 'string') {
            const estrellasLlenas = (calificacion.match(/★/g) || []).length;
            return estrellasLlenas;
        }

        // Valor por defecto
        return 0;
    }

    mostrarProductosPagina() {
        const contenedorProductos = document.querySelector('.contenedor-productos');
        if (!contenedorProductos) return;

        // Calcular índices de productos para la página actual
        const indiceInicio = (this.paginaActual - 1) * this.productosPorPagina;
        const indiceFin = Math.min(indiceInicio + this.productosPorPagina, this.totalProductos);

        // Obtener productos de la página actual
        const productosParaMostrar = this.productos.slice(indiceInicio, indiceFin);

        // Limpiar contenedor
        contenedorProductos.innerHTML = '';

        // Generar HTML para los productos
        productosParaMostrar.forEach(producto => {
            const tarjetaProducto = this.crearTarjetaProducto(producto);
            contenedorProductos.appendChild(tarjetaProducto);
        });

        // Scroll hacia arriba suavemente
        window.scrollTo({ top: 0, behavior: 'smooth' });
    }

    crearTarjetaProducto(producto) {
        const tarjeta = document.createElement('div');
        tarjeta.className = 'tarjeta-producto';
        tarjeta.dataset.id = producto.id; // Agregar data-id para el carrito
        tarjeta.dataset.categoria = producto.categoria;
        tarjeta.dataset.marca = producto.marca;
        tarjeta.dataset.precio = producto.precio;

        // Obtener la imagen principal (primera del array o fallback)
        const imagenPrincipal = producto.imagenes && producto.imagenes.length > 0 && producto.imagenes[0] !== ""
            ? producto.imagenes[0]
            : 'https://placehold.co/300x200/e5e5e5/999999?text=Sin+Imagen';

        // Generar estrellas
        const estrellas = this.generarEstrellas(producto.calificacion);

        // ==============================================================================================
        // ==============================================================================================
        // CREANDO LA TARJETA
        // ==============================================================================================
        // ==============================================================================================
        tarjeta.innerHTML = `
        <a class="contenido-producto" href="#" data-id="${producto.id}" style="cursor:pointer; text-decoration:none;">
        <div class="imagen-producto">
        <img src="${imagenPrincipal}" alt="${producto.nombre}" loading="lazy"
        onerror="this.src='https://placehold.co/300x200/e5e5e5/999999?text=Sin+Imagen'">
        </div>
        <div class="marca-producto">${producto.marca}</div>
        <div class="nombre-producto" style="color:black">${producto.nombre}</div>
        <div class="precio-producto">S/ ${producto.precio.toFixed(2)}</div>
        <div class="calificacion-producto">${estrellas}</div>
        </a>
        <button class="boton-agregar-carrito" onclick="agregarAlCarrito('${producto.id}')">
        Agregar al carrito
        </button>
        `;
        
        // --- Empieza cambio ---
        const enlace = tarjeta.querySelector('a.contenido-producto');
        enlace.addEventListener('click', function (e) {
            e.preventDefault();
            e.stopPropagation();
            const id = this.dataset.id;
            // redirige a la página detalle con el id
            window.location.href = `productos/detalle_producto.html?id=${id}`;
        });
        
        return tarjeta;
        // ==============================================================================================
        // ==============================================================================================
    }

    generarEstrellas(calificacion) {
        // Si ya viene como string con estrellas, devolverlo tal como está
        if (typeof calificacion === 'string' && (calificacion.includes('★') || calificacion.includes('☆'))) {
            return calificacion;
        }

        // Si es un número, convertir a estrellas
        const numeroCalificacion = parseFloat(calificacion) || 0;
        const estrellasLlenas = Math.floor(numeroCalificacion);
        const estrellaVacia = numeroCalificacion < 5;
        let html = '';

        // Estrellas llenas
        for (let i = 0; i < estrellasLlenas; i++) {
            html += '★';
        }

        // Estrella vacía si es necesario
        if (estrellaVacia && estrellasLlenas < 5) {
            html += '☆';
        }

        return html;
    }

    actualizarPaginacion() {
        this.actualizarInfoResultados();
        this.actualizarBotones();
        this.actualizarNumerosPagina();
        // NO llamar actualizarContadorFiltros() - los filtros manejan su propio contador
    }

    actualizarInfoResultados() {
        const indiceInicio = (this.paginaActual - 1) * this.productosPorPagina + 1;
        const indiceFin = Math.min(this.paginaActual * this.productosPorPagina, this.totalProductos);

        const textoResultados = `${indiceInicio}-${indiceFin} de ${this.totalProductos} resultados`;

        const elementosInfo = document.querySelectorAll('.total-resultados');
        elementosInfo.forEach(elemento => {
            elemento.textContent = textoResultados;
        });
    }

    actualizarBotones() {
        // Botones anterior
        const botonesAnterior = document.querySelectorAll('#anterior, #anterior-inferior');
        botonesAnterior.forEach(boton => {
            boton.disabled = this.paginaActual === 1;
        });

        // Botones siguiente
        const botonesSiguiente = document.querySelectorAll('#siguiente, #siguiente-inferior');
        botonesSiguiente.forEach(boton => {
            boton.disabled = this.paginaActual === this.totalPaginas;
        });
    }

    actualizarNumerosPagina() {
        const contenedoresNumeros = document.querySelectorAll('.numeros-pagina');

        contenedoresNumeros.forEach(contenedor => {
            contenedor.innerHTML = this.generarNumerosPagina();
        });
    }

    generarNumerosPagina() {
        let html = '';
        const maxPaginasVisibles = 5;

        if (this.totalPaginas <= maxPaginasVisibles) {
            // Mostrar todas las páginas si son pocas
            for (let i = 1; i <= this.totalPaginas; i++) {
                const claseActiva = i === this.paginaActual ? 'activo' : '';
                html += `<button class="numero-pagina ${claseActiva}">${i}</button>`;
            }
        } else {
            // Lógica para muchas páginas
            if (this.paginaActual <= 3) {
                // Mostrar primeras páginas
                for (let i = 1; i <= 3; i++) {
                    const claseActiva = i === this.paginaActual ? 'activo' : '';
                    html += `<button class="numero-pagina ${claseActiva}">${i}</button>`;
                }
                html += '<span class="puntos-suspension">...</span>';
                html += `<button class="numero-pagina">${this.totalPaginas}</button>`;
            } else if (this.paginaActual >= this.totalPaginas - 2) {
                // Mostrar últimas páginas
                html += '<button class="numero-pagina">1</button>';
                html += '<span class="puntos-suspension">...</span>';
                for (let i = this.totalPaginas - 2; i <= this.totalPaginas; i++) {
                    const claseActiva = i === this.paginaActual ? 'activo' : '';
                    html += `<button class="numero-pagina ${claseActiva}">${i}</button>`;
                }
            } else {
                // Mostrar páginas del medio
                html += '<button class="numero-pagina">1</button>';
                html += '<span class="puntos-suspension">...</span>';

                for (let i = this.paginaActual - 1; i <= this.paginaActual + 1; i++) {
                    const claseActiva = i === this.paginaActual ? 'activo' : '';
                    html += `<button class="numero-pagina ${claseActiva}">${i}</button>`;
                }

                html += '<span class="puntos-suspension">...</span>';
                html += `<button class="numero-pagina">${this.totalPaginas}</button>`;
            }
        }

        return html;
    }

    // Método para actualizar productos cuando se aplican filtros
    actualizarConFiltros(productosFiltrados) {
        this.productos = [...productosFiltrados];

        // Reaplicar el ordenamiento actual
        this.aplicarOrdenamiento(this.ordenamientoActual);

        // Actualizar totales
        this.totalProductos = this.productos.length;
        this.totalPaginas = Math.ceil(this.totalProductos / this.productosPorPagina);

        // Volver a la primera página
        this.paginaActual = 1;

        // Actualizar vista
        this.actualizarPaginacion();
        this.mostrarProductosPagina();

        // Mantener el valor del dropdown seleccionado
        const selectOrdenar = document.getElementById('ordenar-productos');
        if (selectOrdenar) {
            selectOrdenar.value = this.ordenamientoActual;
        }
    }

    aplicarOrdenamiento(tipoOrden) {
        switch (tipoOrden) {
            case 'precio-menor':
                this.productos.sort((a, b) => parseFloat(a.precio) - parseFloat(b.precio));
                break;
            case 'precio-mayor':
                this.productos.sort((a, b) => parseFloat(b.precio) - parseFloat(a.precio));
                break;
            case 'mejor-calificados':
                this.productos.sort((a, b) => {
                    const calificacionA = this.obtenerCalificacionNumerica(a.calificacion);
                    const calificacionB = this.obtenerCalificacionNumerica(b.calificacion);
                    return calificacionB - calificacionA;
                });
                break;
            case 'mas-vendidos':
                // Simular ordenamiento por más vendidos usando el ID (productos con ID menor son más vendidos)
                this.productos.sort((a, b) => parseInt(a.id) - parseInt(b.id));
                break;
            case 'nuevos':
                // Simular ordenamiento por más nuevos usando el ID (productos con ID mayor son más nuevos)
                this.productos.sort((a, b) => parseInt(b.id) - parseInt(a.id));
                break;
            case 'recomendados':
            default:
                // Ordenamiento por defecto: combinar calificación y precio
                this.productos.sort((a, b) => {
                    const calificacionA = this.obtenerCalificacionNumerica(a.calificacion);
                    const calificacionB = this.obtenerCalificacionNumerica(b.calificacion);

                    // Primero por calificación, luego por precio
                    if (calificacionB !== calificacionA) {
                        return calificacionB - calificacionA;
                    }
                    return parseFloat(a.precio) - parseFloat(b.precio);
                });
                break;
        }
    }
}

// Inicializar cuando el DOM esté listo
document.addEventListener('DOMContentLoaded', () => {
    window.paginacionProductos = new PaginacionProductos();
});

// Escuchar el evento de productos cargados
window.addEventListener('productosCarrgados', (event) => {
    // console.log('Paginación: Productos cargados recibidos', event.detail);
    if (window.paginacionProductos) {
        window.paginacionProductos.productos = event.detail.productos;
        window.paginacionProductos.totalProductos = event.detail.productos.length;
        window.paginacionProductos.totalPaginas = Math.ceil(event.detail.productos.length / window.paginacionProductos.productosPorPagina);
        window.paginacionProductos.paginaActual = 1;
        window.paginacionProductos.actualizarPaginacion();
        window.paginacionProductos.mostrarProductosPagina();
    }
});

// Función global para agregar al carrito (compatibilidad)
function agregarAlCarrito(productoId) {
    if (typeof window.agregarProductoAlCarrito === 'function') {
        window.agregarProductoAlCarrito(productoId);
    } else {
        // console.log('Producto agregado al carrito:', productoId);
        // Aquí puedes agregar la lógica del carrito si existe
    }
}

// Script de depuración para la paginación
// console.log('=== DEPURACIÓN PAGINACIÓN ===');

// Verificar que los scripts se carguen en orden
// console.log('1. Script de paginación cargado');

// Monitorear eventos
window.addEventListener('productosCarrgados', (event) => {
    // console.log('2. Evento productosCarrgados recibido:', event.detail);
});

// Verificar estado cada 2 segundos
setInterval(() => {
    if (window.paginacionProductos) {
        // console.log('3. Estado paginación:', {
        //     productos: window.paginacionProductos.productos.length,
        //     paginaActual: window.paginacionProductos.paginaActual,
        //     totalPaginas: window.paginacionProductos.totalPaginas
        // });
    }
}, 2000);
