/**
 * e-KAHMI — privacy policy and terms of service, written from the app itself (github.com/lamaccatech/e-kahmi:
 * `apps/mobile`, `apps/admin`, `apps/functions`, and the specs in `docs/specs`). The old app had no legal text.
 *
 * e-KAHMI is the membership app of the Majelis Nasional KAHMI, which decides why member data is collected, so it is the
 * controller; Lamacca builds and runs the system for it as processor. The Majelis Nasional's own email address is not
 * known to us, so requests go to Lamacca, which holds the system and passes them on.
 *
 * Claims that carry weight, so check the code before trimming them:
 *   - Registration asks for NIK, birth data, address down to desa/kelurahan, HMI history and a photo; agama, phone,
 *     RT/RW and education are optional. No KTP photo is collected.
 *   - The member photo is a public file at a fixed address (`makeAvatarPublic`), shown on the card and in the lists.
 *   - Any signed-in user sees verified members' photo, name, KTA number, cabang HMI, province and regency.
 *   - Admins are scoped by tingkat (nasional, wilayah, daerah); their changes are logged with their name.
 *   - The qibla sends the phone's coordinates (4 decimals) to api.myquran.com; prayer times send a city.
 *   - No analytics, no crash reporting, no ads, no push notifications. Firebase in asia-southeast2 (Jakarta).
 *   - There is no in-app account deletion yet, so requests go by email.
 */
import { processor } from './developer';
import type { Policy } from './privacy';

const controller = {
  name: 'Majelis Nasional Korps Alumni Himpunan Mahasiswa Islam (MN KAHMI)',
  address:
    'Jl. Turi I No. 14, RT 3/RW 6, Rawa Barat, Kebayoran Baru, Jakarta Selatan, DKI Jakarta 12180, Indonesia',
  email: processor.email,
  phone: '+62 813 4233 7729 (WhatsApp)',
};

const shared = {
  slug: 'e-kahmi',
  app: 'e-KAHMI',
  country: 'Indonesia',
  lang: 'id',
  androidPackage: 'com.lamacca.kahmi',
  iosBundleId: 'com.lamacca.kahmi',
  controller,
  autoNumber: true,
} as const;

const contactGroups = [
  {
    title: controller.name,
    body: 'Pengendali data — pemilik dan pengelola e-KAHMI',
    items: [controller.address],
  },
  {
    title: processor.name,
    body: 'Pengembang dan pemroses data — menerima permintaan data pribadi dan penghapusan akun, lalu meneruskannya kepada MN KAHMI',
    items: [processor.address, processor.email, controller.phone],
  },
];

