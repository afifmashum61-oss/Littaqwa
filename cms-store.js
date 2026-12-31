// ==========================================================================
// Masjid Littaqwa — Cloud Firestore + Firebase Auth CMS Store
// ==========================================================================
// Mengelola penyimpanan data seluruh menu portal:
// - Jika window.FIREBASE_CONFIG sudah diisi -> menggunakan Firebase Auth & Cloud Firestore
//   sehingga setiap perubahan Admin langsung tampil ke seluruh pengunjung secara real-time.
// - Jika belum diisi -> berjalan dalam mode preview lokal (localStorage) agar Admin
//   tetap bisa menguji tampilan dashboard sebelum menghubungkan Firebase.

(function () {
  const LOCAL_DATA_KEY = 'littaqwa_cms_data_v1';
  const LOCAL_AUTH_KEY = 'littaqwa_local_admin_session_v1';
  const FIRESTORE_COLLECTION = 'littaqwa_cms';
  const FIRESTORE_DOC = 'site_content';

  function deepClone(obj) {
    return JSON.parse(JSON.stringify(obj));
  }

  function isFirebaseConfigured() {
    const cfg = window.FIREBASE_CONFIG;
    return Boolean(cfg && cfg.apiKey && cfg.projectId && cfg.authDomain);
  }

  function formatRupiah(num) {
    const abs = Math.abs(Math.round(Number(num) || 0));
    return 'Rp ' + abs.toString().replace(/\B(?=(\d{3})+(?!\d))/g, '.');
  }

  function parseRupiah(str) {
    const digits = String(str || '').replace(/[^\d]/g, '');
    return Number(digits) || 0;
  }

  // Default seed data (100% sesuai konten resmi Masjid Littaqwa Plandi - Jombang)
  const DEFAULT_CMS_DATA = {
    settings: {
      namaMasjid: 'Masjid Littaqwa, Plandi - Jombang',
      motto: 'Masjid Makmur, Umat Sejahtera',
      heroWelcome: 'Selamat Datang di',
      heroTitle: 'Masjid Littaqwa',
      heroCity: 'Plandi - Jombang',
      heroMottoLine1: 'Bersama memakmurkan masjid,',
      heroMottoLine2: 'menuju masyarakat yang lebih baik',
      alamat: 'Jl. Masjid Littaqwa, Plandi - Jombang',
      alamatLengkap: 'Jl. Masjid Littaqwa, Desa Plandi, Kec. Jombang, Kab. Jombang, Jawa Timur',
      telepon: '0812 3456 7890',
      jamLayanan: 'Setiap Hari · 08:00 – 20:00 WIB',
      mediaResmi: 'YouTube, Facebook, & Instagram @MasjidLittaqwaPlandi',
      youtubeUrl: '#youtube',
      facebookUrl: '#facebook',
      instagramUrl: '#instagram'
    },
    profil: {
      lead:
        'Berdiri di tengah permukiman warga Desa Plandi sebagai masjid tertua di desa, Masjid Littaqwa menyimpan perjalanan panjang sejak sekitar tahun 1830 dari rintisan prajurit Pangeran Diponegoro hingga menjadi pusat ibadah, pendidikan, dan pemberdayaan umat masa kini.',
      stats: [
        { label: 'Tahun Rintisan', val: '± 1830 M' },
        { label: 'Tokoh Pendiri', val: 'Kiyai Sadrani' },
        { label: 'Tinggalan Sejarah', val: '3 Naskah Tua & Mustaka' },
        { label: 'Status Pelestarian', val: 'Rencana ODCB' }
      ],
      timeline: [
        {
          year: '± 1830',
          title: 'Pembukaan Desa Plandi & Langgar Kayu',
          desc: 'Dirintis oleh keluarga Kiyai Sadrani dan dua rekan seperjuangan prajurit Perang Jawa (Pangeran Diponegoro).'
        },
        {
          year: '4 Agt 1888',
          title: 'Tercatat dalam Arsip Resmi Hindia Belanda',
          desc: 'Sejarah Desa Plandi tercatat dalam buku karya H.E.B. Schmalhausen (Binnenlandsch Bestuur) di Afdeeling Djombang.'
        },
        {
          year: 'Era 4 Ruang',
          title: 'Masjid Beton 4 Ruang & Warisan Mustaka',
          desc: 'Berkembang menjadi bangunan beton empat ruang dengan mustaka tradisional sarat filosofi tauhid dan akulturasi budaya.'
        },
        {
          year: '2026 – 2030',
          title: 'Arsitektur Modern & Pengelolaan Inklusif',
          desc: 'Berbenah dengan arsitektur kekinian, rencana pelestarian ODCB (Mustaka, Kentongan, Bedug), serta pusat sosial dan dakwah.'
        }
      ],
      chapters: [
        {
          num: '01',
          tag: 'Asal-Usul & Pendirian',
          title: 'Rintisan Kiyai Sadrani dan Awal Desa Plandi (~1830)',
          body:
            'Masjid Littaqwa dan Desa Plandi memiliki sejarah panjang. Desa ini dibuka oleh keluarga Kiyai Sadrani dan dua orang temannya. Ketiganya adalah prajurit Pangeran Diponegoro (Perang Jawa) yang mengembangkan penghidupan baru setelah eskalasi peperangan mereda akibat strategi licik Pemerintah Kolonial Hindia Belanda.\n\nPara prajurit ini mencari daerah baru yang digunakan untuk melanjutkan kehidupan di tengah upaya-upaya perburuan dan penangkapan yang dilakukan Pemerintah Kolonial Hindia Belanda.\n\nKiyai Sadrani sekitar tahun 1830 membuka hutan yang sekarang menjadi wilayah Desa Plandi. Mereka membangun basis kehidupan baru yang lebih tenang dan nyaman, serta merekonstruksi kembali kebudayaan yang selama ini terabaikan akibat peperangan.\n\nSambil membuka hutan, mereka mendirikan permukiman sederhana yang dihuni oleh tiga keluarga kombatan Perang Jawa. Sarana desa yang sederhana pun dibangun untuk kebutuhan komunal, salah satunya langgar (musholla) kayu dengan ukuran kecil.\n\nNamun dalam perkembangan selanjutnya, kedua teman Kiyai Sadrani ini memutuskan untuk melanjutkan perjalanan, mencari daerah baru untuk dijadikan permukiman baru. Sejumlah sumber mengatakan mereka mengarah wilayah selatan. Setelah daerah ini dibuka, semakin banyak warga yang bermukim, kegiatan keagamaan juga semakin tumbuh dan berkembang di musala kecil ini. Pengajaran keagamaan juga semakin membaik.'
        },
        {
          num: '02',
          tag: 'Etimologi & Literasi',
          title: 'Makna Nama "Littaqwa", Naskah Tua & Arsip 1888',
          body:
            'Belum diketahui sejak kapan nama Littaqwa dijadikan nama masjid, sangat dimungkinkan sejak awal pendirian masjid ini sudah menggunakan nama Littaqwa. Nama Littaqwa merujuk pada ayat Al-Qur’an, yang secara bahasa Arab kata ini tertulis dalam Al-Qur’an sebagai لِلتَّقْوَىٰ (lit-taqwa), yang berarti "bagi orang yang bertakwa" atau "untuk ketakwaan".\n\nPenggunaan nama Littaqwa ini menunjukkan kemampuan literasi pada masa lalu sudah mumpuni. Para pendiri desa bukanlah warga biasa, namun mereka adalah kaum terpelajar. Bukti dinamika pendidikan para pendahulu masyarakat Desa Plandi dan peranan Masjid Littaqwa dalam mencerdaskan masyarakat adalah masih ada tinggalan sejumlah naskah tua. Setidaknya terdapat 3 naskah tua yang ditulis tangan; naskah ini menjadi rujukan pembelajaran masyarakat desa.',
          archiveNote:
            'Sejarah desa ini juga tercatat dalam buku Voorstel tot Afschaffing Der Heerendiensten en tot Inkrimping Der Gemeentediensten in de Afdeeling Djombang, Benevens de Daarop Betrekking Hebbende Besluiten van den Resident Van Soerabaia oleh H.E.B. Schmalhausen, Controleur bij het Binnenlandsch Bestuur op Java en Madura (Usulan Penghapusan Layanan Kerja Paksa dan Pengurangan Kewajiban Kerja untuk Kepentingan Kota di Divisi Djombang, Beserta Keputusan-Keputusan Terkait dari Residen Surabaya oleh H.E.B. Schmalhausen, Pengawas dalam Administrasi Sipil / Binnenlandsch Bestuur di Jawa dan Madura yang diterbitkan berdasarkan Keputusan Pemerintah Nomor 1 tanggal 4 Agustus 1888).'
        },
        {
          num: '03',
          tag: 'Arsitektur Historis',
          title: 'Perkembangan Bangunan & Empat Ruang Masjid',
          body:
            'Masjid Littaqwa ini berada di tengah permukiman warga dan menjadi masjid tertua di desa. Semakin hari semakin berkembang sesuai kebutuhan zaman. Bangunan masjid ini kemudian berubah menjadi bangunan beton dengan empat ruang yang masing-masing memiliki fungsi ibadah dan sosial kemasyarakatan.'
        },
        {
          num: '04',
          tag: 'Artefak & Akulturasi Budaya',
          title: 'Mustaka Masjid, Filosofi Spiritual & Cagar Budaya (ODCB)',
          body:
            'Yang menarik, di masjid ini pernah memiliki "mustaka" yaitu hiasan atau mahkota yang terletak di bagian paling puncak dari atap atau kubah masjid. Mustaka memiliki fungsi estetika sebagai penanda keberadaan bangunan masjid, memberikan keindahan, kemewahan, serta mempertegas simbol keagungan Islam. Selain itu juga berfungsi sebagai penutup atau puncak dari bubungan atap, terutama pada arsitektur tradisional seperti atap tajug (piramidal/bertingkat) maupun di puncak kubah modern. Mustaka ini memiliki simbolisme dan makna yang menjadi mahkota spiritual, yaitu melambangkan titik tertinggi secara spiritual dan arsitektural dari bangunan masjid.\n\nSecara artefaktual mustaka masjid ini menjadi penanda masa peralihan dari budaya Hindu-Buddha ke Islam di Jawa; mustaka ini merupakan wujud nyata dari akulturasi budaya. Mustaka ini mengadopsi bentuk Amalaka atau Ratna yang biasa ditemukan pada puncak candi Hindu, atau bentuk meru dan punden berundak.\n\nMeskipun bentuk fisiknya mengambil gaya arsitektur pra-Islam (Hindu), bagian hiasan atau ornamen pada mustaka tersebut tetap disesuaikan dengan ajaran Islam. Secara simbolik pemakaian mustaka ini bertujuan agar masyarakat yang baru beralih dari agama Hindu ke Islam tidak merasa asing, sehingga dakwah Islam dapat diterima dengan lebih damai.',
          odcbNote:
            'Saat ini mustaka ini diletakkan di langgar (musholla) Darul Falah tidak jauh dari Masjid Littaqwa. Sayangnya kondisi mustaka ini banyak bagian-bagian yang sudah hilang akibat termakan usia atau karena hal lain. Nantinya mustaka ini akan dikembalikan ke masjid sebagai salah satu Objek yang Diduga sebagai Cagar Budaya (ODCB) yang harus mendapat perlindungan, bersama kentongan dan bedug.'
        },
        {
          num: '05',
          tag: 'Transformasi & Masa Depan',
          title: 'Wajah Kekinian & Peran Inklusif Masjid Littaqwa',
          body:
            'Setelah masjid mengalami perubahan fisik dan dibangun dengan gaya arsitektural yang kekinian, Masjid Littaqwa terus berbenah melakukan pengelolaan yang lebih baik dalam melayani fungsi-fungsi terkait dengan kerohanian dan kemasyarakatan.\n\nKebutuhan di masa depan harus dapat diproyeksikan sejak awal untuk mengantarkan kehidupan keberagamaan yang lebih inklusif. Masjid harus mampu memfungsikan diri sebagai tempat ibadah umat Islam, namun secara historis dan luas juga berfungsi sebagai pusat kegiatan sosial, pendidikan, dan pemberdayaan umat.'
        }
      ]
    },
    kegiatan: [
      {
        day: 'Jum’at',
        num: '16',
        month: 'Okt',
        title: 'Pengajian Rutin\nSelapanan',
        time: '19:00 WIB - Selesai',
        location: 'Masjid Littaqwa Plandi',
        desc: 'Bersama KH. Nur Hadi (Mbah Bolong), dimeriahkan Group Banjari Remaja Masjid Littaqwa.',
        img: 'assets/selapanan-okt-2026.jpg',
        ustadz: 'KH. Nur Hadi (Mbah Bolong) — Pengasuh PP. Falahul Muhibbin (Watugaluh - Diwek - Jombang)',
        kategori: 'Pengajian Selapanan',
        dimeriahkan: 'Group Banjari Remaja Masjid Littaqwa Plandi Jombang',
        detail:
          'Hadirilah Pengajian Rutin Selapanan Masjid Littaqwa Plandi bersama KH. Nur Hadi (Mbah Bolong), Pengasuh PP. Falahul Muhibbin (Watugaluh - Diwek - Jombang). Dimeriahkan oleh Group Banjari Remaja Masjid Littaqwa Plandi Jombang.'
      },
      {
        day: 'Jum’at',
        num: '20',
        month: 'Nov',
        title: 'Pengajian Rutin\nSelapanan',
        time: '19:00 WIB - Selesai',
        location: 'Masjid Littaqwa Plandi',
        desc: 'Bersama Ust. Akhmad Muzakki, M.Pd.I (Kaliwungu Jombang), dimeriahkan Group Banjari Remaja Masjid Littaqwa.',
        img: 'assets/selapanan-nov-2026.jpg',
        ustadz: 'Ust. Akhmad Muzakki, M.Pd.I — Kaliwungu Jombang',
        kategori: 'Pengajian Selapanan',
        dimeriahkan: 'Group Banjari Remaja Masjid Littaqwa Plandi Jombang',
        detail:
          'Hadirilah Pengajian Rutin Selapanan Masjid Littaqwa Plandi bersama Ust. Akhmad Muzakki, M.Pd.I (Kaliwungu Jombang). Dimeriahkan oleh Group Banjari Remaja Masjid Littaqwa Plandi Jombang.'
      },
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
    ],
    pengumuman: [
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
    ],
    takmir: {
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
    },
    keuangan: {
      periode: 'Januari 2026',
      updated: '27 Januari 2026',
      saldoAwal: 48750000,
      saldoAwalNote: 'Sisa kas per 31 Des 2025',
      transaksi: [
        { tgl: '23 Jan 2026', uraian: 'Infaq Sholat Jumat Pekan ke-4', kategori: 'Pemasukan', jumlah: 3480000, tipe: 'in' },
        { tgl: '21 Jan 2026', uraian: 'Pembayaran Listrik & Air PDAM Januari', kategori: 'Operasional', jumlah: 1650000, tipe: 'out' },
        { tgl: '16 Jan 2026', uraian: 'Infaq Sholat Jumat Pekan ke-3', kategori: 'Pemasukan', jumlah: 3190000, tipe: 'in' },
        { tgl: '14 Jan 2026', uraian: 'Konsumsi Kajian Rutin & Kebersihan Karpet', kategori: 'Kegiatan', jumlah: 1450000, tipe: 'out' },
        { tgl: '09 Jan 2026', uraian: 'Infaq Jumat & Donasi Program Ramadhan', kategori: 'Pemasukan', jumlah: 5750000, tipe: 'in' },
        { tgl: '05 Jan 2026', uraian: 'Perawatan Sound System & Lampu Teras', kategori: 'Perawatan', jumlah: 1750000, tipe: 'out' }
      ]
    },
    imam: [
      { key: 'subuh', waktu: 'Subuh', jam: '03:53 WIB', imam: 'Drs. Lukman Hakim, M.Pd.I', imamBadal: 'Nanang Mahmuda', muadzin: 'Nanang M', status: 'Mendatang' },
      { key: 'dzuhur', waktu: 'Dhuhur', jam: '11:36 WIB', imam: 'Ainur Rouf', imamBadal: 'Samsul Huda', muadzin: 'Samsul Huda', status: 'Mendatang' },
      { key: 'ashar', waktu: 'Ashar', jam: '15:03 WIB', imam: 'Nurul Dholam', imamBadal: 'Samsul Huda', muadzin: 'Samsul Huda', status: 'Mendatang' },
      { key: 'maghrib', waktu: 'Maghrib', jam: '17:53 WIB', imam: 'H. Adib Zamroni, M.Pd.I', imamBadal: 'Ali Imron, M.Pd.I', muadzin: 'Ahmad Ego', status: 'Mendatang' },
      { key: 'isya', waktu: "Isya'", jam: '19:09 WIB', imam: 'Ali Imron, M.Pd.I', imamBadal: "Afif Ma'shum, M.Pd", muadzin: 'Andre Putro', status: 'Mendatang' }
    ],
    khotib: {
      tahun: '2027',
      catatan: 'BAGI PETUGAS YANG BERHALANGAN DIMOHON UNTUK MENGINFORMASIKAN KEPADA KETUA TAKMIR DI NO : 628563069703',
      petugas: [
        { no: 1, khotib: 'Fahrurrozi, M.Si', bilal: 'Misbahul Munir', muadzin: 'Abd. Gofur', ket: 'Legi' },
        { no: 2, khotib: 'Abdurrohman', bilal: 'Misnan', muadzin: 'Suparman', ket: 'Pon' },
        { no: 3, khotib: 'Abdur Rozaq, M. Pd', bilal: 'Nur Wahid', muadzin: 'Ridwan', ket: 'Kliwon' },
        { no: 4, khotib: 'Nasrulloh, M.Pd.I', bilal: 'Nur Hasib', muadzin: 'Rozikin', ket: 'Pahing' },
        { no: 5, khotib: 'Muissuddin, M.Pd.I', bilal: "Jami'in", muadzin: 'Misdi', ket: 'Wage' },
        { no: 6, khotib: 'Drs. Lukman Hakim, M.Pd.I', bilal: 'Abd. Jalil', muadzin: '', ket: 'Legi' },
        { no: 7, khotib: 'A. Agung Bahroni, M.Pd.', bilal: 'Lutfi', muadzin: '', ket: 'Pon' },
        { no: 8, khotib: 'Anang Ariffudin, SE', bilal: 'Ali Mahfudz', muadzin: '', ket: 'Kliwon' },
        { no: 9, khotib: 'Ali Imron, M.Pd.I', bilal: 'Khudhori', muadzin: '', ket: 'Pahing' },
        { no: 10, khotib: 'H. Adib Zamroni, M.Pd.I', bilal: 'Ali', muadzin: '', ket: 'Wage' }
      ],
      bulan: [
        {
          nama: 'JANUARI',
          index: 0,
          rows: [
            { tgl: 1, k: 2, b: 2, m: 2 },
            { tgl: 8, k: 3, b: 3, m: 3 },
            { tgl: 15, k: 4, b: 4, m: 4 },
            { tgl: 22, k: 5, b: 5, m: 5 },
            { tgl: 29, k: 6, b: 6, m: 1 }
          ]
        },
        {
          nama: 'FEBRUARI',
          index: 1,
          rows: [
            { tgl: 5, k: 7, b: 7, m: 2 },
            { tgl: 12, k: 8, b: 8, m: 3 },
            { tgl: 19, k: 9, b: 9, m: 4 },
            { tgl: 26, k: 10, b: 10, m: 5 }
          ]
        },
        {
          nama: 'MARET',
          index: 2,
          rows: [
            { tgl: 5, k: 1, b: 1, m: 1 },
            { tgl: 10, special: 'IDUL FITRI' },
            { tgl: 12, k: 2, b: 2, m: 2 },
            { tgl: 19, k: 3, b: 3, m: 3 },
            { tgl: 26, k: 4, b: 4, m: 4 }
          ]
        },
        {
          nama: 'APRIL',
          index: 3,
          rows: [
            { tgl: 2, k: 5, b: 5, m: 5 },
            { tgl: 9, k: 6, b: 6, m: 1 },
            { tgl: 16, k: 7, b: 7, m: 2 },
            { tgl: 23, k: 8, b: 8, m: 3 },
            { tgl: 30, k: 9, b: 9, m: 4 }
          ]
        },
        {
          nama: 'MEI',
          index: 4,
          rows: [
            { tgl: 7, k: 10, b: 10, m: 5 },
            { tgl: 14, k: 1, b: 1, m: 1 },
            { tgl: 17, special: 'IDUL ADHA' },
            { tgl: 21, k: 2, b: 2, m: 2 },
            { tgl: 28, k: 3, b: 3, m: 3 }
          ]
        },
        {
          nama: 'JUNI',
          index: 5,
          rows: [
            { tgl: 4, k: 4, b: 4, m: 4 },
            { tgl: 11, k: 5, b: 5, m: 5 },
            { tgl: 18, k: 6, b: 6, m: 1 },
            { tgl: 25, k: 7, b: 7, m: 2 }
          ]
        },
        {
          nama: 'JULI',
          index: 6,
          rows: [
            { tgl: 2, k: 8, b: 8, m: 3 },
            { tgl: 9, k: 9, b: 9, m: 4 },
            { tgl: 16, k: 10, b: 10, m: 5 },
            { tgl: 23, k: 1, b: 1, m: 1 },
            { tgl: 30, k: 2, b: 2, m: 2 }
          ]
        },
        {
          nama: 'AGUSTUS',
          index: 7,
          rows: [
            { tgl: 6, k: 3, b: 3, m: 3 },
            { tgl: 13, k: 4, b: 4, m: 4 },
            { tgl: 20, k: 5, b: 5, m: 5 },
            { tgl: 27, k: 6, b: 6, m: 1 }
          ]
        },
        {
          nama: 'SEPTEMBER',
          index: 8,
          rows: [
            { tgl: 3, k: 7, b: 7, m: 2 },
            { tgl: 10, k: 8, b: 8, m: 3 },
            { tgl: 17, k: 9, b: 9, m: 4 },
            { tgl: 24, k: 10, b: 10, m: 5 }
          ]
        },
        {
          nama: 'OKTOBER',
          index: 9,
          rows: [
            { tgl: 1, k: 1, b: 1, m: 1 },
            { tgl: 8, k: 2, b: 2, m: 2 },
            { tgl: 15, k: 3, b: 3, m: 3 },
            { tgl: 22, k: 4, b: 4, m: 4 },
            { tgl: 29, k: 5, b: 5, m: 5 }
          ]
        },
        {
          nama: 'NOVEMBER',
          index: 10,
          rows: [
            { tgl: 5, k: 6, b: 6, m: 1 },
            { tgl: 12, k: 7, b: 7, m: 2 },
            { tgl: 19, k: 8, b: 8, m: 3 },
            { tgl: 26, k: 9, b: 9, m: 4 }
          ]
        },
        {
          nama: 'DESEMBER',
          index: 11,
          rows: [
            { tgl: 3, k: 10, b: 10, m: 5 },
            { tgl: 10, k: 1, b: 1, m: 1 },
            { tgl: 17, k: 2, b: 2, m: 2 },
            { tgl: 24, k: 3, b: 3, m: 3 },
            { tgl: 31, k: 4, b: 4, m: 4 }
          ]
        }
      ]
    },
    arsip: [
      { nomor: '006/TML.SKT/II/2026', tanggal: '02 Feb 2026', perihal: 'SK Susunan Takmir Masjid Littaqwa Periode 2026–2030', jenis: 'Surat Keputusan', status: 'Aktif' },
      { nomor: 'SK/01/ML-PJ/2026', tanggal: '20 Jan 2026', perihal: 'SK Pembentukan Panitia Amaliyah Ramadhan 1447 H', jenis: 'Surat Keputusan', status: 'Aktif' },
      { nomor: 'SU/04/ML-PJ/2026', tanggal: '18 Jan 2026', perihal: 'Surat Edaran Kerja Bakti Persiapan Ramadhan', jenis: 'Surat Keluar', status: 'Terkirim' },
      { nomor: 'SM/12/ML-PJ/2026', tanggal: '12 Jan 2026', perihal: 'Undangan Koordinasi DMI Kecamatan Jombang', jenis: 'Surat Masuk', status: 'Diarsipkan' }
    ],
    undangan: [
      { judul: 'Proposal Program Amaliyah Ramadhan 1447 H', tanggal: '22 Januari 2026', jenis: 'Proposal Kegiatan', status: 'Disetujui Takmir', ringkas: 'Rencana anggaran dan jadwal kegiatan tarawih, tadarus, takjil, dan zakat fitrah 1447 H.' },
      { judul: 'Undangan Kajian Tafsir Al-Qur’an Rutin', tanggal: '28 Januari 2026 · 19:30 WIB', jenis: 'Undangan Jamaah', status: 'Terjadwal', ringkas: 'Undangan terbuka bagi seluruh warga Plandi dan sekitarnya untuk mengikuti kajian tafsir rutin.' },
      { judul: 'Proposal Pemeliharaan Area Wudhu & Sanitasi', tanggal: '15 Januari 2026', jenis: 'Proposal Pembangunan', status: 'Penggalangan Dana', ringkas: 'Usulan peremajaan keran wudhu, pelapisan keramik anti-slip, dan peningkatan saluran air.' }
    ],
    lpj: [
      { judul: 'LPJ Peringatan Isra Mi’raj Nabi Muhammad SAW 1447 H', tanggal: 'Januari 2026', penanggungJawab: 'Seksi PHBI', status: 'Selesai & Terverifikasi', ringkas: 'Laporan pelaksanaan pengajian umum serta rincian pemasukan dan penggunaan dana kegiatan.' },
      { judul: 'LPJ Pelaksanaan Qurban Idul Adha 1446 H', tanggal: 'Juni 2025', penanggungJawab: 'Panitia Qurban & Takmir', status: 'Selesai & Terverifikasi', ringkas: 'Dokumentasi penyembelihan, pendistribusian daging qurban kepada warga, dan laporan keuangan.' },
      { judul: 'LPJ Keuangan & Operasional Tahunan 2025', tanggal: 'Desember 2025', penanggungJawab: 'Bendahara Masjid', status: 'Dipublikasikan', ringkas: 'Rekapitulasi transparan kas masjid periode Januari–Desember 2025 yang telah diaudit pengurus.' }
    ]
  };

  function mergeWithDefaults(partial) {
    const base = deepClone(DEFAULT_CMS_DATA);
    if (!partial || typeof partial !== 'object') return base;
    Object.keys(base).forEach((k) => {
      if (partial[k] !== undefined && partial[k] !== null) {
        if (k === 'imam' && Array.isArray(partial[k])) {
          // Auto-upgrade legacy imam records that lack the official `imamBadal` column
          const hasBadal = partial[k].some((row) => row && typeof row.imamBadal === 'string' && row.imamBadal.trim() !== '');
          base[k] = hasBadal ? partial[k] : base[k];
        } else if (k === 'khotib') {
          // Auto-upgrade legacy array khotib format & 2026 calendar dates to the verified 2027 12-month calendar
          if (partial[k] && !Array.isArray(partial[k]) && Array.isArray(partial[k].petugas) && Array.isArray(partial[k].bulan)) {
            const default2027Bulan = base[k].bulan;
            const merged = Object.assign({}, base[k], partial[k]);
            const janFirstTgl = merged.bulan && merged.bulan[0] && merged.bulan[0].rows && merged.bulan[0].rows[0]
              ? Number(merged.bulan[0].rows[0].tgl)
              : 0;
            if (Number(merged.tahun) < 2027 || janFirstTgl === 2) {
              merged.tahun = '2027';
              merged.bulan = default2027Bulan;
            }
            if (typeof merged.catatan === 'string' && /0815-?5954-?5412/.test(merged.catatan)) {
              merged.catatan = merged.catatan.replace(/0815-?5954-?5412/g, '628563069703');
            }
            base[k] = merged;
          }
        } else if (k === 'kegiatan' && Array.isArray(partial[k])) {
          // Ensure official Pengajian Rutin Selapanan flyers appear even when older Firestore data exists
          const existingImgs = new Set(partial[k].map((item) => item && item.img));
          const missingSelapanan = base[k].filter(
            (item) =>
              item &&
              /selapanan/i.test(item.kategori || '') &&
              item.img &&
              !existingImgs.has(item.img)
          );
          base[k] = missingSelapanan.length ? [...missingSelapanan, ...partial[k]] : partial[k];
        } else if (Array.isArray(base[k])) {
          base[k] = Array.isArray(partial[k]) ? partial[k] : base[k];
        } else if (typeof base[k] === 'object') {
          base[k] = Object.assign({}, base[k], partial[k]);
        } else {
          base[k] = partial[k];
        }
      }
    });
    return base;
  }

  // Runtime state
  let currentData = deepClone(DEFAULT_CMS_DATA);
  let currentUser = null;
  let firebaseReady = false;
  let firebaseApp = null;
  let firebaseAuth = null;
  let firebaseDb = null;
  let unsubSnapshot = null;
  let cloudDocExists = null;
  let lastSavedAt = null;
  let saveState = 'idle'; // 'idle' | 'saving' | 'saved' | 'error'
  const dataListeners = new Set();
  const authListeners = new Set();
  const saveStateListeners = new Set();

  function notifySaveState(state, detail = '') {
    saveState = state;
    saveStateListeners.forEach((fn) => {
      try {
        fn({ state, detail, lastSavedAt });
      } catch (_) {}
    });
  }

  function notifyData() {
    dataListeners.forEach((fn) => {
      try {
        fn(currentData);
      } catch (err) {
        console.error('CMS data listener error:', err);
      }
    });
  }

  function notifyAuth() {
    authListeners.forEach((fn) => {
      try {
        fn(currentUser);
      } catch (err) {
        console.error('CMS auth listener error:', err);
      }
    });
  }

  function loadLocalData() {
    try {
      const raw = window.localStorage.getItem(LOCAL_DATA_KEY);
      if (raw) {
        currentData = mergeWithDefaults(JSON.parse(raw));
      }
    } catch (_) {
      currentData = deepClone(DEFAULT_CMS_DATA);
    }
  }

  function saveLocalData(data) {
    try {
      window.localStorage.setItem(LOCAL_DATA_KEY, JSON.stringify(data));
    } catch (_) {
      // Ignore storage quota errors
    }
  }

  async function init() {
    loadLocalData();

    if (isFirebaseConfigured() && window.firebase) {
      try {
        firebaseApp = window.firebase.apps.length
          ? window.firebase.app()
          : window.firebase.initializeApp(window.FIREBASE_CONFIG);
        firebaseAuth = window.firebase.auth();
        firebaseDb = window.firebase.firestore();
        firebaseReady = true;

        firebaseAuth.onAuthStateChanged(async (user) => {
          currentUser = user
            ? { email: user.email, uid: user.uid, mode: 'firebase' }
            : null;
          notifyAuth();
          // Automatically seed initial data to Cloud Firestore on first Admin login if empty
          if (user && cloudDocExists === false) {
            try {
              await saveData(currentData);
            } catch (seedErr) {
              console.warn('Auto-seed Firestore notice:', seedErr && seedErr.message ? seedErr.message : seedErr);
            }
          }
        });

        // Subscribe real-time to Cloud Firestore so all devices see updates immediately
        const docRef = firebaseDb.collection(FIRESTORE_COLLECTION).doc(FIRESTORE_DOC);
        unsubSnapshot = docRef.onSnapshot(
          async (snap) => {
            if (snap.exists) {
              cloudDocExists = true;
              const raw = snap.data();
              if (raw && raw._updatedAt) lastSavedAt = raw._updatedAt;
              currentData = mergeWithDefaults(raw);
              saveLocalData(currentData);
              notifyData();
            } else {
              cloudDocExists = false;
              if (firebaseAuth && firebaseAuth.currentUser) {
                try {
                  await saveData(currentData);
                } catch (_) {}
              }
            }
          },
          (err) => {
            console.warn('Firestore snapshot notice:', err && err.message ? err.message : err);
          }
        );

        // Force fresh server fetch on boot so new/cached devices always get latest cloud data
        docRef
          .get({ source: 'server' })
          .then((snap) => {
            if (snap.exists) {
              cloudDocExists = true;
              const raw = snap.data();
              if (raw && raw._updatedAt) lastSavedAt = raw._updatedAt;
              currentData = mergeWithDefaults(raw);
              saveLocalData(currentData);
              notifyData();
            }
          })
          .catch(() => {});
      } catch (err) {
        console.error('Firebase init failed, using local fallback:', err);
        firebaseReady = false;
      }
    }

    if (!firebaseReady) {
      try {
        const localSession = window.sessionStorage.getItem(LOCAL_AUTH_KEY);
        if (localSession) {
          currentUser = JSON.parse(localSession);
        }
      } catch (_) {
        currentUser = null;
      }
      notifyAuth();
    }

    notifyData();
    return { firebaseReady };
  }

  async function login(emailOrUsername, password) {
    let cleanEmail = String(emailOrUsername || '').trim();
    const cleanPass = String(password || '');
    if (!cleanEmail || !cleanPass) {
      throw new Error('Username/Email dan kata sandi wajib diisi.');
    }
    if (!cleanEmail.includes('@')) {
      cleanEmail = `${cleanEmail.toLowerCase()}@masjidlittaqwa.my.id`;
    }

    if (firebaseReady && firebaseAuth) {
      const cred = await firebaseAuth.signInWithEmailAndPassword(cleanEmail, cleanPass);
      currentUser = { email: cred.user.email, uid: cred.user.uid, mode: 'firebase' };
      notifyAuth();
      return currentUser;
    }

    // Local preview mode (when firebase-config.js has not been filled in yet)
    if (cleanPass.length < 4) {
      throw new Error('Kata sandi minimal 4 karakter.');
    }
    currentUser = { email: cleanEmail, uid: 'local-preview', mode: 'local' };
    try {
      window.sessionStorage.setItem(LOCAL_AUTH_KEY, JSON.stringify(currentUser));
    } catch (_) {
      // Ignore
    }
    notifyAuth();
    return currentUser;
  }

  async function logout() {
    if (firebaseReady && firebaseAuth) {
      await firebaseAuth.signOut();
    }
    currentUser = null;
    try {
      window.sessionStorage.removeItem(LOCAL_AUTH_KEY);
    } catch (_) {
      // Ignore
    }
    notifyAuth();
  }

  async function saveData(nextData) {
    const normalized = mergeWithDefaults(nextData);
    currentData = normalized;
    saveLocalData(currentData);
    notifyData();

    if (firebaseReady && firebaseDb) {
      if (!firebaseAuth || !firebaseAuth.currentUser) {
        notifySaveState('error', 'Sesi login Firebase belum aktif.');
        throw new Error('Sesi login Firebase belum aktif. Silakan login kembali.');
      }
      notifySaveState('saving', 'Menyimpan otomatis ke Firebase...');
      try {
        const nowIso = new Date().toISOString();
        const docRef = firebaseDb.collection(FIRESTORE_COLLECTION).doc(FIRESTORE_DOC);
        await docRef.set(
          Object.assign({}, currentData, {
            _updatedAt: nowIso,
            _updatedBy: firebaseAuth.currentUser.email || 'admin'
          })
        );
        cloudDocExists = true;
        lastSavedAt = nowIso;
        notifySaveState('saved', 'Tersimpan otomatis di Firebase');
        return { synced: 'firebase' };
      } catch (err) {
        notifySaveState('error', (err && err.message) || 'Gagal menyimpan ke Firebase');
        throw err;
      }
    }

    lastSavedAt = new Date().toISOString();
    notifySaveState('saved', 'Tersimpan di Preview Lokal');
    return { synced: 'local' };
  }

  async function resetToDefault() {
    return saveData(deepClone(DEFAULT_CMS_DATA));
  }

  function getKeuanganSummary(keu = currentData.keuangan) {
    const saldoAwal = Number(keu.saldoAwal) || 0;
    let totalIn = 0;
    let totalOut = 0;
    (keu.transaksi || []).forEach((t) => {
      const val = Number(t.jumlah) || parseRupiah(t.nominal);
      if (t.tipe === 'in') totalIn += val;
      else totalOut += val;
    });
    const saldoAkhir = saldoAwal + totalIn - totalOut;
    return {
      saldoAwal,
      totalIn,
      totalOut,
      saldoAkhir,
      cards: [
        { label: `Saldo Awal`, amount: formatRupiah(saldoAwal), tone: 'neutral', note: keu.saldoAwalNote || 'Saldo periode sebelumnya' },
        { label: 'Total Pemasukan', amount: `+ ${formatRupiah(totalIn)}`, tone: 'in', note: 'Infaq Jumat, kotak amal & donatur' },
        { label: 'Total Pengeluaran', amount: `- ${formatRupiah(totalOut)}`, tone: 'out', note: 'Operasional, listrik, air & kegiatan' },
        { label: 'Saldo Kas Terkini', amount: formatRupiah(saldoAkhir), tone: 'highlight', note: 'Kas aktif Masjid Littaqwa' }
      ]
    };
  }

  window.LITTAQWA_CMS = {
    init,
    login,
    logout,
    saveData,
    resetToDefault,
    getData: () => currentData,
    getDefaults: () => deepClone(DEFAULT_CMS_DATA),
    getUser: () => currentUser,
    getLastSavedAt: () => lastSavedAt,
    getSaveState: () => saveState,
    isFirebaseConfigured,
    isFirebaseReady: () => firebaseReady,
    getKeuanganSummary,
    formatRupiah,
    parseRupiah,
    deepClone,
    onDataChange: (fn) => {
      dataListeners.add(fn);
      return () => dataListeners.delete(fn);
    },
    onAuthChange: (fn) => {
      authListeners.add(fn);
      return () => authListeners.delete(fn);
    },
    onSaveStateChange: (fn) => {
      saveStateListeners.add(fn);
      return () => saveStateListeners.delete(fn);
    },
    destroy: () => {
      if (unsubSnapshot) unsubSnapshot();
    }
  };
})();
