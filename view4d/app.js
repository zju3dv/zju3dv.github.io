// Keep the same scene order as the supplementary page.
const gallery = [
  ["b7b31cc7-6481-5587-b16c-7a0fcdfb5bc8", "Flower garden", 3328, 480],
  ["0dc75545-3c83-5570-bf2a-442192949517", "Marina", 2496, 960],
  ["cbefc9d5-76d9-5350-bc2f-2ecbf0cbf6e9", "Road cyclists", 2496, 960],
  ["43477196-fbc9-5199-a592-ae0dd0f14a85", "Waterfront skyline", 2496, 960],
  ["0ead428a-6868-5793-8235-3b82e84a65d7", "Apartment interior", 2496, 480],
  ["34b853b2-30b1-53b4-bb0f-77af23456061", "Pedestrian street", 2496, 960],
  ["2a5ed275-85ef-5b02-a1ff-af951ca111f5", "Garden terrace", 3328, 480],
  ["2c3776d1-7e5e-5b09-96cb-9d6fe7d3540d", "City sidewalk", 2496, 480],
  ["0072f724-60f3-56bd-bdca-cfc52ecc4951", "Museum entrance", 2496, 960],
  ["a9e2a6e8-a9d2-502e-82cf-6fece1d9a819", "Street performers", 3328, 480],
  ["0dd5d16e-8115-5f11-b9a8-a7a4a77ffa02", "Wooden lodge", 3328, 480],
  ["1b9a1a15-a467-5075-a633-6ae486fec2a8", "Portrait", 2496, 960],
  ["f72161d3-5792-5fa0-9c34-9e3f42770f1b", "Residential walkway", 3328, 480],
  ["5e9a9671-c564-5d6d-a94a-f4781f468192", "Downtown traffic", 3328, 480],
  ["00f9cbc0-1f72-588d-be43-bf3fc8cef054", "Old town", 3328, 480],
  ["0a1d911e-98d4-5ce1-b62f-daa0903389c9", "Bookshop", 3328, 480],
  ["c143a878-f372-5fd0-9332-91e956d9259b", "Cherry blossoms", 1440, 830],
  ["3a8c6725-29d9-58f3-83ac-64b2aa7d7782", "Riverside cycling", 2496, 1440],
  ["9a3a2daa-60ab-585b-b014-0c9c2d63eae8", "Evening drive", 2496, 960],
  ["6fd3bf90-c566-58bb-876c-8561dcbf8d4a", "Mountain road", 3328, 480],
  ["33b4777a-317e-5dfd-a27e-44763b76243c", "Tree-lined avenue", 2496, 960],
  ["1a2dfe02-1889-5752-af30-e3d23b79d180", "Urban highway", 2496, 960],
  ["2022-12-08_pnp_rigid_objects_2022-12-08_17-09-32_raw_traj_group0_traj15", "Robot sorting blocks", 3328, 480],
  ["pnp_utensils_11-29_2022-11-29_14-24-50_raw_traj_group0_traj224", "Robot handling utensils", 3328, 480],
];
const comparisons = [
  ["dfa5ad05-9c93-5eb9-8d81-9ac2d9289a64", "Waterfront promenade"],
  ["6fa727c4-9d11-5093-b2e7-f8f617f82266", "Shopping street"],
  ["036a152c-16fb-591f-bd22-c67f41107f98", "Taxi in the city"],
  ["3ee8a353-816e-5f46-8374-da3493f00c4f", "City sidewalk"],
  ["9c5be0a9-1280-5978-9643-942fd9541e89", "Residential street"],
  ["fcb4c405-6224-53f6-a9dd-316b63db2979", "Railway bridge"],
];

