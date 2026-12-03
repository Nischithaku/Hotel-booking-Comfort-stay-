
/* =====================================================
   STAYEASE - ABOUT PAGE JAVASCRIPT
   3D Animation | Interactive Cards | Statistics
   Vanilla JavaScript
===================================================== */

document.addEventListener("DOMContentLoaded", function () {

    /* =================================================
       1. MOBILE NAVIGATION
    ================================================= */

    const menuToggle = document.getElementById("menuToggle");
    const navLinks = document.getElementById("navLinks");

    if (menuToggle && navLinks) {

        menuToggle.addEventListener("click", function () {

            navLinks.classList.toggle("active");

            const isOpen = navLinks.classList.contains("active");

            menuToggle.setAttribute("aria-expanded", isOpen);

            menuToggle.textContent = isOpen ? "✕" : "☰";

        });

        // Close menu after selecting a navigation link

        navLinks.querySelectorAll("a").forEach(function (link) {

            link.addEventListener("click", function () {

                navLinks.classList.remove("active");

                menuToggle.textContent = "☰";

                menuToggle.setAttribute("aria-expanded", "false");

            });

        });

    }


    /* =================================================
       2. SCROLL REVEAL ANIMATION
    ================================================= */

    const revealElements = document.querySelectorAll(".reveal");

    const reducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)"
    ).matches;

    if ("IntersectionObserver" in window && !reducedMotion) {

        const revealObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        entry.target.classList.add("visible");

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.12,
                rootMargin: "0px 0px -40px 0px"
            }

        );

        revealElements.forEach(function (element) {

            revealObserver.observe(element);

        });

    } else {

        revealElements.forEach(function (element) {

            element.classList.add("visible");

        });

    }


    /* =================================================
       3. 3D HERO IMAGE ANIMATION
    ================================================= */

    const aboutScene = document.getElementById("about3DScene");

    const aboutImage = document.getElementById("aboutImageFrame");

    if (aboutScene && aboutImage && !reducedMotion) {

        aboutScene.addEventListener("mousemove", function (event) {

            const bounds = aboutScene.getBoundingClientRect();

            const mouseX = event.clientX - bounds.left;

            const mouseY = event.clientY - bounds.top;

            const centerX = bounds.width / 2;

            const centerY = bounds.height / 2;

            const rotateY = ((mouseX - centerX) / centerX) * 10;

            const rotateX = ((centerY - mouseY) / centerY) * 8;

            aboutImage.style.transform =
                "perspective(1100px) rotateX(" +
                rotateX +
                "deg) rotateY(" +
                rotateY +
                "deg) scale3d(1.02, 1.02, 1.02)";

        });

        aboutScene.addEventListener("mouseleave", function () {

            aboutImage.style.transform =
                "perspective(1100px) rotateX(0deg) rotateY(0deg) scale3d(1, 1, 1)";

        });

    }


    /* =================================================
       4. 3D INTERACTIVE PURPOSE CARDS
    ================================================= */

    const tiltCards = document.querySelectorAll("[data-tilt]");

    if (!reducedMotion) {

        tiltCards.forEach(function (card) {

            card.addEventListener("mousemove", function (event) {

                const bounds = card.getBoundingClientRect();

                const x = event.clientX - bounds.left;

                const y = event.clientY - bounds.top;

                const centerX = bounds.width / 2;

                const centerY = bounds.height / 2;

                const rotateX = ((centerY - y) / centerY) * 7;

                const rotateY = ((x - centerX) / centerX) * 7;

                card.style.transform =
                    "perspective(900px) rotateX(" +
                    rotateX +
                    "deg) rotateY(" +
                    rotateY +
                    "deg) translateY(-5px)";

            });

            card.addEventListener("mouseleave", function () {

                card.style.transform =
                    "perspective(900px) rotateX(0deg) rotateY(0deg) translateY(0px)";

            });

        });

    }


    /* =================================================
       5. ANIMATED STATISTICS
    ================================================= */

    const statNumbers = document.querySelectorAll(".about-stat-number");

    function animateCounter(element) {

        const target = Number(element.dataset.target);

        if (!Number.isFinite(target)) {
            return;
        }

        if (reducedMotion) {

            element.textContent = target;

            return;

        }

        const duration = 1600;

        const startTime = performance.now();

        function updateCounter(currentTime) {

            const elapsed = currentTime - startTime;

            const progress = Math.min(elapsed / duration, 1);

            // Smooth ease-out animation

            const easedProgress = 1 - Math.pow(1 - progress, 4);

            const currentValue = Math.floor(
                target * easedProgress
            );

            element.textContent = currentValue;

            if (progress < 1) {

                requestAnimationFrame(updateCounter);

            } else {

                element.textContent = target;

            }

        }

        requestAnimationFrame(updateCounter);

    }


    if ("IntersectionObserver" in window) {

        const statsObserver = new IntersectionObserver(

            function (entries, observer) {

                entries.forEach(function (entry) {

                    if (entry.isIntersecting) {

                        animateCounter(entry.target);

                        observer.unobserve(entry.target);

                    }

                });

            },

            {
                threshold: 0.5
            }

        );

        statNumbers.forEach(function (number) {

            statsObserver.observe(number);

        });

    } else {

        statNumbers.forEach(function (number) {

            number.textContent = number.dataset.target;

        });

    }


    /* =================================================
       6. BENEFIT CARD MOUSE GLOW
    ================================================= */

    const benefitCards = document.querySelectorAll(
        ".about-benefit-item"
    );

    if (!reducedMotion) {

        benefitCards.forEach(function (card) {

            card.addEventListener("mousemove", function (event) {

                const bounds = card.getBoundingClientRect();

                const x = event.clientX - bounds.left;

                const y = event.clientY - bounds.top;

                card.style.setProperty("--mouse-x", x + "px");

                card.style.setProperty("--mouse-y", y + "px");

            });

        });

    }


    /* =================================================
       7. IMAGE PARALLAX EFFECT
    ================================================= */

    const destinationImage = document.querySelector(
        ".about-destination-image img"
    );

    const destinationSection = document.querySelector(
        ".about-destination-section"
    );

    if (
        destinationImage &&
        destinationSection &&
        !reducedMotion
    ) {

        let ticking = false;

        window.addEventListener("scroll", function () {

            if (!ticking) {

                window.requestAnimationFrame(function () {

                    const rect = destinationSection.getBoundingClientRect();

                    const windowHeight = window.innerHeight;

                    if (
                        rect.top < windowHeight &&
                        rect.bottom > 0
                    ) {

                        const movement = (windowHeight - rect.top) * 0.035;

                        destinationImage.style.transform =
                            "translateY(" + movement + "px) scale(1.08)";

                    }

                    ticking = false;

                });

                ticking = true;

            }

        }, { passive: true });

    }


    /* =================================================
       8. ACTIVE NAVIGATION LINK
    ================================================= */

    const currentPage = window.location.pathname
        .split("/")
        .pop();

    document.querySelectorAll(".nav-links a").forEach(function (link) {

        const linkPage = link.getAttribute("href");

        if (linkPage === currentPage) {

            link.classList.add("active");

        }

    });


    /* =================================================
       9. PAGE INITIALIZATION
    ================================================= */

    document.body.classList.add("about-page-loaded");

    console.log("StayEase About Page Initialized Successfully");

});
