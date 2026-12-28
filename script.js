// ==========================================================================
// Masjid Littaqwa, Plandi - Jombang — Professional Multi-View Portal Logic
// ==========================================================================

const KEGIATAN_SLIDES = [
  {
    day: 'Rabu',
    num: '28',
    month: 'Jan',
    title: "Kajian Tafsir\nAl-Qur'an",
    time: '19:30 WIB',
    location: 'Masjid Littaqwa',
    desc: 'Mari hadir dan ikuti kajian rutin bersama ustadz pilihan.',
    img: 'assets/kajian-quran.jpg',
    ustadz: 'Drs. Lukman Hakim, M.Pd.I',
    kategori: 'Kajian Rutin',
    detail:
      "Kajian rutin tafsir Al-Qur'an membahas Surat Al-Baqarah ayat 183–187 sebagai persiapan menyambut bulan suci Ramadhan. Terbuka untuk jamaah putra dan putri."
  },
  {
    day: 'Jumat',
    num: '30',
    month: 'Jan',
    title: 'Kajian Subuh &\nSantunan Dhuafa',
    time: '05:00 WIB',
    location: 'Serambi Masjid Littaqwa',
    desc: 'Kajian ba’da Subuh dilanjutkan pembagian paket sembako untuk warga sekitar.',
    img: 'assets/ramadhan-banner.jpg',
    ustadz: 'H. Adib Zamroni, M.Pd.I',
    kategori: 'Sosial & Dakwah',
    detail:
      'Program rutin Jumat Berkah Masjid Littaqwa berupa kajian akhlak ba’da Subuh dan penyaluran santunan bagi keluarga dhuafa di lingkungan Plandi.'
  },
  {
    day: 'Ahad',
    num: '01',
    month: 'Feb',
    title: 'Kerja Bakti &\nPersiapan Ramadhan',
    time: '06:30 WIB',
    location: 'Halaman Masjid Littaqwa',
    desc: 'Gotong royong bersih-bersih masjid, karpet, dan area wudhu bersama jamaah.',
    img: 'assets/jadwal-februari.jpg',
    ustadz: 'Seksi Kebersihan & Pembangunan',
    kategori: 'Gotong Royong',
    detail:
      'Mengundang seluruh jamaah dan remaja masjid untuk bersama membersihkan area utama masjid, tempat wudhu, dan penataan sound system.'
  },
  {
    day: 'Rabu',
    num: '04',
    month: 'Feb',
    title: 'Tahsin & Belajar\nTajwid Dewasa',
    time: '19:30 WIB',
    location: 'Aula Masjid Littaqwa',
    desc: 'Kelas perbaikan bacaan Al-Qur’an bersanad bagi bapak dan ibu jamaah.',
    img: 'assets/kajian-quran.jpg',
    ustadz: "Afif Ma'shum, M.Pd",
    kategori: 'Pendidikan Al-Qur’an',
    detail:
      'Bimbingan makharijul huruf dan hukum tajwid praktis secara interaktif setiap pekan pertama dan ketiga.'
  },
  {
    day: 'Sabtu',
    num: '07',
    month: 'Feb',
    title: 'Rapat Pleno\nPanitia Ramadhan',
    time: '20:00 WIB',
    location: 'Ruang Sekretariat Takmir',
    desc: 'Finalisasi jadwal imam tarawih, tadarus, dan buka puasa bersama.',
    img: 'assets/jadwal-februari.jpg',
    ustadz: 'Pengurus Takmir & Remaja Masjid',
    kategori: 'Rapat Takmir',
    detail:
      'Pembahasan teknis kegiatan amaliyah Ramadhan 1447 H termasuk penerimaan dan penyaluran zakat fitrah serta jadwal takjil.'
  }
];

const ANNOUNCEMENTS = [
  {
    title: 'Marhaban ya Ramadhan',
    date: '27 Januari 2026',
    img: 'assets/ramadhan-banner.jpg',
    excerpt: 'Mari kita sambut bulan suci Ramadhan dengan memperbanyak ibadah di masjid.',
    body:
      'Mari kita sambut bulan suci Ramadhan dengan memperbanyak ibadah di masjid. Takmir Masjid Littaqwa Plandi - Jombang telah menyiapkan rangkaian program unggulan meliputi sholat tarawih berjamaah, tadarus Al-Qur’an, kultum Subuh, takjil buka puasa bersama, serta layanan zakat, infaq, dan shodaqoh.',
    highlights: [
      { label: 'Buka Puasa Bersama', value: 'Setiap hari pukul 17:30 WIB' },
      { label: 'Tarawih & Witir', value: 'Ba’da Isya berjamaah' },
      { label: 'Layanan ZIS', value: 'Sekretariat Masjid Littaqwa' }
    ]
  },
  {
    title: 'Jadwal Kegiatan Bulan Februari',
    date: '25 Januari 2026',
    img: 'assets/jadwal-februari.jpg',
    excerpt: 'Berikut jadwal kegiatan masjid bulan Februari 2026.',
    body:
      'Berikut ringkasan jadwal kegiatan resmi Masjid Littaqwa Plandi - Jombang untuk bulan Februari 2026. Jamaah dipersilakan mengikuti seluruh agenda dakwah dan sosial kemasyarakatan.',
    highlights: [
      { label: '01 Feb 2026', value: 'Kerja Bakti Persiapan Ramadhan' },
      { label: '04 Feb 2026', value: 'Tahsin & Kajian Tajwid Dewasa' },
      { label: '14 Feb 2026', value: 'Pengajian Umum Menyambut Ramadhan' }
    ]
  }
];

