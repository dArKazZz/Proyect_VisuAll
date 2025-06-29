// cargar_detalle_producto.js
$(function () {
    // 1) Leer id de parámetro URL (?id=) o usar el data-id por defecto
    const params = new URLSearchParams(window.location.search);
    let id = parseInt(params.get('id'), 10);
    if (!Number.isInteger(id)) {
        id = parseInt($('.tarjeta-producto-principal').attr('data-id'), 10);
    }
    // Actualizar atributo en el DOM
    $('.tarjeta-producto-principal').attr('data-id', id);

    // 2) Referencias a elementos del detalle
    const $nombreProducto = $('#nombreProducto');
    const $marcaProducto = $('.marca-produco');
    const $valoracionProducto = $('.valoracion-producto');
    const $precioProducto = $('#precio-producto');
    const $imagenPrincipal = $('.imagen-principal');
    const $descripcionProducto = $('#descripcionProducto');

    // 3) Cargar JSON y renderizar
    $.getJSON('../../data/productos.json', function (productos) {
        const prod = productos.find(p => p.id === id);
        if (!prod) return console.error(`Producto id=${id} no existe`);

        // ——— Datos básicos ———
        $nombreProducto.text(prod.nombre);
        $marcaProducto.text(prod.marca);
        $valoracionProducto.text(prod.calificacion);
        $precioProducto.text(prod.precio.toFixed(2));
        $descripcionProducto.text(prod.descripcion);

        // ——— Imágenes dinámicas ———
        const $altsCont = $('.img-alternativas').empty();
        if (Array.isArray(prod.imagenes) && prod.imagenes.length) {
            // Primera como principal
            $imagenPrincipal.attr('src', prod.imagenes[0])
                .attr('alt', prod.nombre);
            // Generar miniaturas
            prod.imagenes.forEach((url, idx) => {
                $('<img>')
                    .addClass('imagen-alternativa')
                    .attr('src', url)
                    .attr('alt', `Vista ${idx + 1}`)
                    .data('idx', idx)
                    .appendTo($altsCont);
            });
            // Handler para cambiar la principal
            $altsCont.on('click', '.imagen-alternativa', function () {
                const idx = $(this).data('idx');
                const nueva = prod.imagenes[idx];
                $imagenPrincipal.fadeOut(150, function () {
                    $(this).attr('src', nueva).fadeIn(150);
                });
            });
        }

        // ——— Productos relacionados ———
        $('.tarjeta-producto').each(function () {
            const idSeq = $(this).data('id');
            const prodSeq = productos.find(p => p.id === idSeq);
            if (!prodSeq) return console.error(`Producto relacionado id=${idSeq} no existe`);

            // Rellenar datos de cada tarjeta
            $(this).find('.imagen-producto img')
                .attr('src', prodSeq.imagenes?.[0] || '')
                .attr('alt', prodSeq.nombre);
            $(this).find('.marca-producto').text(prodSeq.marca);
            $(this).find('.nombre-producto').text(prodSeq.nombre);
            $(this).find('.precio-producto').text(`S/. ${prodSeq.precio.toFixed(2)}`);
            $(this).find('.calificacion-producto').text(prodSeq.calificacion);
        });

        // ——— Click para recargar detalle con nuevo id ———
        $('.tarjeta-producto').on('click', function () {
            const idSeq = $(this).data('id');
            const url = new URL(window.location.href);
            url.searchParams.set('id', idSeq);
            window.location.href = url.toString();
        });

        // ——— Renderizado de comentarios ———
        const $contenedor = $('.contenedor-comentario');
        const $template = $contenedor.find('.comentario.template');
        $contenedor.find('.comentario').not('.template').remove();

        if (!Array.isArray(prod.comentarios) || !prod.comentarios.length) {
            $contenedor.append('<div class="sin-comentarios">Sin comentarios</div>');
        } else {
            prod.comentarios.forEach(c => {
                const $copia = $template.clone().removeClass('template').show();
                $copia.find('.imagen-comentario')
                    .attr('src', c.foto)
                    .attr('alt', `Foto de ${c.usuario}`);
                $copia.find('.nombre-comentario').text(c.usuario);
                $copia.find('.calificacion-comentario').text(c.calificacion);
                $copia.find('.fecha-comentario').text(c.fecha);
                $copia.find('.contenido-comentario').text(c.contenido);
                $contenedor.append($copia);
            });
        }
    });
});