const version = "d85ea2ed1d2b403527f39aa206f2b9625136b3ef";
const roots = [
  "https://cdn.jsdelivr.net/gh/yunzhiy/project_page_assets@" + version + "/view4d/",
  "https://raw.githubusercontent.com/yunzhiy/project_page_assets/" + version + "/view4d/"
];
// Double-clicking index.html can use the adjacent checkout without a server.
if (location.protocol === "file:") roots.unshift("../../project_page_assets/view4d/");

function media(element, path, onFailure) {
  let source = 0;
  element.onerror = () => {
    if (++source < roots.length) element.src = roots[source] + path;
    else onFailure?.();
  };
  element.src = roots[source] + path;
}

const reducedMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
function watch(element, callback) {
  const observer = new IntersectionObserver(([entry]) => callback(entry.isIntersecting), {
    threshold: 0
  });
  observer.observe(element);
}

const demo = document.querySelector("#demo-video");
media(demo, "teaser.mp4", () => {
  demo.insertAdjacentHTML("afterend", '<p class="error">Demo unavailable. Please reload the page to try again.</p>');
});
function methodVideo(selector, filename) {
  const video = document.querySelector(selector);
  media(video, filename, () => {
    video.replaceWith(Object.assign(new Image(), {
      src: video.poster, alt: video.getAttribute("aria-label"), style: "width:100%"
    }));
  });
}
methodVideo("#method-video", "View4D-Pipeline-Loop.mp4");
methodVideo("#training-video", "View4D-Training-Data.mp4");

// Start each film when it enters the viewport, respecting manual pauses.
for (const film of document.querySelectorAll(".demo-film video")) {
  let resume = !reducedMotion;
  let inView = false;
  watch(film, visible => {
    if (visible && resume) {
      film.play().catch(() => {});
    } else if (!visible && inView) {
      resume = !film.paused;
      film.pause();
    }
    inView = visible;
  });
}

