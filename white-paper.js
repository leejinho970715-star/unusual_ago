(() => {
  const triggers = [...document.querySelectorAll('[data-white-paper]')];
  const dialog = document.createElement('dialog');
  dialog.className = 'wp-modal';
  dialog.setAttribute('aria-labelledby', 'wp-title');
  dialog.setAttribute('aria-describedby', 'wp-hint');
  dialog.innerHTML = `<header class="wp-header"><div><span>UNUSUAL AGO / BRAND DOCUMENT</span><h2 id="wp-title">WHITE PAPER</h2></div><button class="wp-close" type="button" aria-label="백서 닫기">닫기 ×</button></header><div class="wp-meta"><span>BRAND · PRODUCT · PLATFORM</span><span id="wp-hint">스크롤로 읽기 · 어디든 클릭하면 닫힘 · ESC</span></div><div class="wp-reader" tabindex="0" role="region" aria-label="백서 본문"><p role="status">백서를 불러오는 중입니다.</p></div>`;
  document.body.append(dialog);
  const reader = dialog.querySelector('.wp-reader');
  let previousFocus, oldOverflow, contentPromise;
  function content() {
    if (!contentPromise) contentPromise = fetch('white-paper-content.html')
      .then(response => { if (!response.ok) throw new Error('Unable to load white paper'); return response.text(); })
      .catch(error => { contentPromise = null; throw error; });
    return contentPromise;
  }
  async function open(event) {
    event.preventDefault();
    if (dialog.open) return;
    previousFocus = event.currentTarget;
    oldOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    // Close the mobile navigation before moving focus to the reading dialog.
    const menu = document.getElementById('mobile-menu');
    if (menu) menu.hidden = true;
    document.querySelector('[aria-controls="mobile-menu"]')?.setAttribute('aria-expanded', 'false');
    dialog.showModal();
    reader.scrollTop = 0;
    reader.focus({preventScroll:true});
    try { reader.innerHTML = await content(); }
    catch { reader.innerHTML = '<p role="alert">백서를 불러오지 못했습니다. 창을 닫고 다시 열어주세요.</p>'; }
  }
  triggers.forEach(trigger => trigger.addEventListener('click', open));
  // Scrolling does not fire click; a deliberate click anywhere dismisses the paper.
  dialog.addEventListener('click', event => { event.preventDefault(); dialog.close(); });
  dialog.addEventListener('close', () => {
    document.body.style.overflow = oldOverflow;
    const target = previousFocus?.getClientRects().length ? previousFocus : document.querySelector('[aria-controls="mobile-menu"]');
    target?.focus({preventScroll:true});
  });
})();
