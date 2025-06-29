const nav = document.querySelector("#nav");
const abrir = document.querySelector("#abrir");
const cerrar = document.querySelector("#cerrar");

abrir.addEventListener("click", () => {
    nav.classList.add("visible");
    nav.classList.remove("cerrando");
    document.body.style.overflow = "hidden";
});

cerrar.addEventListener("click", () => {
    nav.classList.add("cerrando");
    nav.classList.remove("visible");
    document.body.style.overflow = "";

    nav.addEventListener("transitionend", function handler() {
        document.body.style.overflow = "";
        nav.classList.remove("cerrando");
        nav.removeEventListener("transitionend", handler);
    });
});

document.addEventListener("click", (e) => {
    if (nav.classList.contains("visible")) {
        // Si el click NO está dentro del nav y tampoco en el botón de abrir
        if (!nav.contains(e.target) && !abrir.contains(e.target)) {
            nav.classList.remove("visible");
            document.body.style.overflow = "";
        }
    }
});