function makePlayer(section, scenes, initial) {
  const player = section.querySelector(".player");
  const [lead, other] = player.querySelectorAll("video");
  const picker = section.querySelector(".case-list");
  const methods = section.querySelectorAll("[data-method]");
  player.append(document.querySelector("#controls").content.cloneNode(true));
  const toggle = player.querySelector(".toggle");
  const timeline = player.querySelector("input");
  const error = player.querySelector(".error");
  const tracks = [...player.querySelectorAll("video")];
  let selected = initial;
  let method = section.querySelector('[data-method][aria-pressed="true"]');
  let loaded = false;
  let visible = false;
  let requested = !reducedMotion;

  function pause() {
    tracks.forEach(video => video.pause());
  }

  function synchronize() {
    if (other && other.readyState >= 1 && Math.abs(lead.currentTime - other.currentTime) > 0.045)
      other.currentTime = lead.currentTime;
  }

  function playWhenReady() {
    if (!visible || !requested || tracks.some(v => v.readyState < 3)) return;
    synchronize();
    for (const v of tracks) {
      v.play().catch(e => {
        if (e.name === "NotAllowedError") { requested = false; pause(); }
      });
    }
  }

  function fail() {
    pause();
    error.hidden = false;
  }

  function setProgress(value) {
    timeline.value = value;
    timeline.style.setProperty("--progress", timeline.valueAsNumber * 100 + "%");
  }

  function load() {
    loaded = true;
    pause();
    error.hidden = true;
    setProgress(0);
    const [id, title, width, height] = scenes[selected];
    if (other) {
      const prefix = "comparison/" + id + "_";
      document.querySelector("#baseline-label").textContent = method.textContent;
      media(lead, prefix + "ours.mp4", fail);
      media(other, prefix + method.dataset.method + ".mp4", fail);
    } else {
      lead.style.aspectRatio = width + " / " + height;
      lead.setAttribute("aria-label", title + " — synchronized views");
      media(lead, "gallery/" + id + ".mp4", fail);
    }
    tracks.forEach(v => { v.preload = "auto"; v.load(); });
  }

  function select(index) {
    selected = index;
    Array.from(picker.children).forEach((button, i) => {
      button.setAttribute("aria-pressed", i === index);
    });
    if (other) {
      methods.forEach(button => button.setAttribute("aria-pressed", button === method));
      document.querySelector("#baseline-label").textContent = method.textContent;
    } else {
      lead.style.aspectRatio = scenes[index][2] + " / " + scenes[index][3];
    }
    if (visible || loaded) load();
  }

  scenes.forEach(([id, title], index) => {
    const button = document.createElement("button");
    button.className = "case-card";
    button.title = title;
    button.setAttribute("aria-label", title);
    const image = new Image();
    image.alt = "";
    image.loading = "lazy";
    image.decoding = "async";
    media(image, other ? "comparison/" + id + "_thumb.png" : "gallery/" + id + ".png",
      () => { button.textContent = title; });
    button.append(image);
    button.onclick = () => select(index);
    picker.append(button);
  });
  methods.forEach(button => {
    button.onclick = () => { method = button; select(selected); };
  });
  select(initial);
  watch(player, inView => {
    visible = inView;
    if (!visible) pause();
    else if (!loaded) load();
    else playWhenReady();
  });

  tracks.forEach(v => {
    v.oncanplay = playWhenReady;
    v.onwaiting = () => { if (other) pause(); };
    v.onclick = () => toggle.click();
  });
  lead.onplay = lead.onpause = () => {
    toggle.classList.toggle("playing", !lead.paused);
    toggle.setAttribute("aria-label", lead.paused ? "Play" : "Pause");
  };
  lead.ontimeupdate = () => {
    setProgress(lead.currentTime / lead.duration || 0);
    synchronize();
  };
  toggle.onclick = () => {
    requested = lead.paused;
    if (requested) playWhenReady();
    else pause();
  };
  timeline.oninput = () => {
    setProgress(timeline.value);
    if (!Number.isFinite(lead.duration)) return;
    tracks.forEach(v => { if (v.readyState) v.currentTime = timeline.value * lead.duration; });
  };
  error.querySelector("button").onclick = load;
  player.querySelector(".expand").onclick = async () => {
    if (document.fullscreenElement) return document.exitFullscreen();
    if (player.requestFullscreen) {
      try { await player.requestFullscreen(); return; } catch {}
    }
    player.classList.toggle("expanded");
  };
}

makePlayer(document.querySelector("#gallery"), gallery, 2);
makePlayer(document.querySelector("#comparisons"), comparisons, 0);
document.addEventListener("keydown", e => {
  if (e.key === "Escape") document.querySelector(".expanded")?.classList.remove("expanded");
});

const nav = [...document.querySelectorAll(".nav-links a")];
function updateNav() {
  const active = nav.filter(a => document.querySelector(a.hash).getBoundingClientRect().top <= 100).pop();
  const bottom = Math.ceil(scrollY + innerHeight) >= document.documentElement.scrollHeight;
  // Both final sections can fit on screen, so respect an explicit anchor there.
  const target = nav.find(a => a.hash === location.hash);
  const atEnd = target && document.querySelector(target.hash).getBoundingClientRect().top >= 0;
  const current = bottom ? (atEnd ? target : nav.at(-1)) : active;
  for (const link of nav) {
    if (link === current) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  }
}
addEventListener("scroll", updateNav, {passive:true});
addEventListener("hashchange", updateNav);
addEventListener("resize", updateNav);
updateNav();

const copy = document.querySelector("#copy-citation");
copy.onclick = async () => {
  const code = document.querySelector("#citation-code");
  try {
    await navigator.clipboard.writeText(code.textContent);
    copy.textContent = "Copied!";
  } catch {
    const range = document.createRange();
    range.selectNodeContents(code);
    getSelection().removeAllRanges();
    getSelection().addRange(range);
    copy.textContent = document.execCommand("copy") ? "Copied!" : "Selected";
  }
  setTimeout(() => { copy.textContent = "Copy"; }, 1800);
};
