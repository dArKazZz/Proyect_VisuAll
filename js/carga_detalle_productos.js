// detalle.js
$(function () {
    const id = $('.tarjeta-producto-principal').data('id');

    const $nombreProducto = $('#nombreProducto');
    const $marcaProducto = $('.marca-produco');
    const $valoracionProducto = $('.valoracion-producto');
    const $precioProducto = $('#precio-producto');
    const $imagenPrincipal = $('.imagen-principal');
    const $descripcionProducto = $('#descripcionProducto');


    // carga el JSON
    $.getJSON('../../data/productos.json', function (productos) {
        const prod = productos.find(p => p.id === id);
        if (!prod) return console.error(`Producto id=${id} no existe`);

        // ——— Cargar datos del producto ———
        {
            $nombreProducto.text(prod.nombre);
            $marcaProducto.text(prod.marca);
            $valoracionProducto.text(prod.calificacion);
            $precioProducto.text(prod.precio.toFixed(2));
            $descripcionProducto.text(prod.descripcion);
        };

        // ——— Cargar imagenes ———
        {
            const $altsCont = $('.img-alternativas').empty();

            if (!Array.isArray(prod.imagenes) || prod.imagenes.length === 0) return;

            $imagenPrincipal.attr('src', prod.imagenes[0]).attr('alt', prod.nombre);
            prod.imagenes.forEach((url, idx) => {
                const $thumb = $('<img>')
                    .addClass('imagen-alternativa')
                    .attr('src', url)
                    .attr('alt', `Vista ${idx + 1}`)
                    .data('idx', idx);

                $altsCont.append($thumb);
            });

            $altsCont.on('click', '.imagen-alternativa', function () {
                const idx = $(this).data('idx');
                const nuevaSrc = prod.imagenes[idx];
                $imagenPrincipal.fadeOut(150, function () {
                    $(this).attr('src', nuevaSrc).fadeIn(150);
                });
            });
        }

        // —————— Productos secundarios ——————
        {
            $('.tarjeta-producto').each(function () {
                const idSeq = $(this).data('id');

                const prodSeq = productos.find(p => p.id === idSeq);
                if (!prodSeq) return console.error(`Producto id=${id} no existe`);

                $(this).attr('data-src', prodSeq.src);

                $(this).find('.nombre-producto').text(prodSeq.nombre);
                $(this).find('.precio-producto').text(`S/. ${prodSeq.precio}`);
                $(this).find('.calificacion-producto').text(prodSeq.calificacion);
                $(this).find('.marca-producto').text(prodSeq.marca);
                if (!Array.isArray(prodSeq.imagenes) || prodSeq.imagenes.length === 0) return;
                $(this).find('.imagen-producto img').attr('src', prodSeq.imagenes[0]).attr('alt', prodSeq.nombre);
            });
        }

        // ——— Renderizado de comentarios ———
        {
            const $contenedor = $('.contenedor-comentario');
            const $template = $contenedor.find('.comentario.template');

            $contenedor.find('.comentario').not('.template').remove();
            if (!Array.isArray(prod.comentarios) || prod.comentarios.length === 0) {
                $contenedor.append('<div class="sin-comentarios">Sin comentarios</div>');
                return;
            }

            $contenedor.find('.comentario').not('.template').remove();
            prod.comentarios.forEach(c => {
                const $copia = $template
                    .clone()
                    .removeClass('template')
                    .show();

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
