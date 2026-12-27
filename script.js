const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const links = document.querySelectorAll(".nav-links a");
const sections = document.querySelectorAll("section[id]");

// Mobile navigation
menuToggle.addEventListener("click", () => {
    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.textContent = isOpen ? "✕" : "☰";
});

// Close menu after selecting a section
links.forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.textContent = "☰";
    });
});

// Highlight the current section
function updateActiveLink() {
    let current = "home";

    sections.forEach(section => {
        if (window.scrollY >= section.offsetTop - 150) {
            current = section.id;
        }
    });

    links.forEach(link => {
        link.classList.toggle(
            "active",
            link.getAttribute("href") === "#" + current
        );
    });
}

window.addEventListener("scroll", updateActiveLink);
window.addEventListener("load", updateActiveLink);
// Project screenshot carousels

document.querySelectorAll(".project-carousel").forEach(carousel => {

    const slides = carousel.querySelectorAll(".slide");
    const prev = carousel.querySelector(".carousel-prev");
    const next = carousel.querySelector(".carousel-next");
    const dotsContainer = carousel.querySelector(".carousel-dots");

    if (slides.length < 2) return;

    let currentSlide = 0;
    let timer;

    slides.forEach((slide, index) => {
        const dot = document.createElement("button");

        dot.classList.add("carousel-dot");
        dot.setAttribute("aria-label", `View screenshot ${index + 1}`);

        dot.addEventListener("click", () => {
            showSlide(index);
            restartTimer();
        });

        dotsContainer.appendChild(dot);
    });

    const dots = dotsContainer.querySelectorAll(".carousel-dot");

    function showSlide(index) {

        currentSlide = (index + slides.length) % slides.length;

        slides.forEach((slide, i) => {
            slide.classList.toggle("active", i === currentSlide);
        });

        dots.forEach((dot, i) => {
            dot.classList.toggle("active", i === currentSlide);
            dot.setAttribute("aria-pressed", i === currentSlide);
        });
    }

    function restartTimer() {
        clearInterval(timer);

        if (!window.matchMedia("(prefers-reduced-motion: reduce)").matches &&
            !carousel.matches(":hover") &&
            !carousel.contains(document.activeElement)) {
            timer = setInterval(() => {
                showSlide(currentSlide + 1);
            }, 5000);
        }
    }

    prev.addEventListener("click", () => {
        showSlide(currentSlide - 1);
        restartTimer();
    });

    next.addEventListener("click", () => {
        showSlide(currentSlide + 1);
        restartTimer();
    });

    carousel.addEventListener("mouseenter", () => clearInterval(timer));
    carousel.addEventListener("mouseleave", restartTimer);
    carousel.addEventListener("focusin", () => clearInterval(timer));
    carousel.addEventListener("focusout", () => {
        setTimeout(restartTimer, 0);
    });

    showSlide(0);
    restartTimer();
});
