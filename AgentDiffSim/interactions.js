const motionPreference = window.matchMedia('(prefers-reduced-motion: reduce)');
const playbackStates = new Map();

function playVideo(video) {
  video.play().catch(() => {
    // Keep the manual control available if autoplay is blocked.
  });
}

function pauseForVisibility(video, state) {
  if (!video.paused) {
    state.automaticPause = true;
    video.pause();
  }
}

function syncVideo(video, state) {
  if (!state.inView || document.hidden) {
    pauseForVisibility(video, state);
  } else if (state.allowAutoplay && !motionPreference.matches && video.paused && !video.ended) {
    playVideo(video);
  }
}

const videoVisibility = new IntersectionObserver(entries => {
  for (const { target: video, intersectionRatio } of entries) {
    const state = playbackStates.get(video);
    if (intersectionRatio >= .35) state.inView = true;
    else if (intersectionRatio < .15) state.inView = false;
    syncVideo(video, state);
  }
}, { threshold: [.15, .35] });

function watchVideo(video) {
  const state = { inView: false, allowAutoplay: true, automaticPause: false };
  playbackStates.set(video, state);
  video.addEventListener('play', () => { state.allowAutoplay = true; });
  video.addEventListener('pause', () => {
    if (!state.automaticPause && !video.ended) state.allowAutoplay = false;
    state.automaticPause = false;
  });
  videoVisibility.observe(video);
}

document.addEventListener('visibilitychange', () => {
  playbackStates.forEach((state, video) => syncVideo(video, state));
});
motionPreference.addEventListener('change', ({ matches }) => {
  playbackStates.forEach((state, video) => {
    if (matches) pauseForVisibility(video, state);
    else syncVideo(video, state);
  });
});

const siteHeader = document.querySelector('.site-header');
const sectionLinks = [...siteHeader.querySelectorAll('nav a')].map(link => ({
  link,
  section: document.querySelector(link.hash)
}));
let activeLink;
let navigationFrame;

function updateSectionLink() {
  navigationFrame = undefined;
  const nearBottom = window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2;
  const headerBottom = siteHeader.getBoundingClientRect().bottom;
  let entry;

  if (nearBottom) {
    entry = sectionLinks.find(({ link, section }) => {
      if (link.hash !== window.location.hash) return false;
      const top = section.getBoundingClientRect().top;
      return top >= headerBottom && top < window.innerHeight;
    }) ?? sectionLinks.at(-1);
  } else {
    let activeTop = -Infinity;
    for (const candidate of sectionLinks) {
      const top = candidate.section.getBoundingClientRect().top;
      if (top > headerBottom + 50) break;
      if (top > activeTop + 1 || candidate.link.hash === window.location.hash) {
        entry = candidate;
        activeTop = top;
      }
    }
  }

  if (entry?.link === activeLink) return;
  activeLink?.removeAttribute('aria-current');
  activeLink = entry?.link;
  activeLink?.setAttribute('aria-current', 'location');
}

function scheduleSectionUpdate() {
  navigationFrame ??= requestAnimationFrame(updateSectionLink);
}

new ResizeObserver(() => {
  document.documentElement.style.setProperty('--header-height', `${siteHeader.offsetHeight}px`);
  scheduleSectionUpdate();
}).observe(siteHeader);
window.addEventListener('scroll', scheduleSectionUpdate, { passive: true });
window.addEventListener('hashchange', scheduleSectionUpdate);

function connectPlayer(video, playButton) {
  video.controls = false;
  playButton.hidden = false;
  playButton.addEventListener('click', () => playVideo(video));
  video.addEventListener('playing', () => {
    video.controls = true;
    if (document.activeElement === playButton) video.focus();
    playButton.remove();
  }, { once: true });
  watchVideo(video);
}

connectPlayer(document.getElementById('project-film'), document.querySelector('.project-play'));
connectPlayer(document.getElementById('teaser-motion'), document.querySelector('.teaser-play'));

for (const video of document.querySelectorAll('.media-grid video')) {
  const frame = document.createElement('div');
  frame.className = 'video-frame';
  const playButton = document.createElement('button');
  playButton.type = 'button';
  playButton.className = 'video-play';
  playButton.setAttribute('aria-label', `Play ${video.getAttribute('aria-label')}`);

  video.before(frame);
  frame.append(video, playButton);
  connectPlayer(video, playButton);
}

const copyButton = document.querySelector('.copy-button');
const citation = document.getElementById('bibtex');
const copyStatus = document.getElementById('copy-status');
copyButton.hidden = false;

let resetCopyLabel;
copyButton.addEventListener('click', async () => {
  clearTimeout(resetCopyLabel);
  try {
    await navigator.clipboard.writeText(citation.textContent);
    copyButton.textContent = 'Copied';
    copyStatus.textContent = 'BibTeX copied to clipboard';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(citation);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    copyButton.textContent = 'Text selected';
    copyStatus.textContent = 'BibTeX selected. Use your copy shortcut to copy it.';
  }
  resetCopyLabel = setTimeout(() => { copyButton.textContent = 'Copy BibTeX'; }, 2200);
});
