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

  function getDefaultDateIndo() {
    const bulan = [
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
    const now = new Date();
    return `Plandi, ${now.getDate()} ${bulan[now.getMonth()]} ${now.getFullYear()}`;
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
    return Object.assign(
      {
        mode: 'undangan', // 'undangan' | 'surat' | 'kosong'
        style: 'formal', // 'formal' (Resmi Klasik A4) | 'elegan' (Berbingkai Hijau-Emas WA)
        nomor: '007/TML.UND/XII/2026',
        lampiran: '-',
        perihal: 'Undangan Kegiatan Masjid Littaqwa',
        tanggalSurat: getDefaultDateIndo(),
        kepada: 'Bapak/Ibu Jamaah & Pengurus Takmir Masjid Littaqwa',
        diTempat: 'Tempat',
        salamPembuka: 'Assalamu’alaikum Warahmatullahi Wabarakatuh.',
        pembuka:
          'Puji syukur kehadirat Allah SWT atas segala limpahan rahmat dan karunia-Nya. Shalawat serta salam semoga senantiasa tercurah kepada junjungan kita Nabi Muhammad SAW.\n\nDengan hormat, bersama ini kami mengundang Bapak/Ibu/Saudara/i untuk berkenan menghadiri kegiatan Masjid Littaqwa Plandi - Jombang yang Insya Allah akan dilaksanakan pada:',
        hariTanggal: 'Rabu, 30 Desember 2026',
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

  async function openMobileDownloadSheet(blob, fileName, titleText) {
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
    backdrop.setAttribute('aria-label', 'Simpan Template PNG');

    backdrop.innerHTML = `
      <div class="png-sheet-card">
        <div class="png-sheet-head">
          <div>
            <strong>Template Surat Siap Disimpan</strong>
            <span>${escapeHtml(titleText || fileName)}</span>
          </div>
          <button type="button" class="png-sheet-close" id="pngSheetCloseBtn" aria-label="Tutup">&times;</button>
        </div>
        <div class="png-sheet-preview">
          <img src="${dataUrl}" alt="${escapeHtml(titleText || 'Template Surat Masjid Littaqwa')}" />
        </div>
        <p class="png-sheet-tip">
          Jika unduhan tidak otomatis tersimpan di browser HP Anda, klik tombol di bawah atau <strong>tekan &amp; tahan gambar</strong> di atas lalu pilih <strong>Simpan Gambar</strong>.
        </p>
        <div class="png-sheet-actions">
          <button type="button" class="btn-admin-primary" id="pngSheetDlBtn">&#11015; Unduh File PNG</button>
          ${canNativeShare ? '<button type="button" class="btn-admin-outline" id="pngSheetShareBtn">&#128228; Bagikan ke WhatsApp / Galeri</button>' : ''}
          <a href="${blobUrl}" target="_blank" rel="noopener" class="btn-admin-outline" id="pngSheetOpenBtn">&#128065; Buka Gambar Penuh</a>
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

  window.LITTAQWA_LETTER = {
    renderToCanvas,
    downloadPng,
    buildDefaultConfig,
    getDefaultDateIndo,
    getDefaultSigners
  };
})();
