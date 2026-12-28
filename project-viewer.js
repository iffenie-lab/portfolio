const viewer = document.querySelector('.project-viewer');
const photo = viewer.querySelector('img');
photo.onload = () => photo.style.setProperty("--image-ratio", photo.naturalWidth / photo.naturalHeight);
document.querySelectorAll('.hp-lineup a, .lex-study a').forEach(link => {
  link.addEventListener('click', event => {
    event.preventDefault();
    photo.src = link.href;
    photo.alt = link.querySelector('img').alt;
    viewer.showModal();
  });
});
viewer.querySelector('button').onclick = () => viewer.close();
viewer.onclick = event => {
  if (event.target === viewer) viewer.close();
};
