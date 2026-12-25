
function generatePalette() {
    const colors = document.querySelectorAll(".color");
    const labels = document.querySelectorAll(".color-box span");
    const copyButtons = document.querySelectorAll(".color-box button");

    colors.forEach((color, index) => {
        const randomColor = "#" +
            Math.floor(Math.random() * 16777215)
            .toString(16).padStart(6, "0").toUpperCase();

        color.style.background = randomColor;
        labels[index].textContent = randomColor;

        copyButtons[index].onclick = () => copyColor(randomColor);
    });
}

function copyColor(color) {
    navigator.clipboard.writeText(color)
        .then(() => alert(color + " copied successfully!"))
        .catch(() => alert("Unable to copy color."));
}
