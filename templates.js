/* ==========================================================
   templates.js
   Controls the carousel on business.html and the folder
   on Contact.html. This file is loaded at the bottom
   of both pages, after the HTML has been created.
   ========================================================== */

// Check whether the visitor's device asks for less animation.
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");


/* ==================== Business page: carousel ==================== */
const carousel = document.querySelector(".template-carousel");

// The carousel only exists on business.html.
if (carousel) {
    const track = carousel.querySelector(".template-track");
    const previousButton = carousel.querySelector(".template-prev");
    const nextButton = carousel.querySelector(".template-next");
    const pauseButton = carousel.querySelector(".template-pause");
    const originalSlides = Array.from(track.children);
    const count = originalSlides.length;

    // Add a copy of the 10 cards before and after the original cards.
    // This lets the carousel loop smoothly in both directions.
    function addCopies(atBeginning) {
        originalSlides.forEach(function (slide) {
            const copy = slide.cloneNode(true);

            // Screen readers and the Tab key skip these duplicate cards.
            copy.setAttribute("aria-hidden", "true");
            copy.inert = true;

            if (atBeginning) {
                track.insertBefore(copy, originalSlides[0]);
            } else {
                track.appendChild(copy);
            }
        });
    }

    addCopies(true);
    addCopies(false);

    let hovering = false;
    let focusPaused = false;
    let manuallyPaused = false;
    let touching = false;
    let resumeAfter = 0;
    let isAnimating = false;
    let animationId = 0;
    let settleTimer = 0;
    let targetIndex = count;
    let savedIndex = count;
    let lastKnownStep = 0;

    // Distance from the start of one card to the start of the next.
    function getStep() {
        const cards = track.children;
        return cards[1].getBoundingClientRect().left - cards[0].getBoundingClientRect().left;
    }

    // Move instantly without smooth scrolling.
    function jumpTo(left) {
        track.scrollTo({ left: left, behavior: "instant" });
    }

    // When we leave the middle set of cards, jump to the identical
    // card in the middle set. The visitor does not notice this jump.
    function keepLooping() {
        const step = getStep();
        if (step <= 0) return;

        const index = track.scrollLeft / step;

        if (index >= count * 2 - 0.01) {
            jumpTo(track.scrollLeft - count * step);
        } else if (index < count - 0.01) {
            jumpTo(track.scrollLeft + count * step);
        }
    }

    // Stop a slide animation, for example when someone starts swiping.
    function stopAnimation() {
        cancelAnimationFrame(animationId);
        isAnimating = false;
    }

    // Move one card: direction is 1 for next and -1 for previous.
    function moveCarousel(direction) {
        const step = getStep();

        if (!isAnimating) {
            keepLooping();
            targetIndex = Math.round(track.scrollLeft / step);
        } else if (targetIndex >= count * 2 || targetIndex < count) {
            // Handle many quick clicks by returning to the middle set.
            const shift = targetIndex >= count * 2 ? -count : count;
            jumpTo(track.scrollLeft + shift * step);
            targetIndex += shift;
        }

        targetIndex += direction;

        const start = track.scrollLeft;
        const end = targetIndex * step;
        const startTime = performance.now();
        const duration = reducedMotion.matches ? 0 : 600;

        stopAnimation();

        if (duration === 0) {
            jumpTo(end);
            keepLooping();
            return;
        }

        isAnimating = true;

        function animate(now) {
            const progress = Math.max(0, Math.min((now - startTime) / duration, 1));

            // Start a little faster and slow down at the end.
            const eased = 1 - Math.pow(1 - progress, 3);
            jumpTo(start + (end - start) * eased);

            if (progress < 1) {
                animationId = requestAnimationFrame(animate);
            } else {
                isAnimating = false;
                keepLooping();
            }
        }

        animationId = requestAnimationFrame(animate);
    }

    // Start at the first original card.
    lastKnownStep = getStep();
    jumpTo(count * lastKnownStep);

    // Previous and next buttons.
    previousButton.addEventListener("click", function () {
        moveCarousel(-1);
        resumeAfter = performance.now() + 3500;
    });

    nextButton.addEventListener("click", function () {
        moveCarousel(1);
        resumeAfter = performance.now() + 3500;
    });

    // Arrow keys also work when the carousel row has keyboard focus.
    track.addEventListener("keydown", function (event) {
        if (event.key === "ArrowRight" || event.key === "ArrowLeft") {
            event.preventDefault();
            moveCarousel(event.key === "ArrowRight" ? 1 : -1);
            resumeAfter = performance.now() + 3500;
        }
    });

    // Pause while the mouse is over the carousel.
    carousel.addEventListener("pointerenter", function (event) {
        if (event.pointerType === "mouse") {
            hovering = true;
        }
    });

    carousel.addEventListener("pointerleave", function (event) {
        hovering = false;
    });

    // Pause while someone uses the keyboard inside the carousel.
    carousel.addEventListener("focusin", function (event) {
        focusPaused = track.contains(event.target);
        if (focusPaused) {
            stopAnimation();
        }
    });

    carousel.addEventListener("focusout", function (event) {
        focusPaused = track.contains(event.relatedTarget);
    });

    // Let visitors pause or restart automatic sliding with a button.
    function updatePauseButton() {
        pauseButton.textContent = manuallyPaused ? "Play" : "Pause";
        pauseButton.setAttribute(
            "aria-label",
            manuallyPaused ? "Play automatic sliding" : "Pause automatic sliding"
        );
    }

    pauseButton.addEventListener("click", function () {
        manuallyPaused = !manuallyPaused;
        updatePauseButton();
    });

    // Allow normal swiping, scrolling, and dragging of the scrollbar.
    track.addEventListener("pointerdown", function () {
        stopAnimation();
        touching = true;
    });

    function finishTouch() {
        if (!touching) return;
        touching = false;
        resumeAfter = performance.now() + 4000;
    }

    window.addEventListener("pointerup", finishTouch);
    window.addEventListener("pointercancel", finishTouch);
    window.addEventListener("touchend", finishTouch);
    window.addEventListener("touchcancel", finishTouch);

    // Touch screens send touchstart when a swipe begins.
    track.addEventListener("touchstart", function () {
        stopAnimation();
        touching = true;
    }, { passive: true });

    track.addEventListener("wheel", function (event) {
        if (Math.abs(event.deltaX) > 0 || event.shiftKey) {
            stopAnimation();
            resumeAfter = performance.now() + 4000;
        }
    }, { passive: true });

    // After the visitor finishes scrolling, restore the looping position.
    track.addEventListener("scroll", function () {
        const step = getStep();

        if (step > 0 && Math.abs(step - lastKnownStep) < 0.5) {
            savedIndex = track.scrollLeft / step;
        }

        clearTimeout(settleTimer);
        settleTimer = setTimeout(function () {
            if (!isAnimating && !touching) {
                keepLooping();
            }
        }, 200);
    });

    // Keep the same card in view when the window size changes.
    window.addEventListener("resize", function () {
        const index = savedIndex;
        stopAnimation();
        lastKnownStep = getStep();
        jumpTo(index * lastKnownStep);
        keepLooping();
    });

    // Automatically slide to the next card every 3.5 seconds.
    setInterval(function () {
        if (reducedMotion.matches || hovering || focusPaused ||
            manuallyPaused || touching || document.hidden ||
            performance.now() < resumeAfter) {
            return;
        }

        moveCarousel(1);
    }, 3500);
}


