// MENU MOBILE

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("active");

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("active")) {
        icon.classList.replace("fa-bars", "fa-xmark");
    } else {
        icon.classList.replace("fa-xmark", "fa-bars");
    }

});


// FECHAR MENU AO CLICAR EM UM LINK

document.querySelectorAll(".nav-menu a").forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("active");

        const icon = menuToggle.querySelector("i");

        icon.classList.replace("fa-xmark", "fa-bars");

    });

});


// HEADER + BARRA DE PROGRESSO AO ROLAR

const header = document.getElementById("header");
const scrollProgress = document.getElementById("scrollProgress");

function updateScroll() {

    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }

    const docHeight = document.documentElement.scrollHeight - window.innerHeight;

    const progress = docHeight > 0 ? (window.scrollY / docHeight) * 100 : 0;

    scrollProgress.style.width = progress + "%";

}

window.addEventListener("scroll", updateScroll, { passive: true });
updateScroll();


// ANIMAÇÃO DOS ELEMENTOS AO APARECER NA TELA

const observer = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            entry.target.classList.add("active");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12,
    rootMargin: "0px 0px -40px 0px"
});


document.querySelectorAll(".reveal").forEach(element => {

    observer.observe(element);

});


// CONTADORES ANIMADOS

const counters = document.querySelectorAll(".counter");

function animateCounter(counter) {

    const target = parseFloat(counter.dataset.target);
    const decimals = parseInt(counter.dataset.decimals || "0", 10);
    const duration = 1600;
    let startTime = null;

    function step(timestamp) {

        if (!startTime) startTime = timestamp;

        const progress = Math.min((timestamp - startTime) / duration, 1);
        const eased = 1 - Math.pow(1 - progress, 3);
        const value = target * eased;

        counter.textContent = decimals > 0
            ? value.toFixed(decimals).replace(".", ",")
            : Math.round(value).toLocaleString("pt-BR");

        if (progress < 1) {
            requestAnimationFrame(step);
        } else {
            counter.textContent = decimals > 0
                ? target.toFixed(decimals).replace(".", ",")
                : Math.round(target).toLocaleString("pt-BR");
        }

    }

    requestAnimationFrame(step);

}

const counterObserver = new IntersectionObserver((entries) => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            animateCounter(entry.target);

            counterObserver.unobserve(entry.target);

        }

    });

}, { threshold: 0.6 });

counters.forEach(counter => counterObserver.observe(counter));


// PARTÍCULAS BRILHANTES NO HERO

const heroSparks = document.getElementById("heroSparks");
const prefersReducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

if (heroSparks && !prefersReducedMotion) {

    const sparkCount = window.innerWidth < 768 ? 10 : 18;

    for (let i = 0; i < sparkCount; i++) {

        const spark = document.createElement("span");
        spark.className = "spark";

        const size = 2 + Math.random() * 4;

        spark.style.left = Math.random() * 100 + "%";
        spark.style.top = Math.random() * 100 + "%";
        spark.style.width = size + "px";
        spark.style.height = size + "px";
        spark.style.animationDelay = (Math.random() * 4).toFixed(2) + "s";
        spark.style.animationDuration = (3 + Math.random() * 3).toFixed(2) + "s";

        heroSparks.appendChild(spark);

    }

}


// PARALLAX SUAVE NO HERO (MOUSE)

const heroVisual = document.getElementById("heroVisual");
const heroPhone = document.getElementById("heroPhone");

if (heroVisual && heroPhone && !prefersReducedMotion && window.matchMedia("(hover: hover)").matches) {

    heroVisual.addEventListener("mousemove", (event) => {

        const rect = heroVisual.getBoundingClientRect();

        const x = (event.clientX - rect.left) / rect.width - 0.5;
        const y = (event.clientY - rect.top) / rect.height - 0.5;

        heroPhone.style.translate = `${x * 26}px ${y * 22}px`;

        const rings = heroVisual.querySelectorAll(".ring");

        rings.forEach((ring, index) => {
            const depth = (index + 1) * 10;
            ring.style.translate = `${x * depth}px ${y * depth}px`;
        });

    });

    heroVisual.addEventListener("mouseleave", () => {

        heroPhone.style.translate = "0px 0px";

        heroVisual.querySelectorAll(".ring").forEach(ring => {
            ring.style.translate = "0px 0px";
        });

    });

}


// HOLOFOTE QUE SEGUE O MOUSE NOS CARDS DE SERVIÇO

document.querySelectorAll(".service-card").forEach(card => {

    card.addEventListener("mousemove", (event) => {

        const rect = card.getBoundingClientRect();

        card.style.setProperty("--mx", (event.clientX - rect.left) + "px");
        card.style.setProperty("--my", (event.clientY - rect.top) + "px");

    });

});


// ANO AUTOMÁTICO NO RODAPÉ

document.getElementById("year").textContent = new Date().getFullYear();


// LINKS DO WHATSAPP
// Substitua o número de demonstração pelo número real da loja.
