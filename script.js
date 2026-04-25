// Budget Tracker Demo
class BudgetTracker {
    constructor() {
        this.transactions = JSON.parse(localStorage.getItem('transactions')) || [];
        this.balance = 0;
        this.income = 0;
        this.expenses = 0;
        this.init();
    }

    init() {
        this.updateDisplay();
        this.bindEvents();
    }

    bindEvents() {
        const form = document.getElementById('transaction-form');
        form.addEventListener('submit', (e) => {
            e.preventDefault();
            this.addTransaction();
        });
    }

    addTransaction() {
        const type = document.getElementById('type').value;
        const description = document.getElementById('description').value;
        const amount = parseFloat(document.getElementById('amount').value);
        const category = document.getElementById('category').value;

        if (!description || !amount) return;

        const transaction = {
            id: Date.now(),
            type,
            description,
            amount,
            category,
            date: new Date().toLocaleDateString()
        };

        this.transactions.push(transaction);
        this.saveToLocalStorage();
        this.updateDisplay();
        this.checkAlerts();

        // Reset form
        document.getElementById('transaction-form').reset();
    }

    deleteTransaction(id) {
        this.transactions = this.transactions.filter(t => t.id !== id);
        this.saveToLocalStorage();
        this.updateDisplay();
    }

    updateDisplay() {
        this.calculateTotals();
        this.renderTransactions();
        this.renderSummary();
    }

    calculateTotals() {
        this.income = this.transactions
            .filter(t => t.type === 'income')
            .reduce((sum, t) => sum + t.amount, 0);

        this.expenses = this.transactions
            .filter(t => t.type === 'expense')
            .reduce((sum, t) => sum + t.amount, 0);

        this.balance = this.income - this.expenses;
    }

    renderTransactions() {
        const list = document.getElementById('transaction-list');
        list.innerHTML = '';

        this.transactions.slice(-10).reverse().forEach(transaction => {
            const item = document.createElement('div');
            item.className = `transaction-item ${transaction.type}`;
            item.innerHTML = `
                <div>
                    <strong>${transaction.description}</strong>
                    <small>${transaction.category} • ${transaction.date}</small>
                </div>
                <div>
                    <span>${transaction.type === 'income' ? '+' : '-'}$${transaction.amount.toFixed(2)}</span>
                    <button onclick="tracker.deleteTransaction(${transaction.id})" class="delete-btn">×</button>
                </div>
            `;
            list.appendChild(item);
        });
    }

    renderSummary() {
        const summary = document.getElementById('summary');
        summary.innerHTML = `
            <h3>Summary</h3>
            <p><strong>Total Income:</strong> $${this.income.toFixed(2)}</p>
            <p><strong>Total Expenses:</strong> $${this.expenses.toFixed(2)}</p>
            <p><strong>Balance:</strong> $${this.balance.toFixed(2)}</p>
        `;
    }

    checkAlerts() {
        const budgetLimit = 100; // Example budget limit
        if (this.expenses > budgetLimit) {
            this.showAlert('Warning: You have exceeded your budget limit!');
        }
    }

    showAlert(message) {
        const alertDiv = document.createElement('div');
        alertDiv.className = 'alert';
        alertDiv.innerHTML = `
            <i class="fas fa-exclamation-triangle"></i>
            ${message}
            <button onclick="this.parentElement.remove()">×</button>
        `;
        document.body.appendChild(alertDiv);
        setTimeout(() => alertDiv.remove(), 5000);
    }

    saveToLocalStorage() {
        localStorage.setItem('transactions', JSON.stringify(this.transactions));
    }
}

// Smooth scrolling for navigation
document.querySelectorAll('nav a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function (e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// Intersection Observer for animations
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

// Observe sections for fade-in animations
document.querySelectorAll('.section').forEach(section => {
    section.style.opacity = '0';
    section.style.transform = 'translateY(30px)';
    section.style.transition = 'opacity 1s ease-out, transform 1s ease-out';
    observer.observe(section);
});

// Initialize budget tracker when DOM is loaded
document.addEventListener('DOMContentLoaded', () => {
    window.tracker = new BudgetTracker();
});

// Alert styles (added dynamically)
const alertStyles = `
    .alert {
        position: fixed;
        top: 20px;
        right: 20px;
        background: linear-gradient(135deg, #dc2626, #ef4444);
        color: white;
        padding: 15px 20px;
        border-radius: 12px;
        box-shadow: 0 10px 15px rgba(0, 0, 0, 0.1), 0 4px 6px rgba(0, 0, 0, 0.07);
        z-index: 1001;
        animation: slideIn 0.5s ease-out;
        border: 1px solid rgba(255, 255, 255, 0.2);
    }
    .alert button {
        background: none;
        border: none;
        color: white;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: 10px;
        opacity: 0.8;
        transition: opacity 0.3s;
    }
    .alert button:hover {
        opacity: 1;
    }
    @keyframes slideIn {
        from { transform: translateX(100%); opacity: 0; }
        to { transform: translateX(0); opacity: 1; }
    }
    .delete-btn {
        background: none;
        border: none;
        color: #64748b;
        font-size: 1.2rem;
        cursor: pointer;
        margin-left: 10px;
        transition: color 0.3s;
    }
    .delete-btn:hover {
        color: #dc2626;
    }
`;

const styleSheet = document.createElement('style');
styleSheet.textContent = alertStyles;
document.head.appendChild(styleSheet);