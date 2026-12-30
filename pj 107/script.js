
// Select all navigation links

const navigationLinks = document.querySelectorAll("nav a");

// Highlight the clicked navigation link

navigationLinks.forEach(link => {

    link.addEventListener("click", function() {

        navigationLinks.forEach(item => {
            item.style.color = "white";
        });

        this.style.color = "#ffd166";

    });

});

// Display a welcome message

window.addEventListener("load", function() {
    console.log("Welcome to Explore Nature!");
});

// Add a scroll effect to the navigation bar

const header = document.querySelector("header");

window.addEventListener("scroll", function() {

    if (window.scrollY > 100) {
        header.style.background = "rgba(15, 23, 42, 0.95)";
    } else {
        header.style.background = "rgba(0, 0, 0, 0.3)";
    }

});
