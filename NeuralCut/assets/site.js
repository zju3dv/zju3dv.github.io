// Adapted from PhysStudio for local NeuralCut videos. See PhysStudio-NOTICE.txt.
const galleries = [
  {
    title: "Interactive Reduced-Order Cut Simulation",
    folder: "interactive",
    pages: [
      { label: "Sponge", start: 12, count: 3 },
      { label: "Starfish", start: 15, count: 3 },
      { label: "Cat", start: 18, count: 3 },
      { label: "Pig", start: 21, count: 3 },
      { label: "Tomato", start: 24, count: 3 },
      { label: "Dragon", start: 27, count: 3 },
      { label: "Donkey", start: 30, count: 3 },
      { label: "Red character", start: 33, count: 3 }
    ]
  },
  {
    title: "Robot-Coupled Cut Simulation",
    folder: "robot",
    pages: [
      { label: "Kitchen cutting · Orange", start: 36, count: 3 },
      { label: "Kitchen cutting · Peach", start: 39, count: 3 },
      { label: "Kitchen cutting · Bread", start: 42, count: 3 },
      { label: "Kitchen cutting · Donut", start: 45, count: 3 },
      { label: "Robot cutting · Sponge", start: 48, count: 3 },
      { label: "Robot cutting · Red bird", start: 51, count: 3 },
      { label: "Robot cutting · Pig", start: 54, count: 3 },
      { label: "Robot cutting · Starfish", start: 57, count: 3 },
      { label: "Dual-arm manipulation · Sponge", start: 60, count: 3 },
      { label: "Dual-arm manipulation · Red bird", start: 63, count: 3 },
      { label: "Dual-arm manipulation · Pig", start: 66, count: 3 },
      { label: "Dual-arm manipulation · Starfish", start: 69, count: 3 },
      { label: "Dual-arm manipulation · Vehicle", start: 72, count: 3 }
    ]
  }
];

const $ = selector => document.querySelector(selector);
const motion = $('#motion');
const modal = $('dialog'), player = $('#player');
const hero = $('#hero-demo');
const demo = {title:'Multi-object cutting',url:hero.getAttribute('src'),poster:hero.poster};
const teaser = $('#teaser-clip');
const teaserScene = {title:'Teaser',url:teaser.getAttribute('src'),poster:teaser.poster};
const featured = [
  ['video_fruit_cut1','Single-fruit cutting'],
  ['video_fruit_cut2','Multi-object cutting'],
  ['video_character_cut','Character cutting'],
  ['video_curved_cut','Curved cutting']
];

const research=$('.research');
const researchButton=$('#research-toggle');
const researchLinks=$('#research-links');
function showResearch(open){
  researchButton.setAttribute('aria-expanded',String(open));
  researchLinks.hidden=!open;
}
researchButton.onclick=()=>showResearch(researchLinks.hidden);
document.addEventListener('click',event=>{
  if(!research.contains(event.target)||event.target.closest('#research-links a'))showResearch(false);
});
research.addEventListener('focusout',event=>{
  if(!research.contains(event.relatedTarget))showResearch(false);
});
research.addEventListener('keydown',event=>{
  if(event.key==='Escape'){
    showResearch(false);
    researchButton.focus();
  }
});

