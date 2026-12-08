(() => {
  const deck = document.getElementById('deck');
  const slides = [...deck.querySelectorAll('.mu-slide-shell')];
  const progress = document.getElementById('progress');
  const total = slides.length;
  const pad = n => String(n).padStart(2, '0');
  let active = 0;

  // 공통 머리/꼬리 삽입 (표지·마지막 장 제외)
  slides.forEach((s, n) => {
    if (s.hasAttribute('data-bare')) return;
    s.querySelector('.mu-canvas').insertAdjacentHTML('afterbegin',
      `<div class="mu-chrome mu-chrome-top"><span class="mu-mini-logo">MU&amp;</span><span class="mu-chrome-rule"></span><span class="mu-part">${s.dataset.part || ''}</span></div>
       <div class="mu-chrome mu-chrome-bottom"><span>BRAND INTRODUCTION</span><span class="mu-page-number">${pad(n)} / ${pad(total - 1)}</span></div>`);
  });

  // 화면 크기에 맞춰 장표 축소/확대
  const fit = () => {
    const s = Math.min(deck.clientWidth / 1080, deck.clientHeight / 1350);
    deck.style.setProperty('--mu-scale', s);
  };

  const show = i => {
    active = i;
    progress.style.transform = `scaleY(${(i + 1) / total})`;
    history.replaceState(null, '', `#${i + 1}`);
  };

  const go = (i, smooth = true) => {
    i = Math.max(0, Math.min(total - 1, i));
    deck.scrollTo({ top: slides[i].offsetTop, behavior: smooth ? 'smooth' : 'auto' });
    show(i);
  };

  let t = 0;
  deck.addEventListener('scroll', () => {
    clearTimeout(t);
    t = setTimeout(() => show(Math.round(deck.scrollTop / deck.clientHeight)), 80);
  }, { passive: true });

  document.addEventListener('keydown', e => {
    if (['ArrowDown', 'ArrowRight', ' ', 'PageDown', 'Enter'].includes(e.key)) { e.preventDefault(); go(active + 1); }
    else if (['ArrowUp', 'ArrowLeft', 'PageUp'].includes(e.key)) { e.preventDefault(); go(active - 1); }
    else if (e.key === 'Home') { e.preventDefault(); go(0, false); }
    else if (e.key === 'End') { e.preventDefault(); go(total - 1, false); }
    else if (e.key === 'f' || e.key === 'F') {
      if (document.fullscreenElement) document.exitFullscreen?.();
      else document.documentElement.requestFullscreen?.();
    }
  });

  window.addEventListener('resize', () => { fit(); go(active, false); });
  fit();
  go((parseInt(location.hash.slice(1), 10) || 1) - 1, false);
})();
