(() => {
  const btn = document.querySelector('[data-nav-toggle]');
  const nav = document.getElementById('site-nav');
  if (!btn || !nav) return;

  const setState = (open) => {
    nav.classList.toggle('is-open', open);
    btn.setAttribute('aria-expanded', String(open));
  };

  btn.addEventListener('click', () => {
    const open = !nav.classList.contains('is-open');
    setState(open);
  });

  nav.addEventListener('click', (e) => {
    const a = e.target.closest('a');
    if (!a) return;
    setState(false);
  });

  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') setState(false);
  });
})();
// ===== Lightbox z przewijaniem =====
(() => {
  const items = Array.from(document.querySelectorAll('a.gallery-item'));
  if (!items.length) return;

  let currentIndex = 0;

  let lb = document.getElementById('lightbox');
  if (!lb) {
    lb = document.createElement('div');
    lb.id = 'lightbox';
    lb.className = 'lightbox';
    lb.innerHTML = `
      <button class="lightbox__close" aria-label="Zamknij">×</button>
      <button class="lightbox__prev" aria-label="Poprzednie">‹</button>
      <img class="lightbox__img" src="" alt="">
      <button class="lightbox__next" aria-label="Następne">›</button>
    `;
    document.body.appendChild(lb);
  }

  const img = lb.querySelector('.lightbox__img');
  const closeBtn = lb.querySelector('.lightbox__close');
  const prevBtn = lb.querySelector('.lightbox__prev');
  const nextBtn = lb.querySelector('.lightbox__next');

  const showImage = (index) => {
    currentIndex = index;
    img.src = items[index].href;
    img.alt = items[index].querySelector('img')?.alt || '';
  };

  const open = (index) => {
    showImage(index);
    lb.classList.add('is-open');
    document.body.style.overflow = 'hidden';
  };

  const close = () => {
    lb.classList.remove('is-open');
    document.body.style.overflow = '';
  };

  const next = () => {
    currentIndex = (currentIndex + 1) % items.length;
    showImage(currentIndex);
  };

  const prev = () => {
    currentIndex = (currentIndex - 1 + items.length) % items.length;
    showImage(currentIndex);
  };

  items.forEach((a, index) => {
    a.addEventListener('click', (e) => {
      e.preventDefault();
      open(index);
    });
  });

  closeBtn.addEventListener('click', close);
  nextBtn.addEventListener('click', next);
  prevBtn.addEventListener('click', prev);

  lb.addEventListener('click', (e) => {
    if (e.target === lb) close();
  });

  document.addEventListener('keydown', (e) => {
    if (!lb.classList.contains('is-open')) return;

    if (e.key === 'Escape') close();
    if (e.key === 'ArrowRight') next();
    if (e.key === 'ArrowLeft') prev();
  });
})();

