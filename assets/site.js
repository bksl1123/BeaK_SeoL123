
const $ = (s) => document.querySelector(s);
const data = window.SITE_DATA || {owner:{}, characters:[], prompts:[]};

document.querySelectorAll('[data-owner="name"]').forEach(el => {
  el.textContent = data.owner.name || "BEAK SEOL";
});

const mascotName = $('#mascotName');
const mascotDescription = $('#mascotDescription');
const mascotImage = $('#mascotImage');

if (mascotName && data.owner.dogName) mascotName.textContent = data.owner.dogName;
if (mascotDescription && data.owner.dogDescription) mascotDescription.textContent = data.owner.dogDescription;

if (mascotImage && data.owner.dogImage) {
  mascotImage.style.backgroundImage = `url("${data.owner.dogImage}")`;
  mascotImage.style.backgroundSize = 'cover';
  mascotImage.style.backgroundPosition = 'center';
  const hint = $('#mascotImageHint');
  if (hint) hint.style.display = 'none';
}

// Profile details and friend links
const profileTitle = $('#profileTitle');
const profileIntro = $('#profileIntro');
const profileLikes = $('#profileLikes');
const profileDislikes = $('#profileDislikes');

if (profileTitle) profileTitle.textContent = data.owner.introTitle || '안녕하세요, 백설입니다.';
if (profileIntro) profileIntro.textContent = data.owner.intro || '';
if (profileLikes) profileLikes.textContent = (data.owner.likes || []).join(' · ');
if (profileDislikes) profileDislikes.textContent = (data.owner.dislikes || []).join(' · ');

const friendsRoot = $('#friendsList');

if (friendsRoot) {
  const friends = data.friends || [];

  friendsRoot.innerHTML = friends.map((f, i) => `
    <a class="friend-card" href="${escapeHTML(f.url || '#')}" ${f.url ? 'target="_blank" rel="noopener"' : ''}>
      <span class="friend-number">FRIEND / ${String(i + 1).padStart(2, '0')}</span>
      <div class="friend-photo">
        ${f.image
          ? `<img src="${escapeHTML(f.image)}" alt="">`
          : `<span>PHOTO<br>GOES HERE</span><b>♡</b>`}
      </div>
      <h3>${escapeHTML(f.name || '친구 이름')}</h3>
      <p>${escapeHTML(f.note || '')}</p>
      <span class="friend-arrow">↗</span>
    </a>
  `).join('') || '<p class="no-results">아직 등록된 친구가 없습니다.</p>';
}

const pairsRoot = $('#pairList');

if (pairsRoot) {
  const pairs = data.pairs || [];

  pairsRoot.innerHTML = pairs.map((pair, i) => `
    <article class="pair-entry">
      <div class="pair-entry-top">
        <span>PAIR / ${String(i + 1).padStart(2, '0')}</span>
        <span>TOGETHER ARCHIVE</span>
      </div>
      <div class="pair-entry-photo">
        ${pair.image
          ? `<img src="${escapeHTML(pair.image)}" alt="${escapeHTML(pair.names || '페어 캐릭터 이미지')}">`
          : `<span>PAIR IMAGE<br>ADD YOUR PHOTO HERE</span>`}
      </div>
      <div class="pair-entry-names">${escapeHTML(pair.names || '이름 X 이름')}</div>
    </article>
  `).join('') || '<p class="no-results">아직 등록된 페어가 없습니다.</p>';
}

document.querySelectorAll('[data-social="x"]').forEach(a => {
  a.href = data.owner.xUrl || "#";
});

document.querySelectorAll('[data-social="spin"]').forEach(a => {
  a.href = data.owner.spinUrl || "#";
});

document.querySelectorAll('[data-event]').forEach(el => {
  el.innerHTML = (data.owner.event || "").replace(/\n/g, "<br>");
});

const navToggle = $('.nav-toggle');
const nav = $('.nav');

if (navToggle && nav) {
  navToggle.addEventListener('click', () => nav.classList.toggle('open'));
}

const banner = $('.banner-image');

if (banner && data.owner.bannerImage) {
  banner.style.backgroundImage = `linear-gradient(90deg,rgba(0,0,0,.05),rgba(0,0,0,.08)),url("${data.owner.bannerImage}")`;
  banner.classList.add('has-image');
}

const audio = $('#bgm');
const audioBtn = $('#audioToggle');
const audioStatus = $('#audioStatus');

