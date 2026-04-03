const expenseInput = document.getElementById('expense-input');
const addBtn = document.getElementById('add-btn');
const expenseList = document.getElementById('expense-list');
const totalDisplay = document.getElementById('total');


let expenses = JSON.parse(localStorage.getItem('expenses')) || [];

function saveToLocalStorage() {
    localStorage.setItem('expenses', JSON.stringify(expenses));
}

function addExpense() {
    const value = expenseInput.value.trim();

    if (value === "" || isNaN(value) || Number(value) <= 0) {
        alert("Please enter a valid amount!");
        return;
    }

    const expense = {
        id: Date.now(),
        amount: Number(value)
    };

    expenses.push(expense);

    saveToLocalStorage();
    renderExpenses();
    updateTotal();

    expenseInput.value = "";
}

function deleteExpense(id) {
    expenses = expenses.filter(exp => exp.id !== id);

    saveToLocalStorage();
    renderExpenses();
    updateTotal();
}

function renderExpenses() {
    if (expenses.length === 0) {
        expenseList.innerHTML = "<p>No expenses added</p>";
        return;
    }

    expenseList.innerHTML = expenses
        .map(exp => `
            <li>
                ৳ ${exp.amount}
                <button onclick="deleteExpense(${exp.id})">❌</button>
            </li>
        `)
        .join('');
}

function updateTotal() {
    const total = expenses.reduce((sum, exp) => sum + exp.amount, 0);
    totalDisplay.textContent = total;
}

addBtn.addEventListener('click', addExpense);

expenseInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addExpense();
});

renderExpenses();
updateTotal();