document.addEventListener('DOMContentLoaded', () => {
    const radiosTipo = document.querySelectorAll('input[name="tipo"]');
    const subDalto = document.querySelector('.sub-daltonismo');

    radiosTipo.forEach(radio => {
        radio.addEventListener('change', () => {
            if (radio.value === 'daltonismo' && radio.checked) {
                subDalto.style.display = 'flex';
            } else if (radio.checked) {
                subDalto.style.display = 'none';
            }
        });
    });
});