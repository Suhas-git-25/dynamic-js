// Animations Page JavaScript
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

// Bouncing Ball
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

// Color Changer
const colorChanger = document.getElementById('color-changer');
const startColorBtn = document.getElementById('start-color-change');
let colorInterval = null;

startColorBtn.addEventListener('click', () => {
    if (colorInterval) {
        clearInterval(colorInterval);
        colorInterval = null;
        startColorBtn.textContent = 'Start Color Change';
    } else {
        colorInterval = setInterval(() => {
            const hue = Math.floor(Math.random() * 360);
            colorChanger.style.background = `hsl(${hue}, 70%, 60%)`;
        }, 500);
        startColorBtn.textContent = 'Stop Color Change';
    }
});

// Start bouncing ball automatically
document.addEventListener('DOMContentLoaded', () => {
    setTimeout(() => {
        ballAnimating = true;
        bouncingBall.classList.add('animate');
    }, 1000);
});

