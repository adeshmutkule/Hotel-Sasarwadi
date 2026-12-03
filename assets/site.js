document.documentElement.dataset.page = [...document.body.classList].find(name => name.startsWith('page-'))?.slice(5) || '';
document.documentElement.classList.add('js');
document.querySelectorAll(
  'main > section:not(.hero) .section-heading:not(.reveal), ' +
  'main > section:not(.hero) .contact-branches-heading:not(.reveal), ' +
  'main > section:not(.hero) .branch-list-heading:not(.reveal), ' +
  'main > section:not(.hero) .contact-feedback-layout:not(.reveal), ' +
  'main > section.cta:not(.reveal)'
).forEach(element => element.classList.add('reveal'));

const revealObserver = 'IntersectionObserver' in window
  ? new IntersectionObserver(entries => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
        revealObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.12, rootMargin: '0px 0px -24px 0px' })
  : null;

const staggerGroups = '.row, .dynamic-grid, .contact-branches-grid, #menu, #gallery';

function refreshReveals(root = document) {
  const groups = [];
  if (root instanceof Element && root.matches(staggerGroups)) groups.push(root);
  root.querySelectorAll(staggerGroups).forEach(group => groups.push(group));
  groups.forEach(group => {
    [...group.children]
      .filter(child => child.classList.contains('reveal'))
      .forEach((child, index) => {
        child.style.setProperty('--reveal-delay', `${(index % 4) * 65}ms`);
      });
  });

  const elements = [];
  if (root instanceof Element && root.matches('.reveal')) elements.push(root);
  root.querySelectorAll('.reveal').forEach(element => elements.push(element));
  elements.forEach(element => {
    if (element.classList.contains('visible')) return;
    if (revealObserver) revealObserver.observe(element);
    else element.classList.add('visible');
  });
}

window.refreshReveals = refreshReveals;
refreshReveals();
// Shared page controls. Navigation is handled only in main.js.
const progressBar = document.getElementById('progress');
let progressFrame = 0;
function updateScrollProgress() {
  progressFrame = 0;
  if (progressBar) {
    const range = Math.max(1, document.documentElement.scrollHeight - innerHeight);
    progressBar.style.width = `${Math.min(100, Math.max(0, 100 * scrollY / range))}%`;
  }
}
window.addEventListener('scroll', () => {
  if (!progressFrame) progressFrame = requestAnimationFrame(updateScrollProgress);
}, { passive: true });
window.addEventListener('resize', updateScrollProgress);
updateScrollProgress();
document.getElementById('top')?.addEventListener('click', () => {
  scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' });
});

// Pointer-driven 3D depth; disabled for touch and reduced-motion users.
const depthCards = '.food-card, .tile, .branch-card, .contact-branch-card';
const depthPreference = matchMedia('(hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)');
let activeDepthCard = null;
function resetDepth() {
  if (!activeDepthCard) return;
  ['--depth-axis-x', '--depth-axis-y', '--depth-angle'].forEach(name => activeDepthCard.style.removeProperty(name));
  activeDepthCard = null;
}
document.addEventListener('pointermove', event => {
  if (!depthPreference.matches || event.pointerType !== 'mouse') return;
  const card = event.target.closest(depthCards);
  if (card !== activeDepthCard) resetDepth();
  if (!card || card.matches('.reveal:not(.visible)')) return;
  activeDepthCard = card;
  const rect = card.getBoundingClientRect();
  const x = Math.max(-1, Math.min(1, 2 * (event.clientX - rect.left) / rect.width - 1));
  const y = Math.max(-1, Math.min(1, 2 * (event.clientY - rect.top) / rect.height - 1));
  card.style.setProperty('--depth-axis-x', String(-y));
  card.style.setProperty('--depth-axis-y', String(x));
  card.style.setProperty('--depth-angle', `${Math.min(6, Math.hypot(x, y) * 4.5)}deg`);
}, { passive: true });
document.addEventListener('pointerout', event => {
  if (activeDepthCard && !activeDepthCard.contains(event.relatedTarget)) resetDepth();
});
window.addEventListener('blur', resetDepth);
depthPreference.addEventListener('change', resetDepth);

// One accessible viewer for existing and dynamically generated food photos.
const zoomPhotos = '.photo img, #gallery .tile img, #menu .tile img';
function preparePhotos(root = document) {
  const images = root instanceof Element && root.matches(zoomPhotos) ? [root] : [];
  root.querySelectorAll?.(zoomPhotos).forEach(img => images.push(img));
  images.forEach(img => {
    if (img.hasAttribute('data-photo-zoom')) return;
    img.dataset.photoZoom = '';
    img.tabIndex = 0;
    img.setAttribute('role', 'button');
    img.setAttribute('aria-haspopup', 'dialog');
  });
}
preparePhotos();
new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(preparePhotos)))
  .observe(document.body, { childList: true, subtree: true });
function openPhoto(img) {
  if (!img.naturalWidth || document.querySelector('.photo-viewer[open]')) return;
  const viewer = document.createElement('dialog');
  viewer.className = 'photo-viewer';
  const expanded = document.createElement('img');
  expanded.src = img.currentSrc || img.src;
  expanded.alt = img.alt;
  const close = document.createElement('button');
  close.type = 'button';
  close.className = 'btn';
  close.textContent = 'Close';
  viewer.setAttribute('aria-label', img.alt || 'Photo');
  viewer.append(expanded, close);
  document.body.append(viewer);
  close.addEventListener('click', () => viewer.close());
  viewer.addEventListener('click', event => { if (event.target === viewer) viewer.close(); });
  viewer.addEventListener('close', () => { viewer.remove(); img.focus({ preventScroll: true }); });
  viewer.showModal();
  close.focus();
}
document.addEventListener('click', event => {
  const img = event.target.closest(zoomPhotos);
  if (img) openPhoto(img);
});
document.addEventListener('keydown', event => {
  if ((event.key === 'Enter' || event.key === ' ') && event.target.matches(zoomPhotos)) {
    event.preventDefault();
    openPhoto(event.target);
  }
});