export const eKahmiPrivacy: Policy = {
  ...shared,
  effective: '20 November 2026',
  updated: '20 November 2026',
  summary:
    'Bagaimana Majelis Nasional KAHMI mengumpulkan, menggunakan, membagikan, dan melindungi data pribadi Anda di aplikasi e-KAHMI.',

  highlights: [
    {
      label: 'Data untuk keanggotaan, bukan untuk dijual',
      body: 'Data Anda dipakai untuk memverifikasi keanggotaan dan menerbitkan Kartu Tanda Anggota. Kami tidak menjual atau menyewakannya, dan Aplikasi tidak memuat iklan maupun pelacak iklan.',
    },
    {
      label: 'Sesama anggota melihat data terbatas',
      body: 'Pengguna yang masuk dapat melihat foto, nama, nomor KTA, cabang HMI, provinsi, dan kabupaten/kota anggota terverifikasi. NIK, alamat, dan kontak Anda tidak ditampilkan kepada sesama anggota.',
    },
    {
      label: 'Lokasi hanya untuk arah kiblat',
      body: 'Izin lokasi diminta hanya saat Anda membuka halaman arah kiblat, dan hanya dipakai saat halaman itu terbuka. Posisi Anda tidak kami simpan.',
    },
    {
      label: 'Data disimpan di Indonesia',
      body: 'Basis data, berkas, dan server Aplikasi berada di pusat data Google Cloud wilayah Jakarta.',
    },
  ],

  sections: [
    {
      id: 'tentang',
      heading: 'Tentang kebijakan ini',
      body: [
        'Kebijakan Privasi ini menjelaskan bagaimana data pribadi diperlakukan di dalam <strong>e-KAHMI</strong>, aplikasi keanggotaan Korps Alumni Himpunan Mahasiswa Islam (KAHMI).',
        'Kebijakan ini berlaku untuk aplikasi seluler e-KAHMI, versi webnya, serta dasbor administrasi yang dipakai pengurus KAHMI untuk memverifikasi dan mengelola data anggota. Selanjutnya semuanya disebut “Aplikasi”.',
      ],
      groups: [
        {
          title: 'Aplikasi yang dicakup kebijakan ini',
          items: [
            'Nama aplikasi: e-KAHMI',
            'Nama paket Google Play: com.lamacca.kahmi',
            'Pengendali data: Majelis Nasional KAHMI',
            'Pengembang dan pemroses data: PT Lamacca Kreatif Solusi',
          ],
        },
      ],
    },

    {
      id: 'tanggung-jawab',
      heading: 'Siapa yang bertanggung jawab atas data Anda',
      body: [
        '<strong>Majelis Nasional KAHMI</strong> adalah pengendali data pribadi. MN KAHMI menentukan tujuan dan cara pemrosesan data di dalam Aplikasi.',
        '<strong>PT Lamacca Kreatif Solusi</strong> adalah pengembang sekaligus pemroses data pribadi. Perusahaan ini membangun dan memelihara Aplikasi untuk MN KAHMI, dan memproses data pribadi hanya sesuai instruksi MN KAHMI. Data tidak digunakan untuk kepentingan perusahaan sendiri.',
        'Data anggota dikelola oleh pengurus KAHMI sesuai tingkatannya: Majelis Nasional, Majelis Wilayah di tingkat provinsi, dan Majelis Daerah di tingkat kabupaten/kota.',
        'PT Lamacca Kreatif Solusi juga mendistribusikan Aplikasi melalui akun pengembang Google Play miliknya. Hal itu tidak menjadikannya pengendali atas data di dalam Aplikasi.',
      ],
    },

    {
      id: 'data',
      heading: 'Data pribadi yang kami kumpulkan',
      body: [
        'Kategori berikut mencerminkan data yang benar-benar disimpan Aplikasi. Data yang bertanda opsional boleh Anda kosongkan saat mendaftar.',
      ],
      groups: [
        {
          title: 'Akun',
          items: [
            'Alamat surel, yang juga Anda pakai untuk masuk',
            'Kata sandi, yang disimpan dalam bentuk tersandi oleh layanan autentikasi dan tidak pernah dapat kami baca',
            'Nomor telepon (opsional)',
          ],
        },
        {
          title: 'Identitas dan alamat',
          body: 'Dibutuhkan untuk memverifikasi bahwa Anda adalah alumni HMI dan mencegah pendaftaran ganda.',
          items: [
            'Nama lengkap',
            'Nomor Induk Kependudukan (NIK) 16 digit',
            'Tempat dan tanggal lahir',
            'Jenis kelamin',
            'Agama (opsional)',
            'Pekerjaan',
            'Alamat, RT dan RW (opsional), serta provinsi, kabupaten/kota, kecamatan, dan desa/kelurahan',
            'Foto diri, sebagai pas foto pada Kartu Tanda Anggota',
          ],
        },
        {
          title: 'Riwayat HMI dan pendidikan',
          items: [
            'Cabang HMI asal dan tahun bergabung dengan HMI',
            'Perguruan tinggi, fakultas, dan tahun lulus (opsional)',
          ],
        },
        {
          title: 'Data keanggotaan',
          items: [
            'Status pendaftaran: menunggu verifikasi, terverifikasi, atau ditolak, beserta alasan penolakan',
            'Nomor Kartu Tanda Anggota (KTA), tanggal terbit, dan gambar kartunya, termasuk kode QR berisi nomor KTA',
            'Jabatan Anda dalam kepengurusan KAHMI, jika Anda pengurus',
            'Pemberitahuan di dalam Aplikasi tentang pendaftaran Anda',
          ],
        },
        {
          title: 'Catatan pengurus',
          body: 'Setiap verifikasi, penolakan, dan perubahan data oleh pengurus dicatat beserta nama pengurus dan waktunya, sehingga perubahan atas data Anda dapat ditelusuri.',
        },
        {
          title: 'Data di perangkat Anda',
          body: 'Kota pilihan untuk jadwal salat disimpan hanya di perangkat Anda. Aplikasi juga menerima pengenal instalasi acak dari layanan konfigurasi Firebase (lihat bagian pembagian data).',
        },
      ],
      note: 'Aplikasi tidak meminta foto KTP, tidak memakai pengenalan wajah atau pencocokan biometrik, dan tidak memuat analitik, pelaporan galat, maupun iklan.',
    },

    {
      id: 'terlihat',
      heading: 'Siapa yang dapat melihat data Anda di dalam Aplikasi',
      groups: [
        {
          title: 'Sesama pengguna yang sudah masuk',
          body: 'Daftar anggota menampilkan foto, nama lengkap, nomor KTA, cabang HMI asal, provinsi, dan kabupaten/kota anggota yang sudah terverifikasi. NIK, alamat, tanggal lahir, surel, dan nomor telepon Anda tidak ditampilkan.',
        },
        {
          title: 'Halaman pengurus',
          body: 'Jika Anda pengurus, nama, foto, dan jabatan Anda tampil pada halaman kepengurusan Majelis Anda, bersama alamat dan nomor telepon sekretariatnya.',
        },
        {
          title: 'Pengurus yang berwenang',
          body: 'Data lengkap Anda dapat dilihat dan dikelola oleh admin Majelis Nasional, admin Majelis Wilayah di provinsi Anda, dan admin Majelis Daerah di kabupaten/kota Anda. Pembatasan ini diterapkan oleh sistem hak akses berbasis peran dan wilayah.',
        },
        {
          title: 'Foto diri',
          body: 'Agar dapat tampil di kartu dan daftar anggota, foto diri Anda disimpan sebagai berkas yang dapat dibuka siapa pun yang mengetahui alamat lengkapnya. Alamat itu tidak dipublikasikan atau diindeks, tetapi foto tersebut tidak bersifat rahasia.',
        },
        {
          title: 'Kode QR',
          body: 'Kode QR pada kartu Anda hanya berisi nomor KTA. Siapa pun yang memindainya dapat membaca nomor tersebut, tidak lebih.',
        },
      ],
    },

    {
      id: 'izin',
      heading: 'Izin akses perangkat',
      body: [
        'Aplikasi meminta izin hanya pada saat izin tersebut dibutuhkan, disertai penjelasan tujuannya. Anda dapat menolak atau mencabutnya melalui pengaturan perangkat; fitur yang bergantung padanya berhenti bekerja, sedangkan fitur lain tetap berjalan.',
      ],
      groups: [
        {
          title: 'Kamera dan galeri foto',
          body: 'Untuk mengambil atau memilih foto diri saat mendaftar atau memperbarui foto. Aplikasi hanya membaca foto yang Anda pilih sendiri.',
        },
        {
          title: 'Lokasi',
          body: 'Hanya pada halaman arah kiblat, dan hanya selama halaman itu terbuka. Jika Anda menolak, arah kiblat dihitung dari kota yang Anda pilih.',
        },
      ],
      note: 'e-KAHMI tidak meminta izin kontak, mikrofon, atau berkas lain di perangkat Anda, dan tidak mengirimkan notifikasi dorong (push notification). Lantunan Al-Qur’an hanya diputar, tidak merekam apa pun.',
    },

    {
      id: 'penggunaan',
      heading: 'Untuk apa data Anda digunakan',
      list: [
        'Memproses pendaftaran dan memverifikasi bahwa Anda alumni HMI',
        'Mencegah pendaftaran ganda melalui pemeriksaan NIK serta nama dan tanggal lahir',
        'Menerbitkan nomor dan Kartu Tanda Anggota digital beserta berkas PDF-nya',
        'Menampilkan daftar anggota dan susunan kepengurusan KAHMI kepada sesama anggota',
        'Memberi tahu Anda tentang hasil verifikasi pendaftaran',
        'Menyampaikan berita, banner, dan informasi kegiatan KAHMI',
        'Menampilkan jadwal salat, arah kiblat, dan bacaan Al-Qur’an',
        'Menyusun statistik keanggotaan per wilayah untuk pengurus',
        'Menjaga keamanan sistem, mencegah penyalahgunaan, dan memperbaiki gangguan teknis',
      ],
    },

    {
      id: 'dasar',
      heading: 'Dasar pemrosesan data',
      body: [
        'Kami memproses data pribadi berdasarkan Undang-Undang Nomor 27 Tahun 2022 tentang Pelindungan Data Pribadi (“UU PDP”), dengan dasar berikut.',
      ],
      list: [
        '<strong>Persetujuan</strong> — Anda memberikannya saat mendaftar sebagai anggota, dan dapat menariknya kembali kapan saja.',
        '<strong>Pelaksanaan keanggotaan</strong> — hubungan keanggotaan antara Anda dan KAHMI, termasuk penerbitan kartu.',
        '<strong>Kepentingan yang sah</strong> — menjaga keamanan sistem, mencegah pendaftaran ganda, dan menyusun laporan internal organisasi.',
        '<strong>Kewajiban hukum</strong> — bila peraturan perundang-undangan mewajibkan pengungkapan data.',
      ],
      note: 'Penarikan persetujuan tidak memengaruhi keabsahan pemrosesan sebelumnya, dan dapat berarti berakhirnya keanggotaan Anda karena data tersebut merupakan syarat keanggotaan.',
    },

    {
      id: 'pembagian',
      heading: 'Dengan siapa data Anda dibagikan',
      body: [
        'Kami tidak menjual, menyewakan, atau memperdagangkan data pribadi, dan tidak membagikannya untuk periklanan. Pengungkapan hanya dilakukan sebagai berikut.',
      ],
      groups: [
        {
          title: 'PT Lamacca Kreatif Solusi',
          body: 'Mengakses data pribadi sebatas yang diperlukan untuk mengoperasikan, mendukung, dan memperbaiki sistem, terikat pada instruksi MN KAHMI dan kewajiban kerahasiaan.',
        },
        {
          title: 'Google (Firebase dan Google Cloud)',
          body: 'Penyedia infrastruktur: autentikasi, basis data, penyimpanan berkas, server, dan konfigurasi aplikasi. Layanan konfigurasi menerima pengenal instalasi acak, bukan identitas Anda.',
        },
        {
          title: 'MyQuran (api.myquran.com)',
          body: 'Layanan jadwal salat, kalender Hijriah, arah kiblat, dan Al-Qur’an. Untuk jadwal salat, layanan ini menerima nama kota; untuk arah kiblat, koordinat posisi Anda (dibulatkan hingga sekitar 10 meter) atau nama kota pilihan Anda. Layanan ini tidak menerima nama, NIK, maupun data keanggotaan Anda.',
        },
        {
          title: 'Instansi berwenang',
          body: 'Apabila diwajibkan oleh peraturan perundang-undangan, putusan pengadilan, atau permintaan resmi instansi yang berwenang.',
        },
      ],
      note: 'Tautan peta pada informasi kegiatan membuka Google Maps di luar Aplikasi; yang dikirim hanya nama tempat kegiatan tersebut.',
    },

    {
      id: 'penyimpanan',
      heading: 'Di mana data Anda disimpan',
      body: [
        'Basis data, berkas unggahan, dan server Aplikasi ditempatkan pada infrastruktur Google Cloud di <strong>wilayah Jakarta (asia-southeast2), Indonesia</strong>.',
        'Layanan autentikasi dan konfigurasi Firebase dioperasikan Google pada infrastruktur globalnya, dan layanan MyQuran dapat berada di luar kendali kami. Keduanya hanya menerima data yang dijelaskan pada bagian sebelumnya.',
      ],
    },

    {
      id: 'retensi',
      heading: 'Berapa lama data disimpan',
      list: [
        'Data keanggotaan disimpan selama Anda tercatat sebagai anggota KAHMI.',
        'Pendaftaran yang ditolak tetap tersimpan agar Anda dapat memperbaikinya dan mengirimkannya kembali, sampai Anda meminta penghapusannya.',
        'Setelah akun dihapus, data pribadi Anda, foto diri, dan kartu Anda dihapus. Catatan aktivitas pengurus yang menyebut akun Anda dapat tetap ada sebagai jejak administrasi.',
        'Kota pilihan jadwal salat tetap di perangkat Anda sampai Aplikasi dihapus atau datanya dibersihkan.',
      ],
    },

    {
      id: 'keamanan',
      heading: 'Bagaimana kami melindungi data Anda',
      list: [
        'Seluruh lalu lintas antara Aplikasi dan server kami dienkripsi menggunakan TLS.',
        'Data dienkripsi saat tersimpan oleh layanan basis data dan penyimpanan Google Cloud.',
        'Kata sandi disimpan dalam bentuk tersandi oleh layanan autentikasi; tidak ada pihak yang dapat membacanya kembali.',
        'Aturan akses membatasi setiap pengguna dan pengurus pada data yang menjadi haknya, dan setiap perubahan oleh pengurus dicatat.',
        'Berkas PDF kartu hanya dapat diunduh melalui tautan bertanda tangan yang berlaku sementara.',
        'Akses administratif ke sistem produksi dibatasi dan hanya diberikan kepada personel tertentu.',
      ],
      note: 'Tidak ada sistem yang sepenuhnya aman. Apabila terjadi kegagalan pelindungan data pribadi, kami akan memberitahukannya kepada Anda dan kepada lembaga yang berwenang dalam waktu paling lama 3×24 jam sebagaimana diatur Pasal 46 UU PDP.',
    },

    {
      id: 'hak',
      heading: 'Hak Anda',
      body: ['Sesuai Pasal 5 sampai Pasal 13 UU PDP, Anda berhak untuk:'],
      list: [
        'Mendapatkan informasi mengenai identitas kami, dasar hukum, dan tujuan pemrosesan data Anda',
        'Melihat dan memperoleh salinan data pribadi Anda',
        'Memperbaiki data yang tidak akurat atau tidak lengkap',
        'Mengakhiri pemrosesan, menghapus, atau memusnahkan data pribadi Anda',
        'Menarik kembali persetujuan yang pernah Anda berikan',
        'Menunda atau membatasi pemrosesan data pribadi Anda',
        'Menggugat dan menerima ganti rugi atas pelanggaran pelindungan data pribadi Anda',
        'Memperoleh data pribadi Anda dalam format yang dapat dibaca sistem elektronik',
      ],
      note: 'Surel dan nomor telepon dapat Anda ubah sendiri melalui Profil › Ubah profil. Data yang tercantum di kartu, termasuk foto diri, diubah oleh pengurus KAHMI di daerah Anda. Permintaan lain ajukan melalui kontak di akhir halaman ini; kami menanggapinya paling lambat 3×24 jam sejak diterima, sesuai Pasal 21 UU PDP.',
    },

    {
      id: 'hapus-akun',
      heading: 'Menghapus akun dan data Anda',
      body: [
        'Anda berhak meminta penghapusan akun e-KAHMI beserta data pribadi Anda kapan saja, tanpa biaya.',
        'Kirim permintaan melalui surel ke <strong>info@lamacca.co.id</strong> dengan subjek “e-KAHMI — permintaan penghapusan akun”, sertakan nama lengkap dan alamat surel yang terdaftar. Permintaan diteruskan kepada pengurus KAHMI untuk dijalankan.',
      ],
      list: [
        'Kami memverifikasi bahwa permintaan berasal dari pemilik akun sebelum menghapus apa pun.',
        'Akun masuk, data keanggotaan, foto diri, kartu dan berkas PDF-nya, serta pemberitahuan Anda dihapus.',
        'Jika Anda tercatat sebagai pengurus, nama Anda dikeluarkan dari susunan kepengurusan terlebih dahulu.',
        'Kami mengonfirmasikan hasilnya kepada Anda secara tertulis, paling lambat 3×24 jam sejak permintaan diterima.',
      ],
      note: 'Menghapus Aplikasi dari perangkat tidak menghapus akun maupun data yang sudah tercatat. Penghapusan akun juga berarti berakhirnya keanggotaan Anda di e-KAHMI beserta Kartu Tanda Anggota digitalnya.',
    },

    {
      id: 'anak',
      heading: 'Anak dan batas usia',
      body: [
        'e-KAHMI ditujukan bagi alumni Himpunan Mahasiswa Islam, yaitu orang dewasa. Aplikasi tidak ditujukan bagi anak-anak, dan kami tidak dengan sengaja mengumpulkan data anak.',
        'Apabila Anda mengetahui adanya pendaftaran oleh anak, hubungi kami dan data tersebut akan kami hapus.',
      ],
    },

    {
      id: 'perubahan',
      heading: 'Perubahan kebijakan ini',
      body: [
        'Kebijakan ini kami perbarui apabila Aplikasi berubah atau apabila diwajibkan oleh peraturan perundang-undangan. Tanggal di bagian atas halaman selalu menunjukkan versi terkini.',
        'Apabila perubahan berdampak besar terhadap cara data pribadi Anda digunakan, kami akan memberitahukannya melalui Aplikasi sebelum perubahan tersebut berlaku.',
      ],
    },

    {
      id: 'kontak',
      heading: 'Hubungi kami',
      body: [
        'Untuk pertanyaan mengenai kebijakan ini, atau untuk menggunakan hak-hak Anda di atas, hubungi kami:',
      ],
      groups: contactGroups,
    },
  ],
};