/* ==================== Contact page: folder ==================== */
const folder = document.getElementById("template-folder");

// The folder only exists on Contact.html.
if (folder) {
    const folderButton = document.getElementById("folder-toggle");
    const folderContents = document.getElementById("folder-contents");

    folderButton.addEventListener("click", function () {
        // If the folder is closed, open it. If it is open, close it.
        const shouldOpen = folderButton.getAttribute("aria-expanded") !== "true";

        folderButton.setAttribute("aria-expanded", String(shouldOpen));
        folder.classList.toggle("is-open", shouldOpen);
        folderContents.hidden = !shouldOpen;
    });

    // Connect the "Use This Design" buttons to the form's dropdown.
    const designSelect = document.getElementById("template-choice");
    const useButtons = folder.querySelectorAll(".folder-use");

    // Highlight the card that matches the dropdown.
    function updateSelectedDesign() {
        useButtons.forEach(function (button) {
            const selected = button.dataset.template === designSelect.value;

            button.setAttribute("aria-pressed", String(selected));
            button.textContent = selected ? "Selected" : "Use This Design";
            button.setAttribute(
                "aria-label",
                (selected ? "Selected: " : "Use This Design: ") +
                button.closest(".folder-card").querySelector("h3").textContent
            );
            button.closest(".folder-card").classList.toggle("is-selected", selected);
        });
    }

    useButtons.forEach(function (button) {
        button.addEventListener("click", function () {
            // data-template holds the value to select in the dropdown.
            designSelect.value = button.dataset.template;
            updateSelectedDesign();

            // Move to the dropdown so the visitor can confirm their choice.
            designSelect.focus({ preventScroll: true });
            designSelect.scrollIntoView({
                behavior: reducedMotion.matches ? "auto" : "smooth",
                block: "center"
            });
        });
    });

    // Update the highlight if the visitor changes the dropdown directly.
    designSelect.addEventListener("change", updateSelectedDesign);

    // Restore the highlight if the browser remembers a previous form choice.
    window.addEventListener("pageshow", updateSelectedDesign);
}
