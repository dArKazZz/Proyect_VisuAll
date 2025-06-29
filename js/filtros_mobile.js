// filtros_mobile.js - Manejo dinámico del ancho de los select según el contenido

document.addEventListener('DOMContentLoaded', function () {
    // Función para calcular el ancho del texto
    function calcularAnchoTexto(texto, elemento) {
        // Crear un elemento temporal para medir el texto
        const medidor = document.createElement('span');
        medidor.style.visibility = 'hidden';
        medidor.style.position = 'absolute';
        medidor.style.fontSize = window.getComputedStyle(elemento).fontSize;
        medidor.style.fontFamily = window.getComputedStyle(elemento).fontFamily;
        medidor.style.fontWeight = window.getComputedStyle(elemento).fontWeight;
        medidor.style.padding = '0';
        medidor.style.margin = '0';
        medidor.style.whiteSpace = 'nowrap';
        medidor.textContent = texto;

        document.body.appendChild(medidor);
        const ancho = medidor.offsetWidth;
        document.body.removeChild(medidor);

        return ancho;
    }

    // Función para ajustar el ancho de un select basado en la opción seleccionada
    function ajustarAnchoSelect(select) {
        const opcionSeleccionada = select.options[select.selectedIndex];
        const textoSeleccionado = opcionSeleccionada ? opcionSeleccionada.text : select.options[0].text;

        // Calcular el ancho necesario para el texto seleccionado
        const anchoTexto = calcularAnchoTexto(textoSeleccionado, select);

        // Añadir padding para el icono de flecha y padding interno (32px para flecha + 24px para padding)
        const anchoTotal = anchoTexto + 56;

        // Aplicar el ancho calculado
        select.style.width = anchoTotal + 'px';
    }

    // Función para configurar ancho inicial basado en la primera opción (placeholder)
    function configurarAnchoInicial(select) {
        // Usar la primera opción (placeholder) como referencia inicial
        const textoInicial = select.options[0].text;
        const anchoTexto = calcularAnchoTexto(textoInicial, select);
        const anchoTotal = anchoTexto + 56;

        // Aplicar el ancho inicial
        select.style.width = anchoTotal + 'px';
    }

    // Obtener todos los select con clase filtro-mobile
    const selectsFiltro = document.querySelectorAll('.filtro-mobile');

    selectsFiltro.forEach(function (select) {
        // Configurar ancho inicial basado en el placeholder
        configurarAnchoInicial(select);

        // Escuchar cambios en la selección
        select.addEventListener('change', function () {
            ajustarAnchoSelect(this);
        });
    });

    // Reajustar anchos cuando la ventana cambia de tamaño
    window.addEventListener('resize', function () {
        selectsFiltro.forEach(function (select) {
            ajustarAnchoSelect(select);
        });
    });
});
