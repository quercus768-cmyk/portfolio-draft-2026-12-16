(() => {
  const root = document.querySelector('[data-services-gallery]');
  if (!root) return;
  const cards = [...root.querySelectorAll('.service-hitarea')];
  const tabs = [...root.querySelectorAll('[data-service-index]')];
  const counter = root.querySelector('[data-service-counter]');
  let current = 0;
  function show(index) {
    current = (index + cards.length) % cards.length;
    cards.forEach((card, i) => {
      let offset = (i - current + cards.length) % cards.length;
      if (offset > cards.length / 2) offset -= cards.length;
      card.dataset.position = offset === 0 ? 'current' : offset === -1 ? 'previous' : offset === 1 ? 'next' : 'hidden';
      card.querySelector('.direction-arrow').tabIndex = offset === 0 ? 0 : -1;
      card.querySelector('.service-select').tabIndex = offset === -1 || offset === 1 ? 0 : -1;
      card.setAttribute('aria-hidden', Math.abs(offset) > 1 ? 'true' : 'false');
    });
    tabs.forEach((tab, i) => tab.setAttribute('aria-pressed', String(i === current)));
    counter.textContent = `${String(current + 1).padStart(2, '0')} / ${String(cards.length).padStart(2, '0')}`;
  }
  cards.forEach((card, i) => card.querySelector('.service-select').addEventListener('click', () => show(i)));
  tabs.forEach((tab, i) => tab.addEventListener('click', () => show(i)));
  root.querySelector('[data-service-prev]').addEventListener('click', () => show(current - 1));
  root.querySelector('[data-service-next]').addEventListener('click', () => show(current + 1));
  root.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault(); show(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  let startX, startY;
  const stage = root.querySelector('.services-stage');
  stage.addEventListener('touchstart', event => { startX = event.touches[0].clientX; startY = event.touches[0].clientY; }, {passive:true});
  stage.addEventListener('touchend', event => {
    if (startX == null) return;
    const dx = event.changedTouches[0].clientX - startX, dy = event.changedTouches[0].clientY - startY;
    if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy) * 1.3) show(current + (dx < 0 ? 1 : -1));
    startX = startY = null;
  }, {passive:true});
  show(0);
})();
