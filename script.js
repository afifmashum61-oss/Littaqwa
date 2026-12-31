// ==========================================================================
// Masjid Littaqwa, Plandi - Jombang — Professional Multi-View Portal Logic
// Connected dynamically to window.LITTAQWA_CMS (Firebase Auth + Firestore)
// ==========================================================================

const PAGE_META = {
  profil: {
    title: 'Profil Masjid Littaqwa',
    subtitle: 'Mengenal sejarah, visi misi, fasilitas, dan peran Masjid Littaqwa Plandi - Jombang bagi umat.',
    parent: 'Profil Masjid',
    navGroup: 'profil'
  },
  kepengurusan: {
    title: 'Kepengurusan Masjid',
    subtitle: 'Susunan resmi Takmir Masjid Littaqwa Plandi - Jombang Periode 2026–2030.',
    parent: 'Profil Masjid',
    navGroup: 'profil'
  },
  keuangan: {
    title: 'Keuangan Masjid',
    subtitle: 'Laporan transparansi pemasukan, pengeluaran, dan saldo kas Masjid Littaqwa.',
    parent: 'Informasi',
    navGroup: 'informasi'
  },
  kegiatan: {
    title: 'Kegiatan Masjid',
    subtitle: 'Agenda kajian rutin, PHBI, pendidikan Al-Qur’an, dan kegiatan sosial kemasyarakatan.',
    parent: 'Kegiatan',
    navGroup: 'kegiatan'
  },
  imam: {
    title: 'Jadwal Imam & Muadzin 5 Waktu',
    subtitle: 'Jadwal sholat maktubah Kab. Jombang beserta petugas Imam Utama, Imam Badal, dan Muadzin Masjid Littaqwa.',
    parent: 'Informasi',
    navGroup: 'informasi'
  },
  khotib: {
    title: 'Imam, Khatib, Bilal & Muadzin Sholat Jum’at',
    subtitle: 'Daftar petugas dan jadwal resmi Sholat Jum’at Masjid Littaqwa Plandi - Jombang Tahun 2027 (Januari – Desember).',
    parent: 'Informasi',
    navGroup: 'informasi'
  },
  arsip: {
    title: 'Arsip Surat',
    subtitle: 'Dokumentasi surat keputusan, surat masuk, dan surat keluar resmi Sekretariat Takmir.',
    parent: 'Arsip',
    navGroup: 'arsip'
  },
  undangan: {
    title: 'Undangan & Proposal Kegiatan',
    subtitle: 'Daftar undangan kegiatan jamaah serta proposal program kerja masjid.',
    parent: 'Arsip',
    navGroup: 'arsip'
  },
  lpj: {
    title: 'Laporan Pertanggungjawaban (LPJ)',
    subtitle: 'Arsip LPJ kegiatan, kepanitiaan, dan keuangan tahunan Masjid Littaqwa.',
    parent: 'Arsip',
    navGroup: 'arsip'
  },
  pengumuman: {
    title: 'Pengumuman Jamaah',
    subtitle: 'Informasi dan edaran terbaru dari Takmir Masjid Littaqwa Plandi - Jombang.',
    parent: 'Informasi',
    navGroup: 'informasi'
  },
  kontak: {
    title: 'Kontak & Lokasi Masjid',
    subtitle: 'Hubungi Sekretariat Takmir Masjid Littaqwa atau kunjungi langsung lokasi masjid.',
    parent: 'Kontak',
    navGroup: 'kontak'
  },
  pencarian: {
    title: 'Hasil Pencarian',
    subtitle: 'Menampilkan hasil pencarian informasi pada portal Masjid Littaqwa.',
    parent: 'Pencarian',
    navGroup: 'beranda'
  },
  login: {
    title: 'Admin Masjid Littaqwa',
    subtitle: 'Masuk untuk mengolah konten setiap menu portal Masjid Littaqwa.',
    parent: 'Admin',
    navGroup: ''
  }
};

const QUICK_NAV_ITEMS = [
  { key: 'profil', label: 'Profil Masjid' },
  { key: 'kepengurusan', label: 'Kepengurusan' },
  { key: 'keuangan', label: 'Keuangan' },
  { key: 'kegiatan', label: 'Kegiatan' },
  { key: 'imam', label: 'Jadwal Imam' },
  { key: 'khotib', label: 'Khotib & Bilal' },
  { key: 'arsip', label: 'Arsip Surat' },
  { key: 'undangan', label: 'Undangan & Proposal' },
  { key: 'lpj', label: 'LPJ' },
  { key: 'pengumuman', label: 'Pengumuman' }
];

const ORG_ICONS = {
  pelindung:
    '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 2 3.5 4.8v4.8c0 4.2 2.8 7.6 6.5 8.6 3.7-1 6.5-4.4 6.5-8.6V4.8L10 2Zm0 4.2 1.2 2.4 2.6.4-1.9 1.8.4 2.6L10 12.1l-2.3 1.3.4-2.6-1.9-1.8 2.6-.4L10 6.2Z"/></svg>',
  nadhir:
    '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 2.2 12.3 7l5.2.7-3.8 3.6.9 5.2L10 14l-4.6 2.5.9-5.2-3.8-3.6L7.7 7 10 2.2Z"/></svg>',
  ketua:
    '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 2.3c-2.2 1.8-4.5 3.8-4.8 6.4h9.6c-.3-2.6-2.6-4.6-4.8-6.4ZM3.8 9.8v7.6h12.4V9.8H3.8Zm4.6 7.6v-3.5a1.6 1.6 0 1 1 3.2 0v3.5H8.4Z"/></svg>',
  sekretaris:
    '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M5 2.5A1.5 1.5 0 0 0 3.5 4v12A1.5 1.5 0 0 0 5 17.5h10a1.5 1.5 0 0 0 1.5-1.5V6.6L12.4 2.5H5Zm6.5 1.7 3.3 3.3h-3.3V4.2ZM6.5 9.5h7v1.4h-7V9.5Zm0 3h5v1.4h-5v-1.4Z"/></svg>',
  bendahara:
    '<svg viewBox="0 0 20 20" fill="currentColor"><ellipse cx="10" cy="5.5" rx="6.2" ry="2.4"/><path d="M3.8 8v2.7c0 1.3 2.8 2.4 6.2 2.4s6.2-1.1 6.2-2.4V8c0 1.3-2.8 2.4-6.2 2.4S3.8 9.3 3.8 8Zm0 4.5v2.7c0 1.3 2.8 2.4 6.2 2.4s6.2-1.1 6.2-2.4v-2.7c0 1.3-2.8 2.4-6.2 2.4s-6.2-1.1-6.2-2.4Z"/></svg>',
  E: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 4.5C7.9 3.3 5.2 3 3 3.7v11.2c2.2-.7 4.9-.4 7 .8 2.1-1.2 4.8-1.5 7-.8V3.7c-2.2-.7-4.9-.4-7 .8Zm0 1.8v7.6c-1.7-.8-3.7-1-5.4-.6V5.1c1.7-.3 3.7 0 5.4 1.2Zm1.4 0c1.7-1.2 3.7-1.5 5.4-1.2v8.2c-1.7-.4-3.7-.2-5.4.6V6.3Z"/></svg>',
  F: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M11.8 3.2a6.8 6.8 0 1 0 4.6 11.4 5.4 5.4 0 0 1-4.6-11.4Zm3.2 1.2.6 1.3 1.4.2-1 1 .2 1.4-1.2-.7-1.2.7.2-1.4-1-1 1.4-.2.6-1.3Z"/></svg>',
  G: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M3 17h14v-1.6H3V17Zm1.5-2.8h3V8.5h-3v5.7Zm4 0h3V4.5h-3v9.7Zm4 0h3v-7h-3v7Z"/></svg>',
  H: '<svg viewBox="0 0 20 20" fill="currentColor"><circle cx="10" cy="6.2" r="2.6"/><path d="M5.6 16.5c0-2.5 2-4.5 4.4-4.5s4.4 2 4.4 4.5v.8H5.6v-.8Z"/><circle cx="4.5" cy="8.2" r="1.8"/><path d="M1.8 16.5c0-1.6 1.2-2.9 2.7-2.9.5 0 1 .1 1.4.4-.8.9-1.2 2-1.2 3.3H1.8v-.8Z"/><circle cx="15.5" cy="8.2" r="1.8"/><path d="M18.2 16.5c0-1.6-1.2-2.9-2.7-2.9-.5 0-1 .1-1.4.4.8.9 1.2 2 1.2 3.3h2.9v-.8Z"/></svg>',
  I: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 2.2 11.4 7l4.8 1.4-4.8 1.4L10 14.6 8.6 9.8 3.8 8.4 8.6 7 10 2.2Zm5.2 10 .7 2.2 2.2.7-2.2.7-.7 2.2-.7-2.2-2.2-.7 2.2-.7.7-2.2Z"/></svg>',
  J: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M16.7 5.2a3.8 3.8 0 0 1-5 4.7l-5.6 5.6a1.4 1.4 0 0 1-2-2l5.6-5.6a3.8 3.8 0 0 1 4.7-5l-2 2 2.3 2.3 2-2Z"/></svg>',
  K: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M10 3 2.2 6.8 10 10.6l6.4-3.1v4.7h1.4V6.8L10 3Zm-5 6.4v3.4c0 1.6 2.2 2.9 5 2.9s5-1.3 5-2.9V9.4l-5 2.4-5-2.4Z"/></svg>',
  L: '<svg viewBox="0 0 20 20" fill="currentColor"><path d="M16.2 4.2a.8.8 0 0 0-.9-.1L8.4 7.4H4.8a2 2 0 0 0-2 2v1.2a2 2 0 0 0 2 2h.8l1 3.4a.8.8 0 0 0 .8.6h1.2a.8.8 0 0 0 .7-1l-.8-3 6.8 3.3a.8.8 0 0 0 1.1-.7V4.9a.8.8 0 0 0-.2-.7Z"/></svg>'
};

