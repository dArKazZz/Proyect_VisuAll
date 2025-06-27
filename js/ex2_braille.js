$(function () {
    // — Mapa de caracteres a Braille Unicode (UEB sin contracciones) —
    var brailleMap = {
        'a': '\u2801', 'b': '\u2803', 'c': '\u2809', 'd': '\u2819',
        'e': '\u2811', 'f': '\u280B', 'g': '\u281B', 'h': '\u2813',
        'i': '\u280A', 'j': '\u281A', 'k': '\u2805', 'l': '\u2807',
        'm': '\u280D', 'n': '\u281D', 'o': '\u2815', 'p': '\u280F',
        'q': '\u281F', 'r': '\u2817', 's': '\u280E', 't': '\u281E',
        'u': '\u2825', 'v': '\u2827', 'w': '\u283A', 'x': '\u282D',
        'y': '\u283D', 'z': '\u2835', ' ': '\u2800', '\n': '\n',
        '1': '\u2832', '2': '\u2836', '3': '\u282A', '4': '\u283A',
        '5': '\u282E', '6': '\u283E', '7': '\u283C', '8': '\u282C',
        '9': '\u2834', '0': '\u2832',
        ',': '\u2802', ';': '\u2806', ':': '\u2812', '.': '\u2832',
        '?': '\u2822', '!': '\u2816', '¡': '\u2816', '¿': '\u2822',
        '-': '\u2824', '\'': '\u2804', '"': '\u2814', '(': '\u2836', ')': '\u2836'
    };
    var CAPITAL_PREFIX = '\u2820';

    // — Función de traducción —
    function translateToBraille(text) {
        var result = '';
        for (var i = 0; i < text.length; i++) {
            var ch = text.charAt(i);
            if (/[A-Z]/.test(ch)) {
                var lower = ch.toLowerCase();
                result += brailleMap[lower]
                    ? CAPITAL_PREFIX + brailleMap[lower]
                    : ch;
            }
            else if (brailleMap[ch]) {
                result += brailleMap[ch];
            }
            else {
                result += ' ';
            }
        }
        return result;
    }

    // — Selectores jQuery —
    var $inputText = $('#input-text');
    var $outputText = $('#output-text');
    var $download = $('#download-brf');

    // — Traducción en vivo al teclear —
    $inputText.on('input', function () {
        $outputText.val(translateToBraille($(this).val()));
    });

    // — Descargar .brf al click —
    $download.on('click', function () {
        var content = $outputText.val();
        var blob = new Blob([content], { type: 'application/octet-stream' });
        var url = URL.createObjectURL(blob);
        $('<a>')
            .attr('href', url)
            .attr('download', 'traduccion.brf')
            .appendTo('body')
            .get(0).click();
        URL.revokeObjectURL(url);
        // limpiamos el enlace temporal
        $('a[download="traduccion.brf"]').remove();
    });

    // — Traducción inicial al cargar la página —
    $outputText.val(translateToBraille($inputText.val()));
});