document.querySelectorAll('.case-film').forEach((film) => {
  const track = film.querySelector('.case-film__track');
  const group = track.querySelector('.case-film__group');
  const clone = group.cloneNode(true);
  clone.setAttribute('aria-hidden', 'true');
  clone.querySelectorAll('button').forEach((button) => { button.tabIndex = -1; });
  track.append(clone);
  track.append(clone.cloneNode(true));
  const dialog = film.querySelector('.case-film__dialog');
  const enlarged = dialog.querySelector('img');
  const originals = [...group.querySelectorAll('.case-film__item img')];
  let current = 0;
  const showImage = (index) => {
    current = (index + originals.length) % originals.length;
    enlarged.src = originals[current].src;
    enlarged.alt = originals[current].alt;
  };
  const previous = document.createElement('button');
  const next = document.createElement('button');
  previous.type = next.type = 'button';
  previous.className = 'case-film__nav case-film__prev';
  next.className = 'case-film__nav case-film__next';
  previous.setAttribute('aria-label', 'Предыдущее изображение');
  next.setAttribute('aria-label', 'Следующее изображение');
  previous.textContent = '‹';
  next.textContent = '›';
  dialog.append(previous, next);
  previous.addEventListener('click', () => showImage(current - 1));
  next.addEventListener('click', () => showImage(current + 1));
  dialog.addEventListener('keydown', (event) => {
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
      event.preventDefault();
      showImage(current + (event.key === 'ArrowRight' ? 1 : -1));
    }
  });
  film.querySelectorAll('.case-film__item').forEach((button) => button.addEventListener('click', () => {
    const image = button.querySelector('img');
    showImage(originals.findIndex((original) => original.src === image.src));
    film.classList.add('is-paused');
    dialog.showModal();
  }));
  dialog.addEventListener('close', () => film.classList.remove('is-paused'));
  dialog.querySelector('.case-film__close').addEventListener('click', () => dialog.close());
  dialog.addEventListener('click', (event) => { if (event.target === dialog) dialog.close(); });
});
