// ==========================================================================
// unusual ago — Y2K streetwear & MBTI season curation
// ==========================================================================

// 1. Complete 16 MBTI Personalities Data Matrix with Fashion Example & Product Images
const MBTI_MATRIX = {
    INTJ: {
        code: 'INTJ',
        name: 'THE ARCHITECT',
        group: 'analysts',
        mood: 'Dark Minimal',
        examples: '블랙, 구조적 실루엣, 핀스트라이프 블레이저',
        fashionImg: 'assets/types/intj.jpg',
        color: '#1e293b',
        swatch: '#0f172a',
        keywords: ['DARK', 'MINIMAL', 'STRUCTURED'],
        desc: '절제된 미니멀리즘과 샤프한 테일러링 라인. 불필요한 장식을 배제한 샤프한 가을 룩.',
        recommendedItems: [
            { name: 'unusual ago OVERSIZED BLAZER', price: 129000, img: 'assets/products/blazer.jpg' },
            { name: 'STRUCTURED CARGO PANTS', price: 89000, img: 'assets/products/structured-cargo.jpg' },
            { name: 'CYBER MATRIX GLASSES', price: 35000, img: 'assets/products/glasses.jpg' }
        ],
        mixMatch: ['ENFP', 'INTP', 'ENTJ']
    },
    INTP: {
        code: 'INTP',
        name: 'THE THINKER',
        group: 'analysts',
        mood: 'Tech Casual',
        examples: '그래픽 티, 유틸리티 베스트, 커스텀 스니커즈',
        fashionImg: 'assets/types/intp.jpg',
        color: '#475569',
        swatch: '#334155',
        keywords: ['TECH', 'UTILITY', 'GRAPHIC'],
        desc: '편안한 오버핏 슬랙스와 스마트 캐주얼 믹스. 해커 무드의 그래픽 티셔츠.',
        recommendedItems: [
            { name: 'CYBERNETIC GRAPHIC TEE', price: 49000, img: 'assets/products/graphic-tee.jpg' },
            { name: 'UTILITY VEST', price: 79000, img: 'assets/products/vest.jpg' }
        ],
        mixMatch: ['ENFJ', 'ENTP', 'INTJ']
    },
    ENTJ: {
        code: 'ENTJ',
        name: 'THE COMMANDER',
        group: 'analysts',
        mood: 'Power Chic',
        examples: '숄더 패드 재킷, 모노톤 셔츠, 가죽 부츠',
        fashionImg: 'assets/types/entj.jpg',
        color: '#0f172a',
        swatch: '#1e1b4b',
        keywords: ['POWER', 'CHIC', 'MONOTONE'],
        desc: '클래식 수트핏과 세련된 파워 드레싱. 압도적인 당당함을 선사하는 실루엣.',
        recommendedItems: [
            { name: 'POWER SHOULDER JACKET', price: 139000, img: 'assets/products/power-jacket.jpg' },
            { name: 'MONO LEATHER BOOTS', price: 159000, img: 'assets/products/boots.jpg' }
        ],
        mixMatch: ['INFP', 'INTJ', 'ESTJ']
    },
    ENTP: {
        code: 'ENTP',
        name: 'THE VISIONARY',
        group: 'analysts',
        mood: 'Modern Casual',
        examples: '네이비 재킷, 기본 티셔츠, 스트레이트 데님',
        fashionImg: 'assets/types/entp-women-casual.jpg',
        color: '#7e22ce',
        swatch: '#6b21a8',
        keywords: ['MODERN', 'CLEAN', 'DAILY'],
        desc: '기본 재킷과 데님에 편안한 실루엣을 더해 일상에서 자연스럽게 입는 모던 캐주얼.',
        recommendedItems: [
            { name: 'POPLIN BUTTON SHIRT', price: 59000, img: 'assets/products/shirt.jpg' },
            { name: 'CYBER MATRIX GLASSES', price: 35000, img: 'assets/products/glasses.jpg' }
        ],
        mixMatch: ['INFJ', 'ENFP', 'INTP']
    },

    INFJ: {
        code: 'INFJ',
        name: 'THE ADVOCATE',
        group: 'diplomats',
        mood: 'Quiet Mood',
        examples: '뉴트럴 카디건, 차분한 니트, 베이식 팬츠',
        fashionImg: 'assets/types/infj-women-casual.jpg',
        color: '#4c0519',
        swatch: '#881337',
        keywords: ['QUIET', 'NEUTRAL', 'SOFT_LAYER'],
        desc: '차분한 컬러와 부드러운 니트, 편안한 기본 아이템을 자연스럽게 겹쳐 입는 조용한 무드.',
        recommendedItems: [
            { name: 'BEIGE KNIT CARDIGAN', price: 69000, img: 'assets/products/beige-cardigan.jpg' },
            { name: 'NEUTRAL CASHMERE SWEATER', price: 99000, img: 'assets/products/cashmere.jpg' }
        ],
        mixMatch: ['ENTP', 'INFP', 'ENFJ']
    },
    INFP: {
        code: 'INFP',
        name: 'THE DREAMER',
        group: 'diplomats',
        mood: 'Dreamy Vintage',
        examples: '빈티지 크로셰, 포근한 니트, 파스텔 스커트',
        fashionImg: 'assets/types/infp.jpg',
        color: '#065f46',
        swatch: '#047857',
        keywords: ['DREAMY', 'VINTAGE', 'SOFT_LAYER'],
        desc: '따뜻한 감성의 크로셰, 소프트 톤 레이어드로 완성되는 로맨틱 아티스틱 무드.',
        recommendedItems: [
            { name: 'CROCHET DREAMER CARDIGAN', price: 79000, img: 'assets/products/crochet.jpg' },
            { name: 'PASTEL CHIFFON SKIRT', price: 59000, img: 'assets/products/skirt.jpg' }
        ],
        mixMatch: ['ENTJ', 'ENFP', 'INFJ']
    },
    ENFJ: {
        code: 'ENFJ',
        name: 'THE PROTAGONIST',
        group: 'diplomats',
        mood: 'Warm Elegant',
        examples: '부드러운 크림 트렌치, 실크 셔츠',
        fashionImg: 'assets/types/enfj.jpg',
        color: '#c2410c',
        swatch: '#ea580c',
        keywords: ['WARM', 'ELEGANT', 'TRENCH'],
        desc: '우아한 트렌치코트와 호감도를 높이는 웜 톤의 따뜻하고 포근한 실루엣.',
        recommendedItems: [
            { name: 'CREAM CLASSIC TRENCH', price: 149000, img: 'assets/products/cream-trench.jpg' }
        ],
        mixMatch: ['INTP', 'ESFJ', 'ENFP']
    },
    ENFP: {
        code: 'ENFP',
        name: 'THE SPARK',
        group: 'diplomats',
        mood: 'Color Pop',
        examples: '컬러풀 크롭티, 자유로운 팝 그래픽, Y2K 버클',
        fashionImg: 'assets/types/enfp.jpg',
        color: '#db2777',
        swatch: '#be185d',
        keywords: ['LOUD', 'COLORFUL', 'FREE'],
        desc: '톡톡 튀는 비비드 컬러 매치와 팝 아티스틱 무드로 자유로운 에너지를 표출.',
        recommendedItems: [
            { name: 'Y2K PEACH POP BABY TEE', price: 49000, img: 'assets/products/baby-tee.jpg' },
            { name: 'FLARE DENIM PANTS', price: 79000, img: 'assets/products/flare-denim.jpg' }
        ],
        mixMatch: ['INTJ', 'INFJ', 'ENTP']
    },

    ISTJ: {
        code: 'ISTJ',
        name: 'THE INSPECTOR',
        group: 'sentinels',
        mood: 'Essential',
        examples: '기본템, 옥스포드 셔츠, 더블 롱코트',
        fashionImg: 'assets/types/istj.jpg',
        color: '#1e3a8a',
        swatch: '#1d4ed8',
        keywords: ['ESSENTIAL', 'CLASSIC', 'CLEAN'],
        desc: '정교한 핏의 셔츠와 정갈한 옥스포드 룩. 흐트러짐 없는 완벽한 클래식.',
        recommendedItems: [
            { name: 'OXFORD WOOL TRENCH', price: 139000, img: 'assets/products/wool-trench.jpg' },
            { name: 'POPLIN BUTTON SHIRT', price: 59000, img: 'assets/products/shirt.jpg' }
        ],
        mixMatch: ['ESFP', 'ESTJ', 'ISFJ']
    },
    ISFJ: {
        code: 'ISFJ',
        name: 'THE PROTECTOR',
        group: 'sentinels',
        mood: 'Soft Classic',
        examples: '베이지 니트, 캐시미어 카디건, 베이지 스랙스',
        fashionImg: 'assets/types/isfj.jpg',
        color: '#78350f',
        swatch: '#92400e',
        keywords: ['SOFT', 'CLASSIC', 'COZY'],
        desc: '부드러운 캐시미어 니트와 포근한 베이지 파스텔 톤의 아늑한 클래식.',
        recommendedItems: [
            { name: 'BEIGE KNIT CARDIGAN', price: 69000, img: 'assets/products/beige-cardigan.jpg' }
        ],
        mixMatch: ['ESTP', 'ISTJ', 'ESFJ']
    },
    ESTJ: {
        code: 'ESTJ',
        name: 'THE EXECUTIVE',
        group: 'sentinels',
        mood: 'Smart Casual',
        examples: '구조적 셔츠, 체크 재킷, 슬림 타이트 팬츠',
        fashionImg: 'assets/types/estj.jpg',
        color: '#365314',
        swatch: '#3f6212',
        keywords: ['SMART', 'STRUCTURED', 'CHECK'],
        desc: '단정한 체크 킷과 구조적인 숄더 라인의 전문적이고 깔끔한 비즈니스 캐주얼.',
        recommendedItems: [
            { name: 'CHECKED TAILORED JACKET', price: 129000, img: 'assets/products/checked-jacket.jpg' }
        ],
        mixMatch: ['ISFP', 'ENTJ', 'ISTJ']
    },
    ESFJ: {
        code: 'ESFJ',
        name: 'THE PROVIDER',
        group: 'sentinels',
        mood: 'Lovely Casual',
        examples: '밝은 파스텔 트위드, 캐주얼 프렌치 룩',
        fashionImg: 'assets/types/esfj.jpg',
        color: '#9d174d',
        swatch: '#be123c',
        keywords: ['LOVELY', 'CASUAL', 'FRENCH'],
        desc: '세련된 카디건과 러블리한 프렌치 로맨틱 룩으로 친근한 매력을 더함.',
        recommendedItems: [
            { name: 'PASTEL TWEED CARDIGAN', price: 89000, img: 'assets/products/tweed.jpg' }
        ],
        mixMatch: ['ISTP', 'ENFJ', 'ISFJ']
    },

    ISTP: {
        code: 'ISTP',
        name: 'THE MAKER',
        group: 'explorers',
        mood: 'Utility Street',
        examples: '카고 팬츠, 테크웨어 베스트, 실용 유틸리티',
        fashionImg: 'assets/types/istp.jpg',
        color: '#15803d',
        swatch: '#166534',
        keywords: ['UTILITY', 'CARGO', 'STREET'],
        desc: '실용적인 워크웨어 및 유틸리티 카고 자켓 실루엣의 거친 스트리트 핏.',
        recommendedItems: [
            { name: 'HEAVY DUTY CARGO PANTS', price: 89000, img: 'assets/products/cargo.jpg' },
            { name: 'TACTICAL UTILITY JACKET', price: 119000, img: 'assets/products/tactical-jacket.jpg' }
        ],
        mixMatch: ['ESFJ', 'ESTP', 'ISFP']
    },
    ISFP: {
        code: 'ISFP',
        name: 'THE ARTIST',
        group: 'explorers',
        mood: 'Art Casual',
        examples: '어스톤 데님, 아트워크 후디, 내추럴 텍스처',
        fashionImg: 'assets/types/isfp.jpg',
        color: '#a16207',
        swatch: '#854d0e',
        keywords: ['ARTWORK', 'EARTHY', 'VINTAGE_DENIM'],
        desc: '자연스러운 빈티지 데님과 감각적인 텍스처, 자유로운 아티스트의 영상.',
        recommendedItems: [
            { name: 'VINTAGE WASHED DENIM JACKET', price: 99000, img: 'assets/products/denim-jacket.jpg' }
        ],
        mixMatch: ['ESTJ', 'ISFP', 'ISTP']
    },
    ESTP: {
        code: 'ESTP',
        name: 'THE DYNAMO',
        group: 'explorers',
        mood: 'Bold Street',
        examples: '오버핏 레더 자켓, 볼드 그래픽, 스포티 룩',
        fashionImg: 'assets/types/estp.jpg',
        color: '#b91c1c',
        swatch: '#991b1b',
        keywords: ['BOLD', 'LEATHER', 'SPORTY'],
        desc: '스포티 레더 자켓과 임팩트 있는 볼드 그래픽으로 주도하는 스트리트 에너지.',
        recommendedItems: [
            { name: 'OVERSIZED LEATHER RACER JACKET', price: 169000, img: 'assets/products/racer-jacket.jpg' }
        ],
        mixMatch: ['ISFJ', 'ESFP', 'ESTP']
    },
    ESFP: {
        code: 'ESFP',
        name: 'THE ENTERTAINER',
        group: 'explorers',
        mood: 'Trend Pop',
        examples: '부드러운 컬러 카디건, 오버셔츠, 기본 데님',
        fashionImg: 'assets/types/esfp-women-casual.jpg',
        color: '#c026d3',
        swatch: '#a21caf',
        keywords: ['COLOR', 'CASUAL', 'DAILY'],
        desc: '부드러운 컬러 포인트와 베이식 데님, 편안한 스니커즈로 만드는 산뜻한 일상 스타일.',
        recommendedItems: [
            { name: 'POPLIN BUTTON SHIRT', price: 59000, img: 'assets/products/shirt.jpg' }
        ],
        mixMatch: ['ISTJ', 'ESTP', 'ENFP']
    }
};

