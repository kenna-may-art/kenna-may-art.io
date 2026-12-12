(() => {
  const allTriggers = [...document.querySelectorAll('[data-full]')];
  const dialog = document.getElementById('art-dialog');
  const image = document.getElementById('lightbox-image');
  const caption = document.getElementById('lightbox-caption');
  const count = document.getElementById('lightbox-count');
  let triggers = allTriggers;
  let current = 0;
  let opener = null;

  function show(index) {
    current = (index + triggers.length) % triggers.length;
    const trigger = triggers[current];
    image.src = trigger.dataset.full;
    image.alt = trigger.querySelector('img').alt;
    caption.textContent = trigger.dataset.caption;
    count.textContent = `${current + 1} / ${triggers.length}`;
  }

  allTriggers.forEach(trigger => trigger.addEventListener('click', () => {
    opener = trigger;
    show(triggers.indexOf(trigger));
    dialog.showModal();
    document.getElementById('lightbox-close').focus();
  }));
  document.getElementById('lightbox-close').addEventListener('click', () => dialog.close());
  document.getElementById('lightbox-prev').addEventListener('click', () => show(current - 1));
  document.getElementById('lightbox-next').addEventListener('click', () => show(current + 1));
  dialog.addEventListener('keydown', event => {
    if (event.key === 'ArrowLeft') { event.preventDefault(); show(current - 1); }
    if (event.key === 'ArrowRight') { event.preventDefault(); show(current + 1); }
  });
  dialog.addEventListener('click', event => { if (event.target === dialog) dialog.close(); });
  dialog.addEventListener('close', () => { image.removeAttribute('src'); opener?.focus(); });
  const filters = document.querySelector('.gallery-filters');
  if (filters) {
    const buttons = [...filters.querySelectorAll('button')];
    const cards = [...document.querySelectorAll('[data-gallery-category]')];
    const empty = document.getElementById('gallery-empty');
    const status = document.getElementById('gallery-filter-status');

    filters.addEventListener('click', event => {
      const button = event.target.closest('[data-gallery-filter]');
      if (!button) return;

      const category = button.dataset.galleryFilter;
      buttons.forEach(filter => filter.setAttribute('aria-pressed', String(filter === button)));
      const visibleCards = cards.filter(card => {
        card.hidden = category !== 'all' && !card.dataset.galleryCategory.split(' ').includes(category);
        if (card.hidden) card.querySelector('video')?.pause();
        return !card.hidden;
      });
      triggers = allTriggers.filter(trigger => !trigger.closest('[data-gallery-category]')?.hidden);
      empty.hidden = visibleCards.length > 0;
      status.textContent = visibleCards.length === 1 ? '1 artwork shown' : `${visibleCards.length} artworks shown`;
    });
    filters.hidden = false;
  }

  document.getElementById('year').textContent = String(new Date().getFullYear());
})();
