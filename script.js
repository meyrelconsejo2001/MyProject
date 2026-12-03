const root = document.documentElement;
root.classList.add('js');

// Mobile menu
const menuButton = document.getElementById('menu-toggle');
const navMenu = document.getElementById('nav-menu');

function setMenu(open) {
  navMenu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}

menuButton.addEventListener('click', () => setMenu(!navMenu.classList.contains('open')));
navMenu.addEventListener('click', (event) => {
  if (event.target.matches('a')) setMenu(false);
});

// Light / dark theme
const themeButton = document.getElementById('theme-toggle');

function setTheme(theme) {
  const dark = theme === 'dark';
  root.dataset.theme = theme;
  themeButton.textContent = dark ? 'Light mode' : 'Dark mode';
  themeButton.setAttribute('aria-pressed', String(dark));
}

let saved = null;
try { saved = localStorage.getItem('theme'); } catch (e) { /* storage blocked */ }
setTheme(saved || 'light');

themeButton.addEventListener('click', () => {
  const next = root.dataset.theme === 'dark' ? 'light' : 'dark';
  setTheme(next);
  try { localStorage.setItem('theme', next); } catch (e) { /* storage blocked */ }
});

// Footer year
document.getElementById('year').textContent = new Date().getFullYear();