export const eKahmiTerms: Policy = {
  ...shared,
  effective: '20 November 2026',
  updated: '20 November 2026',
  summary:
    'Syarat penggunaan aplikasi e-KAHMI: pendaftaran dan verifikasi keanggotaan, Kartu Tanda Anggota, penggunaan data sesama anggota, fitur ibadah, serta batas tanggung jawab layanan.',

  highlights: [
    {
      label: 'Data yang benar, milik Anda sendiri',
      body: 'Keanggotaan dan Kartu Tanda Anggota diterbitkan dari data yang Anda isi. Data palsu atau milik orang lain dapat membuat pendaftaran ditolak.',
    },
    {
      label: 'Pengurus yang memverifikasi',
      body: 'Pendaftaran diterima atau ditolak oleh pengurus KAHMI yang berwenang, bukan otomatis oleh Aplikasi. Pendaftaran yang ditolak dapat Anda perbaiki dan kirim kembali.',
    },
    {
      label: 'Data sesama anggota bukan untuk disebarkan',
      body: 'Daftar anggota dan pengurus hanya untuk keperluan organisasi. Jangan menyalin atau menyebarkannya untuk tujuan lain.',
    },
    {
      label: 'Fitur ibadah sebagai panduan',
      body: 'Jadwal salat, arah kiblat, dan bacaan Al-Qur’an berasal dari layanan pihak ketiga dan bersifat panduan.',
    },
  ],

  sections: [
    {
      id: 'penerimaan',
      heading: 'Penerimaan ketentuan',
      body: [
        'Dengan mendaftar, masuk, atau menggunakan <strong>e-KAHMI</strong>, aplikasi keanggotaan Korps Alumni Himpunan Mahasiswa Islam yang dikelola Majelis Nasional KAHMI (“Kami”), Anda menyetujui Ketentuan Layanan ini serta <a href="/privacy/e-kahmi">Kebijakan Privasi</a> yang berlaku. Aplikasi dikembangkan oleh PT Lamacca Kreatif Solusi.',
        'Jika Anda tidak setuju, mohon tidak menggunakan Aplikasi.',
      ],
    },
    {
      id: 'layanan',
      heading: 'Tentang layanan',
      body: [
        'e-KAHMI memuat pendaftaran dan verifikasi keanggotaan, Kartu Tanda Anggota digital beserta kode QR-nya, daftar anggota, susunan kepengurusan, berita dan kegiatan KAHMI, serta fitur ibadah. Sebagian fitur dapat digunakan tanpa akun; daftar anggota dan kartu memerlukan akun.',
      ],
    },
    {
      id: 'akun',
      heading: 'Pendaftaran dan akun',
      list: [
        'Keanggotaan terbuka bagi alumni Himpunan Mahasiswa Islam sesuai ketentuan organisasi KAHMI.',
        'Isi pendaftaran dengan data yang benar, lengkap, dan milik Anda sendiri, termasuk foto diri yang jelas. Satu orang hanya boleh memiliki satu akun.',
        'Gunakan alamat surel yang Anda kuasai. Jaga kerahasiaan kata sandi dan perangkat Anda; aktivitas dari akun Anda dianggap dilakukan oleh Anda.',
      ],
    },
    {
      id: 'verifikasi',
      heading: 'Verifikasi dan Kartu Tanda Anggota',
      list: [
        'Pendaftaran Anda ditinjau oleh pengurus KAHMI yang berwenang. Pengurus dapat menerima atau menolaknya, dengan menyebutkan alasan penolakan.',
        'Pendaftaran yang ditolak dapat Anda perbaiki dan kirim kembali melalui Aplikasi.',
        'Nomor KTA diterbitkan oleh sistem setelah pendaftaran diterima, dan berlaku selama Anda menjadi anggota KAHMI.',
        'Data yang tercantum di kartu, termasuk foto diri, diubah oleh pengurus. Surel dan nomor telepon dapat Anda ubah sendiri.',
        'Kartu Tanda Anggota hanya boleh digunakan oleh pemiliknya dan tidak boleh dipalsukan, diubah, atau dipinjamkan.',
      ],
    },
    {
      id: 'data-anggota',
      heading: 'Data sesama anggota',
      body: [
        'Daftar anggota dan halaman kepengurusan menampilkan data sesama anggota untuk keperluan organisasi. Dengan menggunakannya, Anda setuju untuk tidak:',
      ],
      list: [
        'menyalin, mengumpulkan, atau mengekspor data anggota secara massal;',
        'menggunakan data anggota untuk pemasaran, penagihan, kampanye, atau tujuan lain di luar kegiatan KAHMI;',
        'menyebarkan data anggota kepada pihak lain tanpa izin pemiliknya.',
      ],
    },
    {
      id: 'ibadah',
      heading: 'Fitur ibadah',
      body: [
        'Jadwal salat, kalender Hijriah, arah kiblat, serta teks dan lantunan Al-Qur’an disediakan melalui layanan MyQuran. Kami berupaya menampilkannya dengan benar, tetapi tidak menjamin ketepatannya; arah kiblat bergantung pada sensor dan lokasi perangkat Anda. Gunakan sebagai panduan, dan rujuk otoritas keagamaan setempat bila ragu.',
      ],
    },
    {
      id: 'penggunaan',
      heading: 'Penggunaan yang dilarang',
      list: [
        'Mendaftar atas nama orang lain atau dengan data palsu.',
        'Mengganggu, memindai, atau berupaya membobol sistem, termasuk mengakses data di luar hak Anda.',
        'Merekayasa balik, membongkar, atau memperbanyak Aplikasi di luar yang diizinkan hukum.',
      ],
      note: 'Kami dapat menolak pendaftaran, membatasi, atau menonaktifkan akun yang melanggar Ketentuan ini.',
    },
    {
      id: 'kepemilikan',
      heading: 'Kekayaan intelektual',
      body: [
        'Nama dan lambang KAHMI milik Korps Alumni Himpunan Mahasiswa Islam. Berita dan materi kegiatan milik penerbitnya masing-masing. Aplikasi, kode sumber, dan desainnya milik PT Lamacca Kreatif Solusi atau pemberi lisensinya; Anda mendapat hak terbatas, tidak eksklusif, dan tidak dapat dialihkan untuk menggunakannya.',
      ],
    },
    {
      id: 'ketersediaan',
      heading: 'Ketersediaan layanan',
      body: [
        'Fitur dapat berubah, dibatasi, atau dihentikan untuk pemeliharaan, keamanan, atau kebijakan organisasi, dan layanan dapat terganggu oleh hal di luar kendali kami, termasuk gangguan layanan pihak ketiga.',
      ],
    },
    {
      id: 'tanggung-jawab',
      heading: 'Batas tanggung jawab',
      body: [
        'Aplikasi disediakan sebagaimana adanya. Sejauh diizinkan hukum, Kami dan PT Lamacca Kreatif Solusi tidak bertanggung jawab atas kerugian tidak langsung dari penggunaan Aplikasi, atau dari penyalahgunaan data anggota oleh pengguna lain yang melanggar Ketentuan ini.',
        'Tidak ada ketentuan di sini yang menghapus hak Anda berdasarkan Undang-Undang Pelindungan Konsumen, Undang-Undang Pelindungan Data Pribadi, atau peraturan lain yang tidak dapat dikesampingkan.',
      ],
    },
    {
      id: 'privasi',
      heading: 'Privasi dan penghapusan akun',
      body: [
        'Pemrosesan data pribadi Anda, termasuk cara menghapus akun, diatur dalam <a href="/privacy/e-kahmi">Kebijakan Privasi e-KAHMI</a>, yang merupakan bagian dari Ketentuan ini.',
      ],
    },
    {
      id: 'perubahan',
      heading: 'Perubahan ketentuan',
      body: [
        'Kami dapat memperbarui Ketentuan ini. Tanggal di bagian atas halaman selalu menunjukkan versi terkini, dan perubahan yang berdampak besar diberitahukan melalui Aplikasi sebelum berlaku.',
      ],
    },
    {
      id: 'hukum',
      heading: 'Hukum yang berlaku',
      body: [
        'Ketentuan ini tunduk pada hukum Republik Indonesia. Perselisihan diupayakan diselesaikan secara musyawarah; apabila tidak tercapai, melalui pengadilan yang berwenang di Indonesia.',
      ],
    },
    {
      id: 'kontak',
      heading: 'Hubungi kami',
      groups: contactGroups,
    },
  ],
};
