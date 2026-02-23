(function(){
  // FAQ accordion
  document.querySelectorAll('[data-accordion]').forEach(acc => {
    acc.addEventListener('click', (e) => {
      const btn = e.target.closest('button[data-acc-btn]');
      if (!btn) return;
      const item = btn.closest('[data-acc-item]');
      if (!item) return;
      const isOpen = item.classList.contains('open');

      acc.querySelectorAll('[data-acc-item].open').forEach(o => o.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

  // Tabs
  document.querySelectorAll('[data-tabs]').forEach(tabs => {
    const buttons = Array.from(tabs.querySelectorAll('button[data-tab]'));
    const targetSel = tabs.dataset.tabsTarget || '';
    const panelsRoot = targetSel ? document.querySelector(targetSel) : document;
    const panels = panelsRoot ? Array.from(panelsRoot.querySelectorAll('[data-panel]')) : [];

    function activate(key){
      buttons.forEach(b => b.classList.toggle('active', b.dataset.tab === key));
      panels.forEach(p => p.classList.toggle('active', p.dataset.panel === key));
    }

    buttons.forEach(b => b.addEventListener('click', () => activate(b.dataset.tab)));
    if (buttons[0]) activate(buttons[0].dataset.tab);
  });

  // Guide filter pills
  document.querySelectorAll('[data-filter]').forEach(group => {
    const pills = Array.from(group.querySelectorAll('button[data-pill]'));
    const cards = Array.from(document.querySelectorAll('[data-guide]'));

    function setFilter(tag){
      pills.forEach(p => p.classList.toggle('active', p.dataset.pill === tag));
      cards.forEach(c => {
        const tags = (c.dataset.tags || '').split(',').map(s => s.trim().toLowerCase());
        c.style.display = (tag === 'all' || tags.includes(tag)) ? '' : 'none';
      });
    }

    pills.forEach(p => p.addEventListener('click', () => setFilter(p.dataset.pill)));
    setFilter('all');
  });

  // Glossary search
  const input = document.getElementById('glossarySearch');
  if (input){
    const terms = Array.from(document.querySelectorAll('[data-term]'));
    input.addEventListener('input', () => {
      const q = input.value.trim().toLowerCase();
      terms.forEach(t => {
        const hay = ((t.dataset.term || '') + " " + (t.dataset.def || '')).toLowerCase();
        t.style.display = hay.includes(q) ? '' : 'none';
      });
    });
  }
})();
