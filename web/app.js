/* ==========================================================================
   Netflix-style birthday app. Vanilla JS, no build step.
   Screens: profile -> intro (TUDUM) -> browse -> watch -> credits
   ========================================================================== */

(function () {
  const C = window.CONTENT;
  if (!C) {
    document.body.innerHTML = '<p style="color:#fff;padding:40px">content.js failed to load</p>';
    return;
  }

  // ---- DOM helpers ----
  const $ = (sel) => document.querySelector(sel);
  const screens = {
    profile: $('#profile-screen'),
    intro: $('#intro-screen'),
    browse: $('#browse-screen'),
    watch: $('#watch-screen'),
    credits: $('#credits-screen')
  };

  function showScreen(name) {
    Object.values(screens).forEach((s) => s.classList.remove('active'));
    screens[name].classList.add('active');
    window.scrollTo(0, 0);
  }

  // ---- Audio helpers ----
  const tudumAudio = $('#tudum-audio');
  const bgMusic = $('#bg-music');

  function playTudum() {
    try {
      tudumAudio.currentTime = 0;
      const p = tudumAudio.play();
      if (p && p.catch) p.catch(() => {/* missing file is fine */});
    } catch (e) {/* ignore */}
  }

  function playMusic(src) {
    if (!src) { bgMusic.pause(); return; }
    if (bgMusic.src.endsWith(src)) return;
    bgMusic.src = src;
    bgMusic.volume = 0.6;
    bgMusic.play().catch(() => {});
  }

  function stopMusic() {
    bgMusic.pause();
    bgMusic.currentTime = 0;
  }

  /* =========================================================================
     PROFILE SELECT
     ========================================================================= */
  function renderProfiles() {
    const grid = $('#profile-grid');
    grid.innerHTML = '';
    C.profiles.forEach((p) => {
      const el = document.createElement('div');
      el.className = 'profile';
      el.innerHTML = `
        <div class="profile-avatar" style="background-image:url('${p.avatar}')"></div>
        <div class="profile-name">${p.name}</div>
      `;
      el.addEventListener('click', () => {
        if (p.isHer) {
          startIntro();
        } else {
          alert("This profile isn't watching tonight 😉");
        }
      });
      grid.appendChild(el);
    });
  }

  /* =========================================================================
     TUDUM INTRO
     ========================================================================= */
  function startIntro() {
    showScreen('intro');
    const logo = $('#tudum-logo');
    const word = $('#tudum-wordmark');
    word.textContent = C.brand.wordmark || '';
    // restart animations
    logo.classList.remove('go');
    word.classList.remove('go');
    void logo.offsetWidth;
    requestAnimationFrame(() => {
      logo.classList.add('go');
      word.classList.add('go');
      // tiny delay so the audio aligns with the visual punch
      setTimeout(playTudum, 200);
    });
    setTimeout(showBrowse, C.timing.tudumDurationMs);
  }

  /* =========================================================================
     BROWSE / HOME
     ========================================================================= */
  function showBrowse() {
    showScreen('browse');
    renderBrowse();
  }

  function renderBrowse() {
    // brand + avatar
    $('#nav-brand').textContent = C.brand.text || 'NETFLIX';
    const her = C.profiles.find((p) => p.isHer) || C.profiles[0];
    $('#nav-avatar').style.backgroundImage = `url('${her.avatar}')`;

    // hero
    $('#hero-bg').style.backgroundImage = `url('${C.hero.backgroundImage}')`;
    $('#hero-title').textContent = C.hero.title;
    $('#hero-tagline').textContent = C.hero.tagline;
    $('#hero-description').textContent = C.hero.description;
    $('#hero-play').onclick = () => {
      const item = findItem(C.hero.playItemId);
      if (item) openWatch(item);
    };

    // rows
    const rowsEl = $('#rows');
    rowsEl.innerHTML = '';
    C.rows.forEach((row) => {
      const rowEl = document.createElement('section');
      rowEl.className = 'row';
      rowEl.innerHTML = `
        <h2 class="row-title">${row.title}</h2>
        <div class="row-track"></div>
      `;
      const track = rowEl.querySelector('.row-track');
      row.items.forEach((item) => {
        const card = document.createElement('div');
        card.className = 'card';
        card.innerHTML = `
          <div class="card-img" style="background-image:url('${item.thumbnail}')"></div>
          <div class="card-overlay"><span class="card-label">${item.title}</span></div>
        `;
        card.addEventListener('click', () => openWatch(item));
        track.appendChild(card);
      });
      rowsEl.appendChild(rowEl);
    });

    // finale button
    $('#ending-btn').onclick = showCredits;

    // nav scroll effect
    const nav = document.querySelector('.nav');
    screens.browse.addEventListener('scroll', () => {
      if (screens.browse.scrollTop > 80) nav.classList.add('scrolled');
      else nav.classList.remove('scrolled');
    });
  }

  function findItem(id) {
    for (const r of C.rows) {
      for (const it of r.items) if (it.id === id) return it;
    }
    return null;
  }

  /* =========================================================================
     WATCH / PLAYER
     ========================================================================= */
  let slideshowTimer = null;
  let currentVideo = null;

  function openWatch(item) {
    showScreen('watch');
    $('#watch-title').textContent = item.title;
    $('#watch-title').style.animation = 'none';
    void $('#watch-title').offsetWidth;
    $('#watch-title').style.animation = '';

    const stage = $('#watch-stage');
    stage.innerHTML = '';
    stage.className = 'watch-stage';
    $('#watch-caption').classList.remove('visible');

    if (item.type === 'video') {
      renderVideo(stage, item);
    } else {
      renderSlideshow(stage, item);
    }

    $('#watch-back').onclick = closeWatch;
  }

  function renderVideo(stage, item) {
    if (!item.videoSrc) {
      stage.innerHTML = `
        <div style="text-align:center;color:#888;padding:40px;font-size:18px">
          <p style="font-size:24px;color:#fff;margin-bottom:12px">${item.title}</p>
          <p>🎬 Drop your video at <code style="background:#222;padding:2px 6px;border-radius:4px">${'assets/videos/' + item.id + '.mp4'}</code></p>
          <p style="margin-top:8px">Then set <code style="background:#222;padding:2px 6px;border-radius:4px">videoSrc</code> for this item in <code>content.js</code>.</p>
        </div>
      `;
      return;
    }
    const v = document.createElement('video');
    v.src = item.videoSrc;
    v.autoplay = true;
    v.controls = true;
    v.playsInline = true;
    stage.appendChild(v);
    currentVideo = v;
    v.addEventListener('ended', () => {
      // optional auto-back when video ends
      // closeWatch();
    });
  }

  function renderSlideshow(stage, item) {
    if (!item.photos || !item.photos.length) {
      stage.innerHTML = `<p style="color:#888">No photos yet.</p>`;
      return;
    }
    stage.classList.add('slideshow');
    const imgs = item.photos.map((p) => {
      const img = document.createElement('img');
      img.src = p.src;
      stage.appendChild(img);
      return img;
    });

    if (item.music) playMusic(item.music);

    const caption = $('#watch-caption');
    let i = 0;
    const step = (item.timing && item.timing.msPerPhoto) || C.timing.slideshowMsPerPhoto;

    const showAt = (idx) => {
      imgs.forEach((im, k) => im.classList.toggle('active', k === idx));
      const cap = item.photos[idx].caption || '';
      if (cap) {
        caption.textContent = cap;
        caption.classList.add('visible');
      } else {
        caption.classList.remove('visible');
      }
    };
    showAt(0);

    if (imgs.length > 1) {
      slideshowTimer = setInterval(() => {
        i = (i + 1) % imgs.length;
        showAt(i);
      }, step);
    }
  }

  function closeWatch() {
    if (slideshowTimer) { clearInterval(slideshowTimer); slideshowTimer = null; }
    if (currentVideo) { currentVideo.pause(); currentVideo = null; }
    stopMusic();
    $('#watch-caption').classList.remove('visible');
    showBrowse();
  }

  /* =========================================================================
     CREDITS / FINALE
     ========================================================================= */
  function showCredits() {
    showScreen('credits');
    const roll = $('#credits-roll');
    const cast = C.credits.cast.map((c) => `
      <div>
        <div class="role">${c.role}</div>
        <div class="name">${c.name}</div>
      </div>
    `).join('');
    roll.innerHTML = `
      <h1 class="credits-title">${C.credits.title}</h1>
      <p class="credits-message">${(C.credits.message || '').replace(/\n/g, '<br>')}</p>
      <div class="credits-cast">${cast}</div>
      <p style="color:#888;margin-top:80px;font-size:14px">— Fin —</p>
    `;
    // restart the roll animation
    roll.style.animation = 'none';
    void roll.offsetWidth;
    roll.style.animation = '';

    $('#credits-replay').onclick = () => {
      stopMusic();
      showScreen('profile');
    };
  }

  /* =========================================================================
     BOOT
     ========================================================================= */
  function boot() {
    renderProfiles();
    showScreen('profile');
  }

  // Keyboard shortcuts for testing
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && screens.watch.classList.contains('active')) {
      closeWatch();
    }
    // dev shortcuts: 1-5 jump to screens
    if (e.altKey) {
      const map = { '1': 'profile', '2': 'intro', '3': 'browse', '4': 'watch', '5': 'credits' };
      const target = map[e.key];
      if (target) {
        if (target === 'intro') startIntro();
        else if (target === 'browse') showBrowse();
        else if (target === 'credits') showCredits();
        else showScreen(target);
      }
    }
  });

  document.addEventListener('DOMContentLoaded', boot);
})();