const TAKMIR_DATA = {
  title: 'SUSUNAN TAKMIR MASJID LITTAQWA PLANDI JOMBANG',
  periode: 'PERIODE 2026 - 2030',
  tahun: 'TAHUN 2026',
  nomor: 'NOMOR : 006/TML.SKT/II/2026',
  pelindung: {
    no: '0',
    jabatan: 'Pelindung',
    nama: 'Drs. Dwi Priyanto',
    sub: 'Kepala Desa Plandi'
  },
  nadhir: {
    kode: 'A',
    jabatan: 'Nadhir',
    anggota: [
      { no: '1', nama: 'Baqum', ket: '' },
      { no: '2', nama: 'Misnan', ket: '' }
    ]
  },
  pimpinan: {
    kode: 'B',
    ketua: { no: '3', jabatan: 'Ketua', nama: 'Ali Imron, M.Pd.I' },
    wakil: { no: '4', jabatan: 'Wakil Ketua', nama: 'H. Adib Zamroni, M.Pd.I' }
  },
  sekretaris: {
    kode: 'C',
    jabatan: 'Sekretaris',
    anggota: [{ no: '5', nama: "Afif Ma'shum, M.Pd", ket: '' }]
  },
  bendahara: {
    kode: 'D',
    jabatan: 'Bendahara',
    anggota: [
      { no: '7', nama: 'H. Nurohman Hadi, M.Pd', ket: '' },
      { no: '8', nama: 'H. M. Machmuda Haris', ket: '' }
    ]
  },
  seksi: [
    {
      kode: 'E',
      nama: 'Ibadah & Dakwah',
      anggota: [
        { no: '9', nama: 'Drs. Lukman Hakim, M.Pd.I', ket: 'Koordinator' },
        { no: '10', nama: "Afif Ma'shum, M.Pd", ket: '' }
      ]
    },
    {
      kode: 'F',
      nama: 'PHBI',
      anggota: [
        { no: '11', nama: 'Sukardi, S.Pd', ket: 'Koordinator' },
        { no: '12', nama: 'Abdurrohman', ket: '' }
      ]
    },
    {
      kode: 'G',
      nama: 'Pembangunan',
      anggota: [
        { no: '13', nama: 'H. Jahudi', ket: 'Koordinator' },
        { no: '14', nama: 'Slamet Mulyono', ket: '' },
        { no: '15', nama: 'Supardi', ket: '' }
      ]
    },
    {
      kode: 'H',
      nama: 'Remaja Masjid',
      anggota: [{ no: '16', nama: 'Ahmad Ego Jundeka', ket: 'Koordinator' }]
    },
    {
      kode: 'I',
      nama: 'Kebersihan',
      anggota: [
        { no: '17', nama: 'Sri Manaji', ket: 'Koordinator' },
        { no: '18', nama: 'Misbah', ket: '' }
      ]
    },
    {
      kode: 'J',
      nama: 'Perawatan & Perlengkapan',
      anggota: [
        { no: '19', nama: 'Azharul Habib', ket: 'Koordinator' },
        { no: '20', nama: 'Ahmad Said Riadi', ket: '' },
        { no: '21', nama: "Sa'ad Azmi", ket: '' }
      ]
    },
    {
      kode: 'K',
      nama: 'Pendidikan & Sosial',
      anggota: [
        { no: '22', nama: 'Anita M, S.Pd.I', ket: 'Koordinator' },
        { no: '23', nama: 'Umi Masruroh', ket: '' },
        { no: '24', nama: 'Nurkhotimah', ket: '' },
        { no: '25', nama: 'Nofi Kurniawati', ket: 'Koordinator' }
      ]
    },
    {
      kode: 'L',
      nama: 'Humas & Pembantu Umum',
      anggota: [
        { no: '26', nama: 'Eko Budi Cahyono', ket: 'Koordinator' },
        { no: '27', nama: 'Rudi', ket: '' }
      ]
    }
  ]
};

const KEUANGAN_DATA = {
  periode: 'Januari 2026',
  updated: '27 Januari 2026',
  summary: [
    { label: 'Saldo Awal Januari', amount: 'Rp 48.750.000', tone: 'neutral', note: 'Sisa kas per 31 Des 2025' },
    { label: 'Total Pemasukan', amount: '+ Rp 12.420.000', tone: 'in', note: 'Infaq Jumat, kotak amal & donatur' },
    { label: 'Total Pengeluaran', amount: '- Rp 4.850.000', tone: 'out', note: 'Operasional, listrik, air & kegiatan' },
    { label: 'Saldo Kas Terkini', amount: 'Rp 56.320.000', tone: 'highlight', note: 'Kas aktif Masjid Littaqwa' }
  ],
  transaksi: [
    { tgl: '23 Jan 2026', uraian: 'Infaq Sholat Jumat Pekan ke-4', kategori: 'Pemasukan', nominal: '+ Rp 3.480.000', tipe: 'in' },
    { tgl: '21 Jan 2026', uraian: 'Pembayaran Listrik & Air PDAM Januari', kategori: 'Operasional', nominal: '- Rp 1.650.000', tipe: 'out' },
    { tgl: '16 Jan 2026', uraian: 'Infaq Sholat Jumat Pekan ke-3', kategori: 'Pemasukan', nominal: '+ Rp 3.190.000', tipe: 'in' },
    { tgl: '14 Jan 2026', uraian: 'Konsumsi Kajian Rutin & Kebersihan Karpet', kategori: 'Kegiatan', nominal: '- Rp 1.450.000', tipe: 'out' },
    { tgl: '09 Jan 2026', uraian: 'Infaq Jumat & Donasi Program Ramadhan', kategori: 'Pemasukan', nominal: '+ Rp 5.750.000', tipe: 'in' },
    { tgl: '05 Jan 2026', uraian: 'Perawatan Sound System & Lampu Teras', kategori: 'Perawatan', nominal: '- Rp 1.750.000', tipe: 'out' }
  ]
};

const IMAM_DATA = [
  { key: 'subuh', waktu: 'Subuh', jam: '03:52 WIB', imam: 'Drs. Lukman Hakim, M.Pd.I', muadzin: 'Sdr. Misbah', status: 'Mendatang' },
  { key: 'dzuhur', waktu: 'Dzuhur', jam: '11:36 WIB', imam: "Afif Ma'shum, M.Pd", muadzin: 'Sdr. Rudi', status: 'Mendatang' },
  { key: 'ashar', waktu: 'Ashar', jam: '15:02 WIB', imam: "Afif Ma'shum, M.Pd", muadzin: 'Sdr. Azharul Habib', status: 'Mendatang' },
  { key: 'maghrib', waktu: 'Maghrib', jam: '17:53 WIB', imam: 'Ali Imron, M.Pd.I', muadzin: 'Sdr. Sa’ad Azmi', status: 'Mendatang' },
  { key: 'isya', waktu: 'Isya', jam: '19:08 WIB', imam: 'H. Adib Zamroni, M.Pd.I', muadzin: 'Sdr. Ahmad Said Riadi', status: 'Mendatang' }
];

const KHOTIB_DATA = [
  { tgl: '30 Januari 2026', khotib: 'Ali Imron, M.Pd.I', bilal: 'Azharul Habib', tema: 'Menyiapkan Hati Menyambut Bulan Ramadhan' },
  { tgl: '06 Februari 2026', khotib: 'Drs. Lukman Hakim, M.Pd.I', bilal: 'Ahmad Said Riadi', tema: 'Keutamaan Memakmurkan Masjid' },
  { tgl: '13 Februari 2026', khotib: 'H. Adib Zamroni, M.Pd.I', bilal: "Sa'ad Azmi", tema: 'Ukhuwah Islamiyah dan Kepedulian Sosial' },
  { tgl: '20 Februari 2026', khotib: "Afif Ma'shum, M.Pd", bilal: 'Ahmad Ego Jundeka', tema: 'Fiqih Puasa dan Amalan Utama Ramadhan' }
];

const ARSIP_DATA = [
  { nomor: '006/TML.SKT/II/2026', tanggal: '02 Feb 2026', perihal: 'SK Susunan Takmir Masjid Littaqwa Periode 2026–2030', jenis: 'Surat Keputusan', status: 'Aktif' },
  { nomor: 'SK/01/ML-PJ/2026', tanggal: '20 Jan 2026', perihal: 'SK Pembentukan Panitia Amaliyah Ramadhan 1447 H', jenis: 'Surat Keputusan', status: 'Aktif' },
  { nomor: 'SU/04/ML-PJ/2026', tanggal: '18 Jan 2026', perihal: 'Surat Edaran Kerja Bakti Persiapan Ramadhan', jenis: 'Surat Keluar', status: 'Terkirim' },
  { nomor: 'SM/12/ML-PJ/2026', tanggal: '12 Jan 2026', perihal: 'Undangan Koordinasi DMI Kecamatan Jombang', jenis: 'Surat Masuk', status: 'Diarsipkan' }
];

