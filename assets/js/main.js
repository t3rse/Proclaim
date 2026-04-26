// Mobile nav toggle
const toggle = document.querySelector('.menu-toggle');
const navList = document.querySelector('nav ul');
if (toggle && navList) {
  toggle.addEventListener('click', () => navList.classList.toggle('open'));
}

// Close nav on link click
document.querySelectorAll('nav a').forEach(a => {
  a.addEventListener('click', () => navList && navList.classList.remove('open'));
});
