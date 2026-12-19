// A two-voice, eight-bar theme for the hillside, played only on request.
(() => {
  const controls = [...document.querySelectorAll('[data-player]')];
  const keys = [...document.querySelectorAll('[data-offset]')];
  const sequence = document.querySelector('.sequence');
  const playhead = document.querySelector('.playhead');
  const sounding = new Set();
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)');
  let shift = 0, animation = 0, startTime = 0;
  const status = document.getElementById('music-status');
  const bars = [
    [[48,55,62,64], [[0,76,2.5],[3,74,1],[4,72,2],[6,67,1.5]]],
    [[47,55,59,62], [[0,71,1.5],[2,74,2],[4,79,3]]],
    [[45,52,60,67], [[0,76,2],[2,74,1],[3,72,2],[6,69,1.5]]],
    [[41,48,57,64], [[0,67,2],[2,65,1.5],[4,69,3]]],
    [[48,55,62,64], [[0,72,2],[2,76,2],[4,79,1.5],[6,81,1.5]]],
    [[43,50,59,62], [[0,79,3],[4,74,1.5],[6,71,1.5]]],
    [[41,48,57,64], [[0,72,1],[1,74,1],[2,76,2],[4,72,1.5],[6,69,1.5]]],
    [[43,50,57,62], [[0,67,1.5],[2,69,1.5],[4,71,2],[7,74,.75]]]
  ];
  const pattern = [0,1,2,1,3,1,2,1];
  const stepTime = 60 / 88 / 2;
  let context, out, echo, timer;
  let step = 0, next = 0;
  function voice(time, note, length, strength, wave) {
    const oscillator = context.createOscillator();
    oscillator.type = wave;
    sounding.add(oscillator);
    oscillator.onended = () => sounding.delete(oscillator);
    oscillator.detune.value = 100 * shift;
    oscillator.frequency.value = 440 * 2 ** ((note-69)/12);
    const volume = context.createGain();
    const gain = volume.gain;
    gain.setValueAtTime(0, time);
    gain.linearRampToValueAtTime(strength, time + .017);
    gain.exponentialRampToValueAtTime(strength * .28, time + length * .52);
    gain.exponentialRampToValueAtTime(.0001, time + length + .19);
    oscillator.connect(volume);
    volume.connect(out);
    volume.connect(echo);
    oscillator.start(time);
    oscillator.stop(time + length + .2);
  }
  function schedule() {
    if (next < context.currentTime) {
      next = context.currentTime + .04;
      startTime = next - stepTime * step;
    }
    while (next < context.currentTime + .18) {
      const [chord, melody] = bars[Math.floor(step/8)];
      const beat = step % 8;
      voice(next, chord[pattern[beat]], stepTime*1.65, beat===0 ? .115 : .062, 'sine');
      for (const [position,note,duration] of melody) {
        if (beat !== position) continue;
        voice(next, note, stepTime * duration, .07, 'triangle');
        voice(next, note+12, .21, .012, 'sine');
      }
      next += stepTime;
      step = (step+1) % (8*bars.length);
    }
  }
  function createPlayer() {
    context = new (window.AudioContext || window.webkitAudioContext)();
    out = context.createGain();
    out.gain.value = .67;
    out.connect(context.destination);
    echo = context.createDelay(1);
    echo.delayTime.value = stepTime * 1.5;
    const wet = context.createGain();
    wet.gain.value = .17;
    echo.connect(wet).connect(out);
    next = context.currentTime + .04;
    startTime = next;
  }
  function renderNotes() {
    const nodes = [];
    const add = (pos, note, duration, bass = false) => {
      const el = document.createElement('i');
      if (bass) el.className = 'bass';
      el.style.left = pos * 100 / 64 + '%';
      el.style.width = duration * 100 / 64 + '%';
      el.style.bottom = (note + shift - 38) * 1.91 + '%';
      nodes.push(el);
    };
    bars.forEach(([chord, melody], i) => {
      pattern.forEach((idx,b)=>add(i*8+b, chord[idx], .81, true));
      melody.forEach(([b,n,d])=>add(i*8+b, n, d-.12));
    });
    sequence.replaceChildren(...nodes);
  }
  for (const key of keys) key.addEventListener('click',()=>{
    shift = Number(key.dataset.offset);
    for (const other of keys) other.setAttribute('aria-pressed',String(other === key));
    for (const voice of sounding) voice.detune.setTargetAtTime(100*shift,context.currentTime,.012);
    renderNotes();
  });
  renderNotes();
  function draw() {
    if (!timer) return;
    const pos = Math.max(0,context.currentTime - startTime) / (stepTime * 64) % 1;
    playhead.style.left = (reduced.matches ? Math.floor(pos*8)/8 : pos) * 100 + '%';
    animation = requestAnimationFrame(draw);
  }
  function update() {
    const playing = Boolean(timer);
    const zh = document.documentElement.lang === 'zh-CN';
    const text = zh ? (playing ? '暂停音乐' : '播放音乐') : (playing ? 'Pause music' : 'Play music');
    for (const control of controls) {
      control.setAttribute('aria-pressed',String(playing));
      control.querySelector('.play-label').textContent = text;
    }
    status.textContent = zh ? (playing ? '音乐播放中' : '音乐已暂停') : (playing ? 'Music playing' : 'Music paused');
  }
  async function toggle() {
    if (controls[0].disabled) return;
    controls.forEach(c=>c.disabled=true);
    try {
      if (!context) createPlayer();
      status.classList.add('sr');
      if (timer) {
        clearInterval(timer);
        cancelAnimationFrame(animation);
        timer = undefined;
        await context.suspend();
      } else {
        window.dispatchEvent(new Event('peter:demo-play'));
        await context.resume();
        schedule();
        timer = setInterval(schedule,64);
        draw();
      }
      update();
    } catch {
      clearInterval(timer);
      cancelAnimationFrame(animation);
      timer = undefined;
      if (context) context.close().catch(()=>{});
      context = undefined;
      step = 0;
      sounding.clear();
      update();
      status.classList.remove('sr');
      status.textContent = document.documentElement.lang === 'zh-CN' ? '当前浏览器无法播放音频。' : 'Your browser could not play audio.';
    } finally {
      controls.forEach(c=>c.disabled=false);
    }
  }
  for (const control of controls) control.addEventListener('click',toggle);
  window.addEventListener('peter:music-play',()=>{ if (timer) toggle(); });
  document.addEventListener('languagechange',update);
  document.addEventListener('visibilitychange',()=>{
    if (document.hidden && timer) toggle();
  });
})();
