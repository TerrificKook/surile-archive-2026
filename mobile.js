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

// Both stories remain readable when scripting is unavailable.
const familyTabs = document.querySelector('.folio-tabs');
const branchButtons = Array.from(familyTabs.querySelectorAll('button'));
familyTabs.setAttribute('role', 'tablist');
function showBranch(selected, animate) {
  for (const button of branchButtons) {
    const active = button === selected;
    const leaf = document.getElementById(button.getAttribute('aria-controls'));
    button.setAttribute('role', 'tab');
    button.setAttribute('aria-selected', String(active));
    button.tabIndex = active ? 0 : -1;
    leaf.setAttribute('role', 'tabpanel');
    leaf.setAttribute('aria-labelledby', button.id);
    leaf.hidden = !active;
    leaf.classList.toggle('revealed', active && animate);
  }
}
for (const button of branchButtons) {
  button.addEventListener('click', () => showBranch(button, true));
  button.addEventListener('keydown', event => {
    let next;
    if (event.key === 'Home') next = branchButtons[0];
    else if (event.key === 'End') next = branchButtons[branchButtons.length - 1];
    else if (['ArrowLeft', 'ArrowRight'].includes(event.key)) {
      const offset = event.key === 'ArrowLeft' ? -1 : 1;
      next = branchButtons[(branchButtons.indexOf(button) + offset + branchButtons.length) % branchButtons.length];
    } else return;
    event.preventDefault();
    showBranch(next, true);
    next.focus();
  });
}
showBranch(branchButtons[0], false);
familyTabs.hidden = false;
