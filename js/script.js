// ======================================
// CURRENT YEAR
// ======================================

const yearElement = document.getElementById("year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}


// ======================================
// PROJECT FILTER
// ======================================

const filterButtons =
    document.querySelectorAll(".filter-btn");

const projects =
    document.querySelectorAll(".portfolio-project");


filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        // Remove active state
        filterButtons.forEach(btn => {
            btn.classList.remove("active");
        });

        // Add active state
        button.classList.add("active");

        const filter =
            button.getAttribute("data-filter");

        projects.forEach(project => {

            const category =
                project.getAttribute("data-category");

            if (
                filter === "all" ||
                category === filter
            ) {
                project.style.display = "block";
            } else {
                project.style.display = "none";
            }

        });

    });

});



/* ==============================
   GLITTER CURSOR ANIMATION
================================ */

// Find or create glitter container
let glitterContainer = document.getElementById(
    "cursor-glitter-container"
);

if (!glitterContainer) {

    glitterContainer = document.createElement("div");

    glitterContainer.id = "cursor-glitter-container";

    document.body.appendChild(glitterContainer);

}

// Control glitter creation frequency
let lastGlitterTime = 0;

// Detect mouse movement
document.addEventListener("mousemove", function (event) {

    const currentTime = Date.now();

    if (currentTime - lastGlitterTime < 35) {
        return;
    }

    lastGlitterTime = currentTime;

    // Create star
    const star = document.createElement("span");

    star.className = "cursor-star";
    star.innerHTML = "✦";

    // Random position around pointer
    const offsetX = (Math.random() - 0.5) * 24;
    const offsetY = (Math.random() - 0.5) * 24;

    star.style.left =
        `${event.clientX + offsetX}px`;

    star.style.top =
        `${event.clientY + offsetY}px`;

    // Random star size
    star.style.fontSize =
        `${6 + Math.random() * 9}px`;

    // Add star to container
    glitterContainer.appendChild(star);

    // Remove star after animation
    star.addEventListener("animationend", function () {
        star.remove();
    });

});