// Keep the original result files and open only the selected set of three.
function makeScene([key,title,image]){
  return {title, url:'https://raw.githubusercontent.com/huahuo359/open_access_assets/main/NeuralCut/videos/'+key+'.mp4',
          poster:image || 'assets/posters/'+key.split('/').pop()+'.jpg'};
}
function addPreview(grid,scene,list){
  const figure=document.createElement('figure');
  figure.innerHTML=`<button class="clip" aria-label="Play ${scene.title}">
    <img src="${scene.poster}" alt="">
    <video muted playsinline loop preload="none" data-file="${scene.url}"></video>
    <span class="play-over"><svg><use href="#play"/></svg></span>
    </button><figcaption>${scene.title}</figcaption>`;
  figure.querySelector('button').onclick=()=>openVideo(scene,list);
  grid.append(figure);
  const video=figure.querySelector('video');
  prepare(video);
  observer.observe(video);
  cleanup.observe(video);
}
function addCollection({folder,title,pages}){
  const panel=document.createElement('details');
  panel.id=folder;
  panel.innerHTML=`
    <summary><h3>${title}</h3><span>${pages.length} scenes</span>
      <svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"/></svg></summary>
    <div class="row scene-nav">
      <select aria-label="Choose a scene in ${title}"></select>
      <div class="line">
        <button class="icon previous" aria-label="Previous scene"><svg style="transform:rotate(180deg)"><use href="#arrow"/></svg></button>
        <output aria-live="polite"></output>
        <button class="icon next" aria-label="Next scene"><svg><use href="#arrow"/></svg></button>
      </div>
    </div>
    <div class="grid"></div>`;
  const grid=panel.querySelector('.grid');
  const choice=panel.querySelector('select');
  const sets=pages.map(({label,start,count},i)=>{
    choice.add(new Option(label,i));
    return Array.from({length:count},(_,n)=>makeScene([
      folder+'/result_'+(start+n),label+' · '+(n+1)
    ]));
  });
  function clearPage(){
    grid.querySelectorAll('video').forEach(video=>{
      observer.unobserve(video);
      cleanup.unobserve(video);
      inView.delete(video);
      video.pause();
      release(video);
    });
    grid.replaceChildren();
    grid.scrollLeft=0;
  }
  function show(index){
    clearPage();
    if(!panel.open)return;
    const i=(index+sets.length)%sets.length;
    choice.selectedIndex=i;
    panel.querySelector('output').textContent=(i+1)+' / '+sets.length;
    sets[i].forEach(scene=>addPreview(grid,scene,sets[i]));
  }
  panel.ontoggle=()=>show(choice.selectedIndex);
  choice.onchange=()=>show(choice.selectedIndex);
  panel.querySelector('.previous').onclick=()=>show(choice.selectedIndex-1);
  panel.querySelector('.next').onclick=()=>show(choice.selectedIndex+1);
  $('#collections').append(panel);
  panel.open=true;
}

