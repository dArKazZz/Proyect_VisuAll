// Script común para navegación
document.addEventListener('DOMContentLoaded', function() {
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
        botonCarrito.addEventListener('click', function() {
            window.location.href = carritoPath;
        });
    }

    // Configurar botón atrás
    const botonRetroceso = document.querySelector('.boton-retroceso');
    if (botonRetroceso) {
        botonRetroceso.addEventListener('click', function() {
            if (window.history.length > 1) {
                window.history.back();
            } else {
                window.location.href = homePath;
            }
        });
    }
});
