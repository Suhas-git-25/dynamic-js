// Games Page JavaScript

// Memory Game
let memoryCards = [];
let flippedCards = [];
let matchedPairs = 0;
let memoryScore = 0;
let matchedCards = new Set();
const memoryBoard = document.getElementById('memory-board');
const memoryScoreEl = document.getElementById('memory-score');

function initMemoryGame() {
    const symbols = ['🎯', '🎮', '🎨', '🎵', '🎪', '🎭', '🎬', '🎤'];
    memoryCards = [...symbols, ...symbols].sort(() => Math.random() - 0.5);
    flippedCards = [];
    matchedPairs = 0;
    memoryScore = 0;
    matchedCards = new Set();
    memoryScoreEl.textContent = memoryScore;
    renderMemoryBoard();
}

function renderMemoryBoard() {
    memoryBoard.innerHTML = '';
    memoryCards.forEach((symbol, index) => {
        const card = document.createElement('div');
        card.className = 'memory-card';
        card.dataset.index = index;
        card.textContent = flippedCards.includes(index) || matchedCards.has(index) ? symbol : '?';
        card.addEventListener('click', () => flipCard(index));
        memoryBoard.appendChild(card);
    });
}

function flipCard(index) {
    if (flippedCards.length >= 2 || flippedCards.includes(index) || matchedCards.has(index)) return;
    
    flippedCards.push(index);
    renderMemoryBoard();
    
    if (flippedCards.length === 2) {
        setTimeout(checkMatch, 1000);
    }
}

function checkMatch() {
    const [first, second] = flippedCards;
    if (memoryCards[first] === memoryCards[second]) {
        matchedPairs++;
        matchedCards.add(first);
        matchedCards.add(second);
        memoryScore += 10;
        memoryScoreEl.textContent = memoryScore;
        if (matchedPairs === memoryCards.length / 2) {
            alert('You won! Score: ' + memoryScore);
        }
    }
    flippedCards = [];
    renderMemoryBoard();
}

document.getElementById('memory-reset').addEventListener('click', initMemoryGame);

// Number Guessing Game
let secretNumber = Math.floor(Math.random() * 100) + 1;
let attempts = 0;
const guessInput = document.getElementById('guess-input');
const guessBtn = document.getElementById('guess-btn');
const guessFeedback = document.getElementById('guess-feedback');
const guessAttempts = document.getElementById('guess-attempts');

guessBtn.addEventListener('click', () => {
    const guess = parseInt(guessInput.value);
    if (isNaN(guess) || guess < 1 || guess > 100) {
        guessFeedback.textContent = 'Please enter a number between 1 and 100';
        guessFeedback.className = 'game-feedback error';
        return;
    }
    
    attempts++;
    guessAttempts.textContent = `Attempts: ${attempts}`;
    
    if (guess === secretNumber) {
        guessFeedback.textContent = `Correct! You guessed it in ${attempts} attempts!`;
        guessFeedback.className = 'game-feedback success';
        guessBtn.disabled = true;
    } else if (guess < secretNumber) {
        guessFeedback.textContent = 'Too low! Try again.';
        guessFeedback.className = 'game-feedback';
    } else {
        guessFeedback.textContent = 'Too high! Try again.';
        guessFeedback.className = 'game-feedback';
    }
    
    guessInput.value = '';
    guessInput.focus();
});

document.getElementById('guess-reset').addEventListener('click', () => {
    secretNumber = Math.floor(Math.random() * 100) + 1;
    attempts = 0;
    guessFeedback.textContent = '';
    guessAttempts.textContent = 'Attempts: 0';
    guessBtn.disabled = false;
    guessInput.value = '';
});

// Reaction Time Game
let reactionStartTime = null;
let reactionTimeout = null;
const reactionArea = document.getElementById('reaction-area');
const reactionResult = document.getElementById('reaction-result');
const reactionStartBtn = document.getElementById('reaction-start');

reactionStartBtn.addEventListener('click', () => {
    reactionArea.className = 'reaction-area waiting';
    reactionArea.textContent = 'Wait for green...';
    reactionResult.textContent = '';
    
    const delay = Math.random() * 3000 + 2000; // 2-5 seconds
    
    reactionTimeout = setTimeout(() => {
        reactionArea.className = 'reaction-area ready';
        reactionArea.textContent = 'CLICK NOW!';
        reactionStartTime = Date.now();
        
        reactionArea.addEventListener('click', measureReaction, { once: true });
    }, delay);
});

