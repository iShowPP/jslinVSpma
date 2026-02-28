document.addEventListener("DOMContentLoaded", () => {
    const steps = document.querySelectorAll(".step");
    const jasleenContainer = document.querySelector(".jasleen");
    const pammaContainer = document.querySelector(".pamma");
    const jasleenBubble = document.getElementById("jasleen-bubble");
    const pammaBubble = document.getElementById("pamma-bubble");
    const vsBadge = document.querySelector(".vs-badge");

    // Intersection Observer callback
    const handleIntersect = (entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                // Highlight the readable text block
                entry.target.classList.add("is-active");

                const speaker = entry.target.getAttribute("data-speaker");
                const text = entry.target.getAttribute("data-text");

                if (!speaker) {
                    // Final step scenario hiding both
                    jasleenContainer.classList.remove("active", "inactive");
                    pammaContainer.classList.remove("active", "inactive");
                    jasleenBubble.classList.remove("active");
                    pammaBubble.classList.remove("active");
                    vsBadge.style.opacity = '1';
                    vsBadge.style.transform = 'scale(1)';
                    return;
                }

                // Make the VS badge fade out slightly during dialogue
                vsBadge.style.opacity = '0.1';
                vsBadge.style.transform = 'scale(0.8)';

                if (speaker === "jasleen") {
                    jasleenContainer.classList.add("active");
                    jasleenContainer.classList.remove("inactive");
                    
                    pammaContainer.classList.add("inactive");
                    pammaContainer.classList.remove("active");

                    jasleenBubble.textContent = text;
                    jasleenBubble.classList.add("active");
                    pammaBubble.classList.remove("active");

                } else if (speaker === "pamma") {
                    pammaContainer.classList.add("active");
                    pammaContainer.classList.remove("inactive");
                    
                    jasleenContainer.classList.add("inactive");
                    jasleenContainer.classList.remove("active");

                    pammaBubble.textContent = text;
                    pammaBubble.classList.add("active");
                    jasleenBubble.classList.remove("active");
                }
            } else {
                entry.target.classList.remove("is-active");
            }
        });
    };

    // We want the callback to fire when a step is roughly in the center of the screen
    const observer = new IntersectionObserver(handleIntersect, {
        root: null,
        rootMargin: "-45% 0px -45% 0px",
        threshold: 0
    });

    steps.forEach(step => observer.observe(step));
});
