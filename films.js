(() => {
  // Chinese title, English title, score out of ten, Peter's note, poster ID.
  const titles =
  // BEGIN TITLES
  [
    ["发条橙","A Clockwork Orange",10,"I was cured Alright!","reel-01"],
    ["全金属外壳","Full Metal Jacket",9.3,"Sir,yes Sir!","reel-02"],
    ["搏击俱乐部","Fight Club",9.1,"Slide...","reel-03"],
    ["木兰花","Magnolia",9.9,"Seduce & Destroy","reel-04"],
    ["一战再战","One Battle After Another",10,"No More Puxxy","reel-05"],
    ["血色将至","There Will Be Blood",9.7,"I Have Abandoned My Child!","reel-06"],
    ["大开眼戒","Eyes Wide Shut",9,"R.I.P Kurbrick","reel-07"],
    ["安德烈·鲁布廖夫","Andrei Rublev",9.4,"","reel-08"],
    ["野草莓","Wild Strawberries",10,"爱与和解...","reel-09"],
    ["七宗罪","Se7en",9.7,"电影最完美的节奏","reel-10"],
    ["复仇者联盟3","Avengers: Infinity War",8,"灭霸塑造得太好","reel-11"],
    ["复仇者联盟4","Avengers: Endgame",9,"完美的落幕","reel-12"],
    ["黑豹","Black Panther",9.7,"最好听的电影","reel-13"],
    ["奇异博士","Doctor Strange",8.9,"最帅的特效","reel-14"],
    ["两杆大烟枪","Lock, Stock and Two Smoking Barrels",10,"最搞笑的喜剧片","reel-15"],
    ["疯狂的石头","Crazy Stone",9.3,"当盖里奇是中国人","reel-16"],
    ["无间道风云","The Departed",10,"黄金时代的巅峰表演","reel-17"],
    ["奥德赛","The Odyssey",9.7,"完美的视听体验，动人的古典故事","reel-18"],
    ["唐人街","Chinatown",9.5,"Noir Film","reel-19"],
    ["闪灵","The Shining",9.9,"Here comes Johny!","reel-20"],
    ["蝙蝠侠：侠影之谜","Batman Begins",9.1,"传奇的开始","reel-21"],
    ["蝙蝠侠：黑暗骑士","The Dark Knight",9.8,"如果小丑赢了该多好","reel-22"],
    ["蝙蝠侠：黑暗骑士崛起","The Dark Knight Rises",9.8,"完美的落幕2","reel-23"],
    ["无耻混蛋","Inglourious Basterds",9.5,"German 3？","reel-24"],
    ["低俗小说","Pulp Fiction",10,"天才的剧本","reel-25"],
    ["X战警：逆转未来","X-Men: Days of Future Past",9.4,"我看的第一部漫威电影","reel-26"],
    ["热血警探","Hot Fuzz",8.6,"西蒙·佩吉的精彩表演","reel-27"],
    ["穆赫兰道","Mulholland Drive",9.6,"梦与悲伤","reel-28"],
    ["银河护卫队3","Guardians of the Galaxy Vol. 3",10,"没有遗憾","reel-29"],
    ["大佛普拉斯","The Great Buddha+",10,"艺术在手淫","reel-30"],
    ["和莎莫的500天","(500) Days of Summer",8.2,"愿你找到爱","reel-31"],
    ["阅后即焚","Burn After Reading",9,"严丝合缝地搞笑","reel-32"],
    ["鲸","The Whale",10,"文学戏剧的电影，精神的洗礼与重生","reel-33"],
    ["梦之安魂曲","Requiem for a Dream",7.7,"看得太难受了","reel-34"],
    ["黑天鹅","Black Swan",8.6,"什么是真正的接纳","reel-35"],
    ["午夜狂奔","Midnight Run",9.5,"see you in another life","reel-36"],
    ["浪潮","The Wave",9.7,"Nazi是一个安全的词汇，但独裁不是","reel-37"],
    ["爆裂鼓手","Whiplash",10,"代价是什么？","reel-38"],
    ["心灵奇旅","Soul",10,"人生的意义","reel-39"],
    ["爱乐之城","La La Land",8.2,"梦想错过","reel-40"],
    ["安妮·霍尔","Annie Hall",9.5,"讽刺就是人生","reel-41"],
    ["让子弹飞","Let the Bullets Fly",10,"","reel-42"],
    ["真探 第一季","True Detective · Season 1",10,"","reel-43"],
    ["纸牌屋 1-2季","House of Cards · Seasons 1–2",10,"","reel-44"],
    ["无耻之徒","Shameless",10,"","reel-45"],
    ["硅谷","Silicon Valley",10,"","reel-46"],
    ["风骚律师","Better Call Saul",10,"","reel-47"],
    ["绝命毒师","Breaking Bad",10,"","reel-48"],
    ["第二十二条军规","Catch-22",10,"","reel-49"],
    ["月光骑士","Moon Knight",10,"","reel-50"]
  ]
  // END TITLES
  ;

  const movies = titles.slice(0,42);
  const shelves = { movies, tens:movies.filter(row=>row[2]===10), tv:titles.slice(42) };
  const lang = (zh,en) => document.documentElement.lang==='en' ? en : zh;
  const section = document.getElementById('films');
  const grid = document.getElementById('cinema-grid');
  const pages = document.getElementById('cinema-pages');
  const viewer = document.getElementById('cinema-viewer');
  const filters = section.querySelectorAll('[data-shelf]');
  const pageSize = 12;
  let shelf = movies;
  let page = 0;
  let selected = 0;

  function element(tag, className, text) {
    const el = document.createElement(tag);
    if (className) el.className = className;
    if (text != null) el.textContent = text;
    return el;
  }
  function poster(el, id) {
    // The 48 × 64 drawings share one SVG, ten columns by five rows.
    const n = Number(id.slice(5)) - 1;
    el.style.backgroundPosition = (n%10)*100/9+'% '+Math.floor(n/10)*25+'%';
  }
  function writeNote(el, note) {
    el.lang = /[\u3400-\u9fff]/.test(note) ? 'zh-CN' : 'en';
    el.textContent = note;
    el.hidden = !note;
  }
  function tile([zh,en,score,note,id], index) {
    const li = element('li');
    const button = element('button','cinema-card');
    button.type = 'button';
    button.setAttribute('aria-haspopup','dialog');
    const title = lang(zh,en);
    const art = element('span','cinema-poster');
    poster(art,id);
    art.setAttribute('aria-hidden','true');
    const rating = element('span','cinema-rating',score);
    rating.append(element('span','sr',' / 10'));
    const label = element('span','cinema-label',title);
    button.append(art,label,rating);
    if(note) {
      const copy = element('span','cinema-note');
      writeNote(copy,note);
      button.append(copy);
    }
    button.addEventListener('click',()=> {
      selected = index;
      showPoster();
      viewer.showModal();
    });
    li.append(button);
    return li;
  }
  function draw() {
    const first = page*pageSize;
    const count = Math.ceil(shelf.length/pageSize);
    grid.replaceChildren(...shelf.slice(first,first+pageSize).map((row,i)=>tile(row,first+i)));
    pages.replaceChildren();
    pages.hidden = count<=1;
    if(count>1) {
      const pageButton = (label, text, target) => {
        const b = element('button','',text);
        b.type = 'button';
        b.setAttribute('aria-label',label);
        if (target===page) b.setAttribute('aria-current','page');
        b.disabled = target<0 || target>=count;
        b.addEventListener('click',()=>{
          if(page===target) return;
          page = target;
          draw();
          grid.querySelector('button').focus({preventScroll:true});
          section.scrollIntoView({block:'start',behavior:'instant'});
        });
        pages.append(b);
      };
      pageButton(lang('上一页','Previous page'),'←',page-1);
      for(let n=1;n<=count;n++) pageButton(lang('第 '+n+' 页','Page '+n),n,n-1);
      pageButton(lang('下一页','Next page'),'→',page+1);
    }
    document.getElementById('cinema-status').textContent =
      lang('共 '+shelf.length+' 部，第 '+(page+1)+' 页，共 '+count+' 页',
        shelf.length+' titles, page '+(page+1)+' of '+count);
  }
  for (const filter of filters) {
    const items = shelves[filter.dataset.shelf];
    filter.querySelector('b').textContent = items.length;
    filter.addEventListener('click',()=>{
      for(const b of filters) b.setAttribute('aria-pressed',String(b===filter));
      shelf = items;
      page = 0;
      draw();
    });
  }

  function showPoster() {
    const [zh,en,score,note,id] = shelf[selected];
    poster(viewer.querySelector('.cinema-poster'),id);
    document.getElementById('cinema-name').textContent = lang(zh,en);
    const alt = document.getElementById('cinema-alt');
    alt.lang = lang('en','zh-CN');
    alt.textContent = lang(en,zh);
    viewer.querySelector('.cinema-rating').textContent = score+' / 10';
    writeNote(viewer.querySelector('.cinema-note'),note);
    document.getElementById('cinema-index').textContent = (selected+1)+' / '+shelf.length;
  }
  function step(delta) {
    selected = (selected+delta+shelf.length)%shelf.length;
    showPoster();
  }
  for(const b of viewer.querySelectorAll('[data-step]')) {
    b.addEventListener('click',()=>step(Number(b.dataset.step)));
  }
  viewer.addEventListener('keydown',e=>{
    if (e.key!=='ArrowLeft' && e.key!=='ArrowRight') return;
    e.preventDefault();
    step(e.key==='ArrowLeft' ? -1 : 1);
  });
  let start;
  viewer.addEventListener('touchstart',e=>{
    start = e.touches.length===1 ? e.touches[0] : null;
  },{passive:true});
  viewer.addEventListener('touchend',e=>{
    if (!start) return;
    const end = e.changedTouches[0];
    const dx = end.clientX-start.clientX;
    if (Math.abs(dx)>50 && Math.abs(dx)>1.7*Math.abs(end.clientY-start.clientY)) step(dx<0?1:-1);
    start = null;
  },{passive:true});
  viewer.querySelector('.close').addEventListener('click',()=>viewer.close());
  viewer.addEventListener('click',e=>{ if(e.target===viewer) viewer.close() });
  document.addEventListener('languagechange',()=>{
    draw();
    if(viewer.open) showPoster();
  });
  draw();
})();
