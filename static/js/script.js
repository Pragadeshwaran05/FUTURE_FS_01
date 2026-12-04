(function () {
    "use strict";

    // Mobile Navigation Menu
    const navToggle = document.querySelector(".nav-toggle");
    const navMenu = document.getElementById("nav-menu");
    const navBackdrop = document.getElementById("nav-backdrop");
    const navLinks = navMenu ? navMenu.querySelectorAll("a[href^='#']") : [];
    const mobileQuery = window.matchMedia("(max-width: 1024px)");

    function setMenuOpen(isOpen) {
        if (!navToggle || !navMenu) return;

        navToggle.setAttribute("aria-expanded", String(isOpen));
        navMenu.classList.toggle("is-open", isOpen);

        if (navBackdrop) {
            navBackdrop.classList.toggle("is-open", isOpen);
            navBackdrop.setAttribute("aria-hidden", String(!isOpen));
        }

        document.body.classList.toggle("menu-open", isOpen);
    }

    if (navToggle && navMenu) {
        navToggle.addEventListener("click", () => {
            const isCurrentlyOpen = navToggle.getAttribute("aria-expanded") === "true";
            setMenuOpen(!isCurrentlyOpen);
        });

        navLinks.forEach((link) => {
            link.addEventListener("click", () => {
                if (mobileQuery.matches) {
                    setMenuOpen(false);
                }
            });
        });

        if (navBackdrop) {
            navBackdrop.addEventListener("click", () => setMenuOpen(false));
        }

        document.addEventListener("keydown", (event) => {
            if (event.key === "Escape" && navMenu.classList.contains("is-open")) {
                setMenuOpen(false);
                navToggle.focus();
            }
        });

        document.addEventListener("click", (event) => {
            if (
                mobileQuery.matches &&
                navMenu.classList.contains("is-open") &&
                !navMenu.contains(event.target) &&
                !navToggle.contains(event.target)
            ) {
                setMenuOpen(false);
            }
        });

        mobileQuery.addEventListener("change", (event) => {
            if (!event.matches) {
                setMenuOpen(false);
            }
        });
    }

    // Active Navigation Link Highlighting on Scroll
    const sections = document.querySelectorAll("section[id]");
    const menuSectionLinks = document.querySelectorAll(".navbar ul li a[href^='#']");

    function updateActiveLink() {
        if (!sections.length || !menuSectionLinks.length) return;

        const scrollPos = window.scrollY + 140;
        let currentId = sections[0].getAttribute("id");

        sections.forEach((section) => {
            const top = section.offsetTop;
            if (scrollPos >= top) {
                currentId = section.getAttribute("id");
            }
        });

        menuSectionLinks.forEach((link) => {
            const targetId = link.getAttribute("href").slice(1);
            link.classList.toggle("active", targetId === currentId);
        });
    }

    window.addEventListener("scroll", updateActiveLink, { passive: true });
    updateActiveLink();

    // Cursor Glow (only on fine pointer devices, non-touch)
    const finePointerQuery = window.matchMedia("(hover: hover) and (pointer: fine)");
    if (finePointerQuery.matches) {
        const glow = document.createElement("div");
        glow.setAttribute("aria-hidden", "true");
        glow.style.position = "fixed";
        glow.style.width = "300px";
        glow.style.height = "300px";
        glow.style.borderRadius = "50%";
        glow.style.pointerEvents = "none";
        glow.style.background = "radial-gradient(circle, #2563eb55, transparent 70%)";
        glow.style.transform = "translate(-50%, -50%)";
        glow.style.zIndex = "-1";
        glow.style.left = "-999px";
        glow.style.top = "-999px";
        document.body.appendChild(glow);

        document.addEventListener(
            "mousemove",
            (event) => {
                glow.style.left = event.clientX + "px";
                glow.style.top = event.clientY + "px";
            },
            { passive: true }
        );
    }
})();