// 2. Products Database
const PRODUCTS_CATALOG = [
    {
        id: 'prod-1',
        name: 'unusual ago OVERSIZED BLAZER',
        category: 'OUTER',
        badge: 'BEST',
        price: 129000,
        img: 'assets/products/blazer.jpg',
        mbtiMatch: { INTJ: 98, ENTJ: 94, ISTP: 87, ESTJ: 82 },
        whyMbti: 'Clean silhouette. No unnecessary details. Quiet but powerful.',
        styleWith: ['STRUCTURED SLACKS', 'CYBER MATRIX GLASSES'],
        moods: ['MINIMAL', 'TECH', 'STREET']
    },
    {
        id: 'prod-2',
        name: 'Y2K PEACH POP BABY TEE',
        category: 'TOP',
        badge: 'NEW',
        price: 49000,
        img: 'assets/products/baby-tee.jpg',
        mbtiMatch: { ENFP: 99, ESFP: 95, ENTP: 91, INFP: 85 },
        whyMbti: 'Vibrant pink accents. High energy expression. Pure Y2K freedom.',
        styleWith: ['FLARE DENIM PANTS', 'SILVER CYBER BAG'],
        moods: ['Y2K', 'ROMANTIC', 'SPORTY']
    },
    {
        id: 'prod-3',
        name: 'HEAVY DUTY UTILITY CARGO PANTS',
        category: 'BOTTOM',
        badge: 'BEST',
        price: 89000,
        img: 'assets/products/cargo.jpg',
        mbtiMatch: { ISTP: 97, INTP: 92, ESTP: 88, ISFP: 84 },
        whyMbti: 'Tactical cargo pockets. Unrestricted mobility for urban explorers.',
        styleWith: ['CYBERNETIC GRAPHIC TEE', 'WORK BOOTS'],
        moods: ['STREET', 'TECH', 'CASUAL']
    },
    {
        id: 'prod-4',
        name: 'CROCHET DREAMER CARDIGAN',
        category: 'TOP',
        badge: 'NEW',
        price: 79000,
        img: 'assets/products/crochet.jpg',
        mbtiMatch: { INFP: 98, INFJ: 93, ISFJ: 89, ENFP: 86 },
        whyMbti: 'Soft texture layers. Warm retro nostalgia for poetic souls.',
        styleWith: ['PASTEL CHIFFON SKIRT'],
        moods: ['VINTAGE', 'ROMANTIC', 'CASUAL']
    },
    {
        id: 'prod-5',
        name: 'CYBER MATRIX GLASSES',
        category: 'ACC',
        badge: 'BEST',
        price: 35000,
        img: 'assets/products/glasses.jpg',
        mbtiMatch: { ENTP: 96, INTJ: 95, ESTP: 91, INTP: 89 },
        whyMbti: 'Futuristic shield frame. Instant cyberpunk statement.',
        styleWith: ['POWER SHOULDER JACKET'],
        moods: ['Y2K', 'TECH', 'STREET']
    }
];

