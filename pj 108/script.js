
const loginForm = document.getElementById("loginForm");
const passwordInput = document.getElementById("password");
const togglePassword = document.getElementById("togglePassword");
const message = document.getElementById("message");

// Show or hide password
togglePassword.addEventListener("click", function () {
    if (passwordInput.type === "password") {
        passwordInput.type = "text";
        togglePassword.textContent = "Hide";
    } else {
        passwordInput.type = "password";
        togglePassword.textContent = "Show";
    }
});

// Login form validation
loginForm.addEventListener("submit", function (event) {
    event.preventDefault();

    const email = document.getElementById("email").value.trim();
    const password = passwordInput.value;

    message.style.color = "#fca5a5";

    if (!email || !password) {
        message.textContent = "Please fill in all fields.";
        return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        message.textContent = "Please enter a valid email address.";
        return;
    }

    if (password.length < 6) {
        message.textContent = "Password must be at least 6 characters.";
        return;
    }

    message.style.color = "#86efac";
    message.textContent = "Form validated successfully!";

    loginForm.reset();
    passwordInput.type = "password";
    togglePassword.textContent = "Show";
});

// Forgot password demo
document.getElementById("forgotLink").addEventListener("click", function (event) {
    event.preventDefault();
    message.style.color = "#e9d5ff";
    message.textContent = "Password recovery is not connected yet.";
});
