// Counter Page JavaScript
let counter = 0;
let history = [];
let stats = {
    increments: 0,
    decrements: 0,
    max: 0
};
let autoInterval = null;

const counterValue = document.getElementById('counter-value');
const incrementBtn = document.getElementById('increment-btn');
const decrementBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');
const historyContainer = document.getElementById('counter-history');
const clearHistoryBtn = document.getElementById('clear-history');

// Quick increment buttons
document.getElementById('increment-5').addEventListener('click', () => changeCounter(5));
document.getElementById('increment-10').addEventListener('click', () => changeCounter(10));
document.getElementById('increment-25').addEventListener('click', () => changeCounter(25));
document.getElementById('increment-100').addEventListener('click', () => changeCounter(100));

document.getElementById('decrement-5').addEventListener('click', () => changeCounter(-5));
document.getElementById('decrement-10').addEventListener('click', () => changeCounter(-10));
document.getElementById('decrement-25').addEventListener('click', () => changeCounter(-25));
document.getElementById('decrement-100').addEventListener('click', () => changeCounter(-100));

incrementBtn.addEventListener('click', () => changeCounter(1));
decrementBtn.addEventListener('click', () => changeCounter(-1));
resetBtn.addEventListener('click', () => {
    counter = 0;
    updateCounter();
    animateCounter();
});

clearHistoryBtn.addEventListener('click', () => {
    history = [];
    renderHistory();
});

// Auto counter
document.getElementById('auto-start').addEventListener('click', () => {
    if (autoInterval) {
        clearInterval(autoInterval);
        autoInterval = null;
        document.getElementById('auto-start').textContent = 'Start Auto';
    } else {
        const interval = parseInt(document.getElementById('auto-interval').value);
        autoInterval = setInterval(() => {
            changeCounter(1);
        }, interval);
        document.getElementById('auto-start').textContent = 'Stop Auto';
    }
});

document.getElementById('auto-stop').addEventListener('click', () => {
    if (!autoInterval) return;
    clearInterval(autoInterval);
    autoInterval = null;
    document.getElementById('auto-start').textContent = 'Start Auto';
});

function changeCounter(amount) {
    counter += amount;
    if (amount > 0) {
        stats.increments++;
    } else {
        stats.decrements++;
    }
    
    if (counter > stats.max) {
        stats.max = counter;
    }
    
    history.push({
        value: counter,
        change: amount > 0 ? `+${amount}` : amount,
        time: new Date().toLocaleTimeString()
    });
    
    updateCounter();
    updateStats();
    renderHistory();
    animateCounter();
}

function updateCounter() {
    counterValue.textContent = counter;
    counterValue.style.color = counter < 0 ? 'var(--danger-color)' : 'var(--primary-color)';
}

function animateCounter() {
    counterValue.style.transform = 'scale(1.3) rotate(5deg)';
    setTimeout(() => {
        counterValue.style.transform = 'scale(1) rotate(0deg)';
    }, 300);
}

function updateStats() {
    document.getElementById('stat-current').textContent = counter;
    document.getElementById('stat-increments').textContent = stats.increments;
    document.getElementById('stat-decrements').textContent = stats.decrements;
    document.getElementById('stat-max').textContent = stats.max;
}

function renderHistory() {
    if (history.length === 0) {
        historyContainer.innerHTML = '<p style="color: var(--secondary-color); text-align: center;">No history yet</p>';
        return;
    }
    
    const recentHistory = history.slice(-10).reverse();
    historyContainer.innerHTML = recentHistory.map(item => `
        <div class="history-item">
            <span class="history-value">${item.value}</span>
            <span class="history-change ${item.change.startsWith('+') ? 'positive' : 'negative'}">${item.change}</span>
            <span class="history-time">${item.time}</span>
        </div>
    `).join('');
}

// Load from localStorage
document.addEventListener('DOMContentLoaded', () => {
    const saved = localStorage.getItem('counter-data');
    if (saved) {
        const data = JSON.parse(saved);
        counter = data.counter || 0;
        history = data.history || [];
        stats = data.stats || { increments: 0, decrements: 0, max: 0 };
        updateCounter();
        updateStats();
        renderHistory();
    }
    
    // Save periodically
    setInterval(() => {
        localStorage.setItem('counter-data', JSON.stringify({
            counter,
            history: history.slice(-20),
            stats
        }));
    }, 5000);
});

