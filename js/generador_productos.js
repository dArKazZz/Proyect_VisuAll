// Generador dinámico de tarjetas de productos
document.addEventListener('DOMContentLoaded', function () {

    // URL de la página actual para determinar la categoría
    const paginaActual = window.location.pathname;
    let categoriaFiltro = '';

    // Determinar categoría basada en la página actual y parámetros URL
    function obtenerCategoriaActual() {
        // Verificar si hay parámetro de categoría en la URL
        const urlParams = new URLSearchParams(window.location.search);
        const categoria = urlParams.get('categoria');

        if (categoria) {
            return categoria;
        }

        // Si no hay parámetro, determinar por nombre de página o usar bastones por defecto
        if (paginaActual.includes('producto_categoria')) {
            return 'bastones'; // Por defecto
        }

        return 'bastones';
    }

    categoriaFiltro = obtenerCategoriaActual();

    // // Función para crear una tarjeta de producto
    // function crearTarjetaProducto(producto) {
    //     const tarjeta = document.createElement('div');
    //     tarjeta.className = 'tarjeta-producto';
    //     tarjeta.setAttribute('data-id', producto.id);
    //     tarjeta.setAttribute('data-marca', producto.marca.toLowerCase());
    //     tarjeta.setAttribute('data-precio', producto.precio);
    //     tarjeta.setAttribute('data-color', producto.color || '');
    //     tarjeta.setAttribute('data-material', producto.material || '');

    //     // Determinar la imagen principal (primera imagen del array)
    //     const imagenPrincipal = producto.imagenes && producto.imagenes.length > 0 && producto.imagenes[0] !== ""
    //         ? producto.imagenes[0]
    //         : 'https://placehold.co/300x200/e5e5e5/999999?text=Sin+Imagen';

    //     // Formatear precio
    //     const precioFormateado = producto.precio === 0
    //         ? 'Gratuito'
    //         : `S/ ${producto.precio.toFixed(2)}`;

    //     tarjeta.innerHTML = `
    //         <div class="contenido-producto">
    //             <div class="imagen-producto">
    //                 <img src="${imagenPrincipal}" alt="${producto.nombre}" onerror="this.src='https://placehold.co/300x200/e5e5e5/999999?text=Sin+Imagen'">
    //             </div>
    //             <div class="marca-producto">${producto.marca}</div>
    //             <div class="nombre-producto">${producto.nombre}</div>
    //             <div class="precio-producto">${precioFormateado}</div>
    //             <div class="calificacion-producto">${producto.calificacion}</div>
    //         </div>
    //         <button class="boton-agregar-carrito boton-m">Agregar al carrito</button>
    //     `;

    //     return tarjeta;
    // }

    // Función para cargar productos desde el JSON
    async function cargarProductos() {
        try {
            console.log(`Cargando productos para categoría: "${categoriaFiltro}"`);

            const response = await fetch('../data/productos.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }

            const productos = await response.json();
            console.log(`Total de productos en JSON: ${productos.length}`);
            console.log('Productos cargados:', productos);

            // Filtrar productos por categoría
            const productosFiltrados = productos.filter(producto =>
                producto.id !== 0 && // Excluir el producto placeholder
                producto['categoria-producto'] === categoriaFiltro
            );

            console.log(`Productos filtrados para "${categoriaFiltro}": ${productosFiltrados.length}`);
            console.log('Productos filtrados:', productosFiltrados);

            const contenedorProductos = document.querySelector('.contenedor-productos');
            console.log('Contenedor de productos encontrado:', contenedorProductos);

            if (contenedorProductos) {
                // Limpiar productos existentes
                contenedorProductos.innerHTML = '';

                if (productosFiltrados.length === 0) {
                    // Mostrar mensaje cuando no hay productos
                    contenedorProductos.innerHTML = `
                        <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                            <p>No se encontraron productos para la categoría "${categoriaFiltro}".</p>
                            <p>Categorías disponibles: bastones, juegos-mesa, lentes</p>
                        </div>
                    `;
                } else {
                    // Guardar productos para la paginación
                    window.productosData = productosFiltrados;

                    // No generar tarjetas aquí - dejar que la paginación lo haga
                    console.log(`Productos guardados para paginación: ${productosFiltrados.length}`);
                }

                // Disparar evento para notificar que los productos están cargados
                window.dispatchEvent(new CustomEvent('productosCarrgados', {
                    detail: { productos: productosFiltrados, categoria: categoriaFiltro }
                }));

                console.log(`Cargados ${productosFiltrados.length} productos de la categoría "${categoriaFiltro}"`);
            } else {
                console.error('No se encontró el contenedor de productos');
            }

        } catch (error) {
            console.error('Error al cargar productos:', error);

            // Mostrar mensaje de error al usuario
            const contenedorProductos = document.querySelector('.contenedor-productos');
            if (contenedorProductos) {
                contenedorProductos.innerHTML = `
                    <div style="grid-column: 1 / -1; text-align: center; padding: 40px;">
                        <p>Error al cargar los productos. Por favor, recarga la página.</p>
                        <p>Detalle del error: ${error.message}</p>
                    </div>
                `;
            }
        }
    }

    // Función para establecer la categoría desde fuera
    window.establecerCategoriaProductos = function (categoria) {
        categoriaFiltro = categoria;
        actualizarTituloCategoria();
        cargarProductos();
    };

    // Función para actualizar el título de la categoría
    function actualizarTituloCategoria() {
        const tituloElemento = document.querySelector('.titulo-categoria h1');

        const titulos = {
            'bastones': 'BASTONES PARA PERSONAS CON DISCAPACIDAD VISUAL',
            'lentes': 'LENTES Y AYUDAS VISUALES',
            'juegos-mesa': 'JUEGOS DE MESA ACCESIBLES'
        };

        if (tituloElemento && titulos[categoriaFiltro]) {
            tituloElemento.textContent = titulos[categoriaFiltro];
        }

        // También actualizar el título de la página
        const titulosPagina = {
            'bastones': 'Bastones - VisuAll',
            'lentes': 'Lentes y Ayudas Visuales - VisuAll',
            'juegos-mesa': 'Juegos de Mesa - VisuAll'
        };

        if (titulosPagina[categoriaFiltro]) {
            document.title = titulosPagina[categoriaFiltro];
        }
    }

    // Función global para agregar al carrito (placeholder)
    // window.agregarAlCarrito = function (id) {
    //     console.log(`Producto ${id} agregado al carrito`);
    //     // Aquí puedes implementar la lógica real del carrito
    //     alert(`Producto agregado al carrito (ID: ${id})`);
    // };

    // Exponer funciones globalmente
    window.cargarProductos = cargarProductos;

    // Inicializar la página
    actualizarTituloCategoria();
    cargarProductos();
});
