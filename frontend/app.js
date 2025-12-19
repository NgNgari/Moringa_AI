const balance = document.getElementById('total-balance');
const money_plus = document.getElementById('total-income');
const money_minus = document.getElementById('total-expense');
const list = document.getElementById('list');
const form = document.getElementById('form');
const type = document.getElementById('type');
const category = document.getElementById('category');
const amount = document.getElementById('amount');
const date = document.getElementById('date');
const description = document.getElementById('description');
const mpesaMessage = document.getElementById('mpesa-message');

// Set today's date as default
date.valueAsDate = new Date();

// Parse M-PESA Message
mpesaMessage.addEventListener('input', (e) => {
    const text = e.target.value;
    if (!text) return;

    // Regex patterns
    const amountPattern = /Ksh([\d,]+\.\d{2})\s+(?:paid|sent)\s+to/i;
    const costPattern = /Transaction cost,\s+Ksh([\d,]+\.\d{2})/i;
    const datePattern = /on\s+(\d{1,2}\/\d{1,2}\/\d{2})/i;
    const recipientPattern = /(?:paid|sent)\s+to\s+(.+?)\s+on/i;

    const amountMatch = text.match(amountPattern);
    const costMatch = text.match(costPattern);
    const dateMatch = text.match(datePattern);
    const recipientMatch = text.match(recipientPattern);

    if (amountMatch) {
        let principal = parseFloat(amountMatch[1].replace(/,/g, ''));
        let cost = 0;

        if (costMatch) {
            cost = parseFloat(costMatch[1].replace(/,/g, ''));
        }

        const totalAmount = principal + cost;
        amount.value = totalAmount.toFixed(2);

        // Auto-select 'expense' since M-PESA payments are usually expenses
        type.value = 'expense';
    }

    if (dateMatch) {
        const dateStr = dateMatch[1];
        const [day, month, year] = dateStr.split('/');
        // Assuming year is 20xx
        const fullYear = `20${year}`;
        // Format to YYYY-MM-DD for input type="date"
        const formattedDate = `${fullYear}-${month.padStart(2, '0')}-${day.padStart(2, '0')}`;
        date.value = formattedDate;
    }

    if (recipientMatch) {
        // Pre-fill description with recipient info
        description.value = `Paid to ${recipientMatch[1].trim()}`;
    }
});

async function getTransactions() {
    try {
        const res = await fetch('/api/transactions');
        const data = await res.json();
        return data;
    } catch (err) {
        console.error('Error fetching transactions:', err);
        return [];
    }
}

async function addTransaction(e) {
    e.preventDefault();

    if (category.value.trim() === '' || amount.value.trim() === '') {
        alert('Please add a category and amount');
        return;
    }

    const transaction = {
        type: type.value,
        category: category.value,
        amount: +amount.value,
        date: date.value,
        description: description.value
    };

    try {
        const res = await fetch('/api/transactions', {
            method: 'POST',
            headers: {
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(transaction)
        });

        if (res.ok) {
            init();
            category.value = '';
            amount.value = '';
            description.value = '';
        }
    } catch (err) {
        console.error('Error adding transaction:', err);
    }
}

async function removeTransaction(id) {
    try {
        await fetch(`/api/transactions/${id}`, {
            method: 'DELETE'
        });
        init();
    } catch (err) {
        console.error('Error deleting transaction:', err);
    }
}

function addTransactionDOM(transaction) {
    const sign = transaction.type === 'expense' ? '-' : '+';
    const item = document.createElement('li');

    item.classList.add(transaction.type === 'expense' ? 'minus' : 'plus');

    const formattedAmount = Math.abs(transaction.amount).toLocaleString('en-KE', { style: 'currency', currency: 'KES' });

    item.innerHTML = `
        <button class="delete-btn" onclick="removeTransaction(${transaction.id})">x</button>
        <div class="transaction-info">
            <strong>${transaction.category}</strong>
            <span>${transaction.date}</span>
        </div>
        <span>${sign}${formattedAmount}</span>
    `;

    list.appendChild(item);
}

function updateValues(transactions) {
    const amounts = transactions.map(transaction =>
        transaction.type === 'expense' ? -transaction.amount : transaction.amount
    );

    const total = amounts.reduce((acc, item) => (acc += item), 0).toFixed(2);

    const income = amounts
        .filter(item => item > 0)
        .reduce((acc, item) => (acc += item), 0)
        .toFixed(2);

    const expense = (
        amounts.filter(item => item < 0).reduce((acc, item) => (acc += item), 0) * -1
    ).toFixed(2);

    balance.innerText = `Ksh ${parseFloat(total).toLocaleString()}`;
    money_plus.innerText = `Ksh ${parseFloat(income).toLocaleString()}`;
    money_minus.innerText = `Ksh ${parseFloat(expense).toLocaleString()}`;
}

async function init() {
    list.innerHTML = '';
    const transactions = await getTransactions();
    transactions.forEach(addTransactionDOM);
    updateValues(transactions);
}

init();

form.addEventListener('submit', addTransaction);
