'use strict';
const root = document.documentElement;
const byId = id => document.getElementById(id);
const label = (zh,en) => root.lang === 'en' ? en : zh;
const remember = (name,value) => {
  try { localStorage.setItem('site-'+name,value); } catch {}
};
byId('year').textContent = new Date().getFullYear();
const theme = byId('theme');
function applyTheme(value) {
  root.dataset.theme = value;
  theme.setAttribute('aria-pressed',value === 'dark');
  document.querySelector('iframe.giscus-frame')?.contentWindow.postMessage(
    {giscus:{setConfig:{theme:value}}},'https://giscus.app');
}
applyTheme(root.dataset.theme || 'light');
theme.onclick = () => {
  applyTheme(root.dataset.theme === 'light' ? 'dark' : 'light');
  remember('theme',root.dataset.theme);
};
matchMedia('(prefers-color-scheme: dark)').addEventListener('change', e => {
  try { if(localStorage.getItem('site-theme')) return; } catch {}
  applyTheme(e.matches ? 'dark' : 'light');
});
byId('language')?.addEventListener('click', () => {
  root.lang = root.dataset.lang = root.lang === 'zh' ? 'en' : 'zh';
  remember('lang',root.lang);
});
const menu = byId('menu');
if (menu) {
  const toggle = byId('toggle');
  const setOpen = open => {
    menu.classList.toggle('open',open);
    toggle.setAttribute('aria-expanded',open);
    toggle.textContent = open ? '×' : '☰';
    if(open) menu.querySelector('a').focus();
  };
  toggle.onclick = () => setOpen(!menu.classList.contains('open'));
  document.addEventListener('click',e => {
    if(!toggle.contains(e.target)) setOpen(false);
  });
  document.addEventListener('keydown',e => {
    if(e.key === 'Escape' && menu.classList.contains('open')) {
      setOpen(false);
      toggle.focus();
    }
  });
  const links = [...menu.querySelectorAll('a')];
  function highlight() {
    const current = window.innerHeight + scrollY >= root.scrollHeight - 2
      ? links.at(-1) : links.filter(a => document.querySelector(a.hash).getBoundingClientRect().top < 150).at(-1);
    links.forEach(a => a === current ? a.setAttribute('aria-current','location') : a.removeAttribute('aria-current'));
  }
  window.addEventListener('scroll',highlight,{passive:true});
  highlight();
}
document.querySelectorAll('[data-filter]').forEach(btn => {
  btn.onclick = () => {
    document.querySelectorAll('[data-filter]').forEach(b => b.setAttribute('aria-pressed',b === btn));
    document.querySelectorAll('[data-cat]').forEach(row => {
      row.hidden = btn.dataset.filter !== 'all' && row.dataset.cat !== btn.dataset.filter;
    });
  };
});
function feedback(btn,message) {
  const prev = btn.innerHTML;
  btn.disabled = true;
  btn.textContent = message;
  setTimeout(() => { btn.innerHTML = prev; btn.disabled = false; },1800);
}
byId('copy')?.addEventListener('click',async e => {
  const btn = e.currentTarget;
  try {
    await navigator.clipboard.writeText(btn.dataset.email);
    feedback(btn,label('已复制','Copied'));
  } catch { window.prompt(label('请复制邮箱','Copy email'),btn.dataset.email); }
});
byId('like')?.addEventListener('click',e => feedback(e.currentTarget,label('♥ 谢谢','♥ Thanks')));
byId('discuss')?.addEventListener('click',e => {
  const btn = e.currentTarget;
  const script = document.createElement('script');
  const source = document.querySelector('template').content.querySelector('script');
  for(const attr of source.attributes) script.setAttribute(attr.name,attr.value);
  script.dataset.theme = root.dataset.theme;
  btn.disabled = true;
  btn.textContent = '正在加载…';
  script.onerror = () => {
    btn.textContent = '加载失败，重试';
    btn.disabled = false;
    script.remove();
  };
  script.onload = () => btn.remove();
  btn.after(script);
});