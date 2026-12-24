
let totalExpenses = 0;

function addExpense() {
    const nameInput = document.getElementById("expenseName");
    const amountInput = document.getElementById("expenseAmount");

    const name = nameInput.value.trim();
    const amount = Number(amountInput.value);

    if (name === "" || amount <= 0 || !Number.isFinite(amount)) {
        alert("Please enter a valid expense name and amount.");
        return;
    }

    const expenseList = document.getElementById("expenseList");

    const listItem = document.createElement("li");

    const expenseText = document.createElement("span");
    expenseText.textContent = `${name} - ₹${amount.toFixed(2)}`;

    const deleteButton = document.createElement("button");
    deleteButton.textContent = "Delete";
    deleteButton.className = "delete-btn";

    deleteButton.onclick = function () {
        totalExpenses -= amount;
        document.getElementById("total").textContent =
            totalExpenses.toFixed(2);

        listItem.remove();
    };

    listItem.appendChild(expenseText);
    listItem.appendChild(deleteButton);

    expenseList.appendChild(listItem);

    totalExpenses += amount;

    document.getElementById("total").textContent =
        totalExpenses.toFixed(2);

    nameInput.value = "";
    amountInput.value = "";
}
