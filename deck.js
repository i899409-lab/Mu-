(() => {
  const stage = document.getElementById('stage');
  const slides = [...document.querySelectorAll('.slide')];
  const count = document.getElementById('count');
  const total = slides.length;
  let i = 0;

  // 공통 머리/꼬리 삽입 (표지·마지막 장 제외)
  slides.forEach((s, n) => {
    if (s.classList.contains('cover') || s.classList.contains('thanks')) return;
    const part = s.dataset.part || '';
    s.insertAdjacentHTML('beforeend',
      `<div class="chrome top"><span class="brand">MU&amp;</span><span class="rule"></span><span>${part}</span></div>
       <div class="chrome bottom"><span>Brand Introduction</span><span>${String(n).padStart(2, '0')} / ${String(total - 1).padStart(2, '0')}</span></div>`);
  });

  const bar = document.createElement('div');
  bar.className = 'progress';
  document.body.appendChild(bar);

  function fit() {
    const s = Math.min(window.innerWidth / 1920, window.innerHeight / 1080);
    stage.style.transform = `scale(${s})`;
  }

  function go(n) {
    i = Math.max(0, Math.min(total - 1, n));
    slides.forEach((s, k) => s.classList.toggle('active', k === i));
    count.textContent = `${i + 1} / ${total}`;
    bar.style.width = `${(i / (total - 1)) * 100}%`;
    history.replaceState(null, '', `#${i + 1}`);
  }

  document.addEventListener('keydown', e => {
    if (['ArrowRight', 'ArrowDown', 'PageDown', ' ', 'Enter'].includes(e.key)) { e.preventDefault(); go(i + 1); }
    else if (['ArrowLeft', 'ArrowUp', 'PageUp', 'Backspace'].includes(e.key)) { e.preventDefault(); go(i - 1); }
    else if (e.key === 'Home') go(0);
    else if (e.key === 'End') go(total - 1);
    else if (e.key === 'f' || e.key === 'F') {
      if (!document.fullscreenElement) document.documentElement.requestFullscreen?.();
      else document.exitFullscreen?.();
    }
  });

  // 화면 오른쪽 클릭 = 다음, 왼쪽 클릭 = 이전
  document.getElementById('deck').addEventListener('click', e => {
    go(e.clientX > window.innerWidth / 2 ? i + 1 : i - 1);
  });
  document.getElementById('prev').addEventListener('click', () => go(i - 1));
  document.getElementById('next').addEventListener('click', () => go(i + 1));

  // 터치 스와이프
  let x0 = null;
  document.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', e => {
    if (x0 === null) return;
    const dx = e.changedTouches[0].clientX - x0;
    if (Math.abs(dx) > 40) go(dx < 0 ? i + 1 : i - 1);
    x0 = null;
  });

  window.addEventListener('resize', fit);
  fit();
  go((parseInt(location.hash.slice(1), 10) || 1) - 1);
})();
