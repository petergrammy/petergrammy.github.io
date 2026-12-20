(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const on = (id,handler) => byId(id).addEventListener('click',handler);
  const lang = (zh,en) => document.documentElement.lang==='en' ? en : zh;
  const send = (name,detail) => window.dispatchEvent(new CustomEvent('peter:'+name,{detail}));
  const file = path => window.PETER_MEDIA?.[path] || path;
  const two = n => String(n).padStart(2,'0');
  const photos=[
    [2,'我和莎士比亚','Shakespeare & me','和莎士比亚画像合照','Pulling a face next to a portrait of Shakespeare','50% 40%'],
    [3,'混入牛群','One of the herd','戴帽子趴在草地上，旁边的牛在吃草','In a cowboy hat, grazing with the cows','50% 70%'],
    [1,'Peter','Peter','Peter，蓝外套和帆布包','Peter in a blue jacket and a canvas bag','50% 28%'],
    [4,'Glory Glory Man United','Glory Glory Man United','曼联围巾和红帽子','Wearing a Manchester United scarf and beanie','42% 29%'],
    [5,'轮到我发言了','My turn to speak','黑衬衫，站起来发言','Speaking in a black shirt','60% 42%'],
    [6,'怎么又拍糊了','Slightly out of focus','夜里和朋友一起自拍','An evening selfie with a friend','50% 46%'],
    [7,'合影，稍微正式一点','A very formal portrait','穿衬衫、打领带，在球场摆姿势','Posing in shirt and tie on the pitch','50% 45%'],
    [8,'……我当时在说什么来着？','What was I saying again?','夜里边走边比划','Gesturing during a walk at night','50% 36%'],
    [9,'水上漂','Afloat','仰面浮在泳池里','Floating on my back in the pool','50% 32%'],
    [10,'又轮到我了','Me again','白 T 恤，在教室里发言','Speaking in a classroom in a white T-shirt','50% 38%']
  ].map(([fileId,zh,en,zhAlt,enAlt,position])=>({fileId,zh,en,zhAlt,enAlt,position}));
  const viewer=byId('viewer'), space=byId('read-space'), paper=byId('folio'), zoom=byId('zoom-image');
  const text=byId('transcript'), leaf=byId('leaf'), portrait=byId('portrait');
  let picture=0, current=0, total=0, shelf='photos', typed=false, fromBooks=false;
  const caption=i=>lang(photos[i].zh,photos[i].en);
  const description=i=>lang(photos[i].zhAlt,photos[i].enAlt);
  const photo=i=>file('photos/'+photos[i].fileId+'.jpg');
  function setPicture(i) {
    picture=(i+photos.length)%photos.length;
    portrait.src=photo(picture);
    portrait.style.objectPosition=photos[picture].position;
    portrait.alt=description(picture);
    byId('film-count').textContent=two(picture+1)+' / '+photos.length;
    byId('film-caption').textContent=caption(picture);
  }
  const rememberKey=()=>'peter.journal.'+shelf;
  function showPage(i) {
    const album=shelf==='photos', long=shelf==='article', book=!album&&!long;
    current=album ? (i+total)%total : Math.max(0,Math.min(total-1,i));
    const id=current+1;
    const title=book ? shelf+lang(' 年随想',' journal') : long?'左派、右派、dialectica':caption(current);
    byId('viewer-name').textContent=title;
    viewer.dataset.content=album?'photos':long?'article':'journal';
    byId('mode').hidden=!book;
    byId('scan').setAttribute('aria-pressed',String(!typed));
    byId('type').setAttribute('aria-pressed',String(typed));
    viewer.querySelector('.frame-bottom').hidden=long;
    zoom.hidden=typed;
    text.hidden=!typed;
    text.replaceChildren();
    zoom.setAttribute('aria-pressed','false');
    const path=album?photo(current):file(long?'pages/dialectica.jpg':'pages/'+shelf+'-'+id+'.jpg');
    if (!typed) {
      if(paper.getAttribute('src')!==path) paper.src=path;
      paper.alt=album ? description(current) : long ? title : title+lang('，第 '+id+' 页',', page '+id);
    } else {
      const intro=document.createElement('small');
      intro.textContent=lang('转录供阅读参考，个别字句以手稿为准。','Transcribed in Chinese. Check the scan for uncertain words.');
      intro.lang=document.documentElement.lang;
      text.append(intro);
      for (const str of window.PETER_JOURNALS[shelf][current].split('\n')) {
        const p=document.createElement('p');
        p.textContent=str;
        if (/^[一二三四五六七八九十]+[.。．、]?$/.test(str)) p.className='part';
        text.append(p);
      }
    }
    byId('count').textContent=two(id)+' / '+two(total);
    leaf.max=total;
    leaf.value=id;
    leaf.setAttribute('aria-valuetext',id+' / '+total);
    byId('page-prev').disabled=!album&&current===0;
    byId('page-next').disabled=!album&&id===total;
    if(album) setPicture(current);
    if(book && !fromBooks) try {sessionStorage.setItem(rememberKey(),String(current));} catch{}
    space.scrollTop=space.scrollLeft=0;
  }
  function read(section,page=null,preview=false) {
    fromBooks=preview;
    shelf=section;
    typed=false;
    const album=shelf==='photos', long=shelf==='article';
    total=album?photos.length:long?1:window.PETER_JOURNALS[shelf].length;
    let i=album?picture:(page ?? 1)-1;
    if(!album&&!long&&page===null) try {i=Number.parseInt(sessionStorage.getItem(rememberKey()),10)||0;} catch{}
    showPage(i);
    viewer.showModal();
    space.scrollTop=space.scrollLeft=0;
  }
  on('film-next',()=>setPicture(picture+1));
  on('film-prev',()=>setPicture(picture-1));
  on('shuffle-photo',()=>setPicture(picture+1+Math.floor(Math.random()*(photos.length-1))));
  on('see-photo',()=>read('photos'));
  on('room-page',()=>read('2024',1));
  // Checking a citation should not overwrite the reader's place in the journal.
  window.addEventListener('peter:journal',e=>{
    const {year,page}=e.detail || {};
    const pages=window.PETER_JOURNALS[year];
    if(!Array.isArray(pages) || !Number.isInteger(page) || page<1 || page>pages.length)return;
    read(String(year),page,true);
    e.preventDefault();
  });
  on('left-right',()=>read('article'));
  document.querySelectorAll('[data-notebook]').forEach(button=>button.addEventListener('click',()=>read(button.dataset.notebook)));
  on('page-prev',()=>showPage(current-1));
  on('page-next',()=>showPage(current+1));
  on('scan',()=>{typed=false; showPage(current);});
  on('type',()=>{typed=true; showPage(current);});
  leaf.addEventListener('input',()=>showPage(Number(leaf.value)-1));
  viewer.querySelector('.xview').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',e=>{if(e.target===viewer) viewer.close()});
  viewer.addEventListener('keydown',e=>{
    if(e.target===leaf||e.metaKey||e.ctrlKey||e.altKey||shelf==='article')return;
    if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
      e.preventDefault();showPage(current+(e.key==='ArrowLeft'?-1:1));
    }
  });
  let skipTap=0;
  on('zoom-image',e=>{
    if(e.detail && performance.now()<skipTap)return;
    const b=paper.getBoundingClientRect(), x=e.detail?(e.clientX-b.left)/b.width:.5, y=e.detail?(e.clientY-b.top)/b.height:.5;
    const expand=zoom.getAttribute('aria-pressed')!=='true';
    zoom.setAttribute('aria-pressed',String(expand));
    space.scrollLeft=expand?x*paper.offsetWidth-space.clientWidth/2:0;
    space.scrollTop=expand||shelf==='article'?y*paper.offsetHeight-space.clientHeight/2:0;
  });
  function swipe(el,fn) {
    let from;
    el.addEventListener('touchstart',e=>{from=e.touches.length===1 ? e.touches[0] : null;},{passive:true});
    el.addEventListener('touchend',e=>{
      if (!from||e.touches.length||!e.changedTouches[0])return;
      const x=e.changedTouches[0].clientX-from.clientX, y=e.changedTouches[0].clientY-from.clientY;
      if(Math.abs(x)>56&&Math.abs(x)>Math.abs(y)*1.7) fn(x<0?1:-1);
      from=null;
    },{passive:true});
  }
  swipe(space,delta=>{
    if(shelf!=='article'&&zoom.getAttribute('aria-pressed')==='false'){
      skipTap=performance.now()+360; showPage(current+delta);
    }
  });
  swipe(portrait,delta=>setPicture(picture+delta));
  setPicture(0);

  const player=byId('play'), covers=byId('sleeves'), tracks=window.PETER_TRACKS;
  let now=-1, isPlaying=false;
  function musicState(){
    player.setAttribute('aria-pressed',String(isPlaying));
    player.querySelector('.play-label').textContent=isPlaying?lang('暂停音乐','Pause music'):lang('听首歌','Play a song');
    for(const button of covers.children) {
      const live=Number(button.dataset.song)===now&&isPlaying;
      button.setAttribute('aria-pressed',String(live));
      button.querySelector('i').textContent=live?'Ⅱ':'▶';
      button.setAttribute('aria-label',(live?lang('暂停','Pause'):lang('播放','Play'))+' '+button.title);
    }
  }
  function fillCrate(indices) {
    covers.replaceChildren();
    for(const i of indices) {
      const t=tracks[i], btn=document.createElement('button');
      btn.type='button';
      btn.dataset.song=i;
      btn.title=t.title+' — '+t.artist;
      btn.innerHTML='<span><img loading="lazy" alt=""><i aria-hidden="true">▶</i></span><strong></strong><small></small>';
      btn.querySelector('img').src=file(t.cover);
      btn.querySelector('strong').textContent=t.title;
      btn.querySelector('small').textContent=t.artist;
      btn.addEventListener('click',()=>i===now?send('toggle'):send('select',{index:i}));
      covers.append(btn);
    }
    musicState();
  }
  const crate=[35,27,43,14,49,37];
  fillCrate(crate);
  on('more-songs',()=>{
    const old=new Set([...covers.children].map(b=>Number(b.dataset.song)));
    const choices=tracks.map((_,i)=>i).filter(i=>!old.has(i));
    const picked=[];
    while(picked.length<6) picked.push(choices.splice(Math.floor(Math.random()*choices.length),1)[0]);
    fillCrate(picked);
  });
  on('play',()=>send('toggle'));
  on('open-ipod',()=>send('open-player'));
  window.addEventListener('peter:track',e=>{
    now=e.detail.index;isPlaying=e.detail.playing;musicState();
  });
  document.addEventListener('languagechange',()=>{
    setPicture(picture);
    musicState();
    if(viewer.open) showPage(current);
  });
})();
