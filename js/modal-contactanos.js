const form = document.getElementById('form-contacto');
const modal = document.getElementById('modal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.getElementById('closeModal');

form.addEventListener('submit', function (e) {
    e.preventDefault();
    modal.style.display = 'flex';
    document.body.style.overflow = 'hidden'; // Bloquear scroll

    gsap.fromTo(modalContent,
        { opacity: 0, scale: 0.8 },
        { opacity: 1, scale: 1, duration: 0.5, ease: "power2.out" }
    );
    form.reset();
});

closeModal.addEventListener('click', () => {
    gsap.to(modalContent, {
        opacity: 0,
        scale: 0.8,
        duration: 0.3,
        ease: "power2.in",
        onComplete: () => {
            modal.style.display = 'none';
            document.body.style.overflow = ''; // Restaurar scroll
        }
    });
});