function measureReaction() {
    if (!reactionStartTime) return;
    
    const reactionTime = Date.now() - reactionStartTime;
    reactionResult.textContent = `Reaction time: ${reactionTime}ms`;
    reactionResult.className = 'reaction-result';
    
    if (reactionTime < 200) {
        reactionResult.textContent += ' - Amazing!';
    } else if (reactionTime < 300) {
        reactionResult.textContent += ' - Great!';
    } else if (reactionTime < 500) {
        reactionResult.textContent += ' - Good!';
    } else {
        reactionResult.textContent += ' - Keep practicing!';
    }
    
    reactionArea.className = 'reaction-area';
    reactionArea.textContent = 'Click "Start Test" to try again';
    reactionStartTime = null;
}

// Snake Game
const canvas = document.getElementById('snake-canvas');
const ctx = canvas.getContext('2d');
const gridSize = 20;
let snake = [{ x: 10, y: 10 }];
let direction = { x: 1, y: 0 };
let food = { x: 15, y: 15 };
let snakeScore = 0;
let gameLoop = null;
let gameRunning = false;

function drawSnake() {
    ctx.fillStyle = '#4a90e2';
    snake.forEach(segment => {
        ctx.fillRect(segment.x * gridSize, segment.y * gridSize, gridSize - 2, gridSize - 2);
    });
}

function drawFood() {
    ctx.fillStyle = '#dc3545';
    ctx.fillRect(food.x * gridSize, food.y * gridSize, gridSize - 2, gridSize - 2);
}

function moveSnake() {
    const head = { x: snake[0].x + direction.x, y: snake[0].y + direction.y };
    
    if (head.x < 0 || head.x >= canvas.width / gridSize || 
        head.y < 0 || head.y >= canvas.height / gridSize) {
        gameOver();
        return;
    }
    
    if (snake.some(segment => segment.x === head.x && segment.y === head.y)) {
        gameOver();
        return;
    }
    
    snake.unshift(head);
    
    if (head.x === food.x && head.y === food.y) {
        snakeScore += 10;
        document.getElementById('snake-score').textContent = snakeScore;
        spawnFood();
    } else {
        snake.pop();
    }
}

function spawnFood() {
    food = {
        x: Math.floor(Math.random() * (canvas.width / gridSize)),
        y: Math.floor(Math.random() * (canvas.height / gridSize))
    };
}

function gameOver() {
    clearInterval(gameLoop);
    gameRunning = false;
    const highScore = parseInt(localStorage.getItem('snake-high-score') || '0');
    if (snakeScore > highScore) {
        localStorage.setItem('snake-high-score', snakeScore);
        document.getElementById('snake-high-score').textContent = snakeScore;
    }
    alert(`Game Over! Score: ${snakeScore}`);
}

function gameStep() {
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    moveSnake();
    drawSnake();
    drawFood();
}

document.getElementById('snake-start').addEventListener('click', () => {
    if (gameRunning) return;
    
    snake = [{ x: 10, y: 10 }];
    direction = { x: 1, y: 0 };
    snakeScore = 0;
    document.getElementById('snake-score').textContent = snakeScore;
    spawnFood();
    gameRunning = true;
    gameLoop = setInterval(gameStep, 150);
});

document.getElementById('snake-pause').addEventListener('click', () => {
    if (gameRunning) {
        clearInterval(gameLoop);
        gameRunning = false;
    } else if (snake.length > 0) {
        gameRunning = true;
        gameLoop = setInterval(gameStep, 150);
    }
});

// Keyboard controls
document.addEventListener('keydown', (e) => {
    if (!gameRunning) return;
    
    switch(e.key) {
        case 'ArrowUp':
            e.preventDefault();
            if (direction.y === 0) direction = { x: 0, y: -1 };
            break;
        case 'ArrowDown':
            e.preventDefault();
            if (direction.y === 0) direction = { x: 0, y: 1 };
            break;
        case 'ArrowLeft':
            e.preventDefault();
            if (direction.x === 0) direction = { x: -1, y: 0 };
            break;
        case 'ArrowRight':
            e.preventDefault();
            if (direction.x === 0) direction = { x: 1, y: 0 };
            break;
    }
});

// Initialize
document.addEventListener('DOMContentLoaded', () => {
    initMemoryGame();
    const highScore = localStorage.getItem('snake-high-score') || '0';
    document.getElementById('snake-high-score').textContent = highScore;
});