if (audio && data.owner.bgm) {
  audio.src = data.owner.bgm;

  if (audioBtn) {
    audioBtn.addEventListener('click', async () => {
      if (audio.paused) {
        try {
          await audio.play();
          audioBtn.textContent = 'Ⅱ';
          audioStatus.textContent = 'NOW PLAYING';
        } catch (e) {
          audioStatus.textContent = 'TAP AGAIN TO PLAY';
        }
      } else {
        audio.pause();
        audioBtn.textContent = '▶';
        audioStatus.textContent = 'PAUSED';
      }
    });
  }
} else if (audioBtn) {
  audioBtn.addEventListener('click', () => {
    audioStatus.textContent = 'ADD YOUR AUDIO FILE IN assets/data.js';
  });
}

function escapeHTML(s = '') {
  return String(s).replace(/[&<>"']/g, c => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[c]));
}

function renderCharacters() {
  const root = $('#characterList');
  if (!root) return;

  const count = $('#characterCount');
  let filter = 'all';
  const search = $('#characterSearch');

  function draw() {
    const term = (search?.value || '').toLowerCase();

    const list = (data.characters || []).filter(c =>
      (filter === 'all' || c.gender === filter) &&
      [c.name, c.type, c.prompt, ...(c.tags || [])].join(' ').toLowerCase().includes(term)
    );

    if (count) count.textContent = `${list.length} / ${data.characters.length} CHARACTERS`;

    root.innerHTML = list.map((c, i) => `
      <article class="character-entry">
        <div class="character-thumb ${c.species || 'other'}">
          ${c.image
            ? `<img src="${escapeHTML(c.image)}" alt="${escapeHTML(c.name || '캐릭터 이미지')}" onerror="this.style.display='none';this.parentElement.classList.add('image-error');">`
            : `<span>IMAGE<br>PLACEHOLDER</span><b>✳</b>`}
        </div>

        <div class="character-info">
          <span class="entry-type">${escapeHTML(c.type || 'CHARACTER')}</span>
          <h2>${escapeHTML(c.name)}</h2>
          <div class="entry-tags">
            ${(c.tags || []).map(t => `<span>#${escapeHTML(t)}</span>`).join('')}
          </div>
          <div class="character-prompt-label">APPEARANCE PROMPT</div>
          <pre class="character-prompt">${escapeHTML(c.prompt || '외형 프롬프트를 아직 등록하지 않았습니다.')}</pre>
          <button class="copy-btn character-copy" data-character-copy="${i}" ${c.prompt ? '' : 'disabled'}>
            COPY APPEARANCE ↗
          </button>
        </div>
      </article>
    `).join('') || '<p class="no-results">검색 결과가 없습니다.</p>';

    root.querySelectorAll('[data-character-copy]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const item = list[Number(btn.dataset.characterCopy)];

        try {
          await navigator.clipboard.writeText(item.prompt || '');
          btn.textContent = 'COPIED ✓';
          setTimeout(() => btn.textContent = 'COPY APPEARANCE ↗', 1300);
        } catch (e) {
          const area = document.createElement('textarea');
          area.value = item.prompt || '';
          document.body.appendChild(area);
          area.select();
          const ok = document.execCommand('copy');
          area.remove();
          btn.textContent = ok ? 'COPIED ✓' : 'COPY FAILED';
          setTimeout(() => btn.textContent = 'COPY APPEARANCE ↗', 1300);
        }
      });
    });
  }

  if (search) search.addEventListener('input', draw);

  const filters = $('#characterFilters');

  if (filters) {
    filters.addEventListener('click', e => {
      const b = e.target.closest('button[data-filter]');
      if (!b) return;

      filter = b.dataset.filter;

      filters.querySelectorAll('button').forEach(x => {
        x.classList.toggle('active', x === b);
      });

      draw();
    });
  }

  draw();
}

function renderPrompts() {
  const root = $('#promptList');
  if (!root) return;

  const count = $('#promptCount');
  let filter = 'all';
  const search = $('#promptSearch');

  function draw() {
    const term = (search?.value || '').toLowerCase();

    const list = (data.prompts || []).filter(p =>
      (filter === 'all' ||
        (filter === 'outfit'
          ? p.category === 'outfit'
          : p.category !== 'outfit')) &&
      [p.title, p.description, p.text, ...(p.tags || [])]
        .join(' ')
        .toLowerCase()
        .includes(term)
    );

    if (count) count.textContent = `${list.length} / ${data.prompts.length} PROMPTS`;

    root.innerHTML = list.map((p, i) => `
      <article class="prompt-entry">
        <div class="prompt-entry-top">
          <span class="category-tag ${escapeHTML(p.category || 'prompt')}">
            ${escapeHTML((p.category || 'prompt').toUpperCase())}
          </span>
          <span>NO. ${String(i + 1).padStart(3, '0')}</span>
        </div>

        <div class="prompt-preview">
          ${p.image
            ? `<img src="${escapeHTML(p.image)}" alt="${escapeHTML(p.title || '프롬프트 이미지')}">`
            : `<span class="prompt-image-placeholder">✳<small>IMAGE</small></span>`}
        </div>

        <h2>${escapeHTML(p.title || '이름 없는 프롬프트')}</h2>

        ${p.description
          ? `<p class="prompt-description">${escapeHTML(p.description)}</p>`
          : ''}

        <pre>${escapeHTML(p.text || '')}</pre>

        <div class="prompt-entry-bottom">
          <div class="entry-tags">
            ${(p.tags || []).map(t => `<span>#${escapeHTML(t)}</span>`).join('')}
          </div>
          <button class="copy-btn" data-copy="${i}">COPY ↗</button>
        </div>
      </article>
    `).join('') || '<p class="no-results">검색 결과가 없습니다.</p>';

    root.querySelectorAll('[data-copy]').forEach(btn => {
      btn.addEventListener('click', async () => {
        const item = list[Number(btn.dataset.copy)];

        try {
          await navigator.clipboard.writeText(item.text || '');
          btn.textContent = 'COPIED ✓';
          setTimeout(() => btn.textContent = 'COPY ↗', 1300);
        } catch (e) {
          btn.textContent = 'COPY FAILED';
          setTimeout(() => btn.textContent = 'COPY ↗', 1300);
        }
      });
    });
  }

  if (search) search.addEventListener('input', draw);

  const filters = $('#promptFilters');

  if (filters) {
    filters.addEventListener('click', e => {
      const b = e.target.closest('button[data-filter]');
      if (!b) return;

      filter = b.dataset.filter;

      filters.querySelectorAll('button').forEach(x => {
        x.classList.toggle('active', x === b);
      });

      draw();
    });
  }

  draw();
}

renderCharacters();
renderPrompts();

const fortunes = Array.isArray(data.owner?.fortunes) && data.owner.fortunes.length
  ? data.owner.fortunes
  : ["오늘도 백설의 홈페이지에 와주셔서 감사합니다."];

const drawBtn = $('#drawFortune');
const result = $('#fortuneResult');

if (drawBtn && result) {
  drawBtn.addEventListener('click', () => {
    const line = fortunes[Math.floor(Math.random() * fortunes.length)];
    result.classList.remove('pop');
    void result.offsetWidth;
    result.innerHTML = `<span>✦</span><b>${escapeHTML(line)}</b><small>BAEK SEOL SAYS SO</small>`;
    result.classList.add('pop');
  });
}

// Soft snowfall cursor trail: desktop pointers only, subtle and motion-sensitive.
(() => {
  if (
    window.matchMedia('(pointer: coarse)').matches ||
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  ) return;

  let lastSpawn = 0;
  const symbols = ['❄', '✧', '✦', '·'];

  document.addEventListener('pointermove', event => {
    const now = performance.now();
    if (now - lastSpawn < 48) return;

    lastSpawn = now;

    const flake = document.createElement('span');
    flake.className = 'cursor-snowflake';
    flake.setAttribute('aria-hidden', 'true');
    flake.textContent = symbols[Math.floor(Math.random() * symbols.length)];

    const size = 8 + Math.random() * 9;
    flake.style.left = `${event.clientX + (Math.random() - .5) * 12}px`;
    flake.style.top = `${event.clientY + (Math.random() - .5) * 12}px`;
    flake.style.fontSize = `${size}px`;
    flake.style.setProperty('--snow-drift', `${(Math.random() - .5) * 34}px`);
    flake.style.setProperty('--snow-spin', `${(Math.random() - .5) * 100}deg`);

    document.body.appendChild(flake);
    flake.addEventListener('animationend', () => flake.remove(), { once: true });
  }, { passive: true });
})();

