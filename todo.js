// Todo List Page JavaScript
let todos = [];
let todoId = 0;
let currentFilter = 'all';
let searchQuery = '';

const todoInput = document.getElementById('todo-input');
const todoPriority = document.getElementById('todo-priority');
const addTodoBtn = document.getElementById('add-todo-btn');
const todoList = document.getElementById('todo-list');
const todoCount = document.getElementById('todo-count');
const completedCount = document.getElementById('completed-count');
const searchInput = document.getElementById('search-input');
const filterButtons = document.querySelectorAll('.filter-btn');

// Event listeners
addTodoBtn.addEventListener('click', addTodo);
todoInput.addEventListener('keypress', (e) => {
    if (e.key === 'Enter') addTodo();
});

searchInput.addEventListener('input', (e) => {
    searchQuery = e.target.value.toLowerCase();
    renderTodos();
});

filterButtons.forEach(btn => {
    btn.addEventListener('click', () => {
        filterButtons.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.getAttribute('data-filter');
        renderTodos();
    });
});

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
        priority: todoPriority.value,
        completed: false,
        createdAt: new Date().toISOString()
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

function getFilteredTodos() {
    let filtered = todos;
    
    // Apply filter
    if (currentFilter === 'active') {
        filtered = filtered.filter(t => !t.completed);
    } else if (currentFilter === 'completed') {
        filtered = filtered.filter(t => t.completed);
    }
    
    // Apply search
    if (searchQuery) {
        filtered = filtered.filter(t => 
            t.text.toLowerCase().includes(searchQuery)
        );
    }
    
    // Sort by priority
    const priorityOrder = { high: 3, medium: 2, low: 1 };
    filtered.sort((a, b) => priorityOrder[b.priority] - priorityOrder[a.priority]);
    
    return filtered;
}

function renderTodos() {
    const filtered = getFilteredTodos();
    todoList.innerHTML = '';
    
    if (filtered.length === 0) {
        todoList.innerHTML = '<p style="text-align: center; color: var(--secondary-color); padding: 20px;">No tasks found</p>';
    } else {
        filtered.forEach((todo, index) => {
            const li = document.createElement('div');
            li.className = `todo-item-card ${todo.completed ? 'completed' : ''} priority-${todo.priority}`;
            li.style.animationDelay = `${index * 0.05}s`;
            
            li.innerHTML = `
                <div class="todo-content">
                    <input type="checkbox" ${todo.completed ? 'checked' : ''} onchange="toggleTodo(${todo.id})" class="todo-checkbox">
                    <span class="todo-text">${todo.text}</span>
                    <span class="todo-priority-badge priority-${todo.priority}">${todo.priority}</span>
                </div>
                <button class="todo-delete" onclick="deleteTodo(${todo.id})">Delete</button>
            `;
            
            todoList.appendChild(li);
        });
    }

    updateStats();
}

function updateStats() {
    const total = todos.length;
    const completed = todos.filter(t => t.completed).length;
    todoCount.textContent = `${total} task${total !== 1 ? 's' : ''}`;
    completedCount.textContent = `${completed} completed`;
}

function saveTodos() {
    localStorage.setItem('todos', JSON.stringify(todos));
    if (todos.length > 0) {
        todoId = Math.max(...todos.map(t => t.id)) + 1;
    }
}

function loadTodos() {
    const savedTodos = localStorage.getItem('todos');
    if (savedTodos) {
        todos = JSON.parse(savedTodos);
        todoId = todos.length > 0 ? Math.max(...todos.map(t => t.id)) + 1 : 0;
        renderTodos();
    }
}

// Make functions global for inline handlers
window.toggleTodo = toggleTodo;
window.deleteTodo = deleteTodo;

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    loadTodos();
});

