/*
    INICIO - LÓGICA GENERAL DE BOTONES Y SELECCIONES (Delivery y Pago)
*/
const recogerBtn = document.querySelector('.recoger_btn');
const envioBtn = document.querySelector('.envio_btn');
const envioOpciones = document.querySelector('.envio_opciones');

function ocultarEnvioOpciones() {
    if (envioOpciones) {
        envioOpciones.style.display = 'none'; // Hace que el elemento desaparezca
    }
}

function mostrarEnvioOpciones() {
    if (envioOpciones) {
        envioOpciones.style.display = 'flex'; // Lo hace visible
    }
}

// Añadir "escuchadores de eventos" a los botones de envío
if (recogerBtn) {
    recogerBtn.addEventListener('click', ocultarEnvioOpciones);
}
if (envioBtn) {
    envioBtn.addEventListener('click', mostrarEnvioOpciones);
}

// Diseño al momento de seleccionar (botones de envío y pago)
const botones = document.querySelectorAll('.tipos_de_envio button, .tipos_de_pago_z button');

botones.forEach((btn) => {
    btn.addEventListener('click', () => {
        // Quitar la clase 'activo' de todos los botones en el mismo grupo (para evitar conflictos)
        const parentDiv = btn.closest('.tipos_de_envio') || btn.closest('.tipos_de_pago_z');
        if (parentDiv) {
            parentDiv.querySelectorAll('button').forEach((b) => b.classList.remove('activo'));
        }

        // Agregar la clase 'activo' solo al que se hizo clic
        btn.classList.add('activo');
    });
});

/*
    FIN - LÓGICA GENERAL DE BOTONES Y SELECCIONES
*/


