(() => {
  const slides = [...document.querySelectorAll('.testi-slide')];
  const dots = [...document.querySelectorAll('.testi-dot')];
  let active = 0;
  function show(index) {
    active = (index + slides.length) % slides.length;
    slides.forEach((slide, i) => {
      slide.hidden = i !== active;
      slide.classList.toggle('active', i === active);
    });
    dots.forEach((dot, i) => {
      dot.classList.toggle('active', i === active);
      dot.setAttribute('aria-pressed', String(i === active));
    });
  }
  document.querySelector('#testi-prev').addEventListener('click', () => show(active - 1));
  document.querySelector('#testi-next').addEventListener('click', () => show(active + 1));
  dots.forEach((dot, i) => dot.addEventListener('click', () => show(i)));
})();
