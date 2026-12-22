
document.addEventListener("DOMContentLoaded", () => {

    const params = new URLSearchParams(window.location.search);

    const categories = {
        density: {
            title: "نتائج حالات التكثيف",
            subtitle: "HAIR DENSITY"
        },
        baldness: {
            title: "نتائج حالات الصلع",
            subtitle: "BALDNESS SOLUTIONS"
        },
        scar: {
            title: "نتائج إصلاح الندبات",
            subtitle: "SCAR CAMOUFLAGE"
        }
    };

    const requestedCategory = params.get("category");

    const category = Object.hasOwn(categories, requestedCategory)
        ? requestedCategory
        : null;

    const track = document.getElementById("comparisonTrack");
    const resultsTitle = document.getElementById("resultsTitle");
    const resultsSubtitle = document.getElementById("resultsSubtitle");

    /* CATEGORY FILTER */

    if (category) {

        const data = categories[category];

        if (resultsTitle) {
            resultsTitle.textContent = data.title;
        }

        if (resultsSubtitle) {
            resultsSubtitle.textContent = data.subtitle;
        }

        document.title = `${data.title} | NASSAR SMP`;

        document.querySelectorAll(
            ".comparison-card, .reel-card, .timeline"
        ).forEach(item => {

            if (item.dataset.category !== category) {
                item.remove();
            }

        });

        const instagramSection = document.getElementById("instagram");
        const longTermSection = document.getElementById("long-term");

        if (
            instagramSection &&
            !instagramSection.querySelector(".reel-card")
        ) {
            instagramSection.style.display = "none";
        }

        if (
            longTermSection &&
            !longTermSection.querySelector(".timeline-item")
        ) {
            longTermSection.style.display = "none";
        }

    }

    /* BEFORE & AFTER SLIDER */

    const prevBtn = document.getElementById("prevCase");
    const nextBtn = document.getElementById("nextCase");
    const dotsContainer = document.getElementById("sliderDots");

    if (track && prevBtn && nextBtn && dotsContainer) {

        let cards = Array.from(track.children);
        let currentIndex = 0;

        function getVisibleCards() {

            if (window.innerWidth <= 767) return 1;

            if (window.innerWidth <= 991) return 2;

            return 3;

        }

        function getMaxIndex() {

            return Math.max(
                0,
                cards.length - getVisibleCards()
            );

        }

        function getStep() {

            if (!cards.length) return 0;

            const style = window.getComputedStyle(track);
            const gap = parseFloat(style.columnGap) || 0;

            return cards[0].getBoundingClientRect().width + gap;

        }

        function createDots() {

            dotsContainer.innerHTML = "";

            const total = getMaxIndex() + 1;

            for (let i = 0; i < total; i++) {

                const dot = document.createElement("button");

                dot.type = "button";

                dot.setAttribute(
                    "aria-label",
                    `الانتقال إلى الشريحة ${i + 1}`
                );

                dot.addEventListener("click", () => {

                    currentIndex = i;
                    updateSlider();

                });

                dotsContainer.appendChild(dot);

            }

        }

        function updateSlider() {

            currentIndex = Math.min(
                currentIndex,
                getMaxIndex()
            );

            const movement = getStep() * currentIndex;

            track.style.transform = `translateX(${movement}px)`;

            const dots = dotsContainer.querySelectorAll("button");

            dots.forEach((dot, index) => {

                dot.classList.toggle(
                    "active",
                    index === currentIndex
                );

            });

            const hasMultipleSlides = getMaxIndex() > 0;

            prevBtn.disabled = currentIndex >= getMaxIndex();
            nextBtn.disabled = currentIndex <= 0;

            prevBtn.style.opacity = prevBtn.disabled ? "0.4" : "1";
            nextBtn.style.opacity = nextBtn.disabled ? "0.4" : "1";

            prevBtn.style.display = hasMultipleSlides ? "" : "none";
            nextBtn.style.display = hasMultipleSlides ? "" : "none";

            dotsContainer.style.display = hasMultipleSlides ? "" : "none";

        }

        if (cards.length === 0) {

            const wrapper = track.closest(".comparison-wrapper");

            if (wrapper) {
                wrapper.style.display = "none";
            }

            dotsContainer.style.display = "none";

            const message = document.createElement("p");

            message.className = "text-center py-5";
            message.textContent = "سيتم إضافة نتائج هذه الحالات قريبًا.";

            document.querySelector(".results-container")?.appendChild(message);

        } else {

            prevBtn.addEventListener("click", () => {

                if (currentIndex < getMaxIndex()) {
                    currentIndex++;
                    updateSlider();
                }

            });

            nextBtn.addEventListener("click", () => {

                if (currentIndex > 0) {
                    currentIndex--;
                    updateSlider();
                }

            });

            createDots();
            updateSlider();

            let resizeTimer;

            window.addEventListener("resize", () => {

                clearTimeout(resizeTimer);

                resizeTimer = setTimeout(() => {

                    currentIndex = 0;

                    cards = Array.from(track.children);

                    createDots();
                    updateSlider();

                }, 150);

            });

        }

    }

    /* INSTAGRAM REELS */

    const reels = document.getElementById("instagramReels");
    const reelNext = document.getElementById("reelNext");
    const reelDots = document.querySelectorAll(".reel-dots span");

    if (reels && reelNext) {

        let reelIndex = 0;

        reelNext.addEventListener("click", () => {

            const cards = reels.querySelectorAll(".reel-card");

            if (cards.length <= 1) return;

            reels.appendChild(cards[0]);

            if (reelDots.length > 0) {

                reelIndex = (reelIndex + 1) % reelDots.length;

                reelDots.forEach((dot, index) => {

                    dot.classList.toggle(
                        "active",
                        index === reelIndex
                    );

                });

            }

        });

    }

    /* MOBILE NAVBAR */

    const navbar = document.getElementById("mainNavbar");

    if (navbar) {

        navbar.querySelectorAll(".nav-link").forEach(link => {

            link.addEventListener("click", () => {

                if (
                    window.innerWidth < 992 &&
                    typeof bootstrap !== "undefined"
                ) {

                    const collapse = bootstrap.Collapse.getOrCreateInstance(navbar);

                    collapse.hide();

                }

            });

        });

    }

    /* ACTIVE NAVIGATION */

    document.querySelectorAll(".nav-link").forEach(link => {

        const url = new URL(link.href, window.location.href);

        const linkCategory = url.searchParams.get("category");

        const isResultsPage = url.pathname.endsWith("/results.html");

        let isActive = false;

        if (isResultsPage) {

            if (category) {

                isActive = linkCategory === category;

            } else {

                isActive = !linkCategory && !url.hash;

            }

        }

        link.classList.toggle("active", isActive);

    });

});
