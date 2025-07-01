document.addEventListener('DOMContentLoaded', () => {
    const accessibilityButton = document.getElementById('accessibility-button');
    const accessibilityContainer = document.querySelector('.accessibility-container');
    const accessibilityMenu = document.getElementById('accessibility-menu');

    // Controles de accesibilidad
    const cursorSizeRange = document.getElementById('cursor-size-range');
    const textSizeRange = document.getElementById('text-size-range');
    const saturationRange = document.getElementById('saturation-range');
    const highlightLinksCheckbox = document.getElementById('highlight-links-checkbox');
    const fontTypeSelect = document.getElementById('font-type-select');

    // Nuevo botón de restablecer
    const resetButton = document.getElementById('reset-button');

    // Nuevo elemento para el círculo del cursor
    const customCursorCircle = document.getElementById('custom-cursor-circle');

    // --- Valores por defecto para restablecer ---
    const DEFAULT_FONT_SIZE = 16; // px
    const DEFAULT_SATURATION = 100; // %
    const DEFAULT_CURSOR_CIRCLE_SIZE = 0; // Nuevo: El tamaño por defecto del círculo es 0
    const DEFAULT_FONT_FAMILY = 'Arial, sans-serif'; // Fuente por defecto

    // Función para aplicar el tamaño del texto
    const applyTextSize = (size) => {
        document.body.style.fontSize = `${size}px`;
    };

    // Función para aplicar el nivel de saturación
    const applySaturation = (level) => {
        document.body.style.filter = `saturate(${level}%) brightness(100%) contrast(100%)`;
    };

    // Función para aplicar el tamaño del círculo del cursor y controlar su visibilidad
    const applyCursorCircleSize = (size) => {
        customCursorCircle.style.width = `${size}px`;
        customCursorCircle.style.height = `${size}px`;
        // Si el tamaño es 0, oculta el círculo; de lo contrario, muéstralo
        if (parseInt(size) === 0) { // Usamos parseInt para asegurar la comparación numérica
            customCursorCircle.classList.remove('active');
        } else {
            customCursorCircle.classList.add('active');
        }
    };

    // Función para aplicar el tipo de fuente
    const applyFontFamily = (font) => {
        document.body.style.fontFamily = font;
    };


    // Toggle del botón de accesibilidad (expandir/colapsar) y del menú
    accessibilityButton.addEventListener('click', () => {
        accessibilityButton.classList.toggle('expanded');
        accessibilityMenu.classList.toggle('active');
    });

    // Ocultar el menú si se hace clic fuera de él
    document.addEventListener('click', (event) => {
        if (!accessibilityContainer.contains(event.target)) {
            accessibilityButton.classList.remove('expanded');
            accessibilityMenu.classList.remove('active');
        }
    });

    // --- Eventos de los controles de accesibilidad ---

    // Cambiar tamaño del texto
    textSizeRange.addEventListener('input', (event) => {
        applyTextSize(event.target.value);
    });

    // Cambiar nivel de saturación
    saturationRange.addEventListener('input', (event) => {
        applySaturation(event.target.value);
    });

    // Cambiar tamaño del círculo del cursor
    cursorSizeRange.addEventListener('input', (event) => {
        applyCursorCircleSize(event.target.value);
    });

    // Resaltar enlaces
    highlightLinksCheckbox.addEventListener('change', (event) => {
        if (event.target.checked) {
            document.body.classList.add('highlight-links');
        } else {
            document.body.classList.remove('highlight-links');
        }
    });

    // Cambiar tipo de fuente
    fontTypeSelect.addEventListener('change', (event) => {
        applyFontFamily(event.target.value);
    });

    // --- Movimiento del círculo del cursor ---
    document.addEventListener('mousemove', (event) => {
        // Solo mueve el círculo si está activo (es decir, su tamaño es > 0)
        if (customCursorCircle.classList.contains('active')) {
            customCursorCircle.style.left = `${event.clientX}px`;
            customCursorCircle.style.top = `${event.clientY}px`;
        }
    });

    // --- Funcionalidad del botón de Restablecer ---
    resetButton.addEventListener('click', () => {
        // Restablecer Tamaño de Texto
        textSizeRange.value = DEFAULT_FONT_SIZE;
        applyTextSize(DEFAULT_FONT_SIZE);

        // Restablecer Nivel de Saturación
        saturationRange.value = DEFAULT_SATURATION;
        applySaturation(DEFAULT_SATURATION);

        // Restablecer Tamaño del Círculo del Cursor
        cursorSizeRange.value = DEFAULT_CURSOR_CIRCLE_SIZE; // Esto lo pondrá en 0
        applyCursorCircleSize(DEFAULT_CURSOR_CIRCLE_SIZE); // Y esto lo ocultará

        // Restablecer Resaltado de Enlaces (si aplica)
        if (highlightLinksCheckbox.checked) {
            highlightLinksCheckbox.checked = false;
            document.body.classList.remove('highlight-links');
        }

        // Restablecer Tipo de Fuente (si aplica)
        fontTypeSelect.value = DEFAULT_FONT_FAMILY;
        applyFontFamily(DEFAULT_FONT_FAMILY);

        console.log('Cambios de accesibilidad restablecidos.');
    });

    // IMPORTANTE: Inicializar el estado del círculo del cursor al cargar la página.
    // Esto asegura que si DEFAULT_CURSOR_CIRCLE_SIZE es 0, el círculo no se muestre inicialmente.
    applyCursorCircleSize(DEFAULT_CURSOR_CIRCLE_SIZE); // Llama con el valor por defecto (0)
});