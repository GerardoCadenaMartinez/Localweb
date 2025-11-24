// Script básico para el formulario
document.addEventListener("DOMContentLoaded", () => {
    const form = document.querySelector(".contact-form");

    form.addEventListener("submit", (e) => {
        e.preventDefault();
        alert("¡Gracias por contactarnos! Pronto te responderemos.");
        form.reset();
    });
});
