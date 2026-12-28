
// Welcome message when website loads

window.addEventListener("load", function() {
    console.log("Welcome to my Resume Website!");
});

// Navigation active link effect

const navLinks = document.querySelectorAll("nav a");

navLinks.forEach(function(link) {

    link.addEventListener("click", function() {

        navLinks.forEach(function(item) {
            item.style.color = "white";
        });

        link.style.color = "#60a5fa";

    });

});

// Contact button interaction

const contactButton = document.querySelector(".btn");

contactButton.addEventListener("click", function() {
    console.log("Contact section opened!");
});