let animate = !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData;
let demoVisible=false, demoPaused=!animate;
let teaserVisible=false, teaserPaused=!animate;
const mosaic=$('#mosaic'), toggle=$('#toggle');
const inView=new Set();
function canRun(){return !document.hidden && !modal.open}
function canPlayDemo(){return demoVisible && !demoPaused && canRun()}
function runVideo(video, enabled){
  if (!enabled){video.pause();return}
  if (!video.hasAttribute('src')) {
    video.muted=true;
    video.src=video.dataset.file;
  }
  video.play().catch(()=>{});
}
// Preserve the poster or last frame during buffering. Ignore brief network gaps.
const overview=$('#overview');
const retryOverview=$('#overview-retry');
function watchBuffer(video){
  const isOverview=video===overview;
  // The native controls keep the video paused during the initial metadata request.
  function loadingMetadata(){
    return isOverview && video.readyState===HTMLMediaElement.HAVE_NOTHING &&
      video.networkState===HTMLMediaElement.NETWORK_LOADING;
  }
  const frame=video.parentElement;
  const loader=document.createElement('span');
  loader.className='buffer';
  if(isOverview){
    loader.setAttribute('role','status');
    loader.setAttribute('aria-label','Loading overview video');
  }else loader.setAttribute('aria-hidden','true');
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
       (video.paused && !video.seeking && !loadingMetadata()))return;
    frame.classList.add('buffering');
    frame.setAttribute('aria-busy','true');
  }
  function waiting(){
    if(delay!==undefined)return;
    delay=setTimeout(()=>{
      delay=undefined;
      if(video.readyState<3 || video.seeking)show();
    },isOverview ? 120 : 320);
  }
  function stop(){
    clearInterval(monitor);
    monitor=undefined;
    clear();
  }
  // Some streams stop advancing without sending a waiting event.
  // Only sample active players, including the demo and the open dialog.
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
  if(isOverview){
    function onError(){
      stop();
      retryOverview.hidden=false;
    }
    video.addEventListener('error',onError);
    video.addEventListener('loadstart',()=>{
      retryOverview.hidden=true;
      waiting();
    });
    video.addEventListener('loadedmetadata',()=>{
      if(video.paused && !video.seeking)clear();
    });
    video.addEventListener('suspend',()=>{
      if(video.paused && !video.seeking)clear();
    });
    retryOverview.onclick=()=>{
      retryOverview.hidden=true;
      video.load();
      video.play().catch(()=>{if(video.error)onError()});
    };
    // preload may have started before this deferred script ran.
    if(video.error)onError();
    else if(loadingMetadata())waiting();
  }
  if(video.controls)document.addEventListener('visibilitychange',()=>{
    if(document.hidden)stop();
    else if(loadingMetadata() || video.seeking)waiting();
    else if(!video.paused)start();
  });
}
[hero,teaser,overview,player].forEach(watchBuffer);
function prepare(video){
  watchBuffer(video);
  video.onplaying=()=>video.classList.add('ready');
  video.onerror=()=>{
    if(!video.hasAttribute('src')) return;
    video.classList.remove('ready');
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
  runVideo(hero,canPlayDemo());
  runVideo(teaser,teaserVisible && !teaserPaused && canRun());
  updateButton($('#teaser-motion'),teaserPaused,'teaser');
  updateButton(motion,!animate,'previews');
  updateButton(toggle,demoPaused,'demo');
  document.body.classList.toggle('stopped',!animate || modal.open);
}
const observer=new IntersectionObserver(entries=>{
  for(const entry of entries){
    if(entry.target===teaser){
      teaserVisible=entry.isIntersecting && entry.intersectionRatio>=.1;
      runVideo(teaser,teaserVisible && !teaserPaused && canRun());
      continue;
    }
    if(entry.target===mosaic){
      demoVisible=entry.isIntersecting && entry.intersectionRatio>.1;
      runVideo(hero,canPlayDemo());
      continue;
    }
    const video=entry.target;
    if(!video.isConnected)continue;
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
const scenes=featured.map(makeScene);
scenes.forEach(scene=>addPreview($('#featured'),scene,scenes));
galleries.forEach(addCollection);
const filters=document.querySelectorAll('#demos .tab');
const panels=document.querySelectorAll('#collections details');
function selectGroup(group){
  filters.forEach(button=>button.setAttribute('aria-pressed',String(button.dataset.group===group)));
  $('#featured').hidden=group!=='all' && group!=='featured';
  for(const panel of panels){
    panel.hidden=group!=='all' && group!==panel.id;
    if(!panel.hidden)panel.open=true;
  }
}
filters.forEach(button=>button.onclick=()=>{
  selectGroup(button.dataset.group);
  if($('#demos').getBoundingClientRect().top<0)$('#demos').scrollIntoView({block:'start',behavior:'instant'});
});
$('#teaser-motion').onclick=()=>{teaserPaused=!teaserPaused;refresh()};
$('#teaser-enlarge').onclick=()=>openVideo(teaserScene,[teaserScene]);
observer.observe(teaser);
$('#expand').onclick=$('#enlarge').onclick=()=>openVideo(demo,[demo]);
hero.ontimeupdate=()=>{ $('#progress').value=hero.duration ? hero.currentTime/hero.duration : 0 };
toggle.onclick=()=>{demoPaused=!demoPaused;refresh()};
motion.onclick=()=>{animate=!animate;refresh()};
document.addEventListener('visibilitychange',refresh);
observer.observe(mosaic);
refresh();

let playlist=[], current;
function openVideo(scene,list){
  playlist=list;
  current=list.indexOf(scene);
  $('#prev').hidden=$('#next').hidden=list.length<2;
  $('#error').hidden=true;
  $('#videoTitle').textContent=scene.title;
  $('#video video').pause();
  if(!modal.open){modal.showModal();refresh()}
  player.loop=true;
  player.poster=scene.poster;
  $('#file').href=scene.url;
  player.onerror=()=>{
    if(!player.hasAttribute('src'))return;
    $('#error').hidden=false;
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

