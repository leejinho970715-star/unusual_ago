(() => {
  const deck = document.getElementById('deck');
  const slides = [...deck.children];
  let frame;
  function fit() {
    slides.forEach(slide => {
      const content = slide.querySelector('.slide-content');
      const style = getComputedStyle(slide);
      const width = slide.clientWidth - parseFloat(style.paddingLeft) - parseFloat(style.paddingRight);
      const height = slide.clientHeight - parseFloat(style.paddingTop) - parseFloat(style.paddingBottom);
      // Reserve space for the buttons' offset shadows. Measure untransformed
      // layout so repeated resizes cannot compound the scale.
      const scale = Math.min(1, (width - 6) / content.scrollWidth, (height - 8) / content.scrollHeight);
      content.style.setProperty('--content-scale', String(Math.max(.1, scale)));
    });
  }
  function schedule() {
    cancelAnimationFrame(frame);
    frame = requestAnimationFrame(fit);
  }
  new ResizeObserver(schedule).observe(deck);
  deck.querySelectorAll('img').forEach(img => img.addEventListener('load', schedule));
  deck.addEventListener('pitchmediachange', schedule);
  document.fonts?.ready.then(schedule);
  window.addEventListener('pageshow', schedule);
  fit();
})();
