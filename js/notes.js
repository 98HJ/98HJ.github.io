(() => {
  const filters = document.querySelector('.note-filters');
  if (filters) {
    const cards = document.querySelectorAll('[data-category].blog-card');
    const featured = document.querySelector('.note-feature');
    const count = document.querySelector('#noteCount');
    const buttons = filters.querySelectorAll('button');
    filters.hidden = false;
    filters.addEventListener('click', event => {
      const active = event.target.closest('button');
      if (!active) return;
      buttons.forEach(button => button.setAttribute('aria-pressed', String(button === active)));
      if (featured) featured.classList.toggle('note-feature', !active.value);
      let visible = 0;
      cards.forEach(card => {
        card.hidden = !!active.value && card.dataset.category !== active.value;
        if (!card.hidden) visible++;
      });
      count.textContent = '共 ' + visible + ' 篇';
    });
  }

  const demo = document.getElementById('alignment');
  if (demo) {
    const offset = document.getElementById('offset');
    const trace = document.getElementById('shifted');
    const amount = document.getElementById('amount');
    const residual = document.getElementById('residual');
    function update() {
      const delay = 160 - offset.valueAsNumber;
      // The chart spans two seconds over 500 SVG units.
      trace.setAttribute('transform', 'translate(' + delay / 4 + ' 0)');
      amount.value = offset.value + ' 毫秒';
      residual.value = delay === 0 ? '两路信号已对齐' :
        '衣袖信号' + (delay > 0 ? '滞后 ' : '超前 ') + Math.abs(delay) + ' 毫秒';
    }
    offset.addEventListener('input', update);
    document.getElementById('resetOffset').addEventListener('click', () => {
      offset.value = 0;
      update();
    });
    update();
    demo.hidden = false;
  }
})();
