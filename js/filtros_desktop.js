// Funcionalidad para colapsar/expandir filtros desktop
document.addEventListener('DOMContentLoaded', function () {
    // Obtener todos los encabezados de sección de filtro
    const encabezadosFiltros = document.querySelectorAll('.encabezado-seccion-filtro');

    encabezadosFiltros.forEach(encabezado => {
        encabezado.addEventListener('click', function () {
            // Obtener la sección padre
            const seccionFiltro = this.closest('.seccion-filtro');

            // Toggle la clase collapsed
            seccionFiltro.classList.toggle('collapsed');
            this.classList.toggle('collapsed');
        });
    });

    // Funcionalidad para los checkboxes (opcional - para mejorar UX)
    const checkboxes = document.querySelectorAll('.checkbox-filtro');
    checkboxes.forEach(checkbox => {
        checkbox.addEventListener('change', function () {
            console.log('Filtro seleccionado:', this.nextElementSibling.textContent, this.checked);
            // Aquí puedes agregar la lógica para filtrar productos
        });
    });

    // Hacer clickeable toda la opción de filtro, no solo el checkbox
    const opcionesFiltro = document.querySelectorAll('.opcion-filtro');
    opcionesFiltro.forEach(opcion => {
        opcion.addEventListener('click', function (e) {
            // Evitar doble click si se hace click directamente en el checkbox
            if (e.target.type === 'checkbox') return;

            const checkbox = this.querySelector('.checkbox-filtro');
            if (checkbox) {
                checkbox.checked = !checkbox.checked;
                // Disparar evento change manualmente
                checkbox.dispatchEvent(new Event('change'));
            }
        });
    });
});
