
document.addEventListener("DOMContentLoaded", () => {

    // ==================================
    // CAMBIO DE TEMA CLARO Y OSCURO
    // ==================================

    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    function actualizarIcono(darkMode) {
        if (!themeIcon) return;

        themeIcon.className = darkMode
            ? "fa-solid fa-sun"
            : "fa-regular fa-moon";
    }

    const savedTheme = localStorage.getItem("theme");
    const darkModeInicial = savedTheme === "dark";

    document.body.classList.toggle("dark-theme", darkModeInicial);
    actualizarIcono(darkModeInicial);

    if (themeToggle) {
        themeToggle.addEventListener("click", () => {
            document.body.classList.toggle("dark-theme");

            const darkMode = document.body.classList.contains("dark-theme");

            localStorage.setItem("theme", darkMode ? "dark" : "light");
            actualizarIcono(darkMode);
        });
    }


    // ==================================
    // AÑO DEL FOOTER
    // ==================================

    const year = document.getElementById("year");

    if (year) {
        year.textContent = new Date().getFullYear();
    }


    // ==================================
    // FORMULARIO DE CONTACTO
    // ==================================

    const contactForm = document.getElementById("contactForm");

    if (contactForm) {
        contactForm.addEventListener("submit", (event) => {
            event.preventDefault();

            const name = document.getElementById("name").value.trim();

            alert("¡Gracias por tu mensaje, " + name + "! Este formulario es una demostración.");

            contactForm.reset();
        });
    }


    // ==================================
    // CAMBIO AUTOMÁTICO DE FOTOGRAFÍA
    // ==================================

    const profileImage = document.getElementById("profileImage");

    if (profileImage && profileImage.dataset.images) {
        const images = profileImage.dataset.images.split(",");
        let currentImage = 0;

        if (images.length > 1) {
            setInterval(() => {
                currentImage = (currentImage + 1) % images.length;

                profileImage.style.opacity = "0";

                setTimeout(() => {
                    profileImage.src = images[currentImage].trim();
                    profileImage.style.opacity = "1";
                }, 300);

            }, 4000);
        }
    }


    // ==================================
    // ANIMACIONES AL DESPLAZARSE
    // ==================================

    const elementos = document.querySelectorAll(`
        .section-heading,
        .about-text,
        .fact-card,
        .timeline-item,
        .skill-card,
        .language-strip,
        .project-card,
        .contact-section .col-lg-5,
        .contact-copy,
        .contact-email,
        .contact-form
    `);

    elementos.forEach((elemento, index) => {
        elemento.classList.add("reveal-scroll");
        elemento.classList.add("reveal-on-scroll");

        if (elemento.classList.contains("fact-card")) {
            elemento.classList.add("reveal-right");
        }

        if (elemento.classList.contains("about-text")) {
            elemento.classList.add("reveal-left");
        }

        elemento.style.transitionDelay = `${(index % 4) * 120}ms`;
        elemento.style.setProperty("--reveal-delay", `${(index % 4) * 120}ms`);
    });

    if ("IntersectionObserver" in window) {
        const observer = new IntersectionObserver((entradas) => {
            entradas.forEach((entrada) => {
                if (entrada.isIntersecting) {
                    entrada.target.classList.add("visible");
                    entrada.target.classList.add("reveal-visible");

                    observer.unobserve(entrada.target);
                }
            });
        }, {
            threshold: 0.15
        });

        elementos.forEach((elemento) => {
            observer.observe(elemento);
        });
    } else {
        elementos.forEach((elemento) => {
            elemento.classList.add("visible", "reveal-visible");
        });
    }


    // ==================================
    // SONIDO DE BIENVENIDA
    // ==================================

    const welcomeSound = document.getElementById("welcomeSound");

    if (welcomeSound) {
        welcomeSound.volume = 0.45;

        welcomeSound.play().catch(() => {
            console.log("El navegador bloqueó la reproducción automática.");
        });
    }

});


// ==================================
// INICIO DE LA PÁGINA
// ==================================

window.addEventListener("load", () => {
    if (window.location.hash) {
        history.replaceState(
            null,
            "",
            window.location.pathname + window.location.search
        );
    }

    window.scrollTo(0, 0);
});
