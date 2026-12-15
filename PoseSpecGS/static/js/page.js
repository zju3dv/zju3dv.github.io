const menu = document.querySelector('#menu');
const sectionLinks = [...document.querySelectorAll('#links a, .watch')];
const sections = [...document.querySelectorAll('main > section')];
const nav = document.querySelector('nav');

function updateNav() {
  const active = sections.filter(section => section.getBoundingClientRect().top <= nav.offsetHeight + 90).pop();
  for (const link of sectionLinks) {
    if (active && link.hash === '#' + active.id) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  }
}
for (const event of ['load', 'scroll', 'resize']) window.addEventListener(event, updateNav, {passive: true});
const setMenu = open => menu.setAttribute('aria-expanded', String(open));
document.addEventListener('click', e => setMenu(menu.contains(e.target) && menu.getAttribute('aria-expanded') !== 'true'));
document.addEventListener('keydown', e => {
  if (e.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    setMenu(false);
    menu.focus();
  }
});

// Switching media never changes the selected experiment or its metrics.
const motionPreference = matchMedia('(prefers-reduced-motion: reduce)');
const mediaGalleries = new Map();
for (const gallery of document.querySelectorAll('.showcase')) {
  const controls = [...gallery.querySelectorAll('.media-options button')];
  if (controls.length < 2) continue;
  const panels = controls.map(control => document.getElementById(control.getAttribute('aria-controls')));
  const counter = gallery.querySelector('.media-arrows span');
  const clip = gallery.querySelector('video');
  let active = 0;
  let start = null;
  function show(index) {
    active = (index + panels.length) % panels.length;
    panels.forEach((panel, i) => {
      panel.hidden = active !== i;
      controls[i].setAttribute('aria-pressed', String(active === i));
    });
    counter.textContent = (active + 1) + ' / ' + panels.length;
    if (active !== 0) clip.pause();
  }
  mediaGalleries.set(gallery.closest('.dataset'), {show, clip});
  controls.forEach((control, index) => control.addEventListener('click', () => show(index)));
  for (const button of gallery.querySelectorAll('[data-step]')) {
    button.addEventListener('click', () => show(active + Number(button.dataset.step)));
  }
  gallery.addEventListener('keydown', e => {
    if (e.target === clip || e.altKey || e.ctrlKey || e.metaKey) return;
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(e.key)) return;
    e.preventDefault();
    const next = {ArrowLeft: active - 1, ArrowRight: active + 1, Home: 0, End: panels.length - 1};
    show(next[e.key]);
    if (!e.target.closest('.media-arrows')) controls[active].focus({preventScroll:true});
  });
  // Leave pinch zoom, vertical scrolling and the native playback controls alone.
  gallery.addEventListener('touchstart', e => {
    start = null;
    if (e.touches.length !== 1 || !e.target.closest('.result-fig')) return;
    const touch = e.touches[0];
    if (e.target === clip && touch.clientY > clip.getBoundingClientRect().bottom - 55) return;
    start = [touch.clientX, touch.clientY];
  }, {passive:true});
  gallery.addEventListener('touchcancel', () => { start = null; });
  gallery.addEventListener('touchend', e => {
    if (!start || e.touches.length) return;
    const dx = e.changedTouches[0].clientX - start[0];
    const dy = e.changedTouches[0].clientY - start[1];
    start = null;
    if (Math.abs(dx) < 48 || Math.abs(dx) < Math.abs(dy) * 1.6) return;
    if (e.cancelable) e.preventDefault();
    show(active + (dx < 0 ? 1 : -1));
  }, {passive:false});
}

const selectPanel = (group, chosen) => {
  for (const button of group.querySelectorAll('button')) {
    const panel = document.getElementById(button.getAttribute('aria-controls'));
    const selected = chosen === button;
    button.setAttribute('aria-pressed', String(selected));
    const media = mediaGalleries.get(panel);
    if (media && selected && panel.hidden) media.show(0);
    if (media && !selected) media.clip.pause();
    panel.hidden = !selected;
  }
};
for (const group of document.querySelectorAll('.switch')) {
  const buttons = [...group.querySelectorAll('button')];
  for (const [i, button] of buttons.entries()) {
    button.addEventListener('click', () => selectPanel(group, button));
    button.addEventListener('keydown', e => {
      const next = {ArrowLeft: i-1, ArrowRight: i+1, Home: 0, End: buttons.length-1}[e.key];
      if (next === undefined) return;
      e.preventDefault();
      const target = buttons[(next+buttons.length)%buttons.length];
      target.focus();
      selectPanel(group, target);
    });
  }
}
function revealTarget() {
  const target = document.getElementById(location.hash.slice(1));
  const control = [...document.querySelectorAll('[aria-controls]')].find(el => el.getAttribute('aria-controls') === target?.id);
  if (!control || !control.closest('.switch')) return;
  const group = control.closest('.switch');
  selectPanel(group, control);
  group.closest('section,header').scrollIntoView();
}
window.addEventListener('hashchange', revealTarget);
revealTarget();

