// One session per tab. Reconstruct the clock from a deadline, even after sleep.
(() => {
  'use strict';
  const get = id => document.getElementById('study-' + id);
  const room = get('room');
  if (!room) return;
  const start = get('start'), reset = get('reset'), bell = get('bell');
  const clock = get('clock'), meter = get('meter'), msg = get('msg');
  const choices = Array.from(document.querySelectorAll('[data-session]'));
  const key = 'peter.study.v1';
  const text = (zh,en) => document.documentElement.lang.startsWith('en') ? en : zh;
  const length = mins => mins * 60000;
  let minutes = 25, focus = 25, phase = 'ready', remaining = length(25), end = 0;
  let chime = true, audio, tick, lastSecond = -1;
  let pageTitle = document.title;

  function save() {
    try {
      sessionStorage.setItem(key,JSON.stringify({minutes,focus,phase,remaining,end,chime}));
    } catch {}
  }
  function restore() {
    try {
      const v = JSON.parse(sessionStorage.getItem(key));
      if (!v || ![25,50].includes(v.focus) || ![v.focus,5].includes(v.minutes) ||
          !['ready','running','paused','done'].includes(v.phase) ||
          !Number.isFinite(v.remaining) || v.remaining < 0 || v.remaining > length(v.minutes) ||
          !Number.isFinite(v.end) || typeof v.chime !== 'boolean') return;
      ({minutes,focus,phase,remaining,end,chime} = v);
    } catch {}
  }
  function soundReady() {
    if (!chime) return;
    try {
      audio ??= new (window.AudioContext || window.webkitAudioContext)();
      if (audio.state==='suspended') audio.resume().catch(()=>{});
    } catch {}
  }
  function ring() {
    if (!chime || !audio || audio.state !== 'running') return;
    for (const [i,frequency] of [659.25,987.77].entries()) {
      const at = audio.currentTime + i * .2;
      const oscillator = audio.createOscillator(), volume = audio.createGain();
      oscillator.frequency.value = frequency;
      volume.gain.setValueAtTime(0,at);
      volume.gain.linearRampToValueAtTime(.085,at+.025);
      volume.gain.exponentialRampToValueAtTime(.0001,at+.85);
      oscillator.connect(volume);
      volume.connect(audio.destination);
      oscillator.start(at);
      oscillator.stop(at+.9);
    }
  }
  function display() {
    const second = Math.ceil(remaining/1000);
    if (lastSecond === second) return;
    lastSecond = second;
    const time = [Math.floor(second/60),second%60].map(x=>String(x).padStart(2,'0')).join(':');
    clock.textContent = time;
    meter.style.width = (100 * (1 - remaining/length(minutes)))+'%';
    document.title = phase === 'ready' ? pageTitle :
      (phase === 'done' ? text('时间到','Time’s up') : time+' · '+(phase === 'paused' ? text('已暂停','Paused') :
        minutes === 5 ? text('休息','Break') : text('自习','Focus'))) + ' · Peter';
  }
  function render() {
    const rest = minutes === 5, active = phase === 'running', paused = phase === 'paused', done = phase === 'done';
    room.dataset.phase = phase;
    room.dataset.mode = rest ? 'break' : 'focus';
    for (const choice of choices) {
      choice.setAttribute('aria-pressed',String(Number(choice.dataset.session)===minutes));
      choice.disabled = active || paused;
    }
    start.textContent = active ? text('暂停','Pause') : paused ? text('继续','Resume') :
      done ? (rest ? text('继续自习','Study again') : text('休息 5 分钟','Take 5 min')) :
      rest ? text('开始休息','Start break') : text('开始自习','Start studying');
    reset.disabled = phase === 'ready';
    const soundLabel = text('结束提示音','End chime');
    bell.setAttribute('aria-pressed',String(chime));
    bell.setAttribute('aria-label',soundLabel);
    bell.title = soundLabel + (chime ? text('已开启',' on') : text('已关闭',' off'));
    msg.textContent = paused ? text('我在这儿等你。','I’ll save your seat.') :
      done ? (rest ? text('休息好了？书还摊在那一页。','Ready? I kept your page open.') :
        text('写完这一轮了。起来走走吧。','That’s a wrap. Let’s stretch our legs.')) :
      rest ? (active ? text('看看窗外，歇歇眼睛。','Look out the window for a bit.') : text('一起歇五分钟？','Take five with me?')) :
      active ? text('嘘，我也在写。','Shh. I’m working too.') :
        text('旁边的座位给你留着。','I saved you a seat.');
    lastSecond = -1;
    display();
    document.dispatchEvent(new Event('peter:study'));
  }
  function sync() {
    clearTimeout(tick);
    if (phase !== 'running') return;
    remaining = Math.max(0,Math.min(length(minutes),end-Date.now()));
    if (!remaining) {
      phase = 'done';
      save();
      render();
      if (Date.now() - end < 60000) ring();
      return;
    }
    display();
    tick = setTimeout(sync,(remaining%1000 || 1000) + 4);
  }
  function select(value) {
    clearTimeout(tick);
    minutes = value;
    if (minutes !== 5) focus = minutes;
    phase = 'ready';
    end = 0;
    remaining = length(minutes);
    save();
    render();
  }
  for (const choice of choices) choice.addEventListener('click',()=>{
    if (phase === 'ready' || phase === 'done') select(Number(choice.dataset.session));
  });
  start.addEventListener('click',()=>{
    if (phase === 'running') {
      sync();
      if (phase === 'done') return;
      clearTimeout(tick);
      phase = 'paused';
    } else {
      if (phase === 'done') {
        minutes = minutes === 5 ? focus : 5;
        remaining = length(minutes);
      }
      end = Date.now()+remaining;
      phase = 'running';
      soundReady();
    }
    save();
    render();
    sync();
  });
  reset.addEventListener('click',()=>select(minutes));
  bell.addEventListener('click',()=>{
    chime = !chime;
    if (chime) soundReady();
    save();
    render();
  });
  document.addEventListener('languagechange',()=>{
    pageTitle = document.title;
    render();
  });
  document.addEventListener('visibilitychange', sync);
  window.addEventListener('pageshow', sync);
  restore();
  // A reload drops the audio context. The next gesture can re-enable the bell.
  if (phase === 'running' && chime) {
    const rearm = () => {
      if (phase === 'running' && chime) soundReady();
      document.removeEventListener('pointerup',rearm);
      document.removeEventListener('keydown',rearm);
    };
    document.addEventListener('pointerup',rearm);
    document.addEventListener('keydown',rearm);
  }
  render();
  sync();
})();
