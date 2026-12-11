// Copy email to clipboard
const copyBtn = document.getElementById('copy-btn');
const emailText = document.getElementById('email-text').innerText;

copyBtn.addEventListener('click', () => {
  navigator.clipboard.writeText(emailText);
  copyBtn.innerText = 'Copied!';
  setTimeout(() => {
    copyBtn.innerText = 'Copy Email';
  }, 2000);
});

// Mobile menu toggle
const menuToggle = document.getElementById('menu-toggle');
const navLinks = document.getElementById('nav-links');

menuToggle.addEventListener('click', () => {
  navLinks.classList.toggle('active');
});

// Light / Dark mode toggle
const themeToggle = document.getElementById('theme-toggle');
const savedTheme = localStorage.getItem('portfolio-theme');

function applyTheme(theme) {
  if (theme === 'light') {
    document.body.classList.add('light-mode');
    themeToggle.innerText = '🌙';
  } else {
    document.body.classList.remove('light-mode');
    themeToggle.innerText = '☀️';
  }
}

if (savedTheme) {
  applyTheme(savedTheme);
}

themeToggle.addEventListener('click', () => {
  const isLight = document.body.classList.contains('light-mode');
  const nextTheme = isLight ? 'dark' : 'light';
  localStorage.setItem('portfolio-theme', nextTheme);
  applyTheme(nextTheme);
});