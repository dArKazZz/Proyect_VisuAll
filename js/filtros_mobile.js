document.addEventListener('DOMContentLoaded', function () {
    function calcularAnchoTexto(texto, elemento) {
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

    function ajustarAnchoSelect(select) {
        const opcionSeleccionada = select.options[select.selectedIndex];
        const textoSeleccionado = opcionSeleccionada ? opcionSeleccionada.text : select.options[0].text;


        const anchoTexto = calcularAnchoTexto(textoSeleccionado, select);


        const anchoTotal = anchoTexto + 56;


        select.style.width = anchoTotal + 'px';
    }


    function configurarAnchoInicial(select) {

        const textoInicial = select.options[0].text;
        const anchoTexto = calcularAnchoTexto(textoInicial, select);
        const anchoTotal = anchoTexto + 56;


        select.style.width = anchoTotal + 'px';
    }

    const selectsFiltro = document.querySelectorAll('.filtro-mobile');

    selectsFiltro.forEach(function (select) {
        configurarAnchoInicial(select);
        select.addEventListener('change', function () {
            ajustarAnchoSelect(this);
        });
    });

    window.addEventListener('resize', function () {
        selectsFiltro.forEach(function (select) {
            ajustarAnchoSelect(select);
        });
    });
});
