/* The little person in the margin. Coordinates are individual logical pixels. */
(() => {
  'use strict';
  if (document.getElementById('mini-peter')) return;
  const host = document.createElement('div');
  host.id = 'mini-peter';
  host.innerHTML = `
    <button type="button" class="mp-person">
      <canvas width="40" height="48" aria-hidden="true"></canvas>
    </button>
    <div class="mp-bubble" hidden>
      <span class="mp-sentence" aria-live="polite" aria-atomic="true"></span>
      <button type="button" class="mp-album" hidden></button>
    </div>
    <button type="button" class="mp-fold" aria-expanded="true">
      <svg viewBox="0 0 12 12" aria-hidden="true" shape-rendering="crispEdges">
        <path fill="currentColor" d="M1 3h2v2h2v2h2V5h2V3h2v3H9v2H7v2H5V8H3V6H1z"/>
      </svg>
    </button>`;
  const person = host.querySelector('.mp-person');
  const canvas = person.querySelector('canvas');
  const ctx = canvas.getContext('2d');
  if (!ctx) return;
  const bubble = host.querySelector('.mp-bubble');
  const text = host.querySelector('.mp-sentence');
  const album = host.querySelector('.mp-album');
  const fold = host.querySelector('.mp-fold');
  const small = matchMedia('(max-width: 740px), (max-height: 490px)');
  const calm = matchMedia('(prefers-reduced-motion: reduce)');
  const choose = (zh, en) => document.documentElement.lang.startsWith('en') ? en : zh;
  const palette = {
    '#':'#15182d', 'n':'#28283e', 'h':'#383549', 'l':'#54485a', 't':'#82707b',
    'w':'#fffdf1', 'i':'#e7faff', 'y':'#ffd269', 'e':'#fa9847',
    'f':'#ffd39c', 's':'#eda46c', 'p':'#c67655', 'r':'#f79372',
    'c':'#b3e6ff', 'a':'#83bfee', 'b':'#558ac6', 'd':'#345995', 'u':'#243e70',
    'o':'#5a3834', 'O':'#95614c', 'k':'#fff1cf', 'K':'#e2bc8d', 'j':'#bb8766',
    'R':'#ed3342', 'x':'#a9223e', 'A':'#f65f50', 'L':'#ffd750', 'V':'#719456',
    '~':'rgba(19,28,50,.20)'
  };
  function box(color,x,y,w=1,h=1) {
    ctx.fillStyle=palette[color];
    ctx.fillRect(x,y,w,h);
  }
  function stamp(x,y,rows) {
    for(let j=0;j<rows.length;j++) {
      const pixels=rows[j];
      for(let i=0;i<pixels.length;) {
        const color=pixels[i];
        let end=i+1;
        while(pixels[end]===color)end++;
        if(color!=='.') box(color,x+i,y+j,end-i);
        i=end;
      }
    }
  }

  function head(blink, talking, headphones, hat) {
    // A forelock that curls into the left lens, a loose curl over each ear.
    stamp(5,1,[
      '...........####...###',
      '.......####hhhh###hnn####',
      '.....##lllhhnnnhhnnhhhhhn#',
      '....#lhhnnnnnnnnnnnnnnnlhn##',
      '...#hnnnnhhhnnnnnnhnn#nnnhhn#',
      '..#nhhnnllhnnnnnnnhn##hnnnnh#',
      '..#hhnnhhnnn#nnnnnn#s#nllnnn##',
      '.#nhnnnnn#nnhnnnnn#fff#nhhnnnn#',
      '#nhnnnnh#nhhnnn#nn#ffff#nnhnn#',
      '#hnnnnhhnnnnnn#sn#ffffff#nnhn#',
      '#nnnnhhn#nnnn#sf#sfffffff#nnhn#',
      '.#nnnnn#hnnn#sffffffffffff#nnn#',
      '.#nnnhn#nnnh#sfffffffffffff#nn#',
      '#hnnnn##hnnn#sfffffffffffff#n#',
      '#nnnh#sp#nnn#sfffffffffffff#n#',
      '.#nnn#fs#hnn#sfffffffffffff#n#',
      '.#hnn#sp#nnh#sfffffffffffff#nn#',
      '#hnnnn#sp#nh#sfffffffffffff#hn#',
      '#nnnhnn###nn#ssrrrffffffrrs#nn#',
      '.#hnnhnnn#nh#ssfffffffffff#nn#',
      '..#nnnnhn#n#n#ssfffffffff#nh#',
      '...##nnhnn#nnn#pssssssss#nn#',
      '.....##nn#nn###o###########',
      '.......######'
    ]);
    // The left temple disappears behind the hair.
    stamp(16,12,[
      '..####......###',
      '#......##......#',
      '########.######',
      '#c.....###....#',
      '#i.....#.#....#',
      '#......#.#....#',
      '.#....#...#..#',
      '..####.....##'
    ]);
    box('f',17,13,14);box('#',14,14,3);box('s',24,18);
    if(blink){ box('#',19,17,3); box('#',27,17,2); }
    else {
      box('#',20,15,2,3);box('n',27,15,2,3);
      box('w',20,15);box('w',27,15);
    }
    if(talking){box('o',22,21,3,2);box('r',23,22,2);}
    else box('o',22,21,3);
    if(headphones){
      stamp(5,0,[
        '........###############',
        '......##wwiiiiiiiiiiaaa##',
        '....##iiacccccaaaaaaabbbd##',
        '...#wac###############udddd#',
        '..#wc##...............##bud#',
        '.#wc#...................#du#',
        '.#ac#....................#u#',
        '#cc#......................#d#',
        '#ca#......................#d#',
        '#ba#......................#d#',
        '#bb#......................#d#',
        '#db#......................#d#',
        '#db#......................#d#'
      ]);
      stamp(3,12,[
        '..#######',
        '.#wwiaacn#',
        '#wccbbbun#',
        '#icaaabun#',
        '#caayabun#',
        '#aayyybun#',
        '#baayabun#',
        '.#bbbdu##',
        '..#####'
      ]);
      stamp(32,12,['.###','#cbd#','#abd#','#abd#','#abd#','#bbd#','#bd#','###']);
    } else if(hat==='red'){
      stamp(5,0,[
        '.........############',
        '......###AARRRRRRRRRx##',
        '....##AARRRxRRxRRxRRxRx##',
        '...#AARRRxRRRxRRxRRxRRxxx#',
        '..#ARRRRxRRRxRRxRRxRRxxxx#',
        '.###########################',
        '#AAARRRRRRRRRRRRRLLLLLRRRRxx#',
        '#RRRRRRRRRRRRRRRRLxLxLRRRRxx#',
        '#RRRRRRRRRRRRRRRRxLLLxRRRxxx#',
        '#xxxxxxxxxxxxxxxxxxLxxxxxxxx#',
        '.###########################'
      ]);
    } else if(hat==='cowboy'){
      stamp(0,0,[
        '.............##############',
        '............#AAAARRRRRRRRRx#',
        '...........#AARRRRRRxxRRRRx#',
        '..........#AARRRRRRRRRRRRRxx#',
        '..........#ARRRRRRRRRRRRRxxx#',
        '.........#RRRRRRRRRRRRRRRxxxx#',
        '....###..#oooooOOOOOOyyOooooo#..###',
        '...#AA###RRRRRRRRRRRRRRRRRRRRR##RRx#',
        '...#ARRRAAARRRRRRRRRRRRRRRRRRRRRRxx#',
        '....##RRRRRRRRRRRRRRRRRRRRRRRRxxx##',
        '......###########################'
      ]);
    }
  }
  function jacket(scarf) {
    stamp(9,23,[
      '.....#####ooo########',
      '...##ca#OOOofssss#oo##',
      '..#ackk#OOOO#fff#oOo#b#',
      '.#aabKk#OooO#kw#oOoo#bb#',
      '.#abbKk#oo#bb#i#b#oo#db#',
      '#caabKk#bbbbbdbdbbbdbdbb#',
      '#aabbKk#bbbbbdbdbbee#dbb#',
      '#abdbKk#bbbbbdbdbbye#dbd#',
      '#abddKk#bbbbbdbdbbbdd#dd#',
      '#bdddu#bbabbadbdbabbd#du#',
      '.#ddu#abbdbbbdbdbbbbd#u#',
      '.#uu#babdbbbbdidbbbbd#u#',
      '..#u#bbdbbbbbdbdbbbbd##',
      '...#dbbbbbbbbdidbbbdd#',
      '...#dddddduuuuduudddd#',
      '....#################'
    ]);
    stamp(6,31,[
      '...######',
      '..#kwwwwk#',
      '..#kkwkkk#',
      '.#KkkkOkk#',
      '.#KkkOkkk#',
      '.#Kkkkkkk#',
      '.#jKKKKKj#',
      '..#######'
    ]);
    if(scarf) stamp(13,23,[
      '###############',
      '#RRxxRRRRRRRxxx#',
      '#wwikwwkkkkkiik#',
      '.#nn############',
      '.#RR#xxRRRRRxx#',
      '.#xx##########',
      '.#kk#',
      '.#nn#',
      '.#RR#',
      '.#xx#',
      '.#k##'
    ]);
  }
  function shoes(sitting, step){
    if(sitting) {
      stamp(11,39,[
        '...#####n##nn#######',
        '..#uhhhnnn#nnhhhuuwn#',
        '..#duuuunn#uuuuuuwnn#',
        '..#nuuuuuun#####wwwi#',
        '...#####nn#...######',
        '.......#nn###',
        '.......#wwwwi#',
        '........#####'
      ]);
    } else {
      stamp(14,38,[
        '#hhhnnnn#nnhhnnu#',
        '#hnnnnu###nhnnnu#',
        '#nnnnnu#.#nnnnnu#',
        '#nnnnnn#.#nnnnnn#',
        '########.########'
      ]);
      const foot=['#hhnnnu##','#wwknnhhh#','#iiacccca#','.########'];
      stamp(14,42-step,foot);stamp(23,42,foot);
    }
  }
  function calf() {
    stamp(0,0,[
      '..........#...##........#',
      '.#########h###wh##....##O#',
      '#oOOwkkk##wwOOOkk#...#OO#',
      '#OOOkw##OOOwOOOwk##.#OO#',
      '#Okwwk#O#wwwkwwkk#O####',
      '#kkwk#oo#nwkkw#kkk#O#',
      '.#kkk###kkkkwkkkk##',
      '.#KKKKK##rrrssss#',
      '.#o##OO#.#pprrpp#',
      '.#k#.#k#..######',
      '.###.###'
    ]);
  }
  let music=false, currentTitle='', drowsy=false, folded=false, costume='', blink=false;
  let visibleMessage='', lastInput=Date.now(), hoppedAt=0, lastSong='', lastSongAt=0;
  let dressTimer, fadeTimer, typeTimer, napTimer, tickTimer, talkTimer, currentPhrase=-1;
  let bag=[], taps=0, tapsAt=0;
  const sayings=[
    'The Greatest Love Of All',
    'The Bridges of Madison County',
    'If you like piña colada',
    'Better Call Saul!',
    "Let's start giving",
    'I can do all things...',
    '哦这不是device吗居然？',
    'all my life...anastasia...',
    'Namast3',
    'Too many tears I wait',
    'whisper of the wisdom',
    'snow flakes in Janurary',
    'Blyat',
    'All my troubles seem so far away',
    '这他妈niko真他妈废',
    '这是一架冲上云霄的银河战舰！',
    'All You Need is Love',
    '哦对了，我还做过一张专辑。',
    '我至少今天学会davay这个单词了',
    '先转到C调。',
    '我想表达什么？',
    'Holy Grandmother',
    'Normalize! Normalize! Normalize!'
  ];
  const quotesBySong=[
    [/^Escape\b/i,2], [/^Let It Be\b/i,10], [/^Yesterday\b/i,13],
    [/^Heal the World\b/i,4], [/^All You Need Is Love\b/i,16],
    [/^(?:The )?Greatest Love Of All\b/i,0]
  ];
  function nextPhrase() {
    if(!bag.length){
      bag=sayings.map((_,i)=>i);
      for(let i=bag.length-1;i>0;i--){
        const n=Math.floor(Math.random()*(i+1));
        [bag[n],bag[i]]=[bag[i],bag[n]];
      }
    }
    if(bag.length>1 && bag[bag.length-1]===currentPhrase)bag.unshift(bag.pop());
    return bag.pop();
  }
  function labels(){
    const restore=choose('叫回 Mini Peter','Bring Mini Peter back');
    const chat=choose('和 Mini Peter 聊聊','Talk to Mini Peter');
    const tuck=choose('让 Mini Peter 休息','Minimize Mini Peter');
    person.setAttribute('aria-label',chat);person.title=chat;
    fold.setAttribute('aria-label',folded?restore:tuck);fold.title=folded?restore:tuck;
    album.setAttribute('aria-label',choose('打开我的专辑','Open my album'));
  }

  function paint(){
    clearTimeout(tickTimer);
    if(folded || document.hidden) return;
    const time=Date.now();
    const motion=!calm.matches;
    const talking=motion && !!visibleMessage && (time-hoppedAt)<1300;
    drowsy=!visibleMessage && !music && time-lastInput>75000;
    const sitting= !visibleMessage && !music && time-lastInput>27500;
    const beat=motion && music && Math.floor(time/325)%2;
    const dip=motion && !music && Math.floor(time/1850)%2;
    const cow=costume==='cowboy';
    ctx.clearRect(0,0,40,48);
    box('~',10,45,23,2);box('~',7,46,29);
    ctx.save();
    ctx.translate(-1,0);
    shoes(sitting,beat?1:0);
    ctx.translate(0,(beat?1:0)+(sitting?3:0));
    jacket(costume==='red');
    ctx.save();
    ctx.translate(drowsy?1:0,drowsy?2:dip||0);
    head(drowsy || blink,talking && Math.floor(time/160)%2,music && !cow,costume);
    ctx.restore();ctx.restore();
    if(cow) {ctx.save();ctx.translate(0,36);calf();ctx.restore();}
    else if(drowsy) stamp(31,0,['.....####','.......#','......#','.....####','', '###','.#','###']);
    else if(music)stamp(32,1+(beat?0:2),['...####','...#yy#','.###y##','.#yy#y#','.#y####','.###']);
    if(motion){
      tickTimer=setTimeout(paint,talking?160:music?325:1850);
    } else if(!drowsy) {
      tickTimer=setTimeout(paint,Math.max(1200,(sitting?75010:27510)-(time-lastInput)));
    }
  }
  function resetBubble(){
    clearTimeout(typeTimer);clearTimeout(fadeTimer);
    bubble.hidden=true;
    album.hidden=true;
    text.textContent='';
    text.removeAttribute('aria-label');
    visibleMessage='';
    host.classList.remove('speaking');
  }
  function speak(which,interactive=false) {
    if(folded || document.hidden || document.querySelector('dialog[open]'))return;
    if(!interactive && (small.matches && (window.scrollY>80 || document.querySelector('#peter-ipod[data-opened="true"]')) || document.querySelector('#main-nav.open')))return;
    resetBubble();
    currentPhrase=which;
    visibleMessage=sayings[which];
    bubble.hidden=false;
    const action=which===17;
    text.hidden=action;album.hidden=!action;
    host.classList.add('speaking');
    const target=action?album:text;
    target.lang=/[\u3400-\u9fff]/.test(visibleMessage)?'zh-CN':'en';
    target.textContent=visibleMessage;
    if(!action && !calm.matches){
      // Typewriter effect stays visual only, without live-region updates per letter.
      text.setAttribute('aria-label',visibleMessage);
      const letters=Array.from(visibleMessage);
      const glyphs=letters.map(c=>{
        const el=document.createElement('span');
        el.textContent=c;el.style.visibility='hidden';
        el.setAttribute('aria-hidden','true');
        return el;
      });
      text.replaceChildren(...glyphs);
      let i=0;
      function type(){glyphs[i++].style.visibility='visible';if(i<glyphs.length)typeTimer=setTimeout(type,32);}
      type();
    }
    hoppedAt=Date.now();
    clearTimeout(dressTimer);
    costume=(which===15||which===16)?'red':(interactive && taps===7 || which===20)?'cowboy':'';
    dressTimer=setTimeout(()=>{costume='';paint();},12200);
    if(interactive && !calm.matches)canvas.animate?.([
      {transform:'translateY(0)'},{transform:'translateY(-10px)',offset:.4},
      {transform:'translateY(-9px)',offset:.65},{transform:'translateY(0)'}
    ],{duration:360,easing:'steps(4,end)'});
    paint();
    function dismiss(){
      if(album===document.activeElement || (action && bubble.matches(':hover'))){
        fadeTimer=setTimeout(dismiss,900);return;
      }
      resetBubble();
    }
    fadeTimer=setTimeout(dismiss,action?9800:5200+visibleMessage.length*32);
  }
  function schedule(ms=47000+Math.random()*48000) {
    clearTimeout(talkTimer);
    if(folded || calm.matches || document.hidden)return;
    talkTimer=setTimeout(()=>{
      if(!visibleMessage && (music || Date.now()-lastInput<74000))speak(nextPhrase());
      schedule();
    },ms);
  }
  function wake() {
    const wasSeated=Date.now()-lastInput>27500;
    lastInput=Date.now();
    if(wasSeated)paint();
  }
  function setFolded(value) {
    folded=value;host.classList.toggle('folded',folded);
    fold.setAttribute('aria-expanded',String(!folded));
    person.hidden=folded;
    if(folded)resetBubble();
    labels();wake();paint();schedule();
    try{sessionStorage.setItem('peter.mini.folded',folded?'1':'0');}catch{}
  }
  function handleScroll(){
    host.classList.toggle('away',window.scrollY>80);
    if(small.matches && visibleMessage && document.activeElement!==album)resetBubble();
    wake();
  }
  function blinkSoon(){
    clearTimeout(napTimer);
    if(calm.matches || document.hidden)return;
    napTimer=setTimeout(()=>{
      if(!folded && !drowsy){blink=true;paint();}
      napTimer=setTimeout(()=>{blink=false;paint();blinkSoon();},150);
    },3300+Math.random()*5200);
  }
  person.addEventListener('click',()=>{
    wake();
    taps=Date.now()-tapsAt<1900?taps+1:1;tapsAt=Date.now();
    speak(taps===5?12:taps===7?20:taps===9?17:nextPhrase(),true);schedule();
  });
  album.addEventListener('click',()=>{
    person.focus({preventScroll:true});
    resetBubble();window.dispatchEvent(new Event('peter:album'));
  });
  fold.addEventListener('click',()=>{
    setFolded(!folded);
    if(!folded) person.focus({preventScroll:true});
  });
  document.addEventListener('pointerdown',e=>{
    wake();
    if(!host.contains(e.target) && visibleMessage)resetBubble();
  },{passive:true});
  document.addEventListener('keydown',e=>{
    wake();
    if(e.key==='Escape' && visibleMessage) {
      if(document.activeElement===album)person.focus({preventScroll:true});
      resetBubble();
    }
  });
  window.addEventListener('scroll',handleScroll,{passive:true});
  document.addEventListener('languagechange',labels);
  document.addEventListener('visibilitychange',()=>{
    if(!document.hidden)wake();else resetBubble();
    blink=false;paint();schedule();blinkSoon();
  });
  calm.addEventListener?.('change',()=>{blink=false;paint();schedule();blinkSoon();});
  window.addEventListener('peter:track',e=>{
    const {title='',playing=false}=e.detail||{};
    const wasPlaying=music && currentTitle===title;
    music=!!playing;currentTitle=title;paint();
    if(!music || wasPlaying || calm.matches || folded || !title || visibleMessage)return;
    const cue=quotesBySong.find(q=>q[0].test(title));
    if(!cue || (lastSong===title && Date.now()-lastSongAt<85000))return;
    lastSong=title;lastSongAt=Date.now();
    setTimeout(()=>{
      if(music && currentTitle===title && !visibleMessage && !calm.matches && !folded){
        speak(cue[1]);schedule();
      }
    },2450);
  });
  document.body.appendChild(host);
  let tucked=false;
  try{tucked=sessionStorage.getItem('peter.mini.folded')==='1';}catch{}
  setFolded(tucked);handleScroll();blinkSoon();schedule(16000+Math.random()*8500);
})();
