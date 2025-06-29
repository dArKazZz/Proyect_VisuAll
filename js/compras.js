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
const botones = document.querySelectorAll('.tipos_de_envio button');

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

/*
    FIN  OCULTAR DATOS DE PAGO
*/

