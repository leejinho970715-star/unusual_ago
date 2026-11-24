(() => {
  const compact = matchMedia('(max-width: 900px)');
  const definitions = [
    ['.four-cards', ['NF', 'NT', 'SJ', 'SP'], '스타일 그룹'],
    ['.duo', ['여성', '남성'], '남녀별 코디'],
    ['.detail-images', ['코트', '재킷', '봉제'], '소재와 디테일']
  ];
  definitions.forEach(([selector, labels, name]) => {
    const group = document.querySelector(selector);
    const items = [...group.children];
    const wrapper = document.createElement('div');
    wrapper.className = `pitch-media ${selector.slice(1)}-media`;
    group.before(wrapper);
    wrapper.append(group);
    const controls = document.createElement('div');
    controls.className = 'media-controls';
    controls.setAttribute('role', 'group');
    controls.setAttribute('aria-label', `${name} 이미지 선택`);
    let current = 0;
    const buttons = items.map((item, i) => {
      item.classList.add('media-item');
      const button = document.createElement('button');
      button.type = 'button';
      button.textContent = labels[i];
      button.setAttribute('aria-label', `${name} ${labels[i]} 이미지 보기`);
      button.addEventListener('click', () => select(i));
      controls.append(button);
      return button;
    });
    const count = document.createElement('span');
    count.className = 'media-count';
    count.setAttribute('role', 'status');
    controls.append(count);
    wrapper.append(controls);

    function render() {
      items.forEach((item, i) => {
        const hidden = compact.matches && current !== i;
        item.hidden = hidden;
        item.setAttribute('aria-hidden', String(hidden));
        item.inert = hidden;
        buttons[i].setAttribute('aria-pressed', String(current === i));
      });
      count.textContent = `${current + 1} / ${items.length}`;
      wrapper.dispatchEvent(new CustomEvent('pitchmediachange', {bubbles:true}));
    }
    function select(next) {
      current = (next + items.length) % items.length;
      render();
    }
    controls.addEventListener('keydown', event => {
      if (!['ArrowLeft', 'ArrowRight'].includes(event.key) || event.altKey || event.ctrlKey || event.metaKey) return;
      event.preventDefault();
      event.stopPropagation();
      select(current + (event.key === 'ArrowRight' ? 1 : -1));
      buttons[current].focus();
    });
    compact.addEventListener('change', render);
    render();
  });
})();
