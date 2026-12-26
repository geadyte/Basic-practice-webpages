
const passages = [
    "The quick brown fox jumps over the lazy dog.",
    "Technology has changed the way people communicate.",
    "Learning new skills helps us grow and improve.",
    "Practice makes a person better at everything.",
    "Programming is a creative way to solve problems."
];

let timeLeft = 60;
let timer;
let started = false;

const input = document.getElementById("input");
const passage = document.getElementById("passage");

function startTest() {
    if (started) return;

    started = true;
    input.disabled = false;
    input.focus();

    timer = setInterval(() => {
        timeLeft--;
        document.getElementById("timer").textContent = timeLeft;

        if (timeLeft <= 0) {
            endTest();
        }
    }, 1000);
}

function calculateResults() {
    const original = passage.textContent;
    const typed = input.value;

    let correct = 0;

    for (let i = 0; i < typed.length && i < original.length; i++) {
        if (typed[i] === original[i]) {
            correct++;
        }
    }

    const minutes = (60 - timeLeft) / 60;
    const wpm = minutes > 0
        ? Math.round((typed.trim().split(/\s+/).filter(Boolean).length) / minutes)
        : 0;

    const accuracy = typed.length > 0
        ? Math.round((correct / typed.length) * 100)
        : 100;

    document.getElementById("wpm").textContent = wpm;
    document.getElementById("accuracy").textContent = accuracy + "%";
}

input.addEventListener("input", () => {
    calculateResults();

    if (input.value.length >= passage.textContent.length) {
        endTest();
    }
});

function endTest() {
    clearInterval(timer);
    input.disabled = true;
    started = false;
    calculateResults();

    document.getElementById("result").textContent =
        "Test completed! Great effort.";
}

function restartTest() {
    clearInterval(timer);

    timeLeft = 60;
    started = false;

    document.getElementById("timer").textContent = 60;
    document.getElementById("wpm").textContent = 0;
    document.getElementById("accuracy").textContent = "100%";
    document.getElementById("result").textContent = "";

    passage.textContent =
        passages[Math.floor(Math.random() * passages.length)];

    input.value = "";
    input.disabled = true;
}
