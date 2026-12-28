const carousel = document.querySelector('.ef-carousel');
const apps = [...carousel.querySelectorAll('.ef-path button')];
let current = 0;
function selectApp(index) {
  current = (index + apps.length) % apps.length;
  apps.forEach((button,i) => {
    button.setAttribute('aria-pressed', String(i === current));
    document.getElementById(button.getAttribute('aria-controls')).hidden = i !== current;
  });
}
apps.forEach((button,i) => button.onclick = () => selectApp(i));
carousel.querySelector('.ef-prev').onclick = () => selectApp(current - 1);
carousel.querySelector('.ef-next').onclick = () => selectApp(current + 1);
carousel.addEventListener('keydown', e => {
  if (!['ArrowLeft','ArrowRight'].includes(e.key)) return;
  e.preventDefault();
  selectApp(current + (e.key === 'ArrowLeft' ? -1 : 1));
  apps[current].focus({preventScroll:true});
});
let start;
carousel.addEventListener('touchstart', e => start = e.touches[0], {passive:true});
carousel.addEventListener('touchend', e => {
  if (!start) return;
  const dx = e.changedTouches[0].clientX - start.clientX;
  const dy = e.changedTouches[0].clientY - start.clientY;
  if (Math.abs(dx) > Math.max(50, Math.abs(dy)*1.5)) selectApp(current + (dx < 0 ? 1 : -1));
  start = null;
});
