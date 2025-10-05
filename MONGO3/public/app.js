const toggleBtn = document.getElementById('themeToggle');
const themeIcon = document.getElementById('themeIcon');

toggleBtn.addEventListener('click', () => {
    const isDark = document.body.classList.toggle('light-theme');

    // Toggle icon
    themeIcon.src = isDark ? '/light_mode.svg' : '/dark_mode.svg';

    // Save theme
    localStorage.setItem('theme', isDark ? 'light' : 'dark');
});

// Load saved theme and icon on page load
window.addEventListener('DOMContentLoaded', () => {
    const savedTheme = localStorage.getItem('theme');
    if (savedTheme === 'dark') {
        document.body.classList.remove('light-theme');
        themeIcon.src = '/dark_mode.svg';
    } else {
        document.body.classList.add('light-theme');
        themeIcon.src = '/light_mode.svg';
    }
});
