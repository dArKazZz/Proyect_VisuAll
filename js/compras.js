document.getElementById("recoger_tienda").addEventListener("change", function () {
    let envioOpciones = document.querySelector(".envio_opciones");
    if (this.checked) {
        envioOpciones.style.display = "none";  // Oculta las opciones de entrega cuando se selecciona "Recoger en tienda"
    } else {
        envioOpciones.style.display = "block"; // Muestra las opciones de entrega cuando se selecciona "Envíamelo"
    }
});
//=================================================
document.querySelectorAll('input[name="metodo_pago"]').forEach(function (radio) {
    radio.addEventListener("change", function () {
        let tarjetaCampos = document.querySelector(".tarjeta");
        let yapeCampos = document.querySelector(".yape");
        let plinCampos = document.querySelector(".plin");

        // Ocultar todos los campos
        tarjetaCampos.style.display = "none";
        yapeCampos.style.display = "none";
        plinCampos.style.display = "none";

        // Mostrar el campo correspondiente según la opción seleccionada
        if (document.getElementById("tarjeta").checked) {
            tarjetaCampos.style.display = "block";
        } else if (document.getElementById("yape").checked) {
            yapeCampos.style.display = "block";
        } else if (document.getElementById("plin").checked) {
            plinCampos.style.display = "block";
        }
    });
});