const viewer = document.querySelector('#viewer');
const large = viewer.querySelector('img');
const frame = viewer.querySelector('.image-window');
const magnify = viewer.querySelector('.magnify');
const closeViewer = viewer.querySelector('.close');
function setZoom(zoom, x = 0.5, y = 0.5) {
  viewer.classList.toggle('enlarged', zoom);
  magnify.textContent = zoom ? 'Fit image' : 'Zoom in';
  magnify.setAttribute('aria-pressed', String(zoom));
  frame.scrollLeft = x * frame.scrollWidth - frame.clientWidth / 2;
  frame.scrollTop = y * frame.scrollHeight - frame.clientHeight / 2;
}
magnify.addEventListener('click', () => setZoom(!viewer.classList.contains('enlarged')));
large.addEventListener('click', e => {
  setZoom(!viewer.classList.contains('enlarged'), e.offsetX / large.clientWidth, e.offsetY / large.clientHeight);
});
document.querySelectorAll('a.zoom').forEach(link => {
  link.addEventListener('click', e => {
    if (e.ctrlKey || e.metaKey || e.shiftKey || e.altKey || !viewer.showModal) return;
    e.preventDefault();
    large.src = link.href;
    large.alt = link.querySelector('img').alt;
    viewer.querySelector('a').href = link.href;
    viewer.showModal();
    setZoom(false);
    closeViewer.focus();
  });
});
closeViewer.addEventListener('click',()=>viewer.close());
viewer.addEventListener('click', e => {
  if (e.target !== viewer) return;
  const r = viewer.getBoundingClientRect();
  if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) viewer.close();
});
const players = [...document.querySelectorAll('video')];
for (const video of players) {
  video.addEventListener('play', () => {
    for (const other of players) if (other !== video) other.pause();
  });
}
// Only play silent result clips in view. The narrated overview stays user-controlled.
if ('IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      const video = entry.target;
      if (!entry.isIntersecting || video.closest('[hidden]')) {
        video.pause();
      } else if (entry.intersectionRatio >= 0.25 && video.closest('.showcase') &&
                 video.muted && !motionPreference.matches && !document.hidden) {
        video.play().catch(() => {});
      }
    }
  }, {threshold:[0, 0.25]});
  players.forEach(v => observer.observe(v));
}

// Keep each comparison legible on narrow screens without duplicating its source data.
const compact = matchMedia('(max-width: 590px)');
const wideTables = [...document.querySelectorAll('#rgbt table, #ms table, #transfer table')];
const tables = wideTables.map(original => {
  const parent = original.parentElement;
  const byMetric = original.closest('#transfer');
  const groups = byMetric
    ? [['PSNR (dB) ↑', [1,2,3,4,5]], ['SSIM ↑', [1,2,3,4,5]]]
    : original.closest('#ms')
      ? [['Rendering quality', [0,1,2,6]], ['Spectral similarity', [0,3,4,5]]]
      : [['RGB', [0,1,2,3]], ['Thermal', [0,4,5,6]]];
  function format() {
    if (!compact.matches) {
      parent.replaceChildren(original);
      return;
    }
    const pieces = groups.map(([caption, cols], index) => {
      const piece = document.createElement('table');
      piece.createCaption().textContent = caption;
      const header = piece.createTHead().insertRow();
      for (const n of cols) {
        const th = original.tHead.rows[0].cells[n].cloneNode(true);
        if (th.querySelector('br')) th.textContent = th.lastChild.textContent;
        header.append(th);
      }
      const body = piece.createTBody();
      let metric = -1;
      for (const row of Array.from(original.rows).slice(1)) {
        if (byMetric && row.querySelector('th[rowspan]')) metric++;
        if (byMetric && metric !== index) continue;
        const clone = row.cloneNode(false);
        if (byMetric) {
          for (const cell of row.cells) if (cell.rowSpan === 1) clone.append(cell.cloneNode(true));
        } else {
          for (const n of cols) clone.append(row.cells[n].cloneNode(true));
        }
        body.append(clone);
      }
      return piece;
    });
    parent.replaceChildren(...pieces);
  }
  return format;
});
const sizeTables = () => tables.forEach(format => format());
sizeTables();
compact.addEventListener('change', sizeTables);
