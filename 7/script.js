// Перезапуск циклу через 30 секунд. CSS-анімації також мають тривалість 30s.
const animationRoot = document.querySelector('.space');

function restartAnimation() {
  animationRoot.classList.remove('restart');
  void animationRoot.offsetWidth; // примусовий reflow для перезапуску CSS-анімацій
  animationRoot.classList.add('restart');
}

setInterval(restartAnimation, 30000);
