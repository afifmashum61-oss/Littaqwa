// ==========================================================================
// Masjid Littaqwa — Automatic MP3 Adzan Player (All 5 Daily Prayers)
// Muezzin: Syaikh Mishary Rashid Al-Afasy (Pure HTML5 Audio — Auto ON)
// ==========================================================================

(function () {
  const STORAGE_ENABLED_KEY = 'littaqwa_adzan_enabled_v2';
  const STORAGE_VOLUME_KEY = 'littaqwa_adzan_volume_v1';

  const AUDIO_REGULAR = 'assets/adzan-afasy.mp3';
  const AUDIO_SUBUH = 'assets/adzan-afasy-subuh.mp3';
  const MUEZZIN_NAME = 'Syaikh Mishary Rashid Al-Afasy';

  const ADZAN_PRAYERS = {
    subuh: { label: 'Subuh', src: AUDIO_SUBUH },
    dzuhur: { label: 'Dzuhur', src: AUDIO_REGULAR },
    ashar: { label: 'Ashar', src: AUDIO_REGULAR },
    maghrib: { label: 'Maghrib', src: AUDIO_REGULAR },
    isya: { label: 'Isya', src: AUDIO_REGULAR }
  };

  // Enabled by default unless user explicitly turns it off
  let enabled = true;
  let isPlaying = false;
  let isPaused = false;
  let audioUnlocked = false;
  let activePrayerLabel = '';
  let volume = 0.9;

  let prayerTimes = {
    subuh: '04:08',
    dzuhur: '11:38',
    ashar: '15:02',
    maghrib: '17:53',
    isya: '19:09'
  };

  try {
    const savedEnabled = window.localStorage.getItem(STORAGE_ENABLED_KEY);
    if (savedEnabled === '0') {
      enabled = false;
    }
    const savedVol = parseFloat(window.localStorage.getItem(STORAGE_VOLUME_KEY));
    if (!Number.isNaN(savedVol) && savedVol >= 0 && savedVol <= 1) {
      volume = savedVol;
    }
  } catch (_) {}

  // Persistent HTML5 Audio element (reused so browser gesture unlock persists)
  const audioEl = new Audio();
  audioEl.preload = 'none';
  audioEl.volume = volume;

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function formatSeconds(sec) {
    if (!Number.isFinite(sec) || sec < 0) return '00:00';
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${pad2(m)}:${pad2(s)}`;
  }

  function getDateKey(d = new Date()) {
    return `${d.getFullYear()}-${pad2(d.getMonth() + 1)}-${pad2(d.getDate())}`;
  }

  function getPlayedStorageKey(dateKey, prayerKey) {
    return `littaqwa_adzan_played_${dateKey}_${prayerKey}`;
  }

  function hasPlayedToday(dateKey, prayerKey) {
    try {
      return window.localStorage.getItem(getPlayedStorageKey(dateKey, prayerKey)) === '1';
    } catch (_) {
      return false;
    }
  }

  function markPlayedToday(dateKey, prayerKey) {
    try {
      window.localStorage.setItem(getPlayedStorageKey(dateKey, prayerKey), '1');
    } catch (_) {}
  }

  // Silently prime HTML5 Audio on first user interaction anywhere on the site
  function silentUnlockAudio() {
    if (audioUnlocked || isPlaying) return;
    try {
      audioEl.muted = true;
      audioEl.src = AUDIO_REGULAR;
      const p = audioEl.play();
      if (p && typeof p.then === 'function') {
        p.then(() => {
          audioEl.pause();
          audioEl.currentTime = 0;
          audioEl.muted = false;
          audioUnlocked = true;
        }).catch(() => {
          audioEl.muted = false;
        });
      } else {
        audioEl.muted = false;
        audioUnlocked = true;
      }
    } catch (_) {
      audioEl.muted = false;
    }
  }

  function updateControlsUI() {
    const toggleBtn = document.getElementById('adzanToggleBtn');
    const stopInlineBtn = document.getElementById('adzanStopInlineBtn');
    const hintEl = document.getElementById('adzanHint');

    if (toggleBtn) {
      toggleBtn.classList.toggle('is-on', enabled);
      toggleBtn.setAttribute('aria-pressed', String(enabled));
      toggleBtn.innerHTML = enabled
        ? '<span class="adzan-live-dot" aria-hidden="true"></span><span>Adzan Otomatis Aktif</span>'
        : '<svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M10 3a5 5 0 0 0-5 5v3.2L3.5 13.5h13L15 11.2V8a5 5 0 0 0-5-5Z"/><path d="M3 3l14 14"/></svg><span>Adzan Nonaktif (Klik untuk Aktifkan)</span>';
    }

    if (stopInlineBtn) {
      stopInlineBtn.hidden = !isPlaying;
    }

    if (hintEl) {
      if (isPlaying) {
        hintEl.textContent = `Berkumandang: ${activePrayerLabel} · ${MUEZZIN_NAME}`;
        hintEl.classList.add('is-playing');
      } else if (enabled) {
        hintEl.textContent = `Otomatis berkumandang 5 waktu · ${MUEZZIN_NAME}`;
        hintEl.classList.remove('is-playing');
      } else {
        hintEl.textContent = 'Suara adzan otomatis sedang dimatikan';
        hintEl.classList.remove('is-playing');
      }
    }
  }

  function updateOverlayPlaybackState() {
    const overlay = document.getElementById('adzanPlayerOverlay');
    if (!overlay) return;
    const wave = overlay.querySelector('.adzan-audio-wave');
    const playPauseBtn = overlay.querySelector('#adzanPlayPauseBtn');
    const blockedBtn = overlay.querySelector('#adzanUnlockBtn');
    if (wave) {
      wave.classList.toggle('is-paused', isPaused || !isPlaying);
    }
    if (playPauseBtn) {
      playPauseBtn.textContent = isPaused ? '▶ Lanjutkan' : '⏸ Jeda';
    }
    if (blockedBtn && !isPaused && isPlaying) {
      blockedBtn.hidden = true;
    }
  }

  function updateProgressUI() {
    const overlay = document.getElementById('adzanPlayerOverlay');
    if (!overlay || overlay.hidden) return;
    const fill = overlay.querySelector('#adzanProgressFill');
    const curEl = overlay.querySelector('#adzanTimeCur');
    const durEl = overlay.querySelector('#adzanTimeDur');
    const cur = audioEl.currentTime || 0;
    const dur = audioEl.duration || 0;
    if (curEl) curEl.textContent = formatSeconds(cur);
    if (durEl) durEl.textContent = dur > 0 ? formatSeconds(dur) : '--:--';
    if (fill) {
      const pct = dur > 0 ? Math.min(100, (cur / dur) * 100) : 0;
      fill.style.width = `${pct.toFixed(1)}%`;
    }
  }

  function ensurePlayerOverlay() {
    let overlay = document.getElementById('adzanPlayerOverlay');
    if (overlay) return overlay;

    overlay = document.createElement('aside');
    overlay.id = 'adzanPlayerOverlay';
    overlay.className = 'adzan-overlay';
    overlay.setAttribute('aria-live', 'polite');
    overlay.hidden = true;
    overlay.innerHTML = `
      <div class="adzan-overlay-head">
        <div class="adzan-overlay-title">
          <span class="adzan-badge-pill" id="adzanBadgePill">WAKTU SHOLAT</span>
          <strong id="adzanOverlayHeading">Adzan Berkumandang</strong>
          <span id="adzanOverlaySub">Masjid Littaqwa, Plandi - Jombang</span>
        </div>
        <button type="button" class="adzan-overlay-close" id="adzanOverlayCloseBtn" aria-label="Hentikan dan tutup adzan">&times;</button>
      </div>

      <div class="adzan-audio-stage">
        <div class="adzan-muezzin-row">
          <div class="adzan-crest-icon" aria-hidden="true">
            <img src="assets/logo-elittaqwa.jpg" alt="" />
          </div>
          <div class="adzan-muezzin-info">
            <span class="adzan-muezzin-label">Muezzin</span>
            <strong>${MUEZZIN_NAME}</strong>
            <span class="adzan-variant-tag" id="adzanVariantTag">Adzan 5 Waktu</span>
          </div>
          <div class="adzan-audio-wave" aria-hidden="true">
            <span></span><span></span><span></span><span></span><span></span><span></span><span></span>
          </div>
        </div>

        <div class="adzan-progress-wrap">
          <div class="adzan-progress-track">
            <div class="adzan-progress-fill" id="adzanProgressFill"></div>
          </div>
          <div class="adzan-progress-times">
            <span id="adzanTimeCur">00:00</span>
            <span id="adzanTimeDur">--:--</span>
          </div>
        </div>

        <div class="adzan-volume-row">
          <label for="adzanVolumeRange" class="adzan-vol-label">Volume</label>
          <input type="range" id="adzanVolumeRange" min="0" max="100" step="5" value="${Math.round(volume * 100)}" aria-label="Volume suara adzan" />
          <span class="adzan-vol-pct" id="adzanVolumePct">${Math.round(volume * 100)}%</span>
        </div>

        <button type="button" class="btn-adzan-unlock" id="adzanUnlockBtn" hidden>
          &#128266; Klik untuk Memutar Suara Adzan
        </button>
      </div>

      <div class="adzan-overlay-foot">
        <div class="adzan-foot-btns">
          <button type="button" class="btn-adzan-pause" id="adzanPlayPauseBtn">&#9208; Jeda</button>
          <button type="button" class="btn-adzan-stop" id="adzanOverlayStopBtn">&#9209; Hentikan Adzan</button>
        </div>
      </div>
    `;
    document.body.appendChild(overlay);

    const closeBtn = overlay.querySelector('#adzanOverlayCloseBtn');
    const stopBtn = overlay.querySelector('#adzanOverlayStopBtn');
    const playPauseBtn = overlay.querySelector('#adzanPlayPauseBtn');
    const unlockBtn = overlay.querySelector('#adzanUnlockBtn');
    const volRange = overlay.querySelector('#adzanVolumeRange');
    const volPct = overlay.querySelector('#adzanVolumePct');

    if (closeBtn) closeBtn.addEventListener('click', stopAdzan);
    if (stopBtn) stopBtn.addEventListener('click', stopAdzan);

    if (playPauseBtn) {
      playPauseBtn.addEventListener('click', () => {
        if (!isPlaying) return;
        if (audioEl.paused) {
          audioEl.play().then(() => {
            isPaused = false;
            updateOverlayPlaybackState();
          }).catch(() => {});
        } else {
          audioEl.pause();
          isPaused = true;
          updateOverlayPlaybackState();
        }
      });
    }

    if (unlockBtn) {
      unlockBtn.addEventListener('click', () => {
        audioEl.muted = false;
        audioEl.volume = volume;
        audioEl.play().then(() => {
          isPaused = false;
          audioUnlocked = true;
          unlockBtn.hidden = true;
          updateOverlayPlaybackState();
        }).catch(() => {});
      });
    }

    if (volRange) {
      volRange.addEventListener('input', () => {
        const pct = Number(volRange.value);
        volume = Math.max(0, Math.min(1, pct / 100));
        audioEl.volume = volume;
        if (volPct) volPct.textContent = `${pct}%`;
        try {
          window.localStorage.setItem(STORAGE_VOLUME_KEY, String(volume));
        } catch (_) {}
      });
    }

    return overlay;
  }

  function stopAdzan() {
    isPlaying = false;
    isPaused = false;
    activePrayerLabel = '';
    try {
      audioEl.pause();
      audioEl.currentTime = 0;
    } catch (_) {}
    const overlay = document.getElementById('adzanPlayerOverlay');
    if (overlay) {
      overlay.hidden = true;
    }
    updateControlsUI();
  }

  function notifyBrowser(title, body) {
    try {
      if ('Notification' in window && Notification.permission === 'granted') {
        new Notification(title, {
          body,
          icon: 'assets/logo-elittaqwa.jpg',
          tag: 'littaqwa-adzan'
        });
      }
    } catch (_) {}
  }

  function triggerAdzan(prayerKey = 'dzuhur') {
    const key = ADZAN_PRAYERS[prayerKey] ? prayerKey : 'dzuhur';
    const cfg = ADZAN_PRAYERS[key];
    const overlay = ensurePlayerOverlay();

    const badgeEl = overlay.querySelector('#adzanBadgePill');
    const headingEl = overlay.querySelector('#adzanOverlayHeading');
    const subEl = overlay.querySelector('#adzanOverlaySub');
    const variantEl = overlay.querySelector('#adzanVariantTag');
    const unlockBtn = overlay.querySelector('#adzanUnlockBtn');

    isPlaying = true;
    isPaused = false;
    activePrayerLabel = `Adzan ${cfg.label}`;

    if (badgeEl) {
      badgeEl.textContent = `WAKTU ${cfg.label.toUpperCase()}`;
    }
    if (headingEl) {
      headingEl.textContent = `Telah Masuk Waktu Sholat ${cfg.label}`;
    }
    if (subEl) {
      const jam = prayerTimes[key] ? `${prayerTimes[key]} WIB · ` : '';
      subEl.textContent = `${jam}Wilayah Kab. Jombang · Masjid Littaqwa`;
    }
    if (variantEl) {
      variantEl.textContent = key === 'subuh'
        ? 'Adzan Subuh (Ash-Shalatu Khairum Minan Naum)'
        : `Adzan Sholat ${cfg.label}`;
    }
    if (unlockBtn) {
      unlockBtn.hidden = true;
    }

    overlay.hidden = false;
    updateControlsUI();
    updateOverlayPlaybackState();

    notifyBrowser(
      `Waktu Sholat ${cfg.label} — Masjid Littaqwa`,
      `Telah masuk waktu sholat ${cfg.label} (${prayerTimes[key] || ''} WIB) untuk wilayah Plandi - Jombang.`
    );

    try {
      audioEl.pause();
      audioEl.muted = false;
      audioEl.volume = volume;
      audioEl.src = cfg.src;
      audioEl.currentTime = 0;
      const playPromise = audioEl.play();
      if (playPromise && typeof playPromise.catch === 'function') {
        playPromise.catch(() => {
          isPaused = true;
          if (unlockBtn) unlockBtn.hidden = false;
          updateOverlayPlaybackState();
        });
      }
    } catch (_) {
      isPaused = true;
      if (unlockBtn) unlockBtn.hidden = false;
      updateOverlayPlaybackState();
    }
  }

  audioEl.addEventListener('timeupdate', updateProgressUI);
  audioEl.addEventListener('loadedmetadata', updateProgressUI);
  audioEl.addEventListener('ended', () => {
    stopAdzan();
  });

  function setEnabled(nextState) {
    enabled = Boolean(nextState);
    try {
      window.localStorage.setItem(STORAGE_ENABLED_KEY, enabled ? '1' : '0');
    } catch (_) {}

    if (enabled) {
      silentUnlockAudio();
      try {
        if ('Notification' in window && Notification.permission === 'default') {
          Notification.requestPermission().catch(() => {});
        }
      } catch (_) {}
    } else if (isPlaying) {
      stopAdzan();
    }

    updateControlsUI();
  }

  function updatePrayerTimes(timesObj) {
    if (!timesObj) return;
    prayerTimes = Object.assign({}, prayerTimes, timesObj);
  }

  function checkScheduleTick(now = new Date()) {
    if (!enabled || isPlaying) return;
    const hhmm = `${pad2(now.getHours())}:${pad2(now.getMinutes())}`;
    const sec = now.getSeconds();
    if (sec > 15) return;

    const dateKey = getDateKey(now);
    const keys = Object.keys(ADZAN_PRAYERS);
    for (let i = 0; i < keys.length; i += 1) {
      const key = keys[i];
      const scheduled = String(prayerTimes[key] || '').trim().slice(0, 5);
      if (scheduled && scheduled === hhmm && !hasPlayedToday(dateKey, key)) {
        markPlayedToday(dateKey, key);
        triggerAdzan(key);
        break;
      }
    }
  }

  function init() {
    const toggleBtn = document.getElementById('adzanToggleBtn');
    const stopInlineBtn = document.getElementById('adzanStopInlineBtn');

    if (toggleBtn) {
      toggleBtn.addEventListener('click', () => {
        setEnabled(!enabled);
      });
    }

    if (stopInlineBtn) {
      stopInlineBtn.addEventListener('click', stopAdzan);
    }

    // Automatically prime browser audio on the very first click/tap/key anywhere
    const firstGestureUnlock = () => {
      if (enabled) {
        silentUnlockAudio();
      }
    };
    window.addEventListener('pointerdown', firstGestureUnlock, { once: true, passive: true });
    window.addEventListener('keydown', firstGestureUnlock, { once: true, passive: true });

    updateControlsUI();

    // Check every second so adzan triggers promptly at HH:MM:00 for all 5 prayers
    window.setInterval(() => checkScheduleTick(new Date()), 1000);
  }

  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }

  window.LITTAQWA_ADZAN = {
    updatePrayerTimes,
    triggerAdzan,
    stopAdzan,
    setEnabled,
    isEnabled: () => enabled,
    isPlaying: () => isPlaying,
    MUEZZIN_NAME,
    ADZAN_PRAYERS
  };
})();
