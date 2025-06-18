// ex1_simulador.js

document.addEventListener('DOMContentLoaded', () => {
    // — elementos —
    const btnSubir = document.querySelector('.boton-subir');
    const btnReset = document.querySelector('.boton-reset');
    const imgOrig = document.getElementById('img-original');
    const imgSim = document.getElementById('img-simulada');
    const subDalto = document.querySelector('.sub-daltonismo');
    const radiosTipo = document.querySelectorAll('input[name="tipo"]');
    const rangeAstig = document.querySelector('input[name="astigmatismo"]');
    const rangeMio = document.querySelector('input[name="miopia"]');
    const radiosDalto = document.querySelectorAll('input[name="daltonismo"]');
    const defaultSrc = imgOrig.src;

    // input file oculto
    const fileInput = document.createElement('input');
    fileInput.type = 'file';
    fileInput.accept = 'image/*';
    fileInput.style.display = 'none';
    document.body.appendChild(fileInput);

    // — subir/mostrar imagen —
    btnSubir.addEventListener('click', () => fileInput.click());
    fileInput.addEventListener('change', () => {
        const f = fileInput.files[0];
        if (!f) return;
        const reader = new FileReader();
        reader.onload = e => resizeAndSet(e.target.result);
        reader.readAsDataURL(f);
    });

    // RESET a imagen de prueba
    btnReset.addEventListener('click', () => {
        imgOrig.src = defaultSrc;
        imgSim.src = defaultSrc;
        applyFilter();
    });

    function resizeAndSet(dataURL) {
        const img = new Image();
        img.onload = () => {
            let { width, height } = img;
            const max = 600;
            if (width > max || height > max) {
                const ratio = Math.min(max / width, max / height);
                width = width * ratio;
                height = height * ratio;
            }
            const c = document.createElement('canvas');
            c.width = width; c.height = height;
            const ctx = c.getContext('2d');
            ctx.drawImage(img, 0, 0, width, height);
            const thumb = c.toDataURL('image/png');
            imgOrig.src = thumb;
            imgSim.src = thumb;
            applyFilter();
        };
        img.src = dataURL;
    }

    // — mostrar/ocultar sub-daltonismo y aplicar filtros —
    radiosTipo.forEach(r => r.addEventListener('change', () => {
        subDalto.style.display = (r.value === 'daltonismo' && r.checked) ? 'flex' : 'none';
        applyFilter();
    }));

    // actualiza valor numérico y filtros
    rangeAstig.addEventListener('input', () => {
        rangeAstig.nextElementSibling.textContent = rangeAstig.value;
        applyFilter();
    });
    rangeMio.addEventListener('input', () => {
        rangeMio.nextElementSibling.textContent = rangeMio.value;
        applyFilter();
    });
    radiosDalto.forEach(r => r.addEventListener('change', applyFilter));

    function applyFilter() {
        const tipo = document.querySelector('input[name="tipo"]:checked')?.value;
        imgSim.style.filter = ''; // reset
        if (tipo === 'miopia') {
            // miopía = desenfoque general
            const v = +rangeMio.value;
            imgSim.style.filter = `blur(${v * 2}px)`;
        }
        else if (tipo === 'astigmatismo') {
            // astigmatismo = desenfoque leve
            const v = +rangeAstig.value;
            imgSim.style.filter = `blur(${v * 1.5}px)`;
        }
        else if (tipo === 'daltonismo') {
            // daltonismo = filtros de color SVG
            const sel = document.querySelector('input[name="daltonismo"]:checked')?.value;
            if (sel === 'protan') imgSim.style.filter = 'url(#protan)';
            if (sel === 'deutan') imgSim.style.filter = 'url(#deutan)';
            if (sel === 'tritan') imgSim.style.filter = 'url(#tritan)';
        }
    }
});
