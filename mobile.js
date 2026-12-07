const menuButton = document.getElementById('mobile-toggle');
const sectionMenu = document.getElementById('top-nav');

function setMenu(open) {
  sectionMenu.classList.toggle('open', open);
  menuButton.setAttribute('aria-expanded', String(open));
}
menuButton.addEventListener('click', () => setMenu(!sectionMenu.classList.contains('open')));
sectionMenu.addEventListener('click', () => setMenu(false));
document.addEventListener('click', event => {
  if (!event.target.closest('.site-head')) setMenu(false);
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && sectionMenu.classList.contains('open')) {
    setMenu(false);
    menuButton.focus();
  }
});
matchMedia('(max-width: 790px)').addEventListener('change', () => setMenu(false));

document.getElementById('open-group-photo').addEventListener('click', () => openPhoto(0, photos));
const viewerFrame = document.getElementById('viewer-frame');
const zoomButton = document.querySelector('.viewer-zoom');
const viewerCount = document.querySelector('.viewer-count');

function setZoom(zoomed) {
  viewerFrame.classList.toggle('zoomed', zoomed);
  zoomButton.setAttribute('aria-pressed', String(zoomed));
  zoomButton.textContent = zoomed ? 'Снимок целиком' : 'Увеличить';
  viewerFrame.scrollLeft = zoomed ? (viewerFrame.scrollWidth - viewerFrame.clientWidth) / 2 : 0;
  viewerFrame.scrollTop = zoomed ? (viewerFrame.scrollHeight - viewerFrame.clientHeight) / 2 : 0;
}
function resetViewer() {
  setZoom(false);
  viewerFrame.parentElement.scrollTop = 0;
  viewerCount.textContent = (activeImage + 1) + ' из ' + viewedPhotos.length;
}
zoomButton.addEventListener('click', () => setZoom(!viewerFrame.classList.contains('zoomed')));
