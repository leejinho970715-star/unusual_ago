(() => {
  const gallery = document.getElementById('process-gallery');
  const shell = document.getElementById('process-shell');
  const slides = [...gallery.children];
  const play = document.getElementById('process-play');
  const status = document.getElementById('process-status');
  const pagination = document.getElementById('process-pagination');
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  let index = 0, playing = !reduced.matches, visible = false, timer;
  let wheelTotal = 0, wheelTime = 0, lockedUntil = 0, gesture = null;

  const steps = slides.map((slide, i) => {
    const step = document.createElement('button');
    step.type = 'button';
    step.className = 'process-step';
    step.textContent = String(i + 1).padStart(2, '0');
    step.setAttribute('aria-label', slide.getAttribute('aria-label'));
    step.addEventListener('click', () => manual(i));
    pagination.append(step);
    slide.style.setProperty('--slide-number', `"${String(i + 1).padStart(2, '0')}"`);
    return step;
  });

  function schedule() {
    clearTimeout(timer);
    const running = playing && visible && !document.hidden;
    shell.dataset.playing = String(running);
    if (running) timer = setTimeout(() => go(index + 1), 5000);
  }
  function setPlaying(value) {
    playing = value;
    play.textContent = playing ? 'Ⅱ 일시정지' : '▶ 자동재생';
    play.setAttribute('aria-label', playing ? '자동재생 일시정지' : '자동재생 시작');
    play.setAttribute('aria-pressed', String(playing));
    status.setAttribute('aria-live', playing ? 'off' : 'polite');
    schedule();
  }
  function go(next) {
    const previous = index;
    index = (next + slides.length) % slides.length;
    shell.dataset.direction = next >= previous ? 'next' : 'prev';
    slides.forEach((slide, i) => {
      slide.classList.toggle('is-current', i === index);
      slide.classList.toggle('is-leaving', i === previous && i !== index);
      slide.setAttribute('aria-hidden', String(i !== index));
      slide.inert = i !== index;
      steps[i].setAttribute('aria-current', String(i === index));
      if (i === index || i === (index + 1) % slides.length) slide.querySelector('img').loading = 'eager';
    });
    status.textContent = `${String(index + 1).padStart(2, '0')} / ${String(slides.length).padStart(2, '0')}`;
    schedule();
  }
  function manual(next) { setPlaying(false); go(next); }
  play.addEventListener('click', () => setPlaying(!playing));
  document.getElementById('process-prev').addEventListener('click', () => manual(index - 1));
  document.getElementById('process-next').addEventListener('click', () => manual(index + 1));
  gallery.addEventListener('keydown', event => {
    const next = {ArrowDown:index + 1, ArrowUp:index - 1, PageDown:index + 1, PageUp:index - 1, Home:0, End:slides.length - 1};
    if (event.key in next) { event.preventDefault(); manual(next[event.key]); }
    if (event.key === ' ') { event.preventDefault(); setPlaying(!playing); }
  });

  // Advance one card per wheel gesture; release the wheel at either end.
  gallery.addEventListener('wheel', event => {
    if (Math.abs(event.deltaY) <= Math.abs(event.deltaX) || event.ctrlKey) return;
    const now = performance.now();
    if (now < lockedUntil) { event.preventDefault(); return; }
    if ((index === 0 && event.deltaY < 0) || (index === slides.length - 1 && event.deltaY > 0)) return;
    event.preventDefault();
    const delta = event.deltaY * (event.deltaMode === 1 ? 16 : event.deltaMode === 2 ? gallery.clientHeight : 1);
    if (now - wheelTime > 180 || Math.sign(delta) !== Math.sign(wheelTotal)) wheelTotal = 0;
    wheelTime = now;
    wheelTotal += delta;
    if (Math.abs(wheelTotal) < 35) return;
    manual(index + Math.sign(wheelTotal));
    lockedUntil = now + 850;
    wheelTotal = 0;
  }, {passive:false});

  gallery.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button !== 0) return;
    setPlaying(false);
    gesture = {id:event.pointerId, x:event.clientX, y:event.clientY};
    gallery.setPointerCapture(event.pointerId);
    gallery.classList.add('is-dragging');
  });
  gallery.addEventListener('pointermove', event => {
    if (!gesture || event.pointerId !== gesture.id) return;
    const distance = Math.max(-110, Math.min(110, event.clientY - gesture.y));
    gallery.style.setProperty('--gesture-offset', `${distance * .25}px`);
  });
  function endGesture(event) {
    if (!gesture || event.pointerId !== gesture.id) return;
    const dy = event.clientY - gesture.y, dx = event.clientX - gesture.x;
    gesture = null;
    gallery.classList.remove('is-dragging');
    gallery.style.setProperty('--gesture-offset', '0px');
    if (gallery.hasPointerCapture(event.pointerId)) gallery.releasePointerCapture(event.pointerId);
    if (event.type !== 'pointercancel' && Math.abs(dy) > 45 && Math.abs(dy) > Math.abs(dx)) manual(index + (dy < 0 ? 1 : -1));
  }
  gallery.addEventListener('pointerup', endGesture);
  gallery.addEventListener('pointercancel', endGesture);
  gallery.addEventListener('lostpointercapture', () => {
    gesture = null;
    gallery.classList.remove('is-dragging');
    gallery.style.setProperty('--gesture-offset', '0px');
  });

  new IntersectionObserver(entries => {
    visible = entries[0].isIntersecting && entries[0].intersectionRatio >= .35;
    schedule();
  }, {threshold:[0,.35]}).observe(gallery);
  document.addEventListener('visibilitychange', schedule);
  reduced.addEventListener('change', () => { if (reduced.matches) setPlaying(false); });
  shell.classList.add('is-enhanced');
  go(0);
  setPlaying(playing);
})();
