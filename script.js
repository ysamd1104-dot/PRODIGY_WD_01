// ==============================
// AOS Animation
// ==============================

AOS.init({
    duration: 1000,
    once: true
});

// ==============================
// Navbar Scroll Effect
// ==============================

const navbar = document.getElementById("navbar");

window.addEventListener("scroll", () => {

    if (window.scrollY > 60) {

        navbar.classList.add("scrolled");

    } else {

        navbar.classList.remove("scrolled");

    }

});

// ==============================
// Scroll Progress Bar
// ==============================

const progressBar = document.getElementById("progress-bar");

window.addEventListener("scroll", () => {

    const scrollTop =
        document.documentElement.scrollTop;

    const scrollHeight =
        document.documentElement.scrollHeight -
        document.documentElement.clientHeight;

    const progress =
        (scrollTop / scrollHeight) * 100;

    progressBar.style.width = progress + "%";

});

// ==============================
// Back To Top Button
// ==============================

const topBtn = document.getElementById("topBtn");

window.addEventListener("scroll", () => {

    if (window.scrollY > 300) {

        topBtn.style.display = "block";

    } else {

        topBtn.style.display = "none";

    }

});

topBtn.addEventListener("click", () => {

    window.scrollTo({

        top: 0,

        behavior: "smooth"

    });

});

// ==============================
// Mobile Menu
// ==============================

const menuBtn = document.querySelector(".menu-btn");

const navLinks =
    document.querySelector(".nav-links");

menuBtn.addEventListener("click", () => {

    navLinks.classList.toggle("active");

});

document.querySelectorAll(".nav-links a")
.forEach(link => {

    link.addEventListener("click", () => {

        navLinks.classList.remove("active");

    });

});

// ==============================
// Dark Mode
// ==============================

const themeBtn =
    document.getElementById("theme-btn");

const body = document.body;

if (localStorage.getItem("theme") === "dark") {

    body.classList.add("dark");

    themeBtn.innerHTML =
        '<i class="fas fa-sun"></i>';

}

themeBtn.addEventListener("click", () => {

    body.classList.toggle("dark");

    if (body.classList.contains("dark")) {

        localStorage.setItem("theme", "dark");

        themeBtn.innerHTML =
            '<i class="fas fa-sun"></i>';

    } else {

        localStorage.setItem("theme", "light");

        themeBtn.innerHTML =
            '<i class="fas fa-moon"></i>';

    }

});

// ==============================
// Active Navigation
// ==============================

const sections =
    document.querySelectorAll("section");

const links =
    document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop =
            section.offsetTop - 150;

        if (window.pageYOffset >= sectionTop) {

            current = section.getAttribute("id");

        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (
            link.getAttribute("href") ===
            "#" + current
        ) {

            link.classList.add("active");

        }

    });

});

// ==============================
// Typing Animation
// ==============================

const words = [
    "Websites",
    "Experiences",
    "Applications",
    "Dreams"
];

let wordIndex = 0;
let letterIndex = 0;
let isDeleting = false;

const typingElement = document.getElementById("typing");

function typeEffect() {

    const currentWord = words[wordIndex];

    if (!isDeleting) {

        typingElement.textContent =
            currentWord.substring(0, letterIndex + 1);

        letterIndex++;

        if (letterIndex === currentWord.length) {

            isDeleting = true;

            setTimeout(typeEffect, 1500);

            return;

        }

    } else {

        typingElement.textContent =
            currentWord.substring(0, letterIndex - 1);

        letterIndex--;

        if (letterIndex === 0) {

            isDeleting = false;

            wordIndex++;

            if (wordIndex >= words.length) {

                wordIndex = 0;

            }

        }

    }

    setTimeout(typeEffect, isDeleting ? 70 : 120);

}

typeEffect();

// ==============================
// Animated Counters
// ==============================

const counters = document.querySelectorAll(".counter");

const observer = new IntersectionObserver(entries => {

    entries.forEach(entry => {

        if (entry.isIntersecting) {

            const counter = entry.target;

            const target =
                Number(counter.dataset.target);

            let current = 0;

            const increment = target / 120;

            function updateCounter() {

                if (current < target) {

                    current += increment;

                    counter.innerText =
                        Math.ceil(current);

                    requestAnimationFrame(updateCounter);

                } else {

                    counter.innerText = target;

                }

            }

            updateCounter();

            observer.unobserve(counter);

        }

    });

});

counters.forEach(counter => {

    observer.observe(counter);

});

// ==============================
// Contact Form
// ==============================

const contactForm =
    document.getElementById("contactForm");

contactForm.addEventListener("submit", function (e) {

    e.preventDefault();

    alert("🎉 Thank you! Your message has been sent successfully.");

    contactForm.reset();

});

// ==============================
// Hero Image Floating Animation
// ==============================

const heroImage =
    document.querySelector(".hero-right img");

if (heroImage) {

    setInterval(() => {

        heroImage.animate(

            [

                {
                    transform:
                        "translateY(0px)"
                },

                {
                    transform:
                        "translateY(-12px)"
                },

                {
                    transform:
                        "translateY(0px)"
                }

            ],

            {

                duration: 3000,

                iterations: 1

            }

        );

    }, 3000);

}

// ==============================
// Smooth Fade In
// ==============================

window.addEventListener("load", () => {

    document.body.style.opacity = "0";

    setTimeout(() => {

        document.body.style.transition =
            "opacity .8s ease";

        document.body.style.opacity = "1";

    }, 100);

});

// ==============================
// Console Message
// ==============================

console.log("%c🚀 Welcome to CodeCraft",
"color:#6d5dfc;font-size:22px;font-weight:bold;");

console.log("%cDesigned with HTML, CSS & JavaScript",
"color:#00bcd4;font-size:14px;");