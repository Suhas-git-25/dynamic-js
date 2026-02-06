// Clock Page JavaScript
let stopwatchInterval = null;
let timerInterval = null;
let stopwatchTime = 0;
let timerTime = 0;
let timerRunning = false;

// Analog Clock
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

// Digital Clock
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
    document.getElementById('timezone').textContent = Intl.DateTimeFormat().resolvedOptions().timeZone;
}

// Stopwatch
document.getElementById('stopwatch-start').addEventListener('click', () => {
    if (stopwatchInterval) {
        clearInterval(stopwatchInterval);
        stopwatchInterval = null;
        document.getElementById('stopwatch-start').textContent = 'Start';
    } else {
        stopwatchInterval = setInterval(() => {
            stopwatchTime += 10;
            updateStopwatch();
        }, 10);
        document.getElementById('stopwatch-start').textContent = 'Pause';
    }
});

document.getElementById('stopwatch-stop').addEventListener('click', () => {
    if (stopwatchInterval) {
        clearInterval(stopwatchInterval);
        stopwatchInterval = null;
        document.getElementById('stopwatch-start').textContent = 'Start';
    }
});

document.getElementById('stopwatch-reset').addEventListener('click', () => {
    stopwatchTime = 0;
    updateStopwatch();
});

function updateStopwatch() {
    const ms = stopwatchTime % 1000;
    const seconds = Math.floor((stopwatchTime / 1000) % 60);
    const minutes = Math.floor((stopwatchTime / 60000) % 60);
    const hours = Math.floor(stopwatchTime / 3600000);
    
    document.getElementById('stopwatch-time').textContent = 
        `${String(hours).padStart(2, '0')}:${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}.${String(Math.floor(ms / 10)).padStart(2, '0')}`;
}

// Timer
document.getElementById('timer-start').addEventListener('click', () => {
    if (timerRunning) return;
    
    const minutes = parseInt(document.getElementById('timer-minutes').value) || 0;
    const seconds = parseInt(document.getElementById('timer-seconds').value) || 0;
    timerTime = (minutes * 60 + seconds) * 1000;
    
    if (timerTime <= 0) return;
    
    timerRunning = true;
    timerInterval = setInterval(() => {
        timerTime -= 1000;
        updateTimer();
        
        if (timerTime <= 0) {
            clearInterval(timerInterval);
            timerInterval = null;
            timerRunning = false;
            alert('Timer finished!');
        }
    }, 1000);
});

document.getElementById('timer-pause').addEventListener('click', () => {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
        timerRunning = false;
    }
});

document.getElementById('timer-reset').addEventListener('click', () => {
    if (timerInterval) {
        clearInterval(timerInterval);
        timerInterval = null;
    }
    timerTime = 0;
    timerRunning = false;
    updateTimer();
});

function updateTimer() {
    const totalSeconds = Math.max(0, Math.floor(timerTime / 1000));
    const minutes = Math.floor(totalSeconds / 60);
    const seconds = totalSeconds % 60;
    
    document.getElementById('timer-time').textContent = 
        `${String(minutes).padStart(2, '0')}:${String(seconds).padStart(2, '0')}`;
}

// Initialize
setInterval(updateClock, 1000);
setInterval(updateClockHands, 1000);
updateClock();
updateClockHands();

