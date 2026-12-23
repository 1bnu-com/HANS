// ================= MOBILE MENU =================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");

menuToggle.addEventListener("click", () => {

    navMenu.classList.toggle("show");
    const isOpen = navMenu.classList.contains("show");
    menuToggle.setAttribute("aria-expanded", isOpen);
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    document.body.classList.toggle("menu-open", isOpen);

    const icon = menuToggle.querySelector("i");

    if (navMenu.classList.contains("show")) {
        icon.classList.remove("fa-bars");
        icon.classList.add("fa-xmark");
    } else {
        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        document.body.classList.remove("menu-open");
    }

});

document.addEventListener("click", event => {
    if (!navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        navMenu.classList.remove("show");
        menuToggle.querySelector("i").className = "fa-solid fa-bars";
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        document.body.classList.remove("menu-open");
    }
});


// ================= CLOSE MENU AFTER CLICK =================

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(link => {

    link.addEventListener("click", () => {

        navMenu.classList.remove("show");

        const icon = menuToggle.querySelector("i");

        icon.classList.remove("fa-xmark");
        icon.classList.add("fa-bars");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.setAttribute("aria-label", "Open navigation");
        document.body.classList.remove("menu-open");

    });

});


// ================= ACTIVE NAV =================

const sections = document.querySelectorAll("section");
const links = document.querySelectorAll("nav a");

window.addEventListener("scroll", () => {

    let current = "";

    sections.forEach(section => {

        const sectionTop = section.offsetTop - 150;

        if (scrollY >= sectionTop) {
            current = section.getAttribute("id");
        }

    });

    links.forEach(link => {

        link.classList.remove("active");

        if (link.getAttribute("href") === "#" + current) {
            link.classList.add("active");
        }

    });

});


// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-grid, .service-card, .featured-project, .experience-item, .tools-list, .contact-box"
);

const revealObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal-active");

            }

        });

    },
    {
        threshold: 0.1
    }
);

revealElements.forEach(element => {

    element.classList.add("reveal");

    revealObserver.observe(element);

});


// ================= FMB LIGHTBOX =================

const fmbPreview = document.querySelector(".fmb-preview");
const fmbLightbox = document.getElementById("fmbLightbox");
const lightboxClose = fmbLightbox.querySelector(".lightbox-close");
let previousFocus;

const closeFmbLightbox = () => {
    fmbLightbox.classList.remove("is-open");
    fmbLightbox.setAttribute("aria-hidden", "true");
    document.body.classList.remove("lightbox-open");
    previousFocus?.focus();
};

fmbPreview.addEventListener("click", () => {
    previousFocus = document.activeElement;
    fmbLightbox.classList.add("is-open");
    fmbLightbox.setAttribute("aria-hidden", "false");
    document.body.classList.add("lightbox-open");
    lightboxClose.focus();
});

lightboxClose.addEventListener("click", closeFmbLightbox);

fmbLightbox.addEventListener("click", event => {
    if (event.target === fmbLightbox) {
        closeFmbLightbox();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && fmbLightbox.classList.contains("is-open")) {
        closeFmbLightbox();
    }
});


// ================= CINEMATIC VIDEO OVERLAY =================

document.querySelectorAll(".video-preview").forEach(videoPreview => {
    const video = videoPreview.querySelector("video");
    const overlay = videoPreview.querySelector(".video-start-overlay");

    if (!overlay) {
        return;
    }

    const loadVideo = () => {
        if (video.src) {
            return;
        }

        video.src = video.dataset.video;
        video.load();
    };

    overlay.addEventListener("click", () => {
        loadVideo();
        videoPreview.classList.add("has-started");
        video.play();
    });

    video.addEventListener("click", loadVideo, { once: true });

    video.addEventListener("play", () => {
        loadVideo();
        videoPreview.classList.add("has-started");
    });
});


// ================= PAGE LOADER =================

window.addEventListener("load", () => {
    document.body.classList.add("page-ready");
    document.getElementById("pageLoader").setAttribute("aria-hidden", "true");
});