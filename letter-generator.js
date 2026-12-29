// ==========================================================================
// Masjid Littaqwa — Official Letter & Invitation PNG Template Generator
// Renders crisp A4 HD (1240 x 1754 px) PNG image with official KOP Surat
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
        // Fallback to cropped PNG if SVG fails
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

  function drawWrappedBlock(ctx, text, x, y, maxWidth, lineHeight, indentFirst = 0) {
    const paragraphs = String(text || '').split('\n');
    let curY = y;
    paragraphs.forEach((para) => {
      const trimmed = para.trim();
      if (!trimmed) {
        curY += lineHeight * 0.55;
        return;
      }
      const words = trimmed.split(/\s+/);
      let line = '';
      let isFirst = true;
      words.forEach((word) => {
        const avail = isFirst ? maxWidth - indentFirst : maxWidth;
        const test = line ? `${line} ${word}` : word;
        if (ctx.measureText(test).width > avail && line) {
          ctx.fillText(line, isFirst ? x + indentFirst : x, curY);
          curY += lineHeight;
          line = word;
          isFirst = false;
        } else {
          line = test;
        }
      });
      if (line) {
        ctx.fillText(line, isFirst ? x + indentFirst : x, curY);
        curY += lineHeight;
      }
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
        nomor: '007/TML.UND/XII/2026',
        lampiran: '-',
        perihal: 'Undangan Kegiatan Masjid Littaqwa',
        tanggalSurat: getDefaultDateIndo(),
        kepada: 'Bapak/Ibu Jamaah & Pengurus Takmir Masjid Littaqwa',
        diTempat: 'Tempat',
        salamPembuka: 'Assalamu’alaikum Warahmatullahi Wabarakatuh.',
        pembuka:
          'Puji syukur kehadirat Allah SWT atas segala rahmat dan karunia-Nya. Shalawat serta salam semoga senantiasa tercurah kepada junjungan kita Nabi Muhammad SAW.\n\nDengan hormat, kami mengundang Bapak/Ibu/Saudara/i untuk berkenan hadir pada kegiatan Masjid Littaqwa Plandi - Jombang yang Insya Allah akan dilaksanakan pada:',
        hariTanggal: 'Rabu, 30 Desember 2026',
        waktu: '19:30 WIB (Ba’da Isya) – Selesai',
        tempat: 'Masjid Littaqwa, Jl. Pembina No. 23, Plandi - Jombang',
        acara: 'Kajian Rutin & Musyawarah Takmir Masjid',
        penutup:
          'Demikian surat undangan ini kami sampaikan. Atas perhatian, doa, dan kehadiran Bapak/Ibu/Saudara/i kami ucapkan terima kasih. Jazakumullahu Khairan Katsiran.',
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

    canvas.width = CANVAS_W;
    canvas.height = CANVAS_H;
    const ctx = canvas.getContext('2d');

    // Pure white A4 sheet background
    ctx.fillStyle = '#ffffff';
    ctx.fillRect(0, 0, CANVAS_W, CANVAS_H);

    // Subtle elegant document border (very light emerald-gold frame)
    ctx.strokeStyle = '#e5ede8';
    ctx.lineWidth = 2;
    ctx.strokeRect(36, 36, CANVAS_W - 72, CANVAS_H - 72);

    // Subtle top emerald accent bar
    const topGrad = ctx.createLinearGradient(36, 36, CANVAS_W - 36, 36);
    topGrad.addColorStop(0, '#0d4a2b');
    topGrad.addColorStop(0.5, '#18663c');
    topGrad.addColorStop(1, '#0d4a2b');
    ctx.fillStyle = topGrad;
    ctx.fillRect(36, 36, CANVAS_W - 72, 10);

    const marginX = 96;
    const contentW = CANVAS_W - marginX * 2;

    // ======================================================================
    // OFFICIAL KOP SURAT (Matches user's attached KOP image 100% cleanly!)
    // ======================================================================
    const kopTop = 78;
    const logoSize = 186;
    if (logo) {
      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(logo, marginX + 6, kopTop, logoSize, logoSize);
    }

    const textCenterX = marginX + logoSize + (contentW - logoSize) / 2 + 12;
    ctx.textAlign = 'center';

    // MASJID LITTAQWA
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 54px Georgia, "Times New Roman", serif';
    ctx.fillText('MASJID LITTAQWA', textCenterX, kopTop + 56);

    // Jln. Pembina No.23
    ctx.fillStyle = '#1e293b';
    ctx.font = '27px Georgia, "Times New Roman", serif';
    ctx.fillText('Jln. Pembina No.23', textCenterX, kopTop + 98);

    // Ds. Plandi, Kec. Jombang, Kab. Jombang
    ctx.fillStyle = '#0f172a';
    ctx.font = 'bold 28px Georgia, "Times New Roman", serif';
    ctx.fillText('Ds. Plandi, Kec. Jombang, Kab. Jombang', textCenterX, kopTop + 136);

    // No. HP & Email
    ctx.fillStyle = '#1e293b';
    ctx.font = '24px Georgia, "Times New Roman", serif';
    const hpText = 'No. HP: 628563069703  |  Email: ';
    const emailText = 'masjidlittaqwaplandi@gmail.com';
    const fullW = ctx.measureText(hpText + emailText).width;
    const startX = textCenterX - fullW / 2;
    ctx.textAlign = 'left';
    ctx.fillText(hpText, startX, kopTop + 174);
    ctx.fillStyle = '#1d4ed8';
    ctx.fillText(emailText, startX + ctx.measureText(hpText).width, kopTop + 174);

    // Classic Indonesian Official Double Rule under KOP
    const lineY = kopTop + logoSize + 18;
    ctx.fillStyle = '#111827';
    ctx.fillRect(marginX, lineY, contentW, 5);
    ctx.fillRect(marginX, lineY + 9, contentW, 2);

    // Subtle watermark emblem in center background
    if (logo) {
      ctx.save();
      ctx.globalAlpha = 0.045;
      const wmSize = 460;
      ctx.drawImage(logo, (CANVAS_W - wmSize) / 2, (CANVAS_H - wmSize) / 2 + 80, wmSize, wmSize);
      ctx.restore();
    }

    // ======================================================================
    // LETTER HEADER META (Nomor, Lampiran, Hal + Tanggal)
    // ======================================================================
    let y = lineY + 56;
    ctx.textAlign = 'right';
    ctx.fillStyle = '#1e293b';
    ctx.font = '25px Georgia, "Times New Roman", serif';
    ctx.fillText(cfg.tanggalSurat || getDefaultDateIndo(), CANVAS_W - marginX, y);

    ctx.textAlign = 'left';
    const metaLabelX = marginX;
    const metaColonX = marginX + 135;
    const metaValX = marginX + 158;
    const metaRows = [
      ['Nomor', cfg.mode === 'kosong' ? '........................................................' : cfg.nomor],
      ['Lampiran', cfg.mode === 'kosong' ? '........................................................' : cfg.lampiran],
      ['Perihal', cfg.mode === 'kosong' ? '........................................................' : cfg.perihal]
    ];

    metaRows.forEach(([label, val], idx) => {
      const rowY = y + idx * 36;
      ctx.font = '25px Georgia, "Times New Roman", serif';
      ctx.fillStyle = '#1e293b';
      ctx.fillText(label, metaLabelX, rowY);
      ctx.fillText(':', metaColonX, rowY);
      ctx.font = idx === 2 && cfg.mode !== 'kosong'
        ? 'bold 25px Georgia, "Times New Roman", serif'
        : '25px Georgia, "Times New Roman", serif';
      const valLines = wrapLines(ctx, val, contentW - 430);
      ctx.fillText(valLines[0] || '', metaValX, rowY);
    });

    y += 146;

    // Kepada Yth.
    ctx.fillStyle = '#1e293b';
    ctx.font = '25px Georgia, "Times New Roman", serif';
    ctx.fillText('Kepada Yth.', marginX, y);
    y += 36;
    ctx.font = 'bold 26px Georgia, "Times New Roman", serif';
    if (cfg.mode === 'kosong') {
      ctx.font = '25px Georgia, "Times New Roman", serif';
      ctx.fillText('Bapak/Ibu/Saudara/i ............................................................', marginX, y);
      y += 36;
      ctx.fillText('Di Tempat', marginX, y);
    } else {
      const kepadaLines = wrapLines(ctx, cfg.kepada, contentW - 80);
      kepadaLines.forEach((ln) => {
        ctx.fillText(ln, marginX, y);
        y += 34;
      });
      ctx.font = '25px Georgia, "Times New Roman", serif';
      ctx.fillText(`Di ${cfg.diTempat || 'Tempat'}`, marginX, y + 4);
    }

    y += 66;

    // Salam Pembuka
    ctx.font = 'italic bold 26px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#0d4a2b';
    ctx.fillText(cfg.salamPembuka, marginX, y);
    y += 46;

    // Body Content
    ctx.fillStyle = '#1e293b';
    ctx.font = '25px Georgia, "Times New Roman", serif';

    if (cfg.mode === 'kosong') {
      // Neat dotted writing lines for blank template
      for (let i = 0; i < 11; i += 1) {
        ctx.strokeStyle = '#cbd5e1';
        ctx.lineWidth = 1.5;
        ctx.setLineDash([4, 6]);
        ctx.beginPath();
        ctx.moveTo(marginX, y + i * 48);
        ctx.lineTo(CANVAS_W - marginX, y + i * 48);
        ctx.stroke();
      }
      ctx.setLineDash([]);
      y += 11 * 48 + 30;
    } else {
      y = drawWrappedBlock(ctx, cfg.pembuka, marginX, y, contentW, 38, 44);

      if (cfg.mode === 'undangan') {
        y += 12;
        // Highlighted Event Box
        const boxX = marginX + 24;
        const boxW = contentW - 48;
        const details = [
          ['Hari / Tanggal', cfg.hariTanggal],
          ['Waktu', cfg.waktu],
          ['Tempat', cfg.tempat],
          ['Acara', cfg.acara]
        ];

        // Calculate box height dynamically
        ctx.font = 'bold 25px Georgia, "Times New Roman", serif';
        let estH = 34;
        details.forEach(([, val]) => {
          const lines = wrapLines(ctx, val, boxW - 260);
          estH += Math.max(1, lines.length) * 36 + 8;
        });
        estH += 18;

        ctx.fillStyle = '#f4faf6';
        ctx.strokeStyle = '#c5dfd0';
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.roundRect(boxX, y, boxW, estH, 14);
        ctx.fill();
        ctx.stroke();

        // Left emerald accent strip inside event box
        ctx.fillStyle = '#0d4a2b';
        ctx.beginPath();
        ctx.roundRect(boxX, y, 8, estH, [14, 0, 0, 14]);
        ctx.fill();

        let innerY = y + 46;
        details.forEach(([label, val]) => {
          ctx.fillStyle = '#1e293b';
          ctx.font = '25px Georgia, "Times New Roman", serif';
          ctx.fillText(label, boxX + 28, innerY);
          ctx.fillText(':', boxX + 205, innerY);
          ctx.font = 'bold 25px Georgia, "Times New Roman", serif';
          ctx.fillStyle = '#0b3d22';
          const lines = wrapLines(ctx, val, boxW - 256);
          lines.forEach((ln) => {
            ctx.fillText(ln, boxX + 228, innerY);
            innerY += 36;
          });
          innerY += 8;
        });

        y += estH + 34;
      } else {
        y += 18;
      }

      // Penutup
      ctx.fillStyle = '#1e293b';
      ctx.font = '25px Georgia, "Times New Roman", serif';
      y = drawWrappedBlock(ctx, cfg.penutup, marginX, y, contentW, 38, 44);
    }

    // Salam Penutup
    y += 10;
    ctx.font = 'italic bold 26px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#0d4a2b';
    ctx.fillText(cfg.salamPenutup, marginX, Math.min(y, CANVAS_H - 360));

    // ======================================================================
    // SIGNATURES SECTION (Ketua & Sekretaris Takmir Masjid Littaqwa)
    // ======================================================================
    const sigTop = Math.max(Math.min(y + 72, CANVAS_H - 295), CANVAS_H - 335);
    ctx.textAlign = 'center';
    ctx.fillStyle = '#1e293b';
    ctx.font = 'bold 24px Georgia, "Times New Roman", serif';
    ctx.fillText('Pengurus Takmir Masjid Littaqwa Plandi - Jombang', CANVAS_W / 2, sigTop);

    const leftColX = marginX + contentW * 0.25;
    const rightColX = marginX + contentW * 0.75;

    ctx.font = '24px Georgia, "Times New Roman", serif';
    ctx.fillText('Ketua Takmir,', leftColX, sigTop + 44);
    ctx.fillText('Sekretaris,', rightColX, sigTop + 44);

    // Signature Names
    const nameY = sigTop + 178;
    ctx.font = 'bold 25px Georgia, "Times New Roman", serif';
    ctx.fillStyle = '#0f172a';
    ctx.fillText(cfg.ketua || 'Ali Imron, M.Pd.I', leftColX, nameY);
    ctx.fillText(cfg.sekretaris || "Afif Ma'shum, M.Pd", rightColX, nameY);

    // Underlines below names
    const kW = Math.max(220, ctx.measureText(cfg.ketua || 'Ali Imron, M.Pd.I').width + 20);
    const sW = Math.max(220, ctx.measureText(cfg.sekretaris || "Afif Ma'shum, M.Pd").width + 20);
    ctx.fillStyle = '#0f172a';
    ctx.fillRect(leftColX - kW / 2, nameY + 7, kW, 2);
    ctx.fillRect(rightColX - sW / 2, nameY + 7, sW, 2);

    // Subtle footer strip at bottom of sheet
    ctx.fillStyle = '#64748b';
    ctx.font = 'italic 19px Georgia, "Times New Roman", serif';
    ctx.fillText(
      'Masjid Littaqwa, Plandi - Jombang  •  “Masjid Makmur, Umat Sejahtera”  •  masjidlittaqwa.my.id',
      CANVAS_W / 2,
      CANVAS_H - 58
    );
    ctx.fillStyle = '#c89b2a';
    ctx.fillRect(36, CANVAS_H - 42, CANVAS_W - 72, 6);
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
