// ==========================================================================
// Masjid Littaqwa — Admin Login (/login) & Full CMS Dashboard UI
// ==========================================================================

(function () {
  const ADMIN_SECTIONS = [
    { id: 'overview', label: 'Ringkasan' },
    { id: 'kegiatan', label: 'Kegiatan Masjid' },
    { id: 'pengumuman', label: 'Pengumuman' },
    { id: 'keuangan', label: 'Keuangan Masjid' },
    { id: 'takmir', label: 'Kepengurusan (Takmir)' },
    { id: 'imam', label: 'Imam & Muadzin 5 Waktu' },
    { id: 'khotib', label: 'Khotib & Bilal' },
    { id: 'arsip', label: 'Arsip Surat' },
    { id: 'undangan', label: 'Undangan & Proposal' },
    { id: 'template_surat', label: 'Buat Surat & Undangan (PNG)' },
    { id: 'lpj', label: 'LPJ' },
    { id: 'profil', label: 'Profil & Sejarah' },
    { id: 'settings', label: 'Kontak & Umum' }
  ];

  const IMAGE_PRESETS = [
    { label: 'Foto Kajian Al-Qur’an', value: 'assets/kajian-quran.jpg' },
    { label: 'Banner Lentera Ramadhan', value: 'assets/ramadhan-banner.jpg' },
    { label: 'Ilustrasi Jadwal Kegiatan', value: 'assets/jadwal-februari.jpg' },
    { label: 'Foto Masjid Littaqwa', value: 'assets/hero-mosque.jpg' }
  ];

  let activeSection = 'overview';
  let autoSaveTimer = null;

  function formatSavedTime(iso) {
    if (!iso) return 'Auto-Save Firebase Aktif';
    try {
      const d = new Date(iso);
      return `Tersimpan otomatis ${d.toLocaleTimeString('id-ID', { hour: '2-digit', minute: '2-digit', second: '2-digit' })} WIB`;
    } catch (_) {
      return 'Tersimpan otomatis di Firebase';
    }
  }

  function updateAutoSaveBadge(state, detail, lastSavedAt) {
    const badge = document.getElementById('adminAutoSaveBadge');
    if (!badge) return;
    badge.className = `admin-autosave-badge is-${state || 'idle'}`;
    if (state === 'saving') {
      badge.innerHTML = '<span class="autosave-spinner"></span> Menyimpan ke Firebase...';
    } else if (state === 'error') {
      badge.textContent = `Gagal simpan: ${detail || 'Periksa koneksi'}`;
    } else if (state === 'saved') {
      badge.textContent = `✓ ${detail || 'Tersimpan otomatis di Firebase'}`;
    } else {
      badge.textContent = `✓ ${formatSavedTime(lastSavedAt)}`;
    }
  }

  function esc(val) {
    return String(val ?? '')
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function showToast(message, type = 'success') {
    let toast = document.getElementById('adminToast');
    if (!toast) {
      toast = document.createElement('div');
      toast.id = 'adminToast';
      toast.className = 'admin-toast';
      document.body.appendChild(toast);
    }
    toast.textContent = message;
    toast.className = `admin-toast is-visible is-${type}`;
    window.clearTimeout(toast._timer);
    toast._timer = window.setTimeout(() => {
      toast.classList.remove('is-visible');
    }, 3400);
  }

  function friendlyAuthError(err) {
    const code = (err && err.code) || '';
    if (code === 'auth/invalid-credential' || code === 'auth/wrong-password' || code === 'auth/user-not-found') {
      return 'Email atau kata sandi admin tidak sesuai.';
    }
    if (code === 'auth/invalid-email') {
      return 'Format email tidak valid.';
    }
    if (code === 'auth/too-many-requests') {
      return 'Terlalu banyak percobaan login. Silakan tunggu beberapa menit.';
    }
    return (err && err.message) || 'Gagal login. Periksa koneksi internet Anda.';
  }

  function renderAdminBar(user, navigateFn, activePageKey = 'beranda') {
    let bar = document.getElementById('adminStatusBar');
    if (!user || activePageKey === 'login') {
      if (bar) bar.remove();
      document.body.classList.remove('has-admin-bar');
      return;
    }
    if (!bar) {
      bar = document.createElement('div');
      bar.id = 'adminStatusBar';
      bar.className = 'admin-status-bar';
      document.body.appendChild(bar);
    }
    document.body.classList.add('has-admin-bar');
    const modeLabel = user.mode === 'firebase' ? 'Firebase Auto-Save' : 'Preview Lokal';
    bar.innerHTML = `
      <div class="container admin-status-inner">
        <div class="admin-status-left">
          <span class="admin-dot ${user.mode === 'firebase' ? 'is-cloud' : 'is-local'}"></span>
          <strong class="admin-status-label">Admin:</strong>
          <span class="admin-status-email">${esc(user.email)}</span>
          <span class="admin-mode-badge">${modeLabel}</span>
        </div>
        <div class="admin-status-actions">
          <button type="button" class="admin-bar-btn" id="adminBarDashboardBtn">Dashboard Admin</button>
          <button type="button" class="admin-bar-btn is-danger" id="adminBarLogoutBtn">Keluar</button>
        </div>
      </div>
    `;
    bar.querySelector('#adminBarDashboardBtn').addEventListener('click', () => navigateFn('login'));
    bar.querySelector('#adminBarLogoutBtn').addEventListener('click', async () => {
      await window.LITTAQWA_CMS.logout();
      showToast('Anda telah keluar dari mode Admin.', 'info');
      navigateFn('beranda');
    });
  }

  function renderLoginView(container, navigateFn) {
    const isFb = window.LITTAQWA_CMS.isFirebaseReady();
    container.innerHTML = `
      <div class="admin-login-shell">
        <div class="container">
          <div class="admin-login-card">
            <div class="admin-login-head">
              <span class="org-banner-kicker">PORTAL PENGELOLA TAKMIR</span>
              <h1>Login Admin Masjid Littaqwa</h1>
              <p>Masuk untuk mengelola konten seluruh menu website <strong>masjidlittaqwa.my.id</strong>.</p>
            </div>

            <form class="admin-login-form" id="adminLoginForm">
              <div class="admin-field">
                <label for="adminEmail">Username atau Email Admin</label>
                <input type="text" id="adminEmail" required placeholder="admin atau admin@masjidlittaqwa.my.id" autocomplete="username" />
              </div>
              <div class="admin-field">
                <label for="adminPassword">Kata Sandi</label>
                <input type="password" id="adminPassword" required placeholder="Masukkan kata sandi..." autocomplete="current-password" />
              </div>
              <div class="admin-login-error" id="adminLoginError" hidden></div>
              <button type="submit" class="btn-admin-primary" id="adminLoginSubmit">Masuk ke Dashboard Admin &rarr;</button>
            </form>

            <div class="admin-connection-note ${isFb ? 'is-cloud' : 'is-local'}">
              ${
                isFb
                  ? '<strong>Terhubung ke Firebase Cloud:</strong> Setiap perubahan yang disimpan otomatis tampil real-time bagi seluruh pengunjung.'
                  : '<strong>Status Firebase:</strong> <code>firebase-config.js</code> belum diisi konfigurasi proyek Firebase <em>Littaqwa</em> Anda. Anda tetap dapat masuk menggunakan email &amp; sandi apa saja (min. 4 karakter) untuk <strong>Mode Preview Lokal</strong>, atau kirimkan <code>firebaseConfig</code> agar langsung terhubung ke Cloud Firestore.'
              }
            </div>

            <div class="admin-login-foot">
              <a href="#beranda" class="admin-back-link" id="loginBackHome">&larr; Kembali ke Beranda Masjid</a>
            </div>
          </div>
        </div>
      </div>
    `;

    container.querySelector('#loginBackHome').addEventListener('click', (e) => {
      e.preventDefault();
      navigateFn('beranda');
    });

    const form = container.querySelector('#adminLoginForm');
    const errBox = container.querySelector('#adminLoginError');
    const submitBtn = container.querySelector('#adminLoginSubmit');

    form.addEventListener('submit', async (e) => {
      e.preventDefault();
      errBox.hidden = true;
      submitBtn.disabled = true;
      submitBtn.textContent = 'Memverifikasi...';
      try {
        const email = container.querySelector('#adminEmail').value;
        const pass = container.querySelector('#adminPassword').value;
        await window.LITTAQWA_CMS.login(email, pass);
        showToast('Berhasil masuk ke Dashboard Admin!');
        renderAdminWorkspace(container, navigateFn);
      } catch (err) {
        errBox.textContent = friendlyAuthError(err);
        errBox.hidden = false;
        submitBtn.disabled = false;
        submitBtn.innerHTML = 'Masuk ke Dashboard Admin &rarr;';
      }
    });
  }

  function renderSectionBody(sectionId, data) {
    const cms = window.LITTAQWA_CMS;

    if (sectionId === 'overview') {
      const keuSum = cms.getKeuanganSummary(data.keuangan);
      const isFb = cms.isFirebaseReady();
      const totalTakmir =
        1 +
        (data.takmir.nadhir.anggota || []).length +
        2 +
        (data.takmir.sekretaris.anggota || []).length +
        (data.takmir.bendahara.anggota || []).length +
        (data.takmir.seksi || []).reduce((acc, s) => acc + (s.anggota || []).length, 0);

      return `
        <div class="admin-section-head">
          <div>
            <h2>Ringkasan Portal Masjid Littaqwa</h2>
            <p>Pilih menu di samping untuk mengolah isi setiap halaman website secara langsung.</p>
          </div>
          <span class="admin-cloud-pill ${isFb ? 'is-cloud' : 'is-local'}">
            ${isFb ? 'Cloud Firestore Terhubung' : 'Mode Preview Lokal (Belum terhubung Firebase)'}
          </span>
        </div>

        <div class="admin-stats-grid">
          <div class="admin-stat-box" data-jump="kegiatan">
            <span>Kegiatan Masjid</span>
            <strong>${data.kegiatan.length} Agenda</strong>
          </div>
          <div class="admin-stat-box" data-jump="pengumuman">
            <span>Pengumuman</span>
            <strong>${data.pengumuman.length} Info</strong>
          </div>
          <div class="admin-stat-box" data-jump="keuangan">
            <span>Saldo Kas Terkini</span>
            <strong>${cms.formatRupiah(keuSum.saldoAkhir)}</strong>
          </div>
          <div class="admin-stat-box" data-jump="takmir">
            <span>Pengurus Takmir</span>
            <strong>${totalTakmir} Orang</strong>
          </div>
          <div class="admin-stat-box" data-jump="arsip">
            <span>Arsip Surat</span>
            <strong>${data.arsip.length} Dokumen</strong>
          </div>
          <div class="admin-stat-box" data-jump="lpj">
            <span>Undangan &amp; LPJ</span>
            <strong>${data.undangan.length + data.lpj.length} Item</strong>
          </div>
        </div>

        <div class="admin-card-panel">
          <h3>Penyimpanan Otomatis Firebase &amp; Cadangan Data</h3>
          <p class="admin-help">
            <strong>Auto-Save Aktif:</strong> Setiap perubahan yang Anda ketik atau simpan di menu mana pun otomatis langsung tersimpan ke <strong>Cloud Firestore</strong> dan seketika tampil di seluruh HP &amp; laptop pengunjung tanpa perlu menekan tombol sinkronisasi.
          </p>
          <div class="admin-btn-row">
            <button type="button" class="btn-admin-outline" id="btnExportJson">Unduh Backup (JSON)</button>
            <label class="btn-admin-outline admin-file-label">
              Impor Backup (JSON)
              <input type="file" id="inputImportJson" accept="application/json" hidden />
            </label>
            <button type="button" class="btn-admin-danger" id="btnResetDefaults">Kembalikan Data Bawaan</button>
          </div>
        </div>
      `;
    }

    if (sectionId === 'kegiatan') {
      const itemsHtml = data.kegiatan
        .map(
          (item, i) => `
          <div class="admin-list-card">
            <div class="admin-list-main">
              <img src="${esc(item.img)}" alt="" class="admin-mini-thumb" />
              <div>
                <div class="admin-list-title">${esc(item.title.replace(/\n/g, ' '))}</div>
                <div class="admin-list-meta">${esc(item.day)}, ${esc(item.num)} ${esc(item.month)} &middot; ${esc(item.time)} &middot; ${esc(item.location)}</div>
                <div class="admin-list-sub">Pemateri/PIC: ${esc(item.ustadz)} &middot; <span class="soft-pill">${esc(item.kategori)}</span></div>
              </div>
            </div>
            <div class="admin-list-actions">
              <button type="button" class="btn-admin-sm" data-edit-kegiatan="${i}">Edit</button>
              <button type="button" class="btn-admin-sm is-danger" data-del-kegiatan="${i}">Hapus</button>
            </div>
          </div>
        `
        )
        .join('');

      const presetOpts = IMAGE_PRESETS.map((p) => `<option value="${esc(p.value)}">${esc(p.label)}</option>`).join('');

      return `
        <div class="admin-section-head">
          <div>
            <h2>Kelola Kegiatan Masjid</h2>
            <p>Perubahan di sini langsung memperbarui <strong>Carousel Kegiatan Terdekat</strong> di Beranda dan halaman <strong>Kegiatan</strong>.</p>
          </div>
        </div>

        <form class="admin-card-panel admin-form-grid" id="formKegiatan">
          <h3 id="formKegiatanHeading">Tambah Kegiatan Baru</h3>
          <input type="hidden" name="editIndex" value="-1" />
          <div class="admin-grid-3">
            <div class="admin-field"><label>Hari</label><input name="day" required placeholder="Rabu" /></div>
            <div class="admin-field"><label>Tanggal (Angka)</label><input name="num" required placeholder="28" /></div>
            <div class="admin-field"><label>Bulan Singkat</label><input name="month" required placeholder="Jan" /></div>
          </div>
          <div class="admin-grid-2">
            <div class="admin-field"><label>Judul Kegiatan</label><input name="title" required placeholder="Kajian Tafsir Al-Qur'an" /></div>
            <div class="admin-field"><label>Kategori</label><input name="kategori" required placeholder="Kajian Rutin" /></div>
          </div>
          <div class="admin-grid-3">
            <div class="admin-field"><label>Waktu</label><input name="time" required placeholder="19:30 WIB" /></div>
            <div class="admin-field"><label>Lokasi</label><input name="location" required placeholder="Masjid Littaqwa" /></div>
            <div class="admin-field"><label>Pemateri / PIC</label><input name="ustadz" required placeholder="Drs. Lukman Hakim, M.Pd.I" /></div>
          </div>
          <div class="admin-grid-2">
            <div class="admin-field">
              <label>Pilih Gambar Bawaan</label>
              <select name="imgPreset" id="kegiatanImgPreset">
                ${presetOpts}
                <option value="custom">URL Gambar Kustom...</option>
              </select>
            </div>
            <div class="admin-field">
              <label>Path / URL Gambar</label>
              <input name="img" id="kegiatanImgInput" value="assets/kajian-quran.jpg" required />
            </div>
          </div>
          <div class="admin-field"><label>Ringkasan Singkat (Tampil di Beranda)</label><input name="desc" required placeholder="Mari hadir dan ikuti kajian rutin..." /></div>
          <div class="admin-field"><label>Detail Lengkap Kegiatan</label><textarea name="detail" rows="3" required placeholder="Uraian lengkap agenda kegiatan..."></textarea></div>
          <div class="admin-btn-row">
            <button type="submit" class="btn-admin-primary" id="btnSaveKegiatan">Simpan Kegiatan</button>
            <button type="button" class="btn-admin-outline" id="btnCancelKegiatan" hidden>Batal Edit</button>
          </div>
        </form>

        <div class="admin-list-stack">${itemsHtml || '<p class="admin-empty">Belum ada kegiatan.</p>'}</div>
      `;
    }

    if (sectionId === 'pengumuman') {
      const itemsHtml = data.pengumuman
        .map(
          (item, i) => `
          <div class="admin-list-card">
            <div class="admin-list-main">
              <img src="${esc(item.img)}" alt="" class="admin-mini-thumb" />
              <div>
                <div class="admin-list-title">${esc(item.title)}</div>
                <div class="admin-list-meta">${esc(item.date)}</div>
                <div class="admin-list-sub">${esc(item.excerpt)}</div>
              </div>
            </div>
            <div class="admin-list-actions">
              <button type="button" class="btn-admin-sm" data-edit-pengumuman="${i}">Edit</button>
              <button type="button" class="btn-admin-sm is-danger" data-del-pengumuman="${i}">Hapus</button>
            </div>
          </div>
        `
        )
        .join('');

      const presetOpts = IMAGE_PRESETS.map((p) => `<option value="${esc(p.value)}">${esc(p.label)}</option>`).join('');

      return `
        <div class="admin-section-head">
          <div>
            <h2>Kelola Pengumuman Jamaah</h2>
            <p>2 pengumuman teratas otomatis tampil pada kartu <strong>Pengumuman</strong> di Beranda.</p>
          </div>
        </div>

        <form class="admin-card-panel admin-form-grid" id="formPengumuman">
          <h3 id="formPengumumanHeading">Tambah Pengumuman Baru</h3>
          <input type="hidden" name="editIndex" value="-1" />
          <div class="admin-grid-2">
            <div class="admin-field"><label>Judul Pengumuman</label><input name="title" required placeholder="Marhaban ya Ramadhan" /></div>
            <div class="admin-field"><label>Tanggal</label><input name="date" required placeholder="29 Desember 2026" /></div>
          </div>
          <div class="admin-grid-2">
            <div class="admin-field">
              <label>Gambar Bawaan</label>
              <select name="imgPreset" id="pengumumanImgPreset">
                ${presetOpts}
                <option value="custom">URL Gambar Kustom...</option>
              </select>
            </div>
            <div class="admin-field"><label>Path / URL Gambar</label><input name="img" id="pengumumanImgInput" value="assets/ramadhan-banner.jpg" required /></div>
          </div>
          <div class="admin-field"><label>Ringkasan Singkat (Tampil di Beranda)</label><input name="excerpt" required placeholder="Ringkasan 1 kalimat..." /></div>
          <div class="admin-field"><label>Isi Pengumuman Lengkap</label><textarea name="body" rows="3" required></textarea></div>
          <div class="admin-field">
            <label>Poin Penting (Opsional — format 1 baris: <code>Judul Poin | Keterangan</code>)</label>
            <textarea name="highlights" rows="3" placeholder="Buka Puasa Bersama | Setiap hari pukul 17:30 WIB"></textarea>
          </div>
          <div class="admin-btn-row">
            <button type="submit" class="btn-admin-primary">Simpan Pengumuman</button>
            <button type="button" class="btn-admin-outline" id="btnCancelPengumuman" hidden>Batal Edit</button>
          </div>
        </form>

        <div class="admin-list-stack">${itemsHtml || '<p class="admin-empty">Belum ada pengumuman.</p>'}</div>
      `;
    }

    if (sectionId === 'keuangan') {
      const keu = data.keuangan;
      const sum = cms.getKeuanganSummary(keu);
      const rowsHtml = (keu.transaksi || [])
        .map(
          (t, i) => `
          <tr>
            <td data-label="Tanggal" class="col-date">${esc(t.tgl)}</td>
            <td data-label="Uraian" class="col-bold col-uraian">${esc(t.uraian)}</td>
            <td data-label="Kategori"><span class="soft-pill">${esc(t.kategori)}</span></td>
            <td data-label="Nominal" class="col-right col-nominal ${t.tipe === 'in' ? 'amt-in' : 'amt-out'}"><span class="nominal-val">${t.tipe === 'in' ? '+' : '-'} ${cms.formatRupiah(t.jumlah)}</span></td>
            <td data-label="Aksi" class="col-center">
              <button type="button" class="btn-admin-sm is-danger" data-del-trx="${i}">Hapus</button>
            </td>
          </tr>
        `
        )
        .join('');

      return `
        <div class="admin-section-head">
          <div>
            <h2>Kelola Keuangan Masjid</h2>
            <p>Total Pemasukan, Pengeluaran, dan Saldo Kas Terkini dihitung otomatis dari daftar mutasi kas.</p>
          </div>
        </div>

        <div class="kpi-grid">
          ${sum.cards
            .map(
              (c) => `
              <div class="kpi-card kpi-${c.tone}">
                <span class="kpi-label">${esc(c.label)}</span>
                <strong class="kpi-amount">${esc(c.amount)}</strong>
                <span class="kpi-note">${esc(c.note)}</span>
              </div>
            `
            )
            .join('')}
        </div>

        <form class="admin-card-panel admin-form-grid" id="formKeuanganMeta">
          <h3>Pengaturan Periode &amp; Saldo Awal</h3>
          <div class="admin-grid-3">
            <div class="admin-field"><label>Nama Periode</label><input name="periode" value="${esc(keu.periode)}" required /></div>
            <div class="admin-field"><label>Tanggal Pembaruan</label><input name="updated" value="${esc(keu.updated)}" required /></div>
            <div class="admin-field"><label>Saldo Awal (Angka Rupiah)</label><input type="number" name="saldoAwal" value="${Number(keu.saldoAwal) || 0}" required /></div>
          </div>
          <div class="admin-field"><label>Catatan Saldo Awal</label><input name="saldoAwalNote" value="${esc(keu.saldoAwalNote || '')}" /></div>
          <div class="admin-btn-row">
            <button type="submit" class="btn-admin-primary">Simpan Pengaturan Kas</button>
          </div>
        </form>

        <form class="admin-card-panel admin-form-grid" id="formAddTrx">
          <h3>Tambah Mutasi Kas Baru</h3>
          <div class="admin-grid-4">
            <div class="admin-field"><label>Tanggal</label><input name="tgl" required placeholder="29 Des 2026" /></div>
            <div class="admin-field">
              <label>Jenis Transaksi</label>
              <select name="tipe">
                <option value="in">Pemasukan (+)</option>
                <option value="out">Pengeluaran (-)</option>
              </select>
            </div>
            <div class="admin-field"><label>Kategori</label><input name="kategori" required placeholder="Pemasukan / Operasional" /></div>
            <div class="admin-field"><label>Nominal (Rp)</label><input type="number" name="jumlah" min="1" required placeholder="1500000" /></div>
          </div>
          <div class="admin-field"><label>Uraian Transaksi</label><input name="uraian" required placeholder="Infaq Sholat Jumat / Pembayaran Listrik" /></div>
          <div class="admin-btn-row">
            <button type="submit" class="btn-admin-primary">+ Tambahkan ke Mutasi Kas</button>
          </div>
        </form>

        <div class="sk-table-wrap keuangan-table-wrap">
          <table class="sk-table keuangan-table">
            <thead>
              <tr>
                <th>TANGGAL</th>
                <th>URAIAN</th>
                <th>KATEGORI</th>
                <th class="col-right">NOMINAL</th>
                <th class="col-center">AKSI</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      `;
    }

    if (sectionId === 'takmir') {
      const t = data.takmir;
      const formatList = (arr) =>
        (arr || []).map((a) => (a.ket ? `${a.nama} | ${a.ket}` : a.nama)).join('\n');

      const seksiFields = (t.seksi || [])
        .map(
          (s, idx) => `
          <div class="admin-subbox">
            <div class="admin-grid-2">
              <div class="admin-field">
                <label>Nama Seksi #${idx + 1}</label>
                <input name="seksi_nama_${idx}" value="${esc(s.nama)}" required />
              </div>
              <div class="admin-field">
                <label>Daftar Anggota (1 baris per orang; tambah <code>| Koordinator</code> bila Koordinator)</label>
                <textarea name="seksi_anggota_${idx}" rows="3">${esc(formatList(s.anggota))}</textarea>
              </div>
            </div>
          </div>
        `
        )
        .join('');

      return `
        <div class="admin-section-head">
          <div>
            <h2>Kelola Kepengurusan Masjid (Bagan Takmir)</h2>
            <p>Perubahan di sini otomatis membentuk ulang <strong>Bagan Struktur Organisasi</strong> dan <strong>Daftar Tabel SK</strong>.</p>
          </div>
        </div>

        <form class="admin-card-panel admin-form-grid" id="formTakmir">
          <h3>Header SK &amp; Pengurus Inti</h3>
          <div class="admin-grid-2">
            <div class="admin-field"><label>Judul SK</label><input name="title" value="${esc(t.title)}" required /></div>
            <div class="admin-field"><label>Nomor SK</label><input name="nomor" value="${esc(t.nomor)}" required /></div>
          </div>
          <div class="admin-grid-2">
            <div class="admin-field"><label>Periode</label><input name="periode" value="${esc(t.periode)}" required /></div>
            <div class="admin-field"><label>Tahun</label><input name="tahun" value="${esc(t.tahun)}" required /></div>
          </div>
          <div class="admin-grid-2">
            <div class="admin-field"><label>Pelindung (Nama)</label><input name="pelindungNama" value="${esc(t.pelindung.nama)}" required /></div>
            <div class="admin-field"><label>Pelindung (Jabatan/Keterangan)</label><input name="pelindungSub" value="${esc(t.pelindung.sub)}" required /></div>
          </div>
          <div class="admin-grid-2">
            <div class="admin-field"><label>Ketua Takmir</label><input name="ketuaNama" value="${esc(t.pimpinan.ketua.nama)}" required /></div>
            <div class="admin-field"><label>Wakil Ketua</label><input name="wakilNama" value="${esc(t.pimpinan.wakil.nama)}" required /></div>
          </div>
          <div class="admin-grid-3">
            <div class="admin-field">
              <label>Nadhir (1 nama per baris)</label>
              <textarea name="nadhirList" rows="3">${esc(formatList(t.nadhir.anggota))}</textarea>
            </div>
            <div class="admin-field">
              <label>Sekretaris (1 nama per baris)</label>
              <textarea name="sekretarisList" rows="3">${esc(formatList(t.sekretaris.anggota))}</textarea>
            </div>
            <div class="admin-field">
              <label>Bendahara (1 nama per baris)</label>
              <textarea name="bendaharaList" rows="3">${esc(formatList(t.bendahara.anggota))}</textarea>
            </div>
          </div>

          <h3 style="margin-top:8px;">Daftar Seksi-Seksi</h3>
          ${seksiFields}

          <div class="admin-btn-row">
            <button type="submit" class="btn-admin-primary">Simpan Struktur Kepengurusan</button>
          </div>
        </form>
      `;
    }

    if (sectionId === 'imam') {
      const rows = data.imam
        .map(
          (row, idx) => `
          <div class="admin-grid-4 admin-subbox">
            <div class="admin-field"><label>Waktu Sholat</label><input value="${esc(row.waktu)}" disabled /></div>
            <div class="admin-field"><label>Imam Utama</label><input name="imam_${idx}" value="${esc(row.imam)}" required /></div>
            <div class="admin-field"><label>Imam Badal</label><input name="imamBadal_${idx}" value="${esc(row.imamBadal || '')}" required /></div>
            <div class="admin-field"><label>Muadzin</label><input name="muadzin_${idx}" value="${esc(row.muadzin)}" required /></div>
          </div>
        `
        )
        .join('');
      return `
        <div class="admin-section-head">
          <div>
            <h2>Kelola Imam &amp; Muadzin Sholat Maktubah (5 Waktu)</h2>
            <p>Jam sholat otomatis mengikuti Kemenag RI Kab. Jombang; perubahan nama Imam Utama, Imam Badal, &amp; Muadzin otomatis tersimpan ke Firebase.</p>
          </div>
        </div>
        <form class="admin-card-panel admin-form-grid" id="formImam">
          ${rows}
          <div class="admin-btn-row"><button type="submit" class="btn-admin-primary">Simpan Jadwal Imam &amp; Muadzin</button></div>
        </form>
      `;
    }

    if (sectionId === 'khotib') {
      const kh = data.khotib;
      const officerFields = (kh.petugas || [])
        .map(
          (p, idx) => `
          <div class="admin-grid-4 admin-subbox">
            <div class="admin-field"><label>No. ${p.no} · Khotib / Imam</label><input name="kh_khotib_${idx}" value="${esc(p.khotib)}" required /></div>
            <div class="admin-field"><label>Bilal</label><input name="kh_bilal_${idx}" value="${esc(p.bilal)}" required /></div>
            <div class="admin-field"><label>Muadzin</label><input name="kh_muadzin_${idx}" value="${esc(p.muadzin || '')}" placeholder="(Opsional)" /></div>
            <div class="admin-field"><label>Pasaran / Ket.</label><input name="kh_ket_${idx}" value="${esc(p.ket || '')}" /></div>
          </div>
        `
        )
        .join('');
      return `
        <div class="admin-section-head">
          <div>
            <h2>Kelola Imam, Khatib, Bilal &amp; Muadzin Sholat Jum&rsquo;at</h2>
            <p>Ubah nama petugas nomor 1&ndash;10 atau catatan kontak di bawah; jadwal 12 bulan otomatis mengikuti dan tersimpan ke Firebase.</p>
          </div>
        </div>
        <form class="admin-card-panel admin-form-grid" id="formKhotibOfficers">
          <div class="admin-grid-2">
            <div class="admin-field"><label>Tahun Jadwal</label><input name="tahun" value="${esc(kh.tahun || '2027')}" required /></div>
            <div class="admin-field"><label>Catatan / Kontak Ketua Takmir</label><input name="catatan" value="${esc(kh.catatan || '')}" required /></div>
          </div>
          <h3>Daftar 10 Petugas Sholat Jum&rsquo;at</h3>
          ${officerFields}
          <div class="admin-btn-row"><button type="submit" class="btn-admin-primary">Simpan Daftar Petugas Jum&rsquo;at</button></div>
        </form>
      `;
    }

    if (sectionId === 'arsip') {
      const rows = data.arsip
        .map(
          (r, i) => `
          <tr>
            <td data-label="Nomor" class="col-bold">${esc(r.nomor)}</td>
            <td data-label="Tanggal" class="col-date">${esc(r.tanggal)}</td>
            <td data-label="Perihal" class="col-uraian">${esc(r.perihal)}</td>
            <td data-label="Kategori"><span class="soft-pill">${esc(r.jenis)}</span></td>
            <td data-label="Status"><span class="org-badge-koor">${esc(r.status)}</span></td>
            <td data-label="Aksi" class="col-center">
              <div class="admin-table-actions">
                <button type="button" class="btn-admin-sm" data-dl-arsip="${i}" title="Unduh gambar PNG">Unduh PNG</button>
                <button type="button" class="btn-admin-sm is-danger" data-del-arsip="${i}">Hapus</button>
              </div>
            </td>
          </tr>
        `
        )
        .join('');
      return `
        <div class="admin-section-head">
          <div><h2>Kelola Arsip Surat</h2><p>Catat surat keputusan, surat masuk, dan surat keluar sekretariat takmir atau unduh template gambarnya.</p></div>
          <button type="button" class="btn-admin-primary" data-jump="template_surat">Buat Template Surat (PNG) &rarr;</button>
        </div>
        <form class="admin-card-panel admin-form-grid" id="formArsip">
          <h3>Tambah Arsip Surat</h3>
          <div class="admin-grid-3">
            <div class="admin-field"><label>Nomor Surat</label><input name="nomor" required placeholder="001/TML.SRT/I/2027" /></div>
            <div class="admin-field"><label>Tanggal</label><input name="tanggal" required placeholder="02 Jan 2027" /></div>
            <div class="admin-field"><label>Kategori</label><input name="jenis" required placeholder="Surat Keputusan / Surat Keluar" /></div>
          </div>
          <div class="admin-grid-2">
            <div class="admin-field"><label>Perihal</label><input name="perihal" required placeholder="Perihal surat..." /></div>
            <div class="admin-field"><label>Status</label><input name="status" required value="Aktif" /></div>
          </div>
          <div class="admin-btn-row"><button type="submit" class="btn-admin-primary">+ Tambah Arsip Surat</button></div>
        </form>
        <div class="sk-table-wrap keuangan-table-wrap">
          <table class="sk-table keuangan-table">
            <thead><tr><th>NOMOR</th><th>TANGGAL</th><th>PERIHAL</th><th>KATEGORI</th><th>STATUS</th><th class="col-center">AKSI</th></tr></thead>
            <tbody>${rows}</tbody>
          </table>
        </div>
      `;
    }

    if (sectionId === 'undangan') {
      const items = data.undangan
        .map(
          (u, i) => `
          <div class="admin-list-card">
            <div>
              <div class="admin-list-title">${esc(u.judul)}</div>
              <div class="admin-list-meta">${esc(u.tanggal)} &middot; ${esc(u.jenis)} &middot; <strong>${esc(u.status)}</strong></div>
              <div class="admin-list-sub">${esc(u.ringkas)}</div>
            </div>
            <div class="admin-list-actions">
              <button type="button" class="btn-admin-sm" data-dl-undangan="${i}">Unduh PNG</button>
              <button type="button" class="btn-admin-sm is-danger" data-del-undangan="${i}">Hapus</button>
            </div>
          </div>
        `
        )
        .join('');
      return `
        <div class="admin-section-head">
          <div><h2>Kelola Undangan &amp; Proposal Kegiatan</h2><p>Tambah, hapus, atau unduh template gambar undangan ber-KOP Masjid Littaqwa.</p></div>
          <button type="button" class="btn-admin-primary" data-jump="template_surat">Buat Template Undangan (PNG) &rarr;</button>
        </div>
        <form class="admin-card-panel admin-form-grid" id="formUndangan">
          <h3>Tambah Undangan / Proposal</h3>
          <div class="admin-grid-2">
            <div class="admin-field"><label>Judul</label><input name="judul" required placeholder="Undangan Pengajian..." /></div>
            <div class="admin-field"><label>Tanggal</label><input name="tanggal" required placeholder="29 Desember 2026" /></div>
          </div>
          <div class="admin-grid-2">
            <div class="admin-field"><label>Jenis</label><input name="jenis" required placeholder="Undangan Jamaah / Proposal Kegiatan" /></div>
            <div class="admin-field"><label>Status</label><input name="status" required placeholder="Terjadwal / Disetujui Takmir" /></div>
          </div>
          <div class="admin-field"><label>Ringkasan</label><textarea name="ringkas" rows="2" required></textarea></div>
          <div class="admin-btn-row"><button type="submit" class="btn-admin-primary">+ Tambah Undangan / Proposal</button></div>
        </form>
        <div class="admin-list-stack">${items}</div>
      `;
    }

    if (sectionId === 'template_surat') {
      const def = window.LITTAQWA_LETTER.buildDefaultConfig();
      return `
        <div class="admin-section-head">
          <div>
            <h2>Buat &amp; Unduh Template Surat / Undangan (PNG)</h2>
            <p>Isi form di sebelah kiri, lihat pratinjau langsung ber-<strong>KOP Resmi Masjid Littaqwa</strong> di kanan, lalu klik <strong>Unduh Gambar (PNG)</strong> — langsung siap kirim WhatsApp atau cetak A4!</p>
          </div>
        </div>

        <div class="letter-studio">
          <form class="admin-card-panel admin-form-grid" id="formLetterStudio">
            <div class="admin-grid-3">
              <div class="admin-field">
                <label>Jenis Template</label>
                <select name="mode" id="letterModeSelect">
                  <option value="undangan" selected>Undangan Resmi</option>
                  <option value="surat">Surat Edaran / Pemberitahuan</option>
                  <option value="kosong">Template Kosong (Kop &amp; Kerangka)</option>
                </select>
              </div>
              <div class="admin-field">
                <label>Gaya Tampilan Surat</label>
                <select name="style">
                  <option value="formal" selected>Resmi Klasik (Putih Bersih A4)</option>
                  <option value="elegan">Elegan Berbingkai (Share WA)</option>
                </select>
              </div>
              <div class="admin-field">
                <label>Tanggal Surat</label>
                <input name="tanggalSurat" value="${esc(def.tanggalSurat)}" required />
              </div>
            </div>

            <div class="admin-grid-3">
              <div class="admin-field">
                <label>Nomor Surat (Otomatis)</label>
                <input name="nomor" id="letterNomorInput" value="${esc(def.nomor)}" />
              </div>
              <div class="admin-field"><label>Lampiran</label><input name="lampiran" value="${esc(def.lampiran)}" /></div>
              <div class="admin-field"><label>Perihal</label><input name="perihal" value="${esc(def.perihal)}" /></div>
            </div>
            <p class="admin-help" style="margin:-6px 0 4px;font-size:12px;">
              Aturan penomoran: mulai <strong>001</strong> tiap awal tahun baru (Januari 2027 &rarr; <code>001/TML.UND/I/2027</code>), bulan otomatis menyesuaikan angka Romawi (<code>I</code>&ndash;<code>XII</code>) sesuai Tanggal Surat.
            </p>

            <div class="admin-grid-2">
              <div class="admin-field"><label>Kepada Yth.</label><input name="kepada" value="${esc(def.kepada)}" /></div>
              <div class="admin-field"><label>Di</label><input name="diTempat" value="${esc(def.diTempat)}" /></div>
            </div>

            <div class="admin-field">
              <label>Paragraf Pembuka / Isi Surat</label>
              <textarea name="pembuka" rows="4">${esc(def.pembuka)}</textarea>
            </div>

            <div class="admin-subbox" id="letterEventFields">
              <div class="admin-grid-2">
                <div class="admin-field"><label>Hari / Tanggal Acara</label><input name="hariTanggal" value="${esc(def.hariTanggal)}" /></div>
                <div class="admin-field"><label>Waktu</label><input name="waktu" value="${esc(def.waktu)}" /></div>
              </div>
              <div class="admin-grid-2" style="margin-top:10px;">
                <div class="admin-field"><label>Tempat</label><input name="tempat" value="${esc(def.tempat)}" /></div>
                <div class="admin-field"><label>Acara / Agenda</label><input name="acara" value="${esc(def.acara)}" /></div>
              </div>
            </div>

            <div class="admin-field">
              <label>Paragraf Penutup</label>
              <textarea name="penutup" rows="3">${esc(def.penutup)}</textarea>
            </div>

            <div class="admin-grid-2">
              <div class="admin-field"><label>Ketua Takmir</label><input name="ketua" value="${esc(def.ketua)}" /></div>
              <div class="admin-field"><label>Sekretaris</label><input name="sekretaris" value="${esc(def.sekretaris)}" /></div>
            </div>

            <div class="admin-btn-row">
              <button type="button" class="btn-admin-primary" id="btnDownloadLetterPng">Unduh Gambar (PNG HD)</button>
              <button type="button" class="btn-admin-outline" id="btnSaveAndDownloadLetter">Simpan ke Daftar &amp; Unduh PNG</button>
            </div>
          </form>

          <div class="letter-preview-panel">
            <div class="letter-preview-head">
              <strong>Pratinjau Langsung (A4 · 1240&times;1754px)</strong>
              <span class="soft-pill">Siap WA &amp; Cetak</span>
            </div>
            <div class="letter-preview-box">
              <canvas id="letterPreviewCanvas" class="letter-canvas"></canvas>
            </div>
          </div>
        </div>
      `;
    }

    if (sectionId === 'lpj') {
      const items = data.lpj
        .map(
          (l, i) => `
          <div class="admin-list-card">
            <div>
              <div class="admin-list-title">${esc(l.judul)}</div>
              <div class="admin-list-meta">Periode: ${esc(l.tanggal)} &middot; ${esc(l.penanggungJawab)} &middot; <strong>${esc(l.status)}</strong></div>
              <div class="admin-list-sub">${esc(l.ringkas)}</div>
            </div>
            <div class="admin-list-actions"><button type="button" class="btn-admin-sm is-danger" data-del-lpj="${i}">Hapus</button></div>
          </div>
        `
        )
        .join('');
      return `
        <div class="admin-section-head">
          <div><h2>Kelola Laporan Pertanggungjawaban (LPJ)</h2><p>Dokumentasikan LPJ kegiatan dan keuangan tahunan masjid.</p></div>
        </div>
        <form class="admin-card-panel admin-form-grid" id="formLpj">
          <h3>Tambah LPJ Baru</h3>
          <div class="admin-grid-2">
            <div class="admin-field"><label>Judul LPJ</label><input name="judul" required placeholder="LPJ Kegiatan..." /></div>
            <div class="admin-field"><label>Periode / Tanggal</label><input name="tanggal" required placeholder="Desember 2026" /></div>
          </div>
          <div class="admin-grid-2">
            <div class="admin-field"><label>Penanggung Jawab</label><input name="penanggungJawab" required placeholder="Seksi PHBI / Bendahara" /></div>
            <div class="admin-field"><label>Status</label><input name="status" required value="Selesai & Terverifikasi" /></div>
          </div>
          <div class="admin-field"><label>Ringkasan Laporan</label><textarea name="ringkas" rows="2" required></textarea></div>
          <div class="admin-btn-row"><button type="submit" class="btn-admin-primary">+ Tambah LPJ</button></div>
        </form>
        <div class="admin-list-stack">${items}</div>
      `;
    }

    if (sectionId === 'profil') {
      const p = data.profil;
      const chaptersHtml = (p.chapters || [])
        .map(
          (ch, idx) => `
          <div class="admin-subbox">
            <div class="admin-grid-2">
              <div class="admin-field"><label>Label Bab ${esc(ch.num)}</label><input name="ch_tag_${idx}" value="${esc(ch.tag)}" required /></div>
              <div class="admin-field"><label>Judul Bab ${esc(ch.num)}</label><input name="ch_title_${idx}" value="${esc(ch.title)}" required /></div>
            </div>
            <div class="admin-field"><label>Isi Bab ${esc(ch.num)} (pisahkan paragraf dengan Enter 2x)</label><textarea name="ch_body_${idx}" rows="5">${esc(ch.body)}</textarea></div>
            ${
              ch.archiveNote !== undefined
                ? `<div class="admin-field"><label>Catatan Arsip 1888</label><textarea name="ch_archive_${idx}" rows="3">${esc(ch.archiveNote)}</textarea></div>`
                : ''
            }
            ${
              ch.odcbNote !== undefined
                ? `<div class="admin-field"><label>Catatan Pelestarian ODCB</label><textarea name="ch_odcb_${idx}" rows="3">${esc(ch.odcbNote)}</textarea></div>`
                : ''
            }
          </div>
        `
        )
        .join('');

      return `
        <div class="admin-section-head">
          <div><h2>Kelola Profil &amp; Sejarah Masjid</h2><p>Edit ringkasan profil, fakta utama, dan naskah 5 bab Sejarah Masjid Littaqwa.</p></div>
        </div>
        <form class="admin-card-panel admin-form-grid" id="formProfil">
          <div class="admin-field"><label>Ringkasan Pengantar Profil</label><textarea name="lead" rows="3" required>${esc(p.lead)}</textarea></div>
          <div class="admin-grid-4">
            ${(p.stats || [])
              .map(
                (st, i) => `
                <div class="admin-field">
                  <label>${esc(st.label)}</label>
                  <input name="stat_val_${i}" value="${esc(st.val)}" required />
                </div>
              `
              )
              .join('')}
          </div>
          <h3>Naskah Sejarah Masjid (5 Bab)</h3>
          ${chaptersHtml}
          <div class="admin-btn-row"><button type="submit" class="btn-admin-primary">Simpan Profil &amp; Sejarah</button></div>
        </form>
      `;
    }

    // settings / kontak
    const s = data.settings;
    return `
      <div class="admin-section-head">
        <div><h2>Kelola Kontak &amp; Pengaturan Umum</h2><p>Perbarui alamat, telepon, motto, dan tautan media sosial yang tampil di Header, Footer, &amp; halaman Kontak.</p></div>
      </div>
      <form class="admin-card-panel admin-form-grid" id="formSettings">
        <div class="admin-grid-2">
          <div class="admin-field"><label>Nama Masjid (Topbar)</label><input name="namaMasjid" value="${esc(s.namaMasjid)}" required /></div>
          <div class="admin-field"><label>Motto Masjid</label><input name="motto" value="${esc(s.motto)}" required /></div>
        </div>
        <div class="admin-grid-2">
          <div class="admin-field"><label>Alamat Singkat (Footer)</label><input name="alamat" value="${esc(s.alamat)}" required /></div>
          <div class="admin-field"><label>Telepon / WhatsApp Sekretariat</label><input name="telepon" value="${esc(s.telepon)}" required /></div>
        </div>
        <div class="admin-field"><label>Alamat Lengkap (Halaman Kontak)</label><input name="alamatLengkap" value="${esc(s.alamatLengkap)}" required /></div>
        <div class="admin-grid-2">
          <div class="admin-field"><label>Jam Layanan Sekretariat</label><input name="jamLayanan" value="${esc(s.jamLayanan)}" required /></div>
          <div class="admin-field"><label>Label Media Resmi</label><input name="mediaResmi" value="${esc(s.mediaResmi)}" required /></div>
        </div>
        <div class="admin-grid-3">
          <div class="admin-field"><label>Link YouTube</label><input name="youtubeUrl" value="${esc(s.youtubeUrl)}" /></div>
          <div class="admin-field"><label>Link Facebook</label><input name="facebookUrl" value="${esc(s.facebookUrl)}" /></div>
          <div class="admin-field"><label>Link Instagram</label><input name="instagramUrl" value="${esc(s.instagramUrl)}" /></div>
        </div>
        <div class="admin-btn-row"><button type="submit" class="btn-admin-primary">Simpan Pengaturan &amp; Kontak</button></div>
      </form>
    `;
  }

  async function saveSilent(nextData) {
    try {
      await window.LITTAQWA_CMS.saveData(nextData);
    } catch (err) {
      showToast((err && err.message) || 'Gagal menyimpan otomatis ke Firebase.', 'error');
    }
  }

  function attachAutoSave(formEl, buildNextDataFn) {
    if (!formEl) return;
    const schedule = () => {
      updateAutoSaveBadge('saving');
      window.clearTimeout(autoSaveTimer);
      autoSaveTimer = window.setTimeout(async () => {
        const nextData = buildNextDataFn();
        if (nextData) {
          await saveSilent(nextData);
        }
      }, 850);
    };
    formEl.addEventListener('input', schedule);
    formEl.addEventListener('change', schedule);
  }

  async function saveAndRefresh(nextData, container, navigateFn, successMsg) {
    try {
      const res = await window.LITTAQWA_CMS.saveData(nextData);
      const suffix = res.synced === 'firebase' ? ' (Otomatis tersimpan di Firebase)' : ' (Preview Lokal)';
      showToast(successMsg + suffix, 'success');
      renderAdminWorkspace(container, navigateFn);
    } catch (err) {
      showToast((err && err.message) || 'Gagal menyimpan perubahan.', 'error');
    }
  }

  function bindSectionEvents(container, navigateFn) {
    const cms = window.LITTAQWA_CMS;

    // Overview quick jumps & backup controls
    container.querySelectorAll('[data-jump]').forEach((el) => {
      el.addEventListener('click', () => {
        activeSection = el.dataset.jump;
        renderAdminWorkspace(container, navigateFn);
      });
    });

    const btnSync = container.querySelector('#btnSyncCloud');
    if (btnSync) {
      btnSync.addEventListener('click', async () => {
        await saveAndRefresh(cms.deepClone(cms.getData()), container, navigateFn, 'Seluruh data berhasil disinkronkan!');
      });
    }

    const btnExport = container.querySelector('#btnExportJson');
    if (btnExport) {
      btnExport.addEventListener('click', () => {
        const blob = new Blob([JSON.stringify(cms.getData(), null, 2)], { type: 'application/json' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = `backup-masjid-littaqwa-${new Date().toISOString().slice(0, 10)}.json`;
        a.click();
        URL.revokeObjectURL(url);
        showToast('Backup JSON berhasil diunduh.');
      });
    }

    const inputImport = container.querySelector('#inputImportJson');
    if (inputImport) {
      inputImport.addEventListener('change', async (e) => {
        const file = e.target.files && e.target.files[0];
        if (!file) return;
        try {
          const text = await file.text();
          const parsed = JSON.parse(text);
          await saveAndRefresh(parsed, container, navigateFn, 'Backup JSON berhasil diimpor!');
        } catch (_) {
          showToast('File JSON tidak valid.', 'error');
        }
      });
    }

    const btnReset = container.querySelector('#btnResetDefaults');
    if (btnReset) {
      btnReset.addEventListener('click', async () => {
        if (!window.confirm('Kembalikan seluruh data portal ke data bawaan resmi Masjid Littaqwa?')) return;
        try {
          await cms.resetToDefault();
          showToast('Data berhasil dikembalikan ke bawaan.');
          renderAdminWorkspace(container, navigateFn);
        } catch (err) {
          showToast(err.message || 'Gagal reset data.', 'error');
        }
      });
    }

    // Kegiatan events
    const formKegiatan = container.querySelector('#formKegiatan');
    if (formKegiatan) {
      const preset = container.querySelector('#kegiatanImgPreset');
      const imgInput = container.querySelector('#kegiatanImgInput');
      preset.addEventListener('change', () => {
        if (preset.value !== 'custom') imgInput.value = preset.value;
      });
      const cancelBtn = container.querySelector('#btnCancelKegiatan');
      cancelBtn.addEventListener('click', () => {
        formKegiatan.reset();
        formKegiatan.editIndex.value = '-1';
        imgInput.value = 'assets/kajian-quran.jpg';
        container.querySelector('#formKegiatanHeading').textContent = 'Tambah Kegiatan Baru';
        cancelBtn.hidden = true;
      });

      formKegiatan.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(formKegiatan);
        const item = {
          day: String(fd.get('day')).trim(),
          num: String(fd.get('num')).trim(),
          month: String(fd.get('month')).trim(),
          title: String(fd.get('title')).trim(),
          kategori: String(fd.get('kategori')).trim(),
          time: String(fd.get('time')).trim(),
          location: String(fd.get('location')).trim(),
          ustadz: String(fd.get('ustadz')).trim(),
          img: String(fd.get('img')).trim() || 'assets/kajian-quran.jpg',
          desc: String(fd.get('desc')).trim(),
          detail: String(fd.get('detail')).trim()
        };
        const next = cms.deepClone(cms.getData());
        const idx = Number(fd.get('editIndex'));
        if (idx >= 0 && next.kegiatan[idx]) {
          next.kegiatan[idx] = item;
        } else {
          next.kegiatan.unshift(item);
        }
        await saveAndRefresh(next, container, navigateFn, 'Kegiatan masjid berhasil disimpan!');
      });

      container.querySelectorAll('[data-edit-kegiatan]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.editKegiatan);
          const item = cms.getData().kegiatan[idx];
          if (!item) return;
          formKegiatan.editIndex.value = String(idx);
          formKegiatan.day.value = item.day;
          formKegiatan.num.value = item.num;
          formKegiatan.month.value = item.month;
          formKegiatan.title.value = item.title.replace(/\n/g, ' ');
          formKegiatan.kategori.value = item.kategori || '';
          formKegiatan.time.value = item.time;
          formKegiatan.location.value = item.location;
          formKegiatan.ustadz.value = item.ustadz;
          formKegiatan.img.value = item.img;
          formKegiatan.desc.value = item.desc;
          formKegiatan.detail.value = item.detail;
          container.querySelector('#formKegiatanHeading').textContent = `Edit Kegiatan: ${item.title.replace(/\n/g, ' ')}`;
          cancelBtn.hidden = false;
          formKegiatan.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      container.querySelectorAll('[data-del-kegiatan]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const idx = Number(btn.dataset.delKegiatan);
          if (!window.confirm('Hapus kegiatan ini?')) return;
          const next = cms.deepClone(cms.getData());
          next.kegiatan.splice(idx, 1);
          await saveAndRefresh(next, container, navigateFn, 'Kegiatan berhasil dihapus.');
        });
      });
    }

    // Pengumuman events
    const formPengumuman = container.querySelector('#formPengumuman');
    if (formPengumuman) {
      const preset = container.querySelector('#pengumumanImgPreset');
      const imgInput = container.querySelector('#pengumumanImgInput');
      preset.addEventListener('change', () => {
        if (preset.value !== 'custom') imgInput.value = preset.value;
      });
      const cancelBtn = container.querySelector('#btnCancelPengumuman');
      cancelBtn.addEventListener('click', () => {
        formPengumuman.reset();
        formPengumuman.editIndex.value = '-1';
        imgInput.value = 'assets/ramadhan-banner.jpg';
        container.querySelector('#formPengumumanHeading').textContent = 'Tambah Pengumuman Baru';
        cancelBtn.hidden = true;
      });

      formPengumuman.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(formPengumuman);
        const highlights = String(fd.get('highlights') || '')
          .split('\n')
          .map((l) => l.trim())
          .filter(Boolean)
          .map((line) => {
            const [label, ...rest] = line.split('|');
            return { label: (label || '').trim(), value: rest.join('|').trim() || '-' };
          });
        const item = {
          title: String(fd.get('title')).trim(),
          date: String(fd.get('date')).trim(),
          img: String(fd.get('img')).trim() || 'assets/ramadhan-banner.jpg',
          excerpt: String(fd.get('excerpt')).trim(),
          body: String(fd.get('body')).trim(),
          highlights
        };
        const next = cms.deepClone(cms.getData());
        const idx = Number(fd.get('editIndex'));
        if (idx >= 0 && next.pengumuman[idx]) {
          next.pengumuman[idx] = item;
        } else {
          next.pengumuman.unshift(item);
        }
        await saveAndRefresh(next, container, navigateFn, 'Pengumuman berhasil disimpan!');
      });

      container.querySelectorAll('[data-edit-pengumuman]').forEach((btn) => {
        btn.addEventListener('click', () => {
          const idx = Number(btn.dataset.editPengumuman);
          const item = cms.getData().pengumuman[idx];
          if (!item) return;
          formPengumuman.editIndex.value = String(idx);
          formPengumuman.title.value = item.title;
          formPengumuman.date.value = item.date;
          formPengumuman.img.value = item.img;
          formPengumuman.excerpt.value = item.excerpt;
          formPengumuman.body.value = item.body;
          formPengumuman.highlights.value = (item.highlights || [])
            .map((h) => `${h.label} | ${h.value}`)
            .join('\n');
          container.querySelector('#formPengumumanHeading').textContent = `Edit Pengumuman: ${item.title}`;
          cancelBtn.hidden = false;
          formPengumuman.scrollIntoView({ behavior: 'smooth', block: 'start' });
        });
      });

      container.querySelectorAll('[data-del-pengumuman]').forEach((btn) => {
        btn.addEventListener('click', async () => {
          const idx = Number(btn.dataset.delPengumuman);
          if (!window.confirm('Hapus pengumuman ini?')) return;
          const next = cms.deepClone(cms.getData());
          next.pengumuman.splice(idx, 1);
          await saveAndRefresh(next, container, navigateFn, 'Pengumuman berhasil dihapus.');
        });
      });
    }

    // Keuangan events (with live auto-save on typing!)
    const formKeuMeta = container.querySelector('#formKeuanganMeta');
    if (formKeuMeta) {
      const buildKeuMeta = () => {
        const fd = new FormData(formKeuMeta);
        const next = cms.deepClone(cms.getData());
        next.keuangan.periode = String(fd.get('periode')).trim();
        next.keuangan.updated = String(fd.get('updated')).trim();
        next.keuangan.saldoAwal = Number(fd.get('saldoAwal')) || 0;
        next.keuangan.saldoAwalNote = String(fd.get('saldoAwalNote') || '').trim();
        return next;
      };
      attachAutoSave(formKeuMeta, buildKeuMeta);
      formKeuMeta.addEventListener('submit', async (e) => {
        e.preventDefault();
        window.clearTimeout(autoSaveTimer);
        await saveAndRefresh(buildKeuMeta(), container, navigateFn, 'Pengaturan kas berhasil disimpan!');
      });
    }

    const formAddTrx = container.querySelector('#formAddTrx');
    if (formAddTrx) {
      formAddTrx.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(formAddTrx);
        const next = cms.deepClone(cms.getData());
        next.keuangan.transaksi.unshift({
          tgl: String(fd.get('tgl')).trim(),
          uraian: String(fd.get('uraian')).trim(),
          kategori: String(fd.get('kategori')).trim(),
          jumlah: Number(fd.get('jumlah')) || 0,
          tipe: String(fd.get('tipe')) === 'out' ? 'out' : 'in'
        });
        await saveAndRefresh(next, container, navigateFn, 'Mutasi kas berhasil ditambahkan!');
      });
    }

    container.querySelectorAll('[data-del-trx]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const idx = Number(btn.dataset.delTrx);
        if (!window.confirm('Hapus baris mutasi kas ini?')) return;
        const next = cms.deepClone(cms.getData());
        next.keuangan.transaksi.splice(idx, 1);
        await saveAndRefresh(next, container, navigateFn, 'Mutasi kas berhasil dihapus.');
      });
    });

    // Takmir events (with live auto-save!)
    const formTakmir = container.querySelector('#formTakmir');
    if (formTakmir) {
      const buildTakmirData = () => {
        const fd = new FormData(formTakmir);
        const parseMembers = (raw, startNo) => {
          let counter = startNo;
          return String(raw || '')
            .split('\n')
            .map((l) => l.trim())
            .filter(Boolean)
            .map((line) => {
              const [nama, ...rest] = line.split('|');
              return { no: String(counter++), nama: (nama || '').trim(), ket: rest.join('|').trim() };
            });
        };
        const next = cms.deepClone(cms.getData());
        const t = next.takmir;
        t.title = String(fd.get('title')).trim();
        t.nomor = String(fd.get('nomor')).trim();
        t.periode = String(fd.get('periode')).trim();
        t.tahun = String(fd.get('tahun')).trim();
        t.pelindung.nama = String(fd.get('pelindungNama')).trim();
        t.pelindung.sub = String(fd.get('pelindungSub')).trim();
        t.pimpinan.ketua.nama = String(fd.get('ketuaNama')).trim();
        t.pimpinan.wakil.nama = String(fd.get('wakilNama')).trim();
        t.nadhir.anggota = parseMembers(fd.get('nadhirList'), 1);
        t.sekretaris.anggota = parseMembers(fd.get('sekretarisList'), 5);
        t.bendahara.anggota = parseMembers(fd.get('bendaharaList'), 7);
        let seksiNo = 9;
        t.seksi = t.seksi.map((s, idx) => {
          const members = parseMembers(fd.get(`seksi_anggota_${idx}`), seksiNo);
          seksiNo += members.length;
          return {
            kode: s.kode,
            nama: String(fd.get(`seksi_nama_${idx}`) || s.nama).trim(),
            anggota: members
          };
        });
        return next;
      };
      attachAutoSave(formTakmir, buildTakmirData);
      formTakmir.addEventListener('submit', async (e) => {
        e.preventDefault();
        window.clearTimeout(autoSaveTimer);
        await saveAndRefresh(buildTakmirData(), container, navigateFn, 'Struktur Kepengurusan Takmir berhasil diperbarui!');
      });
    }

    // Imam events (with live auto-save!)
    const formImam = container.querySelector('#formImam');
    if (formImam) {
      const buildImamData = () => {
        const fd = new FormData(formImam);
        const next = cms.deepClone(cms.getData());
        next.imam = next.imam.map((row, idx) =>
          Object.assign({}, row, {
            imam: String(fd.get(`imam_${idx}`) || row.imam).trim(),
            imamBadal: String(fd.get(`imamBadal_${idx}`) || row.imamBadal || '').trim(),
            muadzin: String(fd.get(`muadzin_${idx}`) || row.muadzin).trim()
          })
        );
        return next;
      };
      attachAutoSave(formImam, buildImamData);
      formImam.addEventListener('submit', async (e) => {
        e.preventDefault();
        window.clearTimeout(autoSaveTimer);
        await saveAndRefresh(buildImamData(), container, navigateFn, 'Jadwal Imam 5 Waktu berhasil disimpan!');
      });
    }

    // Khotib & Bilal 10-officer schedule (with live auto-save!)
    const formKhotibOfficers = container.querySelector('#formKhotibOfficers');
    if (formKhotibOfficers) {
      const buildKhotibData = () => {
        const fd = new FormData(formKhotibOfficers);
        const next = cms.deepClone(cms.getData());
        next.khotib.tahun = String(fd.get('tahun') || '2027').trim();
        next.khotib.catatan = String(fd.get('catatan') || '').trim();
        next.khotib.petugas = (next.khotib.petugas || []).map((p, idx) => ({
          no: p.no,
          khotib: String(fd.get(`kh_khotib_${idx}`) || p.khotib).trim(),
          bilal: String(fd.get(`kh_bilal_${idx}`) || p.bilal).trim(),
          muadzin: String(fd.get(`kh_muadzin_${idx}`) || '').trim(),
          ket: String(fd.get(`kh_ket_${idx}`) || '').trim()
        }));
        return next;
      };
      attachAutoSave(formKhotibOfficers, buildKhotibData);
      formKhotibOfficers.addEventListener('submit', async (e) => {
        e.preventDefault();
        window.clearTimeout(autoSaveTimer);
        await saveAndRefresh(buildKhotibData(), container, navigateFn, 'Daftar Petugas Sholat Jum’at berhasil disimpan!');
      });
    }

    // Arsip events
    const formArsip = container.querySelector('#formArsip');
    if (formArsip) {
      formArsip.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(formArsip);
        const next = cms.deepClone(cms.getData());
        next.arsip.unshift({
          nomor: String(fd.get('nomor')).trim(),
          tanggal: String(fd.get('tanggal')).trim(),
          perihal: String(fd.get('perihal')).trim(),
          jenis: String(fd.get('jenis')).trim(),
          status: String(fd.get('status')).trim()
        });
        await saveAndRefresh(next, container, navigateFn, 'Arsip surat berhasil ditambahkan!');
      });
    }
    container.querySelectorAll('[data-dl-arsip]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const item = cms.getData().arsip[Number(btn.dataset.dlArsip)];
        if (!item) return;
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
        showToast('Template gambar surat (PNG) berhasil diunduh!');
      });
    });

    container.querySelectorAll('[data-del-arsip]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const next = cms.deepClone(cms.getData());
        next.arsip.splice(Number(btn.dataset.delArsip), 1);
        await saveAndRefresh(next, container, navigateFn, 'Arsip surat dihapus.');
      });
    });

    // Undangan events
    const formUndangan = container.querySelector('#formUndangan');
    if (formUndangan) {
      formUndangan.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(formUndangan);
        const next = cms.deepClone(cms.getData());
        next.undangan.unshift({
          judul: String(fd.get('judul')).trim(),
          tanggal: String(fd.get('tanggal')).trim(),
          jenis: String(fd.get('jenis')).trim(),
          status: String(fd.get('status')).trim(),
          ringkas: String(fd.get('ringkas')).trim()
        });
        await saveAndRefresh(next, container, navigateFn, 'Undangan / Proposal berhasil ditambahkan!');
      });
    }
    container.querySelectorAll('[data-dl-undangan]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const item = cms.getData().undangan[Number(btn.dataset.dlUndangan)];
        if (!item) return;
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
        showToast('Template gambar undangan (PNG) berhasil diunduh!');
      });
    });
    container.querySelectorAll('[data-del-undangan]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const next = cms.deepClone(cms.getData());
        next.undangan.splice(Number(btn.dataset.delUndangan), 1);
        await saveAndRefresh(next, container, navigateFn, 'Undangan / Proposal dihapus.');
      });
    });

    // Letter & Invitation PNG Studio
    const formStudio = container.querySelector('#formLetterStudio');
    const previewCanvas = container.querySelector('#letterPreviewCanvas');
    if (formStudio && previewCanvas) {
      const eventFieldsBox = container.querySelector('#letterEventFields');
      const getStudioConfig = () => {
        const fd = new FormData(formStudio);
        return {
          mode: String(fd.get('mode') || 'undangan'),
          style: String(fd.get('style') || 'formal'),
          tanggalSurat: String(fd.get('tanggalSurat') || '').trim(),
          nomor: String(fd.get('nomor') || '').trim(),
          lampiran: String(fd.get('lampiran') || '-').trim(),
          perihal: String(fd.get('perihal') || '').trim(),
          kepada: String(fd.get('kepada') || '').trim(),
          diTempat: String(fd.get('diTempat') || 'Tempat').trim(),
          pembuka: String(fd.get('pembuka') || '').trim(),
          hariTanggal: String(fd.get('hariTanggal') || '').trim(),
          waktu: String(fd.get('waktu') || '').trim(),
          tempat: String(fd.get('tempat') || '').trim(),
          acara: String(fd.get('acara') || '').trim(),
          penutup: String(fd.get('penutup') || '').trim(),
          ketua: String(fd.get('ketua') || '').trim(),
          sekretaris: String(fd.get('sekretaris') || '').trim()
        };
      };

      const refreshPreview = () => {
        const cfg = getStudioConfig();
        if (eventFieldsBox) {
          eventFieldsBox.hidden = cfg.mode !== 'undangan';
        }
        window.LITTAQWA_LETTER.renderToCanvas(previewCanvas, cfg);
      };

      const modeSelect = formStudio.querySelector('#letterModeSelect');
      const tanggalInput = formStudio.querySelector('input[name="tanggalSurat"]');
      const nomorInput = formStudio.querySelector('#letterNomorInput');

      const syncNomorFromDateOrMode = () => {
        if (!nomorInput || !window.LITTAQWA_LETTER.syncLetterNumberWithDate) return;
        const modeVal = modeSelect ? modeSelect.value : 'undangan';
        const tglVal = tanggalInput ? tanggalInput.value : '';
        if (modeVal === 'kosong') return;
        nomorInput.value = window.LITTAQWA_LETTER.syncLetterNumberWithDate(nomorInput.value, modeVal, tglVal);
      };

      if (modeSelect) {
        modeSelect.addEventListener('change', () => {
          syncNomorFromDateOrMode();
          refreshPreview();
        });
      }
      if (tanggalInput) {
        tanggalInput.addEventListener('change', () => {
          syncNomorFromDateOrMode();
          refreshPreview();
        });
        tanggalInput.addEventListener('input', () => {
          syncNomorFromDateOrMode();
        });
      }

      let previewTimer = null;
      formStudio.addEventListener('input', () => {
        window.clearTimeout(previewTimer);
        previewTimer = window.setTimeout(refreshPreview, 120);
      });
      formStudio.addEventListener('change', refreshPreview);
      refreshPreview();

      container.querySelector('#btnDownloadLetterPng').addEventListener('click', async () => {
        const cfg = getStudioConfig();
        await window.LITTAQWA_LETTER.downloadPng(cfg, cfg.perihal || 'undangan-masjid-littaqwa');
        showToast('Gambar surat/undangan (PNG) berhasil diunduh!');
      });

      container.querySelector('#btnSaveAndDownloadLetter').addEventListener('click', async () => {
        const cfg = getStudioConfig();
        const next = cms.deepClone(cms.getData());
        if (cfg.mode === 'undangan') {
          next.undangan.unshift({
            judul: cfg.perihal || cfg.acara || 'Undangan Masjid Littaqwa',
            tanggal: cfg.hariTanggal || cfg.tanggalSurat,
            jenis: 'Undangan Resmi',
            status: 'Terjadwal',
            ringkas: `${cfg.acara} · ${cfg.waktu} · ${cfg.tempat}`,
            templateConfig: cfg
          });
        } else {
          next.arsip.unshift({
            nomor: cfg.nomor || '-',
            tanggal: cfg.tanggalSurat.replace(/^Plandi,\s*/i, ''),
            perihal: cfg.perihal || 'Surat Resmi Masjid Littaqwa',
            jenis: cfg.mode === 'kosong' ? 'Template Surat' : 'Surat Keluar',
            status: 'Aktif',
            templateConfig: cfg
          });
        }
        await window.LITTAQWA_LETTER.downloadPng(cfg, cfg.perihal || 'surat-masjid-littaqwa');
        await saveAndRefresh(next, container, navigateFn, 'Surat tersimpan ke Firebase & PNG diunduh!');
      });
    }

    // LPJ events
    const formLpj = container.querySelector('#formLpj');
    if (formLpj) {
      formLpj.addEventListener('submit', async (e) => {
        e.preventDefault();
        const fd = new FormData(formLpj);
        const next = cms.deepClone(cms.getData());
        next.lpj.unshift({
          judul: String(fd.get('judul')).trim(),
          tanggal: String(fd.get('tanggal')).trim(),
          penanggungJawab: String(fd.get('penanggungJawab')).trim(),
          status: String(fd.get('status')).trim(),
          ringkas: String(fd.get('ringkas')).trim()
        });
        await saveAndRefresh(next, container, navigateFn, 'LPJ berhasil ditambahkan!');
      });
    }
    container.querySelectorAll('[data-del-lpj]').forEach((btn) => {
      btn.addEventListener('click', async () => {
        const next = cms.deepClone(cms.getData());
        next.lpj.splice(Number(btn.dataset.delLpj), 1);
        await saveAndRefresh(next, container, navigateFn, 'LPJ dihapus.');
      });
    });

    // Profil & Sejarah events (with live auto-save!)
    const formProfil = container.querySelector('#formProfil');
    if (formProfil) {
      const buildProfilData = () => {
        const fd = new FormData(formProfil);
        const next = cms.deepClone(cms.getData());
        next.profil.lead = String(fd.get('lead')).trim();
        next.profil.stats = (next.profil.stats || []).map((st, i) => ({
          label: st.label,
          val: String(fd.get(`stat_val_${i}`) || st.val).trim()
        }));
        next.profil.chapters = (next.profil.chapters || []).map((ch, idx) => {
          const updated = Object.assign({}, ch, {
            tag: String(fd.get(`ch_tag_${idx}`) || ch.tag).trim(),
            title: String(fd.get(`ch_title_${idx}`) || ch.title).trim(),
            body: String(fd.get(`ch_body_${idx}`) || ch.body).trim()
          });
          if (ch.archiveNote !== undefined) {
            updated.archiveNote = String(fd.get(`ch_archive_${idx}`) || ch.archiveNote).trim();
          }
          if (ch.odcbNote !== undefined) {
            updated.odcbNote = String(fd.get(`ch_odcb_${idx}`) || ch.odcbNote).trim();
          }
          return updated;
        });
        return next;
      };
      attachAutoSave(formProfil, buildProfilData);
      formProfil.addEventListener('submit', async (e) => {
        e.preventDefault();
        window.clearTimeout(autoSaveTimer);
        await saveAndRefresh(buildProfilData(), container, navigateFn, 'Profil & Sejarah Masjid berhasil diperbarui!');
      });
    }

    // Settings / Kontak events (with live auto-save!)
    const formSettings = container.querySelector('#formSettings');
    if (formSettings) {
      const buildSettingsData = () => {
        const fd = new FormData(formSettings);
        const next = cms.deepClone(cms.getData());
        Object.assign(next.settings, {
          namaMasjid: String(fd.get('namaMasjid')).trim(),
          motto: String(fd.get('motto')).trim(),
          alamat: String(fd.get('alamat')).trim(),
          alamatLengkap: String(fd.get('alamatLengkap')).trim(),
          telepon: String(fd.get('telepon')).trim(),
          jamLayanan: String(fd.get('jamLayanan')).trim(),
          mediaResmi: String(fd.get('mediaResmi')).trim(),
          youtubeUrl: String(fd.get('youtubeUrl') || '#youtube').trim(),
          facebookUrl: String(fd.get('facebookUrl') || '#facebook').trim(),
          instagramUrl: String(fd.get('instagramUrl') || '#instagram').trim()
        });
        return next;
      };
      attachAutoSave(formSettings, buildSettingsData);
      formSettings.addEventListener('submit', async (e) => {
        e.preventDefault();
        window.clearTimeout(autoSaveTimer);
        await saveAndRefresh(buildSettingsData(), container, navigateFn, 'Pengaturan & Kontak berhasil diperbarui!');
      });
    }
  }

  function renderAdminWorkspace(container, navigateFn) {
    const user = window.LITTAQWA_CMS.getUser();
    if (!user) {
      renderLoginView(container, navigateFn);
      return;
    }

    const cms = window.LITTAQWA_CMS;
    const data = cms.getData();
    const isFb = cms.isFirebaseReady();
    const sidebarNav = ADMIN_SECTIONS.map(
      (sec) => `
        <button type="button" class="admin-nav-btn${sec.id === activeSection ? ' active' : ''}" data-admin-sec="${sec.id}">
          ${esc(sec.label)}
        </button>
      `
    ).join('');

    const mobileSelectOpts = ADMIN_SECTIONS.map(
      (sec) => `<option value="${sec.id}"${sec.id === activeSection ? ' selected' : ''}>${esc(sec.label)}</option>`
    ).join('');

    container.innerHTML = `
      <div class="subpage-hero admin-hero">
        <div class="container subpage-hero-inner">
          <div class="subpage-hero-left">
            <nav class="breadcrumb" aria-label="Breadcrumb">
              <a href="#beranda" id="adminCrumbHome">Beranda</a>
              <span aria-hidden="true">/</span>
              <span class="current">Dashboard Admin</span>
            </nav>
            <h1>Dashboard Admin E-Littaqwa</h1>
            <p>Masuk sebagai <strong>${esc(user.email)}</strong> &middot; Semua perubahan otomatis tersimpan ke Firebase Cloud.</p>
          </div>
          <div class="subpage-hero-actions">
            <span class="admin-autosave-badge is-${cms.getSaveState()}" id="adminAutoSaveBadge">
              &check; ${isFb ? formatSavedTime(cms.getLastSavedAt()) : 'Mode Preview Lokal'}
            </span>
          </div>
        </div>
      </div>

      <div class="admin-shell">
        <div class="container admin-layout">
          <aside class="admin-sidebar" aria-label="Menu Pengelolaan Admin">
            <div class="admin-sidebar-title">Menu Pengolahan</div>
            <div class="admin-mobile-picker">
              <label for="adminMobileSectionSelect">Pilih Menu Pengolahan:</label>
              <select id="adminMobileSectionSelect" aria-label="Pilih menu pengolahan admin">${mobileSelectOpts}</select>
            </div>
            <div class="admin-sidebar-list">${sidebarNav}</div>

            <!-- Tombol Masuk Web Publik & Keluar di Bagian Bawah Menu -->
            <div class="admin-sidebar-footer">
              <div class="admin-sidebar-account">
                <span class="admin-dot ${isFb ? 'is-cloud' : 'is-local'}"></span>
                <span class="admin-sidebar-email">${esc(user.email)}</span>
              </div>
              <button type="button" class="admin-side-action is-enter" id="adminViewSiteBtn">
                <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 2.3 2.5 8.6a.8.8 0 0 0 .5 1.4H4.5v6.8c0 .7.5 1.2 1.2 1.2h3.1v-4.6h2.4V18h3.1c.7 0 1.2-.5 1.2-1.2V10H17a.8.8 0 0 0 .5-1.4L10 2.3Z"/></svg>
                <span>Masuk Web Publik</span>
              </button>
              <button type="button" class="admin-side-action is-logout" id="adminLogoutBtn">
                <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.5v11A1.5 1.5 0 0 0 4.5 17H8M13 14l4-4-4-4M17 10H8"/></svg>
                <span>Keluar Admin</span>
              </button>
            </div>
          </aside>

          <div class="admin-main">
            ${renderSectionBody(activeSection, data)}

            <!-- Bar Aksi Bawah khusus tampilan Mobile -->
            <div class="admin-mobile-footer-panel">
              <div class="admin-sidebar-account">
                <span class="admin-dot ${isFb ? 'is-cloud' : 'is-local'}"></span>
                <span class="admin-sidebar-email">${esc(user.email)}</span>
              </div>
              <div class="admin-mobile-footer-actions">
                <button type="button" class="admin-side-action is-enter" id="adminMobileViewSiteBtn">
                  <svg viewBox="0 0 20 20" fill="currentColor" aria-hidden="true"><path d="M10 2.3 2.5 8.6a.8.8 0 0 0 .5 1.4H4.5v6.8c0 .7.5 1.2 1.2 1.2h3.1v-4.6h2.4V18h3.1c.7 0 1.2-.5 1.2-1.2V10H17a.8.8 0 0 0 .5-1.4L10 2.3Z"/></svg>
                  <span>Web Publik</span>
                </button>
                <button type="button" class="admin-side-action is-logout" id="adminMobileLogoutBtn">
                  <svg viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M8 3H4.5A1.5 1.5 0 0 0 3 4.5v11A1.5 1.5 0 0 0 4.5 17H8M13 14l4-4-4-4M17 10H8"/></svg>
                  <span>Keluar Admin</span>
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    `;

    const doViewSite = () => navigateFn('beranda');
    const doLogout = async () => {
      await window.LITTAQWA_CMS.logout();
      showToast('Anda telah keluar dari Dashboard Admin.', 'info');
      renderLoginView(container, navigateFn);
    };

    container.querySelector('#adminCrumbHome').addEventListener('click', (e) => {
      e.preventDefault();
      doViewSite();
    });
    container.querySelector('#adminViewSiteBtn').addEventListener('click', doViewSite);
    container.querySelector('#adminLogoutBtn').addEventListener('click', doLogout);
    const mobView = container.querySelector('#adminMobileViewSiteBtn');
    const mobLogout = container.querySelector('#adminMobileLogoutBtn');
    if (mobView) mobView.addEventListener('click', doViewSite);
    if (mobLogout) mobLogout.addEventListener('click', doLogout);

    const mobSelect = container.querySelector('#adminMobileSectionSelect');
    if (mobSelect) {
      mobSelect.addEventListener('change', () => {
        activeSection = mobSelect.value;
        renderAdminWorkspace(container, navigateFn);
      });
    }

    container.querySelectorAll('[data-admin-sec]').forEach((btn) => {
      btn.addEventListener('click', () => {
        activeSection = btn.dataset.adminSec;
        renderAdminWorkspace(container, navigateFn);
      });
    });

    const activeNavBtn = container.querySelector('.admin-nav-btn.active');
    if (activeNavBtn && typeof activeNavBtn.scrollIntoView === 'function') {
      window.requestAnimationFrame(() => {
        activeNavBtn.scrollIntoView({ behavior: 'auto', inline: 'center', block: 'nearest' });
      });
    }

    bindSectionEvents(container, navigateFn);
  }

  if (window.LITTAQWA_CMS && window.LITTAQWA_CMS.onSaveStateChange) {
    window.LITTAQWA_CMS.onSaveStateChange(({ state, detail, lastSavedAt }) => {
      updateAutoSaveBadge(state, detail, lastSavedAt);
    });
  }

  window.LITTAQWA_ADMIN_UI = {
    render: renderAdminWorkspace,
    renderAdminBar,
    showToast
  };
})();