const UNDANGAN_DATA = [
  { judul: 'Proposal Program Amaliyah Ramadhan 1447 H', tanggal: '22 Januari 2026', jenis: 'Proposal Kegiatan', status: 'Disetujui Takmir', ringkas: 'Rencana anggaran dan jadwal kegiatan tarawih, tadarus, takjil, dan zakat fitrah 1447 H.' },
  { judul: 'Undangan Kajian Tafsir Al-Qur’an Rutin', tanggal: '28 Januari 2026 · 19:30 WIB', jenis: 'Undangan Jamaah', status: 'Terjadwal', ringkas: 'Undangan terbuka bagi seluruh warga Plandi dan sekitarnya untuk mengikuti kajian tafsir rutin.' },
  { judul: 'Proposal Pemeliharaan Area Wudhu & Sanitasi', tanggal: '15 Januari 2026', jenis: 'Proposal Pembangunan', status: 'Penggalangan Dana', ringkas: 'Usulan peremajaan keran wudhu, pelapisan keramik anti-slip, dan peningkatan saluran air.' }
];

const LPJ_DATA = [
  { judul: 'LPJ Peringatan Isra Mi’raj Nabi Muhammad SAW 1447 H', tanggal: 'Januari 2026', penanggungJawab: 'Seksi PHBI', status: 'Selesai & Terverifikasi', ringkas: 'Laporan pelaksanaan pengajian umum serta rincian pemasukan dan penggunaan dana kegiatan.' },
  { judul: 'LPJ Pelaksanaan Qurban Idul Adha 1446 H', tanggal: 'Juni 2025', penanggungJawab: 'Panitia Qurban & Takmir', status: 'Selesai & Terverifikasi', ringkas: 'Dokumentasi penyembelihan, pendistribusian daging qurban kepada warga, dan laporan keuangan.' },
  { judul: 'LPJ Keuangan & Operasional Tahunan 2025', tanggal: 'Desember 2025', penanggungJawab: 'Bendahara Masjid', status: 'Dipublikasikan', ringkas: 'Rekapitulasi transparan kas masjid periode Januari–Desember 2025 yang telah diaudit pengurus.' }
];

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
    title: 'Jadwal Sholat & Imam 5 Waktu',
    subtitle: 'Jadwal waktu sholat fardhu hari ini dan petugas Imam rawatib Masjid Littaqwa.',
    parent: 'Informasi',
    navGroup: 'informasi'
  },
  khotib: {
    title: 'Jadwal Khotib & Bilal',
    subtitle: 'Daftar petugas Khotib dan Bilal Sholat Jumat Masjid Littaqwa Plandi - Jombang.',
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
  const homeView = document.getElementById('homeView');
  const pageView = document.getElementById('pageView');
  const mobileMenuBtn = document.getElementById('mobileMenuBtn');
  const navLinks = document.getElementById('navLinks');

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
        // Before Subuh (early morning)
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

    // Update Home card (#prayerList)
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

    // Keep IMAM_DATA synchronized for the #imam subpage
    IMAM_DATA.forEach((item) => {
      if (item.key && livePrayerTimes[item.key]) {
        item.jam = `${livePrayerTimes[item.key]} WIB`;
        item.status = statuses[item.key];
      }
    });

    // Live-refresh #imam table if currently open
    if (!pageView.hidden && window.location.hash === '#imam') {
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

    // Primary: MyQuran Kemenag RI API (ID 1608 = Kab. Jombang)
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
          } catch (_) {
            // Ignore storage errors
          }
          renderPrayerSchedule();
          return;
        }
      }
    } catch (_) {
      // Fallback to Aladhan API below
    }

    // Fallback: Aladhan API (Method 20 = Kemenag RI, coordinates of Plandi, Jombang)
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
          } catch (_) {
            // Ignore storage errors
          }
          renderPrayerSchedule();
          return;
        }
      }
    } catch (_) {
      // Keep default Jombang times when offline
    }

    renderPrayerSchedule();
  }

  updateLiveDates();
  renderPrayerSchedule();
  syncJombangPrayerTimes(true);

  window.setInterval(() => {
    updateLiveDates();
    syncJombangPrayerTimes(false);
  }, 30000);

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
  const dots = Array.from(document.querySelectorAll('#carouselDots .dot'));

  function renderSlide(index) {
    const item = KEGIATAN_SLIDES[index];
    if (!item || !slideWrap) return;

    slideWrap.classList.add('is-fading');
    window.setTimeout(() => {
      imgEl.src = item.img;
      imgEl.alt = item.title.replace('\n', ' ');
      dayEl.textContent = item.day;
      numEl.textContent = item.num;
      monthEl.textContent = item.month;
      titleEl.innerHTML = item.title.replace('\n', '<br/>');
      timeEl.textContent = item.time;
      locEl.textContent = item.location;
      descEl.textContent = item.desc;

      dots.forEach((dot, i) => {
        const active = i === index;
        dot.classList.toggle('active', active);
        dot.setAttribute('aria-selected', String(active));
      });

      slideWrap.classList.remove('is-fading');
    }, 150);
  }

  dots.forEach((dot) => {
    dot.addEventListener('click', () => {
      const idx = Number(dot.dataset.slide);
      if (idx === currentSlide) return;
      currentSlide = idx;
      renderSlide(currentSlide);
      resetAutoSlide();
    });
  });

  function resetAutoSlide() {
    if (autoSlideTimer) window.clearInterval(autoSlideTimer);
    autoSlideTimer = window.setInterval(() => {
      if (!homeView.hidden) {
        currentSlide = (currentSlide + 1) % KEGIATAN_SLIDES.length;
        renderSlide(currentSlide);
      }
    }, 7500);
  }
  resetAutoSlide();

  // --- Helper Renderers for Org Chart ---
  function renderMemberRows(anggota) {
    return anggota
      .map(
        (m) => `
          <li class="org-member${m.ket ? ' is-koordinator' : ''}">
            <span class="org-member-left">
              <span class="org-member-dot" aria-hidden="true"></span>
              <span class="org-member-name">${m.nama}</span>
            </span>
            ${m.ket ? `<span class="org-badge-koor">${m.ket}</span>` : ''}
          </li>
        `
      )
      .join('');
  }

  function buildOrgChartSection() {
    const d = TAKMIR_DATA;
    const row1 = d.seksi.slice(0, 4);
    const row2 = d.seksi.slice(4, 8);

    const renderSeksiCard = (s) => `
      <div class="org-seksi-branch">
        <div class="org-node org-node-seksi">
          <div class="org-node-head">
            <span class="org-head-icon" aria-hidden="true">${ORG_ICONS[s.kode] || ORG_ICONS.E}</span>
            <span class="org-role">${s.nama}</span>
          </div>
          <ul class="org-member-list">
            ${renderMemberRows(s.anggota)}
          </ul>
        </div>
      </div>
    `;

    const tableRows = [
      { no: d.pelindung.no, jabatan: d.pelindung.jabatan, nama: `${d.pelindung.nama} (${d.pelindung.sub})`, ket: '' },
      ...d.nadhir.anggota.map((a, idx) => ({ no: a.no, jabatan: idx === 0 ? d.nadhir.jabatan : '', nama: a.nama, ket: a.ket })),
      { no: d.pimpinan.ketua.no, jabatan: d.pimpinan.ketua.jabatan, nama: d.pimpinan.ketua.nama, ket: '' },
      { no: d.pimpinan.wakil.no, jabatan: d.pimpinan.wakil.jabatan, nama: d.pimpinan.wakil.nama, ket: '' },
      ...d.sekretaris.anggota.map((a, idx) => ({ no: a.no, jabatan: idx === 0 ? d.sekretaris.jabatan : '', nama: a.nama, ket: a.ket })),
      ...d.bendahara.anggota.map((a, idx) => ({ no: a.no, jabatan: idx === 0 ? d.bendahara.jabatan : '', nama: a.nama, ket: a.ket })),
      { sectionHeader: 'SEKSI-SEKSI' },
      ...d.seksi.flatMap((s) =>
        s.anggota.map((a, idx) => ({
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
            <td class="col-center">${r.no}</td>
            <td class="col-bold">${r.jabatan}</td>
            <td>${r.nama}</td>
            <td>${r.ket ? `<span class="org-badge-koor">${r.ket}</span>` : ''}</td>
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
            <h4>${d.title}</h4>
            <div class="org-banner-meta">
              <span class="org-pill-gold">${d.periode}</span>
              <span class="org-pill-light">${d.tahun}</span>
              <span class="org-pill-light">${d.nomor}</span>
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
                <div class="org-person-main">${d.pelindung.nama}</div>
                <div class="org-person-sub">${d.pelindung.sub}</div>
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
                    <span class="org-subrole">${d.pimpinan.ketua.jabatan}</span>
                    <strong class="org-person-main">${d.pimpinan.ketua.nama}</strong>
                  </div>
                  <div class="org-dual-divider" aria-hidden="true"></div>
                  <div class="org-dual-col">
                    <span class="org-subrole">${d.pimpinan.wakil.jabatan}</span>
                    <strong class="org-person-main">${d.pimpinan.wakil.nama}</strong>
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
                  <span class="org-role">${d.nadhir.jabatan.toUpperCase()}</span>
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
                  <span class="org-role">${d.sekretaris.jabatan.toUpperCase()}</span>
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
                  <span class="org-role">${d.bendahara.jabatan.toUpperCase()}</span>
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

  // --- Full Page Content Builders ---
  function buildProfilPage() {
    return `
      <!-- Top Summary & Historical Milestones -->
      <div class="page-grid-2 profil-top-grid">
        <div class="page-panel">
          <span class="panel-kicker">PROFIL &amp; WARISAN SEJARAH</span>
          <h3>Masjid Littaqwa, Plandi - Jombang</h3>
          <p class="panel-lead">
            Berdiri di tengah permukiman warga Desa Plandi sebagai masjid tertua di desa, Masjid Littaqwa menyimpan perjalanan panjang sejak sekitar tahun <strong>1830</strong> dari rintisan prajurit Pangeran Diponegoro hingga menjadi pusat ibadah, pendidikan, dan pemberdayaan umat masa kini.
          </p>

          <div class="history-timeline">
            <div class="timeline-item">
              <span class="timeline-year">&plusmn; 1830</span>
              <div class="timeline-text">
                <strong>Pembukaan Desa Plandi &amp; Langgar Kayu</strong>
                <p>Dirintis oleh keluarga Kiyai Sadrani dan dua rekan seperjuangan prajurit Perang Jawa (Pangeran Diponegoro).</p>
              </div>
            </div>
            <div class="timeline-item">
              <span class="timeline-year">4 Agt 1888</span>
              <div class="timeline-text">
                <strong>Tercatat dalam Arsip Resmi Hindia Belanda</strong>
                <p>Sejarah Desa Plandi tercatat dalam buku karya H.E.B. Schmalhausen (<em>Binnenlandsch Bestuur</em>) di Afdeeling Djombang.</p>
              </div>
            </div>
            <div class="timeline-item">
              <span class="timeline-year">Era 4 Ruang</span>
              <div class="timeline-text">
                <strong>Masjid Beton 4 Ruang &amp; Warisan Mustaka</strong>
                <p>Berkembang menjadi bangunan beton empat ruang dengan mustaka tradisional sarat filosofi tauhid dan akulturasi budaya.</p>
              </div>
            </div>
            <div class="timeline-item">
              <span class="timeline-year">2026 &ndash; 2030</span>
              <div class="timeline-text">
                <strong>Arsitektur Modern &amp; Pengelolaan Inklusif</strong>
                <p>Berbenah dengan arsitektur kekinian, rencana pelestarian ODCB (Mustaka, Kentongan, Bedug), serta pusat sosial dan dakwah.</p>
              </div>
            </div>
          </div>
        </div>

        <div class="page-stack">
          <div class="page-photo-card">
            <img src="assets/hero-mosque.jpg" alt="Masjid Littaqwa Plandi - Jombang" />
            <div class="page-photo-caption">
              <strong>Masjid &ldquo;Littaqwa&rdquo; &mdash; Masjid Tertua di Desa Plandi</strong>
              <span>Jl. Masjid Littaqwa, Plandi - Jombang</span>
            </div>
          </div>

          <div class="info-stat-grid">
            <div class="info-stat-card">
              <span class="stat-label">Tahun Rintisan</span>
              <strong class="stat-val">&plusmn; 1830 M</strong>
            </div>
            <div class="info-stat-card">
              <span class="stat-label">Tokoh Pendiri</span>
              <strong class="stat-val">Kiyai Sadrani</strong>
            </div>
            <div class="info-stat-card">
              <span class="stat-label">Tinggalan Sejarah</span>
              <strong class="stat-val">3 Naskah Tua &amp; Mustaka</strong>
            </div>
            <div class="info-stat-card">
              <span class="stat-label">Status Pelestarian</span>
              <strong class="stat-val">Rencana ODCB</strong>
            </div>
          </div>

          <div class="page-cta-strip">
            <div>
              <strong>Susunan Takmir Periode 2026&ndash;2030</strong>
              <p>Lihat bagan lengkap kepengurusan Masjid Littaqwa.</p>
            </div>
            <button type="button" class="btn-detail" data-page="kepengurusan">Lihat Kepengurusan &rarr;</button>
          </div>
        </div>
      </div>

      <!-- Full Historical Narrative Article -->
      <article class="history-article">
        <div class="history-article-header">
          <span class="org-banner-kicker">DOKUMENTASI SEJARAH RESMI</span>
          <h2>Sejarah Masjid Littaqwa Plandi Jombang</h2>
          <p>Jejak perjuangan, literasi Islam, arsitektur empat ruang, filosofi mustaka, dan peran Masjid Littaqwa bagi masyarakat Desa Plandi.</p>
        </div>

        <div class="history-article-body">
          <!-- BAB 1 -->
          <section class="history-chapter">
            <div class="chapter-heading">
              <span class="chapter-num">01</span>
              <div>
                <span class="chapter-tag">Asal-Usul &amp; Pendirian</span>
                <h3>Rintisan Kiyai Sadrani dan Awal Desa Plandi (~1830)</h3>
              </div>
            </div>
            <p>
              Masjid Littaqwa dan Desa Plandi memiliki sejarah panjang. Desa ini dibuka oleh keluarga <strong>Kiyai Sadrani</strong> dan dua orang temannya. Ketiganya adalah prajurit <strong>Pangeran Diponegoro (Perang Jawa)</strong> yang mengembangkan penghidupan baru setelah eskalasi peperangan mereda akibat strategi licik Pemerintah Kolonial Hindia Belanda.
            </p>
            <p>
              Para prajurit ini mencari daerah baru yang digunakan untuk melanjutkan kehidupan di tengah upaya-upaya perburuan dan penangkapan yang dilakukan Pemerintah Kolonial Hindia Belanda.
            </p>
            <p>
              Kiyai Sadrani sekitar <strong>tahun 1830</strong> membuka hutan yang sekarang menjadi wilayah Desa Plandi. Mereka membangun basis kehidupan baru yang lebih tenang dan nyaman, serta merekonstruksi kembali kebudayaan yang selama ini terabaikan akibat peperangan.
            </p>
            <p>
              Sambil membuka hutan, mereka mendirikan permukiman sederhana yang dihuni oleh tiga keluarga kombatan Perang Jawa. Sarana desa yang sederhana pun dibangun untuk kebutuhan komunal, salah satunya <strong>langgar (musholla) kayu</strong> dengan ukuran kecil.
            </p>
            <p>
              Namun dalam perkembangan selanjutnya, kedua teman Kiyai Sadrani ini memutuskan untuk melanjutkan perjalanan, mencari daerah baru untuk dijadikan permukiman baru. Sejumlah sumber mengatakan mereka mengarah wilayah selatan. Setelah daerah ini dibuka, semakin banyak warga yang bermukim, kegiatan keagamaan juga semakin tumbuh dan berkembang di musala kecil ini. Pengajaran keagamaan juga semakin membaik.
            </p>
          </section>

          <!-- BAB 2 -->
          <section class="history-chapter">
            <div class="chapter-heading">
              <span class="chapter-num">02</span>
              <div>
                <span class="chapter-tag">Etimologi &amp; Literasi</span>
                <h3>Makna Nama &ldquo;Littaqwa&rdquo;, Naskah Tua &amp; Arsip 1888</h3>
              </div>
            </div>
            <p>
              Belum diketahui sejak kapan nama Littaqwa dijadikan nama masjid, sangat dimungkinkan sejak awal pendirian masjid ini sudah menggunakan nama Littaqwa. Nama <strong>Littaqwa</strong> merujuk pada ayat Al-Qur&rsquo;an, yang secara bahasa Arab kata ini tertulis dalam Al-Qur&rsquo;an sebagai <span class="arabic-inline" dir="rtl" lang="ar">لِلتَّقْوَىٰ</span> (<em>lit-taqwa</em>), yang berarti &ldquo;bagi orang yang bertakwa&rdquo; atau &ldquo;untuk ketakwaan&rdquo;.
            </p>

            <blockquote class="quran-callout">
              <span class="quran-callout-label">Salah satu potongan ayat yang sangat terkenal menggunakan kata ini adalah Surah Thaha ayat 132:</span>
              <p class="quran-arabic" dir="rtl" lang="ar">&hellip; وَالْعَاقِبَةُ لِلتَّقْوَىٰ</p>
              <p class="quran-latin">&ldquo;&hellip;wal-&rsquo;&#257;qibatu lit-taqw&#257;.&rdquo;</p>
              <p class="quran-meaning">
                Artinya: &ldquo;&hellip;Dan akibat (yang baik di akhirat) adalah bagi orang yang bertakwa.&rdquo; <strong>(QS. Thaha: 132)</strong>
              </p>
            </blockquote>

            <p>
              Penggunaan nama Littaqwa ini menunjukkan kemampuan literasi pada masa lalu sudah mumpuni. Para pendiri desa bukanlah warga biasa, namun mereka adalah kaum terpelajar. Bukti dinamika pendidikan para pendahulu masyarakat Desa Plandi dan peranan Masjid Littaqwa dalam mencerdaskan masyarakat adalah masih ada tinggalan sejumlah naskah tua. Setidaknya terdapat <strong>3 naskah tua yang ditulis tangan</strong>; naskah ini menjadi rujukan pembelajaran masyarakat desa.
            </p>

            <div class="archive-note-box">
              <div class="archive-note-badge">Catatan Arsip 4 Agustus 1888</div>
              <p>
                Sejarah desa ini juga tercatat dalam buku <em><strong>Voorstel tot Afschaffing Der Heerendiensten en tot Inkrimping Der Gemeentediensten in de Afdeeling Djombang, Benevens de Daarop Betrekking Hebbende Besluiten van den Resident Van Soerabaia</strong></em> oleh <strong>H.E.B. Schmalhausen</strong>, <em>Controleur bij het Binnenlandsch Bestuur op Java en Madura</em> (Usulan Penghapusan Layanan Kerja Paksa dan Pengurangan Kewajiban Kerja untuk Kepentingan Kota di Divisi Djombang, Beserta Keputusan-Keputusan Terkait dari Residen Surabaya oleh H.E.B. Schmalhausen, Pengawas dalam Administrasi Sipil / <em>Binnenlandsch Bestuur</em> di Jawa dan Madura yang diterbitkan berdasarkan Keputusan Pemerintah Nomor 1 tanggal <strong>4 Agustus 1888</strong>).
              </p>
            </div>
          </section>

          <!-- BAB 3 -->
          <section class="history-chapter">
            <div class="chapter-heading">
              <span class="chapter-num">03</span>
              <div>
                <span class="chapter-tag">Arsitektur Historis</span>
                <h3>Perkembangan Bangunan &amp; Empat Ruang Masjid</h3>
              </div>
            </div>
            <p>
              Masjid Littaqwa ini berada di tengah permukiman warga dan menjadi <strong>masjid tertua di desa</strong>. Semakin hari semakin berkembang sesuai kebutuhan zaman. Bangunan masjid ini kemudian berubah menjadi bangunan beton dengan <strong>empat ruang</strong> yang masing-masing memiliki fungsi ibadah dan sosial kemasyarakatan:
            </p>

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
          </section>

          <!-- BAB 4 -->
          <section class="history-chapter">
            <div class="chapter-heading">
              <span class="chapter-num">04</span>
              <div>
                <span class="chapter-tag">Artefak &amp; Akulturasi Budaya</span>
                <h3>Mustaka Masjid, Filosofi Spiritual &amp; Cagar Budaya (ODCB)</h3>
              </div>
            </div>
            <p>
              Yang menarik, di masjid ini pernah memiliki <strong>&ldquo;mustaka&rdquo;</strong> yaitu hiasan atau mahkota yang terletak di bagian paling puncak dari atap atau kubah masjid. Mustaka memiliki fungsi estetika sebagai penanda keberadaan bangunan masjid, memberikan keindahan, kemewahan, serta mempertegas simbol keagungan Islam. Selain itu juga berfungsi sebagai penutup atau puncak dari bubungan atap, terutama pada arsitektur tradisional seperti atap tajug (piramidal/bertingkat) maupun di puncak kubah modern. Mustaka ini memiliki simbolisme dan makna yang menjadi mahkota spiritual, yaitu melambangkan titik tertinggi secara spiritual dan arsitektural dari bangunan masjid.
            </p>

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

            <p>
              Secara artefaktual mustaka masjid ini menjadi penanda masa peralihan dari budaya Hindu-Buddha ke Islam di Jawa; mustaka ini merupakan wujud nyata dari <strong>akulturasi budaya</strong>. Mustaka ini mengadopsi bentuk <em>Amalaka</em> atau <em>Ratna</em> yang biasa ditemukan pada puncak candi Hindu, atau bentuk meru dan punden berundak.
            </p>
            <p>
              Meskipun bentuk fisiknya mengambil gaya arsitektur pra-Islam (Hindu), bagian hiasan atau ornamen pada mustaka tersebut tetap disesuaikan dengan ajaran Islam. Secara simbolik pemakaian mustaka ini bertujuan agar masyarakat yang baru beralih dari agama Hindu ke Islam tidak merasa asing, sehingga dakwah Islam dapat diterima dengan lebih damai.
            </p>

            <div class="odcb-callout">
              <div class="odcb-callout-head">
                <span class="org-pill-gold">Rencana Pelestarian Cagar Budaya (ODCB)</span>
              </div>
              <p>
                Saat ini mustaka ini diletakkan di <strong>langgar (musholla) Darul Falah</strong> tidak jauh dari Masjid Littaqwa. Sayangnya kondisi mustaka ini banyak bagian-bagian yang sudah hilang akibat termakan usia atau karena hal lain. Nantinya mustaka ini akan dikembalikan ke masjid sebagai salah satu <strong>Objek yang Diduga sebagai Cagar Budaya (ODCB)</strong> yang harus mendapat perlindungan, bersama <strong>kentongan</strong> dan <strong>bedug</strong>.
              </p>
            </div>
          </section>

          <!-- BAB 5 -->
          <section class="history-chapter">
            <div class="chapter-heading">
              <span class="chapter-num">05</span>
              <div>
                <span class="chapter-tag">Transformasi &amp; Masa Depan</span>
                <h3>Wajah Kekinian &amp; Peran Inklusif Masjid Littaqwa</h3>
              </div>
            </div>
            <p>
              Setelah masjid mengalami perubahan fisik dan dibangun dengan gaya arsitektural yang kekinian, Masjid Littaqwa terus berbenah melakukan pengelolaan yang lebih baik dalam melayani fungsi-fungsi terkait dengan kerohanian dan kemasyarakatan.
            </p>
            <p>
              Kebutuhan di masa depan harus dapat diproyeksikan sejak awal untuk mengantarkan kehidupan keberagamaan yang lebih inklusif. Masjid harus mampu memfungsikan diri sebagai tempat ibadah umat Islam, namun secara historis dan luas juga berfungsi sebagai <strong>pusat kegiatan sosial, pendidikan, dan pemberdayaan umat</strong>.
            </p>
          </section>
        </div>
      </article>
    `;
  }

  function buildKeuanganPage() {
    const kpiHtml = KEUANGAN_DATA.summary
      .map(
        (s) => `
          <div class="kpi-card kpi-${s.tone}">
            <span class="kpi-label">${s.label}</span>
            <strong class="kpi-amount">${s.amount}</strong>
            <span class="kpi-note">${s.note}</span>
          </div>
        `
      )
      .join('');

    const rowsHtml = KEUANGAN_DATA.transaksi
      .map(
        (t) => `
          <tr>
            <td>${t.tgl}</td>
            <td class="col-bold">${t.uraian}</td>
            <td><span class="soft-pill">${t.kategori}</span></td>
            <td class="col-right ${t.tipe === 'in' ? 'amt-in' : 'amt-out'}">${t.nominal}</td>
          </tr>
        `
      )
      .join('');

    return `
      <div class="kpi-grid">${kpiHtml}</div>
      <div class="page-panel">
        <div class="panel-header-row">
          <div>
            <h3>Rincian Mutasi Kas &mdash; ${KEUANGAN_DATA.periode}</h3>
            <p class="panel-sub">Pembaruan terakhir: ${KEUANGAN_DATA.updated} · Bendahara Masjid Littaqwa</p>
          </div>
          <button type="button" class="btn-outline-emerald" id="pagePrintBtn">Cetak Laporan</button>
        </div>
        <div class="sk-table-wrap">
          <table class="sk-table">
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

  function buildKegiatanPage(focusIndex = null) {
    let featuredHtml = '';
    if (focusIndex !== null && KEGIATAN_SLIDES[focusIndex]) {
      const f = KEGIATAN_SLIDES[focusIndex];
      featuredHtml = `
        <div class="featured-event-card">
          <div class="featured-event-img">
            <img src="${f.img}" alt="${f.title.replace('\n', ' ')}" />
          </div>
          <div class="featured-event-body">
            <span class="soft-pill">${f.kategori}</span>
            <h3>${f.title.replace('\n', ' ')}</h3>
            <p class="panel-text">${f.detail}</p>
            <div class="event-detail-meta">
              <div><strong>Tanggal:</strong> ${f.day}, ${f.num} ${f.month} 2026</div>
              <div><strong>Waktu:</strong> ${f.time}</div>
              <div><strong>Lokasi:</strong> ${f.location}</div>
              <div><strong>Pemateri / PIC:</strong> ${f.ustadz}</div>
            </div>
          </div>
        </div>
      `;
    }

    const cardsHtml = KEGIATAN_SLIDES.map(
      (item, idx) => `
        <article class="activity-card${focusIndex === idx ? ' is-highlighted' : ''}">
          <div class="activity-card-img">
            <img src="${item.img}" alt="${item.title.replace('\n', ' ')}" />
            <span class="activity-date-badge">${item.day}, ${item.num} ${item.month}</span>
          </div>
          <div class="activity-card-body">
            <span class="soft-pill">${item.kategori}</span>
            <h4>${item.title.replace('\n', ' ')}</h4>
            <p>${item.detail}</p>
            <div class="activity-meta-foot">
              <span>${item.time}</span>
              <span>&bull;</span>
              <span>${item.location}</span>
            </div>
            <div class="activity-pic">Pemateri / PIC: <strong>${item.ustadz}</strong></div>
          </div>
        </article>
      `
    ).join('');

    return `
      ${featuredHtml}
      <div class="section-subheading">
        <h3>Seluruh Agenda Kegiatan Masjid Littaqwa</h3>
        <p>Ikuti berbagai kegiatan dakwah, pendidikan, dan sosial bersama jamaah.</p>
      </div>
      <div class="activity-grid">${cardsHtml}</div>
    `;
  }

  function buildImamRowsHtml() {
    return IMAM_DATA.map((row) => {
      const badgeClass =
        row.status === 'Berlangsung'
          ? 'status-pill-active'
          : row.status === 'Selesai'
          ? 'status-pill-done'
          : 'status-pill-next';
      return `
        <tr class="${row.status === 'Berlangsung' || row.status === 'Berikutnya' ? 'row-highlight' : ''}">
          <td class="col-bold">${row.waktu}</td>
          <td class="col-bold">${row.jam}</td>
          <td>${row.imam}</td>
          <td>${row.muadzin}</td>
          <td><span class="${badgeClass}">${row.status}</span></td>
        </tr>
      `;
    }).join('');
  }

  function buildImamPage() {
    const rowsHtml = buildImamRowsHtml();

    return `
      <div class="page-panel">
        <div class="panel-header-row">
          <div>
            <h3>Jadwal Sholat &amp; Petugas Imam Rawatib</h3>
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
                <th>IMAM RAWATIB</th>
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
    const rowsHtml = KHOTIB_DATA.map(
      (row, idx) => `
        <tr>
          <td class="col-center">${idx + 1}</td>
          <td class="col-bold">${row.tgl}</td>
          <td class="col-bold">${row.khotib}</td>
          <td>${row.bilal}</td>
          <td>${row.tema}</td>
        </tr>
      `
    ).join('');

    return `
      <div class="page-panel">
        <div class="panel-header-row">
          <div>
            <h3>Jadwal Petugas Sholat Jumat (Januari &ndash; Februari 2026)</h3>
            <p class="panel-sub">Dikelola oleh Seksi Ibadah &amp; Dakwah Masjid Littaqwa</p>
          </div>
          <button type="button" class="btn-outline-emerald" id="pagePrintBtn">Cetak Jadwal</button>
        </div>
        <div class="sk-table-wrap">
          <table class="sk-table">
            <thead>
              <tr>
                <th class="col-center">NO.</th>
                <th>TANGGAL JUMAT</th>
                <th>KHOTIB</th>
                <th>BILAL</th>
                <th>TEMA KHUTBAH</th>
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function buildArsipPage() {
    const rowsHtml = ARSIP_DATA.map(
      (row, idx) => `
        <tr>
          <td class="col-center">${idx + 1}</td>
          <td class="col-bold">${row.nomor}</td>
          <td>${row.tanggal}</td>
          <td>${row.perihal}</td>
          <td><span class="soft-pill">${row.jenis}</span></td>
          <td><span class="org-badge-koor">${row.status}</span></td>
        </tr>
      `
    ).join('');

    return `
      <div class="page-panel">
        <div class="panel-header-row">
          <div>
            <h3>Arsip Surat Resmi Sekretariat Takmir</h3>
            <p class="panel-sub">Penanggung jawab: Sekretaris Takmir (Afif Ma'shum, M.Pd)</p>
          </div>
          <div class="panel-btn-group">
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
              </tr>
            </thead>
            <tbody>${rowsHtml}</tbody>
          </table>
        </div>
      </div>
    `;
  }

  function buildUndanganPage() {
    const cardsHtml = UNDANGAN_DATA.map(
      (item) => `
        <article class="doc-card">
          <div class="doc-card-top">
            <span class="soft-pill">${item.jenis}</span>
            <span class="org-badge-koor">${item.status}</span>
          </div>
          <h4>${item.judul}</h4>
          <p>${item.ringkas}</p>
          <div class="doc-card-foot">${item.tanggal}</div>
        </article>
      `
    ).join('');

    return `
      <div class="doc-grid">${cardsHtml}</div>
    `;
  }

  function buildLpjPage() {
    const cardsHtml = LPJ_DATA.map(
      (item) => `
        <article class="doc-card">
          <div class="doc-card-top">
            <span class="soft-pill">${item.penanggungJawab}</span>
            <span class="org-badge-koor">${item.status}</span>
          </div>
          <h4>${item.judul}</h4>
          <p>${item.ringkas}</p>
          <div class="doc-card-foot">Periode: ${item.tanggal}</div>
        </article>
      `
    ).join('');

    return `
      <div class="doc-grid">${cardsHtml}</div>
    `;
  }

  function buildPengumumanPage(focusIndex = null) {
    const itemsHtml = ANNOUNCEMENTS.map(
      (ann, idx) => `
        <article class="announcement-full-card${focusIndex === idx ? ' is-highlighted' : ''}">
          <div class="announcement-full-thumb">
            <img src="${ann.img}" alt="${ann.title}" />
          </div>
          <div class="announcement-full-body">
            <span class="soft-pill">${ann.date}</span>
            <h3>${ann.title}</h3>
            <p>${ann.body}</p>
            <div class="announcement-points">
              ${ann.highlights
                .map(
                  (h) => `
                    <div class="announcement-point">
                      <strong>${h.label}</strong>
                      <span>${h.value}</span>
                    </div>
                  `
                )
                .join('')}
            </div>
          </div>
        </article>
      `
    ).join('');

    return `<div class="announcement-full-list">${itemsHtml}</div>`;
  }

  function buildKontakPage() {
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
              <span>Jl. Masjid Littaqwa, Desa Plandi, Kec. Jombang, Kab. Jombang, Jawa Timur</span>
            </div>
            <div class="contact-detail-card">
              <strong>Telepon / WhatsApp Sekretariat</strong>
              <span>0812 3456 7890</span>
            </div>
            <div class="contact-detail-card">
              <strong>Jam Layanan Sekretariat</strong>
              <span>Setiap Hari &middot; 08:00 &ndash; 20:00 WIB</span>
            </div>
            <div class="contact-detail-card">
              <strong>Media Resmi</strong>
              <span>YouTube, Facebook, &amp; Instagram @MasjidLittaqwaPlandi</span>
            </div>
          </div>
        </div>

        <div class="page-photo-card">
          <img src="assets/hero-mosque.jpg" alt="Lokasi Masjid Littaqwa Plandi - Jombang" />
          <div class="page-photo-caption">
            <strong>Terbuka untuk Seluruh Jamaah</strong>
            <span>&ldquo;Masjid Makmur, Umat Sejahtera&rdquo;</span>
          </div>
        </div>
      </div>
    `;
  }

  function buildSearchPage(query) {
    const q = query.trim().toLowerCase();
    const searchable = [
      {
        key: 'profil',
        title: 'Profil & Sejarah Masjid Littaqwa',
        text: 'sejarah kiyai sadrani pangeran diponegoro perang jawa 1830 langgar kayu littaqwa thaha 132 naskah tua schmalhausen 1888 empat ruang serambi mustaka gada tauhid daun kluwih linuwih nanas annas hablumminallah hablumminannas akulturasi amalaka ratna darul falah odcb cagar budaya kentongan bedug plandi jombang'
      },
      {
        key: 'kepengurusan',
        title: 'Kepengurusan Masjid (Susunan Takmir 2026–2030)',
        text: [
          TAKMIR_DATA.pelindung.nama,
          TAKMIR_DATA.pelindung.sub,
          ...TAKMIR_DATA.nadhir.anggota.map((a) => a.nama),
          TAKMIR_DATA.pimpinan.ketua.nama,
          TAKMIR_DATA.pimpinan.wakil.nama,
          ...TAKMIR_DATA.sekretaris.anggota.map((a) => a.nama),
          ...TAKMIR_DATA.bendahara.anggota.map((a) => a.nama),
          ...TAKMIR_DATA.seksi.flatMap((s) => [s.nama, ...s.anggota.map((a) => a.nama)])
        ]
          .join(' ')
          .toLowerCase() + ' takmir pengurus struktur bagan nadhir ketua sekretaris bendahara'
      },
      { key: 'keuangan', title: 'Laporan Keuangan Masjid', text: 'kas infaq saldo pemasukan pengeluaran bendahara januari 2026' },
      {
        key: 'kegiatan',
        title: 'Kegiatan Masjid',
        text: KEGIATAN_SLIDES.map((s) => `${s.title} ${s.desc} ${s.ustadz} ${s.detail}`).join(' ').toLowerCase()
      },
      {
        key: 'imam',
        title: 'Jadwal Sholat & Imam 5 Waktu',
        text: IMAM_DATA.map((i) => `${i.waktu} ${i.imam} ${i.muadzin}`).join(' ').toLowerCase() + ' sholat subuh dzuhur ashar maghrib isya'
      },
      {
        key: 'khotib',
        title: 'Jadwal Khotib & Bilal Jumat',
        text: KHOTIB_DATA.map((k) => `${k.khotib} ${k.bilal} ${k.tema}`).join(' ').toLowerCase() + ' jumat khutbah'
      },
      {
        key: 'arsip',
        title: 'Arsip Surat Masjid',
        text: ARSIP_DATA.map((a) => `${a.nomor} ${a.perihal} ${a.jenis}`).join(' ').toLowerCase()
      },
      {
        key: 'undangan',
        title: 'Undangan & Proposal Kegiatan',
        text: UNDANGAN_DATA.map((u) => `${u.judul} ${u.ringkas}`).join(' ').toLowerCase()
      },
      {
        key: 'lpj',
        title: 'Laporan Pertanggungjawaban (LPJ)',
        text: LPJ_DATA.map((l) => `${l.judul} ${l.ringkas}`).join(' ').toLowerCase()
      },
      {
        key: 'pengumuman',
        title: 'Pengumuman Jamaah',
        text: ANNOUNCEMENTS.map((a) => `${a.title} ${a.body}`).join(' ').toLowerCase()
      },
      { key: 'kontak', title: 'Kontak & Lokasi Masjid', text: 'alamat telepon whatsapp sekretariat lokasi plandi jombang' }
    ];

    const matches = searchable.filter((entry) => entry.title.toLowerCase().includes(q) || entry.text.includes(q));

    if (matches.length === 0) {
      return `
        <div class="page-panel empty-search">
          <h3>Tidak ditemukan hasil untuk &ldquo;${query}&rdquo;</h3>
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
              <h4>${m.title}</h4>
              <p>${PAGE_META[m.key].subtitle}</p>
            </div>
            <span class="btn-detail">Buka Halaman &rarr;</span>
          </article>
        `
      )
      .join('');

    return `
      <div class="search-summary">Ditemukan <strong>${matches.length}</strong> halaman terkait kata kunci <strong>&ldquo;${query}&rdquo;</strong>.</div>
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

  // Apply staggered reveal to home dashboard cards
  applyReveal(homeView, '.dashboard-grid > .card', 3);

  // Subtle navbar shadow elevation on scroll
  const siteHeader = document.querySelector('.site-header');
  if (siteHeader) {
    const onScroll = () => {
      siteHeader.classList.toggle('is-scrolled', window.scrollY > 12);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();
  }

  // --- Navigation Router ---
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
    // Org chart switch & print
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
      printBtn.addEventListener('click', () => window.print());
    }

    // Internal page links inside rendered subpage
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

  function navigateTo(pageKey, options = {}) {
    closeMenus();

    if (!pageKey || pageKey === 'beranda' || !PAGE_META[pageKey]) {
      pageView.hidden = true;
      homeView.hidden = false;
      setActiveNavGroup('beranda');
      document.title = 'Masjid Littaqwa Plandi';
      if (!options.fromHash && window.location.hash !== '#beranda') {
        window.history.pushState(null, '', '#beranda');
      }
      window.scrollTo({ top: 0, behavior: options.instant ? 'auto' : 'smooth' });
      return;
    }

    const meta = PAGE_META[pageKey];
    let contentHtml = '';
    switch (pageKey) {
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
        <button type="button" class="subpage-tab${item.key === pageKey ? ' active' : ''}" data-page="${item.key}">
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
            <p>${pageKey === 'pencarian' && options.query ? `Hasil pencarian untuk &ldquo;${options.query}&rdquo; di portal Masjid Littaqwa.` : meta.subtitle}</p>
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
    document.title = `${meta.title} | Masjid Littaqwa Plandi`;

    if (!options.fromHash) {
      const targetHash = pageKey === 'pencarian' ? '#pencarian' : `#${pageKey}`;
      if (window.location.hash !== targetHash) {
        window.history.pushState(null, '', targetHash);
      }
    }

    bindSubpageInteractions();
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

  // Bind all static triggers across Header, Hero, Quick Access, Cards, Footer
  document.querySelectorAll('[data-page], [data-modal-key]').forEach((el) => {
    el.addEventListener('click', (e) => {
      e.preventDefault();
      const key = el.dataset.page || el.dataset.modalKey;
      navigateTo(key);
    });
  });

  // Brand logos return to Beranda
  document.querySelectorAll('.brand-logo').forEach((logo) => {
    logo.addEventListener('click', (e) => {
      e.preventDefault();
      navigateTo('beranda');
    });
  });

  // Kegiatan Detail button -> open Kegiatan page focused on current slide
  const kegiatanDetailBtn = document.getElementById('kegiatanDetailBtn');
  if (kegiatanDetailBtn) {
    kegiatanDetailBtn.addEventListener('click', () => {
      navigateTo('kegiatan', { focusIndex: currentSlide });
    });
  }

  // Announcement items -> open Pengumuman page focused on clicked announcement
  document.querySelectorAll('.announcement-item').forEach((el) => {
    const trigger = () => {
      const idx = Number(el.dataset.announcement);
      navigateTo('pengumuman', { focusIndex: idx });
    };
    el.addEventListener('click', trigger);
    el.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        trigger();
      }
    });
  });

  // Mobile Menu Toggle
  if (mobileMenuBtn && navLinks) {
    mobileMenuBtn.addEventListener('click', () => {
      const open = navLinks.classList.toggle('is-open');
      mobileMenuBtn.classList.toggle('is-active', open);
      mobileMenuBtn.setAttribute('aria-expanded', String(open));
    });
  }

  // Dropdown click support on touch/mobile
  document.querySelectorAll('.has-dropdown > button').forEach((btn) => {
    btn.addEventListener('click', () => {
      const parent = btn.parentElement;
      const isOpen = parent.classList.toggle('open');
      btn.setAttribute('aria-expanded', String(isOpen));
    });
  });

  // Search bar -> navigate directly into in-page Search Results view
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

  // Close mobile menu when clicking outside navbar
  document.addEventListener('click', (e) => {
    if (!navLinks || !navLinks.classList.contains('is-open')) return;
    if (!e.target.closest('.navbar')) {
      closeMenus();
    }
  });

  // Browser Back / Forward hash routing support
  function syncFromHash(instant = false) {
    const hash = window.location.hash.replace(/^#/, '').trim();
    if (!hash || hash === 'beranda') {
      navigateTo('beranda', { fromHash: true, instant });
    } else if (PAGE_META[hash] && hash !== 'pencarian') {
      navigateTo(hash, { fromHash: true, instant });
    }
  }

  window.addEventListener('hashchange', () => syncFromHash(false));
  if (window.location.hash && window.location.hash !== '#beranda') {
    syncFromHash(true);
  }
});
