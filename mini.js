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
  function pixelArt(ctx) {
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

    function head(blink, talking, headphones, hat, reading=false) {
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
        box('#',20,reading?16:15,2,3);box('n',27,reading?16:15,2,3);
        box('w',20,reading?16:15);box('w',27,reading?16:15);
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
    return {box,stamp,head,jacket};
  }
  const {box,stamp,head,jacket}=pixelArt(ctx);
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
  let atDesk=false, music=false, currentTitle='', drowsy=false, folded=false, costume='', blink=false;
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
    if(atDesk || folded || document.hidden) return;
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
    if(atDesk || folded || document.hidden || document.querySelector('dialog[open]'))return;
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
    if(atDesk || folded || calm.matches || document.hidden)return;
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
    if(atDesk || calm.matches || document.hidden)return;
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
  // The night desk uses the same face and jacket as the character in the margin.
  function nightDesk(room, surface) {
    const g = surface.getContext('2d');
    if (!g) return;
    const art = pixelArt(g);
    const background = document.createElement('canvas');
    background.width=surface.width;
    background.height=surface.height;
    const back=background.getContext('2d');
    if (!back) return;
    const ink='#14142d', wood='#713e48', edge='#352439', light='#ffd782';
    function brush(c) {
      function rect(x,y,w,h,color) {
        c.fillStyle=color;
        c.fillRect(x,y,w,h);
      }
      function line(x,y,x2,y2,color,size=1) {
        const steps=Math.max(Math.abs(x2-x),Math.abs(y2-y),1);
        for(let k=0;k<=steps;k++) rect(Math.round(x+(x2-x)*k/steps),Math.round(y+(y2-y)*k/steps),size,size,color);
      }
      function oval(x,y,rx,ry,color) {
        for(let j=-ry;j<=ry;j++){
          const r=Math.round(rx*Math.sqrt(1-(j/ry)**2));
          rect(x-r,y+j,2*r+1,1,color);
        }
      }
      function glow(x,y,r,color) {
        const grad=c.createRadialGradient(x,y,0,x,y,r);
        grad.addColorStop(0,color);
        grad.addColorStop(1,'transparent');
        rect(x-r,y-r,r*2,r*2,grad);
      }
      return {rect,line,oval,glow};
    }
    function scenery() {
      const {rect:r,line:l,oval:o,glow}=brush(back);
      let seed=1717;
      const dice=n=>{seed=seed*16807%2147483647;return Math.floor(seed/2147483647*n)};
      // Dusk over the water, seen through the casement.
      r(0,0,210,126,ink);
      r(2,2,206,119,'#43304a');
      r(3,5,204,86,'#523750');
      for(let x=5;x<209;x+=7)r(x,2,1,89,'#402e46');
      r(29,2,155,84,ink);r(31,3,151,81,'#744052');r(32,4,150,80,'#a76160');
      r(33,5,148,78,edge);
      const sky=back.createLinearGradient(0,6,0,65);
      ['#171b4d','#283881','#525da8','#a674b2','#fba083'].forEach((c,i)=>sky.addColorStop(i/4,c));
      r(35,7,144,70,sky);
      for(let i=0;i<110;i++)r(36+dice(141),8+dice(39),1,1,['#ffefc8','#a7c4ff','#7980ca'][i%3]);
      glow(146,30,20,'#fff4a257');
      o(146,30,7,7,'#ffd882');o(146,29,7,6,'#fff2ba');
      r(142,30,3,2,'#ffe6a6');r(145,33,2,1,'#ffe6a6');
      for(const [x,y,w] of [[39,27,13],[53,30,10],[108,35,11],[116,37,8],[129,36,8],[152,34,20],[155,37,12],[81,42,24]]){
        r(x,y,w,1,'#897aba');r(x+3,y-1,w-5,1,'#7874ba');r(x+w-3,y,5,1,'#b489bf');
      }
      for(let x=35;x<179;x++){
        const h=Math.round(9+2*Math.sin(x*.21)+3*Math.cos(x*.08))+dice(2);
        r(x,61-h,1,h,'#635791');
      }
      for(let x=35;x<179;){
        const w=3+dice(6),h=5+dice(9);
        r(x,62-h,w,h,'#403e79');r(x,62-h,1,h,'#7060a0');
        x+=w+dice(2);
      }
      // A pair of towers and warm windows along the river.
      r(123,39,1,19,'#232b5c');r(123,38,1,1,'#ffada8');
      o(123,46,2,2,'#422b61');r(122,47,3,13,'#32305d');o(123,52,3,3,'#2a295c');
      r(121,51,4,1,'#ed797e');r(122,45,2,1,light);
      r(135,43,4,17,'#313265');l(136,42,139,37,'#313265',2);r(138,39,2,21,'#313265');
      r(138,42,1,14,'#7f76c2');
      for(let x=35;x<178;){
        const h=3+dice(9),w=3+dice(5);
        r(x,63-h,w,h,'#272752');
        for(let j=0;j<h-1;j+=2)for(let i=1;i<w;i+=2)
          if(!dice(3))r(x+i,63-h+j,1,1,dice(2)?'#ffbb79':'#908ed0');
        x+=w+1;
      }
      r(35,62,144,16,'#313c7a');
      for(let i=0;i<190;i++){
        const x=35+dice(139),y=62+dice(16);
        r(x,y,1+dice(4),1,Math.abs(x-147)<dice(10)?'#fcb17d':['#4462a4','#7c6fb2','#232e68'][i%3]);
      }
      for(const x of [34,70,158,178]){
        r(x,6,3,73,ink);r(x,6,1,73,'#76506a');
      }
      r(34,18,146,2,ink);r(34,18,146,1,'#543b63');
      r(27,78,159,6,ink);r(28,79,157,2,'#bc7465');r(29,81,155,1,'#75414d');
      // Shelves and books to the right of the window.
      r(181,3,27,87,ink);r(184,4,23,86,'#2f233c');
      const spines=['#386889','#cf6548','#7c5983','#e1975f','#386e6d','#753946'];
      for(const y of [26,51,76]){
        for(let x=185;x<205;){
          const w=3+dice(3),h=11+dice(9);
          r(x,y-h,w,h,ink);r(x+1,y-h+1,w-1,h-1,spines[dice(6)]);
          r(x+1,y-h+2,w-1,1,'#ffc883');r(x+1,y-3,w-1,1,'#382943');
          x+=w;
        }
        r(182,y,26,4,ink);r(183,y,25,1,'#b16458');r(183,y+1,25,1,wood);
      }
      // A postcard, a pinned note and a hanging vine.
      r(9,22,14,18,edge);r(8,21,14,18,'#f6cc9e');r(10,23,10,11,'#987fb0');
      o(16,26,2,2,'#ffeaa6');r(10,30,10,4,'#39567a');r(12,20,5,2,'#b38976');
      r(19,36,9,9,'#efad65');r(20,38,6,1,'#ab6650');r(20,40,4,1,'#ab6650');
      for(const x of [6,24,31,172,178,183]){
        const tip=13+dice(22);
        r(x,2,1,tip,ink);
        for(let y=4;y<tip;y+=4){
          const left=dice(2);
          o(x+(left?-2:2),y,3,2,'#1e3442');o(x+(left?-2:2),y,2,1,dice(2)?'#34706b':'#529078');
        }
      }
      // Wooden worktop and the reading light.
      r(1,90,208,34,ink);r(2,92,206,28,'#9f5351');
      r(2,93,206,22,'#be6852');r(2,115,206,2,'#ffad65');r(2,118,206,4,'#6d3943');
      for(let i=0;i<66;i++) r(3+dice(187),94+dice(21),2+dice(17),1,i%2?'#b35c50':'#d47e57');
      o(75,101,56,10,'#dc8051');o(71,100,43,8,'#f79f58');
      glow(57,72,60,'#ff9e4077');
      o(39,101,15,2,wood);r(28,97,21,4,ink);r(29,97,19,2,'#55668a');
      for(const [x,y,u,v] of [[36,96,25,63],[25,63,46,45]]){
        l(x,y,u,v,ink,4);l(x+2,y,u+2,v,'#94919c',1);
      }
      o(27,65,4,4,ink);o(27,65,2,2,'#e6a369');
      o(49,48,6,6,ink);o(50,49,6,6,'#ef7743');
      l(41,60,61,48,ink,3);l(42,60,61,49,'#ffd66e',2);
      for(let x=40;x<62;x++){
        const bottom=60-Math.floor((x-40)*.56);
        const top=48+Math.max(0,Math.floor((Math.abs(x-49)-4)*.7));
        if(bottom>top)r(x,top,1,bottom-top,x<45?'#ca4c34':'#fc8a3e');
      }
      glow(54,56,29,'#ffb1499c');o(54,56,4,3,'#fff6b6');
      l(43,60,61,49,'#fff7ba');
      // Books, cup, pen pot and chair.
      for(const [x,y,w,c] of [[6,106,29,'#4b6985'],[9,101,28,'#883443'],[6,95,27,'#337773']]){
        r(x,y,w,6,ink);r(x+1,y+1,w-2,4,c);r(x+3,y+2,w-4,2,'#ffd496');
      }
      o(62,103,10,2,wood);r(51,91,8,8,ink);r(52,92,6,6,'#e9b890');r(54,94,3,2,wood);
      r(55,89,14,14,ink);r(56,90,12,12,'#ffedba');r(56,90,12,2,'#744340');
      r(65,92,3,10,'#e2a46f');r(59,95,5,2,'#dc5c43');r(60,97,3,1,'#dc5c43');r(61,98,1,1,'#dc5c43');
      l(139,90,136,75,ink,3);l(140,90,137,75,'#ffcf77');
      l(143,90,146,74,ink,3);l(144,90,147,75,'#77bed4');
      r(135,85,14,14,ink);r(136,86,12,12,'#386a89');r(136,86,3,11,'#61b0bc');
      r(80,63,41,29,ink);r(82,61,37,28,ink);r(82,65,37,26,'#8d4345');r(83,63,35,24,'#b6604f');
    }
    scenery();
    const {rect:r,oval:o,line:l}=brush(g);
    function cat(t) {
      // Ginger tabby on a folded sweater.
      o(173,104,25,4,'#743947');
      const y=94+(t%32<12?1:0);
      o(177,y,17,10,ink);o(177,y,16,9,'#e87943');o(175,y-2,14,7,'#ffad55');
      for(const x of [175,180,185])l(x,y-8,x+1,y-5,'#c9623e',2);
      o(163,96,11,8,ink);o(163,96,10,7,'#ffb252');
      for(const [x,s] of [[154,1],[171,-1]]){
        for(let a=0;a<7;a++){
          r(x-(s<0?a:0),86+a,a+1,1,ink);
          if(a>1)r(x+(s<0?1-a:1),86+a,a-1,1,'#ffb252');
        }
      }
      r(161,89,2,3,'#ce633d');r(164,89,2,2,'#ce633d');
      o(163,100,7,3,'#fff1bb');r(156,96,4,1,ink);r(166,96,4,1,ink);r(162,98,2,1,wood);
      o(174,102,5,2,'#ffe1a0');
      o(186,101,10,4,ink);o(186,100,9,4,'#ec8842');
      r(178,99,9,4,'#f89b49');r(180,99,2,4,'#c65f3c');r(185,98,2,4,'#c65f3c');
      o(177,101,3,2,'#ffe1a0');
    }
    function notebook(studying,t) {
      for(let j=0;j<16;j++) {
        const w=21+Math.floor(j*.38);
        r(103-w,96+j,w*2,1,ink);
        if(j>0 && j<14) {
          r(105-w,96+j,w*2-4,1,j===13?'#db9658':'#fff2bd');
          r(102,96+j,2,1,'#e5b47d');
          if(j%3===0){
            r(107,96+j,w-10,1,'#a59086');
            r(108,96+j,5+j%5,1,'#696981');
          }
        }
      }
      // Wrist moves along the written line, then back to the next one.
      const shift=studying?Math.floor(t/3)%8:0;
      const y=studying?99+Math.floor(t/24)%3*3:100;
      const x=studying?91+shift:86;
      r(88,99,shift+3,1,'#6c6b83');
      if(y>99)r(87,102,shift+4,1,'#707487');
      if(y>102)r(86,105,shift+5,1,'#78718a');
      l(114,85,121,95,ink,8);l(114,85,122,96,'#39619b',6);
      l(118,85,124,95,'#4a78af',2);
      r(114,95,13,7,ink);r(115,96,10,4,'#518ac0');
      o(113,99,5,3,ink);o(113,99,4,2,'#ffcd8a');
      l(85,85,77,95,ink,8);l(86,85,78,95,'#5c91cd',6);
      l(87,84,79,94,'#94c9ef',2);
      l(78,96,x-5,y-3,ink,7);l(79,97,x-5,y-2,'#649ad1',5);
      l(79,97,x-4,y-2,'#a9d9ed',1);
      o(x-1,y,5,3,ink);o(x-1,y,4,2,'#ffcf96');
      if(studying) {
        const top=x-5+(t%2);
        l(top,y-11,x+3,y+1,ink,2);
        l(top,y-11,x+2,y-1,'#ffb42d');
        r(top-1,y-12,3,2,'#f26464');r(x+3,y+2,1,1,ink);
        r(x-2,y-1,4,2,'#ffcf96');
      } else {
        l(91,107,100,104,ink,2);l(91,107,100,104,'#ed8843');
      }
    }
    let frameTimer, inView=false;
    function draw(){
      clearTimeout(frameTimer);
      if (!inView || document.hidden) return;
      const study = room.dataset.phase==='running' && room.dataset.mode==='focus';
      const rest = room.dataset.phase==='running' && room.dataset.mode==='break';
      const t = calm.matches ? 0 : Math.floor(Date.now()/180);
      g.drawImage(background,0,0);
      for (const [x,y,offset] of [[55,12,2],[90,28,6],[118,14,0],[133,31,4],[166,25,10]]){
        const lit=(t+offset)%21;
        if(lit<5){r(x-1,y,3,1,'#add3ff');r(x,y-1,1,3,'#b9c9ff')}
        r(x,y,1,1,'#fff3c2');
      }
      for(let i=0;i<3;i++){
        const step=(t+i*5)%16;
        r(60+i*2+Math.round(Math.sin(step/2)),87-step,1,3,'rgba(255,237,193,'+((16-step)/34)+')');
      }
      g.save();
      g.translate(80,56);
      // The seated pose has wider, forward-reaching shoulders.
      art.stamp(2,23,[
        '..........###########...#####',
        '.......###cc#ooooooo#####ooo###',
        '......#cccca#OOOOOofssss#OOO#bb##',
        '.....#ccaaab#OoOOO#fffff#oOo#bbdb#',
        '....#caabbbbd#ooO#kwwwi#OOo#bbddb#',
        '...#caabbdbbbboo#b#iii#b#o#bbdddub#',
        '..#caabbdbbbbb#bbdb#i#bbbb#bbdduddb#',
        '.#caabbdbbbbbbbbbdbbibbbbbbbbdduudbb#',
        '.#aabbbdbbbbbbbbbdbbibbbbbbeebduudbb#',
        '#cabbbddbbbbbbbbbdbyibbbbbbyybduudbbb#',
        '#abbbbddbbbbbbbbbdbyibbbbbbbbbduuddbb#',
        '#bbbdbudbbbbbbbbbdbyibbbbbbbbbduuudbb#',
        '#bbdduudbbbbbbbbbdbyibbbbbbbbbduuudbb#',
        '#bbdduudbbbbbbbbbdbyibbbbbbbbbduuudbb#',
        '#bdduuudbbbbbbbbbdbyibbbbbbbbbduuuddb#',
        '######################################'
      ]);
      g.translate(0,study?2+Number(t%12<4):Number(t%20<9));
      art.head(rest || t%29===11,false,music,'',study);
      g.restore();
      notebook(study,t);
      cat(t);
      if(!calm.matches)frameTimer=setTimeout(draw,180);
    }
    function updateSeat() {
      const quiet=room.dataset.phase==='running' || room.dataset.phase==='paused';
      const seated=quiet || inView;
      if(seated!==atDesk){
        atDesk=seated;
        if(atDesk)resetBubble();
        host.classList.toggle('at-desk',atDesk);
        paint();schedule();blinkSoon();
      }
      draw();
    }
    document.addEventListener('peter:study',updateSeat);
    document.addEventListener('visibilitychange',draw);
    calm.addEventListener?.('change',draw);
    window.addEventListener('peter:track',draw);
    if (typeof IntersectionObserver==='function'){
      new IntersectionObserver(([entry])=>{
        inView=entry.isIntersecting;
        updateSeat();
      }).observe(surface);
    } else {
      inView=true;
      updateSeat();
    }
  }

  document.body.appendChild(host);
  let tucked=false;
  try{tucked=sessionStorage.getItem('peter.mini.folded')==='1';}catch{}
  setFolded(tucked);handleScroll();blinkSoon();schedule(16000+Math.random()*8500);
  const room=document.getElementById('study-room'), scene=document.getElementById('study-scene');
  if(room && scene) nightDesk(room,scene);
})();