// App State
let currentQuizMbti = 'INFJ';
let currentFashionStyle = 'women';
function fashionFor(code) { return FASHION_STYLES[code][currentFashionStyle]; }
let quizTraits = [1, 0, 0, 1];
function readSavedCart() {
    try {
        const saved = JSON.parse(localStorage.getItem('type16_cart') || '[]');
        return Array.isArray(saved) ? saved.map(item => PRODUCTS_CATALOG.find(p => p.id === item?.id)).filter(Boolean) : [];
    } catch { return []; }
}
function saveCart() {
    try { localStorage.setItem('type16_cart', JSON.stringify(cart)); } catch { /* Bag remains usable when storage is unavailable. */ }
}
let cart = readSavedCart();

// DOM Initialization
document.addEventListener('DOMContentLoaded', () => {

    initTypesGrid();
    document.querySelectorAll('[data-fashion-style]').forEach(button => button.addEventListener('click', () => {
        currentFashionStyle = button.dataset.fashionStyle;
        document.querySelectorAll('[data-fashion-style]').forEach(item => item.setAttribute('aria-pressed', String(item.dataset.fashionStyle === currentFashionStyle)));
        updateQuizResult();
        const group = document.querySelector('.filter-btn.active')?.dataset.group || 'all';
        renderTypeCards(Object.values(MBTI_MATRIX).filter(type => group === 'all' || type.group === group));
    }));
    updateQuizResult();
    initTypeMatchSelectors();
    initLookbookTrack();
    renderProducts(PRODUCTS_CATALOG);
    renderCommunityFeed();
    updateBadges();
});

