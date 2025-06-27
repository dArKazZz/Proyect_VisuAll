$(function () {
    // — Elementos —
    var $btnSubir = $('.boton-subir');
    var $btnReset = $('.boton-reset');
    var $imgOrig = $('#img-original');
    var $imgSim = $('#img-simulada');
    var $subDalto = $('.sub-daltonismo');
    var $radiosTipo = $('input[name="tipo"]');
    var $rangeAstig = $('input[name="astigmatismo"]');
    var $rangeMio = $('input[name="miopia"]');
    var $radiosDalto = $('input[name="daltonismo"]');
    var defaultSrc = $imgOrig.attr('src');

    // — input file oculto —
    var $fileInput = $('<input type="file" accept="image/*" style="display:none">');
    $('body').append($fileInput);

    // — Subir / mostrar imagen —
    $btnSubir.on('click', function () {
        $fileInput.click();
    });

    $fileInput.on('change', function () {
        var file = this.files[0];
        if (!file) return;
        var reader = new FileReader();
        reader.onload = function (e) {
            resizeAndSet(e.target.result);
        };
        reader.readAsDataURL(file);
    });

    // — Reset a imagen de prueba —
    $btnReset.on('click', function () {
        $imgOrig.attr('src', defaultSrc);
        $imgSim.attr('src', defaultSrc);
        applyFilter();
    });

    // — Resizing interno —
    function resizeAndSet(dataURL) {
        var img = new Image();
        img.onload = function () {
            var w = img.width, h = img.height,
                max = 600, ratio;
            if (w > max || h > max) {
                ratio = Math.min(max / w, max / h);
                w *= ratio; h *= ratio;
            }
            var canvas = document.createElement('canvas');
            canvas.width = w; canvas.height = h;
            var ctx = canvas.getContext('2d');
            ctx.drawImage(img, 0, 0, w, h);
            var thumb = canvas.toDataURL('image/png');
            $imgOrig.attr('src', thumb);
            $imgSim.attr('src', thumb);
            applyFilter();
        };
        img.src = dataURL;
    }

    // — Mostrar/ocultar sub-daltonismo y aplicar filtros —
    $radiosTipo.on('change', function () {
        if ($(this).val() === 'daltonismo' && this.checked) {
            $subDalto.css('display', 'flex');
        } else {
            $subDalto.hide();
        }
        applyFilter();
    });

    // — Sliders input —
    $rangeAstig.on('input', function () {
        $(this).next('.valor-range').text(this.value);
        applyFilter();
    });
    $rangeMio.on('input', function () {
        $(this).next('.valor-range').text(this.value);
        applyFilter();
    });

    // — Daltonismo radios —
    $radiosDalto.on('change', applyFilter);

    // — Función principal de filtrado —
    function applyFilter() {
        var tipo = $('input[name="tipo"]:checked').val();
        $imgSim.css('filter', ''); // reset

        if (tipo === 'miopia') {
            var v = +$rangeMio.val();
            $imgSim.css('filter', 'blur(' + (v * 2) + 'px)');
        }
        else if (tipo === 'astigmatismo') {
            var v = +$rangeAstig.val();
            $imgSim.css('filter', 'blur(' + (v * 1.5) + 'px)');
        }
        else if (tipo === 'daltonismo') {
            var sel = $('input[name="daltonismo"]:checked').val();
            if (sel === 'protan') $imgSim.css('filter', 'url(#protan)');
            if (sel === 'deutan') $imgSim.css('filter', 'url(#deutan)');
            if (sel === 'tritan') $imgSim.css('filter', 'url(#tritan)');
        }
    }

    // — Inicializar estado —
    // Ocultamos sub-daltonismo si no está activo al cargar
    if ($('input[name="tipo"]:checked').val() !== 'daltonismo') {
        $subDalto.hide();
    }
    // Pintamos filtro inicial
    applyFilter();
});