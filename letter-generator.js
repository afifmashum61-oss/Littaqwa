// ==========================================================================
// Masjid Littaqwa — Official Letter & Invitation PNG Template Generator
// Formal Indonesian Organizational Letter Format (A4 HD: 1240 x 1754 px)
// Features: Official KOP Surat, Justified Paragraphs, Crisp Signatures
// ==========================================================================

(function () {
  const CANVAS_W = 1240;
  const CANVAS_H = 1754;
  let cachedLogoImg = null;

  function loadLogoImage() {
    if (cachedLogoImg && cachedLogoImg.complete && cachedLogoImg.naturalWidth > 0) {
      return Promise.resolve(cachedLogoImg);
    }
    return new Promise((resolve) => {
      const img = new Image();
      img.crossOrigin = 'anonymous';
      img.onload = () => {
        cachedLogoImg = img;
        resolve(img);
      };
      img.onerror = () => {
        const fb = new Image();
        fb.onload = () => {
          cachedLogoImg = fb;
          resolve(fb);
        };
        fb.onerror = () => resolve(null);
        fb.src = 'assets/logo-kop.png';
      };
      img.src = 'assets/logo-kop.svg';
    });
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

  async function renderToCanvas(canvas, rawConfig = {}) {
    const cfg = buildDefaultConfig(rawConfig);
    const logo = await loadLogoImage();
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
          ctx.beginPath();
          ctx.roundRect(marginX + 24, y - 6, contentW - 48, boxH, 10);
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

  async function downloadPng(config = {}, filename = '') {
    const canvas = document.createElement('canvas');
    await renderToCanvas(canvas, config);
    const slug = String(filename || config.perihal || 'template-surat-masjid-littaqwa')
      .toLowerCase()
      .replace(/[^a-z0-9]+/g, '-')
      .replace(/(^-|-$)/g, '')
      .slice(0, 60);
    const link = document.createElement('a');
    link.download = `${slug || 'surat-masjid-littaqwa'}.png`;
    link.href = canvas.toDataURL('image/png', 1.0);
    link.click();
  }

  window.LITTAQWA_LETTER = {
    renderToCanvas,
    downloadPng,
    buildDefaultConfig,
    getDefaultDateIndo,
    getDefaultSigners
  };
})();
