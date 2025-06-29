/*
    INICIO - OCULTAR DATOS DE DELIVERY
*/
const recogerBtn = document.querySelector('.recoger_btn');
const envioBtn = document.querySelector('.envio_btn');
const envioOpciones = document.querySelector('.envio_opciones');

function ocultarEnvioOpciones() {
    envioOpciones.style.display = 'none'; //hace que el elemento desaparezca 
}

function mostrarEnvioOpciones() {
    envioOpciones.style.display = 'flex'; //lo hace visible
}

//Añadir "escuchadores de eventos" a los botones
recogerBtn.addEventListener('click', ocultarEnvioOpciones);
envioBtn.addEventListener('click', mostrarEnvioOpciones);

// Diseño al momento de seleccionar
//======================================================
const botones = document.querySelectorAll('.tipos_de_envio button, .tipos_de_pago_z button');

botones.forEach((btn) => {
    btn.addEventListener('click', () => {
        // Quitar la clase activa de todos los botones
        botones.forEach((b) => b.classList.remove('activo'));

        // Agregar la clase activa solo al que se hizo clic
        btn.classList.add('activo');
    });
});

/*
    FIN OCULTAR DATOS DE DELIVERY
*/

/*
    INICIO OCULTAR DATOS DE PAGO
*/
document.addEventListener('DOMContentLoaded', function () {

    // 1. Obtener referencias a los elementos HTML
    //    Usamos 'const' porque estas referencias no cambiarán.
    const tarjetaBtn = document.querySelector('.tarjeta_btn');
    const yapePlinBtn = document.querySelector('.yape_plin_btn');
    const applePayBtn = document.querySelector('.apple_pay_btn');
    const datosTarjeta = document.querySelector('.datos_tarjeta');

    function mostrarDatosTarjeta() {
        datosTarjeta.style.display = 'block'; // O 'flex' si usas flexbox
    }

    function ocultarDatosTarjeta() {
        datosTarjeta.style.display = 'none';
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

    if (tarjetaBtn && datosTarjeta) {
        mostrarDatosTarjeta();
    }
});
/*
    FIN  OCULTAR DATOS DE PAGO
*/

