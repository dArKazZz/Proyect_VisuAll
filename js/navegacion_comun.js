// Script común para navegación
document.addEventListener('DOMContentLoaded', function () {
    // Detectar la profundidad de la carpeta basándose en la ruta actual
    const pathDepth = window.location.pathname.split('/').filter(part => part !== '').length;
    const isInSubfolder = pathDepth > 1 && window.location.pathname.includes('/pages/');
    const isInSubSubfolder = window.location.pathname.includes('/productos/') || window.location.pathname.includes('/extras/');

    let carritoPath = 'carrito.html';
    let homePath = 'home.html';

    // Ajustar rutas según la profundidad
    if (isInSubSubfolder) {
        carritoPath = '../carrito.html';
        homePath = '../home.html';
    }

    // Configurar botón del carrito
    const botonCarrito = document.getElementById('boton-carrito');
    if (botonCarrito) {
        botonCarrito.addEventListener('click', function () {
            window.location.href = carritoPath;
        });
    }

    // Función universal para manejar el botón atrás
    function manejarBotonAtras() {
        if (window.history.length > 1) {
            window.history.back();
        } else {
            window.location.href = homePath;
        }
    }

    // Configurar todos los botones atrás posibles con selectores más específicos
    const selectoresBotonesAtras = [
        '.boton-retroceso',
        '.btn-atras', 
        '.boton-atras',
        'button[onclick*="history.back"]',
        'button[onclick*="home.html"]',
        'a[onclick*="history.back"]',
        'a[onclick*="home.html"]'
    ];
    
    selectoresBotonesAtras.forEach(selector => {
        const botones = document.querySelectorAll(selector);
        botones.forEach(boton => {
            // Remover cualquier onclick existente
            boton.removeAttribute('onclick');
            
            // Remover listeners previos si existen
            boton.replaceWith(boton.cloneNode(true));
            
            // Obtener el botón actualizado después del clonado
            const botonActualizado = document.querySelector(selector);
            if (botonActualizado) {
                botonActualizado.addEventListener('click', function(e) {
                    e.preventDefault();
                    manejarBotonAtras();
                });
            }
        });
    });

    // También manejar cualquier elemento que contenga texto "Atrás" o "←"
    const posiblesBotonesAtras = document.querySelectorAll('button, a');
    posiblesBotonesAtras.forEach(elemento => {
        const texto = elemento.textContent.trim();
        if ((texto.includes('Atrás') || texto.includes('←') || texto.includes('Volver')) && 
            !elemento.hasAttribute('data-navigation-configured')) {
            
            // Remover onclick si existe
            elemento.removeAttribute('onclick');
            
            elemento.addEventListener('click', function(e) {
                e.preventDefault();
                manejarBotonAtras();
            });
            elemento.setAttribute('data-navigation-configured', 'true');
        }
    });
});
