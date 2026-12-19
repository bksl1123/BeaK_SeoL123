
(() => {
  'use strict';

  const data = window.SITE_DATA || {
    owner: {},
    characters: [],
    friends: [],
    pairs: [],
    prompts: []
  };

  const $ = (selector, root = document) => root.querySelector(selector);

  const escapeHTML = (value = '') =>
    String(value).replace(/[&<>"']/g, ch => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[ch]));

  const imagePath = value => value ? encodeURI(value) : '';

  // Owner profile and social links.
  $('#profileTitle').textContent = data.owner?.introTitle || '안녕하세요, 백설입니다.';
  $('#profileIntro').textContent = data.owner?.intro || '';
  $('#ownerName').textContent = data.owner?.name || 'BEAK SEOL';
  $('#ownerLikes').textContent = (data.owner?.likes || []).join(' · ') || '—';
  $('#ownerDislikes').textContent = (data.owner?.dislikes || []).join(' · ') || '—';

  // Profile image.
  const profileImage = $('#profileImage');

  if (profileImage && data.owner?.profileImage) {
    profileImage.src = imagePath(data.owner.profileImage);
    profileImage.style.display = 'block';
  }

  // One-word transparent image.
  const introImage = $('#introImage');

  if (introImage && data.owner?.introImage) {
    introImage.src = imagePath(data.owner.introImage);
    introImage.style.display = 'block';
  }

  // Main banner image.
  // The image path is read directly from data.js.
  const heroBanner = $('#heroBannerImage');

  if (heroBanner && data.owner?.bannerImage) {
    heroBanner.src = imagePath(data.owner.bannerImage);
    heroBanner.style.display = 'block';

    heroBanner.addEventListener('error', () => {
      console.error('배너 이미지를 불러오지 못했습니다:', data.owner.bannerImage);
      heroBanner.style.display = 'none';
    });
  }

  const xLink = $('#xLink');
  const spinLink = $('#spinLink');

  if (xLink) {
    xLink.href = data.owner?.xUrl || '#';

    if (!data.owner?.xUrl) {
      xLink.addEventListener('click', event => event.preventDefault());
    }
  }

  if (spinLink) {
    spinLink.href = data.owner?.spinUrl || '#';

    if (!data.owner?.spinUrl) {
      spinLink.addEventListener('click', event => event.preventDefault());
    }
  }

  // Mobile navigation.
  const menuToggle = $('.menu-toggle');
  const nav = $('.main-nav');

  if (menuToggle && nav) {
    menuToggle.addEventListener('click', () => {
      const open = nav.classList.toggle('open');

      menuToggle.setAttribute('aria-expanded', String(open));
      menuToggle.textContent = open ? '×' : '☰';
    });

    nav.querySelectorAll('a').forEach(link => {
      link.addEventListener('click', () => {
        nav.classList.remove('open');
        menuToggle.setAttribute('aria-expanded', 'false');
        menuToggle.textContent = '☰';
      });
    });
  }

  // Clipboard helper.
  async function copyText(value) {
    if (!value) throw new Error('empty');

    if (navigator.clipboard && window.isSecureContext) {
      return navigator.clipboard.writeText(value);
    }

    const field = document.createElement('textarea');

    field.value = value;
    field.style.position = 'fixed';
    field.style.opacity = '0';

    document.body.appendChild(field);
    field.select();

    const ok = document.execCommand('copy');

    field.remove();

    if (!ok) throw new Error('copy failed');
  }

  // Character archive.
  const characterRoot = $('#characterList');
  const characterSearch = $('#characterSearch');
  const characterCount = $('#characterCount');

  let characterFilter = 'all';

  function renderCharacters() {
    if (!characterRoot || !characterSearch || !characterCount) return;

    const term = (characterSearch.value || '').trim().toLocaleLowerCase();

    const list = (data.characters || [])
      .filter(c => !/^캐릭터 이름\s*\d*$/i.test(c.name || ''))
      .filter(c =>
        (characterFilter === 'all' || c.gender === characterFilter) &&
        [c.name, c.type, ...(c.tags || [])]
          .join(' ')
          .toLocaleLowerCase()
          .includes(term)
      );

    characterCount.textContent =
      `${list.length} / ${(data.characters || []).length} CHARACTERS`;

    characterRoot.innerHTML = list.map((c, index) => `
      <article class="character-card">
        <div class="character-photo">
          ${c.image ? `
            <img
              src="${escapeHTML(imagePath(c.image))}"
              alt="${escapeHTML(c.name || '캐릭터 이미지')}"
              loading="lazy"
              onerror="this.remove()"
            >
          ` : ''}
        </div>

        <div class="character-info">
          <span class="character-type">${escapeHTML(c.type || 'CHARACTER')}</span>
          <h3>${escapeHTML(c.name || '이름 미정')}</h3>

          <div class="tags">
            ${(c.tags || []).map(tag => `<span>#${escapeHTML(tag)}</span>`).join('')}
          </div>

          <button
            class="copy-button"
            type="button"
            data-character-index="${index}"
            ${c.prompt ? '' : 'disabled'}
          >
            ${c.prompt ? 'COPY APPEARANCE ↗' : 'PROMPT NOT ADDED'}
          </button>
        </div>
      </article>
    `).join('') || '<p class="no-results">검색 결과가 없습니다.</p>';

    characterRoot.querySelectorAll('[data-character-index]').forEach(button => {
      button.addEventListener('click', async () => {
        const item = list[Number(button.dataset.characterIndex)];

        try {
          await copyText(item.prompt);
          button.textContent = 'COPIED ✓';
        } catch {
          button.textContent = 'COPY FAILED';
        }

        setTimeout(() => {
          button.textContent = 'COPY APPEARANCE ↗';
        }, 1400);
      });
    });
  }

  if (characterSearch) {
    characterSearch.addEventListener('input', renderCharacters);
  }

  const characterFilters = $('#characterFilters');

  if (characterFilters) {
    characterFilters.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');

      if (!button) return;

      characterFilter = button.dataset.filter;

      characterFilters.querySelectorAll('button').forEach(el => {
        el.classList.toggle('active', el === button);
      });

      renderCharacters();
    });
  }

  renderCharacters();

  // Friends and pairs.
  const friendsRoot = $('#friendsList');

  const friends = (data.friends || []).filter(friend =>
    !/^친구 이름\s*0?\d*$/i.test(friend.name || '')
  );

  if (friendsRoot) {
    friendsRoot.innerHTML = friends.map((friend, index) => `
      <a
        class="friend-card"
        href="${escapeHTML(friend.url || '#')}"
        ${friend.url ? 'target="_blank" rel="noopener noreferrer"' : ''}
      >
        <div class="friend-photo">
          ${friend.image ? `
            <img
              src="${escapeHTML(imagePath(friend.image))}"
              alt="${escapeHTML(friend.name || '친구 이미지')}"
              loading="lazy"
              onerror="this.remove()"
            >
          ` : '❄'}
        </div>

        <div class="friend-info">
          <small>FRIEND / ${String(index + 1).padStart(2, '0')}</small>
          <h3>${escapeHTML(friend.name || '친구 이름')}</h3>
          <p>${escapeHTML(friend.note || '')}</p>
        </div>

        <span class="friend-arrow">↗</span>
      </a>
    `).join('') || '<div class="empty-state">아직 등록된 친구가 없습니다.</div>';
  }

  const pairRoot = $('#pairList');

  if (pairRoot) {
    pairRoot.innerHTML = (data.pairs || [])
      .filter(pair =>
        !/^이름 X 이름$/i.test(pair.names || '') &&
        pair.image !== 'assets/images/pair.jpg'
      )
      .map(pair => `
        <article class="pair-card">
          <div class="pair-image">
            ${pair.image ? `
              <img
                src="${escapeHTML(imagePath(pair.image))}"
                alt="${escapeHTML(pair.names || '페어 이미지')}"
                loading="lazy"
                onerror="this.remove()"
              >
            ` : '❄'}
          </div>

          <div class="pair-name">${escapeHTML(pair.names || '이름 X 이름')}</div>
        </article>
      `).join('') || '<div class="empty-state">아직 등록된 페어가 없습니다.</div>';
  }

  // Prompt archive and detail modal.
  const promptRoot = $('#promptList');
  const promptSearch = $('#promptSearch');

  let promptFilter = 'all';
  let activePrompt = null;

  const modal = $('#promptModal');
  const modalTitle = $('#modalTitle');
  const modalCategory = $('#modalCategory');
  const modalImage = $('#modalMainImage');
  const modalGallery = $('#modalGallery');
  const modalDescription = $('#modalDescription');
  const copyPromptButton = $('#copyPrompt');
  const copyStatus = $('#modalCopyStatus');

  function renderPrompts() {
    if (!promptRoot || !promptSearch) return;

    const term = (promptSearch.value || '').trim().toLocaleLowerCase();

    const list = (data.prompts || [])
      .filter(p => p.title !== '프롬프트 이름')
      .filter(p =>
        (
          promptFilter === 'all' ||
          (
            promptFilter === 'outfit'
              ? p.category === 'outfit'
              : p.category !== 'outfit'
          )
        ) &&
        [p.title, p.description, ...(p.tags || [])]
          .join(' ')
          .toLocaleLowerCase()
          .includes(term)
      );

    promptRoot.innerHTML = list.map((p, index) => `
      <a
        class="prompt-card"
        href="prompt.html?id=${encodeURIComponent(
          p.id || `prompt-${String((data.prompts || []).indexOf(p) + 1).padStart(3, '0')}`
        )}"
        aria-label="${escapeHTML(p.title || '프롬프트 상세 보기')}"
      >
        <div class="prompt-image">
          ${p.image ? `
            <img
              src="${escapeHTML(imagePath(p.image))}"
              alt="${escapeHTML(p.title || '프롬프트 이미지')}"
              loading="lazy"
              onerror="this.remove()"
            >
          ` : ''}
        </div>

        <div class="prompt-meta">
          <span>${escapeHTML((p.category || 'prompt').toUpperCase())}</span>
          <span>NO. ${String(index + 1).padStart(3, '0')}</span>
        </div>

        <h3>${escapeHTML(p.title || '이름 없는 프롬프트')}</h3>

        <p>${escapeHTML((p.tags || []).map(t => `#${t}`).join('  '))}</p>
      </a>
    `).join('') || '<p class="no-results">검색 결과가 없습니다.</p>';
  }

  function openPrompt(item) {
    if (!modal) return;

    activePrompt = item;

    modalTitle.textContent = item.title || '이름 없는 프롬프트';
    modalCategory.textContent =
      `${(item.category || 'prompt').toUpperCase()} / PROMPT DETAIL`;

    modalImage.innerHTML = item.image
      ? `<img src="${escapeHTML(imagePath(item.image))}" alt="${escapeHTML(item.title || '프롬프트 이미지')}">`
      : '<div class="empty-state">이미지가 등록되지 않았습니다.</div>';

    modalGallery.innerHTML = '';

    (item.gallery || []).forEach((src, index) => {
      const image = document.createElement('img');

      image.src = imagePath(src);
      image.alt = `${item.title || '프롬프트'} 추가 이미지 ${index + 1}`;

      image.addEventListener('click', () => {
        modalImage.innerHTML =
          `<img src="${escapeHTML(imagePath(src))}" alt="${escapeHTML(item.title || '프롬프트 이미지')}">`;

        modalGallery.querySelectorAll('img').forEach(el => {
          el.classList.remove('active');
        });

        image.classList.add('active');
      });

      modalGallery.appendChild(image);
    });

    modalDescription.textContent = item.description || '';
    modalDescription.hidden = !item.description;

    copyStatus.textContent = '';

    copyPromptButton.disabled = !item.text || !item.text.trim();

    copyPromptButton.textContent = copyPromptButton.disabled
      ? 'PROMPT NOT ADDED'
      : 'COPY PROMPT ↗';

    modal.classList.add('open');
    modal.setAttribute('aria-hidden', 'false');
    document.body.style.overflow = 'hidden';
  }

  function closePrompt() {
    if (!modal) return;

    modal.classList.remove('open');
    modal.setAttribute('aria-hidden', 'true');
    document.body.style.overflow = '';

    activePrompt = null;
  }

  if (modal) {
    modal.querySelectorAll('[data-close-modal]').forEach(el => {
      el.addEventListener('click', closePrompt);
    });
  }

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape' && modal?.classList.contains('open')) {
      closePrompt();
    }
  });

  if (copyPromptButton) {
    copyPromptButton.addEventListener('click', async () => {
      if (!activePrompt?.text) return;

      try {
        await copyText(activePrompt.text);

        copyStatus.textContent = 'COPIED TO CLIPBOARD ✓';
        copyPromptButton.textContent = 'COPIED ✓';
      } catch {
        copyStatus.textContent = '복사에 실패했습니다. 브라우저 권한을 확인해 주세요.';
      }

      setTimeout(() => {
        if (activePrompt) {
          copyPromptButton.textContent = 'COPY PROMPT ↗';
        }
      }, 1500);
    });
  }

  if (promptSearch) {
    promptSearch.addEventListener('input', renderPrompts);
  }

  const promptFilters = $('#promptFilters');

  if (promptFilters) {
    promptFilters.addEventListener('click', event => {
      const button = event.target.closest('[data-filter]');

      if (!button) return;

      promptFilter = button.dataset.filter;

      promptFilters.querySelectorAll('button').forEach(el => {
        el.classList.toggle('active', el === button);
      });

      renderPrompts();
    });
  }

  renderPrompts();

  // Fortune / one-word section.
  const fortunes = Array.isArray(data.owner?.fortunes) && data.owner.fortunes.length
    ? data.owner.fortunes
    : ['오늘도 천천히, 누군가의 속도 말고 나의 속도로.'];

  const drawFortune = $('#drawFortune');
  const fortuneResult = $('#fortuneResult');

  if (drawFortune && fortuneResult) {
    drawFortune.addEventListener('click', () => {
      fortuneResult.textContent =
        fortunes[Math.floor(Math.random() * fortunes.length)];
    });
  }

  // Persistent audio player.
  const audio = $('#bgm');
  const playButton = $('#audioToggle');
  const audioStatus = $('#audioStatus');
  const volume = $('#audioVolume');

  const track = data.owner?.bgm || '';

  if (audio && playButton && audioStatus && volume) {
    audio.volume = Number(volume.value);

    volume.addEventListener('input', () => {
      audio.volume = Number(volume.value);
    });

    if (track) {
      audio.src = track;

      audio.addEventListener('error', () => {
        audioStatus.textContent = 'TRACK FILE NOT FOUND';
        playButton.disabled = true;
      });

      playButton.addEventListener('click', async () => {
        if (audio.paused) {
          try {
            await audio.play();

            playButton.textContent = 'Ⅱ';
            playButton.setAttribute('aria-label', 'BGM 일시정지');
            audioStatus.textContent = 'NOW PLAYING';
          } catch {
            audioStatus.textContent = 'CLICK AGAIN TO PLAY';
          }
        } else {
          audio.pause();

          playButton.textContent = '▶';
          playButton.setAttribute('aria-label', 'BGM 재생');
          audioStatus.textContent = 'PAUSED';
        }
      });
    } else {
      playButton.disabled = true;
      playButton.title = 'assets/music 폴더에 음악 파일을 추가해야 합니다.';
      audioStatus.textContent = 'ADD MP3 TO assets/music';
    }
  }

  // Cursor trail.
  if (
    !matchMedia('(pointer: coarse)').matches &&
    !matchMedia('(prefers-reduced-motion: reduce)').matches
  ) {
    const symbols = ['🍎', '🍃', '🌿', '❄', '✦'];
    let last = 0;

    document.addEventListener('pointermove', event => {
      const now = performance.now();

      if (now - last < 75) return;

      last = now;

      const sprite = document.createElement('span');

      sprite.className = 'cursor-sprite';
      sprite.textContent = symbols[Math.floor(Math.random() * symbols.length)];

      sprite.style.left = `${event.clientX}px`;
      sprite.style.top = `${event.clientY}px`;

      sprite.style.setProperty(
        '--drift',
        `${Math.round((Math.random() - .5) * 60)}px`
      );

      sprite.style.setProperty(
        '--turn',
        `${Math.round((Math.random() - .5) * 100)}deg`
      );

      sprite.style.fontSize = `${15 + Math.random() * 10}px`;

      document.body.appendChild(sprite);

      sprite.addEventListener('animationend', () => sprite.remove(), {
        once: true
      });
    }, { passive: true });
  }
})();

