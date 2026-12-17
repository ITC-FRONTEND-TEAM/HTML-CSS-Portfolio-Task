const root = document.documentElement;
const btn = document.getElementById('theme-toggle');
const icon = btn.querySelector('i');
const star = document.getElementById('star-img');

function applyTheme(theme) {
  root.setAttribute('data-theme', theme);
  star.src = theme === 'dark' ? 'star-white-4k.png' : 'star-light-mode (1).png';
  icon.className = theme === 'dark' ? 'fa fa-sun-o' : 'fa fa-moon-o';
  btn.setAttribute('aria-label', theme === 'dark' ? 'Switch to light mode' : 'Switch to dark mode');
  localStorage.setItem('theme', theme);
}

const saved = localStorage.getItem('theme');
const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
applyTheme(saved || (prefersDark ? 'dark' : 'light'));

btn.addEventListener('click', () => {
  applyTheme(root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark');
});


// ================================
// SCROLL REVEAL
// ================================

document.documentElement.classList.add("has-js");

const revealElements = document.querySelectorAll(".reveal");

const observer = new IntersectionObserver(
    (entries, observer) => {

        entries.forEach((entry) => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    },
    {
        threshold: 0.12
    }
);

revealElements.forEach((element, index) => {

    element.style.transitionDelay = `${(index % 3) * 0.12}s`;

    observer.observe(element);

});


// ================================
// DYNAMIC COPYRIGHT YEAR
// ================================

const yearElement = document.getElementById("current-year");

if (yearElement) {
    yearElement.textContent = new Date().getFullYear();
}
