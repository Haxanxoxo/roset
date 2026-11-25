(() => {
  const track = document.querySelector('#category-track');
  const cards = Array.from(track.children);
  function move(direction) {
    track.scrollBy({left: direction * (track.clientWidth + 18), behavior: 'smooth'});
  }
  document.querySelector('.category-prev').addEventListener('click', () => move(-1));
  document.querySelector('.category-next').addEventListener('click', () => move(1));
  let startX = 0;
  track.addEventListener('touchstart', event => { startX = event.touches[0].clientX; }, {passive:true});
  track.addEventListener('touchend', event => {
    const distance = event.changedTouches[0].clientX - startX;
    if (Math.abs(distance) > 45) move(distance < 0 ? 1 : -1);
  }, {passive:true});
})();
