// data.js
let transactions = [];

function getTransactions() {
    return JSON.parse(localStorage.getItem('transactions')) || [];
}

function setTransactions(transactions) {
    localStorage.setItem('transactions', JSON.stringify(transactions));
}

function addTransaction(description, amount, category) {
    const lastTransaction = transactions[transactions.length - 1];
    const newTransaction = {
        id: lastTransaction ? lastTransaction.id + 1 : 1,
        description,
        amount,
        category,
        date: new Date().toLocaleDateString()
    };

    transactions.push(newTransaction);
    setTransactions(transactions);
    renderTransactions();
}

function renderTransactions() {
    const transactionList = document.getElementById('transaction-list');
    transactionList.innerHTML = '';

    transactions.forEach(transaction => {
        const li = document.createElement('li');
        li.textContent = `${transaction.date}: ${transaction.description} - ${transaction.amount} in ${transaction.category}`;
        transactionList.appendChild(li);
    });
}

const addForm = document.getElementById('add-expense-form');

addForm.addEventListener('submit', (event) => {
    event.preventDefault();
    const description = addForm.elements.description.value;
    const amount = parseFloat(addForm.elements.amount.value);
    const category = addForm.elements.category.value;

    if (isNaN(amount)) {
        alert('Please enter a valid number');
        return;
    }

    addTransaction(description, amount, category);
    addForm.reset();
});

renderTransactions();

