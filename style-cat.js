(() => {
  // Colour, expression, accessory and styling tip for each look.
  const looks = {
    INFJ: ['#b6cca2',0,0,'차분한 니트에 세이지 한 스푼.'],
    ENFP: ['#ff9662',1,1,'오늘은 양말까지 알록달록!'],
    INTJ: ['#9294ac',2,2,'블랙 한 벌이면 계획 끝.'],
    ESFP: ['#ff8b98',3,3,'코럴 한 점, 기분 전환 완료!'],
    ISTJ: ['#90adcc',2,0,'셔츠 깃까지 반듯하게.'],
    INFP: ['#efabcd',0,1,'빈티지 니트에 추억 한 겹.'],
    ESTP: ['#ff6054',3,2,'라이더 재킷 걸치고 나갈까?'],
    ENFJ: ['#eab584',1,0,'포근한 코트로 온기를 나눠.'],
    ISTP: ['#94ac87',2,3,'주머니는 많을수록 좋아.'],
    ESFJ: ['#f2cea3',1,2,'약속 있는 날엔 크림 톤!'],
    INTP: ['#74d6e8',0,3,'이어폰 챙겼고, 후디면 됐어.'],
    ENTJ: ['#c38599',2,1,'각 잡힌 재킷으로 준비 끝.'],
    ISFP: ['#bb9fea',0,2,'오늘의 팔레트는 데님 블루.'],
    ESTJ: ['#87b3b7',3,0,'핏은 깔끔하게, 발은 편하게.'],
    ISFJ: ['#f3d8b6',1,3,'보들보들한 가디건 어때?'],
    ENTP: ['#839ce7',3,1,'네이비에 데님, 의외로 찰떡!']
  };
  const types = Object.keys(looks);
  const eyes = [
    'M34 46q5 -8 10 0 M65 46q5 -8 10 0',
    'M34 47l5 -7 5 7 M65 47l5 -7 5 7',
    'M33 42l11 2 M65 44l11 -2',
    'M39 40v7 M66 40l9 4 -9 4'
  ];
  const mouths = ['M49 49q5 6 11 0','M49 48h11q-5 13 -11 0Z','M50 51l9 -2','M51 51a3 3 0 1 0 6 0a3 3 0 1 0 -6 0'];
  const accessories = [
    '<path d="M33 67l21 14 21-14 -5 17 -16-3 -16 3Z" fill="#fff"/><path d="M54 81v14"/>',
    '<path d="M17 31Q24 1 61 13L85 29H17Z"/><path d="M49 28q37 -7 52 5L49 32Z"/>',
    '<path d="M31 78l13-10 10 22 11-22 13 10-10 1 3 6-17 9-17-9 4-6Z"/><path d="M49 72h10l-5 14Z" fill="black"/>',
    '<path d="M12 48Q11 8 54 8T96 48" fill="none" stroke-width="5"/><rect x="7" y="35" width="14" height="25" rx="6"/><rect x="87" y="35" width="14" height="25" rx="6"/>'
  ];
  let serial = 0;
  function portrait(code) {
    const [color, face, gear] = looks[code];
    const id = 'alloy-' + ++serial;
    return `<svg viewBox="0 0 112 112" aria-hidden="true" fill="${color}" stroke="#121217" stroke-width="2.6" stroke-linejoin="round" stroke-linecap="round">
      <defs><linearGradient id="${id}" x2=".3" y2="1"><stop stop-color="white"/><stop offset=".35" stop-color="#c4c6dc"/><stop offset=".55" stop-color="white"/><stop offset=".82" stop-color="#878ba3"/><stop offset="1" stop-color="#eeeefe"/></linearGradient></defs>
      <g class="cat-float">
        <path fill="url(#${id})" d="M65 87Q97 95 94 71C92 61 108 61 106 75Q103 102 68 98Z"/>
        <ellipse cx="40" cy="98" rx="13" ry="7" fill="#fff"/><ellipse cx="68" cy="98" rx="13" ry="7" fill="#fff"/>
        <path d="M32 65Q5 85 23 91L31 87V96H77V87L85 91Q103 85 76 65Z"/>
        <path fill="url(#${id})" d="M15 37L19 9Q20 5 25 8L42 19Q54 16 67 19L85 8Q90 6 90 12L94 39Q102 72 54 72T15 37Z"/>
        <rect x="22" y="30" width="65" height="32" rx="16" fill="#16151e"/>
        <g stroke="#ffe638" stroke-width="4" fill="none" class="cat-blink"><path d="${eyes[face]}"/></g>
        <path d="${mouths[gear]}" stroke="#fff" fill="#fff" stroke-width="2"/>
        <path stroke="${color}" d="M32 52h6m33 0h6"/>
        ${accessories[gear]}
        <path fill="#ffe638" d="M93 9L96 18L105 21L96 24L93 33L90 24L81 21L90 18Z"/>
      </g></svg>`;
  }

  class StyleCat extends HTMLElement {
    connectedCallback() {
      const interactive = this.hasAttribute('preview');
      this.panel = document.createElement(interactive ? 'button' : 'div');
      if (interactive) {
        this.panel.type = 'button';
        this.panel.addEventListener('click', () => this.nextType());
        this.observer = new IntersectionObserver(([entry]) => {
          this.inView = entry.isIntersecting;
          this.schedule();
        });
        this.observer.observe(this);
        document.addEventListener('visibilitychange', this.schedule);
      } else this.panel.setAttribute('role','status');
      this.replaceChildren(this.panel);
      this.show(this.dataset.type || 'INFJ');
    }
    disconnectedCallback() {
      clearTimeout(this.timer);
      this.observer?.disconnect();
      document.removeEventListener('visibilitychange', this.schedule);
    }
    nextType() {
      this.show(types[(types.indexOf(this.code) + 1) % types.length]);
    }
    schedule = () => {
      clearTimeout(this.timer);
      if (this.inView && !document.hidden && this.isConnected) {
        this.timer = setTimeout(() => this.nextType(), 3000);
      }
    };
    show(code) {
      if (!types.includes(code)) return;
      this.code = code;
      this.schedule();
      const next = this.hasAttribute('preview') ? '다음 유형 ↻' : '';
      this.panel.innerHTML = `${portrait(code)}<span class="cat-talk"><strong>${code} <small>${next}</small></strong>${looks[code][3]}</span>`;
    }
  }
  customElements.define('style-cat', StyleCat);

  const result = document.querySelector('#quiz-result-code');
  if (result) new MutationObserver(() => {
    document.querySelectorAll('style-cat').forEach(cat => {
      if (!cat.closest('#archive-modal')) cat.show(result.textContent.trim());
    });
  }).observe(result, {childList:true, characterData:true, subtree:true});

  const grid = document.querySelector('#portfolio-grid');
  if (grid) {
    const sync = () => {
      const code = grid.querySelector('h3')?.textContent;
      const marker = document.querySelector('#filter-cat');
      marker.hidden = !code;
      if (code) {
        marker.show(code);
        document.querySelector('style-cat[preview]').show(code);
      }
    };
    new MutationObserver(sync).observe(grid,{childList:true});
    sync();
  }
})();
