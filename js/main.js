
document.addEventListener("DOMContentLoaded", () => {

    // Video CTA
    const video = document.getElementById("introVideo");
    const videoButton = document.getElementById("videoButton");

    if (video && videoButton) {

        videoButton.addEventListener("click", (e) => {
            e.preventDefault();

            video.scrollIntoView({
                behavior: "smooth",
                block: "center"
            });

            video.play().catch(() => {
                video.controls = true;
            });
        });

    }


    // Active Navbar Links
    const navLinks = document.querySelectorAll(".nav-link");

    navLinks.forEach(link => {

        link.addEventListener("click", () => {

            navLinks.forEach(item => {
                item.classList.remove("active");
            });

            link.classList.add("active");

        });

    });


    // Close Mobile Navbar after clicking a link
    const navbarCollapse = document.getElementById("mainNavbar");

    if (navbarCollapse) {

        navLinks.forEach(link => {

            link.addEventListener("click", () => {

                if (window.innerWidth < 992) {

                    const bsCollapse = bootstrap.Collapse.getInstance(navbarCollapse);

                    if (bsCollapse) {
                        bsCollapse.hide();
                    }

                }

            });

        });

    }
  const reelsContainer = document.querySelector(".instagram-reels");
    const nextButton = document.getElementById("reelNext");
    const dots = document.querySelectorAll(".reel-dots span");

    if (reelsContainer && nextButton) {

        let currentIndex = 0;

        nextButton.addEventListener("click", () => {

            const cards = reelsContainer.querySelectorAll(".reel-card");

            if (cards.length < 2) return;

            const firstCard = cards[0];

            reelsContainer.appendChild(firstCard);

            currentIndex = (currentIndex + 1) % dots.length;

            dots.forEach((dot, index) => {
                dot.classList.toggle("active", index === currentIndex);
            });

        });

    }


    // =========================
    // SMOOTH SCROLL
    // =========================

    document.querySelectorAll('a[href^="#"]').forEach(link => {

        link.addEventListener("click", function (e) {

            const targetId = this.getAttribute("href");

            if (!targetId || targetId === "#") return;

            const target = document.querySelector(targetId);

            if (target) {

                e.preventDefault();

                target.scrollIntoView({
                    behavior: "smooth",
                    block: "start"
                });

            }

        });

    });


    // =========================
    // SCROLL ACTIVE NAVBAR
    // =========================

    const sections = document.querySelectorAll("section[id]");

    window.addEventListener("scroll", () => {

        let currentSection = "";

        sections.forEach(section => {

            const sectionTop = section.offsetTop - 120;
            const sectionHeight = section.offsetHeight;

            if (
                window.scrollY >= sectionTop &&
                window.scrollY < sectionTop + sectionHeight
            ) {
                currentSection = section.id;
            }

        });

        const page = location.pathname.split("/").pop() || "index.html";

        navLinks.forEach(link => {

            const href = link.getAttribute("href") || "";

            if (href.startsWith("#") || href.startsWith(page + "#")) {

                link.classList.toggle("active", href.split("#")[1] === currentSection);

            } else if (href === page) {

                link.classList.toggle("active", currentSection === "home" || currentSection === "");

            }

        });

    });
});
