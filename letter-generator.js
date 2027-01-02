// ==========================================================================
// Masjid Littaqwa — Official Letter & Invitation PNG Template Generator
// Formal Indonesian Organizational Letter Format (A4 HD: 1240 x 1754 px)
// Features: Official KOP Surat, Justified Paragraphs, Crisp Signatures,
//           Cross-Device Mobile Download + Web Share API + Save Sheet
// ==========================================================================

(function () {
  const CANVAS_W = 1240;
  const CANVAS_H = 1754;
  let cachedSvgLogo = null;
  let cachedRasterLogo = null;
  let activeSheetCleanup = null;

  function isMobileDevice() {
    const ua = navigator.userAgent || '';
    const mobileUa = /Android|iPhone|iPad|iPod|IEMobile|Opera Mini|Mobile|FBAN|FBAV|Instagram|Line|WhatsApp/i.test(ua);
    const touchTablet = (navigator.maxTouchPoints || 0) > 1 && window.innerWidth <= 1024;
    const narrowViewport = window.matchMedia && window.matchMedia('(max-width: 768px)').matches;
    return Boolean(mobileUa || touchTablet || narrowViewport);
  }

  function escapeHtml(str) {
    return String(str || '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function loadImageUrl(src) {
    return new Promise((resolve) => {
      const img = new Image();
      if (!src.startsWith('data:')) {
        img.crossOrigin = 'anonymous';
      }
      img.onload = () => resolve(img.naturalWidth > 0 ? img : null);
      img.onerror = () => resolve(null);
      img.src = src;
    });
  }

  async function loadRasterLogo() {
    if (cachedRasterLogo && cachedRasterLogo.complete && cachedRasterLogo.naturalWidth > 0) {
      return cachedRasterLogo;
    }
    const img = await loadImageUrl('assets/logo-kop.png');
    if (img) {
      cachedRasterLogo = img;
    }
    return img;
  }

  async function loadLogoImage(preferRaster = false) {
    if (preferRaster) {
      return loadRasterLogo();
    }
    if (cachedSvgLogo && cachedSvgLogo.complete && cachedSvgLogo.naturalWidth > 0) {
      return cachedSvgLogo;
    }
    // Inline SVG as data URI so iOS Safari / Android WebView will not taint canvas
    try {
      const res = await fetch('assets/logo-kop.svg', { cache: 'force-cache' });
      if (res.ok) {
        const svgText = await res.text();
        const dataUri = `data:image/svg+xml;charset=utf-8,${encodeURIComponent(svgText)}`;
        const svgImg = await loadImageUrl(dataUri);
        if (svgImg) {
          cachedSvgLogo = svgImg;
          return svgImg;
        }
      }
    } catch (_) {
      // Fall through to raster PNG fallback
    }
    return loadRasterLogo();
  }

  // Preload both SVG & PNG logos immediately so user tap stays inside browser gesture window
  loadLogoImage(false);
  loadRasterLogo();

  function drawRoundedRectPath(ctx, x, y, w, h, r) {
    const radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.lineTo(x + w - radius, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + radius);
    ctx.lineTo(x + w, y + h - radius);
    ctx.quadraticCurveTo(x + w, y + h, x + w - radius, y + h);
    ctx.lineTo(x + radius, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - radius);
    ctx.lineTo(x, y + radius);
    ctx.quadraticCurveTo(x, y, x + radius, y);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    const paragraphs = String(text || '').split('\n');
    const lines = [];
    paragraphs.forEach((para) => {
      const trimmed = para.trim();
      if (!trimmed) {
        lines.push('');
        return;
      }
      const words = trimmed.split(/\s+/);
      let current = '';
      words.forEach((word) => {
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width > maxWidth && current) {
          lines.push(current);
          current = word;
        } else {
          current = test;
        }
      });
      if (current) lines.push(current);
    });
    return lines;
  }

  // Draws a single line justified across `maxWidth`
  function drawJustifiedLine(ctx, line, x, y, maxWidth) {
    const words = line.trim().split(/\s+/);
    if (words.length <= 1) {
      ctx.fillText(line, x, y);
      return;
    }
    const wordsWidth = words.reduce((sum, w) => sum + ctx.measureText(w).width, 0);
    const totalGap = maxWidth - wordsWidth;
    // Prevent overly stretched spacing if a line is very short
    const maxAllowedGap = (words.length - 1) * ctx.measureText(' ').width * 2.8;
    if (totalGap <= 0 || totalGap > maxAllowedGap) {
      ctx.fillText(line, x, y);
      return;
    }
    const spaceWidth = totalGap / (words.length - 1);
    let cursorX = x;
    words.forEach((word) => {
      ctx.fillText(word, cursorX, y);
      cursorX += ctx.measureText(word).width + spaceWidth;
    });
  }

  // Draws multi-paragraph justified text with clean first-line indent (like MS Word)
  function drawJustifiedBlock(ctx, text, x, y, maxWidth, lineHeight, indentFirst = 54) {
    const paragraphs = String(text || '').split('\n');
    let curY = y;

    paragraphs.forEach((para) => {
      const trimmed = para.trim();
      if (!trimmed) {
        curY += lineHeight * 0.45;
        return;
      }

      const words = trimmed.split(/\s+/);
      const paraLines = [];
      let current = '';
      let isFirst = true;

      words.forEach((word) => {
        const avail = isFirst ? maxWidth - indentFirst : maxWidth;
        const test = current ? `${current} ${word}` : word;
        if (ctx.measureText(test).width > avail && current) {
          paraLines.push({ text: current, first: isFirst });
          current = word;
          isFirst = false;
        } else {
          current = test;
        }
      });
      if (current) {
        paraLines.push({ text: current, first: isFirst });
      }

      paraLines.forEach((ln, idx) => {
        const lineX = ln.first ? x + indentFirst : x;
        const lineMaxW = ln.first ? maxWidth - indentFirst : maxWidth;
        const isLastLine = idx === paraLines.length - 1;
        if (isLastLine) {
          ctx.fillText(ln.text, lineX, curY);
        } else {
          drawJustifiedLine(ctx, ln.text, lineX, curY, lineMaxW);
        }
        curY += lineHeight;
      });

      curY += lineHeight * 0.25;
    });

    return curY;
  }

  const BULAN_INDO = [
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

  const HARI_INDO = ['Minggu', 'Senin', 'Selasa', 'Rabu', 'Kamis', 'Jum’at', 'Sabtu'];

  const ROMAN_MONTHS = ['I', 'II', 'III', 'IV', 'V', 'VI', 'VII', 'VIII', 'IX', 'X', 'XI', 'XII'];

  const MONTH_LOOKUP = {
    januari: 1, jan: 1,
    februari: 2, feb: 2, pebruari: 2,
    maret: 3, mar: 3,
    april: 4, apr: 4,
    mei: 5,
    juni: 6, jun: 6,
    juli: 7, jul: 7,
    agustus: 8, agt: 8, agus: 8, agu: 8,
    september: 9, sep: 9, sept: 9,
    oktober: 10, okt: 10,
    november: 11, nov: 11, nopember: 11, nop: 11,
    desember: 12, des: 12
  };

  function pad3(n) {
    return String(Math.max(1, Number(n) || 1)).padStart(3, '0');
  }

  function toRomanMonth(month1Based) {
    const idx = Math.max(1, Math.min(12, Number(month1Based) || 1)) - 1;
    return ROMAN_MONTHS[idx];
  }

  function parseMonthYearFromText(text, fallbackDate = new Date()) {
    const str = String(text || '').trim();
    let month = fallbackDate.getMonth() + 1;
    let year = fallbackDate.getFullYear();

    // Match Indonesian month name (e.g. "Plandi, 2 Januari 2027" or "15 Feb 2027")
    const wordMatches = str.toLowerCase().match(/[a-z]+/g) || [];
    for (let i = 0; i < wordMatches.length; i += 1) {
      if (MONTH_LOOKUP[wordMatches[i]]) {
        month = MONTH_LOOKUP[wordMatches[i]];
        break;
      }
    }

    // Match numeric DD/MM/YYYY or YYYY-MM-DD if no month name found
    const dmy = str.match(/\b(\d{1,2})[\/\-](\d{1,2})[\/\-](20\d{2})\b/);
    if (dmy) {
      const mNum = Number(dmy[2]);
      if (mNum >= 1 && mNum <= 12) month = mNum;
      year = Number(dmy[3]);
    } else {
      const yMatch = str.match(/\b(20\d{2})\b/);
      if (yMatch) {
        year = Number(yMatch[1]);
      }
    }

    return { month, year };
  }

  function getLetterCodeForMode(mode = 'undangan') {
    if (mode === 'surat') return 'TML.SRT';
    return 'TML.UND';
  }

  function getNextSequenceForYear(year, code) {
    const cms = window.LITTAQWA_CMS;
    let maxSeq = 0;
    const scanNomor = (nomorStr) => {
      if (!nomorStr) return;
      const m = String(nomorStr).trim().match(/^(\d{1,4})\/([A-Z0-9.\-]+)\/([IVX]+|\d{1,2})\/(20\d{2})$/i);
      if (!m) return;
      const seq = Number(m[1]);
      const itemCode = m[2].toUpperCase();
      const itemYear = Number(m[4]);
      if (itemYear === Number(year) && (!code || itemCode === code.toUpperCase())) {
        if (seq > maxSeq) maxSeq = seq;
      }
    };

    if (cms && typeof cms.getData === 'function') {
      const data = cms.getData() || {};
      (data.undangan || []).forEach((u) => {
        if (u && u.templateConfig && u.templateConfig.nomor) {
          scanNomor(u.templateConfig.nomor);
        }
      });
      (data.arsip || []).forEach((a) => {
        if (a && a.nomor) scanNomor(a.nomor);
        if (a && a.templateConfig && a.templateConfig.nomor) {
          scanNomor(a.templateConfig.nomor);
        }
      });
    }

    return maxSeq + 1;
  }

  function generateNextLetterNumber(mode = 'undangan', dateTextOrObj = null) {
    const refDate = dateTextOrObj instanceof Date ? dateTextOrObj : new Date();
    const parsed = typeof dateTextOrObj === 'string' && dateTextOrObj.trim()
      ? parseMonthYearFromText(dateTextOrObj, refDate)
      : { month: refDate.getMonth() + 1, year: refDate.getFullYear() };
    const code = getLetterCodeForMode(mode);
    const seq = getNextSequenceForYear(parsed.year, code);
    return `${pad3(seq)}/${code}/${toRomanMonth(parsed.month)}/${parsed.year}`;
  }

  function syncLetterNumberWithDate(currentNomor, mode = 'undangan', dateText = '') {
    const parsed = parseMonthYearFromText(dateText, new Date());
    const code = getLetterCodeForMode(mode);
    const roman = toRomanMonth(parsed.month);
    const m = String(currentNomor || '').trim().match(/^(\d{1,4})\/([A-Z0-9.\-]+)\/([IVX]+|\d{1,2})\/(20\d{2})$/i);
    if (m) {
      const prevYear = Number(m[4]);
      const prevCode = m[2].toUpperCase();
      // If year or letter type changed, recalculate next sequence for that year/type (starts at 001 for a new year)
      const seq = prevYear === parsed.year && prevCode === code
        ? Number(m[1])
        : getNextSequenceForYear(parsed.year, code);
      return `${pad3(seq)}/${code}/${roman}/${parsed.year}`;
    }
    return generateNextLetterNumber(mode, dateText);
  }

  function getDefaultDateIndo() {
    const now = new Date();
    return `Plandi, ${now.getDate()} ${BULAN_INDO[now.getMonth()]} ${now.getFullYear()}`;
  }

  function getDefaultEventDateIndo() {
    const now = new Date();
    return `${HARI_INDO[now.getDay()]}, ${now.getDate()} ${BULAN_INDO[now.getMonth()]} ${now.getFullYear()}`;
  }

  function getDefaultSigners() {
    const cms = window.LITTAQWA_CMS;
    if (cms) {
      const d = cms.getData();
      const ketua = d && d.takmir && d.takmir.pimpinan && d.takmir.pimpinan.ketua
        ? d.takmir.pimpinan.ketua.nama
        : 'Ali Imron, M.Pd.I';
      const sek = d && d.takmir && d.takmir.sekretaris && d.takmir.sekretaris.anggota && d.takmir.sekretaris.anggota[0]
        ? d.takmir.sekretaris.anggota[0].nama
        : "Afif Ma'shum, M.Pd";
      return { ketua, sekretaris: sek };
    }
    return { ketua: 'Ali Imron, M.Pd.I', sekretaris: "Afif Ma'shum, M.Pd" };
  }

  function buildDefaultConfig(overrides = {}) {
    const signers = getDefaultSigners();
    const mode = overrides.mode || 'undangan';
    const tanggalSurat = overrides.tanggalSurat || getDefaultDateIndo();
    const autoNomor = generateNextLetterNumber(mode, tanggalSurat);
    return Object.assign(
      {
        mode, // 'undangan' | 'surat' | 'kosong'
        style: 'formal', // 'formal' (Resmi Klasik A4) | 'elegan' (Berbingkai Hijau-Emas WA)
        nomor: autoNomor,
        lampiran: '-',
        perihal: 'Undangan Kegiatan Masjid Littaqwa',
        tanggalSurat,
        kepada: 'Bapak/Ibu Jamaah & Pengurus Takmir Masjid Littaqwa',
        diTempat: 'Tempat',
        salamPembuka: 'Assalamu’alaikum Warahmatullahi Wabarakatuh.',
        pembuka:
          'Puji syukur kehadirat Allah SWT atas segala limpahan rahmat dan karunia-Nya. Shalawat serta salam semoga senantiasa tercurah kepada junjungan kita Nabi Muhammad SAW.\n\nDengan hormat, bersama ini kami mengundang Bapak/Ibu/Saudara/i untuk berkenan menghadiri kegiatan Masjid Littaqwa Plandi - Jombang yang Insya Allah akan dilaksanakan pada:',
        hariTanggal: getDefaultEventDateIndo(),
        waktu: '19.30 WIB (Ba’da Isya) – Selesai',
        tempat: 'Masjid Littaqwa, Jln. Pembina No. 23, Plandi - Jombang',
        acara: 'Kajian Rutin & Musyawarah Takmir Masjid',
        penutup:
          'Demikian surat undangan ini kami sampaikan. Atas perhatian, doa, dan kehadiran Bapak/Ibu/Saudara/i, kami ucapkan terima kasih. Jazakumullahu Khairan Katsiran.',
        salamPenutup: 'Wassalamu’alaikum Warahmatullahi Wabarakatuh.',
        ketua: signers.ketua,
        sekretaris: signers.sekretaris
      },
      overrides
    );
  }

  async function renderToCanvas(canvas, rawConfig = {}, options = {}) {
    const cfg = buildDefaultConfig(rawConfig);
    const logo = await loadLogoImage(Boolean(options.preferRaster));
    const isElegan = cfg.style === 'elegan';

    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
    const ctx = canvas.getContext('2d');
    ctx.textBaseline = 'alphabetic';

    // Pure white A4 sheet
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Optional refined border for "Elegan WA" style
    if (isElegan) {
      ctx.strokeStyle = '#cfe0d5';
      ctx.lineWidth = 3;
      ctx.strokeRect(34, 34, CANVAS_W - 68, CANVAS_H - 68);
      ctx.strokeStyle = '#d9b44a';
      ctx.lineWidth = 1.5;
      ctx.strokeRect(44, 44, CANVAS_W - 88, CANVAS_H - 88);
    }

    const marginX = 112;
    const contentW = CANVAS_W - marginX * 2;
    const FONT_SERIF = '"Times New Roman", Georgia, serif';

    // ======================================================================
    // 1. OFFICIAL KOP SURAT (Exact match to Masjid Littaqwa official header)
    // ======================================================================
    const kopTop = 78;
    const logoW = 168;
    const logoH = 174;
    if (logo) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(logo, marginX + 4, kopTop, logoW, logoH);
    }

    const headerTextLeft = marginX + logoW + 18;
    const headerTextCenterX = headerTextLeft + (CANVAS_W - marginX - headerTextLeft) / 2;
    ctx.textAlign = 'center';

    // MASJID LITTAQWA
    ctx.fillStyle = '#000000';
    ctx.font = `bold 52px ${FONT_SERIF}`;
    ctx.fillText('MASJID LITTAQWA', headerTextCenterX, kopTop + 52);

    // Jln. Pembina No.23
    ctx.font = `26px ${FONT_SERIF}`;
    ctx.fillText('Jln. Pembina No.23', headerTextCenterX, kopTop + 92);

    // Ds. Plandi, Kec. Jombang, Kab. Jombang
    ctx.font = `bold 27px ${FONT_SERIF}`;
    ctx.fillText('Ds. Plandi, Kec. Jombang, Kab. Jombang', headerTextCenterX, kopTop + 128);

    // No. HP & Email
    ctx.font = `23px ${FONT_SERIF}`;
    const hpPart = 'No. HP: 628563069703  |  Email: ';
    const emailPart = 'masjidlittaqwaplandi@gmail.com';
    const combinedW = ctx.measureText(hpPart + emailPart).width;
    const contactStartX = headerTextCenterX - combinedW / 2;
    ctx.textAlign = 'left';
    ctx.fillStyle = '#000000';
    ctx.fillText(hpPart, contactStartX, kopTop + 164);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillText(emailPart, contactStartX + ctx.measureText(hpPart).width, kopTop + 164);

    // Official Double Line beneath KOP (Thick + Thin)
    const kopLineY = kopTop + logoH + 18;
    ctx.fillStyle = '#000000';
    ctx.fillRect(marginX, kopLineY, contentW, 4.5);
    ctx.fillRect(marginX, kopLineY + 8, contentW, 1.5);

    // Very subtle watermark only in Elegan mode
    if (isElegan && logo) {
      ctx.save();
      ctx.globalAlpha = 0.035;
      const wmSize = 440;
      ctx.drawImage(logo, (CANVAS_W - wmSize) / 2, (CANVAS_H - wmSize) / 2 + 70, wmSize, wmSize);
      ctx.restore();
    }

    // ======================================================================
    // 2. NOMOR, LAMPIRAN, PERIHAL (Left) + TANGGAL SURAT (Right)
    // ======================================================================
    let y = kopLineY + 56;
    ctx.fillStyle = '#000000';
    ctx.font = `25px ${FONT_SERIF}`;
    ctx.textAlign = 'right';
    ctx.fillText(cfg.tanggalSurat || getDefaultDateIndo(), CANVAS_W - marginX, y);

    ctx.textAlign = 'left';
    const metaLabelX = marginX;
    const metaColonX = marginX + 126;
    const metaValX = marginX + 148;
    const metaValMaxW = contentW - 430;

    const metaItems = [
      { label: 'Nomor', val: cfg.mode === 'kosong' ? '................................................' : cfg.nomor, bold: false },
      { label: 'Lampiran', val: cfg.mode === 'kosong' ? '................................................' : cfg.lampiran, bold: false },
      { label: 'Perihal', val: cfg.mode === 'kosong' ? '................................................' : cfg.perihal, bold: cfg.mode !== 'kosong' }
    ];

    metaItems.forEach((m) => {
      ctx.font = `25px ${FONT_SERIF}`;
      ctx.fillText(m.label, metaLabelX, y);
      ctx.fillText(':', metaColonX, y);
      ctx.font = m.bold ? `bold 25px ${FONT_SERIF}` : `25px ${FONT_SERIF}`;
      const lines = wrapLines(ctx, m.val, metaValMaxW);
      lines.forEach((ln, idx) => {
        ctx.fillText(ln, metaValX, y);
        if (m.bold && idx === 0 && ln) {
          // Subtle formal underline on Perihal first line
          const w = ctx.measureText(ln).width;
          ctx.fillRect(metaValX, y + 4, w, 1.4);
        }
        y += 35;
      });
    });

    y += 28;

    // ======================================================================
    // 3. KEPADA YTH. & ALAMAT TUJUAN (Standard Indonesian Letter Indentation)
    // ======================================================================
    ctx.font = `25px ${FONT_SERIF}`;
    ctx.fillText('Kepada Yth.', marginX, y);
    y += 35;

    if (cfg.mode === 'kosong') {
      ctx.fillText('Bapak/Ibu/Saudara/i ............................................................', marginX, y);
      y += 35;
      ctx.fillText('Di', marginX, y);
      y += 35;
      ctx.fillText('Tempat', marginX + 38, y);
    } else {
      ctx.font = `bold 25px ${FONT_SERIF}`;
      const kepadaLines = wrapLines(ctx, cfg.kepada, contentW - 220);
      kepadaLines.forEach((ln) => {
        ctx.fillText(ln, marginX, y);
        y += 35;
      });
      ctx.font = `25px ${FONT_SERIF}`;
      ctx.fillText('Di', marginX, y);
      y += 35;
      ctx.fillText(cfg.diTempat || 'Tempat', marginX + 38, y);
    }

    y += 62;

    // ======================================================================
    // 4. SALAM PEMBUKA & ISI SURAT (JUSTIFIED)
    // ======================================================================
    ctx.font = `italic bold 25px ${FONT_SERIF}`;
    ctx.fillStyle = isElegan ? '#0d4a2b' : '#000000';
    ctx.fillText(cfg.salamPembuka, marginX, y);
    y += 44;

    ctx.fillStyle = '#000000';
    ctx.font = `25px ${FONT_SERIF}`;

    if (cfg.mode === 'kosong') {
      for (let i = 0; i < 11; i += 1) {
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.4;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(marginX, y + i * 48);
        ctx.lineTo(CANVAS_W - marginX, y + i * 48);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      y += 11 * 48 + 20;
    } else {
      y = drawJustifiedBlock(ctx, cfg.pembuka, marginX, y, contentW, 38, 54);

      if (cfg.mode === 'undangan') {
        y += 10;
        const detLabelX = marginX + 54;
        const detColonX = marginX + 245;
        const detValX = marginX + 270;
        const detValMaxW = CANVAS_W - marginX - detValX - (isElegan ? 24 : 0);

        const details = [
          ['Hari / Tanggal', cfg.hariTanggal],
          ['Waktu', cfg.waktu],
          ['Tempat', cfg.tempat],
          ['Acara', cfg.acara]
        ];

        if (isElegan) {
          // Soft subtle emerald highlight box in Elegan mode
          ctx.font = `bold 25px ${FONT_SERIF}`;
          let boxH = 30;
          details.forEach(([, val]) => {
            const lns = wrapLines(ctx, val, detValMaxW);
            boxH += Math.max(1, lns.length) * 36 + 6;
          });
          boxH += 14;

          ctx.fillStyle = '#f4faf6';
          ctx.strokeStyle = '#cbe0d2';
          ctx.lineWidth = 1.8;
          drawRoundedRectPath(ctx, marginX + 24, y - 6, contentW - 48, boxH, 10);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#0d4a2b';
          ctx.fillRect(marginX + 24, y - 6, 6, boxH);
          y += 34;
        } else {
          y += 14;
        }

        details.forEach(([label, val], idx) => {
          ctx.fillStyle = '#000000';
          ctx.font = `25px ${FONT_SERIF}`;
          ctx.fillText(label, detLabelX, y);
          ctx.fillText(':', detColonX, y);

          ctx.font = idx === 3 ? `bold 25px ${FONT_SERIF}` : `25px ${FONT_SERIF}`;
          const lines = wrapLines(ctx, val, detValMaxW);
          lines.forEach((ln) => {
            ctx.fillText(ln, detValX, y);
            y += 36;
          });
          y += 6;
        });

        y += isElegan ? 26 : 18;
      } else {
        y += 16;
      }

      // Penutup (Justified)
      ctx.fillStyle = '#000000';
      ctx.font = `25px ${FONT_SERIF}`;
      y = drawJustifiedBlock(ctx, cfg.penutup, marginX, y, contentW, 38, 54);
    }

    // Salam Penutup
    y += 10;
    ctx.font = `italic bold 25px ${FONT_SERIF}`;
    ctx.fillStyle = isElegan ? '#0d4a2b' : '#000000';
    ctx.fillText(cfg.salamPenutup, marginX, Math.min(y, CANVAS_H - 395));

    // ======================================================================
    // 5. BLOK TANDA TANGAN RESMI TAKMIR MASJID LITTAQWA
    // ======================================================================
    const sigTop = Math.max(Math.min(y + 68, CANVAS_H - 335), CANVAS_H - 365);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#000000';
    ctx.font = `bold 25px ${FONT_SERIF}`;
    ctx.fillText('Pengurus Takmir Masjid Littaqwa', CANVAS_W / 2, sigTop);
    ctx.font = `24px ${FONT_SERIF}`;
    ctx.fillText('Plandi - Jombang', CANVAS_W / 2, sigTop + 32);

    const leftColX = marginX + contentW * 0.23;
    const rightColX = marginX + contentW * 0.77;

    ctx.font = `25px ${FONT_SERIF}`;
    ctx.fillText('Ketua Takmir,', leftColX, sigTop + 82);
    ctx.fillText('Sekretaris,', rightColX, sigTop + 82);

    // Ample space for wet signature & official mosque stamp
    const nameY = sigTop + 224;
    ctx.font = `bold 25px ${FONT_SERIF}`;
    ctx.fillStyle = '#000000';
    const ketuaName = cfg.ketua || 'Ali Imron, M.Pd.I';
    const sekName = cfg.sekretaris || "Afif Ma'shum, M.Pd";
    ctx.fillText(ketuaName, leftColX, nameY);
    ctx.fillText(sekName, rightColX, nameY);

    // Crisp formal underlines matching name width
    const kW = Math.max(220, ctx.measureText(ketuaName).width + 16);
    const sW = Math.max(220, ctx.measureText(sekName).width + 16);
    ctx.fillRect(leftColX - kW / 2, nameY + 6, kW, 1.8);
    ctx.fillRect(rightColX - sW / 2, nameY + 6, sW, 1.8);
  }

  function dataUrlToBlob(dataUrl) {
    const parts = dataUrl.split(',');
    const mimeMatch = parts[0].match(/:(.*?);/);
    const mime = mimeMatch ? mimeMatch[1] : 'image/png';
    const binary = atob(parts[1]);
    const len = binary.length;
    const bytes = new Uint8Array(len);
    for (let i = 0; i < len; i += 1) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new Blob([bytes], { type: mime });
  }

  function blobToDataUrl(blob) {
    return new Promise((resolve) => {
      const reader = new FileReader();
      reader.onloadend = () => resolve(typeof reader.result === 'string' ? reader.result : '');
      reader.onerror = () => resolve('');
      reader.readAsDataURL(blob);
    });
  }

  function canvasToPngBlob(canvas) {
    return new Promise((resolve, reject) => {
      try {
        if (typeof canvas.toBlob === 'function') {
          canvas.toBlob(
            (blob) => {
              if (blob && blob.size > 0) {
                resolve(blob);
                return;
              }
              try {
                resolve(dataUrlToBlob(canvas.toDataURL('image/png', 1.0)));
              } catch (err) {
                reject(err);
              }
            },
            'image/png',
            1.0
          );
        } else {
          resolve(dataUrlToBlob(canvas.toDataURL('image/png', 1.0)));
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  function triggerBlobDownload(blob, fileName) {
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = fileName;
    link.rel = 'noopener';
    link.style.display = 'none';
    document.body.appendChild(link);
    link.click();
    setTimeout(() => {
      if (link.parentNode) {
        link.parentNode.removeChild(link);
      }
    }, 250);
    setTimeout(() => {
      URL.revokeObjectURL(url);
    }, 8000);
  }

  function closeMobileDownloadSheet() {
    if (typeof activeSheetCleanup === 'function') {
      activeSheetCleanup();
      activeSheetCleanup = null;
    }
    const existing = document.getElementById('mobilePngSheet');
    if (existing) {
      existing.remove();
    }
  }

  async function openMobileDownloadSheet(blob, fileName, titleText, headingText = 'Template Surat Siap Disimpan') {
    closeMobileDownloadSheet();

    const blobUrl = URL.createObjectURL(blob);
    // Data URL allows iOS Safari & Android in-app browsers to support Long-Press -> Save Image reliably
    const dataUrl = (await blobToDataUrl(blob)) || blobUrl;

    let canNativeShare = false;
    let shareFile = null;
    try {
      if (typeof File === 'function' && navigator.share) {
        shareFile = new File([blob], fileName, { type: 'image/png' });
        canNativeShare = typeof navigator.canShare === 'function'
          ? navigator.canShare({ files: [shareFile] })
          : false;
      }
    } catch (_) {
      canNativeShare = false;
    }

    const backdrop = document.createElement('div');
    backdrop.id = 'mobilePngSheet';
    backdrop.className = 'png-sheet-backdrop';
    backdrop.setAttribute('role', 'dialog');
    backdrop.setAttribute('aria-modal', 'true');
    backdrop.setAttribute('aria-label', headingText);

    backdrop.innerHTML = `
      <div class="png-sheet-card">
        <div class="png-sheet-head">
          <div>
            <strong>${escapeHtml(headingText)}</strong>
            <span>${escapeHtml(titleText || fileName)}</span>
          </div>
          <button type="button" class="png-sheet-close" id="pngSheetCloseBtn" aria-label="Tutup">&times;</button>
        </div>
        <div class="png-sheet-preview">
          <img src="${dataUrl}" alt="${escapeHtml(titleText || 'Dokumen Masjid Littaqwa')}" />
        </div>
        <p class="png-sheet-tip">
          Klik <strong>Unduh File PNG</strong> untuk menyimpan ke perangkat (siap dicetak A4), atau <strong>tekan &amp; tahan gambar</strong> di atas lalu pilih <strong>Simpan Gambar</strong>.
        </p>
        <div class="png-sheet-actions">
          <button type="button" class="btn-admin-primary" id="pngSheetDlBtn">&#11015; Unduh File PNG</button>
          ${canNativeShare ? '<button type="button" class="btn-admin-outline" id="pngSheetShareBtn">&#128228; Bagikan ke WhatsApp / Galeri</button>' : ''}
          <a href="${blobUrl}" target="_blank" rel="noopener" class="btn-admin-outline" id="pngSheetOpenBtn">&#128065; Buka Gambar Penuh (Cetak)</a>
        </div>
      </div>
    `;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') {
        closeMobileDownloadSheet();
      }
    };

    activeSheetCleanup = () => {
      document.removeEventListener('keydown', onKeyDown);
      setTimeout(() => {
        URL.revokeObjectURL(blobUrl);
      }, 2000);
    };

    document.addEventListener('keydown', onKeyDown);
    document.body.appendChild(backdrop);

    const closeBtn = backdrop.querySelector('#pngSheetCloseBtn');
    const dlBtn = backdrop.querySelector('#pngSheetDlBtn');
    const shareBtn = backdrop.querySelector('#pngSheetShareBtn');

    if (closeBtn) {
      closeBtn.addEventListener('click', closeMobileDownloadSheet);
    }

    backdrop.addEventListener('click', (e) => {
      if (e.target === backdrop) {
        closeMobileDownloadSheet();
      }
    });

    if (dlBtn) {
      dlBtn.addEventListener('click', () => {
        triggerBlobDownload(blob, fileName);
      });
    }

    if (shareBtn && shareFile) {
      shareBtn.addEventListener('click', async () => {
        try {
          await navigator.share({
            files: [shareFile],
            title: titleText || 'Template Surat Masjid Littaqwa',
            text: 'Template surat resmi Masjid Littaqwa Plandi - Jombang'
          });
        } catch (_) {
          // User canceled native share sheet; ignore silently
        }
      });
    }
  }

  async function downloadPng(config = {}, filename = '') {
    const canvas = document.createElement('canvas');
    await renderToCanvas(canvas, config, { preferRaster: false });

    let blob = null;
    try {
      blob = await canvasToPngBlob(canvas);
    } catch (_) {
      // SecurityError fallback (e.g., older Safari/WebView SVG taint): re-render with raster PNG logo
      await renderToCanvas(canvas, config, { preferRaster: true });
      blob = await canvasToPngBlob(canvas);
    }

    const slug = String(filename || config.perihal || 'template-surat-masjid-littaqwa')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 60);
    const fileName = `${slug || 'surat-masjid-littaqwa'}.png`;

    triggerBlobDownload(blob, fileName);

    if (isMobileDevice()) {
      await openMobileDownloadSheet(blob, fileName, config.perihal || filename || fileName);
    }
  }

  async function renderKhotibPosterToCanvas(canvas, kh, getWetonFn, options = {}) {
    const W = 1414;
    const H = 2000;
    const M = 40;
    const innerW = W - M * 2;
    const FONT_SANS = '"Plus Jakarta Sans", "Segoe UI", Arial, sans-serif';
    const FONT_SERIF = '"Times New Roman", Georgia, serif';

    const logo = await loadLogoImage(Boolean(options.preferRaster));
    const tahun = String((kh && kh.tahun) || '2027');
    const schedYear = Number(tahun) || 2027;
    const petugas = (kh && kh.petugas) || [];
    const bulanList = (kh && kh.bulan) || [];
    const catatan = (kh && kh.catatan) || 'BAGI PETUGAS YANG BERHALANGAN DIMOHON UNTUK MENGINFORMASIKAN KEPADA KETUA TAKMIR DI NO : 628563069703';

    canvas.width = W;
    canvas.height = H;
    const ctx = canvas.getContext('2d');
    ctx.textBaseline = 'middle';

    // Background white A4 sheet with refined emerald frame
    ctx.fillStyle = '#f6fbf8';
    ctx.fillRect(0, 0, W, H);
    ctx.strokeStyle = '#0d4a2b';
    ctx.lineWidth = 4;
    ctx.strokeRect(18, 18, W - 36, H - 36);
    ctx.strokeStyle = '#d9b44a';
    ctx.lineWidth = 1.5;
    ctx.strokeRect(26, 26, W - 52, H - 52);

    // 1. Header Banner
    const headGrad = ctx.createLinearGradient(M, 36, W - M, 174);
    headGrad.addColorStop(0, '#093c21');
    headGrad.addColorStop(0.55, '#145a35');
    headGrad.addColorStop(1, '#0b4426');
    drawRoundedRectPath(ctx, M, 36, innerW, 136, 16);
    ctx.fillStyle = headGrad;
    ctx.fill();
    ctx.strokeStyle = '#e2be59';
    ctx.lineWidth = 2.5;
    ctx.stroke();

    if (logo) {
      drawRoundedRectPath(ctx, M + 20, 50, 108, 108, 14);
      ctx.fillStyle = '#ffffff';
      ctx.fill();
      ctx.drawImage(logo, M + 26, 54, 96, 100);
    }

    const headCenterX = M + 140 + (innerW - 160) / 2;
    ctx.textAlign = 'center';
    ctx.fillStyle = '#f3dc93';
    ctx.font = `700 20px ${FONT_SANS}`;
    ctx.fillText('MASJID LITTAQWA PLANDI - JOMBANG', headCenterX, 74);

    ctx.fillStyle = '#ffffff';
    ctx.font = `800 34px ${FONT_SERIF}`;
    ctx.fillText(`JADWAL IMAM, KHATIB, BILAL & MUADZIN SHOLAT JUM’AT`, headCenterX, 114);

    ctx.fillStyle = '#e8f5ed';
    ctx.font = `700 20px ${FONT_SANS}`;
    ctx.fillText(`TAHUN ${tahun} (JANUARI – DESEMBER) · LENGKAP WETON / PASARAN JAWA`, headCenterX, 148);

    // 2. 10-Officer Table
    const tY = 190;
    const tHeadH = 36;
    const tRowH = 31;
    const colW = [64, 430, 340, 310, 190]; // Sum = 1334 = innerW
    const colHeaders = ['NO', 'KHOTIB / IMAM', 'BILAL', 'MUADZIN', 'PASARAN'];

    drawRoundedRectPath(ctx, M, tY, innerW, tHeadH + petugas.length * tRowH, 10);
    ctx.save();
    ctx.clip();

    // Header row
    ctx.fillStyle = '#0e4c2c';
    ctx.fillRect(M, tY, innerW, tHeadH);
    let cx = M;
    ctx.fillStyle = '#ffffff';
    ctx.font = `800 17px ${FONT_SANS}`;
    colHeaders.forEach((h, i) => {
      ctx.textAlign = i === 0 || i === 4 ? 'center' : 'left';
      const tx = i === 0 || i === 4 ? cx + colW[i] / 2 : cx + 14;
      ctx.fillText(h, tx, tY + tHeadH / 2);
      cx += colW[i];
    });

    // Officer rows
    const colFills = ['#ffffff', '#eaf7ef', '#fef9e7', '#fef2f2', '#f7faf8'];
    petugas.forEach((p, rIdx) => {
      const ry = tY + tHeadH + rIdx * tRowH;
      let rx = M;
      const vals = [String(p.no), p.khotib || '-', p.bilal || '-', p.muadzin || '—', p.ket || '-'];
      vals.forEach((val, cIdx) => {
        ctx.fillStyle = rIdx % 2 === 1 && cIdx === 0 ? '#f3f7f4' : colFills[cIdx];
        ctx.fillRect(rx, ry, colW[cIdx], tRowH);
        ctx.strokeStyle = '#cfe0d5';
        ctx.lineWidth = 1;
        ctx.strokeRect(rx, ry, colW[cIdx], tRowH);

        ctx.fillStyle = cIdx === 1 ? '#0c3f24' : '#183324';
        ctx.font = cIdx === 0 || cIdx === 1 ? `700 17px ${FONT_SANS}` : `600 16.5px ${FONT_SANS}`;
        ctx.textAlign = cIdx === 0 || cIdx === 4 ? 'center' : 'left';
        const tx = cIdx === 0 || cIdx === 4 ? rx + colW[cIdx] / 2 : rx + 14;
        ctx.fillText(val, tx, ry + tRowH / 2);
        rx += colW[cIdx];
      });
    });

    ctx.restore();
    drawRoundedRectPath(ctx, M, tY, innerW, tHeadH + petugas.length * tRowH, 10);
    ctx.strokeStyle = '#155c36';
    ctx.lineWidth = 1.8;
    ctx.stroke();

    // 3. 12-Month 2027 Calendar Grid (4 columns x 3 rows)
    const gTop = tY + tHeadH + petugas.length * tRowH + 22;
    const gGapX = 14;
    const gGapY = 16;
    const cardW = Math.floor((innerW - gGapX * 3) / 4); // 323px
    const cardH = 424;
    const subColW = [46, 95, 60, 61, cardW - 262]; // TGL | WETON | KHT | BLL | MDZ
    const subColHead = ['TGL', 'WETON', 'KHT', 'BLL', 'MDZ'];
    const subColHeadBg = ['#eef5f0', '#eef5f0', '#d8f3e1', '#fef3c7', '#fee2e2'];
    const subColHeadFg = ['#153d28', '#153d28', '#0d4a2b', '#854d0e', '#991b1b'];
    const subColBg = ['#f9fbfa', '#f5f9f6', '#eefaf2', '#fffbeb', '#fff5f5'];
    const subColFg = ['#0f3822', '#355744', '#0d4a2b', '#78350f', '#991b1b'];

    bulanList.slice(0, 12).forEach((b, idx) => {
      const col = idx % 4;
      const row = Math.floor(idx / 4);
      const x = M + col * (cardW + gGapX);
      const y = gTop + row * (cardH + gGapY);

      drawRoundedRectPath(ctx, x, y, cardW, cardH, 12);
      ctx.save();
      ctx.clip();

      ctx.fillStyle = '#ffffff';
      ctx.fillRect(x, y, cardW, cardH);

      // Month header
      ctx.fillStyle = '#0e4c2c';
      ctx.fillRect(x, y, cardW, 38);
      ctx.fillStyle = '#ffffff';
      ctx.font = `800 18px ${FONT_SANS}`;
      ctx.textAlign = 'center';
      ctx.fillText(`${b.nama} ${tahun}`, x + cardW / 2, y + 19);

      // Subheaders
      const shY = y + 38;
      const shH = 30;
      let sx = x;
      subColHead.forEach((h, i) => {
        ctx.fillStyle = subColHeadBg[i];
        ctx.fillRect(sx, shY, subColW[i], shH);
        ctx.strokeStyle = '#d5e3da';
        ctx.lineWidth = 1;
        ctx.strokeRect(sx, shY, subColW[i], shH);
        ctx.fillStyle = subColHeadFg[i];
        ctx.font = `800 13.5px ${FONT_SANS}`;
        ctx.textAlign = 'center';
        ctx.fillText(h, sx + subColW[i] / 2, shY + shH / 2);
        sx += subColW[i];
      });

      // Month rows
      const rows = b.rows || [];
      const rowAreaH = cardH - 68;
      const rH = Math.min(58, Math.floor(rowAreaH / Math.max(rows.length, 5)));
      rows.forEach((r, rIdx) => {
        const ry = shY + shH + rIdx * rH;
        if (r.special) {
          ctx.fillStyle = '#fef2f2';
          ctx.fillRect(x, ry, cardW, rH);
          ctx.strokeStyle = '#e6d3d3';
          ctx.lineWidth = 1;
          ctx.strokeRect(x, ry, subColW[0], rH);
          ctx.strokeRect(x + subColW[0], ry, cardW - subColW[0], rH);

          ctx.fillStyle = '#dc2626';
          ctx.font = `800 18px ${FONT_SANS}`;
          ctx.textAlign = 'center';
          ctx.fillText(String(r.tgl), x + subColW[0] / 2, ry + rH / 2);
          ctx.font = `800 16px ${FONT_SANS}`;
          ctx.fillText(String(r.special), x + subColW[0] + (cardW - subColW[0]) / 2, ry + rH / 2);
          return;
        }

        const weton = typeof getWetonFn === 'function' ? getWetonFn(new Date(schedYear, b.index, Number(r.tgl))) : '';
        const vals = [String(r.tgl), weton, String(r.k), String(r.b), String(r.m)];
        let rx = x;
        vals.forEach((val, cIdx) => {
          ctx.fillStyle = subColBg[cIdx];
          ctx.fillRect(rx, ry, subColW[cIdx], rH);
          ctx.strokeStyle = '#e2ece6';
          ctx.lineWidth = 1;
          ctx.strokeRect(rx, ry, subColW[cIdx], rH);
          ctx.fillStyle = subColFg[cIdx];
          ctx.font = cIdx === 1 ? `700 14.5px ${FONT_SANS}` : `800 18px ${FONT_SANS}`;
          ctx.textAlign = 'center';
          ctx.fillText(val, rx + subColW[cIdx] / 2, ry + rH / 2);
          rx += subColW[cIdx];
        });
      });

      ctx.restore();
      drawRoundedRectPath(ctx, x, y, cardW, cardH, 12);
      ctx.strokeStyle = '#1b633c';
      ctx.lineWidth = 1.6;
      ctx.stroke();
    });

    // 4. Footer Notice Bar
    const footY = H - 90;
    drawRoundedRectPath(ctx, M, footY, innerW, 54, 12);
    ctx.fillStyle = '#fef9e7';
    ctx.fill();
    ctx.strokeStyle = '#d9b44a';
    ctx.lineWidth = 2;
    ctx.stroke();
    ctx.fillStyle = '#0d4427';
    ctx.font = `800 18px ${FONT_SANS}`;
    ctx.textAlign = 'center';
    ctx.fillText(catatan, W / 2, footY + 27);
  }

  async function downloadKhotibPosterPng(kh, getWetonFn, forceOpenSheet = false) {
    const canvas = document.createElement('canvas');
    await renderKhotibPosterToCanvas(canvas, kh, getWetonFn, { preferRaster: false });

    let blob = null;
    try {
      blob = await canvasToPngBlob(canvas);
    } catch (_) {
      await renderKhotibPosterToCanvas(canvas, kh, getWetonFn, { preferRaster: true });
      blob = await canvasToPngBlob(canvas);
    }

    const tahun = String((kh && kh.tahun) || '2027');
    const fileName = `jadwal-khotib-bilal-masjid-littaqwa-${tahun}.png`;
    triggerBlobDownload(blob, fileName);

    if (forceOpenSheet || isMobileDevice()) {
      await openMobileDownloadSheet(
        blob,
        fileName,
        `Jadwal Sholat Jum’at ${tahun} (A4 HD Siap Cetak)`,
        'Poster Jadwal Siap Cetak / Simpan'
      );
    }
  }

  window.LITTAQWA_LETTER = {
    renderToCanvas,
    downloadPng,
    renderKhotibPosterToCanvas,
    downloadKhotibPosterPng,
    buildDefaultConfig,
    generateNextLetterNumber,
    syncLetterNumberWithDate,
    toRomanMonth,
    getDefaultDateIndo,
    getDefaultSigners
  };
})();
