(() => {
  'use strict';
  // Each passage is keyed to a one-based page of the original journal.
  // The optional short labels are only used on the spines.
  const books = [
    {
      name:['红拂夜奔','Hongfu Runs Away at Night'], by:['王小波','Wang Xiaobo'],
      cloth:'brick', height:178, mark:'moon', short:['红拂夜奔','Hongfu Runs Away'],
      notes:[
        [2023,2,'2021年的时候我上高一，有一次我看王小波写的《红拂夜奔》，看得热血沸腾，拿了一根笔和一个本子就离家出走，在路上游荡到凌晨两点。','In 2021, my first year of high school, I got so fired up reading Wang Xiaobo’s Hongfu Runs Away at Night that I grabbed a pen and a notebook, ran away from home and wandered the streets until two in the morning.'],
        [2023,2,'我说这件事，不是要谈“罗曼蒂克消亡史”，而是要说明王小波的书写得很好。我甘当他的走狗。','So much for “the death of romance.” My point is that Wang Xiaobo writes beautifully. I’d gladly be his lapdog.']
      ]
    },
    {
      name:['白银时代','The Silver Age'], by:['王小波','Wang Xiaobo'],
      cloth:'mist', height:160, mark:'spark',
      notes:[
        [2023,2,'但我始终最爱王小波的《白银时代》。我看过莫言写的《生死疲劳》之后，才终于意识到《白》是有缺点的。王小波是有缺点的，这个缺点就是语言。','But my favorite has always been Wang Xiaobo’s The Silver Age. Only after I read Mo Yan’s Life and Death Are Wearing Me Out did I finally see the flaw in The Silver Age. Wang Xiaobo has a weakness, and it’s his prose.']
      ]
    },
    {
      name:['生死疲劳','Life and Death Are Wearing Me Out'], by:['莫言','Mo Yan'],
      cloth:'pine', height:196, mark:'sun', short:['生死疲劳','Life and Death…'],
      notes:[
        [2023,2,'我读了《生死疲劳》之后才知道好的语言是怎样的','It took Life and Death Are Wearing Me Out to show me what good prose sounds like.'],
        [2023,6,'莫言的《生死疲劳》《天堂蒜薹之歌》这种作品，是绝对的信息茧房的摧毁者、思想钢印的消除者。','Books like Mo Yan’s Life and Death Are Wearing Me Out and The Garlic Ballads tear through information bubbles and erase ideas stamped into our minds.']
      ]
    },
    {
      name:['天堂蒜薹之歌','The Garlic Ballads'], by:['莫言','Mo Yan'],
      cloth:'wheat', height:182, mark:'leaf',
      notes:[
        [2023,6,'我每看一本莫言的书，都要受很强的冲击，食不下咽、寝不安席。','Every book of Mo Yan’s hits me so hard I can’t eat or sleep.'],
        [2023,9,'就像莫言在《天堂蒜薹之歌》的后记里写得一样，在今天，如果有谁妄想用文学来影响政治，那他就是白痴。','As Mo Yan wrote in the afterword to The Garlic Ballads, anyone today who dreams of influencing politics through literature is an idiot.']
      ]
    },
    {
      name:['白鹿原','White Deer Plain'], by:['陈忠实','Chen Zhongshi'], score:9.5,
      cloth:'earth', height:201, mark:'hill',
      notes:[
        [2023,3,'在我心中它可以打9.5分。','I’d give it a 9.5.'],
        [2023,3,'我作为一个在关中黄土地上长大的孩子，从这部小说的阅读过程中体验到了类似于寻根的乐趣。','I grew up on the yellow earth of Guanzhong. Reading this novel gave me something like the pleasure of tracing my roots.']
      ]
    },
    {
      name:['苏菲的世界','Sophie’s World'], by:['乔斯坦·贾德','Jostein Gaarder'],
      cloth:'blue', height:171, mark:'spark',
      notes:[
        [2024,1,'我在很小的时候看了《苏菲的世界》和《黑客帝国》，于是知道了“本体论”这个命题，还知道有个法国人叫勒内·笛卡儿。','I was very young when I read Sophie’s World and saw The Matrix. That’s how I found out about ontology, and about a Frenchman named René Descartes.'],
        [2024,5,'就连“那个空间”的第一本书——《苏菲的世界》——都是我在她的书架上拿的。','Even the very first book in “that space,” Sophie’s World, came from my mother’s bookshelf.']
      ]
    },
    {
      name:['卡拉马佐夫兄弟','The Brothers Karamazov'], by:['陀思妥耶夫斯基','Fyodor Dostoevsky'],
      cloth:'wine', height:210, mark:'diamond',
      notes:[
        [2023,2,'并没有发自内心地觉得这语言好在哪里。','Deep down, I couldn’t see what was so good about the prose.'],
        [2023,2,'而问题不在我身上，更不在陀翁身上。问题出在翻译身上。所有好的语言都在翻译中流失了。','The fault wasn’t mine, much less Dostoevsky’s. It lay with the translation. All the beauty of the language had been lost in translation.']
      ]
    },
    {
      name:['老人与海','The Old Man and the Sea'], by:['海明威','Ernest Hemingway'],
      cloth:'sea', height:168, mark:'wave',
      notes:[
        [2023,2,'所有好的语言都在翻译中流失了。难怪你去看《老人与海》看不出海明威的大道至简，看村上春树的书，只能看到林少华体。','All the beauty of the language gets lost in translation. No wonder you can’t see Hemingway’s profound simplicity in The Old Man and the Sea, and all you see in Haruki Murakami is the style of Lin Shaohua.']
      ]
    },
    {
      name:['包法利夫人','Madame Bovary'], by:['福楼拜','Gustave Flaubert'],
      cloth:'rose', height:186, mark:'leaf',
      notes:[
        [2024,8,'四月份的时候我买了两本书，一本是福楼拜的《包法利夫人》，一本是海明威的《太阳照常升起》，前者发生在乡下，后者发生在巴黎，前者很精彩，后者很无聊。','In April I bought two books, Flaubert’s Madame Bovary and Hemingway’s The Sun Also Rises. The first takes place in the countryside, the second in Paris. The first was fascinating, the second boring.']
      ]
    },
    {
      name:['太阳照常升起','The Sun Also Rises'], by:['海明威','Ernest Hemingway'],
      cloth:'amber', height:180, mark:'sun',
      notes:[
        [2024,8,'四月份的时候我买了两本书，一本是福楼拜的《包法利夫人》，一本是海明威的《太阳照常升起》，前者发生在乡下，后者发生在巴黎，前者很精彩，后者很无聊。我在乡下的生活也很精彩，我到“巴黎”后的生活也很无聊。','In April I bought two books, Flaubert’s Madame Bovary and Hemingway’s The Sun Also Rises. The first takes place in the countryside, the second in Paris. The first was fascinating, the second boring. My life in the countryside was fascinating too, and my life after I got to “Paris” has been just as boring.']
      ]
    },
    {
      name:['大师和玛格丽特','The Master and Margarita'], by:['布尔加科夫','Mikhail Bulgakov'],
      cloth:'night', height:203, mark:'moon', short:['大师和玛格丽特','Master and Margarita'],
      notes:[
        [2024,4,'我总是坐在教室，抚摸着《小于一》和《大师和玛格丽特》的封面，怅然若失。','I would sit in the classroom running my fingers over the covers of Less Than One and The Master and Margarita, with a sense of something lost.'],
        [2024,9,'《大师和玛格丽特》里有一句话，“他配不上荣耀，他只值得安宁。”\n我确实配不上荣耀，然而我也并未获得安宁。','There’s a line in The Master and Margarita, “He does not deserve glory. He deserves only peace.”\nI certainly don’t deserve glory. Yet I haven’t found peace either.']
      ]
    },
    {
      name:['尤利西斯','Ulysses'], by:['乔伊斯','James Joyce'],
      cloth:'night', height:199, mark:'wave',
      notes:[
        [2023,1,'顺便提一嘴，《尤利西斯》和《废都》我都嘲笑过。','By the way, I’ve made fun of both Ulysses and Ruined City.']
      ]
    },
    {
      name:['废都','Ruined City'], by:['贾平凹','Jia Pingwa'],
      cloth:'brick', height:171, mark:'hill',
      notes:[
        [2023,1,'顺便提一嘴，《尤利西斯》和《废都》我都嘲笑过。','By the way, I’ve made fun of both Ulysses and Ruined City.']
      ]
    },
    {
      name:['小于一','Less Than One'], by:['布罗茨基','Joseph Brodsky'],
      cloth:'wheat', height:153, mark:'diamond',
      notes:[
        [2024,4,'他在书架上摆了很多杂志，我过去翻着看，看到了很多书评，就知道了大反贼布罗茨基，买了他的《小于一》看，喜欢得不得了。','My Chinese teacher kept a lot of magazines on his shelves. I’d leaf through them, read the book reviews, and that’s how I discovered that great dissident Brodsky. I bought Less Than One and absolutely loved it.']
      ]
    },
    {
      name:['逃离伊斯坦布尔','Flight from Byzantium'], by:['布罗茨基','Joseph Brodsky'],
      cloth:'sea', height:201, mark:'moon',
      notes:[
        [2023,8,'我在写作时是以布罗茨基的《逃离伊斯坦布尔》为模版，试图写出一篇“超文章”。','I took Brodsky’s Flight from Byzantium as my model, trying to write a kind of “super-essay.”']
      ]
    },
    {
      name:['第一哲学沉思录','Meditations on First Philosophy'], by:['笛卡尔','René Descartes'],
      cloth:'mist', height:196, mark:'spark', short:['第一哲学沉思录','Meditations'],
      notes:[
        [2024,1,'高二的时候，我把《第一哲学沉思录》的原文找出来看了一下，那种迂腐、僵化的世界观令我绝望地阳痿。从此我再也不看笛卡儿。','In my second year of high school I dug out the text of Meditations on First Philosophy. That stuffy, rigid worldview left me hopelessly impotent. I never read Descartes again.']
      ]
    },
    {
      name:['通往奴役之路','The Road to Serfdom'], by:['哈耶克','F. A. Hayek'],
      cloth:'earth', height:188, mark:'hill',
      notes:[
        [2023,7,'如果一个人没有看过哈耶克的《通往奴役之路》，那他就不配谈论共产主义问题。当然，要是他发起工人游行的话，那就另当别论。','Anyone who hasn’t read Hayek’s The Road to Serfdom has no business discussing communism. Of course, if he’s organizing a workers’ march, that’s another matter.']
      ]
    },
    {
      name:['第二性','The Second Sex'], by:['波伏娃','Simone de Beauvoir'],
      cloth:'rose', height:204, mark:'leaf',
      notes:[
        [2023,7,'有人认为，如果一个人没有看过波伏娃的《第二性》，那么他就不足以被称为一个女权主义者。这种说法是纯粹的放屁。','Some people think that if you haven’t read Beauvoir’s The Second Sex, you can’t call yourself a feminist. That’s pure bullshit.']
      ]
    },
    {
      name:['旧约','Old Testament'], by:['圣经','The Bible'],
      cloth:'wine', height:181, mark:'sun',
      notes:[
        [2024,9,'我读过《圣经》，旧约令我作呕，那个世界观实在是荒诞太甚','I’ve read the Bible. The Old Testament made me sick. I found its worldview utterly absurd.']
      ]
    },
    {
      name:['马太福音','Gospel of Matthew'], by:['圣经 · 新约','The Bible · New Testament'],
      cloth:'pine', height:167, mark:'spark',
      notes:[
        [2023,8,'你要选择少有人走的路——正义之路。','You must take the road few people travel, the path of justice.'],
        [2023,9,'这条路的含义，就是要“用文学揭开一些不可言说之物”。','To take this path is to “use literature to uncover things that cannot be spoken of.”']
      ]
    },
    {
      name:['李泽厚对话集：九十年代','Li Zehou in Dialogue · The 1990s'], by:['李泽厚','Li Zehou'],
      cloth:'blue', height:188, mark:'diamond', short:['李泽厚对话集','Li Zehou in Dialogue'],
      notes:[
        [2023,7,'我讲有关宗教性道德的内容，这个概念并没有解释得清楚，诸位可以翻阅《李泽厚对话集：九十年代》里面一篇叫做《宗教性道德与社会性道德》的文章。','I haven’t explained the idea of religious morality very clearly. You might look up the essay “Religious Morality and Social Morality” in Li Zehou’s conversations from the 1990s.']
      ]
    }
  ];

  const $ = id => document.getElementById(id);
  const section = $('books');
  const track = section.querySelector('.shelf-track');
  const rows = track.querySelectorAll('.shelf-row');
  const isEN = () => document.documentElement.lang==='en';
  let current = 0;
  let original = false;
  const symbols = {
    spark:'M5 0h2v3h2v2h3v2H9v2H7v3H5V9H3V7H0V5h3V3h2Z',
    moon:'M4 0h4v1H6v2H4v4h2v2h4V7h2v2h-1v1H9v1H4v-1H2V8H1V4h1V2h2Zm6 1h1v1h1v1h-1v1h-1V3H9V2h1Z',
    leaf:'M5 12V8H3V7H1V5H0V3h3v1h2v2h1V3h1V2h2V1h3v3h-1v2H9v1H7v5Z',
    diamond:'M5 0h2v2h2v2h2v4H9v2H7v2H5v-2H3V8H1V4h2V2h2Zm0 4v1H4v2h1v1h2V7h1V5H7V4Z',
    sun:'M5 0h2v2H5ZM1 1h2v2H1Zm8 0h2v2H9ZM4 3h4v1h1v4H8v1H4V8H3V4h1ZM0 5h2v2H0Zm10 0h2v2h-2ZM1 9h2v2H1Zm8 0h2v2H9Zm-4 1h2v2H5Z',
    hill:'M0 10V8h1V6h1V4h1V2h2v2h1v2h1v1h1V5h1V3h1v2h1v2h1v3ZM7 0h2v2H7Z',
    wave:'M0 3h2V2h3v1h2v1h3V3h2v2h-2v1H7V5H5V4H2v1H0Zm0 5h2V7h3v1h2v1h3V8h2v2h-2v1H7v-1H5V9H2v1H0Z'
  };

  const spines = books.map((book,i)=>{
    const btn = document.createElement('button');
    btn.type = 'button';
    btn.className = 'book-spine cloth-'+book.cloth;
    btn.style.setProperty('--height',book.height/16+'rem');
    btn.setAttribute('aria-controls','reading-body');
    const name = document.createElement('span');
    const icon = document.createElementNS('http://www.w3.org/2000/svg','svg');
    icon.setAttribute('viewBox','0 0 12 12');
    icon.setAttribute('aria-hidden','true');
    icon.setAttribute('shape-rendering','crispEdges');
    const path = document.createElementNS(icon.namespaceURI,'path');
    path.setAttribute('fill','currentColor');
    path.setAttribute('fill-rule','evenodd');
    path.setAttribute('d',symbols[book.mark]);
    icon.append(path);
    btn.append(name,icon);
    btn.addEventListener('click',()=>pick(i));
    btn.addEventListener('keydown',event=>{
      if(event.altKey || event.ctrlKey || event.metaKey)return;
      const targets = {ArrowLeft:i-1,ArrowRight:i+1,Home:0,End:books.length-1};
      if(!Object.hasOwn(targets,event.key))return;
      event.preventDefault();
      pick(targets[event.key]);
      spines[current].focus({preventScroll:true});
    });
    rows[i<11?0:1].insertBefore(btn,i<11 ? null : $('book-cat'));
    return btn;
  });

  function writeNote() {
    const {name,by,notes,score} = books[current];
    const en = isEN();
    $('reading-title').textContent = name[+en];
    $('reading-author').textContent = by[+en];
    $('reading-score').hidden = !score;
    $('reading-score').textContent = score ? '★ '+score+' / 10' : '';
    $('reading-count').textContent = String(current+1).padStart(2,'0')+' / '+books.length;
    const excerpt = $('reading-excerpt');
    const sources = $('reading-sources');
    sources.replaceChildren();
    excerpt.replaceChildren();
    const used = new Set();
    for(const [year,page,zh,translation] of notes) {
      const p = document.createElement('p');
      p.lang = en && !original ? 'en' : 'zh-CN';
      p.textContent = en && !original ? translation : zh + (/[。！？]$/.test(zh) ? '' : '……');
      excerpt.append(p);
      const key = year+'-'+page;
      if(used.has(key))continue;
      used.add(key);
      const a = document.createElement('a');
      a.href = 'pages/'+key+'.jpg';
      a.dataset.year = year;
      a.dataset.page = page;
      a.setAttribute('aria-haspopup','dialog');
      a.textContent = en ? year+' journal · p. '+page+' ↗' : year+' 年随想 · 第 '+page+' 页 ↗';
      sources.append(a);
    }
    if(en) {
      const toggle = document.createElement('button');
      toggle.id = 'reading-original';
      toggle.type = 'button';
      toggle.textContent = original ? 'English translation' : '中文原文';
      toggle.addEventListener('click',()=>{
        original = !original;
        writeNote();
        $('reading-original').focus({preventScroll:true});
      });
      excerpt.append(toggle);
    }
  }

  // If the journal viewer is unavailable, the link still opens the scan.
  section.addEventListener('click',event=>{
    const link = event.target.closest('a[data-page]');
    if(!link || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey)return;
    const detail={year:link.dataset.year,page:Number(link.dataset.page)};
    if(!window.dispatchEvent(new CustomEvent('peter:journal',{detail,cancelable:true})))event.preventDefault();
  });
  function reveal() {
    if(track.scrollWidth<=track.clientWidth)return;
    const rect = spines[current].getBoundingClientRect();
    const bounds = track.getBoundingClientRect();
    if(rect.left<bounds.left+4 || rect.right>bounds.right-4) {
      track.scrollLeft += rect.left-bounds.left+(rect.width-bounds.width)/2;
    }
  }
  function pick(i) {
    current = (i+books.length)%books.length;
    spines.forEach((btn,j)=>{
      btn.setAttribute('aria-pressed',String(j===current));
      btn.tabIndex = j===current ? 0 : -1;
    });
    writeNote();
    reveal();
  }
  function translate() {
    const lang = Number(isEN());
    spines.forEach((btn,i)=>{
      const {name,short,by} = books[i];
      btn.firstElementChild.textContent = (short || name)[lang];
      btn.title = name[lang]+' · '+by[lang];
      btn.setAttribute('aria-label',btn.title);
    });
    original = false;
    pick(current);
  }
  const shuffle = () => pick(current+1+Math.floor(Math.random()*(books.length-1)));
  $('draw-book').addEventListener('click',shuffle);
  $('book-cat').addEventListener('click',shuffle);
  $('earlier-book').addEventListener('click',()=>pick(current-1));
  $('later-book').addEventListener('click',()=>pick(current+1));
  document.addEventListener('languagechange',translate);
  window.addEventListener('resize',reveal);
  translate();
})();
