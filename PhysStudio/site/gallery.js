const $ = selector => document.querySelector(selector);
const gallery = $('#gallery'), motion = $('#motion');
const modal = $('dialog'), player = $('#player');
const search = $('#searchBox'), query = $('#query'), find = $('#find');
const raw = 'https://raw.githubusercontent.com/zju3dv/PhysStudio/main/';
function videoURL(path, external) {
  return external || raw + path + '.mp4';
}
function alternate(url){
  if(url.includes('/2133017006836502528/vid/avc1/1280x720/')){
    return 'https://video.twimg.com/amplify_video/2133017006836502528/vid/avc1/640x360/DrcA3rruqFtiiqjg.mp4';
  }
  const cdn = url.replace(/^https:\/\/raw\.githubusercontent\.com\/([^/]+\/[^/]+)\/main\//, 'https://cdn.jsdelivr.net/gh/$1@main/');
  return cdn===url ? null : cdn;
}
// Match the README index while keeping featured work first in the gallery.
const topics = ['All','Materials','Fluids','Heat','Weather','Motion','Fields','Nature'];
const ext = '<svg class="ext"><use href="#external"/></svg>';
const playMark = '<span class="play-over"><svg><use href="#play"/></svg></span>';
const tabs = topics.map(topic => {
  const button = document.createElement('button');
  button.textContent = topic;
  button.className = 'tab';
  button.onclick = () => {
    active = topic;
    query.value = "";
    filter();
    strip.scrollTo({left:button.offsetLeft - strip.offsetLeft - (strip.clientWidth - button.clientWidth)/2,behavior:'instant'});
    $('#demos').scrollIntoView({block:'start',behavior:'instant'});
  };
  $('.tabs').append(button);
  return button;
});
const strip = $('.tabs');
function updateEdge(){
  strip.classList.toggle('last',strip.scrollLeft + strip.clientWidth >= strip.scrollWidth - 2);
}
strip.onscroll=updateEdge;
new ResizeObserver(updateEdge).observe(strip);
let active = 'All', scenes = [];
const groups = projects.map(project=>{
  const article = document.createElement('article');
  article.className = 'project';
  article.id = project.id;
  article.innerHTML = `
    <div class="row project-head">
      <div class="project-info"><h3><img class="emblem" src="media/project-icons/${project.icon}.svg" loading="lazy" alt="">${project.title}${project.venue ? '<span class="venue">'+project.venue+'</span>' : ''}</h3><p>${project.description}</p></div>
      <div class="line sources">
        <a class="link" href="${project.reference}" target="_blank" rel="noopener">${project.venue ? 'Paper' : 'Reference'} ${ext}</a>
        ${project.homepage ? '<a class="link" href="'+project.homepage+'" target="_blank" rel="noopener">Project '+ext+'</a>' : ''}
        <a class="link" href="${project.code}" target="_blank" rel="noopener">Code ${ext}</a>
      </div>
    </div><div class="grid"></div>`;
  gallery.append(article);
  const grid = article.querySelector('.grid');
  if (['rhizomorph','smoke_splats'].includes(project.id)) grid.classList.add('tall');
  const clips = project.clips.map(([key,title,external,post])=>{
    const path = 'media/' + project.id + '/' + key;
    const poster = (external ? 'site/posters/'+key : raw+path)+'.jpg';
    const url = videoURL(path,external);
    const figure = document.createElement('figure');
    figure.innerHTML = `<button class="clip" aria-label="Play ${title}">
      <img src="${poster}" loading="lazy" decoding="async" alt="">
      <video muted playsinline loop preload="none" data-file="${url}"></video>${playMark}
      </button><figcaption>${title}</figcaption>`;
    if(post){
      const caption=figure.querySelector('figcaption');
      caption.innerHTML=`<a class="row film-link" aria-label="${title} on X" href="${post}" target="_blank" rel="noopener">
        <span>${title}</span><span class="line"><svg><use href="#x-logo"/></svg><span>Watch on X</span> ${ext}</span></a>`;
    }
    const scene = {project,key,title,poster,url,figure,post};
    figure.querySelector('button').setAttribute('aria-label','Play '+project.title+' — '+title);
    figure.querySelector('button').onclick = ()=>openVideo(scene,scenes);
    grid.append(figure);
    return scene;
  });
  return {project,article,clips,grid};
});
function filter(){
  const term = query.value.toLowerCase().trim();
  scenes = [];
  tabs.forEach(b=>b.setAttribute('aria-pressed',String(b.textContent===active)));
  for (const {project,article,clips,grid} of groups) {
    const matchesTopic = active==='All' || project.group===active;
    const text = [project.title,project.group,project.description,project.id,project.venue].join(' ').toLowerCase();
    const visible = clips.filter(clip=>{
      clip.figure.hidden = !(matchesTopic && (text.includes(term) || clip.title.toLowerCase().includes(term)));
      return !clip.figure.hidden;
    });
    article.hidden = !visible.length;
    grid.classList.toggle('single',visible.length===1);
    grid.scrollLeft=0;
    scenes.push(...visible);
  }
  $('#noResults').hidden = scenes.length!==0;
  $('#total').textContent = scenes.length;
}
function toggleSearch(show){
  search.hidden = !show;
  find.setAttribute('aria-expanded',String(show));
  if (show) query.focus({preventScroll:true});
  else { query.value = ''; filter(); find.focus({preventScroll:true}); }
  $('#demos').scrollIntoView({block:'start',behavior:'instant'});
}
find.onclick=()=>toggleSearch(search.hidden);
search.querySelector('button').onclick=()=>toggleSearch(false);
query.oninput=filter;
query.onkeydown=e=>{if(e.key==='Escape') toggleSearch(false)};
$('#noResults button').onclick=()=>{active='All';strip.scrollLeft=0;toggleSearch(false)};
filter();

const allScenes = groups.flatMap(g=>g.clips);
$('#papers').onclick=()=>{
  query.value='';
  search.hidden=true;
  find.setAttribute('aria-expanded','false');
  tabs[0].click();
};

// One representative scene per project. The first nine match Showreel II.
const picks = {
  anisompm:'orange', anthesis:'rose', ice_melting:'bunny',
  melp_thin_film:'bubble_collision', black_holes:'corona', power_plastics:'palm',
  dynamic_duo:'honey', firex_gs:'playground', smoke_splats:'suzanne',
  physskin:'nedo', megas:'bidirectional_phase', diffwind:'flag_view0',
  implicit_mixture:'chromatic_collision', water_sand:'castle', ice_solidification:'ice_cast',
  robot_pouring:'flower', magnetic_rigid:'magnetic_globe', surface_tension:'orchard',
  thunder_gs:'train', storm_gs:'lands_end', lava_gs:'zohar',
  rainy_gs:'playground', windy_trees:'maple_heart', snowy_gs:'train',
  plant_wilting:'alocasia', rhizomorph:'maple_heart', gaussian_splashing:'wave',
  enlivening_gs:'wolf', magnetic_mpm:'ferrofluid'
};
const boards = [
  'anisompm anthesis ice_melting melp_thin_film black_holes power_plastics dynamic_duo firex_gs smoke_splats',
  'physskin megas diffwind implicit_mixture water_sand ice_solidification robot_pouring magnetic_rigid surface_tension',
  'thunder_gs storm_gs lava_gs rainy_gs windy_trees snowy_gs plant_wilting rhizomorph gaussian_splashing',
  'magnetic_mpm magnetic_rigid robot_pouring enlivening_gs physskin gaussian_splashing water_sand surface_tension dynamic_duo'
].map(row=>row.split(' ').map(id=>allScenes.find(s=>s.project.id===id && s.key===picks[id])));

let animate = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;
let boardIndex=0, boardVisible=false, boardPaused=!animate;
const mosaic=$('#mosaic'), toggle=$('#toggle'), period=5;
const overview=$('#overview');
overview.dataset.file=videoURL('media/overview');
$('#openOverview').href=overview.dataset.file;
const inView=new Set();
function canRun(){return !document.hidden && !modal.open}
function canTurn(){return boardVisible && !boardPaused && canRun()}
function runVideo(video, enabled){
  if (!enabled){video.pause();return}
  if (!video.hasAttribute('src')) {
    video.muted=true;
    video.src=video.dataset.file;
  }
  video.play().catch(()=>{});
}
// Preserve the poster or last frame during buffering. Ignore brief network gaps.
function watchBuffer(video){
  const frame=video.parentElement;
  const loader=document.createElement('span');
  loader.className='buffer';
  loader.setAttribute('aria-hidden','true');
  frame.append(loader);
  let delay, monitor, lastTime, lastProgress;
  function clear(){
    clearTimeout(delay);
    delay=undefined;
    frame.classList.remove('buffering');
    frame.removeAttribute('aria-busy');
  }
  function show(){
    if(document.hidden || video.error || !video.hasAttribute('src') || video.ended ||
       (video.paused && !video.seeking))return;
    frame.classList.add('buffering');
    frame.setAttribute('aria-busy','true');
  }
  function waiting(){
    if(delay!==undefined)return;
    delay=setTimeout(()=>{
      delay=undefined;
      if(video.readyState<3 || video.seeking)show();
    },320);
  }
  function stop(){
    clearInterval(monitor);
    monitor=undefined;
    clear();
  }
  // Some streams stop advancing without sending a waiting event.
  // Only sample active players, including the overview and the open dialog.
  function observeProgress(){
    if(video.paused || video.ended || video.error || document.hidden){stop();return}
    const now=performance.now();
    if(lastTime!==video.currentTime){
      lastTime=video.currentTime;
      lastProgress=now;
      if(!video.seeking && video.readyState>=3)clear();
    }else if(now-lastProgress>480)show();
  }
  function start(){
    clear();
    lastTime=video.currentTime;
    lastProgress=performance.now();
    if(monitor===undefined)monitor=setInterval(observeProgress,160);
  }
  for(const event of ['play','waiting','seeking','stalled'])video.addEventListener(event,waiting);
  for(const event of ['pause','ended','emptied','error','abort'])video.addEventListener(event,stop);
  video.addEventListener('playing',start);
  video.addEventListener('canplay',clear);
  video.addEventListener('seeked',()=>video.paused || video.readyState>=3 ? clear() : waiting());
  if(video===player)document.addEventListener('visibilitychange',()=>{
    if(document.hidden)stop();
    else if(!video.paused)start();
  });
}
watchBuffer(overview);
watchBuffer(player);
function prepare(video){
  watchBuffer(video);
  video.onplaying=()=>video.classList.add('ready');
  video.onerror=()=>{
    if(!video.hasAttribute('src')) return;
    video.classList.remove('ready');
    const fallback=alternate(video.dataset.file);
    if(fallback){
      video.dataset.file=fallback;
      video.removeAttribute('src');
      runVideo(video,inView.has(video)&&animate&&canRun());
    }
  };
}
function release(video){
  video.classList.remove('ready');
  video.removeAttribute('src');
  video.load();
}
function updateButton(button,paused,what){
  button.title=(paused?'Play ':'Pause ')+what;
  button.setAttribute('aria-label',button.title);
  button.querySelector('use').setAttribute('href',paused?'#play':'#pause');
}
function refresh(){
  inView.forEach(v=>runVideo(v,animate && canRun()));
  runVideo(overview,canTurn());
  updateButton(motion,!animate,'previews');
  updateButton(toggle,boardPaused,'showcase');
  document.body.classList.toggle('stopped',!animate || modal.open);
}
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(entry.target===mosaic){
      boardVisible=entry.isIntersecting && entry.intersectionRatio>.1;
      runVideo(overview,canTurn());
      continue;
    }
    const video=entry.target;
    const visible=entry.isIntersecting && entry.intersectionRatio>=.1;
    if(visible) inView.add(video);
    else inView.delete(video);
    runVideo(video,visible && animate && canRun());
  }
},{threshold:[0,.1,.15]});
const cleanup=new IntersectionObserver(entries=>{
  for(const {isIntersecting,target} of entries){
    if(!isIntersecting && target.hasAttribute('src') && !inView.has(target)) release(target);
  }
},{rootMargin:'650px'});
allScenes.forEach(scene=>{
  const video=scene.figure.querySelector('video');
  prepare(video);
  observer.observe(video);
  cleanup.observe(video);
});
const tracks=boards.map((_,i)=>{
  const b=document.createElement('button');
  b.setAttribute('aria-label','Showcase '+(i+1));
  b.onclick=()=>renderBoard(i);
  $('#tracks').append(b);
  return b;
});
// Overlay the nine original MP4 links on a single time-synchronized stream.
const tiles=Array.from({length:9},(_,i)=>{
  const tile=document.createElement('button');
  tile.className='tile';
  tile.append(document.createElement('span'));
  tile.onclick=()=>openVideo(boards[boardIndex][i],boards[boardIndex]);
  $('#hotspots').append(tile);
  return tile;
});
function syncBoard(){
  const t=overview.currentTime;
  const index=Math.min(boards.length-1,Math.floor(t/period));
  if(index!==boardIndex || !tiles[0].hasAttribute('aria-label')){
    boardIndex=index;
    boards[index].forEach((scene,i)=>{
      tiles[i].setAttribute('aria-label','Play '+scene.project.title+' — '+scene.title);
      tiles[i].firstChild.textContent=scene.project.title;
    });
    tracks.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===index)));
    $('#position').textContent='0'+(index+1)+' / 0'+boards.length;
  }
  tracks.forEach((b,i)=>b.style.setProperty('--progress',Math.max(0,Math.min(1,t/period-i))));
}
function renderBoard(number){
  const t=((number+boards.length)%boards.length)*period;
  if(!overview.hasAttribute('src'))overview.src=overview.dataset.file;
  overview.currentTime=t;
  syncBoard();
}
overview.ontimeupdate=overview.onseeked=syncBoard;
overview.onerror=()=>{
  const fallback=alternate(overview.dataset.file);
  if(fallback){
    overview.dataset.file=fallback;
    overview.src=fallback;
    runVideo(overview,canTurn());
  }else{
    boardPaused=true;
    refresh();
  }
};
$('#back').onclick=()=>renderBoard(boardIndex-1);
$('#forward').onclick=()=>renderBoard(boardIndex+1);
toggle.onclick=()=>{boardPaused=!boardPaused;refresh()};
motion.onclick=()=>{animate=!animate;boardPaused=!animate;refresh()};
document.addEventListener('visibilitychange',refresh);
observer.observe(mosaic);
syncBoard();
refresh();

