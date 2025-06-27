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

        $nombreProducto.text(prod.nombre);
        $marcaProducto.text(prod.marca);
        $valoracionProducto.text(prod.calificacion);
        $precioProducto.text(prod.precio.toFixed(2));
        $descripcionProducto.text(prod.descripcion);

        const $alts = $('.img-alternativas img');
        $alts.eq(0).attr('src', prod.imagen1);
        $alts.eq(1).attr('src', prod.imagen2);
        $alts.eq(2).attr('src', prod.imagen3);
        $imagenPrincipal.attr('src', prod.imagen1);

        // $alts.on('click', function () {
        //     const idx = $(this).index();
        //     const src = [prod.imagen1, prod.imagen2, prod.imagen3][idx];
        //     $('.imagen-principal').attr('src', src);
        // });


        // ——— Renderizado de comentarios ———
        const $contenedor = $('.contenedor-comentario');
        const $template = $contenedor.find('.comentario.template');

        // Elimina comentarios previos (excepto la plantilla)
        $contenedor.find('.comentario').not('.template').remove();

        // Itera y clona plantilla por cada comentario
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

    });
});
