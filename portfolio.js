(() => {
  const modal = document.querySelector('#detail');
  const panel = document.querySelector('#panel');
  const cards = document.querySelector('.cards');
  const views = document.querySelectorAll('[data-view]');
  const closeButton = modal.querySelector('.close');
  const picker = document.getElementById('lang');
  const nav = document.getElementById('main-nav');
  const menu = document.getElementById('menu');
  const demos = {zh:'midi-zh.html',en:'midi-to-c.html'};
  let language = 'zh';

  function showNav(open) {
    nav.classList.toggle('open',open);
    menu.setAttribute('aria-expanded',String(open));
  }
  menu.addEventListener('click',()=>showNav(!nav.classList.contains('open')));
  nav.addEventListener('click',()=>showNav(false));
  document.addEventListener('click',e=>{
    if(!menu.contains(e.target) && !nav.contains(e.target)) showNav(false);
  });
  document.addEventListener('keydown',e=>{
    if(e.key === 'Escape' && nav.classList.contains('open')) {
      showNav(false);
      menu.focus();
    }
  });
  document.addEventListener('focusin',e=>{
    if(!menu.contains(e.target) && !nav.contains(e.target)) showNav(false);
  });
  function localize() {
    document.documentElement.lang = language === 'zh' ? 'zh-CN' : 'en';
    document.title = language === 'zh' ? 'Peter · 个人网站' : 'Peter · Personal site';
    for (const node of document.querySelectorAll('[data-zh]')) {
      node.setAttribute('aria-label', node.dataset[language]);
      if (node.hasAttribute('data-view')) node.title=node.dataset[language];
    }
    document.dispatchEvent(new Event('languagechange'));
  }
  picker.addEventListener('click',()=>{
    language = language === 'zh' ? 'en' : 'zh';
    try { localStorage.setItem('peter.site.language',language); } catch {}
    localize();
  });
  try { if (localStorage.getItem('peter.site.language')==='en') language='en'; } catch {}
  localize();
  for (const btn of views) {
    btn.addEventListener('click', () => {
      cards.dataset.layout = btn.dataset.view;
      for (const b of views) b.setAttribute('aria-pressed',String(b===btn));
    });
  }
  function openDetail(id) {
    const template = document.getElementById(id);
    panel.replaceChildren(template.content.cloneNode(true));
    const original = document.querySelector('article [data-open="'+id+'"]')?.closest('article').querySelector('img') ||
      (id==='case-factor' ? document.querySelector('[data-open="case-factor"]').querySelector('img') : null);
    if (original) {
      const img=original.cloneNode(true);
      img.classList.add('project-cover');
      img.loading='eager';
      panel.prepend(img);
    }
    const demo=panel.querySelector('[data-demo]');
    if (demo) demo.href=demos[language];
    const jump=panel.querySelector('[data-jump]');
    if (jump) jump.addEventListener('click',()=>openDetail(jump.dataset.jump));
    if (!modal.open) modal.showModal();
    modal.scrollTop=0;
    closeButton.focus({preventScroll:true});
  }
  window.addEventListener('peter:album',()=>openDetail('my-album'));
  for (const button of document.querySelectorAll('[data-open]')) {
    button.setAttribute('aria-haspopup','dialog');
    button.addEventListener('click',()=>openDetail(button.dataset.open));
  }
  closeButton.addEventListener('click',()=>modal.close());
  modal.addEventListener('click',e=>{if (e.target===modal) modal.close()});
  modal.addEventListener('close',()=>{if (!modal.open) panel.replaceChildren()});
})();
