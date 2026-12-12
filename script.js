
const menuBtn = document.getElementById("menuBtn");
const navLinks = document.querySelector(".nav-links");

// Mobile navigation menu
menuBtn.addEventListener("click", () => {
    navLinks.classList.toggle("active");
});

// Close menu after clicking a navigation link
document.querySelectorAll(".nav-links a").forEach(link => {
    link.addEventListener("click", () => {
        navLinks.classList.remove("active");
    });
});

// Welcome message
console.log("Welcome to Inbathamizhan's Portfolio!");
