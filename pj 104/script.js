
let subjects = [];

function addSubject() {
    const subjectInput = document.getElementById("subject");
    const hoursInput = document.getElementById("hours");

    const name = subjectInput.value.trim();
    const hours = Number(hoursInput.value);

    if (name === "" || !Number.isInteger(hours) || hours <= 0) {
        alert("Please enter a valid subject and study hours.");
        return;
    }

    subjects.push({
        name: name,
        hours: hours,
        completed: false
    });

    subjectInput.value = "";
    hoursInput.value = "";

    updatePlanner();
}

function toggleSubject(index) {
    subjects[index].completed = !subjects[index].completed;
    updatePlanner();
}

function deleteSubject(index) {
    subjects.splice(index, 1);
    updatePlanner();
}

function updatePlanner() {
    const list = document.getElementById("subjectList");
    list.innerHTML = "";

    let completed = 0;
    let totalHours = 0;

    subjects.forEach((subject, index) => {
        totalHours += subject.hours;

        if (subject.completed) {
            completed++;
        }

        const item = document.createElement("li");

        if (subject.completed) {
            item.classList.add("completed");
        }

        const checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = subject.completed;

        checkbox.addEventListener("change", () => {
            toggleSubject(index);
        });

        const text = document.createElement("span");
        text.textContent = subject.name + " - " + subject.hours + " hours";

        const deleteButton = document.createElement("button");
        deleteButton.textContent = "Delete";

        deleteButton.addEventListener("click", () => {
            deleteSubject(index);
        });

        item.append(checkbox, text, deleteButton);
        list.appendChild(item);
    });

    const percentage = subjects.length > 0
        ? Math.round((completed / subjects.length) * 100)
        : 0;

    document.getElementById("totalSubjects").textContent =
        subjects.length;

    document.getElementById("completedSubjects").textContent =
        completed;

    document.getElementById("totalHours").textContent =
        totalHours;

    document.getElementById("progress").style.width =
        percentage + "%";

    document.getElementById("progressText").textContent =
        percentage + "% Completed";
}

updatePlanner();
