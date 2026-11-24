(() => {
  const groups = {NF:'외교관형',NT:'분석가형',SJ:'관리자형',SP:'탐험가형'};
  const groupFor = code => code.includes('N') ? (code.includes('F') ? 'NF' : 'NT') : (code.includes('J') ? 'SJ' : 'SP');
  const codes = [...new Set(PORTFOLIO_TYPES.map(item => item.code))];
  const select = document.getElementById('type-select');
  const search = document.getElementById('type-search');
  const styleSelect = document.getElementById('fashion-style');
  const grid = document.getElementById('portfolio-grid');
  let group = 'ALL';
  codes.forEach(code => select.add(new Option(code, code)));
  function render() {
    const query = search.value.trim().toLocaleLowerCase();
    let variants = 0;
    const cards = codes.flatMap(code => {
      if (group !== 'ALL' && groupFor(code) !== group || select.value !== 'ALL' && select.value !== code) return [];
      const fashion = FASHION_STYLES[code][styleSelect.value];
      const styleLabel = styleSelect.value === 'women' ? '여성 스타일' : '남성 스타일';
      const items = PORTFOLIO_TYPES.filter(item => item.code === code && `${item.code} ${item.variant}타입 ${item.name} ${item.description}`.toLocaleLowerCase().includes(query));
      if (!items.length) return [];
      variants += items.length;
      return [`<article class="personality-card"><div class="portrait"><img src="${fashion.image}" width="768" height="1152" loading="lazy" decoding="async" alt="${code} ${styleLabel} 전신 화보"></div><div class="card-content"><div class="card-meta"><span>${groups[groupFor(code)]} / ${groupFor(code)}</span><span>PERSONALITY FILE</span></div><h3>${code}</h3><p class="style-label">${styleLabel}</p><p class="style-description">${fashion.description}</p><p class="card-description">하나의 성향, 서로 다른 네 가지 결.<br>이름을 눌러 나와 닮은 이야기를 펼쳐보세요.</p>${items.map(item => `<details class="variant" ${query ? 'open' : ''}><summary><span>${item.variant}타입</span>${item.name}</summary><p>${item.description}</p></details>`).join('')}</div></article>`];
    });
    grid.innerHTML = cards.join('');
    document.getElementById('result-count').textContent = `${cards.length}개 MBTI · ${variants}개 세부 유형`;
    document.getElementById('empty-state').hidden = cards.length > 0;
  }
  document.getElementById('archive-controls').addEventListener('submit', event => event.preventDefault());
  search.addEventListener('input', render);
  select.addEventListener('change', render);
  styleSelect.addEventListener('change', render);
  document.querySelectorAll('[data-group]').forEach(button => button.addEventListener('click', () => {
    group = button.dataset.group;
    select.value = 'ALL';
    document.querySelectorAll('[data-group]').forEach(item => item.setAttribute('aria-pressed', String(item === button)));
    render();
  }));
  document.getElementById('reset-filters').addEventListener('click', () => {
    search.value = ''; select.value = 'ALL'; group = 'ALL';
    document.querySelectorAll('[data-group]').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.group === 'ALL')));
    render(); search.focus();
  });
  render();
})();
