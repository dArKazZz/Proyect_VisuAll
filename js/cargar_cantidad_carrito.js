$(function () {
    actualizarCantidadCarrito();
    function actualizarCantidadCarrito() {
        let total = 0;
        for (let i = 0; i < localStorage.length; i++) {
            const key = localStorage.key(i);
            if (Number(key)) total += parseInt(localStorage.getItem(key), 10);
        }
        $('#cantidad-carrito').text(total);
    }
})