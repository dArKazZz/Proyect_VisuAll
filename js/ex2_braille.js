// — Mapa de caracteres a Braille Unicode (UEB sin contracciones) —
const brailleMap = {
    'a': '\u2801', 'b': '\u2803', 'c': '\u2809', 'd': '\u2819',
    'e': '\u2811', 'f': '\u280B', 'g': '\u281B', 'h': '\u2813',
    'i': '\u280A', 'j': '\u281A', 'k': '\u2805', 'l': '\u2807',
    'm': '\u280D', 'n': '\u281D', 'o': '\u2815', 'p': '\u280F',
    'q': '\u281F', 'r': '\u2817', 's': '\u280E', 't': '\u281E',
    'u': '\u2825', 'v': '\u2827', 'w': '\u283A', 'x': '\u282D',
    'y': '\u283D', 'z': '\u2835',
    ' ': '\u2800',
    '1': '\u2832', '2': '\u2836', '3': '\u282A', '4': '\u283A',
    '5': '\u282E', '6': '\u283E', '7': '\u283C', '8': '\u282C',
    '9': '\u2834', '0': '\u2832',
    ',': '\u2802', ';': '\u2806', ':': '\u2812', '.': '\u2832',
    '?': '\u2822', '!': '\u2816', '¡': '\u2816', '¿': '\u2822',
    '-': '\u2824', '\'': '\u2804', '"': '\u2814', '(': '\u2836',
    ')': '\u2836'
};

// Prefijo para mayúscula en Braille
const CAPITAL_PREFIX = '\u2820';

/**
 * Traduce un string ASCII a Braille Unicode.
 * @param {string} text
  * @returns {string}
  */
function translateToBraille(text) {
    let result = '';
    for (const ch of text) {
        if (/[A-Z]/.test(ch)) {
            const lower = ch.toLowerCase();
            if (brailleMap[lower]) {
                result += CAPITAL_PREFIX + brailleMap[lower];
            } else {
                result += ch;
            }
        } else if (brailleMap[ch]) {
            result += brailleMap[ch];
        } else {
            result += ' ';
        }
    }
    return result;
}

// — Elementos del DOM —
const inputText = document.getElementById('input-text');
const outputText = document.getElementById('output-text');
const downloadBtn = document.getElementById('download-brf');

// Traducción en vivo al teclear
inputText.addEventListener('input', () => {
    outputText.value = translateToBraille(inputText.value);
});

// Descarga del .brf al hacer click
downloadBtn.addEventListener('click', () => {
    const content = outputText.value;
    const blob = new Blob([content], { type: 'application/octet-stream' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'traduccion.brf';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
});

// Opción: generar traducción inicial al cargar la página
document.addEventListener('DOMContentLoaded', () => {
    outputText.value = translateToBraille(inputText.value);
});
