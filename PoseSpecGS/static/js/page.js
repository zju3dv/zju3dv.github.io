const nav = document.querySelector('nav');
const menu = document.querySelector('#menu');
const links = [...document.querySelectorAll('#links a')];
const sections = links.map(link => document.querySelector(link.hash));

function updateNav() {
  nav.classList.toggle('floating', scrollY > 24);
  const current = sections.filter(section => section.getBoundingClientRect().top <= 110).pop();
  const atEnd = scrollY + innerHeight >= document.documentElement.scrollHeight - 2;
  links.forEach((link, i) => {
    if (atEnd ? i === links.length - 1 : sections[i] === current) link.setAttribute('aria-current', 'location');
    else link.removeAttribute('aria-current');
  });
}
window.addEventListener('scroll', updateNav, {passive: true});
window.addEventListener('load', updateNav);
menu.onclick = () => menu.setAttribute('aria-expanded', menu.getAttribute('aria-expanded') !== 'true');
document.addEventListener('click', event => {
  if (event.target !== menu) menu.setAttribute('aria-expanded', 'false');
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
    menu.setAttribute('aria-expanded', 'false');
    menu.focus();
  }
});

for (const group of document.querySelectorAll('.datasets')) {
  const datasets = group.querySelectorAll('button');
  for (const button of datasets) {
    button.onclick = () => {
      for (const item of datasets) {
        item.setAttribute('aria-pressed', item === button);
        document.getElementById(item.getAttribute('aria-controls')).hidden = item !== button;
      }
    };
  }
}

for (const gallery of document.querySelectorAll('.gallery')) {
  const slides = gallery.querySelectorAll('figure');
  if (slides.length < 2) continue;
  const pager = gallery.querySelector('.pager');
  const [prev, next] = pager.querySelectorAll('button');
  let index = 0;
  function show(step) {
    index = (index + step + slides.length) % slides.length;
    slides.forEach((slide, i) => slide.hidden = i !== index);
    pager.querySelector('output').textContent = (index + 1) + ' / ' + slides.length;
    if (step && gallery.getBoundingClientRect().top < 85) gallery.scrollIntoView();
  }
  pager.hidden = false;
  prev.onclick = () => show(-1);
  next.onclick = () => show(1);
  gallery.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') show(-1);
    if (event.key === 'ArrowRight') show(1);
  });
  show(0);
}

const rhd = document.querySelector('#rhd');
if (!matchMedia('(prefers-reduced-motion: reduce)').matches && 'IntersectionObserver' in window) {
  let resume = true;
  const visibility = new IntersectionObserver(([entry]) => {
    if (entry.intersectionRatio >= 0.25) {
      if (resume) rhd.play().catch(() => {});
    } else if (rhd.currentTime > 0 || !rhd.paused) {
      resume = !rhd.paused;
      rhd.pause();
    }
  }, {threshold: 0.25});
  visibility.observe(rhd);
}
