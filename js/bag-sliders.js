function initializeBagSliders(root) {
  root.querySelectorAll('.inner-carousel-container').forEach(container => {
    const track = container.querySelector('.inner-track');
    const leftBtn = container.querySelector('.inner-nav.left');
    const rightBtn = container.querySelector('.inner-nav.right');
    const dots = container.querySelectorAll('.dot');

    if (track && leftBtn && rightBtn) {
      leftBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        track.scrollBy({left: -track.offsetWidth, behavior: 'smooth'});
      });

      rightBtn.addEventListener('click', (e) => {
        e.stopPropagation();
        track.scrollBy({left: track.offsetWidth, behavior: 'smooth'});
      });

      // Update dots on scroll
      track.addEventListener('scroll', () => {
        const index = Math.round(track.scrollLeft / track.offsetWidth);
        dots.forEach((dot, i) => {
          dot.classList.toggle('active', i === index);
        });
      });
    }
  });
}

initializeBagSliders(document);
