// Espera a que el DOM esté completamente cargado antes de ejecutar el script
document.addEventListener('DOMContentLoaded', function () {

    // --- Lógica para el Modal Call to Action ---
    const modalOverlay = document.getElementById('modalOverlay');
    const closeModalBtn = document.getElementById('closeModalBtn');

    // Muestra el modal y deshabilita el scroll del body
    function showModal() {
        modalOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    }

    // Oculta el modal y restaura el scroll del body
    function hideModal() {
        modalOverlay.classList.add('hidden');
        document.body.style.overflow = '';
    }

    // Muestra el modal al cargar la página
    showModal();

    // Cierra el modal al hacer clic en el botón 'X'
    closeModalBtn.addEventListener('click', hideModal);

    // Cierra el modal con la tecla 'Escape'
    document.addEventListener('keydown', function (event) {
        if (event.key === 'Escape' && !modalOverlay.classList.contains('hidden')) {
            hideModal();
        }
    });

    // --- Inicialización de Swiper para Carruseles ---

    // Carrusel Principal (contenido_home)
    const swiperHome = new Swiper(".mySwiper", { 
        slidesPerView: 1,
        loop: true,
        autoplay: {
            delay: 5000,
            disableOnInteraction: false,
        },
        pagination: {
            el: ".swiper-pagination",
            clickable: true,
        },
        navigation: {
            nextEl: ".swiper-button-next",
            prevEl: ".swiper-button-prev",
        },
    });

    // Carrusel de Categorías de Productos Destacados
    const swiperCategories = new Swiper('.contenedor-productos-destacados-interno', {
        loop: true,
        pagination: {
            el: '.swiper-pagination',
            clickable: true,
            dynamicBullets: true,
        },
        navigation: {
            nextEl: '.swiper-button-next',
            prevEl: '.swiper-button-prev',
        },
        breakpoints: {
            0: {
                slidesPerView: 1,
            },
            768: {
                slidesPerView: 2,
            },
            1024: {
                slidesPerView: 3,
            },
        },
        spaceBetween: 60,
    });

    

});