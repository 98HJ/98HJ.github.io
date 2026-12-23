// Keep the full bibliography in the HTML for search engines and no-script readers.
document.querySelectorAll('#publications .pub-group').forEach(section => {
  const items = Array.from(section.querySelectorAll('.pub'));
  const pageSize = 4;
  if (items.length <= pageSize) return;

  const search = section.querySelector('input');
  const nav = section.querySelector('.pub-navigation');
  const [prev, next] = nav.querySelectorAll('button');
  const status = nav.querySelector('[role="status"]');
  function searchIndex(lang) {
    return items.map(item => {
      const copy = item.cloneNode(true);
      copy.querySelectorAll(lang === 'zh' ? '.lang-en' : '.lang-zh').forEach(node => node.remove());
      const doi = copy.querySelector('a[href^="https://doi.org/"]')?.href || '';
      return (copy.textContent + ' ' + doi).toLowerCase();
    });
  }
  const index = { zh: searchIndex('zh'), en: searchIndex('en') };
  let page = 0;
  section.querySelector('.pub-tools').hidden = nav.hidden = false;

  function render() {
    const en = document.documentElement.lang === 'en';
    search.placeholder = en ? 'Title, author, venue or year' : '题名、作者、年份、期刊或会议';
    const terms = search.value.toLowerCase().trim().split(/\s+/);
    let count = 0;
    const start = page * pageSize;
    items.forEach((item, i) => {
      const match = terms.every(term => index[en ? 'en' : 'zh'][i].includes(term));
      item.hidden = !match || count < start || count >= start + pageSize;
      if (match) count++;
    });
    prev.disabled = page === 0;
    next.disabled = start + pageSize >= count;
    const range = (start + 1) + '–' + Math.min(start + pageSize, count);
    status.textContent = count ? range + ' / ' + count :
      (en ? 'No matches' : '没有匹配的论文');
  }

  function showTarget() {
    const target = document.getElementById(location.hash.slice(1));
    const position = items.indexOf(target);
    if (position < 0) return;
    search.value = '';
    page = Math.floor(position / pageSize);
    render();
    target.scrollIntoView({ block: 'start' });
  }

  search.addEventListener('input', () => {
    page = 0;
    render();
  });
  nav.addEventListener('click', event => {
    const button = event.target.closest('button');
    if (!button || button.disabled) return;
    page += Number(button.dataset.step);
    render();
    section.scrollIntoView({ block: 'start' });
    const first = items.find(item => !item.hidden);
    first.querySelector('h3 a, .pub-link')?.focus({ preventScroll: true });
  });
  window.addEventListener('hashchange', showTarget);
  new MutationObserver(() => {
    page = 0;
    render();
  }).observe(document.documentElement, { attributeFilter: ['lang'] });
  render();
  showTarget();
});
