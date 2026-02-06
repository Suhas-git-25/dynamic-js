// Theme Switcher
const themeButtons = document.querySelectorAll('.theme-btn');
const themeName = document.getElementById('theme-name');
const body = document.body;

function setTheme(theme) {
    body.className = `${theme}-theme`;
    if (themeName) {
        themeName.textContent = theme.charAt(0).toUpperCase() + theme.slice(1);
    }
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

// Load theme on page load
document.addEventListener('DOMContentLoaded', () => {
    loadTheme();
});

