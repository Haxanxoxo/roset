(() => {
  const hero = document.querySelector('.hero');
  const slides = Array.from(hero.querySelectorAll('.hero-slide'));
  let active = 0;
  let timer;
  let start;
  function select(step) {
    active = (active + step + slides.length) % slides.length;
    slides.forEach((slide, index) => { slide.hidden = index !== active; });
  }
  function restart() {
    clearInterval(timer);
    if (!document.hidden) timer = setInterval(() => select(1), 5000);
  }
  hero.addEventListener('touchstart', event => {
    start = null;
    if (event.touches.length !== 1 || event.target.closest('a, button, nav, .overlay-card')) return;
    const touch = event.touches[0];
    start = {x: touch.clientX, y: touch.clientY};
    clearInterval(timer);
  }, {passive: true});
  hero.addEventListener('touchend', event => {
    if (start) {
      const touch = event.changedTouches[0];
      const dx = touch.clientX - start.x;
      const dy = touch.clientY - start.y;
      if (Math.abs(dx) > 50 && Math.abs(dx) > Math.abs(dy)) select(dx < 0 ? 1 : -1);
    }
    start = null;
    restart();
  }, {passive: true});
  hero.addEventListener('touchcancel', () => {
    start = null;
    restart();
  }, {passive: true});
  document.addEventListener('visibilitychange', restart);
  restart();
})();
