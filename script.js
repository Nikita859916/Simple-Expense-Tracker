class SimpleExpenseTracker {
    constructor() {
        this.expenses = JSON.parse(localStorage.getItem('expenses')) || [];
        this.form = document.getElementById('expenseForm');
        this.expensesList = document.getElementById('expensesList');
        this.totalAmountEl = document.getElementById('totalAmount');
        
        this.init();
    }
    
    init() {
        this.form.addEventListener('submit', this.addExpense.bind(this));
        this.renderExpenses();
        this.updateTotal();
    }
    
    addExpense(e) {
        e.preventDefault();
        
        const description = document.getElementById('description').value.trim();
        const amount = parseFloat(document.getElementById('amount').value);
        const category = document.getElementById('category').value;
        
        if (!description || !amount || !category) {
            alert('Please fill all fields');
            return;
        }
        
        const expense = {
            id: Date.now(),
            description,
            amount,
            category,
            date: new Date().toLocaleDateString('en-IN')
        };
        
        this.expenses.unshift(expense);
        this.saveToStorage();
        this.renderExpenses();
        this.updateTotal();
        this.form.reset();
    }
    
    deleteExpense(id) {
        this.expenses = this.expenses.filter(expense => expense.id !== id);
        this.saveToStorage();
        this.renderExpenses();
        this.updateTotal();
    }
    
    renderExpenses() {
        this.expensesList.innerHTML = '';
        
        if (this.expenses.length === 0) {
            this.expensesList.innerHTML = '<p style=\"text-align: center; color: #666; padding: 20px;\">No expenses added yet</p>';
            return;
        }
        
        this.expenses.forEach(expense => {
            const li = document.createElement('li');
            li.className = 'expense-item';
            
            li.innerHTML = `
                <div class=\"expense-details\">
                    <div class=\"expense-description\">${expense.description}</div>
                    <div class=\"expense-category\">${expense.category} • ${expense.date}</div>
                </div>
                <div class=\"expense-amount\">₹${expense.amount.toFixed(2)}</div>
                <button class=\"delete-btn\" onclick=\"tracker.deleteExpense(${expense.id})\">Delete</button>
            `;
            
            this.expensesList.appendChild(li);
        });
    }
    
    updateTotal() {
        const total = this.expenses.reduce((sum, expense) => sum + expense.amount, 0);
        this.totalAmountEl.textContent = total.toFixed(2);
    }
    
    saveToStorage() {
        localStorage.setItem('expenses', JSON.stringify(this.expenses));
    }
}
const tracker = new SimpleExpenseTracker();