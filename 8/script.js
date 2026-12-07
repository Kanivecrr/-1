// Parallax: background scrolls slower than foreground content.
const parallaxSections = document.querySelectorAll('.parallax');

function updateParallax() {
  const scrollY = window.scrollY || window.pageYOffset;
  parallaxSections.forEach((section) => {
    const speed = Number(section.dataset.speed || 0.3);
    const rect = section.getBoundingClientRect();
    const sectionTop = rect.top + scrollY;
    const offset = (scrollY - sectionTop) * speed;
    section.style.backgroundPosition = `center calc(50% + ${offset}px)`;
  });
}
window.addEventListener('scroll', updateParallax, { passive: true });
window.addEventListener('resize', updateParallax);
updateParallax();

// Responsive navigation
const toggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.navigation');
toggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  toggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach(link => link.addEventListener('click', () => {
  nav.classList.remove('open');
  toggle.setAttribute('aria-expanded', 'false');
}));
