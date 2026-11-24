(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  const titles = document.querySelectorAll('[data-typing-title]');
  if (reduced.matches) return;
  titles.forEach(title => {
    const label = title.innerText.replace(/\s+/g, ' ').trim();
    title.setAttribute('aria-label', label);
    let position = 0;
    function split(parent) {
      [...parent.childNodes].forEach(node => {
        if (node.nodeType === Node.ELEMENT_NODE) { split(node); return; }
        if (node.nodeType !== Node.TEXT_NODE) return;
        const fragment = document.createDocumentFragment();
        node.textContent.split(/(\s+)/).forEach(word => {
          if (!word.trim()) { fragment.append(document.createTextNode(word)); return; }
          const wrapper = document.createElement('span');
          wrapper.className = 'title-word';
          wrapper.setAttribute('aria-hidden', 'true');
          [...word].forEach(character => {
            const letter = document.createElement('span');
            letter.className = 'title-letter';
            letter.textContent = character;
            letter.style.setProperty('--letter-delay', `${120 + position++ * 44}ms`);
            wrapper.append(letter);
          });
          fragment.append(wrapper);
        });
        node.replaceWith(fragment);
      });
    }
    split(title);
    title.classList.add('is-typing');
  });
  reduced.addEventListener('change', () => {
    if (reduced.matches) titles.forEach(title => title.classList.remove('is-typing'));
  });
})();