// 02. Quiz Toggle Trait Handler
function toggleQuizTrait(index) {
    quizTraits[index] = quizTraits[index] === 0 ? 1 : 0;
    
    const handle = document.getElementById(`handle-${index}`);
    if (handle) handle.classList.toggle('active', quizTraits[index] === 1);

    const e_i = quizTraits[0] === 0 ? 'E' : 'I';
    const n_s = quizTraits[1] === 0 ? 'N' : 'S';
    const f_t = quizTraits[2] === 0 ? 'F' : 'T';
    const p_j = quizTraits[3] === 0 ? 'P' : 'J';

    currentQuizMbti = `${e_i}${n_s}${f_t}${p_j}`;
    updateQuizResult();
}

function updateQuizResult() {
    const data = MBTI_MATRIX[currentQuizMbti];
    if (!data) return;

    document.getElementById('quiz-result-code').innerText = data.code;
    document.getElementById('style-edit')?.choose?.(data.code);
    document.getElementById('quiz-result-title').innerText = `${data.name} (${data.mood})`;
    document.getElementById('quiz-result-img').src = fashionFor(data.code).image;
    document.getElementById('quiz-result-img').alt = `${data.code} ${currentFashionStyle === 'women' ? '여성' : '남성'} 스타일 전신 화보`;
    document.getElementById('quiz-result-desc').innerText = fashionFor(data.code).description;
    document.getElementById('quiz-explore-btn').innerText = `Explore ${data.code} Style Archive →`;
}

