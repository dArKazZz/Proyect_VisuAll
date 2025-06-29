$(function () {
    let user;

    // 1) Cargar usuario y estado inicial
    $.getJSON('/Proyect_VisuAll/data/usuario.json', function (data) {
        user = data[0];

        // Cargar correos
        $('#correo').val(user.correo).prop('disabled', true);
        $('#correo-respaldo').val(user.correoRespaldo).prop('disabled', true);
        // Deshabilitar botones
        $('.btn-guardar-correo').prop('disabled', true);

        // Deshabilitar contraseña
        $('#contraseñaO, #contraseñaN, #contraseñaNC')
            .prop('disabled', true);
        $('.btn-guardar-contraseña').prop('disabled', true);
    });

    // 2) Editar correo
    $('.btn-editar-correo').on('click', function () {
        $('#correo, #correo-respaldo').prop('disabled', false).first().focus();
        $('.btn-guardar-correo').prop('disabled', false);
        $(this).prop('disabled', true);
    });

    // 3) Guardar correo
    $('.btn-guardar-correo').on('click', function () {
        const nuevo = $('#correo').val().trim();
        const respaldo = $('#correo-respaldo').val().trim();
        const emailRX = /^\S+@\S+\.\S+$/;

        if (!emailRX.test(nuevo)) {
            return alert('Correo principal inválido');
        }
        if (respaldo && !emailRX.test(respaldo)) {
            return alert('Correo de respaldo inválido');
        }

        user.correo = nuevo;
        user.correoRespaldo = respaldo;

        // Volver a estado inicial
        $('#correo, #correo-respaldo').prop('disabled', true);
        $('.btn-editar-correo').prop('disabled', false);
        $('.btn-guardar-correo').prop('disabled', true);

        alert('Correos actualizados');
    });

    // 4) Editar contraseña (habilita todo)
    // Puedes enlazarlo a un botón editar, o directamente al focus:
    $('.btn-guardar-contraseña').closest('.seccion-contraseña-contenido')
        .prepend('<button class="btn-editar-contraseña">Editar contraseña</button>');

    $('.btn-editar-contraseña').on('click', function () {
        $('#contraseñaO, #contraseñaN, #contraseñaNC')
            .prop('disabled', false)
            .first().focus();
        $('.btn-guardar-contraseña').prop('disabled', false);
        $(this).prop('disabled', true);
    });

    // 5) Guardar contraseña
    $('.btn-guardar-contraseña').on('click', function () {
        const oldP = $('#contraseñaO').val();
        const newP = $('#contraseñaN').val();
        const conf = $('#contraseñaNC').val();

        if (oldP !== user.contraseña) {
            return alert('La contraseña actual no coincide');
        }
        if (!newP) {
            return alert('Ingresa la nueva contraseña');
        }
        if (newP !== conf) {
            return alert('Las contraseñas no coinciden');
        }

        user.contraseña = newP;
        // Limpia y deshabilita
        $('#contraseñaO, #contraseñaN, #contraseñaNC')
            .val('')
            .prop('disabled', true);
        $('.btn-guardar-contraseña').prop('disabled', true);
        $('.btn-editar-contraseña').prop('disabled', false);

        alert('Contraseña actualizada');
    });
});
