// ================= MOBILE MENU =================

const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const menuIcon = menuToggle.querySelector("i");
const navLinks = navMenu.querySelectorAll("a");

const setMenuOpen = isOpen => {
    navMenu.classList.toggle("show", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
    menuToggle.setAttribute("aria-expanded", String(isOpen));
    menuToggle.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    menuIcon.className = isOpen ? "fa-solid fa-xmark" : "fa-solid fa-bars";
};

menuToggle.addEventListener("click", () => {
    setMenuOpen(!navMenu.classList.contains("show"));
});

document.addEventListener("click", event => {
    if (navMenu.classList.contains("show") && !navMenu.contains(event.target) && !menuToggle.contains(event.target)) {
        setMenuOpen(false);
    }
});

// Close menu after choosing a link
navLinks.forEach(link => {
    link.addEventListener("click", () => setMenuOpen(false));
});


// ================= ACTIVE NAV =================
// Throttled with requestAnimationFrame; section offsets are cached and only
// re-measured on resize/load instead of on every scroll event.

const sections = [...document.querySelectorAll("section[id]")];
let sectionOffsets = [];
let navTicking = false;

const measureSections = () => {
    sectionOffsets = sections.map(section => ({ id: section.id, top: section.offsetTop - 150 }));
};

const updateActiveNav = () => {
    navTicking = false;
    let current = "";

    for (const section of sectionOffsets) {
        if (window.scrollY >= section.top) {
            current = section.id;
        }
    }

    navLinks.forEach(link => {
        link.classList.toggle("active", link.getAttribute("href") === "#" + current);
    });
};

measureSections();
window.addEventListener("resize", measureSections, { passive: true });
window.addEventListener("load", () => { measureSections(); updateActiveNav(); });
window.addEventListener("scroll", () => {
    if (!navTicking) {
        navTicking = true;
        requestAnimationFrame(updateActiveNav);
    }
}, { passive: true });


// ================= SCROLL REVEAL =================

const revealElements = document.querySelectorAll(
    ".section-heading, .about-grid, .service-card, .featured-project, .project-card, .tools-list, .contact-box"
);

const revealObserver = new IntersectionObserver(
    entries => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("reveal-active");
                revealObserver.unobserve(entry.target);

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

    overlay.addEventListener("click", () => {
        videoPreview.classList.add("has-started");
        video.play().catch(() => {
            // Autoplay can be blocked; fall back to native controls
            videoPreview.classList.add("has-started");
        });
    });

    video.addEventListener("play", () => {
        videoPreview.classList.add("has-started");
    });
});


// ================= PROJECT MODAL =================

const projectModal = document.getElementById("projectModal");
const projectModalClose = projectModal.querySelector(".project-modal-close");
const modalVisual = document.getElementById("modalVisual");
const modalCategory = document.getElementById("modalCategory");
const modalTitle = document.getElementById("modalTitle");
const modalDescription = document.getElementById("modalDescription");
const modalRole = document.getElementById("modalRole");
const modalYear = document.getElementById("modalYear");
const modalTools = document.getElementById("modalTools");
let modalPreviousFocus;

const projectDetails = {
    social: {
        category: "05 / DIGITAL MARKETING",
        title: "Social Media Campaign",
        description: "A social-first campaign system built around clear messaging, strong visual rhythm, and content made for everyday scrolling.",
        role: "ROLE / Digital Marketing",
        year: "YEAR / 2026",
        tools: "TOOLS / Strategy, Content Planning, Social Design",
        visual: "social-visual"
    },
    branding: {
        category: "06 / DESIGN",
        title: "Brand Visual Identity",
        description: "A considered visual identity direction with a flexible mark, expressive typography, and a focused color language for brand communication.",
        role: "ROLE / Design Editor",
        year: "YEAR / 2026",
        tools: "TOOLS / Visual Design, Art Direction, Branding",
        visual: "branding-visual"
    },
    content: {
        category: "07 / CONTENT",
        title: "Creative Content",
        description: "A creative content direction combining short-form video, social layouts, and editorial typography into a consistent visual story.",
        role: "ROLE / Creative Content",
        year: "YEAR / 2026",
        tools: "TOOLS / Concept, Storytelling, Video Editing",
        visual: "content-visual"
    },
    landing: {
        category: "08 / WEB",
        title: "Landing Page",
        description: "A focused landing page concept that uses clear hierarchy, purposeful interaction, and a strong visual entry point to guide visitors.",
        role: "ROLE / Web Designer",
        year: "YEAR / 2026",
        tools: "TOOLS / HTML5, CSS3, JavaScript",
        visual: "landing-visual"
    }
};

const closeProjectModal = () => {
    projectModal.classList.remove("is-open");
    projectModal.setAttribute("aria-hidden", "true");
    document.body.classList.remove("modal-open");
    modalVisual.replaceChildren();
    modalPreviousFocus?.focus();
};

document.querySelectorAll("[data-project]").forEach(projectTrigger => {
    projectTrigger.addEventListener("click", event => {
        event.preventDefault();
        const project = projectDetails[projectTrigger.dataset.project];

        if (!project) {
            return;
        }

        modalPreviousFocus = document.activeElement;
        modalCategory.textContent = project.category;
        modalTitle.textContent = project.title;
        modalDescription.textContent = project.description;
        modalRole.textContent = project.role;
        modalYear.textContent = project.year;
        modalTools.textContent = project.tools;
        const visual = projectTrigger.closest(".project-card").querySelector(`.${project.visual}`).cloneNode(true);
        visual.removeAttribute("aria-label");
        modalVisual.append(visual);
        projectModal.classList.add("is-open");
        projectModal.setAttribute("aria-hidden", "false");
        document.body.classList.add("modal-open");
        projectModalClose.focus();
    });
});

projectModalClose.addEventListener("click", closeProjectModal);
projectModal.addEventListener("click", event => {
    if (event.target === projectModal) {
        closeProjectModal();
    }
});

document.addEventListener("keydown", event => {
    if (event.key === "Escape" && projectModal.classList.contains("is-open")) {
        closeProjectModal();
    }
});


// ================= PAGE LOADER =================
// Hide the loader once the DOM and web fonts are ready instead of waiting for
// window "load" (which also waits for the iframe preview and media).

const pageLoader = document.getElementById("pageLoader");
let pageShown = false;

const showPage = () => {
    if (pageShown) {
        return;
    }
    pageShown = true;
    document.body.classList.add("page-ready");
    pageLoader.setAttribute("aria-hidden", "true");
};

(document.fonts ? document.fonts.ready : Promise.resolve()).then(showPage);
setTimeout(showPage, 1200);
