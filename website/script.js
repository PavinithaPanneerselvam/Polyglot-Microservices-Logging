
const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

// Mobile navigation menu
menuToggle.addEventListener("click", () => {
    navLinks.classList.toggle("open");
});

// Close menu after selecting a navigation link
document.querySelectorAll("#navLinks a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("open");
    });
});

// Display a message in the browser console
console.log("Polyglot Observability website loaded successfully.");
