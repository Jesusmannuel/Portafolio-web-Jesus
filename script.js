
const themeToggle = document.getElementById("themeToggle");
const themeIcon = document.getElementById("themeIcon");
const contactForm = document.getElementById("contactForm");
const year = document.getElementById("year");

// Cargar el tema guardado
const savedTheme = localStorage.getItem("theme");

if (savedTheme === "dark") {
    document.body.classList.add("dark-theme");
    themeIcon.className = "fa-regular fa-sun";
}

// Cambiar entre modo claro y oscuro
themeToggle.addEventListener("click", () => {
    document.body.classList.toggle("dark-theme");

    const darkMode = document.body.classList.contains("dark-theme");

    if (darkMode) {
        themeIcon.className = "fa-regular fa-sun";
        localStorage.setItem("theme", "dark");
    } else {
        themeIcon.className = "fa-regular fa-moon";
        localStorage.setItem("theme", "light");
    }
});

// Mostrar el año actual
year.textContent = new Date().getFullYear();

// Formulario de demostración
contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const name = document.getElementById("name").value.trim();

    alert("¡Gracias por tu mensaje, " + name + "! Este formulario es una demostración.");

    contactForm.reset();
});
const profileImage = document.getElementById("profileImage");

if (profileImage) {
    const images = profileImage.dataset.images.split(",");

    let currentImage = 0;

    setInterval(() => {
        currentImage = (currentImage + 1) % images.length;

        profileImage.style.opacity = "0";

        setTimeout(() => {
            profileImage.src = images[currentImage].trim();
            profileImage.style.opacity = "1";
        }, 300);

    }, 4000);
}

window.addEventListener("load", () => {
    if (window.location.hash) {
        history.replaceState(null, "", window.location.pathname + window.location.search);
    }

    window.scrollTo(0, 0);
});

/* ANIMACIONES AL DESPLAZARSE POR LA PAGINA */

document.addEventListener("DOMContentLoaded", () => {

    const elementos = document.querySelectorAll(`
        .section-heading,
        .about-text,
        .fact-card,
        .timeline-item,
        .skill-card,
        .language-strip,
        .project-card,
        .contact-section .col-lg-5,
        .contact-form
    `);

    elementos.forEach((elemento, index) => {
        elemento.classList.add("reveal-scroll");

        if (elemento.classList.contains("fact-card")) {
            elemento.classList.add("reveal-right");
        }

        if (elemento.classList.contains("about-text")) {
            elemento.classList.add("reveal-left");
        }

        elemento.style.transitionDelay = `${(index % 3) * 100}ms`;
    });

    const observer = new IntersectionObserver((entradas) => {

        entradas.forEach((entrada) => {

            if (entrada.isIntersecting) {
                entrada.target.classList.add("visible");
                observer.unobserve(entrada.target);
            }

        });

    }, {
        threshold: 0.15
    });

    elementos.forEach((elemento) => {
        observer.observe(elemento);
    });

});

/* ==================================
   ANIMACIONES AL BAJAR POR LA PAGINA
================================== */

document.addEventListener("DOMContentLoaded", () => {

    const elementos = document.querySelectorAll(`
        .section-heading,
        .about-text,
        .fact-card,
        .timeline-item,
        .skill-card,
        .language-strip,
        .project-card,
        .contact-copy,
        .contact-email,
        .contact-form
    `);

    elementos.forEach((elemento, index) => {
        elemento.classList.add("reveal-on-scroll");
        elemento.style.setProperty(
            "--reveal-delay",
            `${(index % 4) * 120}ms`
        );
    });

    const observador = new IntersectionObserver((entradas) => {

        entradas.forEach((entrada) => {
            if (entrada.isIntersecting) {
                entrada.target.classList.add("reveal-visible");
                observador.unobserve(entrada.target);
            }
        });

    }, {
        threshold: 0.15
    });

    elementos.forEach((elemento) => {
        observador.observe(elemento);
    });

});


/* ==================================
   SONIDO DE BIENVENIDA
================================== */

document.addEventListener("DOMContentLoaded", () => {

    const bienvenida = document.getElementById("welcome-message");
// SONIDO DE BIENVENIDA
const welcomeSound = document.getElementById("welcomeSound");

if (welcomeSound) {
    welcomeSound.volume = 0.45;

    welcomeSound.play().catch(() => {
        console.log("El navegador bloqueó la reproducción automática.");
    });
}

    document.addEventListener("DOMContentLoaded", () => {
    const themeButton = document.querySelector(".theme-toggle");

    if (!themeButton) return;

    // Cargar el tema guardado
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
    } else {
        document.body.classList.remove("dark-theme");
    }

  document.addEventListener("DOMContentLoaded", () => {
    const themeToggle = document.getElementById("themeToggle");
    const themeIcon = document.getElementById("themeIcon");

    if (!themeToggle || !themeIcon) return;

    // Recuperar el tema guardado
    const savedTheme = localStorage.getItem("theme");

    if (savedTheme === "dark") {
        document.body.classList.add("dark-theme");
        themeIcon.className = "fa-solid fa-sun";
    } else {
        document.body.classList.remove("dark-theme");
        themeIcon.className = "fa-regular fa-moon";
    }

    // Cambiar el tema al pulsar el botón
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("dark-theme");

        const darkMode = document.body.classList.contains("dark-theme");

        localStorage.setItem("theme", darkMode ? "dark" : "light");

        themeIcon.className = darkMode
            ? "fa-solid fa-sun"
            : "fa-regular fa-moon";
    });
});
