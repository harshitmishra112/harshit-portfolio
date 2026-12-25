
// ============================
// 1. PRELOADER
// ============================

window.addEventListener("load", () => {

    const preloader = document.querySelector(".preloader");

    setTimeout(() => {
        preloader.classList.add("hide");
    }, 500);

});


// ============================
// 2. MOBILE NAVBAR
// ============================

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");
const navItems = document.querySelectorAll(".nav-links a");

menuToggle.addEventListener("click", () => {

    const isOpen = navLinks.classList.toggle("open");

    menuToggle.setAttribute("aria-expanded", isOpen);

});

navItems.forEach((item) => {

    item.addEventListener("click", () => {

        navLinks.classList.remove("open");
        menuToggle.setAttribute("aria-expanded", "false");

    });

});


// ============================
// 3. SCROLL REVEAL ANIMATION
// ============================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-content, .skill-card, .contact-box"
);

const observer = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            entry.target.classList.add("show");

            observer.unobserve(entry.target);

        }

    });

}, {
    threshold: 0.12
});

revealElements.forEach((element) => {

    element.classList.add("reveal");
    observer.observe(element);

});


// ============================
// 4. ACTIVE NAVIGATION
// ============================

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            navItems.forEach((link) => {
                link.classList.remove("active");
            });

            const activeLink = document.querySelector(
                `.nav-links a[href="#${entry.target.id}"]`
            );

            if (activeLink) {
                activeLink.classList.add("active");
            }

        }

    });

}, {
    rootMargin: "-30% 0px -60% 0px"
});

sections.forEach((section) => {
    sectionObserver.observe(section);
});


// ============================
// 5. NAVBAR SCROLL EFFECT
// ============================

const header = document.querySelector(".header");

window.addEventListener("scroll", () => {

    if (window.scrollY > 50) {

        header.style.background = "rgba(8,8,8,0.96)";

    } else {

        header.style.background = "rgba(8,8,8,0.85)";

    }

});
