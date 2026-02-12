// ========================
// CARROSSEL
// ========================

let slides = document.querySelectorAll(".slide");
let index = 0;

setInterval(() => {
    slides[index].classList.remove("active");
    index = (index + 1) % slides.length;
    slides[index].classList.add("active");
}, 3000);

// ========================
// CURSOR SUAVE
// ========================

const cursor = document.querySelector(".cursor-effect");

let mouseX = 0;
let mouseY = 0;

let currentX = 0;
let currentY = 0;

document.addEventListener("mousemove", (e) => {
    mouseX = e.clientX;
    mouseY = e.clientY;
});

function animateCursor() {
    currentX += (mouseX - currentX) * 0.12;
    currentY += (mouseY - currentY) * 0.12;

    cursor.style.left = currentX + "px";
    cursor.style.top = currentY + "px";

    requestAnimationFrame(animateCursor);
}

animateCursor();

// ========================
// TRANSFORMAR EM BOTÃO
// ========================

const magnetics = document.querySelectorAll(".magnetic");

magnetics.forEach((item) => {
    item.addEventListener("mouseenter", () => {
        cursor.classList.add("active");
    });

    item.addEventListener("mouseleave", () => {
        cursor.classList.remove("active");
    });

    // efeito magnético leve
    item.addEventListener("mousemove", function(e) {

        const rect = item.getBoundingClientRect();
        const offsetX = e.clientX - rect.left - rect.width / 2;
        const offsetY = e.clientY - rect.top - rect.height / 2;

        item.style.transform = `translate(${offsetX * 0.15}px, ${offsetY * 0.15}px)`;
    });

    item.addEventListener("mouseleave", function() {
        item.style.transform = "translate(0px, 0px)";
    });
});

// ========================
// EFEITO SCROLL NAVBAR
// ========================

const header = document.querySelector("header");

window.addEventListener("scroll", () => {
    if (window.scrollY > 50) {
        header.classList.add("scrolled");
    } else {
        header.classList.remove("scrolled");
    }
});

// ========================
// FADE ENTRE PÁGINAS
// ========================

// Fade in ao carregar
window.addEventListener("load", () => {
    document.body.classList.add("fade-in");
});

// Fade out ao clicar em links internos
document.querySelectorAll("a").forEach(link => {

    // só aplica para links internos (não externos)
    if (link.hostname === window.location.hostname) {

        link.addEventListener("click", function(e) {

            const href = link.getAttribute("href");

            // ignora âncoras
            if (href.startsWith("#")) return;

            e.preventDefault();

            document.body.classList.remove("fade-in");

            setTimeout(() => {
                window.location.href = href;
            }, 400); // tempo igual ao CSS
        });
    }
});


// ========================
// MARQUEE REATIVO AO SCROLL
// ========================

const marqueeLeft = document.querySelector(".marquee-left");
const marqueeRight = document.querySelector(".marquee-right");

let posLeft = 0;
let posRight = 0;

let baseSpeed = 1.2;
let scrollInfluence = 0;

function animateMarquees() {

    posLeft -= baseSpeed + scrollInfluence;
    posRight += baseSpeed + scrollInfluence;

    marqueeLeft.style.transform = `translateX(${posLeft}px)`;
    marqueeRight.style.transform = `translateX(${posRight}px)`;

    if (Math.abs(posLeft) > marqueeLeft.offsetWidth / 2) {
        posLeft = 0;
    }

    if (Math.abs(posRight) > marqueeRight.offsetWidth / 2) {
        posRight = 0;
    }

    requestAnimationFrame(animateMarquees);
}

animateMarquees();

let lastScroll = 0;

window.addEventListener("scroll", () => {

    const currentScroll = window.scrollY;
    const delta = currentScroll - lastScroll;

    scrollInfluence = delta * 0.2;

    setTimeout(() => {
        scrollInfluence = 0;
    }, 120);

    lastScroll = currentScroll;
});

const horizontalSection = document.querySelector(".horizontal-section");
const horizontalTrack = document.querySelector(".horizontal-track");
const panels = document.querySelectorAll(".panel");

function getAverageColor(img) {

    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");

    canvas.width = img.naturalWidth;
    canvas.height = img.naturalHeight;

    ctx.drawImage(img, 0, 0);

    const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
    const data = imageData.data;

    let r = 0, g = 0, b = 0;
    let count = 0;

    for (let i = 0; i < data.length; i += 40) {
        r += data[i];
        g += data[i + 1];
        b += data[i + 2];
        count++;
    }

    r = Math.floor(r / count);
    g = Math.floor(g / count);
    b = Math.floor(b / count);

    return `rgb(${r}, ${g}, ${b})`;
}

window.addEventListener("scroll", () => {

    const sectionTop = horizontalSection.offsetTop;
    const sectionHeight = horizontalSection.offsetHeight;
    const scrollY = window.scrollY;

    if (scrollY >= sectionTop && scrollY <= sectionTop + sectionHeight) {

        const progress = (scrollY - sectionTop) / sectionHeight;
        const maxTranslate = horizontalTrack.scrollWidth - window.innerWidth;

        horizontalTrack.style.transform =
            `translateX(-${progress * maxTranslate}px)`;

        const index = Math.floor(progress * panels.length);
        const safeIndex = Math.min(index, panels.length - 1);

        const img = panels[safeIndex].querySelector("img");

        if (img.complete) {
            const avgColor = getAverageColor(img);
            document.body.style.backgroundColor = avgColor;
        }
    }
});

