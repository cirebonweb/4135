# TEMP — Transisi arsitektur penyusunan Memori Banding

**Dokumen kerja sementara khusus GPT.** Dibuat 17 Desember 2026 WIB atas permintaan pengguna untuk menjaga kesinambungan antarsesi. Bukan dokumen perkara, bukan kebijakan permanen, bukan draf Memori Banding, dan bukan persetujuan implementasi arsitektur baru. Hapus file ini setelah transisi selesai, pedoman permanen sudah sinkron, dan hasil diperiksa. Selama aktif, perbarui status dan titik lanjut setiap kali ada keputusan atau commit material. Jangan menyimpan ulang seluruh percakapan.

## 0. Handoff aktif

- Peran: GPT Banding; koordinasi perubahan struktur repository dengan fungsi GPT Global/Dokumentasi sesuai mandat pengguna.
- Baca [README.md](README.md) dan [AGENTS.md](AGENTS.md) terbaru, lalu file ini. README masih menunjuk simulasi 10 lama karena arsitektur baru belum diterapkan. Jangan menganggap usulan di sini menggantikan pedoman permanen atau persetujuan substantif.
- **Titik lanjut:** tahap T3, bahas dan validasi pembagian fungsi serta nama file baru. Pengguna mengusulkan 10-Draft.md atau 10-Konsep.md dan rename 11-Banding.md; GPT merekomendasikan 10-Konsep.md. Pengguna meminta pencatatan sementara, belum secara eksplisit memerintahkan rename atau implementasi. Referensi utama telah diarahkan pengguna ke 07-Kesimpulan (lihat 1.4); lampiran lama hanya latar tambahan. Jangan mengulang diskusi metode. Fokus berikutnya pada keputusan penerapan 10-Konsep/11-Banding dan struktur konkret; bila pengguna mengizinkan, jalankan tahap berikutnya sesuai mandat.
- **Tahan revisi redaksi 10-Banding.md lama** sampai sistematika baru disepakati. Jangan mengulang audit/riset hukum yang selesai hanya karena perubahan struktur.
- Status banding dan tenggat tetap mengikuti [KF-009](Klarifikasi-Fakta.md#kf-009-status-terkini); penataan dokumen tidak boleh menghambat pemenuhan tenggat.

## 1. Latar dan diagnosis yang telah dibahas

Simulasi 10-Banding versi awal dinilai seperti pidato/curhat. Setelah perombakan penuh, redaksi masih terlalu defensif pada bagian tertentu; struktur, judul, pengelompokan dan urutan dalil belum memuaskan pengguna. Persoalan bukan sekadar pilihan kata, melainkan aliran hasil audit → strategi → konsep naskah → redaksi.

- Analogi yang dikehendaki pengguna: pola jawab-jinawab (gugatan → verzet/jawaban → replik → duplik) dan pola 07-Kesimpulan terhadap 02-Putusan-Verstek. Memori Banding menanggapi 08-Putusan-Verzet; Kontra Memori menanggapi Memori Banding. Ini analogi teknik argumentasi, bukan penyamaan kedudukan atau hukum acara; PTA juga memeriksa ulang pokok perkara sebagai judex facti.
- [04-Replik.md](04-Replik.md): referensi ketegasan dan teknik menanggapi dalil secara langsung.
- [07-Kesimpulan.md](07-Kesimpulan.md): referensi sistematika, judul singkat, penomoran berkelanjutan, rujukan halaman, konstruksi hukum, titik koma dan tujuan permohonan. Jangan salin inferensi lama yang telah dikoreksi audit.
- [08-Putusan-Verzet.md](08-Putusan-Verzet.md): objek tanggapan utama (termasuk uraian fakta persidangan sebelum bagian hukum, bukan hanya PH/AM); 02 menjadi relevan karena pertimbangannya diambil alih.
- Audit sekarang sudah memiliki 21 AUD dan kelompok A–E, indeks PH/AM memiliki seleksi, 09 mempunyai lima ARG dan sistematika strategis. Namun pemetaan ke struktur naskah belum eksplisit/cukup operasional. Contoh: AUD-002 (Kesimpulan Terlawan) masuk ARG-04 lalu terselip di bawah domisili, padahal keberatan pencatatan persidangan layak terlihat jelas.
- Pengguna menghendaki setiap temuan dikelompokkan, kemudian difilter dan disusun dalam konsep sebelum redaksi naskah. Hindari menjadikan audit, kerangka dan naskah saling menggantikan fungsi. Urutan penyajian tidak sama dengan bobot strategis.

### 1.1 Jejak konsep sebelum Putusan Verzet (telaah tambahan 17 Desember 2026)

Pengguna menjelaskan bahwa 07-Kesimpulan dirancang juga sebagai referensi struktur banding; sebelum putusan ia telah mengantisipasi kemungkinan cerai dan membuat simulasi Memori Banding, tetapi tidak melanjutkan dua pekerjaan paralel. Empat lampiran TXT lama dibaca dalam sesi diskusi; bukan rekaman perkara atau sumber hukum tervalidasi. Jangan mengunggah ulang lampiran mentah atau mengganti keputusan terbaru dengannya.

- `materi kesimpulan dan banding.txt` (baris 1–27, 59–86): kamus dasar hukum bersama untuk Kesimpulan dan Banding, dikelompokkan pemanggilan/prosedur, saksi, alat bukti dan perceraian. Secara fungsi mendahului Bank Hukum, bukan rujukan norma yang sudah tervalidasi.
- `materi banding.txt` (baris 4–27): ringkasan tiga pokok (pemanggilan, eksepsi, kesempatan pembuktian) dan petitum lama. Menunjukkan pengelompokan sebelum redaksi; tuntutan pemeriksaan ulang PA dan klaim prosedural kategoris telah digantikan strategi 09.
- `poin banding.txt` (baris 5–77): empat kelompok keberatan, norma, pertanyaan pembuktian dan prioritas; secara fungsi mirip seleksi awal/konsep. Sudah membedakan pemanggilan dari penanganan keberatan, kesempatan pembuktian dan penilaian saksi. Prioritas lama pada relaas bukan prioritas strategis terbaru.
- `gpt banding.txt` (baris 23–53, 55–164, 178–192): simulasi lengkap sebelum mengetahui putusan (placeholder nomor/tanggal/amar), pendahuluan, objek putusan, enam kelompok alasan A–F, kesimpulan dan petitum. Struktur dan cara mengidentifikasi persoalan berguna; redaksi masih banyak meminta hakim memeriksa, penomoran berulang per subbagian, dan petitum belum tegas menolak gugatan asal. Jangan menyalin redaksi atau petitum lama.
- [IS-03](Info-Sidang.md#is-03) 19 Oktober: catatan perubahan agenda, keberatan eksepsi dan penggunaan kesaksian Verstek; [IS-04](Info-Sidang.md#is-04) 26 Oktober: perbaikan bukti; [IS-05/06](Info-Sidang.md#is-05) 16 November: kesempatan saksi dan pembuktian; [IS-06](Info-Sidang.md#is-06) secara eksplisit mencatat keterangan pengguna bahwa kemungkinan cerai sudah diantisipasi saat menyusun DAB 14 November (QR/arsip digital bagi pemeriksaan PA maupun PTA). Ini keterangan tentang persiapan, bukan bukti hakim telah menentukan hasil.
- 07 tertanggal 23 November memadukan keberatan formil, kualifikasi pasal, kualitas saksi dan bantahan materiil serta permohonan membatalkan Verstek/menolak gugatan. Angka 12 merujuk Putusan Verstek halaman 10 dan posita gugatan angka 8. Rancangan banding lama dan struktur 07 menunjukkan kesinambungan pendekatan, tidak membuktikan urutan pembuatan empat TXT secara pasti.
- Dugaan pengguna dahulu bahwa hasil bisa berupa penerimaan/penolakan sebagian belum ditemukan eksplisit di Info-Sidang aktif ataupun dua snapshot yang diperiksa (9a28acb dan 3135e3a); tanggal awal dugaan belum terkonfirmasi. Tidak perlu menjadikannya fakta/temuan hukum. Amar aktual 1 menerima perlawanan secara formil, 2–4 merugikan pada pokok. Jangan menarik aturan umum tidak mungkin ada amar sebagian hanya karena satu pokok perceraian.
- Implikasi untuk T3–T5: jadikan 07 referensi sistematika utama, 04 referensi teknik respons dan 08 objek tanggapan. Kelompokkan konsep baru menjadi (i) keberatan lama yang telah diajukan dalam 03/05/07 dan perlakuannya dalam 08, (ii) temuan baru yang timbul dari 08 (mis. hlm. 41/PH-010, pengesampingan kolektif PL/T-15–37, inferensi ketidaksungguhan, amar tambahan), lalu satukan ke struktur tematik tanpa bab kronologi terpisah yang mengulang materi. 10-Konsep perlu memperlihatkan asal keberatan dan perubahan antara 07/08, halaman serta lokasi naskah, bukan sekadar label AUD diterima/ditolak. Pertahankan ARG dan petitum tervalidasi; jangan hidupkan kembali klaim lama bahwa kesaksian seragam otomatis satu saksi/de auditu, semua saksi wajib diulang, cacat prosedur otomatis membatalkan atau bukti surat otomatis mengalahkan saksi. Audit/HK terbaru mengendalikan.
- Kesimpulan diskusi: tahap penyusunan konsep sebenarnya sudah dikenal dalam kerja lama; kegagalan simulasi sekarang terutama pada jembatan dari konstruksi analitis ke struktur tanggapan siap dibaca hakim, bukan kebutuhan mengulang audit. T3 tetap aktif; arsitektur baru belum disetujui untuk implementasi.

### 1.2 Blueprint lama sebagai referensi bentuk konsep (17 Desember 2026)

Pengguna mengirim `Blueprint_Litigasi.md` dan meminta identifikasi pengelompokan yang paling mendekati pekerjaan kini. Pengguna tidak ingin meneruskan pembahasan kapan pertama menduga kejanggalan. Fokus pada metode penyusunan. Menurut ingatannya, bahan AI untuk Kesimpulan dapat diadaptasi ke versi Banding dengan menanggapi Judex Facti. Ini petunjuk kesinambungan konstruksi, bukan izin mengganti subjek secara mekanis atau menyalin dalil tanpa menguji 08.

Blueprint menyatakan diri sebagai peta makro Kesimpulan dan Memori Banding: enam ISU masing-masing berisi fokus, dasar hukum, kutipan/sinkronisasi lintas dokumen dan bukti, kesimpulan; pada beberapa isu ada penanda strategi dan rencana aksi. Ini referensi bentuk internal paling dekat untuk 10-Konsep. `poin banding.txt` melengkapi sebagai contoh prioritas/filtering; 07 tetap referensi utama bentuk naskah, 04 teknik respons, 08 objek tanggapan.

Pemetaan tematik historis (bukan keputusan seleksi): ISU 1 relaas → ARG-04; ISU 2 P-1/nazegelen → kontrol formal bukti dan relevansi P-1 (jangan memulihkan klaim cacat meterai kategoris; IS-03 belum pasti dokumen mana yang dilihat); ISU 3 kualitas saksi → ARG-02; ISU 4 kronologi pisah → ARG-01/02/03; ISU 5 huruf f/b → ARG-01/02 (bukan otomatis ultra petita); ISU 6 kesempatan menguji saksi → AUD-018/ARG-02, sesuai batas audit. Blueprint merencanakan ISU 5 disimpan untuk banding, tetapi 07 angka 12 nyatanya sudah membahas perbedaan pasal; 07/08 dan hasil audit terbaru mengendalikan, bukan rencana lama.

Untuk 10-Konsep, adaptasi pola Blueprint: kelompok isu → keputusan seleksi beserta alasan (dan bagian yang terpilih) → objek keberatan 08 dengan halaman/kutipan → posisi terdahulu 01–07 jika relevan → bukti → HK/ARG → kesimpulan hukum dan akibat amar → lokasi/urutan dalil 11. Tambahkan isu yang lahir dari putusan (AUD-002, 012/013, ARG-05, dll.) tanpa memaksakan menjadi enam isu lama. Rujuk saja data detail di Audit/09/HK, jangan menduplikasi penelitian. Contoh AUD-002 dapat berdiri sebagai rangkaian tanggapan hlm. 41 dan 48 dengan PL/T-2 serta jejak e-Court, bukan hanya sisipan domisili.

Gunakan bentuk 07 angka 12 untuk inspirasi transisi: 07 menguji perbedaan dasar f gugatan dan b Verstek, sedangkan 11 harus menanggapi pengambilalihan pertimbangan Verstek oleh Judex Facti dalam 08 hlm. 57/60 dan ketidakcukupan pembuktian unsur b/f. Bukan sekadar mengganti kata Pelawan menjadi Pembanding atau menambah Judex Facti. Pertahankan strategi tervalidasi 09. Lampiran lama tidak dipublikasikan ke repository; ringkasan metode dicatat di sini agar sesi baru tidak memerlukan file asli. T3 belum berubah menjadi persetujuan implementasi.

### 1.3 Filtering berorientasi petitum dan batas isu eksepsi (diskusi 17 Desember 2026)

Pengguna menegaskan bahwa keberatannya mengenai kepatutan penerimaan relaas, bukan kompetensi PA Sumber. Ia masih mempertimbangkan perihal eksepsi dan lebih condong memusatkan naskah pada temuan material dan pokok perkara daripada menyanggah klasifikasi eksepsi. Ini preferensi arah penyajian, bukan keputusan menghapus ARG-04. Selaras dengan 09 ARG-04 dan peta PH: PH-005/017/018 internal, PH-016/019 tidak digunakan, PH-020–023 pendukung dan PH-024 wajib. Jangan membuat bab sengketa kompetensi atau perdebatan istilah eksepsi mandiri; tanggapi substansi kepatutan panggilan dan akibatnya secara terarah. PH-010 tetap wajib. Bila diperlukan, penjelasan posisi mengenai eksepsi cukup singkat dan sesuai rekaman.

Filtering bukan sekadar semua temuan benar masuk naskah. Pengguna menghendaki seleksi kualitas menuju petitum: ilustrasi 50 temuan → 20 terpilih bukan kuota atau jumlah target. Bank Hukum dibuat untuk menguji kekuatan dan relevansi norma terhadap fakta dan akibat hukum, bukan menghitung banyaknya pasal. Usulan kriteria operatif: (1) objek keberatan dan bukti dapat ditelusuri, (2) dasar hukum tervalidasi sesuai konteks/waktu serta mendukung kesimpulan, (3) hubungan konkret dengan amar dan petitum, (4) nilai tambahan setelah menggabungkan temuan terkait dan menguji kontra, (5) proporsionalitas ruang naskah. Gunakan penilaian kualitatif, tidak memberi skor/peluang menang. Bedakan nilai hukum, peran strategis, keputusan masuk naskah dan urutan penyajian. Temuan yang tidak dipilih tetap di Audit; tidak otomatis salah. Temuan pendukung dapat digabung, klaim yang hanya sebagian terdukung dipersempit. Keputusan wajib pengguna dan seluruh sikap terhadap amar tetap terjaga. 09 sudah menilai bobot secara strategis; 10-Konsep memetakan seleksi operatif per unit materi, bukan menilai ulang semua hasil secara independen.

Agenda pematangan T3: dahulukan kesepakatan kriteria filtering (termasuk alasan masuk/keluar dan hubungan petitum), kemudian kelompokkan materi terpilih, tetapkan hierarki judul, aturan navigasi halaman, anatomi dalil dan kriteria siap ditulis. Alternatif pengelompokan terakhir: tematik per isu hukum dengan navigasi halaman 08/02 (preferensi GPT, belum keputusan pengguna), bukan meniru mekanis urutan putusan. Pengguna menghendaki fokus pembacaan PTA; dokumen harus terbaca berurutan maupun parsial. Rujukan halaman di dalil wajib sesuai sumber; opsi rujukan ringkas pada judul/pembuka kelompok masih perlu disepakati. T3 tetap diskusi, belum ada izin migrasi.

### 1.4 Penyederhanaan referensi — arahan pengguna terbaru (17 Desember 2026)

Pengguna menyatakan konsep dari 07-Kesimpulan.md tampaknya sudah cukup, tinggal disesuaikan dengan perbedaan fungsi Kesimpulan dan Memori Banding. Lampiran lama, termasuk Blueprint, adalah informasi tambahan tentang persiapan awal banding; bukan referensi operasional wajib. Arahan terbaru ini mengendalikan prioritas referensi pada bagian 1.1–1.3: tidak perlu mengembangkan metode baru dari lampiran atau kembali membahas sejarah dugaan pengguna.

Gunakan 07 sebagai referensi utama pengelompokan, sistematika dan karakter redaksi; adaptasikan kepada 08 sebagai objek keberatan, dengan seleksi/bobot 09 dan dasar hukum tervalidasi. 04 tetap referensi tambahan teknik tanggapan tegas. Jangan menyalin substansi lama atau memaksakan judul 07 secara utuh; jumlah dan susunan kelompok mengikuti materi terpilih. Nomor dalil berkelanjutan, titik koma sesuai konstruksi, judul ringkas, rujukan halaman putusan eksplisit, argumentasi afirmatif, dan arah petitum tetap. Tidak perlu memperpanjang diskusi desain abstrak: langkah berikutnya adalah konfirmasi penerapan arsitektur 10-Konsep/11-Banding dan penataan hasil filtering ke struktur konkret. Pengguna telah menyatakan cukup pada referensi/metode, tetapi belum memberi perintah eksplisit migrasi nama atau perubahan dokumen permanen. T3 tetap aktif untuk keputusan implementasi; jangan ulangi agenda diskusi referensi.

## 2. Usulan arsitektur (menunggu validasi pengguna)

| Dokumen | Fungsi tunggal/utama |
|---|---|
| 01–08 | Rekaman perkara; lindungi substansi. |
| Audit-Putusan-Verzet.md | Register seluruh temuan, klasifikasi, lokasi, fakta/bukti, dasar hukum, batas dan hasil pengujian awal. Tidak menghapus temuan yang tidak terpilih. |
| Bank-Hukum.md | Kaidah dan sumber hukum tervalidasi. Hukum/Validasi.md menyimpan proses validasi. |
| Indeks-Putusan-Verzet.md | Navigasi PH/AM, halaman, unit fakta persidangan, bukti dan rujukan silang. Peta seleksi yang sudah ada harus konsisten dengan keputusan operatif, bukan sumber keputusan independen yang bersaing. |
| 09-Kerangka.md | Penilaian bobot, seleksi strategis, konstruksi ARG, kontra material, dampak terhadap amar dan arah petitum. Pertahankan hasil tervalidasi. |
| 10-Konsep.md (usulan baru) | Hasil filtering operatif dari 09, penempatan, pengelompokan, judul dan urutan dalil; cetak biru langsung naskah. Bukan audit ulang, bukan keputusan strategi baru sepihak. |
| 11-Banding.md (usulan rename 10-Banding.md) | Redaksi advokasi yang mengikuti konsep 10; tetap simulasi/draf sampai disetujui. Catatan UJI terpisah dari materi hakim. |

Rekomendasi nama **Konsep** karena berisi rancangan isi dan urutan, belum redaksi utuh. Nama alternatif Draft belum ditolak atau dipilih resmi oleh pengguna. Jangan menciptakan dokumen permanen lain tanpa kebutuhan.

Relasi: Audit → 09 (nilai dan strategi) → 10 (hasil seleksi dan struktur) → 11 (redaksi). Bank Hukum dan Indeks mendukung lintas tahap. 10 mematerialkan hasil seleksi 09, tidak melakukan filtering strategis kedua yang bertentangan. Bila perlu mengubah seleksi material, kembalikan keputusan ke 09 dan validasi. ARG tetap kode strategi internal, bukan kewajiban menjadi judul bab.

### 2.1 Klasifikasi Audit yang diusulkan (belum final)

Usulan peta tematik: (A) fakta/administrasi persidangan; (B) pemanggilan; (C) alat bukti Terbanding; (D) alat bukti Pembanding; (E) beban pembuktian dan simpulan fakta; (F) penerapan hukum perceraian; (G) hadhanah/akses anak; (H) amar/lainnya. Satu kelompok utama per temuan, tautan lintas kelompok boleh. Pertahankan ID AUD-001–021, PH, AM, HK, PV, KF, anchor dan riwayat. Utamakan peta klasifikasi ringan di Audit; jangan memindahkan seluruh isi atau mengganti kelompok historis A–E yang dirujuk hasil Lapis 1 tanpa manfaat jelas. Tentukan klasifikasi final sebelum perubahan permanen.

### 2.2 Rancangan 10-Konsep.md

1. Register filtering mencakup seluruh 21 AUD, serta pemeriksaan seluruh AM dan unit material di luar PH. Untuk AUD multiisu, pisahkan bagian terpilih dari bagian internal bila perlu. Kolom minimum: ID, isu, halaman/anchor 08, keputusan/status, alasan singkat, ARG/HK/bukti relevan, penempatan bab/dalil atau alasan tidak masuk. Pastikan keputusan berasal dari 09/indeks yang sudah disetujui; tidak menggunakan skor/peluang menang.
2. Status usulan: Diterima, Diterima sebagian, Digabungkan (sebut induk/tujuan), Internal, Tidak digunakan. Diterima berarti masuk, tidak otomatis wajib bab mandiri. Bisa gunakan status seleksi PH/AM Wajib/Pendukung/Internal/Tidak digunakan yang sudah ada sebagai sumber dan jelaskan relasinya; jangan membuat konflik dua sistem. Contoh AUD-007 diterima/AUD-008 ditolak atau digabungkan yang muncul dalam diskusi hanyalah ilustrasi format, BUKAN keputusan seleksi. Verifikasi masing-masing menurut 09, indeks dan Audit.
3. Sistematika naskah: judul/subjudul singkat, penempatan utama per isu, tautan silang jika perlu, urutan dalil dengan bahan kutipan, halaman, alat bukti, norma dan kesimpulan yang akan diajukan. Tidak perlu menulis seluruh kalimat advokasi di 10.
4. Peta cakupan: setiap temuan terpilih punya penempatan; setiap dalil punya sumber; setiap ARG/AM yang wajib terwakili; isu internal tetap tercatat namun tidak masuk redaksi. Cegah duplikasi dan pengabaian kontra material. Catat perubahan struktur tanpa perubahan substansi.

### 2.3 Simulasi sistematika (belum disepakati)

I. PENDAHULUAN
II. KEBERATAN FORMIL
   A. Penyampaian Kesimpulan Terbanding (AUD-002; 08 hlm. 41, 48)
   B. Penilaian Alamat dan Tempat Tinggal (AUD-001/003/004)
   C. Keabsahan dan Kepatutan Panggilan (AUD-005/006)
III. KEBERATAN MATERIIL
   A. Penilaian Alat Bukti Terbanding (AUD-018)
   B. Penilaian Alat Bukti Pembanding (AUD-007–012)
   C. Beban Pembuktian dan Kesimpulan Hakim (AUD-013/018)
   D. Penerapan Hukum Perceraian (AUD-017; ARG-01/02)
IV. HADHANAH DAN AKSES ANAK (AUD-015/019, ARG-05; batas seleksi tetap)
V. KESIMPULAN
VI. PETITUM

Alternatif yang telah dibahas: judul utama mengikuti uraian fakta persidangan → pertimbangan hukum → amar, dengan subbagian tematik. Pilih yang paling jelas bagi PTA Bandung; tidak harus mengikuti seluruh urutan PH secara mekanis. Pertimbangkan bab khusus uraian fakta persidangan atau subbagian formil untuk AUD-002; keputusan final belum ada. ARG-01/02 tetap utama secara strategis sekalipun formil ditulis lebih dahulu.

### 2.4 Contoh konkret yang memicu transisi: AUD-002

Sumber: [08 hlm. 41](08-Putusan-Verzet.md#penyampaian-kesimpulan), [08 hlm. 48 PH-010](08-Putusan-Verzet.md#ph-010), [AUD-002](Audit-Putusan-Verzet.md#aud-002), [bukti e-Court](File-Bukti.md#ecourt-kesimpulan-2026-11-23), HK-005/017/018 dan norma prosedur elektronik yang telah diteliti pada AUD-002. Tidak perlu AUD baru.

Rancangan urutan:
- Kutip utuh pernyataan hlm. 41 bahwa Terlawan mengunggah kesimpulan tertulis bertanggal 23 November 2026 pada agenda hari itu.
- Konfrontasikan dengan catatan e-Court yang diperiksa: unggahan Pelawan 11.27, batas 13.00, catatan kendala kuasa Terlawan 17.31, tidak tampak entri unggahan Terlawan atau agenda susulan; pemeriksaan ulang dan E-Filing.pdf hlm. 3 konsisten. Waktu laporan kendala bukan bukti waktu percobaan unggah.
- Kutip PH-010 hlm. 48 yang menggunakan Kesimpulan Terlawan hlm. 6 untuk mengesampingkan PL/T-2. Jelaskan akibat dan hubungan dengan penilaian domisili. Uji ketimpangan pertimbangan terhadap keberatan material dalam Kesimpulan Pelawan tanpa mengklaim hakim tidak membacanya.
- Terapkan norma acara elektronik dan kewajiban alasan putusan sesuai hasil validasi AUD/HK. Tegaskan ketidaksesuaian pencatatan unggahan dan dasar penggunaan bantahan yang belum terjelaskan; mohon penilaian PL/T-2 berdasarkan isi dan persesuaian bukti. Jangan menyimpulkan dokumen fiktif atau pasti tidak pernah diterima.
- Catatan internal UJI-05: penerimaan resmi, BAS, penerusan, isi dokumen dan jalur lain belum terkonfirmasi. Bahkan penerimaan langsung jika kelak terbukti tidak membuktikan pernyataan unggahan pada tanggal tersebut. Jangan mengasumsikan jalur lain untuk membela putusan dalam dalil. Batas klaim faktual tetap dijaga.

## 3. Standar redaksi yang dikehendaki pengguna

- Naskah untuk PTA Bandung: pola tanggapan hukum terhadap putusan; bukan esai, pidato, curhat, laporan audit atau penjelasan untuk pengguna.
- Nomor dalil Arab berkelanjutan dari awal hingga akhir; judul singkat, Romawi dan abjad hanya seperlunya; titik koma sesuai konstruksi dalil (bukan syarat sah hukum acara). Hindari nesting berlebihan, penomoran reset per bagian dan judul argumentatif terlalu panjang.
- Rujuk nama putusan dan halaman fisik yang tepat dalam kalimat, mis. “Putusan Verstek halaman 10”; untuk dokumen lain sebut nama, angka dalil/halaman; kode PL/T sesuai putusan. Jangan mengandalkan hyperlink/ID internal untuk navigasi hakim.
- Pola: objek keberatan yang konkret → kutipan material tepat → fakta/bukti tandingan → norma → kesimpulan afirmatif → konsekuensi amar. Tidak perlu memaksakan formula pada setiap nomor jika rangkaian dalil berdekatan sudah lengkap.
- Gunakan “Judex Facti Tingkat Pertama” (judex facti, bukan factie); PTA pun judex facti. Terminologi hukum tepat dan proporsional. Tidak perlu mengulang istilah setiap kalimat.
- Ada bukti dan dasar hukum, perjuangkan dengan tegas. Jangan defensif, berulang kali memberi kemungkinan pembenaran hakim atau merendahkan argumentasi sendiri. Uji kontra material secara internal, jawab yang perlu secara afirmatif. Jangan mengubah batas fakta menjadi kepastian yang tidak didukung; tandai ketidakpastian material beserta alasan dan tindak lanjut di catatan internal. Tidak menjamin hasil.
- Selama simulasi, revisi total kembali diperbolehkan. Naskah resmi perlu telaah pengguna, pemeriksaan material, dan pemisahan catatan internal.

## 4. Keputusan substantif yang tetap mengikat

- [09 versi ff51116](https://github.com/cirebonweb/4135/blob/ff5111695c8c6a72b5f11786dac05e86ffff1df3/09-Kerangka.md) sudah divalidasi 17 Desember 2026. Pertahankan seluruh ARG-01–05 dan kontrol kontra, PH-010 wajib, tidak membuka ulang strategi tanpa alasan material dan validasi.
- Pertahankan amar 1; batalkan amar 2–4, adili sendiri, nyatakan perlawanan beralasan/Pelawan benar, batalkan Verstek, tolak gugatan cerai asal; biaya menurut hukum; koreksi amar 5 terbatas bagian bergantung perceraian, perjuangkan perintah akses dua anak sejauh dapat dipisahkan dan ada dasar mandiri. Jika dasar tidak ada, tegaskan hak anak dalam pertimbangan (bukan pengganti perintah yang dapat dilaksanakan).
- Tidak ada petitum cadangan khusus (pemeriksaan ulang, sela, pengabulan cerai, sengketa pengasuhan dll.); ex aequo et bono sesuai keputusan. Lihat [permohonan primer](09-Kerangka.md#permohonan-primer-tunggal).
- Uji b dan f secara materiil; cacat relaas tidak mandiri membuktikan gugatan cerai harus ditolak. Hasil audit/riset dan batas bukti tidak boleh dihapus demi gaya.

## 5. Tahapan transisi dan status aktual

Kode T adalah tahapan transisi sementara, bukan nomor tahap riset hukum atau nomor file.

| Tahap | Pekerjaan | Status / kriteria keluar |
|---|---|---|
| T1 | Identifikasi masalah redaksi dan pengujian simulasi lama | SELESAI — 10 direkonstruksi pada c826195; pengguna masih menilai defensif dan struktur belum pas. |
| T2 | Diskusi pola dokumen hukum, analogi jawab-jinawab, peran 04/07/08, diagnosis AUD/ARG dan usulan pemisahan konsep | SELESAI sebagai diskusi — hasil dicatat di file ini, bukan persetujuan penerapan. |
| T3 | Validasi arsitektur dan nama file 10/11 serta fungsi tiap dokumen | BELUM — TITIK LANJUT AKTIF. Minta/ambil keputusan pengguna atas usulan, tidak mengulang pembahasan yang sudah jelas. |
| T4 | Penataan klasifikasi temuan Audit dan pemetaan indeks | BELUM — setelah izin, utamakan peta ringan, pertahankan isi dan ID. Periksa seluruh 21 AUD, PH/AM dan uraian persidangan; jangan audit/riset ulang. |
| T5 | Rekonsiliasi hasil filtering strategis 09/indeks; susun 10-Konsep dengan register, peta cakupan, sistematika dan urutan dalil | BELUM — gunakan hasil tervalidasi, catat status per isu dan alasan; ajukan struktur untuk validasi pengguna sebelum menulis ulang naskah. |
| T6 | Migrasi nama dan sinkronisasi permanen | BELUM — setelah izin arsitektur, pindahkan/rename 10-Banding lama ke 11-Banding (jaga isi/riwayat), buat 10-Konsep pada tahap yang sesuai, sinkronkan README/AGENTS/CONTRIBUTING dan seluruh referensi aktif. T5/T6 dapat dikerjakan dalam urutan teknis yang aman, tetapi tidak menganggap konsep sudah disetujui. |
| T7 | Rekonstruksi 11-Banding mengikuti konsep 10 yang sudah disetujui | BELUM — redaksi afirmatif, navigasi halaman, penomoran berkelanjutan, catatan internal terpisah; verifikasi sumber dan keselarasan petitum. |
| T8 | Telaah akhir transisi dan serah terima | BELUM — pengguna menilai hasil; pastikan pedoman permanen dan tahap aktif dapat digunakan tanpa file TEMP. Hapus file ini dari main setelah transisi selesai dan diperiksa. Finalisasi Memori Banding merupakan tahap terpisah, bukan otomatis akibat penghapusan TEMP. |

Status SELESAI hanya untuk pekerjaan yang benar-benar terjadi. Perbarui tabel dan titik lanjut setelah setiap tahap; cantumkan keputusan pengguna, commit dan kendala yang nyata. Bila sesi putus di tengah tahap, tulis progres parsial dan pekerjaan berikutnya. Jangan mengklaim tahap selesai bila hanya usulan.

## 6. Baseline repository dan integritas

Snapshot dibaca pada 17 Desember 2026 sebelum pembuatan TEMP:
- README.md blob 29d6b439b03a813a7e15226fdca0f2ca352c8ed9; commit status simulasi d0772d4.
- AGENTS.md blob c71f4ddd00fa5c93d7fb969fb725c0d1a383de18.
- CONTRIBUTING.md blob 925eeb59310546a5a1ae9542282ad7f44ca11bcc.
- Audit-Putusan-Verzet.md blob 6c6097b7d86e904809166fcbbf1d29651e569069.
- 09-Kerangka.md blob eea2e5e70a0ae7850f061b85a32093d27db233d4.
- 10-Banding.md blob eadb18cd5734833ed99ff77a930acfbf3809cfc6; commit rekonstruksi [c826195](https://github.com/cirebonweb/4135/commit/c8261950722b79010a3bb19ad6e58547864a3762).
- Indeks-Putusan-Verzet.md blob c0151885a36691b0ca6f66819dbef7e84ebebb1d (pembacaan diskusi).

Baseline adalah kontrol, bukan izin menimpa perubahan terbaru. Periksa main/HEAD/blob sebelum menulis; jangan force push; cek referensi aktif, pertahankan tautan historis ke commit lama. Commit bertahap dan verifikasi publikasi. Jika migrasi memungkinkan satu commit atomik, utamakan agar tidak ada fase referensi rusak; jika tidak, lakukan penyalinan dan verifikasi sebelum penghapusan nama lama. Jangan menghapus 10 lama sebelum 11 terverifikasi. Pembuatan TEMP sendiri tidak mengubah dokumen lain.

## 7. Prompt lanjut (cukup ditempel di sesi baru)

Anda adalah GPT Banding Proyek 4135. Baca README.md, AGENTS.md dan TEMP-Transisi-Banding.md terbaru pada repository https://github.com/cirebonweb/4135. Lanjutkan dari titik lanjut dan status transisi yang tercatat, pertahankan keputusan substantif 09 yang sudah divalidasi, jangan mengulang pembahasan/audit/riset yang telah selesai. Bedakan usulan dari keputusan pengguna.
