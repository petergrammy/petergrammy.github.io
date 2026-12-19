// Peter's iPod. One persistent HTMLAudioElement, one track loaded at a time.
(() => {
  'use strict';
  const tracks = Array.from(window.PETER_TRACKS || []);
  if (document.getElementById('peter-ipod')) return;
  const ns = 'http://www.w3.org/2000/svg';
  const icons = {
    play: 'M4 1h2v1h2v1h2v2h2v1h2v1h1v2h-1v1h-2v1h-2v2H8v1H6v1H4z',
    pause: 'M3 2h4v12H3zM10 2h4v12h-4z',
    next: 'M0 3h2v2h2v1h2v1h1V3h2v2h2v1h2v1h1V3h2v10h-2V9h-1v1h-2v1H9v2H7V9H6v1H4v1H2v2H0z',
    shuffle: 'M0 3h4v1h2v2H3V5H0zM0 11h4V9h2V7h2V5h2V3h2V1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1V6h-1v1h-1v2H8v2H6v2H0zM9 10h2v1h1V9h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v-2h-2v-1H9z',
    ordered: 'M0 5h11V2h1v1h1v1h1v1h1v1h1v1h-1v1h-1v1h-1v1h-1v1h-1V8H0zM0 11h8v2H0z',
    speaker: 'M0 6h3V5h1V4h2V3h1V2h1v12H7v-1H6v-1H4v-1H3v-1H0zM10 5h1v1h1v4h-1v1h-1zM12 2h1v1h1v1h1v2h1v4h-1v2h-1v1h-1v1h-1v-2h1v-2h1V6h-1V4h-1z',
    muted: 'M0 6h3V5h1V4h2V3h1V2h1v12H7v-1H6v-1H4v-1H3v-1H0zM10 5h2v2h2V5h2v2h-2v2h2v2h-2V9h-2v2h-2V9h2V7h-2z',
    fold: 'M2 10h12v2H2z',
    note: 'M5 3h3V2h4V1h3v11h-1v1h-3v-1h-1v-2h1V9h2V5h-3v1H7v8H6v1H2v-1H1v-2h1v-1h3z',
    headphones: 'M5 1h6v1h2v1h1v2h1v2h1v6h-1v1h-1v1h-3V8h2V5h-1V4h-2V3H6v1H4v1H3v3h2v7H2v-1H1v-1H0V7h1V5h1V3h1V2h2z'
  };
  const icon = name => '<svg xmlns="'+ns+'" aria-hidden="true" viewBox="0 0 16 16" shape-rendering="crispEdges"><path d="'+icons[name]+'" fill="currentColor"/></svg>';
  const playlistURL = 'https://music.163.com/playlist?id=18203230248';
  const root = document.createElement('aside');
  root.id = 'peter-ipod';
  root.setAttribute('aria-label', "Peter’s iPod");
  root.innerHTML = `
    <div class="pod-mini pod-case" hidden>
      <button type="button" class="pod-expand" aria-expanded="false" aria-controls="pod-body">${icon('headphones')}</button>
      <button type="button" class="pod-quick">${icon('play')}</button>
    </div>
    <div id="pod-body" class="pod-case" hidden>
      <div class="pod-lcd">
        <div class="pod-top">
          <span class="pod-led" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i></span>
          <b>Peter’s iPod</b>
          <span class="pod-battery" aria-hidden="true"></span>
          <button class="pod-fold" type="button">${icon('fold')}</button>
        </div>
        <div class="pod-card">
          <div class="pod-cover">${icon('note')}<img width="54" height="54" alt="" hidden></div>
          <div class="pod-text">
            <div class="pod-title"><span></span></div>
            <div class="pod-artist"><span></span></div>
            <div class="pod-state"></div>
          </div>
        </div>
        <div class="pod-timeline">
          <input class="pod-seek" min="0" max="1000" value="0" step="1" type="range">
          <div class="pod-stats"><span class="pod-elapsed">0:00</span><span class="pod-number"></span><span class="pod-length">0:00</span></div>
        </div>
        <div class="pod-recovery" hidden>
          <button class="pod-import" type="button"></button>
          <a href="${playlistURL}" target="_blank" rel="noopener noreferrer"></a>
        </div>
        <div class="pod-listing" id="pod-listing" hidden>
          <div class="pod-songs"></div>
          <div class="pod-sources">
            <button class="pod-import" type="button"></button>
            <a href="${playlistURL}" target="_blank" rel="noopener noreferrer"></a>
          </div>
        </div>
      </div>
      <div class="pod-dial">
        <button class="pod-menu" aria-expanded="false" aria-controls="pod-listing" type="button">MENU</button>
        <button class="pod-prev" type="button">${icon('next')}</button>
        <button class="pod-play" type="button">${icon('play')}</button>
        <button class="pod-next" type="button">${icon('next')}</button>
        <button class="pod-shuffle" type="button" aria-pressed="true">${icon('shuffle')}</button>
      </div>
      <div class="pod-volume">
        <button class="pod-mute" type="button">${icon('speaker')}</button>
        <input class="pod-level" type="range" min="0" max="100" step="1" value="20">
        <span class="pod-pct">20%</span>
      </div>
      <input class="pod-files" type="file" accept="audio/*,.mp3,.m4a,.wav,.ogg" multiple hidden>
    </div>
    <span class="sr pod-announcement" role="status" aria-live="polite"></span>
  `;
  document.body.appendChild(root);
  const el = cls => root.querySelector('.pod-'+cls);
  const audio = new Audio();
  audio.preload = 'none';
  const panel = root.querySelector('#pod-body'), mini = el('mini'), list = el('listing');
  const play = el('play'), quick = el('quick'), mode = el('shuffle'), menu = el('menu');
  const cover = el('cover').querySelector('img'), songs = el('songs'), seek = el('seek');
  const level = el('level'), mute = el('mute'), wheel = el('dial');
  const on = (target, evt, fn, options) => target.addEventListener(evt,fn,options);
  const emit = (type, detail) => window.dispatchEvent(new CustomEvent('peter:'+type,{detail}));
  const txt = (zh,en) => document.documentElement.lang.startsWith('zh') ? zh : en;
  function label(button, text) {
    button.setAttribute('aria-label', text);
    button.title = text;
  }
  function clock(seconds) {
    const value = Math.max(0,Math.floor(seconds || 0));
    return Math.floor(value/60)+':'+String(value%60).padStart(2,'0');
  }
  function storage(key, value) {
    try {
      if (value == null) return localStorage.getItem('peter.ipod.'+key);
      localStorage.setItem('peter.ipod.'+key,String(value));
    } catch { /* Private browsing without persistent settings. */ }
  }
  const wide = matchMedia('(min-width:1200px) and (min-height:590px)');
  let current = -1, order = [], position = 0, shuffle = true, status = 'ready';
  let pending = 0, epoch = 0, volume = 20, lastVolume = 20, manual = false;
  let manualY = 0, drag = null, cancelClick = false;
  const imported = new Map();
  let portableURL = '';
  function releasePortableURL() {
    if (portableURL) URL.revokeObjectURL(portableURL);
    portableURL = '';
  }
  function sourceFor(index) {
    if (imported.has(index)) return imported.get(index);
    if (typeof window.PETER_SONG_URL === 'function') {
      try {
        const url=window.PETER_SONG_URL(index);
        if (typeof url === 'string' && url) {
          if (url.startsWith('blob:')) portableURL=url;
          return url;
        }
      } catch { /* A damaged embedded track may still be available in the audio folder. */ }
    }
    return tracks[index].src;
  }
  const selected = () => tracks[current] || {};
  const isPlaying = () => !audio.paused && !audio.ended && status === 'playing';
  function flash() {
    const track = selected();
    emit('track',{title:track.title || '',artist:track.artist || '',playing:isPlaying(),index:current});
  }
  function refresh() {
    const playing = isPlaying();
    const busy = !audio.paused && (playing || status==='loading' || status==='waiting');
    const track = selected();
    root.dataset.playing = String(playing);
    root.dataset.state = status;
    const messages = {
      ready: txt('点击播放','Press play'), blocked: txt('点击播放','Press play'),
      waiting: txt('缓冲中…','Buffering…'), loading: txt('加载中…','Loading…'),
      playing: txt('正在播放','Playing'), paused: txt('已暂停','Paused'),
      missing: txt('选择本地歌曲','Add local audio'), error: txt('音频无法载入','Unavailable')
    };
    const needsFile = ['missing','error'].includes(status);
    const cmd = busy ? txt('暂停','Pause') : needsFile ? txt('选择音频文件','Choose audio files') : txt('播放','Play');
    const name = [track.title,track.artist].filter(Boolean).join(' — ');
    el('state').textContent = messages[status];
    for (const btn of [play, quick]) {
      label(btn,cmd+(name?' · '+name:''));
      btn.querySelector('path').setAttribute('d',icons[busy?'pause':'play']);
    }
    el('recovery').hidden = !needsFile || !list.hidden;
    el('announcement').textContent = [name,messages[status]].filter(Boolean).join(' · ');
    label(mode,shuffle?txt('随机播放 · 切换为顺序播放','Shuffle on · Play in order'):txt('顺序播放 · 切换为随机播放','In order · Turn on shuffle'));
    mode.setAttribute('aria-pressed',String(shuffle));
    mode.querySelector('path').setAttribute('d',icons[shuffle?'shuffle':'ordered']);
    label(menu,list.hidden?txt('打开歌单','Open playlist'):txt('返回播放界面','Back to player'));
    menu.textContent = list.hidden ? 'MENU' : 'BACK';
    menu.setAttribute('aria-expanded',String(!list.hidden));
    updateMarquee();
  }
  function state(s) {
    if (s===status) return;
    status = s;
    refresh();
    flash();
  }
  function translate() {
    label(el('expand'),txt('打开随身听','Open iPod'));
    label(el('fold'),txt('收起随身听','Minimize iPod'));
    label(el('prev'),txt('上一首','Previous song'));
    label(el('next'),txt('下一首','Next song'));
    label(level,txt('音量','Volume'));
    label(seek,txt('播放进度','Playback position'));
    wheel.title = txt('沿转盘拖动调节音量','Drag around the wheel to adjust volume');
    root.querySelectorAll('.pod-import').forEach(b=>b.textContent=txt('选本地音乐','Local files'));
    root.querySelectorAll('a').forEach(a=>a.textContent=txt('网易云 ↗','NetEase ↗'));
    if (!tracks.length) el('title').firstElementChild.textContent = txt('本地歌单','Local playlist');
    refresh();
    paintVolume();
    timeline();
  }
  let layoutFrame = 0;
  function updateMarquee() {
    cancelAnimationFrame(layoutFrame);
    if (panel.hidden) return;
    layoutFrame = requestAnimationFrame(()=>{
      for (const line of [el('title'),el('artist')]) {
        const span = line.firstElementChild;
        const excess = span.scrollWidth-line.clientWidth;
        span.style.setProperty('--marquee-x', -excess+'px');
        span.style.setProperty('--marquee-t', Math.max(4,excess/19)+'s');
        span.classList.toggle('pod-marquee',excess>2);
      }
    });
  }
  function showMenu(show) {
    list.hidden=!show;
    root.dataset.menu=String(show);
    refresh();
    if (show) {
      const row = songs.children[current];
      if (row) songs.scrollTop = row.offsetTop - (songs.clientHeight-row.offsetHeight)/2;
    }
  }
  function expand(show, byHand=false) {
    if (byHand) {
      manual=true;
      manualY=window.scrollY;
    }
    if (!show && !list.hidden) showMenu(false);
    panel.hidden=!show;
    mini.hidden=show;
    root.dataset.opened=String(show);
    el('expand').setAttribute('aria-expanded',String(show));
    if (show) updateMarquee();
  }
  function autosize() {
    if (manual) return;
    expand(wide.matches && window.scrollY<80);
  }
  function renderList() {
    const fragment = document.createDocumentFragment();
    tracks.forEach((track,i)=>{
      const item = document.createElement('button');
      item.type='button';
      item.dataset.idx=String(i);
      item.innerHTML='<b></b><span><strong></strong><small></small></span><time></time>';
      item.firstElementChild.textContent=String(i+1).padStart(2,'0');
      item.querySelector('strong').textContent=track.title;
      item.querySelector('small').textContent=[track.artist,track.album].filter(Boolean).join(' · ');
      item.lastElementChild.textContent=track.duration ? clock(track.duration) : '';
      item.title=[track.title,track.artist,track.album].filter(Boolean).join(' · ');
      fragment.appendChild(item);
    });
    songs.replaceChildren(fragment);
    el('prev').disabled=el('next').disabled=mode.disabled=tracks.length<2;
    highlight();
  }
  function highlight() {
    const row=songs.children[current];
    songs.querySelector('[aria-current]')?.removeAttribute('aria-current');
    if (row) {
      row.setAttribute('aria-current','true');
      if (!list.hidden && !list.contains(document.activeElement)) songs.scrollTop = row.offsetTop - (songs.clientHeight-row.offsetHeight)/2;
    }
  }
  function timeline() {
    const duration = Number.isFinite(audio.duration) && audio.duration>0 ? audio.duration : +(selected().duration || 0);
    const t = audio.currentTime || 0;
    const ratio = duration ? Math.min(1,t/duration) : 0;
    seek.value = Math.round(1000*ratio);
    seek.disabled = !duration || audio.readyState===0;
    seek.style.setProperty('--fill',ratio*100+'%');
    seek.setAttribute('aria-valuetext',clock(t)+' / '+clock(duration));
    el('elapsed').textContent=clock(t);
    el('length').textContent=clock(duration);
  }
  // The displayed song list stays in album-library order. Only the play queue shuffles.
  function resort(keep,avoid=-1) {
    order = tracks.map((_,i)=>i);
    if (shuffle) {
      for (let i=order.length-1;i>0;i--) {
        const j=Math.floor(Math.random()*(i+1));
        [order[i],order[j]]=[order[j],order[i]];
      }
      if (keep>=0) {
        const idx=order.indexOf(keep);
        [order[0],order[idx]]=[order[idx],order[0]];
      } else if (order.length>1 && order[0]===avoid) {
        const j=1+Math.floor(Math.random()*(order.length-1));
        [order[j],order[0]]=[order[0],order[j]];
      }
    }
    position = keep>=0 ? order.indexOf(keep) : 0;
  }
  function choose(i, start=true) {
    if (!Number.isInteger(i) || !tracks[i]) return;
    epoch++;
    pending=0;
    audio.pause();
    releasePortableURL();
    current=i;
    position=order.indexOf(i);
    const track = tracks[i];
    const src = sourceFor(i);
    if (src) audio.src=src;
    else audio.removeAttribute('src');
    audio.load();
    cover.hidden=true;
    if (track.cover) cover.src=track.cover;
    else cover.removeAttribute('src');
    el('cover').title=track.album || track.title;
    for (const key of ['title','artist']) {
      const line=el(key);
      line.firstElementChild.textContent=track[key] || '';
      line.title=track[key] || '';
    }
    el('number').textContent=String(i+1).padStart(2,'0')+' / '+tracks.length;
    status=src?'ready':'missing';
    highlight();
    timeline();
    refresh();
    flash();
    if (start && src) startAudio();
  }
  function next(dir) {
    if (!tracks.length) return;
    if (position+dir>=order.length && shuffle) resort(-1,current);
    else position=(position+dir+order.length)%order.length;
    if (imported.size && typeof window.PETER_SONG_URL!=='function') {
      for (let tries=0;tries<order.length;tries++) {
        if (imported.has(order[position]) || tracks[order[position]].src) break;
        position=(position+dir+order.length)%order.length;
      }
    }
    choose(order[position]);
  }
  function halt() {
    pending=0;
    epoch++;
    audio.pause();
    if (!['ready','blocked','missing','error'].includes(status)) state('paused');
  }
  function startAudio() {
    if (status==='missing' || status==='error') {
      el('files').click();
      return;
    }
    const attempt = ++epoch;
    pending=attempt;
    state('loading');
    if (Math.abs(audio.volume-volume/100)>0.001 && !gainNode &&
        (navigator.userActivation?.isActive || !navigator.userActivation)) setVolume(volume);
    if (gainCtx?.state === 'suspended') gainCtx.resume().catch(()=>{});
    const start = audio.play();
    if (start) start.catch(error=>{
      if (attempt!==epoch) return;
      pending=0;
      if (error.name==='NotAllowedError') state('blocked');
      else if (error.name!=='AbortError') state('error');
      else state('paused');
    });
  }
  function toggle() {
    if (pending || !audio.paused) halt();
    else startAudio();
  }
  on(audio,'playing',()=>{
    if (audio.paused) return;
    pending=0;
    if (!isPlaying()) emit('music-play');
    state('playing');
    if (selected().title) storage('last',selected().title);
  });
  on(audio,'pause',()=>{
    if (audio.paused && !audio.ended && ['playing','waiting'].includes(status)) state('paused');
  });
  on(audio,'ended',()=>{ if (audio.ended) next(1); });
  on(audio,'waiting',()=>{if (!audio.paused) state('waiting')});
  on(audio,'error',()=>{
    if (audio.error && audio.hasAttribute('src')) {
      pending=0;
      epoch++;
      audio.pause();
      state('error');
    }
  });
  for (const event of ['loadedmetadata','durationchange','timeupdate','seeked','emptied']) on(audio,event,timeline);
  on(cover,'load',()=>{cover.hidden=false});
  on(cover,'error',()=>{cover.hidden=true});
  on(seek,'input',()=>{
    if (audio.readyState>0) {
      audio.currentTime = Number(seek.value)/1000*(Number.isFinite(audio.duration)?audio.duration:selected().duration||0);
      timeline();
    }
  });
  let gainCtx, gainNode;
  function paintVolume() {
    level.value=volume;
    level.style.setProperty('--fill',volume+'%');
    level.setAttribute('aria-valuetext',volume+'%');
    el('pct').textContent=volume+'%';
    label(mute,volume ? txt('静音','Mute') : txt('取消静音','Unmute'));
    mute.querySelector('path').setAttribute('d',icons[volume?'speaker':'muted']);
  }
  function setVolume(value, remember=true) {
    volume=Math.min(100,Math.max(0,Math.round(value)));
    if (volume>0) lastVolume=volume;
    if (remember) storage('volume',volume);
    const target=volume/100;
    try { audio.volume=target; } catch {}
    // iOS may expose a read-only media volume. Apply gain when a gesture unlocks audio.
    if (!gainNode && Math.abs(audio.volume-target)>0.001 && remember &&
        (location.protocol!=='file:' || /^(blob:|data:)/.test(audio.src))) {
      try {
        gainCtx=new (window.AudioContext || window.webkitAudioContext)();
        gainNode=gainCtx.createGain();
        gainCtx.createMediaElementSource(audio).connect(gainNode).connect(gainCtx.destination);
        gainCtx.resume().catch(()=>{});
      } catch { gainNode=null; }
    }
    if (gainNode) gainNode.gain.value=target;
    audio.muted=volume===0;
    paintVolume();
  }
  on(mute,'click',()=>setVolume(volume ? 0 : lastVolume));
  on(level,'input',()=>setVolume(Number(level.value)));
  function angle(e) {
    const r=wheel.getBoundingClientRect();
    return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2);
  }
  on(wheel,'pointerdown',e=>{
    cancelClick=false;
    if (!e.isPrimary || e.button!==0 || play.contains(e.target)) return;
    drag={id:e.pointerId,angle:angle(e),value:volume,x:e.clientX,y:e.clientY};
  });
  on(wheel,'pointermove',e=>{
    if (!drag || drag.id!==e.pointerId) return;
    if (!cancelClick && Math.hypot(e.clientX-drag.x,e.clientY-drag.y)<6) return;
    if (!cancelClick) wheel.setPointerCapture(e.pointerId);
    cancelClick=true;
    const currentAngle=angle(e), d=currentAngle-drag.angle;
    drag.value = Math.max(0,Math.min(100,drag.value+Math.atan2(Math.sin(d),Math.cos(d))*100/(2*Math.PI)));
    drag.angle=currentAngle;
    setVolume(drag.value);
  });
  for (const evt of ['pointerup','pointercancel','lostpointercapture']) on(window,evt,e=>{
    if (drag?.id===e.pointerId) drag=null;
  });
  on(wheel,'click',e=>{
    if (cancelClick && e.detail) {e.preventDefault();e.stopPropagation();cancelClick=false;}
  },true);
  on(wheel,'wheel',e=>{
    if (!e.deltaY || e.ctrlKey) return;
    e.preventDefault();
    setVolume(volume-Math.sign(e.deltaY)*3);
  },{passive:false});
  on(mode,'click',()=>{shuffle=!shuffle;resort(current);refresh()});
  on(el('prev'),'click',()=>next(-1));
  on(el('next'),'click',()=>next(1));
  on(play,'click',toggle);
  on(quick,'click',()=>{ if (status==='missing'||status==='error') expand(true,true); toggle() });
  on(el('expand'),'click',()=>{expand(true,true);play.focus({preventScroll:true})});
  on(el('fold'),'click',()=>{expand(false,true);el('expand').focus({preventScroll:true})});
  on(menu,'click',e=>{
    showMenu(list.hidden);
    if (!e.detail && !list.hidden) (songs.children[current] || list.querySelector('button')).focus({preventScroll:true});
  });
  on(songs,'click',e=>{
    const button=e.target.closest('[data-idx]');
    if (!button) return;
    showMenu(false);
    choose(Number(button.dataset.idx));
    play.focus({preventScroll:true});
  });
  on(songs,'keydown',e=>{
    const i=Number(e.target.dataset.idx);
    if (!Number.isInteger(i)) return;
    const keys={ArrowUp:i-1,ArrowDown:i+1,End:tracks.length-1,Home:0};
    if (Object.hasOwn(keys,e.key)) {
      e.preventDefault();
      songs.children[Math.max(0,Math.min(tracks.length-1,keys[e.key]))].focus();
    }
  });
  on(root,'keydown',e=>{
    if (e.key!=='Escape' || panel.hidden) return;
    e.stopPropagation();
    if (!list.hidden) {showMenu(false);menu.focus()}
    else {expand(false,true);el('expand').focus()}
  });
  for (const button of root.querySelectorAll('.pod-import')) on(button,'click',()=>el('files').click());
  // Optional local playback for visitors without a hosted copy. Files stay in this tab.
  on(el('files'),'change',e=>{
    const files=Array.from(e.target.files||[]).filter(file=>file.type.startsWith('audio/') || /\.(mp3|m4a|wav|ogg)$/i.test(file.name));
    e.target.value='';
    if (!files.length) return;
    const norm=str=>String(str||'').normalize('NFC').toLowerCase().replace(/\([^)]*\)|\[[^\]]*\]/g,'').replace(/[^\p{L}\p{N}]/gu,'');
    const indexes=[];
    for (const file of files) {
      const base=file.name.replace(/\.[^.]+$/,'');
      const parts=base.split(' - '), name=parts.length>1 ? parts.slice(1).join(' - ') : base;
      let i=tracks.findIndex(t=>norm(t.title)===norm(name));
      if (i<0 && /^\d+$/.test(base) && Number(base)>=1 && Number(base)<=tracks.length) i=Number(base)-1;
      if (i<0) i=tracks.findIndex(t=>norm(t.title) && norm(base).endsWith(norm(t.title)));
      if (i<0) {
        i=tracks.length;
        tracks.push({title:name,artist:parts.length>1?parts[0]:''});
      }
      if (imported.has(i)) URL.revokeObjectURL(imported.get(i));
      imported.set(i,URL.createObjectURL(file));
      indexes.push(i);
    }
    renderList();
    const first=indexes.includes(current) ? current : indexes[0];
    resort(first);
    showMenu(false);
    choose(first);
  });
  on(window,'peter:demo-play',halt);
  on(window,'pagehide',e=>{
    if (e.persisted) return;
    releasePortableURL();
    for (const url of imported.values()) URL.revokeObjectURL(url);
  });
  on(window,'peter:open-player',()=>expand(true,true));
  on(window,'peter:toggle',()=>{expand(true,true);if (!list.hidden) showMenu(false);toggle()});
  on(window,'peter:select',e=>{expand(true,true);showMenu(false);choose(e.detail?.index)});
  on(window,'resize',()=>{autosize();updateMarquee()});
  on(window,'scroll',()=>{
    if (manual && (panel.hidden || Math.abs(window.scrollY-manualY)<105)) return;
    if (manual) {
      manual=false;
      expand(false);
    } else autosize();
  },{passive:true});
  on(document,'pointerdown',e=>{
    if (root.contains(e.target)) return;
    if (!list.hidden) showMenu(false);
    if (!panel.hidden && (!wide.matches || window.scrollY>=80)) expand(false);
  });
  new MutationObserver(translate).observe(document.documentElement,{attributes:true,attributeFilter:['lang']});
  const saved=storage('volume');
  setVolume(saved==null || !Number.isFinite(Number(saved)) ? 20 : Number(saved),false);
  renderList();
  autosize();
  translate();
  if (tracks.length) {
    resort(-1,tracks.findIndex(t=>t.title===storage('last')));
    choose(order[0]);
  } else state('missing');
  setTimeout(flash,0);
})();
