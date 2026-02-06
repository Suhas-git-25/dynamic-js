// Counter Component
let counter = 0;
const counterValue = document.getElementById('counter-value');
const incrementBtn = document.getElementById('increment-btn');
const decrementBtn = document.getElementById('decrement-btn');
const resetBtn = document.getElementById('reset-btn');

incrementBtn.addEventListener('click', () => {
    counter++;
    updateCounter();
    animateCounter();
});

decrementBtn.addEventListener('click', () => {
    counter--;
    updateCounter();
    animateCounter();
});

resetBtn.addEventListener('click', () => {
    counter = 0;
    updateCounter();
    animateCounter();
});

function updateCounter() {
    counterValue.textContent = counter;
}

function animateCounter() {
    counterValue.style.transform = 'scale(1.2)';
    setTimeout(() => {
        counterValue.style.transform = 'scale(1)';
    }, 200);
}

// Todo List Component
let todos = [];
let todoId = 0;
const todoInput = document.getElementById('todo-input');
const addTodoBtn = document.getElementById('add-todo-btn');
const todoList = document.getElementById('todo-list');
const todoCount = document.getElementById('todo-count');

// Load todos from localStorage
function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
        todoId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 0;
        renderTodos();
    }
}

// Save todos to localStorage
function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
}

function addTodo() {
    const text = todoInput.value.trim();
    if (text === '') {
        todoInput.style.borderColor = 'var(--danger-color)';
        setTimeout(() => {
            todoInput.style.borderColor = '';
        }, 1000);
        return;
    }

    const todo = {
        id: todoId++,
        text: text,
        completed: false
    };

    todos.push(todo);
    saveTodos();
    renderTodos();
    todoInput.value = '';
    todoInput.focus();
}

function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);
    saveTodos();
    renderTodos();
}

function toggleTodo(id) {
    const todo = todos.find(t => t.id === id);
    if (todo) {
        todo.completed = !todo.completed;
        saveTodos();
        renderTodos();
    }
}

function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach(todo => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        
        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = todo.text;
        span.addEventListener('click', () => toggleTodo(todo.id));
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'todo-delete';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
        
        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });

    updateTodoCount();
}

function updateTodoCount() {
    const count = todos.length;
    const completed = todos.filter(t => t.completed).length;
    todoCount.textContent = `${count} task${count !== 1 ? 's' : ''} (${completed} completed)`;
}

addTodoBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        addTodo();
    }
});

// Theme Switcher
const themeButtons = document.querySelectorAll('.theme-btn');
const themeName = document.getElementById('theme-name');
const body = document.body;

function setTheme(theme) {
    body.className = `${theme}-theme`;
    themeName.textContent = theme.charAt(0).toUpperCase() + theme.slice(1);
    localStorage.setItem('theme', theme);
}

function loadTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    setTheme(savedTheme);
}

themeButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        const theme = btn.getAttribute('data-theme');
        setTheme(theme);
    });
});

// Live Clock
function updateClock() {
    const now = new Date();
    const time = now.toLocaleTimeString('en-US', { hour12: false });
    const date = now.toLocaleDateString('en-US', { 
        weekday: 'long', 
        year: 'numeric', 
        month: 'long', 
        day: 'numeric' 
    });
    
    document.getElementById('time').textContent = time;
    document.getElementById('date').textContent = date;
}

setInterval(updateClock, 1000);
updateClock();

// Dynamic Content Generator
const contentInput = document.getElementById('content-input');
const generateBtn = document.getElementById('generate-btn');
const dynamicContent = document.getElementById('dynamic-content');

function generateContent() {
    const text = contentInput.value.trim();
    if (text === '') {
        dynamicContent.innerHTML = '<p style="color: var(--secondary-color);">Enter some text to generate content!</p>';
        return;
    }

    const contentItem = document.createElement('div');
    contentItem.className = 'content-item';
    contentItem.innerHTML = `
        <strong>Generated:</strong> ${text}
        <br>
        <small style="color: var(--secondary-color);">Created at ${new Date().toLocaleTimeString()}</small>
    `;
    
    dynamicContent.insertBefore(contentItem, dynamicContent.firstChild);
    contentInput.value = '';
    
    // Limit to 5 items
    while (dynamicContent.children.length > 5) {
        dynamicContent.removeChild(dynamicContent.lastChild);
    }
}

generateBtn.addEventListener('click', generateContent);
contentInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') {
        generateContent();
    }
});

// Progress Bar
let progressInterval = null;
let progressValue = 0;
const progressBar = document.getElementById('progress-bar');
const progressValueDisplay = document.getElementById('progress-value');
const progressStartBtn = document.getElementById('progress-start');
const progressResetBtn = document.getElementById('progress-reset');

function updateProgress() {
    if (progressValue < 100) {
        progressValue += 2;
        progressBar.style.width = `${progressValue}%`;
        progressValueDisplay.textContent = `${progressValue}%`;
    } else {
        clearInterval(progressInterval);
        progressInterval = null;
        progressStartBtn.textContent = 'Start';
        progressStartBtn.disabled = false;
    }
}

