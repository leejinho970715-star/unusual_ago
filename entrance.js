(() => {
  const reduced = matchMedia('(prefers-reduced-motion: reduce)');
  if (reduced.matches) return;
  const titles = [...document.querySelectorAll('[data-typing-title]')];
  const pending = new Set(titles);
  titles.forEach(title => {
    title.setAttribute('aria-label', (title.innerText || title.textContent).replace(/\s+/g, ' ').trim());
    let position = 0;
    const textLength = [...title.textContent].filter(letter => !/\s/.test(letter)).length;
    const interval = Math.min(42, 1500 / Math.max(1, textLength));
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
            letter.style.setProperty('--letter-delay', `${80 + position++ * interval}ms`);
            wrapper.append(letter);
          });
          fragment.append(wrapper);
        });
        node.replaceWith(fragment);
      });
    }
    split(title);
    title.classList.add('typing-ready');
  });

  let frame, observer, gates;
  function visible(title) {
    if (title.closest('[inert], [aria-hidden="true"]')) return false;
    const rect = title.getBoundingClientRect();
    return rect.width > 0 && rect.height > 0 && rect.bottom > 0 && rect.top < innerHeight * .94;
  }
  function reveal() {
    frame = undefined;
    pending.forEach(title => {
      if (!visible(title)) return;
      title.classList.add('is-typing');
      pending.delete(title);
      observer?.unobserve(title);
    });
    if (!pending.size) gates?.disconnect();
  }
  function schedule() {
    if (frame === undefined && pending.size) frame = requestAnimationFrame(reveal);
  }
  if ('IntersectionObserver' in window) {
    observer = new IntersectionObserver(schedule, {rootMargin:'0px 0px -6% 0px', threshold:0});
    titles.forEach(title => observer.observe(title));
    // The hero's archive cards stay geometrically visible while inert. Start
    // their titles only when the existing scroll timeline activates the card.
    gates = new MutationObserver(schedule);
    document.querySelectorAll('.moodboard-copy, .archive-scene, .archive-file').forEach(gate => {
      gates.observe(gate, {attributes:true, attributeFilter:['aria-hidden', 'inert']});
    });
    schedule();
  } else {
    titles.forEach(title => title.classList.add('is-typing'));
  }
  reduced.addEventListener('change', () => {
    if (!reduced.matches) return;
    observer?.disconnect();
    gates?.disconnect();
    cancelAnimationFrame(frame);
    pending.clear();
    titles.forEach(title => title.classList.remove('typing-ready', 'is-typing'));
  });
})();
