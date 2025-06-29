document.addEventListener('DOMContentLoaded', function () {
    let productosOriginales = [];
    let productosActuales = [];
    let filtrosActivos = {
        precio: [],
        marca: [],
        color: [],
        material: []
    };

    window.filtrosActivos = filtrosActivos;

    function obtenerCategoriaActual() {
        const urlParams = new URLSearchParams(window.location.search);
        const categoria = urlParams.get('categoria');
        return categoria || 'bastones';
    }

    async function cargarProductosParaFiltros() {
        try {
            const response = await fetch('../data/productos.json');
            const productos = await response.json();
            const categoriaActual = obtenerCategoriaActual();

            productosOriginales = productos.filter(producto =>
                producto.id !== 0 &&
                producto['categoria-producto'] === categoriaActual
            );

            productosActuales = [...productosOriginales];

            generarOpcionesFiltros();
            configurarEventListeners();
            actualizarContadorResultados();
            configurarProteccionContador();

        } catch (error) {
            console.error('Error al cargar productos para filtros:', error);
        }
    }

    function generarOpcionesFiltros() {
        generarFiltrosPrecio();
        generarFiltrosMarca();
        generarFiltrosColor();
        generarFiltrosMaterial();
    }

    function generarFiltrosPrecio() {
        const precios = productosOriginales.map(p => p.precio).filter(precio => precio > 0);
        const precioMin = Math.min(...precios);
        const precioMax = Math.max(...precios);
        const rangos = [];
        const paso = Math.ceil((precioMax - precioMin) / 6);

        for (let i = 0; i < 6; i++) {
            const inicio = precioMin + (i * paso);
            const fin = i === 5 ? precioMax : precioMin + ((i + 1) * paso);

            if (inicio <= precioMax) {
                rangos.push({
                    etiqueta: i === 5 ? `S/ ${inicio} en adelante` : `S/ ${inicio} - S/ ${fin}`,
                    min: inicio,
                    max: i === 5 ? Infinity : fin
                });
            }
        }

        const contenedorPrecioDesktop = document.querySelector('.seccion-filtro .titulo-seccion-filtro');
        if (contenedorPrecioDesktop && contenedorPrecioDesktop.textContent.trim() === 'Precio') {
            const opcionesContainer = contenedorPrecioDesktop.parentElement.nextElementSibling;
            if (opcionesContainer && opcionesContainer.classList.contains('opciones-filtro')) {
                opcionesContainer.innerHTML = '';
                rangos.forEach((rango, index) => {
                    const opcionDiv = document.createElement('div');
                    opcionDiv.className = 'opcion-filtro';
                    opcionDiv.innerHTML = `
                        <input type="checkbox" class="checkbox-filtro" data-filtro="precio" data-min="${rango.min}" data-max="${rango.max}">
                        <span class="etiqueta-filtro">${rango.etiqueta}</span>
                    `;
                    opcionesContainer.appendChild(opcionDiv);
                });
            }
        }

        const selectPrecioMobile = document.getElementById('precio-filtro');
        if (selectPrecioMobile) {
            selectPrecioMobile.innerHTML = '<option value="">Precio</option>';
            rangos.forEach((rango, index) => {
                const option = document.createElement('option');
                option.value = `${rango.min}-${rango.max}`;
                option.textContent = rango.etiqueta;
                selectPrecioMobile.appendChild(option);
            });
        }
    }

    function generarFiltrosMarca() {
        const marcas = [...new Set(productosOriginales.map(p => p.marca).filter(marca => marca && marca.trim() !== ''))];
        marcas.sort();

        const titulosMarca = document.querySelectorAll('.titulo-seccion-filtro');
        let contenedorMarcaDesktop = null;

        titulosMarca.forEach(titulo => {
            if (titulo.textContent.trim() === 'Marca') {
                contenedorMarcaDesktop = titulo;
            }
        });

        if (contenedorMarcaDesktop) {
            const opcionesContainer = contenedorMarcaDesktop.parentElement.nextElementSibling;
            if (opcionesContainer && opcionesContainer.classList.contains('opciones-filtro')) {
                opcionesContainer.innerHTML = '';
                marcas.forEach(marca => {
                    const opcionDiv = document.createElement('div');
                    opcionDiv.className = 'opcion-filtro';
                    opcionDiv.innerHTML = `
                        <input type="checkbox" class="checkbox-filtro" data-filtro="marca" data-valor="${marca}">
                        <span class="etiqueta-filtro">${marca}</span>
                    `;
                    opcionesContainer.appendChild(opcionDiv);
                });
            }
        }

        const selectMarcaMobile = document.getElementById('marca-filtro');
        if (selectMarcaMobile) {
            selectMarcaMobile.innerHTML = '<option value="">Marca</option>';
            marcas.forEach(marca => {
                const option = document.createElement('option');
                option.value = marca;
                option.textContent = marca;
                selectMarcaMobile.appendChild(option);
            });
        }
    }

    function generarFiltrosColor() {
        const colores = [...new Set(productosOriginales.map(p => p.color).filter(color => color && color.trim() !== ''))];
        colores.sort();

        if (colores.length === 0) return;

        const titulosColor = document.querySelectorAll('.titulo-seccion-filtro');
        let contenedorColorDesktop = null;

        titulosColor.forEach(titulo => {
            if (titulo.textContent.trim() === 'Color') {
                contenedorColorDesktop = titulo;
            }
        });

        if (contenedorColorDesktop) {
            const opcionesContainer = contenedorColorDesktop.parentElement.nextElementSibling;
            if (opcionesContainer && opcionesContainer.classList.contains('opciones-filtro')) {
                opcionesContainer.innerHTML = '';
                colores.forEach(color => {
                    const opcionDiv = document.createElement('div');
                    opcionDiv.className = 'opcion-filtro';
                    opcionDiv.innerHTML = `
                        <input type="checkbox" class="checkbox-filtro" data-filtro="color" data-valor="${color}">
                        <span class="etiqueta-filtro">${color}</span>
                    `;
                    opcionesContainer.appendChild(opcionDiv);
                });
            }
        }

        const selectColorMobile = document.getElementById('color-filtro');
        if (selectColorMobile) {
            selectColorMobile.innerHTML = '<option value="">Color</option>';
            colores.forEach(color => {
                const option = document.createElement('option');
                option.value = color;
                option.textContent = color;
                selectColorMobile.appendChild(option);
            });
        }
    }

    function generarFiltrosMaterial() {
        const materiales = [...new Set(productosOriginales.map(p => p.material).filter(material => material && material.trim() !== ''))];
        materiales.sort();

        if (materiales.length === 0) return;

        const titulosMaterial = document.querySelectorAll('.titulo-seccion-filtro');
        let contenedorMaterialDesktop = null;

        titulosMaterial.forEach(titulo => {
            if (titulo.textContent.trim() === 'Material') {
                contenedorMaterialDesktop = titulo;
            }
        });

        if (contenedorMaterialDesktop) {
            const opcionesContainer = contenedorMaterialDesktop.parentElement.nextElementSibling;
            if (opcionesContainer && opcionesContainer.classList.contains('opciones-filtro')) {
                opcionesContainer.innerHTML = '';
                materiales.forEach(material => {
                    const opcionDiv = document.createElement('div');
                    opcionDiv.className = 'opcion-filtro';
                    opcionDiv.innerHTML = `
                        <input type="checkbox" class="checkbox-filtro" data-filtro="material" data-valor="${material}">
                        <span class="etiqueta-filtro">${material}</span>
                    `;
                    opcionesContainer.appendChild(opcionDiv);
                });
            }
        }

        const selectMaterialMobile = document.getElementById('material-filtro');
        if (selectMaterialMobile) {
            selectMaterialMobile.innerHTML = '<option value="">Material</option>';
            materiales.forEach(material => {
                const option = document.createElement('option');
                option.value = material;
                option.textContent = material;
                selectMaterialMobile.appendChild(option);
            });
        }
    }

    function configurarEventListeners() {
        document.addEventListener('change', function (e) {
            if (e.target.classList.contains('checkbox-filtro')) {
                manejarCambioFiltroDesktop(e.target);
            }
        });

        const filtrosMobile = document.querySelectorAll('.filtro-mobile');
        filtrosMobile.forEach(filtro => {
            filtro.addEventListener('change', manejarCambioFiltroMobile);
        });

        window.addEventListener('resize', sincronizarFiltrosResponsivo);
        setTimeout(sincronizarFiltrosResponsivo, 100);
    }

    function sincronizarFiltrosResponsivo() {
        sincronizarDesktopAMobile();
        sincronizarMobileADesktop();
    }

    function sincronizarDesktopAMobile() {
        if (window.sincronizandoFiltros) return;
        window.sincronizandoFiltros = true;

        try {
            const selectMarca = document.getElementById('marca-filtro');
            if (selectMarca && filtrosActivos.marca.length > 0) {
                const nuevoValor = filtrosActivos.marca[0] || '';
                if (selectMarca.value !== nuevoValor) {
                    selectMarca.value = nuevoValor;
                }
            } else if (selectMarca && filtrosActivos.marca.length === 0) {
                selectMarca.value = '';
            }

            const selectColor = document.getElementById('color-filtro');
            if (selectColor && filtrosActivos.color.length > 0) {
                const nuevoValor = filtrosActivos.color[0] || '';
                if (selectColor.value !== nuevoValor) {
                    selectColor.value = nuevoValor;
                }
            } else if (selectColor && filtrosActivos.color.length === 0) {
                selectColor.value = '';
            }

            const selectMaterial = document.getElementById('material-filtro');
            if (selectMaterial && filtrosActivos.material.length > 0) {
                const nuevoValor = filtrosActivos.material[0] || '';
                if (selectMaterial.value !== nuevoValor) {
                    selectMaterial.value = nuevoValor;
                }
            } else if (selectMaterial && filtrosActivos.material.length === 0) {
                selectMaterial.value = '';
            }

            const selectPrecio = document.getElementById('precio-filtro');
            if (selectPrecio && filtrosActivos.precio.length > 0) {
                const primerRango = filtrosActivos.precio[0];
                const valorBuscado = `${primerRango.min}-${primerRango.max}`;
                if (selectPrecio.value !== valorBuscado) {
                    selectPrecio.value = valorBuscado;
                }
            } else if (selectPrecio && filtrosActivos.precio.length === 0) {
                selectPrecio.value = '';
            }
        } finally {
            window.sincronizandoFiltros = false;
        }
    }

    function sincronizarMobileADesktop() {
        if (window.sincronizandoFiltros) return;
        window.sincronizandoFiltros = true;

        try {
            document.querySelectorAll('.checkbox-filtro').forEach(checkbox => {
                checkbox.checked = false;
            });

            filtrosActivos = {
                precio: [],
                marca: [],
                color: [],
                material: []
            };

            const selectMarca = document.getElementById('marca-filtro');
            if (selectMarca && selectMarca.value) {
                const checkboxMarca = document.querySelector(`input[data-filtro="marca"][data-valor="${selectMarca.value}"]`);
                if (checkboxMarca) {
                    checkboxMarca.checked = true;
                    filtrosActivos.marca.push(selectMarca.value);
                }
            }

            const selectColor = document.getElementById('color-filtro');
            if (selectColor && selectColor.value) {
                const checkboxColor = document.querySelector(`input[data-filtro="color"][data-valor="${selectColor.value}"]`);
                if (checkboxColor) {
                    checkboxColor.checked = true;
                    filtrosActivos.color.push(selectColor.value);
                }
            }

            const selectMaterial = document.getElementById('material-filtro');
            if (selectMaterial && selectMaterial.value) {
                const checkboxMaterial = document.querySelector(`input[data-filtro="material"][data-valor="${selectMaterial.value}"]`);
                if (checkboxMaterial) {
                    checkboxMaterial.checked = true;
                    filtrosActivos.material.push(selectMaterial.value);
                }
            }

            const selectPrecio = document.getElementById('precio-filtro');
            if (selectPrecio && selectPrecio.value) {
                const [min, max] = selectPrecio.value.split('-').map(parseFloat);
                const checkboxPrecio = document.querySelector(`input[data-filtro="precio"][data-min="${min}"][data-max="${max}"]`);
                if (checkboxPrecio) {
                    checkboxPrecio.checked = true;
                    filtrosActivos.precio.push({ min, max });
                }
            }
        } finally {
            window.sincronizandoFiltros = false;
        }
    }

    function manejarCambioFiltroDesktop(checkbox) {
        if (window.sincronizandoFiltros) return;

        const tipoFiltro = checkbox.getAttribute('data-filtro');
        const valor = checkbox.getAttribute('data-valor');
        const min = checkbox.getAttribute('data-min');
        const max = checkbox.getAttribute('data-max');

        if (checkbox.checked) {
            if (tipoFiltro === 'precio') {
                filtrosActivos.precio.push({ min: parseFloat(min), max: parseFloat(max) });
            } else {
                filtrosActivos[tipoFiltro].push(valor);
            }
        } else {
            if (tipoFiltro === 'precio') {
                filtrosActivos.precio = filtrosActivos.precio.filter(p =>
                    !(p.min === parseFloat(min) && p.max === parseFloat(max))
                );
            } else {
                filtrosActivos[tipoFiltro] = filtrosActivos[tipoFiltro].filter(v => v !== valor);
            }
        }

        sincronizarDesktopAMobile();
        aplicarFiltros();

        setTimeout(() => {
            actualizarContadorResultados();
        }, 10);
        setTimeout(() => {
            actualizarContadorResultados();
        }, 100);
    }

    function manejarCambioFiltroMobile(e) {
        if (window.sincronizandoFiltros) return;

        const filtro = e.target;
        const tipoFiltro = filtro.id.replace('-filtro', '');
        const valor = filtro.value;

        if (tipoFiltro === 'precio') {
            filtrosActivos.precio = [];
            if (valor) {
                const [min, max] = valor.split('-').map(parseFloat);
                filtrosActivos.precio.push({ min, max });
            }
        } else {
            filtrosActivos[tipoFiltro] = valor ? [valor] : [];
        }

        sincronizarMobileADesktop();
        aplicarFiltros();

        setTimeout(() => {
            actualizarContadorResultados();
        }, 10);
        setTimeout(() => {
            actualizarContadorResultados();
        }, 100);
    }

    function aplicarFiltros() {
        window.filtrosActivos = filtrosActivos;
        let productosFiltrados = [...productosOriginales];

        if (filtrosActivos.precio.length > 0) {
            productosFiltrados = productosFiltrados.filter(producto => {
                return filtrosActivos.precio.some(rango =>
                    producto.precio >= rango.min && producto.precio <= rango.max
                );
            });
        }

        if (filtrosActivos.marca.length > 0) {
            productosFiltrados = productosFiltrados.filter(producto =>
                filtrosActivos.marca.includes(producto.marca)
            );
        }

        if (filtrosActivos.color.length > 0) {
            productosFiltrados = productosFiltrados.filter(producto =>
                filtrosActivos.color.includes(producto.color)
            );
        }

        if (filtrosActivos.material.length > 0) {
            productosFiltrados = productosFiltrados.filter(producto =>
                filtrosActivos.material.includes(producto.material)
            );
        }

        productosActuales = productosFiltrados;
        mostrarProductosFiltrados();
    }

    function mostrarProductosFiltrados() {
        if (window.paginacionProductos) {
            window.paginacionProductos.actualizarConFiltros(productosActuales);
            setTimeout(() => {
                actualizarContadorResultados();
            }, 100);
        } else {
            mostrarProductosFiltradosLegacy();
            actualizarContadorResultados();
        }
    }

    function mostrarProductosFiltradosLegacy() {
        const contenedorProductos = document.querySelector('.contenedor-productos');
        if (!contenedorProductos) return;

        const todasLasTarjetas = contenedorProductos.querySelectorAll('.tarjeta-producto');
        todasLasTarjetas.forEach(tarjeta => {
            tarjeta.style.display = 'none';
        });

        productosActuales.forEach(producto => {
            const tarjeta = contenedorProductos.querySelector(`[data-id="${producto.id}"]`);
            if (tarjeta) {
                tarjeta.style.display = 'block';
            }
        });

        if (window.actualizarContadorResultados) {
            window.actualizarContadorResultados();
        }
    }

    function actualizarContadorResultados() {
        const contadorElement = document.getElementById('total-productos');

        if (contadorElement) {
            let totalMostrar;

            if (window.paginacionProductos && window.paginacionProductos.totalProductos !== undefined) {
                totalMostrar = window.paginacionProductos.totalProductos;
            } else {
                totalMostrar = productosActuales.length;
            }

            contadorElement.textContent = totalMostrar;
        }
    }

    function protegerContadorFiltros() {
        const contadorElement = document.getElementById('total-productos');
        if (contadorElement) {
            let totalCorrect;

            if (window.paginacionProductos && window.paginacionProductos.totalProductos !== undefined) {
                totalCorrect = window.paginacionProductos.totalProductos;
            } else {
                totalCorrect = productosActuales.length;
            }

            if (contadorElement.textContent != totalCorrect.toString()) {
                contadorElement.textContent = totalCorrect;
            }
        }
    }

    function configurarProteccionContador() {
        setInterval(protegerContadorFiltros, 200);

        if (typeof MutationObserver !== 'undefined') {
            const contadorElement = document.getElementById('total-productos');
            if (contadorElement) {
                const observer = new MutationObserver(function (mutations) {
                    mutations.forEach(function (mutation) {
                        if (mutation.type === 'childList' || mutation.type === 'characterData') {
                            setTimeout(protegerContadorFiltros, 10);
                        }
                    });
                });

                observer.observe(contadorElement, {
                    childList: true,
                    subtree: true,
                    characterData: true
                });
            }
        }
    }

    function reiniciarFiltros() {
        filtrosActivos = {
            precio: [],
            marca: [],
            color: [],
            material: []
        };

        document.querySelectorAll('.checkbox-filtro').forEach(checkbox => {
            checkbox.checked = false;
        });

        document.querySelectorAll('.filtro-mobile').forEach(select => {
            select.value = '';
        });

        sincronizarFiltrosResponsivo();
        productosActuales = [...productosOriginales];
        mostrarProductosFiltrados();
    }

    function configurarColapseFiltros() {
        const encabezadosFiltros = document.querySelectorAll('.encabezado-seccion-filtro');

        encabezadosFiltros.forEach((encabezado, index) => {
            const nuevoEncabezado = encabezado.cloneNode(true);
            encabezado.parentNode.replaceChild(nuevoEncabezado, encabezado);

            const seccionFiltro = nuevoEncabezado.closest('.seccion-filtro');

            if (window.innerWidth >= 1025) {
                seccionFiltro.classList.remove('expandido');
                const opcionesFiltro = seccionFiltro.querySelector('.opciones-filtro');
                const iconoColapsar = nuevoEncabezado.querySelector('.icono-colapsar');

                if (opcionesFiltro) {
                    opcionesFiltro.style.maxHeight = '0';
                    opcionesFiltro.style.opacity = '0';
                }
                if (iconoColapsar) {
                    iconoColapsar.style.transform = 'rotate(-90deg)';
                }
            }

            nuevoEncabezado.addEventListener('click', function (e) {
                e.preventDefault();
                e.stopPropagation();

                const seccionFiltro = this.closest('.seccion-filtro');
                const opcionesFiltro = seccionFiltro.querySelector('.opciones-filtro');
                const iconoColapsar = this.querySelector('.icono-colapsar');

                if (window.innerWidth >= 1025) {
                    seccionFiltro.classList.toggle('expandido');

                    if (seccionFiltro.classList.contains('expandido')) {
                        opcionesFiltro.style.maxHeight = '1000px';
                        opcionesFiltro.style.opacity = '1';
                        iconoColapsar.style.transform = 'rotate(0deg)';
                    } else {
                        opcionesFiltro.style.maxHeight = '0';
                        opcionesFiltro.style.opacity = '0';
                        iconoColapsar.style.transform = 'rotate(-90deg)';
                    }
                } else {
                    seccionFiltro.classList.toggle('collapsed');

                    if (seccionFiltro.classList.contains('collapsed')) {
                        opcionesFiltro.style.maxHeight = '0';
                        opcionesFiltro.style.opacity = '0';
                        iconoColapsar.style.transform = 'rotate(-90deg)';
                    } else {
                        opcionesFiltro.style.maxHeight = '1000px';
                        opcionesFiltro.style.opacity = '1';
                        iconoColapsar.style.transform = 'rotate(0deg)';
                    }
                }
            });

            nuevoEncabezado.style.cursor = 'pointer';
        });
    }

    window.reiniciarFiltrosProductos = reiniciarFiltros;
    window.cargarProductosParaFiltros = cargarProductosParaFiltros;

    window.addEventListener('productosCarrgados', function (event) {
        setTimeout(() => {
            cargarProductosParaFiltros();
        }, 100);
    });

    function inicializarFiltrosCuandoEsteListos() {
        const productosEnDOM = document.querySelectorAll('.tarjeta-producto').length;

        if (productosEnDOM > 0) {
            cargarProductosParaFiltros();
            setTimeout(configurarColapseFiltros, 100);
        } else {
            setTimeout(inicializarFiltrosCuandoEsteListos, 500);
        }
    }

    setTimeout(inicializarFiltrosCuandoEsteListos, 2000);

    window.addEventListener('resize', () => {
        clearTimeout(window.resizeTimeout);
        window.resizeTimeout = setTimeout(() => {
            configurarColapseFiltros();
        }, 300);
    });
});