/*
    INICIO - FUNCIONALIDADES QUE REQUIEREN DOMContentLoaded
    Se agrupan todas las lógicas que necesitan que el DOM esté completamente cargado.
*/
document.addEventListener('DOMContentLoaded', function () {

    /*
        LÓGICA OCULTAR/MOSTRAR DATOS DE PAGO (Tarjeta, Yape/Plin, Apple Pay)
    */
    const tarjetaBtn = document.querySelector('.tarjeta_btn');
    const yapePlinBtn = document.querySelector('.yape_plin_btn');
    const applePayBtn = document.querySelector('.apple_pay_btn');
    const datosTarjeta = document.querySelector('.datos_tarjeta');

    function mostrarDatosTarjeta() {
        if (datosTarjeta) {
            datosTarjeta.style.display = 'block'; // O 'flex' si usas flexbox
        }
    }

    function ocultarDatosTarjeta() {
        if (datosTarjeta) {
            datosTarjeta.style.display = 'none';
        }
    }

    if (tarjetaBtn) { // Verificamos que el botón exista antes de añadir el evento
        tarjetaBtn.addEventListener('click', mostrarDatosTarjeta);
    }

    if (yapePlinBtn) {
        yapePlinBtn.addEventListener('click', ocultarDatosTarjeta);
    }

    if (applePayBtn) {
        applePayBtn.addEventListener('click', ocultarDatosTarjeta);
    }

    // Asegurarse de que los datos de la tarjeta se muestren por defecto si el botón de tarjeta está activo o seleccionado.
    // Esto es un ajuste inicial.
    if (tarjetaBtn && datosTarjeta && tarjetaBtn.classList.contains('activo')) {
        mostrarDatosTarjeta();
    } else if (datosTarjeta) { // Si el botón de tarjeta no está activo, ocúltalo por defecto
        ocultarDatosTarjeta();
    }


    /*
        LÓGICA PARA MOSTRAR EL RESUMEN DE COMPRA DESDE LOCALSTORAGE
        Solo se mostrarán los totales (Subtotal, Envío, IGV, Total).
    */
    // 1. Obtener el resumen de pago guardado en localStorage
    const resumenPagoRaw = localStorage.getItem('resumenPago');

    // 2. Obtener referencias a los elementos HTML donde se mostrará la información de totales
    const subtotalElement = document.getElementById('subtotal-valor');
    const envioElement = document.getElementById('envio-valor');
    const igvElement = document.getElementById('igv-valor');
    const totalElement = document.getElementById('total-valor');

    // 3. Verificar si hay un resumen de pago en localStorage
    if (resumenPagoRaw) {
        try {
            // Parsear el JSON guardado de nuevo a un objeto JavaScript
            const resumenPago = JSON.parse(resumenPagoRaw);

            // 4. Mostrar los totales (subtotal, envío, IGV, total)
            if (subtotalElement) subtotalElement.textContent = `S/. ${resumenPago.subtotal.toFixed(2)}`;
            if (envioElement) envioElement.textContent = `S/. ${resumenPago.envio.toFixed(2)}`;
            if (igvElement) igvElement.textContent = `S/. ${resumenPago.igv.toFixed(2)}`;
            if (totalElement) totalElement.textContent = `S/. ${resumenPago.total.toFixed(2)}`;

        } catch (error) {
            console.error('Error al cargar o parsear el resumen de pago:', error);
        }
    } else {
        // Si no hay resumen de pago en localStorage, mostrar 0.00
        if (subtotalElement) subtotalElement.textContent = 'S/. 0.00';
        if (envioElement) envioElement.textContent = 'S/. 0.00';
        if (igvElement) igvElement.textContent = 'S/. 0.00';
        if (totalElement) totalElement.textContent = 'S/. 0.00';
        console.log('No se encontró un resumen de compra en localStorage.');
    }


    /*
        NUEVA LÓGICA: Botón "Realizar compra" y Modal de agradecimiento
    */
    const realizarPedidoBtn = document.querySelector('.realizar_pedido');
    const nombresInput = document.getElementById('nombres_compra');
    const apellidosInput = document.getElementById('apellidos_compra');

    // Referencias a los elementos de la modal
    const modalAgradecimiento = document.getElementById('modalAgradecimiento');
    const modalTitulo = document.getElementById('modalTitulo');
    const modalMensaje = document.getElementById('modalMensaje');
    const modalBotonAceptar = document.getElementById('modalBotonAceptar');

    if (realizarPedidoBtn && nombresInput && apellidosInput && modalAgradecimiento && modalTitulo && modalMensaje && modalBotonAceptar) {
        realizarPedidoBtn.addEventListener('click', function () {
            const nombres = nombresInput.value.trim();
            const apellidos = apellidosInput.value.trim();

            if (nombres === '' || apellidos === '') {
                alert('Por favor, ingresa tu nombre y apellido para completar la compra.');
                return; // Detener la ejecución si faltan datos
            }

            descargar();

            // 1. Borrar productos del localStorage
            // Borrar el carrito principal
            localStorage.removeItem('carrito');
            localStorage.removeItem('resumenPago');
            // Borrar el resumen de pago

            // localStorage.removeItem('resumenPago');

            // Borrar todos los ítems individuales del carrito (si se guardan por ID numérico)
            let keysToRemove = [];
            for (let i = 0; i < localStorage.length; i++) {
                const key = localStorage.key(i);
                // Si la clave es un número (lo que indica un ID de producto)
                // y no es 'resumenPago' (que ya se borró explícitamente) o 'carrito'
                if (!isNaN(parseInt(key)) && isFinite(key) && key !== 'resumenPago' && key !== 'carrito') {
                    keysToRemove.push(key);
                }
            }
            keysToRemove.forEach(key => localStorage.removeItem(key));

            // 2. Mostrar mensaje de agradecimiento en la modal
            modalTitulo.textContent = `¡Muchas gracias por tu compra, ${nombres} ${apellidos}!`;
            modalMensaje.innerHTML = `Tu pedido ha sido procesado con éxito y en breve recibirás una confirmación en tu correo electrónico.<br>Esperamos verte de nuevo pronto en VisuAll.`;

            gsap.fromTo(modalAgradecimiento,
                { scale: 1.8 },
                {
                    scale: 1.1, duration: 0.3, repeat: 0, ease: "back.out(1.2)",
                    oncComplete: () => {
                        modalAgradecimiento.classList.add('activo'); // Mostrar la modal
                    }
                }
            );


            // Opcional: Desactivar el botón para evitar múltiples clics
            realizarPedidoBtn.disabled = true;

            // Opcional: Actualizar el contador del carrito en el header a 0
            // Esta función se puede llamar si está definida globalmente
            if (typeof actualizarCantidadCarrito === 'function') {
                actualizarCantidadCarrito(); // Llama a la función global para actualizar el contador
            } else {
                const cantidadCarritoElement = document.getElementById('cantidad-carrito');
                if (cantidadCarritoElement) {
                    cantidadCarritoElement.textContent = '0';
                }
            }
        });

        // Manejar el clic en el botón "Aceptar" de la modal
        modalBotonAceptar.addEventListener('click', function () {

            modalAgradecimiento.classList.remove('activo'); // Ocultar la modal
            window.location.href = 'home.html'; // Redirigir al home

        });

    } else {
        console.warn('Uno o más elementos HTML necesarios para la función "Realizar compra" o la modal no se encontraron.');
    }










    function descargar() {
        const resumen = JSON.parse(localStorage.getItem('resumenPago'));

        let detalleProductos = "";

        // Iterar sobre el array de productos
        if (resumen.productos && resumen.productos.length > 0) {
            resumen.productos.forEach(function (prod, i) {
                detalleProductos += `Producto ${i + 1}:\n`;
                detalleProductos += `Nombre: ${prod.nombre}\n`;
                detalleProductos += `Marca: ${prod.marca}\n`;
                detalleProductos += `Cantidad: ${prod.cantidad}\n`;
                detalleProductos += `Precio: S/${prod.precio.toFixed(2)}\n`;
                detalleProductos += `--------------------------------------\n`;
            });
        }

        // Construir el texto final
        var texto = `
==========================================================
====================== RESUMEN PAGO ======================
==========================================================

Fecha: ${resumen.fecha}

==========================================================
=========== Detalle de compra ===========

${detalleProductos}

==========================================================
=========== Detalle de pago ===========

Subtotal: S/${(resumen.subtotal || 0).toFixed(2)}
IGV (18%): S/${(resumen.igv || 0).toFixed(2)}
Envío: S/${(resumen.envio || 0).toFixed(2)}
Total: S/${(resumen.total || 0).toFixed(2)}






Esperamos que vuelvas
VisuALL S.A.C. ® 2025 

==========================================================
`;

        // Crear blob y enlace de descarga
        var blob = new Blob([texto], { type: "text/plain;charset=utf-8" });
        var url = URL.createObjectURL(blob);
        var link = document.createElement("a");
        link.href = url;
        link.download = "reporte_pago.txt";
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);
        URL.revokeObjectURL(url);
    }

});
/*
    FIN - FUNCIONALIDADES QUE REQUIEREN DOMContentLoaded
*/