progressStartBtn.addEventListener('click', () => {
    if (progressInterval) {
        clearInterval(progressInterval);
        progressInterval = null;
        progressStartBtn.textContent = 'Start';
    } else {
        if (progressValue >= 100) {
            progressValue = 0;
        }
        progressInterval = setInterval(updateProgress, 50);
        progressStartBtn.textContent = 'Pause';
    }
});

progressResetBtn.addEventListener('click', () => {
    clearInterval(progressInterval);
    progressInterval = null;
    progressValue = 0;
    progressBar.style.width = '0%';
    progressValueDisplay.textContent = '0%';
    progressStartBtn.textContent = 'Start';
    progressStartBtn.disabled = false;
});

// Moving Shapes Animation Control
const shapesContainer = document.querySelector('.shapes-container');
const toggleShapesBtn = document.getElementById('toggle-shapes');
let shapesAnimating = true;

toggleShapesBtn.addEventListener('click', () => {
    shapesAnimating = !shapesAnimating;
    if (shapesAnimating) {
        shapesContainer.classList.remove('paused');
        toggleShapesBtn.textContent = 'Pause Animation';
    } else {
        shapesContainer.classList.add('paused');
        toggleShapesBtn.textContent = 'Resume Animation';
    }
});

// Bouncing Ball Animation
const bouncingBall = document.getElementById('bouncing-ball');
const toggleBallBtn = document.getElementById('toggle-ball');
let ballAnimating = false;

toggleBallBtn.addEventListener('click', () => {
    ballAnimating = !ballAnimating;
    if (ballAnimating) {
        bouncingBall.classList.add('animate');
        toggleBallBtn.textContent = 'Stop';
    } else {
        bouncingBall.classList.remove('animate');
        toggleBallBtn.textContent = 'Start';
    }
});

// Enhanced Counter Animation with Rotation
function animateCounter() {
    counterValue.style.transform = 'scale(1.2) rotate(5deg)';
    setTimeout(() => {
        counterValue.style.transform = 'scale(1) rotate(0deg)';
    }, 300);
}

// Dynamic Clock Hands Position
function updateClockHands() {
    const now = new Date();
    const hours = now.getHours() % 12;
    const minutes = now.getMinutes();
    const seconds = now.getSeconds();
    
    const hourHand = document.querySelector('.hour-hand');
    const minuteHand = document.querySelector('.minute-hand');
    const secondHand = document.querySelector('.second-hand');
    
    if (hourHand && minuteHand && secondHand) {
        const hourDeg = (hours * 30) + (minutes * 0.5);
        const minuteDeg = minutes * 6;
        const secondDeg = seconds * 6;
        
        hourHand.style.transform = `rotate(${hourDeg}deg)`;
        minuteHand.style.transform = `rotate(${minuteDeg}deg)`;
        secondHand.style.transform = `rotate(${secondDeg}deg)`;
    }
}

// Update clock hands every second
setInterval(updateClockHands, 1000);
updateClockHands();

// Add sliding animation to todo items
function renderTodos() {
    todoList.innerHTML = '';
    todos.forEach((todo, index) => {
        const li = document.createElement('li');
        li.className = `todo-item ${todo.completed ? 'completed' : ''}`;
        li.style.animationDelay = `${index * 0.1}s`;
        
        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = todo.text;
        span.addEventListener('click', () => toggleTodo(todo.id));
        
        const deleteBtn = document.createElement('button');
        deleteBtn.className = 'todo-delete';
        deleteBtn.textContent = 'Delete';
        deleteBtn.addEventListener('click', () => deleteTodo(todo.id));
        
        li.appendChild(span);
        li.appendChild(deleteBtn);
        todoList.appendChild(li);
    });

    updateTodoCount();
}

// Enhanced content generation with sliding effect
function generateContent() {
    const text = contentInput.value.trim();
    if (text === '') {
        dynamicContent.innerHTML = '<p style="color: var(--secondary-color); animation: slideIn 0.5s ease;">Enter some text to generate content!</p>';
        return;
    }

    const contentItem = document.createElement('div');
    contentItem.className = 'content-item';
    contentItem.style.animation = 'slideInFromRight 0.5s ease';
    contentItem.innerHTML = `
        <strong>Generated:</strong> ${text}
        <br>
        <small style="color: var(--secondary-color);">Created at ${new Date().toLocaleTimeString()}</small>
    `;
    
    dynamicContent.insertBefore(contentItem, dynamicContent.firstChild);
    contentInput.value = '';
    
    // Limit to 5 items
    while (dynamicContent.children.length > 5) {
        const lastChild = dynamicContent.lastChild;
        lastChild.style.animation = 'slideOut 0.3s ease';
        setTimeout(() => {
            if (lastChild.parentNode) {
                dynamicContent.removeChild(lastChild);
            }
        }, 300);
    }
}

// Initialize on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
    loadTheme();
    updateClock();
    updateClockHands();
    
    // Start bouncing ball animation automatically
    setTimeout(() => {
        ballAnimating = true;
        bouncingBall.classList.add('animate');
    }, 1000);
});

