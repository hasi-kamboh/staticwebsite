
function showMessage() {
    alert("Welcome to Nova! Let's build your digital future.");
}

const navLinks = document.querySelectorAll(".navbar a");

navLinks.forEach(link => {
    link.addEventListener("click", function() {
        console.log("Navigating to: " + this.textContent);
    });
});

window.addEventListener("scroll", function() {
    const navbar = document.querySelector(".navbar");

    if (window.scrollY > 50) {
        navbar.style.background = "#f1f5f9";
    } else {
        navbar.style.background = "#ffffff";
    }
});
