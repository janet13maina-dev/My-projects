// app.js
document.getElementById('add-expense-form').addEventListener('submit', handleFormSubmit);

function handleFormSubmit(event) {
    event.preventDefault();
    const description = document.getElementById('description').value;
    const amount = parseFloat(document.getElementById('amount').value);
    const category = document.getElementById('category').value;

    if (isNaN(amount)) {
        alert('Please enter a valid number');
        return;
    }

    addTransaction(description, amount, category);
    addForm.reset();
    renderTransactions();
}