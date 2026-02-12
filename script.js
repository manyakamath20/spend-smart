// Get elements
const description = document.getElementById("description");
const amount = document.getElementById("amount");
const type = document.getElementById("type");
const addBtn = document.getElementById("addBtn");
const themeToggle = document.getElementById("themeToggle");
const dateInput = document.getElementById("date");
const category = document.getElementById("category");
const transactionList = document.getElementById("transactionList");
const filter = document.getElementById("filter");
const chartCanvas = document.getElementById("expenseChart");
let expenseChart;

const balance = document.getElementById("balance");
const income = document.getElementById("income");
const expense = document.getElementById("expense");

let transactions = [];
const savedTransactions = localStorage.getItem("transactions");

if (savedTransactions) {
    transactions = JSON.parse(savedTransactions);
    refreshUI();
}
const savedTheme = localStorage.getItem("theme");
if (savedTheme === "dark") {
    document.body.classList.add("dark");
    themeToggle.textContent = "☀ Light Mode";
}

// 🔹 Now call refreshUI once
refreshUI();


addBtn.addEventListener("click", function () {

    const desc = description.value;
    const amt = Number(amount.value);
    const selectedType = type.value;
    const selectedDate = dateInput.value;
    const selectedCategory = category.value;


    if (desc === "" || amt === 0) {
        alert("Please enter valid details");
        return;
    }

    const transaction = {
        id: Date.now(),
        description: desc,
        amount: amt,
        type: selectedType,
        date: selectedDate,
        category: selectedCategory
    };

    transactions.push(transaction);

    refreshUI();

    description.value = "";
    amount.value = "";
    dateInput.value = "";
});


function addTransactionToDOM(transaction) {

    const li = document.createElement("li");

   li.innerHTML = `
    <div>
        <strong>${transaction.description}</strong><br>
        ₹${transaction.amount} | ${transaction.category} | ${transaction.date}
    </div>
    <button onclick="deleteTransaction(${transaction.id})">X</button>
`;


    if (transaction.type === "income") {
        li.style.backgroundColor = "#d4edda";
    } else {
        li.style.backgroundColor = "#f8d7da";
    }

    transactionList.appendChild(li);
}

function updateSummary() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function (transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    });

    income.textContent = totalIncome;
    expense.textContent = totalExpense;
    balance.textContent = totalIncome - totalExpense;
}
function deleteTransaction(id) {

    transactions = transactions.filter(function (transaction) {
        return transaction.id !== id;
    });

    refreshUI();
}
function refreshUI() {

    transactionList.innerHTML = "";
    const selectedFilter = filter.value;
    let filteredTransactions = transactions;

    if (selectedFilter !== "all") {
        filteredTransactions = transactions.filter(function (transaction) {
            return transaction.type === selectedFilter ||
                   transaction.category === selectedFilter;
        });
    }

    filteredTransactions.forEach(function (transaction) {
        addTransactionToDOM(transaction);
    });

    updateSummary();
    updateChart();
    localStorage.setItem("transactions", JSON.stringify(transactions));

}
filter.addEventListener("change", function () {
    refreshUI();
});

// Toggle Dark Mode
themeToggle.addEventListener("click", function () {
    document.body.classList.toggle("dark");

    if (document.body.classList.contains("dark")) {
        localStorage.setItem("theme", "dark");
        themeToggle.textContent = "☀ Light Mode";
    } else {
        localStorage.setItem("theme", "light");
        themeToggle.textContent = "🌙 Dark Mode";
    }
});
function updateChart() {

    let totalIncome = 0;
    let totalExpense = 0;

    transactions.forEach(function (transaction) {
        if (transaction.type === "income") {
            totalIncome += transaction.amount;
        } else {
            totalExpense += transaction.amount;
        }
    });

    if (expenseChart) {
        expenseChart.destroy();
    }

    expenseChart = new Chart(chartCanvas, {
        type: "doughnut",
        data: {
            labels: ["Income", "Expense"],
            datasets: [{
                data: [totalIncome, totalExpense],
                backgroundColor: ["#4CAF50", "#f44336"]
            }]
        }
    });
}