// 03. Render 16 Types Grid WITH FASHION EXAMPLE IMAGES
function initTypesGrid() {
    const grid = document.getElementById('types-grid');
    if (!grid) return;

    renderTypeCards(Object.values(MBTI_MATRIX));

    document.querySelectorAll('.filter-btn').forEach(btn => {
        btn.addEventListener('click', () => {
            document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const grp = btn.dataset.group;
            if (grp === 'all') {
                renderTypeCards(Object.values(MBTI_MATRIX));
            } else {
                const filtered = Object.values(MBTI_MATRIX).filter(m => m.group === grp);
                renderTypeCards(filtered);
            }
        });
    });
}

function renderTypeCards(types) {
    const grid = document.getElementById('types-grid');
    grid.innerHTML = types.map(type => `
        <div class="type-card-adv" role="button" tabindex="0" aria-label="${type.code} 스타일 아카이브 열기" onclick="openTypeArchive('${type.code}')" onkeydown="if(event.key==='Enter'||event.key===' '){event.preventDefault();this.click();}">
            <div class="type-card-label"><span>${type.code}</span><span class="type-color-dot" style="background:${type.swatch}" aria-hidden="true"></span></div>
            <div class="type-card-media">
                <img loading="lazy" decoding="async" src="${fashionFor(type.code).image}" width="768" height="1152" alt="${type.code} ${currentFashionStyle === 'women' ? '여성' : '남성'} 스타일 전신 화보" class="type-fashion-img">
            </div>
            <div class="type-card-info">
                <div class="type-mood-title">${type.name} (${type.mood})</div>
                <p class="type-desc-short">${fashionFor(type.code).description}</p>
                <div class="type-keywords-wrap">
                    ${type.keywords.map(k => `<span class="kw-pill">#${k}</span>`).join('')}
                </div>
            </div>
        </div>
    `).join('');
}

// Open MBTI Style Archive Modal WITH FASHION IMAGE & PRODUCT IMAGES
function setArchiveStyle(code, style) {
    const button = document.querySelector(`[data-fashion-style="${style}"]`);
    button.click();
    openTypeArchive(code);
    document.querySelector(`#archive-modal-body .fashion-style-tabs button[aria-pressed="true"]`).focus();
}
function openTypeArchive(code) {
    const data = MBTI_MATRIX[code] || MBTI_MATRIX['INTJ'];

    document.getElementById('modal-mbti-code').innerText = `${data.code} — ${data.name} ARCHIVE`;
    
    const body = document.getElementById('archive-modal-body');
    body.innerHTML = `
        <div class="fashion-style-tabs" role="group" aria-label="${data.code} 아카이브 스타일 선택">
            <button type="button" aria-pressed="${currentFashionStyle === 'women'}" onclick="setArchiveStyle('${data.code}','women')">여성 스타일</button>
            <button type="button" aria-pressed="${currentFashionStyle === 'men'}" onclick="setArchiveStyle('${data.code}','men')">남성 스타일</button>
        </div>
        <div class="modal-fashion-layout">
            <div class="modal-portrait-frame">
                <img loading="lazy" decoding="async" src="${fashionFor(data.code).image}" width="768" height="1152" alt="${data.code} ${currentFashionStyle === 'women' ? '여성' : '남성'} 스타일 전신 화보" class="archive-fashion-img">
            </div>
            <div>
                <style-cat data-type="${data.code}"></style-cat>
                <h3 style="font-family:var(--font-display); font-size:2.4rem; color:var(--adv-orange); line-height:1.1;">${data.mood}</h3>
                <p style="color:var(--text-secondary); font-size:1.05rem; margin-top:0.6rem;">${fashionFor(data.code).description}</p>
                <div style="margin-top:1rem; display:flex; gap:0.5rem; flex-wrap:wrap;">
                    ${data.keywords.map(k => `<span class="kw-pill">#${k}</span>`).join('')}
                </div>
            </div>
        </div>

        <div style="background:rgba(0,0,0,0.4); border:var(--border-dim); border-radius:12px; padding:1.5rem; margin-bottom:1.5rem;">
            <h4 style="font-family:var(--font-y2k); color:var(--adv-orange); margin-bottom:1rem;">RECOMMENDED PRODUCTS FOR ${data.code}</h4>
            <div class="archive-product-grid">
                ${data.recommendedItems.map(item => `
                    <div style="background:var(--adv-dark-gray); border:1px solid var(--border-dim); border-radius:8px; padding:0.8rem; text-align:center;">
                        <div class="modal-product-frame"><img loading="lazy" decoding="async" src="${item.img}" width="768" height="768" alt="${item.name} 상품 이미지"></div>
                        <h5 style="font-size:0.85rem; margin-bottom:0.3rem;">${item.name}</h5>
                        <span style="font-family:var(--font-y2k); color:var(--adv-orange); font-size:0.85rem; font-weight:800;">₩${item.price.toLocaleString()}</span>
                    </div>
                `).join('')}
            </div>
        </div>

        <div style="background:rgba(255,173,6,0.1); border:1px solid var(--adv-orange); border-radius:12px; padding:1.5rem;">
            <h4 style="font-family:var(--font-y2k); color:var(--adv-orange); margin-bottom:0.5rem;">RECOMMENDED MIX & MATCH PAIRS</h4>
            <p style="font-size:0.95rem; color:var(--text-secondary);">${data.code}와 조화를 이루는 추천 조합: <strong>${data.mixMatch.join(', ')}</strong></p>
        </div>
    `;

    const outfitLink=document.createElement('button')
    outfitLink.className='btn btn-adv-orange btn-full'
    outfitLink.textContent=data.code+' 무신사 코디 보기 ↓'
    outfitLink.onclick=()=>{closeModal('archive-modal');const section=document.querySelector('#style-edit');section.choose(data.code);section.scrollIntoView()}
    body.append(outfitLink)
    document.getElementById('archive-modal').classList.remove('hidden');
}

// 05. Type Match Logic
function initTypeMatchSelectors() {
    const sel1 = document.getElementById('match-type-1');
    const sel2 = document.getElementById('match-type-2');
    if (!sel1 || !sel2) return;

    const codes = Object.keys(MBTI_MATRIX);
    sel1.innerHTML = codes.map(c => `<option value="${c}">${c} (${MBTI_MATRIX[c].mood})</option>`).join('');
    sel2.innerHTML = codes.map(c => `<option value="${c}">${c} (${MBTI_MATRIX[c].mood})</option>`).join('');

    sel1.value = 'INTJ';
    sel2.value = 'ENFP';
    calculateTypeMatch();
}

function calculateTypeMatch() {
    const code1 = document.getElementById('match-type-1').value;
    const code2 = document.getElementById('match-type-2').value;
    
    const d1 = MBTI_MATRIX[code1];
    const d2 = MBTI_MATRIX[code2];

    const isDirectMatch = d1.mixMatch.includes(code2) || d2.mixMatch.includes(code1);
    const score = isDirectMatch ? 98 : 88;

    document.getElementById('match-score').innerText = `${score}%`;
    document.getElementById('match-combo-title').innerText = `${code1} (${d1.mood}) × ${code2} (${d2.mood})`;
    document.getElementById('match-combo-desc').innerText = `${d1.code}의 ${d1.examples}와 ${d2.code}의 ${d2.examples}가 만나 연출하는 unusual ago 시너지 룩!`;
}

function shareMatchResult() { alert('TYPE MATCH 결과가 복사되었습니다! SNS 공유 가능합니다.'); }
function openShopWithMatch() { document.getElementById('shop').scrollIntoView({ behavior: 'smooth' }); }

// 06. Shop by Mood
function selectMoodFilter(mood) {
    document.querySelectorAll('.mood-pill').forEach(btn => {
        btn.classList.toggle('active', btn.innerText.includes(mood));
    });

    if (mood === 'ALL') {
        renderProducts(PRODUCTS_CATALOG);
        document.getElementById('mapped-mbtis').innerText = 'ALL 16 MBTI TYPES';
        return;
    }

    const filtered = PRODUCTS_CATALOG.filter(p => p.moods.includes(mood));
    renderProducts(filtered);

    const mappedMbtis = Object.values(MBTI_MATRIX)
        .filter(m => m.keywords.some(k => k.includes(mood)))
        .map(m => m.code);

    document.getElementById('mapped-mbtis').innerText = mappedMbtis.length ? mappedMbtis.join(', ') : 'INTJ, ENFP, ISTP...';
}

// 07. Type Lookbook Track
function initLookbookTrack() {
    const track = document.getElementById('lookbook-track');
    if (!track) return;

    const items = [
        { mbti: 'ENTP', title: 'NAVY DAILY', img: 'assets/types/entp-men-casual.jpg', desc: '네이비 재킷 & 스트레이트 데님' },
        { mbti: 'INTJ', title: 'DARK MINIMAL TECH', img: 'assets/lookbook_darktech.jpg', desc: '구조적 파워 블레이저 & 사이버 글래스' },
        { mbti: 'INFP', title: 'SOFT NOISE', img: 'assets/editorial-soft.jpg', desc: '아이보리 크로셰 & 파스텔 롱스커트' },
        { mbti: 'ENFP', title: 'SEOUL AFTER HOURS', img: 'assets/editorial-rooftop.jpg', desc: '서로 다른 취향이 만나는 서울의 오후' },
        { mbti: 'ISTP', title: 'TACTICAL CARGO UTILITY', img: 'assets/editorial-orange.jpg', desc: '유틸리티 베스트 & 청키 바머' }
    ];

    track.innerHTML = items.map(look => `
        <div class="lookbook-card">
            <img loading="lazy" decoding="async" src="${look.img}" class="lookbook-card-img" alt="${look.title}">
            <div class="lookbook-overlay">
                <span class="lookbook-mbti-tag">${look.mbti} OUTFIT</span>
                <div class="lookbook-info">
                    <h4>${look.title}</h4>
                    <p>${look.desc}</p>
                    <button class="btn btn-adv-orange btn-full" onclick="openTypeArchive('${look.mbti}')">
                        EXPLORE THIS TYPE <i class="fa-solid fa-arrow-right"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// 08. Render Products Catalog WITH PRODUCT IMAGES
function filterShopCategory(cat) {
    document.querySelectorAll('.shop-tab').forEach(t => {
        const selected = t.dataset.category === cat;
        t.classList.toggle('active', selected);
        t.setAttribute('aria-pressed', String(selected));
    });

    if (cat === 'ALL') {
        renderProducts(PRODUCTS_CATALOG);
    } else {
        const filtered = PRODUCTS_CATALOG.filter(p => p.category === cat || p.badge === cat);
        renderProducts(filtered);
    }
}

function filterShopByMbti(mbtiCode) {
    document.getElementById('shop').scrollIntoView({ behavior: 'smooth' });
    const filtered = PRODUCTS_CATALOG.filter(p => p.mbtiMatch[mbtiCode] && p.mbtiMatch[mbtiCode] > 80);
    renderProducts(filtered);
}

function renderProducts(items) {
    const grid = document.getElementById('product-grid');
    if (!grid) return;

    grid.innerHTML = items.map(p => `
        <div class="product-card-adv">
            <div class="product-thumb">
                <img loading="lazy" decoding="async" src="${p.img}" class="product-img" alt="${p.name}">
                <span class="mbti-match-tag">INTJ 98% MATCH</span>
            </div>
            <div class="product-details">
                <h4 class="product-name">${p.name}</h4>
                <div class="product-price">₩${p.price.toLocaleString()}</div>
                <div class="product-actions">
                    <button class="btn btn-adv-orange btn-full" onclick="openProductModal('${p.id}')">
                        VIEW MBTI SPEC <i class="fa-solid fa-sliders"></i>
                    </button>
                </div>
            </div>
        </div>
    `).join('');
}

// Open Product Spec Detail Modal
function openProductModal(prodId) {
    const p = PRODUCTS_CATALOG.find(item => item.id === prodId) || PRODUCTS_CATALOG[0];
    
    document.getElementById('prod-modal-title').innerText = p.name;
    const body = document.getElementById('product-modal-body');
    
    body.innerHTML = `
        <div class="modal-fashion-layout">
            <div class="modal-product-frame">
                <img loading="lazy" decoding="async" src="${p.img}" width="768" height="768" alt="${p.name}">
            </div>
            <div>
                <h3 style="font-family:var(--font-display); font-size:2rem; margin-bottom:0.4rem;">${p.name}</h3>
                <div style="font-family:var(--font-y2k); font-size:1.6rem; color:var(--adv-orange); font-weight:800; margin-bottom:1.2rem;">₩${p.price.toLocaleString()}</div>

                <div style="margin-bottom:1.5rem;">
                    <h4 style="font-family:var(--font-y2k); color:var(--adv-orange); font-size:0.85rem; margin-bottom:0.6rem;">TYPE MATCH ACCURACY</h4>
                    ${Object.entries(p.mbtiMatch).map(([mbti, score]) => `
                        <div style="margin-bottom:0.4rem;">
                            <div style="display:flex; justify-content:space-between; font-size:0.8rem; font-family:var(--font-y2k);">
                                <span>${mbti}</span>
                                <strong>${score}%</strong>
                            </div>
                            <div style="height:6px; background:rgba(255,255,255,0.1); border-radius:3px; overflow:hidden;">
                                <div style="width:${score}%; height:100%; background:var(--adv-orange);"></div>
                            </div>
                        </div>
                    `).join('')}
                </div>

                <button class="btn btn-adv-orange btn-full" onclick="addToCart('${p.id}')">
                    ADD TO BAG (₩${p.price.toLocaleString()}) <i class="fa-solid fa-bag-shopping"></i>
                </button>
            </div>
        </div>
    `;

    document.getElementById('product-modal').classList.remove('hidden');
}

// 09. Community Feed
function renderCommunityFeed() {
    const grid = document.getElementById('community-grid');
    if (!grid) return;

    const feeds = [
        { user: '@cyber_infp', tag: '#INFP #UNUSUALAGO', img: 'assets/editorial-soft.jpg' },
        { user: '@matrix_intj', tag: '#INTJ #OOTD', img: 'assets/mbti_analyst.jpg' },
        { user: '@y2k_enfp', tag: '#ENFP #COLORPOP', img: 'assets/editorial-cobalt.jpg' },
        { user: '@street_istp', tag: '#ISTP #CARGO', img: 'assets/editorial-orange.jpg' }
    ];

    grid.innerHTML = feeds.map(f => `
        <div class="comm-card">
            <img loading="lazy" decoding="async" src="${f.img}" class="comm-img" alt="${f.user}">
            <div class="comm-body">
                <div class="comm-user">${f.user}</div>
                <div class="comm-tag">${f.tag}</div>
            </div>
        </div>
    `).join('');
}

function openUploadModal() { alert('OOTD 이미지 선택창이 열렸습니다!'); }

// Drawer & Cart Management
function toggleDrawer(type = 'cart') {
    const drawer = document.getElementById('side-drawer');
    if (!drawer) return;

    drawer.classList.toggle('hidden');
    if (!drawer.classList.contains('hidden')) {
        renderDrawerItems();
    }
}

function addToCart(prodId) {
    const item = PRODUCTS_CATALOG.find(p => p.id === prodId) || PRODUCTS_CATALOG[0];
    cart.push(item);
    saveCart();
    updateBadges();
    closeModal('product-modal');
    toggleDrawer('cart');
}

function renderDrawerItems() {
    const container = document.getElementById('drawer-items');
    if (!container) return;

    if (cart.length === 0) {
        container.innerHTML = `<p style="text-align:center; padding:3rem; color:#aaa;">장바구니가 비어 있습니다.</p>`;
        document.getElementById('drawer-total-price').innerText = '₩0';
        return;
    }

    let total = 0;
    container.innerHTML = cart.map((item, idx) => {
        total += item.price;
        return `
            <div style="display:flex; gap:1rem; align-items:center; background:var(--adv-dark-gray); border:var(--border-dim); padding:0.8rem; border-radius:8px; margin-bottom:0.8rem;">
                <img loading="lazy" decoding="async" src="${item.img}" style="width:50px; height:50px; object-fit:cover; border-radius:6px;">
                <div style="flex-grow:1;">
                    <h5 style="font-size:0.9rem;">${item.name}</h5>
                    <span style="font-family:var(--font-y2k); color:var(--adv-orange); font-size:0.85rem;">₩${item.price.toLocaleString()}</span>
                </div>
                <button onclick="removeFromCart(${idx})" style="background:none; border:none; color:#aaa; cursor:pointer;"><i class="fa-solid fa-xmark"></i></button>
            </div>
        `;
    }).join('');

    document.getElementById('drawer-total-price').innerText = `₩${total.toLocaleString()}`;
}

function removeFromCart(idx) {
    cart.splice(idx, 1);
    saveCart();
    updateBadges();
    renderDrawerItems();
}

function updateBadges() { document.getElementById('cart-count').innerText = cart.length; }
function closeModal(id) { const el = document.getElementById(id); if (el) el.classList.add('hidden'); }
function checkoutAlert() { alert('주문결제 페이지로 이동합니다.'); }
