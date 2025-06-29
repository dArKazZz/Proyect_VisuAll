
document.addEventListener('DOMContentLoaded', function () {

    const encabezadosFiltros = document.querySelectorAll('.encabezado-seccion-filtro');

    encabezadosFiltros.forEach(encabezado => {
        encabezado.addEventListener('click', function () {

            const seccionFiltro = this.closest('.seccion-filtro');


            seccionFiltro.classList.toggle('collapsed');
            this.classList.toggle('collapsed');
        });
    });


    const checkboxes = document.querySelectorAll('.checkbox-filtro');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function () {
            console.log('Filtro seleccionado:', this.nextElementSibling.textContent, this.checked);

        });
    });


    const opcionesFiltro = document.querySelectorAll('.opcion-filtro');
    opcionesFiltro.forEach(opcion => {
        opcion.addEventListener('click', function (e) {

            if (e.target.type === 'checkbox') return;

            const checkbox = this.querySelector('.checkbox-filtro');
            if (checkbox) {
                checkbox.checked = !checkbox.checked;

                checkbox.dispatchEvent(new Event('change'));
            }
        });
    });
});
