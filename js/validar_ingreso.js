document.addEventListener('DOMContentLoaded', () => {

    const formulario = document.getElementById('loginForm'); 
    const camposRequeridos = document.querySelectorAll('input[required]');
    const botonEnviar = formulario.querySelector('button[type=submit]');
    const dialogoExito = document.getElementById('success-dialog');
    const cajaDialogo = dialogoExito.querySelector('.dialog-box');
    const botonCerrar = document.getElementById('close-dialog');

    let animacionEnvio = null;

    function estanTodosLosCamposLlenos() {
        return Array.from(camposRequeridos).every(el => el.value.trim() !== '');
    }

    function formularioListo() {
        return estanTodosLosCamposLlenos(); 
    }

    function validarCampo(campo) {
        let siguiente = campo.nextElementSibling;
        if (siguiente && siguiente.classList.contains('error-msg')) {
            siguiente.remove();
        }
        if (!campo.value.trim()) {
            campo.style.borderColor = 'red';
            campo.insertAdjacentHTML('afterend',
                '<span class="error-msg" style="color:red">Este campo es obligatorio</span>'
            );
        } else {
            campo.style.borderColor = '';
        }
    }

    // --- ANIMACIONES CON GSAP ---
    function iniciarPulsoBoton() {
        if (!animacionEnvio) {
            animacionEnvio = gsap.fromTo(botonEnviar,
                { scale: 1, backgroundColor: '#e29310', color: '#000'},
                { scale: 1.1, backgroundColor: '#e29310', color: '#000',duration: 0.3, ease: 'power1.inOut', repeat: -1, yoyo: true }
            );
        }
    }

    function detenerPulsoBoton() {
        if (animacionEnvio) {
            animacionEnvio.kill();
            animacionEnvio = null;
            gsap.to(botonEnviar, {
                scale: 1,
                backgroundColor: '#F5A623',
                color: '#000',
                duration: 0.2
            });
        }
    }

    function alternarAnimacionEnvio() {
        if (formularioListo()) iniciarPulsoBoton();
        else detenerPulsoBoton();
    }

    // --- DIÁLOGO DE ÉXITO ---
    function mostrarDialogoExito() {
        dialogoExito.style.display = 'flex';
        gsap.fromTo(cajaDialogo,
            { scale: 0 },
            { scale: 1, duration: 0.8, ease: 'back.out(1.7)' }
        );
    }

    function ocultarDialogoExito(urlRedirigir) {
        gsap.to(cajaDialogo, {
            scale: 0,
            duration: 0.5,
            ease: 'back.in(1.7)',
            onComplete: () => {
                dialogoExito.style.display = 'none';
                if (urlRedirigir) window.location.href = urlRedirigir;
            }
        });
    }

    // --- MANEJADORES DE EVENTOS ---
    function manejadorCampo(event) {
        validarCampo(event.target);
        alternarAnimacionEnvio();
    }

    function manejarEnvioFormulario(event) {
        event.preventDefault();

        if (formularioListo()) {
            setTimeout(() => {
                mostrarDialogoExito();

                formulario.reset();
                camposRequeridos.forEach(c => c.style.borderColor = '');
                document.querySelectorAll('.error-msg').forEach(el => el.remove());
                alternarAnimacionEnvio();
            }, 500);
        } else {
            camposRequeridos.forEach(validarCampo);
            alert('Por favor, completa todos los campos requeridos para iniciar sesión.');
        }
    }

    function manejarCierreDialogo(event) {
        event.preventDefault();
        const destino = botonCerrar.getAttribute('data-href');
        ocultarDialogoExito(destino);
    }


    camposRequeridos.forEach(campo => {
        ['blur', 'change', 'input'].forEach(evt =>
            campo.addEventListener(evt, manejadorCampo)
        );
    });

    alternarAnimacionEnvio();

    formulario.addEventListener('submit', manejarEnvioFormulario);

    botonCerrar.addEventListener('click', manejarCierreDialogo);
});
