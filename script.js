
const menuBtn = document.getElementById("menu-btn");
const navLinks = document.getElementById("nav-links");
const themeToggle = document.getElementById("theme-toggle");
const backToTopBtn = document.getElementById("back-to-top");
const statsSection = document.querySelector(".stats-container");
const counters = document.querySelectorAll(".number");
const textElement = document.getElementById("typewriter-text");

const textToType = "A maior e mais organizada polícia militar do Habbo Hotel. Junte-se à elite da segurança.";
let charIndex = 0;

const observerOptions = {
    root: null,
    threshold: 0.3
};

// Função de Efeito Datilografia
function typeWriter() {
    if (textElement && charIndex < textToType.length) {
        textElement.innerHTML += textToType.charAt(charIndex);
        charIndex++;
        setTimeout(typeWriter, 50);
    }
}

// Função para animar os números
function animateCounters() {
    counters.forEach(counter => {
        counter.innerText = '0'; 
        
        const updateCounter = () => {
            const target = +counter.getAttribute("data-target");
            const current = +counter.innerText;
            const increment = target / 100; 

            if (current < target) {
                counter.innerText = Math.ceil(current + increment);
                setTimeout(updateCounter, 20);
            } else {
                counter.innerText = target;
            }
        };
        updateCounter();
    });
}

if (menuBtn && navLinks) {
    menuBtn.addEventListener("click", () => {
        navLinks.classList.toggle("show");
    });
}

if (themeToggle) {
    themeToggle.addEventListener("click", () => {
        document.body.classList.toggle("light-mode");
    });
}

if (backToTopBtn) {
    window.addEventListener("scroll", () => {
        if (window.scrollY > 300) {
            backToTopBtn.classList.add("show-btn");
        } else {
            backToTopBtn.classList.remove("show-btn");
        }
    });

    backToTopBtn.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });
}

if (textElement) {
    window.addEventListener("load", typeWriter);
}

if (statsSection) {
    const statsObserver = new IntersectionObserver((entries, observer) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                animateCounters(); 
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    statsObserver.observe(statsSection);
}