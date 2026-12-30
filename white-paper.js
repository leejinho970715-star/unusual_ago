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

// Shared footer on the storefront and project pages.
;(() => {
  const info = document.querySelector("footer .brand-purpose > div")
  if (!info || info.querySelector(".brand-info")) return
  const credits = [...info.closest("footer").querySelectorAll("p")].find(p => p.textContent.includes("©"))
  if (credits?.textContent.includes("©")) credits.remove()
  info.querySelector("p")?.remove()
  info.insertAdjacentHTML("beforeend", "<div class=\"brand-info\"><p>UNUSUAL AGO는 MBTI로 나만의 옷 취향을 탐색하는 패션 포트폴리오입니다.</p><p>패션 유형 테스트를 해 보고, 16가지 유형별로 색과 실루엣이 어떻게 달라지는지 비교해 보세요.</p><p>자체 컬렉션에서 마음에 드는 스타일을 찾았다면, 무신사 추천 코너에서 비슷한 분위기의 다른 브랜드 제품과 코디도 살펴보세요.</p><div class=\"brand-credits\"><strong>© 2026 UNUSUAL AGO. All rights reserved.</strong><span>Designed &amp; Developed By EungyuLee</span><span>문의 : <a href=\"mailto:leejinho970715@gmail.com\">leejinho970715@gmail.com</a></span></div><p class=\"brand-notice\">UNUSUAL AGO는 무신사 입점 상품을 소개하는 비공식 개인 포트폴리오입니다.<br>무신사 및 소개된 입점 브랜드와 제휴한 서비스가 아닙니다.<br />그러나 향후 정식으로 브랜드 런칭과 제휴 성공 절차를 목표로 준비하고 있습니다.</p></div>")
})()
