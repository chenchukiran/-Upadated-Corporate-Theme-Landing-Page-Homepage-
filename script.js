// =========================
// HERO SLIDER
// =========================

const slides = document.querySelectorAll(".slide");

let index = 0;

function showSlide(i) {

    slides.forEach(slide => {
        slide.classList.remove("active");
    });

    slides[i].classList.add("active");
}

// Auto Slide
setInterval(() => {

    index++;

    if (index >= slides.length) {
        index = 0;
    }

    showSlide(index);

}, 4000);


// =========================
// HAMBURGER MENU
// =========================

const hamburgerMenu = document.getElementById("hamburgerMenu");
const mobileMenu = document.getElementById("mobileMenu");
const closeMenu = document.getElementById("closeMenu");
const mobileMenuBackdrop = document.getElementById("mobileMenuBackdrop");
const mobileNavLinks = document.querySelectorAll(".mobile-nav-link");

function closeMobileMenu() {

    hamburgerMenu.classList.remove("active");
    mobileMenu.classList.remove("active");
    mobileMenuBackdrop.classList.remove("active");
}

if (hamburgerMenu) {

    hamburgerMenu.addEventListener("click", () => {

        hamburgerMenu.classList.add("active");
        mobileMenu.classList.add("active");
        mobileMenuBackdrop.classList.add("active");

    });
}

if (closeMenu) {
    closeMenu.addEventListener("click", closeMobileMenu);
}

if (mobileMenuBackdrop) {
    mobileMenuBackdrop.addEventListener("click", closeMobileMenu);
}

mobileNavLinks.forEach(link => {

    link.addEventListener("click", closeMobileMenu);

});


// =========================
// SCROLL NAVIGATION
// =========================

const scrollUpBtn = document.getElementById("scrollUpBtn");
const scrollDownBtn = document.getElementById("scrollDownBtn");

if (scrollUpBtn) {

    scrollUpBtn.addEventListener("click", () => {

        window.scrollBy({
            top: -window.innerHeight * 0.8,
            behavior: "smooth"
        });

    });
}

if (scrollDownBtn) {

    scrollDownBtn.addEventListener("click", () => {

        window.scrollBy({
            top: window.innerHeight * 0.8,
            behavior: "smooth"
        });

    });
}