let playlist=[], current;
function openVideo(scene,list){
  playlist=list;
  current=list.indexOf(scene);
  $('#prev').hidden=$('#next').hidden=list.length<2;
  $('#error').hidden=true;
  $('#post').hidden=!scene.post;
  if(scene.post)$('#post').href=scene.post;
  else $('#post').removeAttribute('href');
  $('#videoTitle').textContent=scene.post?scene.title:scene.project.title+' / '+scene.title;
  $('#source').href=scene.project.code;
  modal.classList.toggle('portrait',['rhizomorph','smoke_splats'].includes(scene.project.id));
  if(!modal.open){modal.showModal();refresh()}
  player.loop=!scene.post;
  player.poster=scene.poster;
  $('#file').href=scene.url;
  player.onerror=()=>{
    if(!player.hasAttribute('src'))return;
    const fallback=alternate(player.src);
    if(fallback){
      player.src=fallback;
      player.play().catch(()=>{});
    }else{
      $('#error').textContent=scene.post?'Video unavailable. Open the original post on X below.':'Video unavailable. Check your connection or use the MP4 link below.';
      $('#error').hidden=false;
    }
  };
  player.src=scene.url;
  player.play().catch(()=>{});
}
$('#close').onclick=()=>modal.close();
$('#prev').onclick=()=>openVideo(playlist[(current+playlist.length-1)%playlist.length],playlist);
$('#next').onclick=()=>openVideo(playlist[(current+1)%playlist.length],playlist);
modal.onkeydown=e=>{
  if(e.target===player || playlist.length<2)return;
  if(e.key==='ArrowRight')$('#next').click();
  if(e.key==='ArrowLeft')$('#prev').click();
};
modal.onclick=e=>{
  if(e.target!==modal)return;
  const r=modal.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)modal.close();
};
modal.onclose=()=>{
  player.pause();player.removeAttribute('src');player.removeAttribute('poster');player.load();refresh();
};

// Keep the displayed source selectable even without clipboard permission.
const copyBib = document.querySelector('#copy-bib');
const entry = document.querySelector('#bibtex');
if (location.protocol === 'file:') {
  const download = document.querySelector('#citation a[download]');
  download.download = 'PhysStudio.bib';
  download.href = URL.createObjectURL(new Blob([entry.textContent + '\n'], {type:'text/plain'}));
}
let copyReset;
copyBib.hidden = false;
copyBib.addEventListener('click', async () => {
  const label = copyBib.querySelector('span');
  clearTimeout(copyReset);
  try {
    await navigator.clipboard.writeText(entry.textContent);
    label.textContent = 'Copied';
  } catch {
    const range = document.createRange();
    range.selectNodeContents(entry);
    const selection = window.getSelection();
    selection.removeAllRanges();
    selection.addRange(range);
    label.textContent = 'Text selected';
  }
  copyReset = setTimeout(() => { label.textContent = 'Copy BibTeX'; }, 2200);
});