document.addEventListener('DOMContentLoaded', () => {
  const cms = window.LITTAQWA_CMS;
  const adminUi = window.LITTAQWA_ADMIN_UI;
  const homeView = document.getElementById('homeView');
  const pageView = document.getElementById('pageView');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

  let activePageKey = 'beranda';
  let activePageOptions = {};

  function escHtml(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function formatParagraphs(text) {
    return String(text || '')
      .split(/\n\s*\n/)
      .map((p) => p.trim())
      .filter(Boolean)
      .map((p) => `<p>${escHtml(p).replace(/\n/g, '<br/>')}</p>`)
      .join('');
  }

  // --- Live Indonesian Date (auto-updates to current running day) ---
  const HARI_ID = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jumat', 'Sabtu'];
  const BULAN_ID = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember'
  ];

  function formatIndonesianDate(date = new Date()) {
    const hari = HARI_ID[date.getDay()];
    const tgl = date.getDate();
    const bulan = BULAN_ID[date.getMonth()];
    const tahun = date.getFullYear();
    return `${hari}, ${tgl} ${bulan} ${tahun}`;
  }

  function updateLiveDates() {
    const todayText = formatIndonesianDate(new Date());
    document.querySelectorAll('[data-live-date]').forEach((el) => {
      el.textContent = todayText;
    });
  }

  // --- Live Prayer Schedule for Kab. Jombang (Kemenag RI, ID 1608) ---
  const PRAYER_KEYS = ['subuh', 'dzuhur', 'ashar', 'maghrib', 'isya'];
  const CHECK_ICON_HTML =
    '<span class="status-check" title="Telah dilaksanakan" aria-label="Selesai"><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="m3.5 8.2 3 3 6-6.2"/></svg></span>';

  let currentPrayerDateKey = '';
  let livePrayerTimes = {
    subuh: '03:52',
    dzuhur: '11:36',
    ashar: '15:02',
    maghrib: '17:53',
    isya: '19:08'
  };

  function pad2(n) {
    return String(n).padStart(2, '0');
  }

  function getDateKey(date = new Date()) {
    return `${date.getFullYear()}-${pad2(date.getMonth() + 1)}-${pad2(date.getDate())}`;
  }

  function parseHHMM(str) {
    const clean = String(str || '').replace(/[^\d:]/g, '');
    const [h, m] = clean.split(':').map(Number);
    if (Number.isNaN(h) || Number.isNaN(m)) return 0;
    return h * 60 + m;
  }

  function computePrayerStatuses(now = new Date()) {
    const nowMinutes = now.getHours() * 60 + now.getMinutes();
    const minutesMap = PRAYER_KEYS.map((key) => ({ key, mins: parseHHMM(livePrayerTimes[key]) }));

    let activeIndex = -1;
    for (let i = 0; i < minutesMap.length; i += 1) {
      if (nowMinutes >= minutesMap[i].mins) {
        activeIndex = i;
      }
    }

    const statuses = {};
    minutesMap.forEach((item, idx) => {
      if (activeIndex === -1) {
        statuses[item.key] = idx === 0 ? 'Berikutnya' : 'Mendatang';
      } else if (idx < activeIndex) {
        statuses[item.key] = 'Selesai';
      } else if (idx === activeIndex) {
        statuses[item.key] = 'Berlangsung';
      } else {
        statuses[item.key] = 'Mendatang';
      }
    });
    return statuses;
  }

  function renderPrayerSchedule() {
    const statuses = computePrayerStatuses(new Date());

    PRAYER_KEYS.forEach((key) => {
      const timeText = livePrayerTimes[key] || '--:--';
      const status = statuses[key];

      const row = document.querySelector(`#prayerList [data-prayer-key="${key}"]`);
      const timeEl = document.querySelector(`#prayerList [data-prayer-time="${key}"]`);
      const statusEl = document.querySelector(`#prayerList [data-prayer-status="${key}"]`);

      if (timeEl) timeEl.textContent = timeText;
      if (row) {
        row.classList.toggle('is-active', status === 'Berlangsung' || status === 'Berikutnya');
      }
      if (statusEl) {
        if (status === 'Selesai') {
          statusEl.innerHTML = CHECK_ICON_HTML;
        } else if (status === 'Berlangsung') {
          statusEl.innerHTML = '<span class="status-badge">Berlangsung</span>';
        } else if (status === 'Berikutnya') {
          statusEl.innerHTML = '<span class="status-badge status-badge-next">Berikutnya</span>';
        } else {
          statusEl.innerHTML = '';
        }
      }
    });

    const imamList = cms.getData().imam || [];
    imamList.forEach((item) => {
      if (item.key && livePrayerTimes[item.key]) {
        item.jam = `${livePrayerTimes[item.key]} WIB`;
        item.status = statuses[item.key];
      }
    });

    if (!pageView.hidden && activePageKey === 'imam') {
      const tbody = pageView.querySelector('.sk-table tbody');
      if (tbody) {
        tbody.innerHTML = buildImamRowsHtml();
      }
    }
  }

  async function syncJombangPrayerTimes(force = false) {
    const now = new Date();
    const dateKey = getDateKey(now);
    if (!force && currentPrayerDateKey === dateKey) {
      renderPrayerSchedule();
      return;
    }

    const cacheKey = `littaqwa_sholat_jombang_${dateKey}`;
    try {
      const cached = window.localStorage.getItem(cacheKey);
      if (cached) {
        const parsed = JSON.parse(cached);
        if (parsed && parsed.subuh && parsed.isya) {
          livePrayerTimes = parsed;
          currentPrayerDateKey = dateKey;
          renderPrayerSchedule();
          return;
        }
      }
    } catch (_) {
      // Ignore storage errors
    }

    const yyyy = now.getFullYear();
    const mm = pad2(now.getMonth() + 1);
    const dd = pad2(now.getDate());

    try {
      const res = await fetch(`https://api.myquran.com/v2/sholat/jadwal/1608/${yyyy}/${mm}/${dd}`);
      if (res.ok) {
        const json = await res.json();
        const j = json && json.data && json.data.jadwal;
        if (j && j.subuh && j.dzuhur && j.ashar && j.maghrib && j.isya) {
          livePrayerTimes = {
            subuh: j.subuh,
            dzuhur: j.dzuhur,
            ashar: j.ashar,
            maghrib: j.maghrib,
            isya: j.isya
          };
          currentPrayerDateKey = dateKey;
          try {
            window.localStorage.setItem(cacheKey, JSON.stringify(livePrayerTimes));
          } catch (_) {}
          renderPrayerSchedule();
          return;
        }
      }
    } catch (_) {}

    try {
      const res = await fetch(
        `https://api.aladhan.com/v1/timings/${dd}-${mm}-${yyyy}?latitude=-7.5567&longitude=112.2381&method=20`
      );
      if (res.ok) {
        const json = await res.json();
        const t = json && json.data && json.data.timings;
        if (t && t.Fajr && t.Dhuhr && t.Asr && t.Maghrib && t.Isha) {
          livePrayerTimes = {
            subuh: String(t.Fajr).slice(0, 5),
            dzuhur: String(t.Dhuhr).slice(0, 5),
            ashar: String(t.Asr).slice(0, 5),
            maghrib: String(t.Maghrib).slice(0, 5),
            isya: String(t.Isha).slice(0, 5)
          };
          currentPrayerDateKey = dateKey;
          try {
            window.localStorage.setItem(cacheKey, JSON.stringify(livePrayerTimes));
          } catch (_) {}
          renderPrayerSchedule();
          return;
        }
      }
    } catch (_) {}

    renderPrayerSchedule();
  }

  // --- Carousel state for Kegiatan Terdekat on Home ---
  let currentSlide = 0;
  let autoSlideTimer = null;

  const slideWrap = document.getElementById('kegiatanSlide');
  const imgEl = document.getElementById('kegiatanImg');
  const dayEl = document.getElementById('kegiatanDay');
  const numEl = document.getElementById('kegiatanNum');
  const monthEl = document.getElementById('kegiatanMonth');
  const titleEl = document.getElementById('kegiatanTitle');
  const timeEl = document.getElementById('kegiatanTime');
  const locEl = document.getElementById('kegiatanLoc');
  const descEl = document.getElementById('kegiatanDesc');
  const dotsWrap = document.getElementById('carouselDots');

  function rebuildCarouselDots() {
    if (!dotsWrap) return;
    const slides = cms.getData().kegiatan || [];
    if (currentSlide >= slides.length) currentSlide = 0;
    dotsWrap.innerHTML = slides
      .map(
        (_, i) =>
          `<button type="button" class="dot${i === currentSlide ? ' active' : ''}" data-slide="${i}" aria-label="Kegiatan ${i + 1}" aria-selected="${i === currentSlide}"></button>`
      )
      .join('');
    dotsWrap.querySelectorAll('.dot').forEach((dot) => {
      dot.addEventListener('click', () => {
        const idx = Number(dot.dataset.slide);
        if (idx === currentSlide) return;
        currentSlide = idx;
        renderSlide(currentSlide);
        resetAutoSlide();
      });
    });
  }

  function renderSlide(index, instant = false) {
    const slides = cms.getData().kegiatan || [];
    const item = slides[index] || slides[0];
    if (!item || !slideWrap) return;

    const applyValues = () => {
      imgEl.src = item.img;
      imgEl.alt = item.title.replace(/\n/g, ' ');
      const thumbWrap = imgEl.parentElement;
      if (thumbWrap) {
        thumbWrap.classList.toggle('is-poster', /selapanan/i.test(item.kategori || '') || /selapanan/i.test(item.img || ''));
      }
      dayEl.textContent = item.day;
      numEl.textContent = item.num;
      monthEl.textContent = item.month;
      titleEl.innerHTML = escHtml(item.title).replace(/\n/g, '<br/>');
      timeEl.textContent = item.time;
      locEl.textContent = item.location;
      descEl.textContent = item.desc;

      if (dotsWrap) {
        dotsWrap.querySelectorAll('.dot').forEach((dot, i) => {
          const active = i === index;
          dot.classList.toggle('active', active);
          dot.setAttribute('aria-selected', String(active));
        });
      }
      slideWrap.classList.remove('is-fading');
    };

    if (instant) {
      applyValues();
      return;
    }

    slideWrap.classList.add('is-fading');
    window.setTimeout(applyValues, 150);
  }

  function resetAutoSlide() {
    if (autoSlideTimer) window.clearInterval(autoSlideTimer);
    autoSlideTimer = window.setInterval(() => {
      const slides = cms.getData().kegiatan || [];
      if (!homeView.hidden && slides.length > 1) {
        currentSlide = (currentSlide + 1) % slides.length;
        renderSlide(currentSlide);
      }
    }, 7500);
  }

  // --- Sync Dynamic Home Cards & Global Settings (Topbar, Footer, Pengumuman) ---
  function syncDynamicHomeAndChrome() {
    const data = cms.getData();
    const s = data.settings || {};

    // Topbar marquee brand & motto
    document.querySelectorAll('.topbar-brand').forEach((el) => {
      el.textContent = s.namaMasjid || 'Masjid Littaqwa, Plandi - Jombang';
    });
    const topMotto = document.querySelector('.topbar-motto');
    if (topMotto && s.motto) topMotto.innerHTML = `&ldquo;${escHtml(s.motto)}&rdquo;`;
    const footMotto = document.querySelector('.footer-motto');
    if (footMotto && s.motto) footMotto.innerHTML = `&ldquo;${escHtml(s.motto)}&rdquo;`;

    // Footer contact items
    const contactSpans = document.querySelectorAll('.footer-contact-item span');
    if (contactSpans[0] && s.alamat) contactSpans[0].textContent = s.alamat;
    if (contactSpans[1] && s.telepon) contactSpans[1].textContent = s.telepon;

    // Social links
    document.querySelectorAll('[data-social="YouTube"]').forEach((a) => (a.href = s.youtubeUrl || '#youtube'));
    document.querySelectorAll('[data-social="Facebook"]').forEach((a) => (a.href = s.facebookUrl || '#facebook'));
    document.querySelectorAll('[data-social="Instagram"]').forEach((a) => (a.href = s.instagramUrl || '#instagram'));

    // Home Kegiatan carousel
    rebuildCarouselDots();
    renderSlide(currentSlide, true);

    // Home Pengumuman card (top 2 items)
    const pengBody = document.querySelector('.pengumuman-body');
    if (pengBody) {
      const topTwo = (data.pengumuman || []).slice(0, 2);
      pengBody.innerHTML = topTwo
        .map(
          (ann, idx) => `
          ${idx > 0 ? '<div class="announcement-divider"></div>' : ''}
          <div class="announcement-item" tabindex="0" role="button" data-announcement="${idx}">
            <div class="announcement-thumb">
              <img src="${escHtml(ann.img)}" alt="${escHtml(ann.title)}" />
            </div>
            <div class="announcement-content">
              <h3>${escHtml(ann.title)}</h3>
              <p>${escHtml(ann.excerpt)}</p>
              <div class="announcement-date">
                <svg viewBox="0 0 18 18" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">
                  <rect x="2.2" y="3.5" width="13.6" height="12" rx="1.8"/>
                  <path d="M5.8 2v2.8M12.2 2v2.8M2.2 7.2h13.6"/>
                </svg>
                <span>${escHtml(ann.date)}</span>
              </div>
            </div>
          </div>
        `
        )
        .join('');

      pengBody.querySelectorAll('.announcement-item').forEach((el) => {
        const trigger = () => navigateTo('pengumuman', { focusIndex: Number(el.dataset.announcement) });
        el.addEventListener('click', trigger);
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') {
            e.preventDefault();
            trigger();
          }
        });
      });
    }

    renderPrayerSchedule();
    renderHomeJumatReminder();
  }

  // --- Shared Upcoming Fridays Resolver & Reminder Helper ---
  const BULAN_INDO_TITLE = [
    'Januari',
    'Februari',
    'Maret',
    'April',
    'Mei',
    'Juni',
    'Juli',
    'Agustus',
    'September',
    'Oktober',
    'November',
    'Desember'
  ];

  function copyTextToClipboard(text, btnEl) {
    const showCopied = () => {
      if (!btnEl) return;
      const orig = btnEl.dataset.origText || btnEl.textContent;
      btnEl.dataset.origText = orig;
      btnEl.textContent = '✓ Tersalin';
      btnEl.classList.add('is-copied');
      window.setTimeout(() => {
        btnEl.textContent = orig;
        btnEl.classList.remove('is-copied');
      }, 2200);
    };
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      navigator.clipboard.writeText(text).then(showCopied).catch(() => fallbackCopy(text, showCopied));
    } else {
      fallbackCopy(text, showCopied);
    }
  }

  function fallbackCopy(text, onDone) {
    try {
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity = '0';
      document.body.appendChild(ta);
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
      if (onDone) onDone();
    } catch (_) {
      // Ignore if clipboard unavailable
    }
  }

  // Exact Javanese Pasaran (Weton) calculator anchored at 17 August 1945 = Jum'at Legi
  const PASARAN_JAWA = ['Legi', 'Pahing', 'Pon', 'Wage', 'Kliwon'];
  function getJavanesePasaran(dateObj) {
    const anchorUtc = Date.UTC(1945, 7, 17); // 17 Aug 1945 = Legi
    const targetUtc = Date.UTC(dateObj.getFullYear(), dateObj.getMonth(), dateObj.getDate());
    const diffDays = Math.round((targetUtc - anchorUtc) / 86400000);
    const idx = ((diffDays % 5) + 5) % 5;
    return PASARAN_JAWA[idx];
  }

  function resolveFridayDutyForDate(dateObj, kh) {
    const petugas = (kh && kh.petugas) || [];
    const bulanList = (kh && kh.bulan) || [];
    const byNo = {};
    petugas.forEach((p) => {
      byNo[Number(p.no)] = p;
    });

    const year = dateObj.getFullYear();
    const monthIdx = dateObj.getMonth();
    const dayNum = dateObj.getDate();
    const schedYear = Number((kh && kh.tahun) || 2027);

    let kCode = 1;
    let bCode = 1;
    let mCode = 1;
    let fromScheduleTable = false;

    if (year === schedYear) {
      const monthData = bulanList.find((b) => Number(b.index) === monthIdx);
      if (monthData && Array.isArray(monthData.rows)) {
        const match = monthData.rows.find((r) => !r.special && Number(r.tgl) === dayNum);
        if (match) {
          kCode = Number(match.k);
          bCode = Number(match.b);
          mCode = Number(match.m);
          fromScheduleTable = true;
        }
      }
    }

    if (!fromScheduleTable) {
      // Continue official rotation seamlessly from anchor 2 Jan 2026 (k=10, b=10, m=5)
      const anchorUtc = Date.UTC(2026, 0, 2);
      const targetUtc = Date.UTC(year, monthIdx, dayNum);
      const diffWeeks = Math.round((targetUtc - anchorUtc) / (7 * 86400000));
      const totalK = Math.max(1, petugas.length || 10);
      const muadzinList = petugas.filter((p) => p.muadzin && String(p.muadzin).trim());
      const totalM = Math.max(1, muadzinList.length || 5);

      const mod = (n, m) => ((n % m) + m) % m;
      kCode = mod(9 + diffWeeks, totalK) + 1;
      bCode = mod(9 + diffWeeks, totalK) + 1;
      mCode = mod(4 + diffWeeks, totalM) + 1;
    }

    const pk = byNo[kCode] || {};
    const pb = byNo[bCode] || {};
    const pm = byNo[mCode] || {};

    return {
      date: dateObj,
      year,
      monthIdx,
      dayNum,
      dateLabel: `Jum’at, ${dayNum} ${BULAN_INDO_TITLE[monthIdx]} ${year}`,
      shortDateLabel: `${dayNum} ${BULAN_INDO_TITLE[monthIdx]} ${year}`,
      kCode,
      bCode,
      mCode,
      khotib: pk.khotib || '-',
      bilal: pb.bilal || '-',
      muadzin: pm.muadzin || '-',
      pasaran: getJavanesePasaran(dateObj),
      fromScheduleTable
    };
  }

  function getUpcomingFridays(kh) {
    const now = new Date();
    const todayMidnight = new Date(now.getFullYear(), now.getMonth(), now.getDate());
    const dow = todayMidnight.getDay(); // 0=Min ... 5=Jum'at ... 6=Sab
    let daysUntilNextFri = (5 - dow + 7) % 7;

    // If today is Friday and already past 13:30 WIB (Sholat Jum'at selesai), advance to next Friday
    if (daysUntilNextFri === 0 && (now.getHours() > 13 || (now.getHours() === 13 && now.getMinutes() >= 30))) {
      daysUntilNextFri = 7;
    }

    const fri1Date = new Date(todayMidnight.getFullYear(), todayMidnight.getMonth(), todayMidnight.getDate() + daysUntilNextFri);
    const fri2Date = new Date(fri1Date.getFullYear(), fri1Date.getMonth(), fri1Date.getDate() + 7);

    const makeCountdown = (days) => {
      if (days === 0) return 'Hari Ini';
      if (days === 1) return 'Besok';
      return `${days} Hari Lagi`;
    };

    const nearest = Object.assign(resolveFridayDutyForDate(fri1Date, kh), {
      kind: 'nearest',
      heading: daysUntilNextFri === 0 ? 'Jum’at Hari Ini' : 'Jum’at Terdekat',
      countdown: makeCountdown(daysUntilNextFri),
      diffDays: daysUntilNextFri
    });

    const following = Object.assign(resolveFridayDutyForDate(fri2Date, kh), {
      kind: 'following',
      heading: 'Jum’at Depannya',
      countdown: makeCountdown(daysUntilNextFri + 7),
      diffDays: daysUntilNextFri + 7
    });

    return { nearest, following };
  }

  function buildFridayReminderMessage(entry, kh) {
    const headerNote =
      entry.kind === 'following'
        ? 'Pengingat persiapan jadwal petugas Sholat Jum’at pekan depan Masjid Littaqwa Plandi - Jombang:'
        : 'Mengingatkan jadwal petugas Sholat Jum’at Masjid Littaqwa Plandi - Jombang:';
    const pasaranTxt = entry.pasaran ? ` (${entry.pasaran})` : '';
    const catatan = (kh && kh.catatan) || 'Bagi petugas yang berhalangan dimohon menginformasikan kepada Ketua Takmir di No: 628563069703.';

    return [
      'Assalamu’alaikum Warahmatullahi Wabarakatuh.',
      '',
      headerNote,
      `• Hari/Tanggal : ${entry.dateLabel}${pasaranTxt}`,
      `• Khotib / Imam : ${entry.khotib}`,
      `• Bilal : ${entry.bilal}`,
      `• Muadzin : ${entry.muadzin}`,
      '',
      `Mohon berkenan mempersiapkan diri. ${catatan}`,
      'Jazakumullahu khairan katsiran.',
      'Wassalamu’alaikum Warahmatullahi Wabarakatuh.'
    ].join('\n');
  }

  function buildFridayWaHref(entry, kh) {
    return `https://wa.me/?text=${encodeURIComponent(buildFridayReminderMessage(entry, kh))}`;
  }

  function bindReminderCopyButtons(rootEl, kh) {
    if (!rootEl) return;
    const { nearest, following } = getUpcomingFridays(kh);
    const map = { nearest, following };
    rootEl.querySelectorAll('[data-copy-friday]').forEach((btn) => {
      btn.addEventListener('click', () => {
        const entry = map[btn.dataset.copyFriday];
        if (!entry) return;
        copyTextToClipboard(buildFridayReminderMessage(entry, kh), btn);
      });
    });
  }

  function renderHomeJumatReminder() {
    const container = document.getElementById('homeJumatBody');
    if (!container) return;
    const kh = cms.getData().khotib;
    const { nearest, following } = getUpcomingFridays(kh);

    const renderSlot = (entry, isNext) => `
      <div class="jumat-rem-slot${isNext ? ' is-following' : ' is-nearest'}">
        <div class="jumat-rem-top">
          <div class="jumat-rem-badges">
            <span class="jumat-rem-tag">${escHtml(entry.heading)}</span>
            <span class="jumat-rem-count">${escHtml(entry.countdown)}</span>
          </div>
          <span class="jumat-rem-date">${escHtml(entry.dateLabel)}${entry.pasaran ? ` &middot; ${escHtml(entry.pasaran)}` : ''}</span>
        </div>
        <div class="jumat-rem-officers">
          <div class="jumat-rem-person is-khotib">
            <span>Khotib / Imam</span>
            <strong>${escHtml(entry.khotib)}</strong>
          </div>
          <div class="jumat-rem-person">
            <span>Bilal</span>
            <strong>${escHtml(entry.bilal)}</strong>
          </div>
          <div class="jumat-rem-person">
            <span>Muadzin</span>
            <strong>${escHtml(entry.muadzin)}</strong>
          </div>
        </div>
        <div class="jumat-rem-actions">
          <a href="${buildFridayWaHref(entry, kh)}" target="_blank" rel="noopener" class="btn-wa-remind">
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 2a8 8 0 0 0-6.8 12.2L2 18l3.9-1.1A8 8 0 1 0 10 2Zm4.4 11.2c-.2.5-1.1 1-1.5 1.1-.4.1-.9.1-1.5-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.9-2 .2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.5c-.2.2-.3.3-.1.6.2.4.9 1.5 2 2.4 1.3 1.1 2.4 1.5 2.7 1.6.3.1.5.1.7-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.5.3.1.2.1.7-.1 1.2Z"/></svg>
            <span>Ingatkan via WA</span>
          </a>
          <button type="button" class="btn-copy-remind" data-copy-friday="${entry.kind}">Salin Pengingat</button>
        </div>
      </div>
    `;

    container.innerHTML = `
      <div class="jumat-rem-grid">
        ${renderSlot(nearest, false)}
        ${renderSlot(following, true)}
      </div>
    `;

    bindReminderCopyButtons(container, kh);
  }

  // --- Helper Renderers for Org Chart ---
  function renderMemberRows(anggota) {
    return (anggota || [])
      .map(
        (m) => `
          <li class="org-member${m.ket ? ' is-koordinator' : ''}">
            <span class="org-member-left">
              <span class="org-member-dot" aria-hidden="true"></span>
              <span class="org-member-name">${escHtml(m.nama)}</span>
            </span>
            ${m.ket ? `<span class="org-badge-koor">${escHtml(m.ket)}</span>` : ''}
          </li>
        `
      )
      .join('');
  }

  function buildOrgChartSection() {
    const d = cms.getData().takmir;
    const row1 = (d.seksi || []).slice(0, 4);
    const row2 = (d.seksi || []).slice(4, 8);

    const renderSeksiCard = (s) => `
      <div class="org-seksi-branch">
        <div class="org-node org-node-seksi">
          <div class="org-node-head">
            <span class="org-head-icon" aria-hidden="true">${ORG_ICONS[s.kode] || ORG_ICONS.E}</span>
            <span class="org-role">${escHtml(s.nama)}</span>
          </div>
          <ul class="org-member-list">
            ${renderMemberRows(s.anggota)}
          </ul>
        </div>
      </div>
    `;

    const tableRows = [
      { no: d.pelindung.no, jabatan: d.pelindung.jabatan, nama: `${d.pelindung.nama} (${d.pelindung.sub})`, ket: '' },
      ...(d.nadhir.anggota || []).map((a, idx) => ({ no: a.no, jabatan: idx === 0 ? d.nadhir.jabatan : '', nama: a.nama, ket: a.ket })),
      { no: d.pimpinan.ketua.no, jabatan: d.pimpinan.ketua.jabatan, nama: d.pimpinan.ketua.nama, ket: '' },
      { no: d.pimpinan.wakil.no, jabatan: d.pimpinan.wakil.jabatan, nama: d.pimpinan.wakil.nama, ket: '' },
      ...(d.sekretaris.anggota || []).map((a, idx) => ({ no: a.no, jabatan: idx === 0 ? d.sekretaris.jabatan : '', nama: a.nama, ket: a.ket })),
      ...(d.bendahara.anggota || []).map((a, idx) => ({ no: a.no, jabatan: idx === 0 ? d.bendahara.jabatan : '', nama: a.nama, ket: a.ket })),
      { sectionHeader: 'SEKSI-SEKSI' },
      ...(d.seksi || []).flatMap((s) =>
        (s.anggota || []).map((a, idx) => ({
          no: a.no,
          jabatan: idx === 0 ? s.nama : '',
          nama: a.nama,
          ket: a.ket
        }))
      )
    ];

    const tableBodyHtml = tableRows
      .map((r) => {
        if (r.sectionHeader) {
          return `<tr class="sk-section-row"><td colspan="4">${r.sectionHeader}</td></tr>`;
        }
        return `
          <tr>
            <td class="col-center">${escHtml(r.no)}</td>
            <td class="col-bold">${escHtml(r.jabatan)}</td>
            <td>${escHtml(r.nama)}</td>
            <td>${r.ket ? `<span class="org-badge-koor">${escHtml(r.ket)}</span>` : ''}</td>
          </tr>
        `;
      })
      .join('');

    return `
      <div class="org-wrapper" id="takmirOrgWrapper">
        <div class="org-banner">
          <div class="org-banner-pattern" aria-hidden="true"></div>
          <div class="org-banner-text">
            <span class="org-banner-kicker">STRUKTUR ORGANISASI RESMI</span>
            <h4>${escHtml(d.title)}</h4>
            <div class="org-banner-meta">
              <span class="org-pill-gold">${escHtml(d.periode)}</span>
              <span class="org-pill-light">${escHtml(d.tahun)}</span>
              <span class="org-pill-light">${escHtml(d.nomor)}</span>
            </div>
          </div>
          <div class="org-toolbar">
            <div class="org-view-switch" role="tablist" aria-label="Mode tampilan kepengurusan">
              <button type="button" class="org-switch-btn active" data-org-view="chart" aria-selected="true">Bagan Struktur</button>
              <button type="button" class="org-switch-btn" data-org-view="table" aria-selected="false">Daftar Tabel</button>
            </div>
            <button type="button" class="org-print-btn" id="orgPrintBtn" title="Cetak bagan kepengurusan">Cetak</button>
          </div>
        </div>

        <div class="org-chart-view" id="orgChartView">
          <div class="org-level org-level-top">
            <div class="org-node org-node-pelindung">
              <div class="org-node-head">
                <span class="org-head-icon" aria-hidden="true">${ORG_ICONS.pelindung}</span>
                <span class="org-role">PELINDUNG</span>
              </div>
              <div class="org-node-body">
                <div class="org-person-main">${escHtml(d.pelindung.nama)}</div>
                <div class="org-person-sub">${escHtml(d.pelindung.sub)}</div>
              </div>
            </div>
          </div>

          <div class="org-trunk-v org-trunk-gold"></div>

          <div class="org-level-mid">
            <div class="org-mid-spacer" aria-hidden="true"></div>

            <div class="org-mid-center">
              <div class="org-node org-node-ketua">
                <div class="org-node-head">
                  <span class="org-head-icon" aria-hidden="true">${ORG_ICONS.ketua}</span>
                  <span class="org-role">KETUA &amp; WAKIL KETUA</span>
                </div>
                <div class="org-dual-body">
                  <div class="org-dual-col">
                    <span class="org-subrole">${escHtml(d.pimpinan.ketua.jabatan)}</span>
                    <strong class="org-person-main">${escHtml(d.pimpinan.ketua.nama)}</strong>
                  </div>
                  <div class="org-dual-divider" aria-hidden="true"></div>
                  <div class="org-dual-col">
                    <span class="org-subrole">${escHtml(d.pimpinan.wakil.jabatan)}</span>
                    <strong class="org-person-main">${escHtml(d.pimpinan.wakil.nama)}</strong>
                  </div>
                </div>
              </div>
            </div>

            <div class="org-mid-side">
              <div class="org-coord-line" aria-hidden="true">
                <span class="org-coord-label">Koordinasi</span>
              </div>
              <div class="org-node org-node-nadhir">
                <div class="org-node-head">
                  <span class="org-head-icon" aria-hidden="true">${ORG_ICONS.nadhir}</span>
                  <span class="org-role">${escHtml(d.nadhir.jabatan).toUpperCase()}</span>
                </div>
                <ul class="org-member-list">
                  ${renderMemberRows(d.nadhir.anggota)}
                </ul>
              </div>
            </div>
          </div>

          <div class="org-trunk-v"></div>

          <div class="org-branch-two">
            <div class="org-branch-arm">
              <div class="org-node org-node-harian">
                <div class="org-node-head">
                  <span class="org-head-icon" aria-hidden="true">${ORG_ICONS.sekretaris}</span>
                  <span class="org-role">${escHtml(d.sekretaris.jabatan).toUpperCase()}</span>
                </div>
                <ul class="org-member-list">
                  ${renderMemberRows(d.sekretaris.anggota)}
                </ul>
              </div>
            </div>

            <div class="org-branch-center-trunk" aria-hidden="true"></div>

            <div class="org-branch-arm">
              <div class="org-node org-node-harian">
                <div class="org-node-head">
                  <span class="org-head-icon" aria-hidden="true">${ORG_ICONS.bendahara}</span>
                  <span class="org-role">${escHtml(d.bendahara.jabatan).toUpperCase()}</span>
                </div>
                <ul class="org-member-list">
                  ${renderMemberRows(d.bendahara.anggota)}
                </ul>
              </div>
            </div>
          </div>

          <div class="org-seksi-header-wrap">
            <span class="org-seksi-pill">SEKSI-SEKSI</span>
          </div>
          <div class="org-trunk-v org-trunk-short"></div>

          <div class="org-seksi-grid">
            ${row1.map(renderSeksiCard).join('')}
          </div>

          <div class="org-trunk-v org-trunk-short"></div>

          <div class="org-seksi-grid">
            ${row2.map(renderSeksiCard).join('')}
          </div>
        </div>

        <div class="org-table-view" id="orgTableView" hidden>
          <div class="sk-table-wrap">
            <table class="sk-table">
              <thead>
                <tr>
                  <th class="col-center">NO.</th>
                  <th>JABATAN</th>
                  <th>NAMA</th>
                  <th>KET</th>
                </tr>
              </thead>
              <tbody>
                ${tableBodyHtml}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    `;
  }

  // --- Full Page Content Builders (all reading dynamically from CMS store) ---
  function buildProfilPage() {
    const p = cms.getData().profil;
    const s = cms.getData().settings;
    const chapters = p.chapters || [];

    const timelineHtml = (p.timeline || [])
      .map(
        (t) => `
        <div class="timeline-item">
          <span class="timeline-year">${escHtml(t.year)}</span>
          <div class="timeline-text">
            <strong>${escHtml(t.title)}</strong>
            <p>${escHtml(t.desc)}</p>
          </div>
        </div>
      `
      )
      .join('');

    const statsHtml = (p.stats || [])
      .map(
        (st) => `
        <div class="info-stat-card">
          <span class="stat-label">${escHtml(st.label)}</span>
          <strong class="stat-val">${escHtml(st.val)}</strong>
        </div>
      `
      )
      .join('');

    const chaptersHtml = chapters
      .map((ch) => {
        let extra = '';
        if (ch.num === '02') {
          extra = `
            <blockquote class="quran-callout">
              <span class="quran-callout-label">Salah satu potongan ayat yang sangat terkenal menggunakan kata ini adalah Surah Thaha ayat 132:</span>
              <p class="quran-arabic" dir="rtl" lang="ar">&hellip; وَالْعَاقِبَةُ لِلتَّقْوَىٰ</p>
              <p class="quran-latin">&ldquo;&hellip;wal-&rsquo;&#257;qibatu lit-taqw&#257;.&rdquo;</p>
              <p class="quran-meaning">
                Artinya: &ldquo;&hellip;Dan akibat (yang baik di akhirat) adalah bagi orang yang bertakwa.&rdquo; <strong>(QS. Thaha: 132)</strong>
              </p>
            </blockquote>
            ${
              ch.archiveNote
                ? `<div class="archive-note-box"><div class="archive-note-badge">Catatan Arsip 4 Agustus 1888</div><p>${escHtml(ch.archiveNote)}</p></div>`
                : ''
            }
          `;
        } else if (ch.num === '03') {
          extra = `
            <div class="four-rooms-grid">
              <div class="room-card">
                <span class="room-badge">Ruang 1 &middot; Tengah</span>
                <h4>Ruang Utama Shalat</h4>
                <p>Ruangan bagian tengah adalah ruangan utama masjid yang digunakan sebagai tempat ibadah shalat utama; ruangan ini lebih luas dari ruang lainnya.</p>
              </div>
              <div class="room-card">
                <span class="room-badge">Ruang 2 &middot; Utara</span>
                <h4>Ruang Jamaah Wanita</h4>
                <p>Di bagian utara terdapat ruang yang dikhususkan untuk jamaah wanita agar dapat beribadah dengan nyaman dan terjaga.</p>
              </div>
              <div class="room-card">
                <span class="room-badge">Ruang 3 &middot; Selatan</span>
                <h4>Ruang Pengajaran Al-Qur&rsquo;an</h4>
                <p>Ruangan bagian selatan biasanya digunakan untuk kegiatan pengajaran mengaji Al-Qur&rsquo;an, terutama pendidikan baca tulis Al-Qur&rsquo;an untuk anak-anak.</p>
              </div>
              <div class="room-card">
                <span class="room-badge">Ruang 4 &middot; Depan</span>
                <h4>Serambi Depan Terbuka</h4>
                <p>Berfungsi sebagai perluasan tempat ibadah terutama pada shalat Jumat, sekaligus tempat musyawarah, peringatan hari besar keagamaan, serta tradisi kenduri atau doa keselamatan secara komunal.</p>
              </div>
            </div>
          `;
        } else if (ch.num === '04') {
          extra = `
            <div class="mustaka-symbols-grid">
              <div class="symbol-card">
                <span class="symbol-kicker">Simbol Tauhid</span>
                <h4>Bentuk Gada Tegak</h4>
                <p>Mustaka berbentuk tradisional menyerupai gada (senjata pewayangan) yang berdiri tegak sebagai simbol <strong>tauhid (keesaan Allah SWT)</strong>, dikelilingi ragam hias yang menyimbolkan nama harum bagi orang yang beriman dan bertauhid.</p>
              </div>
              <div class="symbol-card">
                <span class="symbol-kicker">Keutamaan Diri</span>
                <h4>Ornamen Daun Kluwih</h4>
                <p>Di sekeliling gada terdapat ornamen seperti <strong>daun kluwih</strong> yang melambangkan sifat <strong>linuwih (kelebihan)</strong> &mdash; pribadi yang berilmu, bertakwa, dan membawa kebaikan serta disukai banyak orang.</p>
              </div>
              <div class="symbol-card">
                <span class="symbol-kicker">Keseimbangan Hubungan</span>
                <h4>Hiasan Daun &ldquo;Nanas&rdquo; (Annas)</h4>
                <p>Berasal dari kata <em>annas</em> (manusia), melambangkan bahwa insan yang linuwih adalah yang paling dekat dengan Allah serta mampu menjaga hubungan dengan Allah (<strong>hablumminallah</strong>) dan hubungan sesama manusia (<strong>hablumminannas</strong>).</p>
              </div>
            </div>
            ${
              ch.odcbNote
                ? `<div class="odcb-callout"><div class="odcb-callout-head"><span class="org-pill-gold">Rencana Pelestarian Cagar Budaya (ODCB)</span></div><p>${escHtml(ch.odcbNote)}</p></div>`
                : ''
            }
          `;
        }

        return `
          <section class="history-chapter">
            <div class="chapter-heading">
              <span class="chapter-num">${escHtml(ch.num)}</span>
              <div>
                <span class="chapter-tag">${escHtml(ch.tag)}</span>
                <h3>${escHtml(ch.title)}</h3>
              </div>
            </div>
            ${formatParagraphs(ch.body)}
            ${extra}
          </section>
        `;
      })
      .join('');

    return `
      <div class="page-grid-2 profil-top-grid">
        <div class="page-panel">
          <span class="panel-kicker">PROFIL &amp; WARISAN SEJARAH</span>
          <h3>${escHtml(s.namaMasjid)}</h3>
          <p class="panel-lead">${escHtml(p.lead)}</p>
          <div class="history-timeline">${timelineHtml}</div>
        </div>

        <div class="page-stack">
          <div class="page-photo-card">
            <img src="assets/hero-mosque.jpg" alt="Masjid Littaqwa Plandi - Jombang" />
            <div class="page-photo-caption">
              <strong>Masjid &ldquo;Littaqwa&rdquo; &mdash; Masjid Tertua di Desa Plandi</strong>
              <span>${escHtml(s.alamat)}</span>
            </div>
          </div>

          <div class="info-stat-grid">${statsHtml}</div>

          <div class="page-cta-strip">
            <div>
              <strong>Susunan Takmir Periode 2026&ndash;2030</strong>
              <p>Lihat bagan lengkap kepengurusan Masjid Littaqwa.</p>
            </div>
            <button type="button" class="btn-detail" data-page="kepengurusan">Lihat Kepengurusan &rarr;</button>
          </div>
        </div>
      </div>

      <article class="history-article">
        <div class="history-article-header">
          <span class="org-banner-kicker">DOKUMENTASI SEJARAH RESMI</span>
          <h2>Sejarah Masjid Littaqwa Plandi Jombang</h2>
          <p>Jejak perjuangan, literasi Islam, arsitektur empat ruang, filosofi mustaka, dan peran Masjid Littaqwa bagi masyarakat Desa Plandi.</p>
        </div>
        <div class="history-article-body">${chaptersHtml}</div>
      </article>
    `;
  }

  function buildKeuanganPage() {
    const keu = cms.getData().keuangan;
    const sum = cms.getKeuanganSummary(keu);

    const kpiHtml = sum.cards
      .map(
        (s) => `
          <div class="kpi-card kpi-${s.tone}">
            <span class="kpi-label">${escHtml(s.label)}</span>
            <strong class="kpi-amount">${escHtml(s.amount)}</strong>
            <span class="kpi-note">${escHtml(s.note)}</span>
          </div>
        `
      )
      .join('');

    const rowsHtml = (keu.transaksi || [])
      .map(
        (t) => `
          <tr>
            <td data-label="Tanggal" class="col-date">${escHtml(t.tgl)}</td>
            <td data-label="Uraian" class="col-bold col-uraian">${escHtml(t.uraian)}</td>
            <td data-label="Kategori"><span class="soft-pill">${escHtml(t.kategori)}</span></td>
            <td data-label="Nominal" class="col-right col-nominal ${t.tipe === 'in' ? 'amt-in' : 'amt-out'}"><span class="nominal-val">${t.tipe === 'in' ? '+' : '-'} ${cms.formatRupiah(t.jumlah)}</span></td>
          </tr>
        `
      )
      .join('');

    return `
      <div class="kpi-grid">${kpiHtml}</div>
      <div class="page-panel">
        <div class="panel-header-row">
          <div>
            <h3>Rincian Mutasi Kas &mdash; ${escHtml(keu.periode)}</h3>
            <p class="panel-sub">Pembaruan terakhir: ${escHtml(keu.updated)} · Bendahara Masjid Littaqwa</p>
          </div>
          <button type="button" class="btn-outline-emerald" id="pagePrintBtn">Cetak Laporan</button>
        </div>
        <div class="sk-table-wrap keuangan-table-wrap">
          <table class="sk-table keuangan-table">
            <thead>
              <tr>
                <th>TANGGAL</th>
                <th>URAIAN TRANSAKSI</th>
                <th>KATEGORI</th>
                <th class="col-right">NOMINAL</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function buildSelapananWaHref(item) {
    const title = (item.title || 'Pengajian Rutin Selapanan').replace(/\n/g, ' ');
    const lines = [
      'Assalamu’alaikum Warahmatullahi Wabarakatuh.',
      '',
      `Hadirilah *${title}* Masjid Littaqwa Plandi - Jombang:`,
      `• Bersama : ${item.ustadz || '-'}`,
      `• Hari/Tanggal : ${item.day}, ${item.num} ${item.month} 2026`,
      `• Waktu : ${item.time}`,
      `• Tempat : ${item.location}`,
      item.dimeriahkan ? `• Dimeriahkan Oleh : ${item.dimeriahkan}` : '',
      '',
      'Mari hadir bersama keluarga dan jamaah. Jazakumullahu khairan katsiran.',
      'Wassalamu’alaikum Warahmatullahi Wabarakatuh.'
    ].filter(Boolean);
    return `https://wa.me/?text=${encodeURIComponent(lines.join('\n'))}`;
  }

  function openPosterLightbox(src, caption) {
    const existing = document.getElementById('posterLightbox');
    if (existing) existing.remove();
    const el = document.createElement('div');
    el.id = 'posterLightbox';
    el.className = 'poster-lightbox';
    el.setAttribute('role', 'dialog');
    el.setAttribute('aria-modal', 'true');
    el.innerHTML = `
      <div class="poster-lightbox-card">
        <div class="poster-lightbox-head">
          <strong>${escHtml(caption || 'Poster Kegiatan Masjid Littaqwa')}</strong>
          <button type="button" class="poster-lightbox-close" aria-label="Tutup">&times;</button>
        </div>
        <div class="poster-lightbox-body">
          <img src="${escHtml(src)}" alt="${escHtml(caption || 'Poster Kegiatan')}" />
        </div>
      </div>
    `;
    const close = () => {
      document.removeEventListener('keydown', onKey);
      el.remove();
    };
    const onKey = (e) => {
      if (e.key === 'Escape') close();
    };
    document.addEventListener('keydown', onKey);
    el.addEventListener('click', (e) => {
      if (e.target === el) close();
    });
    const closeBtn = el.querySelector('.poster-lightbox-close');
    if (closeBtn) closeBtn.addEventListener('click', close);
    document.body.appendChild(el);
  }

  function buildKegiatanPage(focusIndex = null) {
    const slides = cms.getData().kegiatan || [];
    const indexed = slides.map((item, idx) => ({ item, idx }));
    const selapananList = indexed.filter(({ item }) => /selapanan/i.test(item.kategori || '') || /selapanan/i.test(item.title || ''));
    const otherList = indexed.filter(({ item }) => !(/selapanan/i.test(item.kategori || '') || /selapanan/i.test(item.title || '')));

    let featuredHtml = '';
    if (focusIndex !== null && slides[focusIndex]) {
      const f = slides[focusIndex];
      const isPoster = /selapanan/i.test(f.kategori || '') || /selapanan/i.test(f.img || '');
      featuredHtml = `
        <div class="featured-event-card${isPoster ? ' is-poster-featured' : ''}">
          <div class="featured-event-img">
            <img src="${escHtml(f.img)}" alt="${escHtml(f.title.replace(/\n/g, ' '))}" />
          </div>
          <div class="featured-event-body">
            <span class="soft-pill">${escHtml(f.kategori)}</span>
            <h3>${escHtml(f.title.replace(/\n/g, ' '))}</h3>
            <p class="panel-text">${escHtml(f.detail)}</p>
            <div class="event-detail-meta">
              <div><strong>Tanggal:</strong> ${escHtml(f.day)}, ${escHtml(f.num)} ${escHtml(f.month)} 2026</div>
              <div><strong>Waktu:</strong> ${escHtml(f.time)}</div>
              <div><strong>Lokasi:</strong> ${escHtml(f.location)}</div>
              <div><strong>Pemateri / PIC:</strong> ${escHtml(f.ustadz)}</div>
              ${f.dimeriahkan ? `<div><strong>Dimeriahkan:</strong> ${escHtml(f.dimeriahkan)}</div>` : ''}
            </div>
          </div>
        </div>
      `;
    }

    const selapananSectionHtml = selapananList.length
      ? `
        <div class="selapanan-section">
          <div class="selapanan-header">
            <div>
              <span class="org-pill-gold">AGENDA UNGGULAN &middot; PENGAJIAN RUTIN SELAPANAN</span>
              <h3>Jadwal Pengajian Rutin Selapanan Masjid Littaqwa</h3>
              <p>Pengajian umum rutin selapanan bersama para kiai dan ustadz, dimeriahkan Group Banjari Remaja Masjid Littaqwa Plandi Jombang.</p>
            </div>
          </div>
          <div class="selapanan-grid">
            ${selapananList
              .map(({ item, idx }) => {
                const fullCaption = `${item.title.replace(/\n/g, ' ')} — ${item.ustadz} (${item.day}, ${item.num} ${item.month} 2026)`;
                return `
                  <article class="selapanan-card${focusIndex === idx ? ' is-highlighted' : ''}">
                    <button type="button" class="selapanan-poster-btn" data-poster-src="${escHtml(item.img)}" data-poster-caption="${escHtml(fullCaption)}" aria-label="Perbesar poster ${escHtml(item.ustadz)}">
                      <img src="${escHtml(item.img)}" alt="${escHtml(fullCaption)}" />
                      <span class="selapanan-zoom-pill">&#128269; Lihat Poster Penuh</span>
                    </button>
                    <div class="selapanan-card-body">
                      <div class="selapanan-card-badges">
                        <span class="soft-pill">${escHtml(item.kategori)}</span>
                        <span class="selapanan-date-pill">${escHtml(item.day)}, ${escHtml(item.num)} ${escHtml(item.month)} 2026</span>
                      </div>
                      <h4>${escHtml(item.title.replace(/\n/g, ' '))}</h4>
                      <div class="selapanan-speaker">
                        <span>Bersama:</span>
                        <strong>${escHtml(item.ustadz)}</strong>
                      </div>
                      <ul class="selapanan-meta-list">
                        <li><strong>Waktu:</strong> ${escHtml(item.time)}</li>
                        <li><strong>Tempat:</strong> ${escHtml(item.location)}</li>
                        ${item.dimeriahkan ? `<li><strong>Dimeriahkan:</strong> ${escHtml(item.dimeriahkan)}</li>` : ''}
                      </ul>
                      <div class="selapanan-card-actions">
                        <button type="button" class="btn-outline-emerald" data-poster-src="${escHtml(item.img)}" data-poster-caption="${escHtml(fullCaption)}">Perbesar Poster</button>
                        <a href="${buildSelapananWaHref(item)}" target="_blank" rel="noopener" class="btn-wa-remind">
                          <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 2a8 8 0 0 0-6.8 12.2L2 18l3.9-1.1A8 8 0 1 0 10 2Zm4.4 11.2c-.2.5-1.1 1-1.5 1.1-.4.1-.9.1-1.5-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.9-2 .2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.5c-.2.2-.3.3-.1.6.2.4.9 1.5 2 2.4 1.3 1.1 2.4 1.5 2.7 1.6.3.1.5.1.7-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.5.3.1.2.1.7-.1 1.2Z"/></svg>
                          <span>Bagikan WA</span>
                        </a>
                      </div>
                    </div>
                  </article>
                `;
              })
              .join('')}
          </div>
        </div>
      `
      : '';

    const cardsHtml = otherList
      .map(
        ({ item, idx }) => `
        <article class="activity-card${focusIndex === idx ? ' is-highlighted' : ''}">
          <div class="activity-card-img">
            <img src="${escHtml(item.img)}" alt="${escHtml(item.title.replace(/\n/g, ' '))}" />
            <span class="activity-date-badge">${escHtml(item.day)}, ${escHtml(item.num)} ${escHtml(item.month)}</span>
          </div>
          <div class="activity-card-body">
            <span class="soft-pill">${escHtml(item.kategori)}</span>
            <h4>${escHtml(item.title.replace(/\n/g, ' '))}</h4>
            <p>${escHtml(item.detail)}</p>
            <div class="activity-meta-foot">
              <span>${escHtml(item.time)}</span>
              <span>&bull;</span>
              <span>${escHtml(item.location)}</span>
            </div>
            <div class="activity-pic">Pemateri / PIC: <strong>${escHtml(item.ustadz)}</strong></div>
          </div>
        </article>
      `
      )
      .join('');

    return `
      ${featuredHtml}
      ${selapananSectionHtml}
      <div class="section-subheading">
        <h3>Agenda Kegiatan Masjid Littaqwa Lainnya</h3>
        <p>Ikuti berbagai kegiatan dakwah, pendidikan, dan sosial bersama jamaah.</p>
      </div>
      <div class="activity-grid">${cardsHtml}</div>
    `;
  }

  function buildImamRowsHtml() {
    const imamList = cms.getData().imam || [];
    return imamList
      .map((row) => {
        const badgeClass =
          row.status === 'Berlangsung'
            ? 'status-pill-active'
            : row.status === 'Selesai'
            ? 'status-pill-done'
            : 'status-pill-next';
        return `
          <tr class="${row.status === 'Berlangsung' || row.status === 'Berikutnya' ? 'row-highlight' : ''}">
            <td class="col-bold">${escHtml(row.waktu)}</td>
            <td class="col-bold">${escHtml(row.jam)}</td>
            <td class="col-bold">${escHtml(row.imam)}</td>
            <td>${escHtml(row.imamBadal || '-')}</td>
            <td>${escHtml(row.muadzin)}</td>
            <td><span class="${badgeClass}">${escHtml(row.status)}</span></td>
          </tr>
        `;
      })
      .join('');
  }

  function buildImamPage() {
    renderPrayerSchedule();
    const rowsHtml = buildImamRowsHtml();
    return `
      <div class="page-panel">
        <div class="panel-header-row">
          <div>
            <h3>Imam &amp; Muadzin Sholat Maktubah (5 Waktu)</h3>
            <p class="panel-sub"><span data-live-date>${formatIndonesianDate(new Date())}</span> &middot; Masjid Littaqwa, Plandi - Jombang</p>
          </div>
          <span class="org-pill-gold">Waktu Sholat Kab. Jombang (Kemenag)</span>
        </div>
        <div class="sk-table-wrap">
          <table class="sk-table">
            <thead>
              <tr>
                <th>WAKTU SHOLAT</th>
                <th>JAM</th>
                <th>IMAM UTAMA</th>
                <th>IMAM BADAL</th>
                <th>MUADZIN</th>
                <th>STATUS</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function buildKhotibPage() {
    const kh = cms.getData().khotib;
    const petugas = kh.petugas || [];
    const bulanList = kh.bulan || [];
    const byNo = {};
    petugas.forEach((p) => {
      byNo[Number(p.no)] = p;
    });

    const now = new Date();
    const curMonthIdx = now.getMonth();
    const schedYear = Number(kh.tahun || 2027);
    const { nearest, following } = getUpcomingFridays(kh);

    const buildSpotlightCard = (entry, isFollowing) => `
      <div class="khotib-spotlight${isFollowing ? ' is-following-card' : ''}">
        <div class="khotib-spotlight-top">
          <div class="khotib-spotlight-badges">
            <span class="${isFollowing ? 'org-pill-outline-gold' : 'org-pill-gold'}">${escHtml(entry.heading)} &middot; ${escHtml(entry.countdown)}</span>
            ${isFollowing ? '<span class="khotib-prep-tag">Persiapan Petugas</span>' : ''}
          </div>
          <span class="khotib-spot-date">${escHtml(entry.dateLabel)}</span>
        </div>
        <div class="khotib-spotlight-left">
          <h3>${escHtml(entry.khotib)}</h3>
          <p>Khotib / Imam Sholat Jum&rsquo;at (No. ${entry.kCode})${entry.pasaran ? ` &middot; Pasaran <strong>${escHtml(entry.pasaran)}</strong>` : ''}</p>
        </div>
        <div class="khotib-spotlight-meta">
          <div class="khotib-spot-chip">
            <span>Bilal (No. ${entry.bCode})</span>
            <strong>${escHtml(entry.bilal)}</strong>
          </div>
          <div class="khotib-spot-chip">
            <span>Muadzin (No. ${entry.mCode})</span>
            <strong>${escHtml(entry.muadzin)}</strong>
          </div>
        </div>
        <div class="khotib-spotlight-actions">
          <a href="${buildFridayWaHref(entry, kh)}" target="_blank" rel="noopener" class="btn-spot-wa">
            <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 2a8 8 0 0 0-6.8 12.2L2 18l3.9-1.1A8 8 0 1 0 10 2Zm4.4 11.2c-.2.5-1.1 1-1.5 1.1-.4.1-.9.1-1.5-.1-.4-.1-.9-.3-1.5-.6-2.6-1.1-4.3-3.8-4.4-4-.1-.2-1-1.4-1-2.6 0-1.2.6-1.8.9-2 .2-.2.5-.3.7-.3h.5c.2 0 .4 0 .6.5l.8 1.9c.1.2.1.4 0 .6l-.4.5c-.2.2-.3.3-.1.6.2.4.9 1.5 2 2.4 1.3 1.1 2.4 1.5 2.7 1.6.3.1.5.1.7-.1l.8-.9c.2-.2.4-.2.6-.1l1.8.9c.2.1.4.2.5.3.1.2.1.7-.1 1.2Z"/></svg>
            <span>Ingatkan Petugas via WA</span>
          </a>
          <button type="button" class="btn-spot-copy" data-copy-friday="${entry.kind}">Salin Pengingat</button>
        </div>
      </div>
    `;

    const highlightHtml = `
      <div class="khotib-dual-spotlight">
        ${buildSpotlightCard(nearest, false)}
        ${buildSpotlightCard(following, true)}
      </div>
    `;

    const isMatchingUpcomingRow = (bIdx, tgl) => {
      if (nearest.year === schedYear && nearest.monthIdx === bIdx && nearest.dayNum === Number(tgl)) {
        return 'nearest';
      }
      if (following.year === schedYear && following.monthIdx === bIdx && following.dayNum === Number(tgl)) {
        return 'following';
      }
      return '';
    };

    const petugasRowsHtml = petugas
      .map(
        (p) => `
        <tr>
          <td class="col-center col-bold">${escHtml(p.no)}</td>
          <td class="col-bold col-khotib-cell">${escHtml(p.khotib)}</td>
          <td class="col-bilal-cell">${escHtml(p.bilal)}</td>
          <td class="col-muadzin-cell">${escHtml(p.muadzin || '—')}</td>
          <td class="col-center"><span class="soft-pill">${escHtml(p.ket)}</span></td>
        </tr>
      `
      )
      .join('');

    const calendarCardsHtml = bulanList
      .map((b) => {
        const isCurrentMonth = b.index === curMonthIdx;
        const rowsHtml = b.rows
          .map((r) => {
            if (r.special) {
              return `
                <tr class="jm-special-row">
                  <td class="jm-tgl is-red">${escHtml(r.tgl)}</td>
                  <td colspan="4" class="jm-special-label">${escHtml(r.special)}</td>
                </tr>
              `;
            }
            const pk = byNo[r.k] || {};
            const pb = byNo[r.b] || {};
            const pm = byNo[r.m] || {};
            const weton = getJavanesePasaran(new Date(schedYear, b.index, Number(r.tgl)));
            const matchType = isMatchingUpcomingRow(b.index, r.tgl);
            const rowClass = matchType === 'nearest' ? ' class="jm-row-nearest"' : matchType === 'following' ? ' class="jm-row-following"' : '';
            const tip = `Jum’at ${weton} | Khotib: ${pk.khotib || '-'} | Bilal: ${pb.bilal || '-'} | Muadzin: ${pm.muadzin || '-'}`;
            return `
              <tr${rowClass} title="${escHtml(tip)}">
                <td class="jm-tgl">${escHtml(r.tgl)}</td>
                <td class="jm-weton">${escHtml(weton)}</td>
                <td class="jm-k">${escHtml(r.k)}</td>
                <td class="jm-b">${escHtml(r.b)}</td>
                <td class="jm-m">${escHtml(r.m)}</td>
              </tr>
            `;
          })
          .join('');
        return `
          <div class="jm-month-card${isCurrentMonth ? ' is-current-month' : ''}">
            <div class="jm-month-head">
              <span>${escHtml(b.nama)}</span>
              ${isCurrentMonth ? '<span class="jm-now-pill">Bulan Ini</span>' : ''}
            </div>
            <table class="jm-month-table">
              <thead>
                <tr>
                  <th>TGL</th>
                  <th>WETON</th>
                  <th class="jm-th-k">KHT</th>
                  <th class="jm-th-b">BLL</th>
                  <th class="jm-th-m">MDZ</th>
                </tr>
              </thead>
              <tbody>${rowsHtml}</tbody>
            </table>
          </div>
        `;
      })
      .join('');

    const monthFilterOpts = [
      '<option value="all">Semua Bulan (Januari – Desember)</option>',
      ...bulanList.map(
        (b) => `<option value="${b.index}"${b.index === curMonthIdx ? ' selected' : ''}>${escHtml(b.nama)} ${escHtml(kh.tahun || '2027')}</option>`
      )
    ].join('');

    const fullNameRowsHtml = bulanList
      .flatMap((b) =>
        b.rows.map((r) => {
          if (r.special) {
            return `
              <tr class="jm-full-special" data-month-idx="${b.index}">
                <td class="col-bold">${escHtml(r.tgl)} ${escHtml(b.nama)}</td>
                <td colspan="4" class="jm-special-label">${escHtml(r.special)}</td>
              </tr>
            `;
          }
          const pk = byNo[r.k] || {};
          const pb = byNo[r.b] || {};
          const pm = byNo[r.m] || {};
          const weton = getJavanesePasaran(new Date(schedYear, b.index, Number(r.tgl)));
          const matchType = isMatchingUpcomingRow(b.index, r.tgl);
          const tagHtml =
            matchType === 'nearest'
              ? ' <span class="jm-inline-tag is-nearest">Terdekat</span>'
              : matchType === 'following'
              ? ' <span class="jm-inline-tag is-following">Jum’at Depan</span>'
              : '';
          return `
            <tr data-month-idx="${b.index}"${matchType ? ` class="jm-full-${matchType}"` : ''}>
              <td class="col-bold">${escHtml(r.tgl)} ${escHtml(b.nama)}${tagHtml}</td>
              <td class="col-bold">${escHtml(pk.khotib || '-')} <span class="code-mini">(${r.k})</span></td>
              <td>${escHtml(pb.bilal || '-')} <span class="code-mini">(${r.b})</span></td>
              <td>${escHtml(pm.muadzin || '-')} <span class="code-mini">(${r.m})</span></td>
              <td class="col-center"><span class="soft-pill">${escHtml(weton)}</span></td>
            </tr>
          `;
        })
      )
      .join('');

    return `
      <!-- Header Khusus Cetak A4 -->
      <div class="khotib-print-banner">
        <h2>JADWAL IMAM, KHATIB, BILAL &amp; MUADZIN SHOLAT JUM&rsquo;AT TAHUN ${escHtml(kh.tahun || '2027')}</h2>
        <p>Masjid Littaqwa, Plandi &ndash; Jombang &middot; Lengkap Kalender 12 Bulan &amp; Weton Pasaran Jawa</p>
      </div>

      ${highlightHtml}

      <!-- Bagian 1: Daftar 10 Petugas -->
      <div class="page-panel khotib-panel">
        <div class="panel-header-row">
          <div>
            <h3>Daftar Imam, Khatib, Bilal &amp; Muadzin Sholat Jum&rsquo;at</h3>
            <p class="panel-sub">Kode nomor 1&ndash;10 mengacu pada tabel kalender jadwal bulanan di bawah.</p>
          </div>
          <div class="khotib-action-group">
            <button type="button" class="btn-admin-primary btn-khotib-png" id="khotibDownloadPngBtn">&#11015; Unduh Poster (PNG)</button>
            <button type="button" class="btn-outline-emerald" id="pagePrintBtn">&#128424; Cetak Jadwal</button>
          </div>
        </div>
        <div class="sk-table-wrap">
          <table class="sk-table khotib-officers-table">
            <thead>
              <tr>
                <th class="col-center">NO.</th>
                <th>KHOTIB / IMAM</th>
                <th>BILAL</th>
                <th>MUADZIN</th>
                <th class="col-center">KET. (PASARAN)</th>
              </tr>
            </thead>
            <tbody>${petugasRowsHtml}</tbody>
          </table>
        </div>
      </div>

      <!-- Bagian 2: Jadwal 12 Bulan (Kalender Kode + Daftar Nama Lengkap) -->
      <div class="page-panel khotib-panel">
        <div class="panel-header-row">
          <div>
            <h3>Jadwal Sholat Jum&rsquo;at Tahun ${escHtml(kh.tahun || '2027')} (Januari &ndash; Desember)</h3>
            <p class="panel-sub">WETON = Pasaran Jawa &middot; KHT = Khotib/Imam &middot; BLL = Bilal &middot; MDZ = Muadzin (arahkan kursor pada baris untuk lihat nama, atau pilih mode <strong>Daftar Nama</strong>).</p>
          </div>
          <div class="khotib-view-switch" role="tablist" aria-label="Mode tampilan jadwal Jumat">
            <button type="button" class="khotib-switch-btn active" data-khotib-view="calendar" aria-selected="true">Kalender 12 Bulan</button>
            <button type="button" class="khotib-switch-btn" data-khotib-view="names" aria-selected="false">Daftar Nama</button>
          </div>
        </div>

        <div id="khotibCalendarView" class="jm-calendar-grid">
          ${calendarCardsHtml}
        </div>

        <div id="khotibNamesView" hidden>
          <div class="khotib-filter-bar">
            <label for="khotibMonthFilter">Tampilkan Bulan:</label>
            <select id="khotibMonthFilter">${monthFilterOpts}</select>
          </div>
          <div class="sk-table-wrap">
            <table class="sk-table" id="khotibFullTable">
              <thead>
                <tr>
                  <th>TANGGAL JUM&rsquo;AT</th>
                  <th>KHOTIB / IMAM</th>
                  <th>BILAL</th>
                  <th>MUADZIN</th>
                  <th class="col-center">PASARAN</th>
                </tr>
              </thead>
              <tbody>${fullNameRowsHtml}</tbody>
            </table>
          </div>
        </div>

        <div class="khotib-notice-box">
          <strong>Catatan:</strong> ${escHtml(kh.catatan).replace(/628563069703/g, '<a href="https://wa.me/628563069703" target="_blank" rel="noopener" style="color:#0d4a2b;text-decoration:underline;font-weight:800;">628563069703</a>')}
        </div>
      </div>
    `;
  }

  function buildArsipPage() {
    const arsipList = cms.getData().arsip || [];
    const sekList = (cms.getData().takmir.sekretaris.anggota || []).map((a) => a.nama).join(', ');
    const rowsHtml = arsipList
      .map(
        (row, idx) => `
        <tr>
          <td class="col-center">${idx + 1}</td>
          <td class="col-bold">${escHtml(row.nomor)}</td>
          <td>${escHtml(row.tanggal)}</td>
          <td>${escHtml(row.perihal)}</td>
          <td><span class="soft-pill">${escHtml(row.jenis)}</span></td>
          <td><span class="org-badge-koor">${escHtml(row.status)}</span></td>
          <td class="col-center">
            <button type="button" class="btn-dl-png" data-public-dl-arsip="${idx}">Unduh PNG</button>
          </td>
        </tr>
      `
      )
      .join('');

    return `
      <div class="page-panel">
        <div class="panel-header-row">
          <div>
            <h3>Arsip Surat Resmi Sekretariat Takmir</h3>
            <p class="panel-sub">Penanggung jawab: Sekretaris Takmir (${escHtml(sekList)})</p>
          </div>
          <div class="panel-btn-group">
            <button type="button" class="btn-detail" data-public-dl-blank="surat">Unduh Template Surat (PNG)</button>
            <button type="button" class="btn-outline-emerald" data-page="undangan">Undangan &amp; Proposal</button>
            <button type="button" class="btn-outline-emerald" data-page="lpj">Lihat LPJ</button>
          </div>
        </div>
        <div class="sk-table-wrap">
          <table class="sk-table">
            <thead>
              <tr>
                <th class="col-center">NO.</th>
                <th>NOMOR SURAT</th>
                <th>TANGGAL</th>
                <th>PERIHAL</th>
                <th>KATEGORI</th>
                <th>STATUS</th>
                <th class="col-center">TEMPLATE</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function buildUndanganPage() {
    const list = cms.getData().undangan || [];
    const cardsHtml = list
      .map(
        (item, idx) => `
        <article class="doc-card">
          <div class="doc-card-top">
            <span class="soft-pill">${escHtml(item.jenis)}</span>
            <span class="org-badge-koor">${escHtml(item.status)}</span>
          </div>
          <h4>${escHtml(item.judul)}</h4>
          <p>${escHtml(item.ringkas)}</p>
          <div class="doc-card-foot doc-card-foot-row">
            <span>${escHtml(item.tanggal)}</span>
            <button type="button" class="btn-dl-png" data-public-dl-undangan="${idx}">Unduh PNG</button>
          </div>
        </article>
      `
      )
      .join('');
    return `
      <div class="template-banner-strip">
        <div>
          <strong>Butuh Template Undangan Ber-KOP Resmi Masjid Littaqwa?</strong>
          <p>Unduh template gambar PNG HD siap tulis atau siap share WhatsApp langsung dalam 1 klik.</p>
        </div>
        <div class="panel-btn-group">
          <button type="button" class="btn-detail" data-public-dl-blank="undangan">Unduh Template Undangan (PNG)</button>
          <button type="button" class="btn-outline-emerald" data-public-dl-blank="kosong">Template Kosong (PNG)</button>
        </div>
      </div>
      <div class="doc-grid">${cardsHtml}</div>
    `;
  }

  function buildLpjPage() {
    const list = cms.getData().lpj || [];
    const cardsHtml = list
      .map(
        (item) => `
        <article class="doc-card">
          <div class="doc-card-top">
            <span class="soft-pill">${escHtml(item.penanggungJawab)}</span>
            <span class="org-badge-koor">${escHtml(item.status)}</span>
          </div>
          <h4>${escHtml(item.judul)}</h4>
          <p>${escHtml(item.ringkas)}</p>
          <div class="doc-card-foot">Periode: ${escHtml(item.tanggal)}</div>
        </article>
      `
      )
      .join('');
    return `<div class="doc-grid">${cardsHtml}</div>`;
  }

  function buildPengumumanPage(focusIndex = null) {
    const list = cms.getData().pengumuman || [];
    const itemsHtml = list
      .map(
        (ann, idx) => `
        <article class="announcement-full-card${focusIndex === idx ? ' is-highlighted' : ''}">
          <div class="announcement-full-thumb">
            <img src="${escHtml(ann.img)}" alt="${escHtml(ann.title)}" />
          </div>
          <div class="announcement-full-body">
            <span class="soft-pill">${escHtml(ann.date)}</span>
            <h3>${escHtml(ann.title)}</h3>
            <p>${escHtml(ann.body)}</p>
            <div class="announcement-points">
              ${(ann.highlights || [])
                .map(
                  (h) => `
                    <div class="announcement-point">
                      <strong>${escHtml(h.label)}</strong>
                      <span>${escHtml(h.value)}</span>
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>
        </article>
      `
      )
      .join('');
    return `<div class="announcement-full-list">${itemsHtml}</div>`;
  }

  function buildKontakPage() {
    const s = cms.getData().settings;
    return `
      <div class="page-grid-2">
        <div class="page-panel">
          <span class="panel-kicker">SEKRETARIAT TAKMIR</span>
          <h3>Hubungi Masjid Littaqwa</h3>
          <p class="panel-text">
            Untuk keperluan koordinasi kajian, zakat/infaq, penggunaan fasilitas masjid, maupun surat-menyurat, silakan menghubungi Sekretariat Takmir Masjid Littaqwa Plandi - Jombang.
          </p>
          <div class="contact-detail-list">
            <div class="contact-detail-card">
              <strong>Alamat Masjid</strong>
              <span>${escHtml(s.alamatLengkap)}</span>
            </div>
            <div class="contact-detail-card">
              <strong>Telepon / WhatsApp Sekretariat</strong>
              <span>${escHtml(s.telepon)}</span>
            </div>
            <div class="contact-detail-card">
              <strong>Jam Layanan Sekretariat</strong>
              <span>${escHtml(s.jamLayanan)}</span>
            </div>
            <div class="contact-detail-card">
              <strong>Media Resmi</strong>
              <span>${escHtml(s.mediaResmi)}</span>
            </div>
          </div>
        </div>

        <div class="page-photo-card">
          <img src="assets/hero-mosque.jpg" alt="Lokasi Masjid Littaqwa Plandi - Jombang" />
          <div class="page-photo-caption">
            <strong>Terbuka untuk Seluruh Jamaah</strong>
            <span>&ldquo;${escHtml(s.motto)}&rdquo;</span>
          </div>
        </div>
      </div>
    `;
  }

  function buildSearchPage(query) {
    const q = query.trim().toLowerCase();
    const data = cms.getData();
    const searchable = [
      {
        key: 'profil',
        title: 'Profil & Sejarah Masjid Littaqwa',
        text: `${data.profil.lead} ${(data.profil.chapters || []).map((c) => `${c.title} ${c.body}`).join(' ')} kiyai sadrani diponegoro mustaka thaha schmalhausen odcb`.toLowerCase()
      },
      {
        key: 'kepengurusan',
        title: 'Kepengurusan Masjid (Susunan Takmir)',
        text: JSON.stringify(data.takmir).toLowerCase() + ' takmir pengurus struktur bagan nadhir ketua sekretaris bendahara'
      },
      {
        key: 'keuangan',
        title: 'Laporan Keuangan Masjid',
        text: JSON.stringify(data.keuangan).toLowerCase() + ' kas infaq saldo pemasukan pengeluaran bendahara'
      },
      {
        key: 'kegiatan',
        title: 'Kegiatan Masjid',
        text: JSON.stringify(data.kegiatan).toLowerCase()
      },
      {
        key: 'imam',
        title: 'Jadwal Sholat & Imam 5 Waktu',
        text: JSON.stringify(data.imam).toLowerCase() + ' sholat subuh dzuhur ashar maghrib isya'
      },
      {
        key: 'khotib',
        title: 'Jadwal Khotib & Bilal Jumat',
        text: JSON.stringify(data.khotib).toLowerCase() + ' jumat khutbah'
      },
      { key: 'arsip', title: 'Arsip Surat Masjid', text: JSON.stringify(data.arsip).toLowerCase() },
      { key: 'undangan', title: 'Undangan & Proposal Kegiatan', text: JSON.stringify(data.undangan).toLowerCase() },
      { key: 'lpj', title: 'Laporan Pertanggungjawaban (LPJ)', text: JSON.stringify(data.lpj).toLowerCase() },
      { key: 'pengumuman', title: 'Pengumuman Jamaah', text: JSON.stringify(data.pengumuman).toLowerCase() },
      { key: 'kontak', title: 'Kontak & Lokasi Masjid', text: JSON.stringify(data.settings).toLowerCase() + ' alamat telepon whatsapp' }
    ];

    const matches = searchable.filter((entry) => entry.title.toLowerCase().includes(q) || entry.text.includes(q));

    if (matches.length === 0) {
      return `
        <div class="page-panel empty-search">
          <h3>Tidak ditemukan hasil untuk &ldquo;${escHtml(query)}&rdquo;</h3>
          <p>Coba gunakan kata kunci lain seperti <strong>takmir</strong>, <strong>kajian</strong>, <strong>keuangan</strong>, <strong>imam</strong>, <strong>ramadhan</strong>, atau nama pengurus.</p>
          <button type="button" class="btn-detail" data-page="beranda">&larr; Kembali ke Beranda</button>
        </div>
      `;
    }

    const cards = matches
      .map(
        (m) => `
          <article class="search-card" data-page="${m.key}" role="button" tabindex="0">
            <div>
              <span class="soft-pill">${PAGE_META[m.key].parent}</span>
              <h4>${escHtml(m.title)}</h4>
              <p>${escHtml(PAGE_META[m.key].subtitle)}</p>
            </div>
            <span class="btn-detail">Buka Halaman &rarr;</span>
          </article>
        `
      )
      .join('');

    return `
      <div class="search-summary">Ditemukan <strong>${matches.length}</strong> halaman terkait kata kunci <strong>&ldquo;${escHtml(query)}&rdquo;</strong>.</div>
      <div class="search-results-grid">${cards}</div>
    `;
  }

  // --- Lightweight Scroll-Reveal Observer ---
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let revealObserver = null;

  if (!prefersReducedMotion && 'IntersectionObserver' in window) {
    revealObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
            revealObserver.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.08, rootMargin: '0px 0px -24px 0px' }
    );
  }

  function applyReveal(rootEl, selector, maxStagger = 6) {
    if (!rootEl) return;
    const nodes = Array.from(rootEl.querySelectorAll(selector));
    nodes.forEach((node, idx) => {
      if (prefersReducedMotion || !revealObserver) {
        node.classList.remove('reveal-item');
        return;
      }
      node.classList.add('reveal-item');
      node.style.setProperty('--reveal-delay', `${Math.min(idx, maxStagger) * 65}ms`);
      revealObserver.observe(node);
    });
  }

  applyReveal(homeView, '.dashboard-grid > .card', 3);

  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const onScroll = () => siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- Navigation Router (Supports clean /login URL & hash routes) ---
  function setActiveNavGroup(group) {
    document.querySelectorAll('.nav-links [data-nav-group]').forEach((el) => {
      el.classList.toggle('active', el.dataset.navGroup === group);
    });
  }

  function closeMenus() {
    if (navLinks) navLinks.classList.remove('is-open');
    if (mobileMenuBtn) {
      mobileMenuBtn.classList.remove('is-active');
      mobileMenuBtn.setAttribute('aria-expanded', 'false');
    }
    document.querySelectorAll('.has-dropdown.open').forEach((d) => {
      d.classList.remove('open');
      const btn = d.querySelector('button');
      if (btn) btn.setAttribute('aria-expanded', 'false');
    });
  }

  function bindSubpageInteractions() {
    const switchBtns = pageView.querySelectorAll('[data-org-view]');
    const chartView = document.getElementById('orgChartView');
    const tableView = document.getElementById('orgTableView');
    switchBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.orgView;
        switchBtns.forEach((b) => {
          const isActive = b.dataset.orgView === mode;
          b.classList.toggle('active', isActive);
          b.setAttribute('aria-selected', String(isActive));
        });
        if (chartView && tableView) {
          chartView.hidden = mode !== 'chart';
          tableView.hidden = mode !== 'table';
        }
      });
    });

    const printBtn = document.getElementById('orgPrintBtn') || document.getElementById('pagePrintBtn');
    if (printBtn) {
      printBtn.addEventListener('click', () => {
        // Force-reveal every panel before printing so nothing is hidden at opacity: 0
        pageView.querySelectorAll('.reveal-pending').forEach((el) => {
          el.classList.remove('reveal-pending');
          el.classList.add('reveal-in');
        });

        let printTriggered = false;
        const onBeforePrint = () => {
          printTriggered = true;
        };
        window.addEventListener('beforeprint', onBeforePrint, { once: true });

        try {
          window.print();
        } catch (_) {}

        // If running inside an embedded webview / PWA / APK where window.print() is blocked,
        // automatically open the A4 HD Poster PNG ready to save & print on #khotib
        window.setTimeout(() => {
          window.removeEventListener('beforeprint', onBeforePrint);
          if (!printTriggered && activePageKey === 'khotib' && window.LITTAQWA_LETTER && typeof window.LITTAQWA_LETTER.downloadKhotibPosterPng === 'function') {
            window.LITTAQWA_LETTER.downloadKhotibPosterPng(cms.getData().khotib, getJavanesePasaran, true);
          }
        }, 450);
      });
    }

    const khotibPngBtn = document.getElementById('khotibDownloadPngBtn');
    if (khotibPngBtn && window.LITTAQWA_LETTER && typeof window.LITTAQWA_LETTER.downloadKhotibPosterPng === 'function') {
      khotibPngBtn.addEventListener('click', async () => {
        const orig = khotibPngBtn.textContent;
        khotibPngBtn.disabled = true;
        khotibPngBtn.textContent = 'Menyiapkan Poster...';
        try {
          await window.LITTAQWA_LETTER.downloadKhotibPosterPng(cms.getData().khotib, getJavanesePasaran, false);
        } finally {
          khotibPngBtn.disabled = false;
          khotibPngBtn.textContent = orig;
        }
      });
    }

    // Selapanan poster zoom lightbox
    pageView.querySelectorAll('[data-poster-src]').forEach((btn) => {
      btn.addEventListener('click', () => {
        openPosterLightbox(btn.dataset.posterSrc, btn.dataset.posterCaption);
      });
    });

    // Khotib reminder copy buttons inside subpage
    bindReminderCopyButtons(pageView, cms.getData().khotib);

    // Khotib 12-Month Calendar <-> Full Names switch & month filter
    const khSwitchBtns = pageView.querySelectorAll('[data-khotib-view]');
    const khCalView = document.getElementById('khotibCalendarView');
    const khNamesView = document.getElementById('khotibNamesView');
    const khFilter = document.getElementById('khotibMonthFilter');

    function applyKhotibMonthFilter() {
      if (!khFilter) return;
      const val = khFilter.value;
      pageView.querySelectorAll('#khotibFullTable tbody tr').forEach((tr) => {
        tr.hidden = val !== 'all' && tr.dataset.monthIdx !== val;
      });
    }

    if (khFilter) {
      khFilter.addEventListener('change', applyKhotibMonthFilter);
      applyKhotibMonthFilter();
    }

    khSwitchBtns.forEach((btn) => {
      btn.addEventListener('click', () => {
        const mode = btn.dataset.khotibView;
        khSwitchBtns.forEach((b) => {
          const active = b.dataset.khotibView === mode;
          b.classList.toggle('active', active);
          b.setAttribute('aria-selected', String(active));
        });
        if (khCalView && khNamesView) {
          khCalView.hidden = mode !== 'calendar';
          khNamesView.hidden = mode !== 'names';
        }
      });
    });

    // Public PNG template downloads for Arsip Surat & Undangan
    pageView.querySelectorAll('[data-public-dl-arsip]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const item = (cms.getData().arsip || [])[Number(btn.dataset.publicDlArsip)];
        if (!item || !window.LITTAQWA_LETTER) return;
        await window.LITTAQWA_LETTER.downloadPng(
          item.templateConfig || {
            mode: 'surat',
            nomor: item.nomor,
            perihal: item.perihal,
            tanggalSurat: `Plandi, ${item.tanggal}`,
            pembuka: `Sehubungan dengan ${item.perihal} (${item.jenis}), bersama ini kami sampaikan informasi resmi dari Pengurus Takmir Masjid Littaqwa Plandi - Jombang agar dapat menjadi perhatian bersama.`
          },
          item.perihal
        );
      });
    });

    pageView.querySelectorAll('[data-public-dl-undangan]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const item = (cms.getData().undangan || [])[Number(btn.dataset.publicDlUndangan)];
        if (!item || !window.LITTAQWA_LETTER) return;
        await window.LITTAQWA_LETTER.downloadPng(
          item.templateConfig || {
            mode: 'undangan',
            perihal: item.judul,
            hariTanggal: item.tanggal,
            acara: item.judul,
            pembuka: `Puji syukur kehadirat Allah SWT. Bersama ini kami mengundang Bapak/Ibu/Saudara/i untuk menghadiri agenda ${item.judul}.\n\n${item.ringkas}`
          },
          item.judul
        );
      });
    });

    pageView.querySelectorAll('[data-public-dl-blank]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        if (!window.LITTAQWA_LETTER) return;
        const mode = btn.dataset.publicDlBlank;
        const label =
          mode === 'undangan'
            ? 'template-undangan-masjid-littaqwa'
            : mode === 'surat'
            ? 'template-surat-masjid-littaqwa'
            : 'template-kosong-kop-masjid-littaqwa';
        await window.LITTAQWA_LETTER.downloadPng({ mode }, label);
      });
    });

    pageView.querySelectorAll('[data-page]').forEach((el) => {
      const go = (e) => {
        e.preventDefault();
        navigateTo(el.dataset.page);
      };
      el.addEventListener('click', go);
      if (el.getAttribute('role') === 'button') {
        el.addEventListener('keydown', (e) => {
          if (e.key === 'Enter' || e.key === ' ') go(e);
        });
      }
    });
  }

  function updateBrowserUrl(pageKey, fromUrl) {
    if (fromUrl) return;
    const isHttp = window.location.protocol === 'http:' || window.location.protocol === 'https:';
    if (pageKey === 'login') {
      if (isHttp) {
        if (window.location.pathname !== '/login') {
          window.history.pushState(null, '', '/login');
        }
      } else {
        window.location.hash = '#login';
      }
      return;
    }

    const hashPart = pageKey === 'beranda' ? '#beranda' : `#${pageKey}`;
    if (isHttp && (window.location.pathname === '/login' || window.location.pathname === '/admin')) {
      window.history.pushState(null, '', `/${hashPart}`);
    } else if (window.location.hash !== hashPart) {
      window.history.pushState(null, '', hashPart);
    }
  }

  function navigateTo(pageKey, options = {}) {
    closeMenus();
    const key = pageKey === 'admin' ? 'login' : pageKey;

    if (!key || key === 'beranda' || !PAGE_META[key]) {
      activePageKey = 'beranda';
      activePageOptions = {};
      pageView.hidden = true;
      homeView.hidden = false;
      setActiveNavGroup('beranda');
      document.title = 'E-Littaqwa';
      updateBrowserUrl('beranda', options.fromUrl);
      adminUi.renderAdminBar(cms.getUser(), navigateTo, 'beranda');
      window.scrollTo({ top: 0, behavior: options.instant ? 'auto' : 'smooth' });
      return;
    }

    activePageKey = key;
    activePageOptions = options;

    // Dedicated Admin Login & Dashboard View (/login)
    if (key === 'login') {
      homeView.hidden = true;
      pageView.hidden = false;
      setActiveNavGroup('');
      document.title = 'Login Admin | E-Littaqwa';
      updateBrowserUrl('login', options.fromUrl);
      adminUi.renderAdminBar(cms.getUser(), navigateTo, 'login');
      adminUi.render(pageView, navigateTo);
      window.scrollTo({ top: 0, behavior: options.instant ? 'auto' : 'smooth' });
      return;
    }

    const meta = PAGE_META[key];
    let contentHtml = '';
    switch (key) {
      case 'profil':
        contentHtml = buildProfilPage();
        break;
      case 'kepengurusan':
        contentHtml = buildOrgChartSection();
        break;
      case 'keuangan':
        contentHtml = buildKeuanganPage();
        break;
      case 'kegiatan':
        contentHtml = buildKegiatanPage(options.focusIndex ?? null);
        break;
      case 'imam':
        contentHtml = buildImamPage();
        break;
      case 'khotib':
        contentHtml = buildKhotibPage();
        break;
      case 'arsip':
        contentHtml = buildArsipPage();
        break;
      case 'undangan':
        contentHtml = buildUndanganPage();
        break;
      case 'lpj':
        contentHtml = buildLpjPage();
        break;
      case 'pengumuman':
        contentHtml = buildPengumumanPage(options.focusIndex ?? null);
        break;
      case 'kontak':
        contentHtml = buildKontakPage();
        break;
      case 'pencarian':
        contentHtml = buildSearchPage(options.query || '');
        break;
      default:
        contentHtml = buildProfilPage();
    }

    const quickTabsHtml = QUICK_NAV_ITEMS.map(
      (item) => `
        <button type="button" class="subpage-tab${item.key === key ? ' active' : ''}" data-page="${item.key}">
          ${item.label}
        </button>
      `
    ).join('');

    pageView.innerHTML = `
      <div class="subpage-hero">
        <div class="container subpage-hero-inner">
          <div class="subpage-hero-left">
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="#beranda" data-page="beranda">Beranda</a>
              <span aria-hidden="true">/</span>
              ${meta.parent !== meta.title ? `<span>${meta.parent}</span><span aria-hidden="true">/</span>` : ''}
              <span class="current">${meta.title}</span>
            </nav>
            <h1>${meta.title}</h1>
            <p>${key === 'pencarian' && options.query ? `Hasil pencarian untuk &ldquo;${escHtml(options.query)}&rdquo; di portal Masjid Littaqwa.` : meta.subtitle}</p>
          </div>
          <div class="subpage-hero-actions">
            <a href="#beranda" class="btn-back-home" data-page="beranda">&larr; Kembali ke Beranda</a>
          </div>
        </div>
      </div>

      <div class="subpage-tabs-bar">
        <div class="container">
          <div class="subpage-tabs-scroll">${quickTabsHtml}</div>
        </div>
      </div>

      <div class="subpage-content">
        <div class="container">
          ${contentHtml}
        </div>
      </div>
    `;

    homeView.hidden = true;
    pageView.hidden = false;
    setActiveNavGroup(meta.navGroup);
    document.title = `${meta.title} | E-Littaqwa`;
    updateBrowserUrl(key, options.fromUrl);

    bindSubpageInteractions();
    adminUi.renderAdminBar(cms.getUser(), navigateTo, key);
    const activeTab = pageView.querySelector('.subpage-tab.active');
    if (activeTab && typeof activeTab.scrollIntoView === 'function') {
      window.requestAnimationFrame(() => {
        activeTab.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
      });
    }
    applyReveal(
      pageView,
      '.page-panel, .page-photo-card, .kpi-card, .activity-card, .doc-card, .announcement-full-card, .featured-event-card, .history-chapter, .org-node, .search-card',
      6
    );
    window.scrollTo({ top: 0, behavior: options.instant ? 'auto' : 'smooth' });
  }

  // Bind all static triggers
  document.querySelectorAll('[data-page], [data-modal-key]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo(el.dataset.page || el.dataset.modalKey);
    });
  });

  document.querySelectorAll('.brand-logo').forEach((logo) => {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('beranda');
    });
  });

  const kegiatanDetailBtn = document.getElementById('kegiatanDetailBtn');
  if (kegiatanDetailBtn) {
    kegiatanDetailBtn.addEventListener('click', () => {
      navigateTo('kegiatan', { focusIndex: currentSlide });
    });
  }

  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      mobileMenuBtn.classList.toggle('is-active', open);
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  document.querySelectorAll('.has-dropdown > button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.parentElement;
      const isOpen = parent.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  function bindSearchForm(formId, inputId) {
    const form = document.getElementById(formId);
    const input = document.getElementById(inputId);
    if (!form || !input) return;
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const query = input.value.trim();
      if (!query) return;
      navigateTo('pencarian', { query });
    });
  }
  bindSearchForm('searchForm', 'searchInput');
  bindSearchForm('mobileSearchForm', 'mobileSearchInput');

  document.addEventListener('click', (e) => {
    if (!navLinks || !navLinks.classList.contains('is-open')) return;
    if (!e.target.closest('.navbar')) closeMenus();
  });

  function resolveRouteFromLocation() {
    const path = window.location.pathname.replace(/\/+$/, '').toLowerCase();
    if (path === '/login' || path === '/admin') return 'login';
    const hash = window.location.hash.replace(/^#/, '').trim().toLowerCase();
    if (hash === 'login' || hash === 'admin') return 'login';
    if (hash && PAGE_META[hash] && hash !== 'pencarian') return hash;
    return 'beranda';
  }

  function syncRoute(instant = false) {
    navigateTo(resolveRouteFromLocation(), { fromUrl: true, instant });
  }

  window.addEventListener('hashchange', () => syncRoute(false));
  window.addEventListener('popstate', () => syncRoute(false));

  // Subscribe to CMS real-time data & auth updates
  cms.onDataChange(() => {
    syncDynamicHomeAndChrome();
    if (activePageKey !== 'beranda' && activePageKey !== 'login') {
      navigateTo(activePageKey, Object.assign({}, activePageOptions, { fromUrl: true, instant: true }));
    }
  });

  cms.onAuthChange((user) => {
    adminUi.renderAdminBar(user, navigateTo, activePageKey);
    if (activePageKey === 'login') {
      adminUi.render(pageView, navigateTo);
    }
  });

  // Boot sequence
  updateLiveDates();
  cms.init().then(() => {
    syncDynamicHomeAndChrome();
    resetAutoSlide();
    syncJombangPrayerTimes(true);
    const initialRoute = resolveRouteFromLocation();
    if (initialRoute !== 'beranda') {
      navigateTo(initialRoute, { fromUrl: true, instant: true });
    }
  });

  window.setInterval(() => {
    updateLiveDates();
    syncJombangPrayerTimes(false);
  }, 30000);
});
