# Rencana Restrukturisasi Dokumentasi — Sementara

**Status: pelaksanaan bertahap, tahap 7 verifikasi arsitektur selesai operasional; tahap 8 menunggu persetujuan, 17 Desember 2026 WIB.** Dokumen sementara GPT Global untuk mencatat kesepakatan, urutan perubahan dan progres. Bukan bacaan rutin GPT, bukan keputusan strategi banding, dan bukan prasyarat penyusunan Memori Banding. Hapus dari versi aktif setelah transisi selesai dan hasilnya diverifikasi; riwayat tetap di Git.

Basis sebelum restrukturisasi: [commit 4ad6ae3](https://github.com/cirebonweb/4135/tree/4ad6ae3fbee3b4b6ec8fd3a5cb1e9a0ded7fea51). Saat ini evaluasi independen EI-01–09 telah ditangani; lima ARG tetap berupa usulan kerangka yang menunggu validasi pengguna. Sasaran primer tanpa permohonan cadangan khusus tidak berubah. Pendaftaran/tenggat tetap diprioritaskan menurut [KF-009](Klarifikasi-Fakta.md#kf-009).

## 1. Arah yang disepakati

Tujuan: fokus GPT dan efektivitas penyusunan Memori Banding, bukan mengejar jumlah kata atau jumlah file. Satu informasi, satu sumber utama; manfaatkan hasil audit dan hukum yang sudah tersedia.

| Dokumen | Fungsi yang dituju |
|---|---|
| [README](README.md) dan [AGENTS](AGENTS.md) | Navigasi dan pedoman berpikir; tetap ringkas. |
| [08](08-Putusan-Verzet.md) | Rekaman putusan beranotasi: kode stabil, anchor dan bold selektif pada frasa material. |
| [Indeks Putusan Verzet](Indeks-Putusan-Verzet.md) | Peta PH/AM, rujukan sumber dan satu lokasi seleksi/prioritas penggunaan. |
| [AUD](Audit-Putusan-Verzet.md) | Hasil penelitian atas pertimbangan; tidak mengulang keputusan seleksi aktif. |
| [HK](Bank-Hukum.md) | Dasar hukum dan batas validasinya. |
| [09](09-Kerangka.md) | Pengelompokan argumentasi terpilih, konstruksi, akibat amar, sistematika dan permohonan. |
| 10-Banding.md | Produk akhir setelah validasi pengguna. |

Format usulan yang menjadi acuan: PH-001 dst. untuk unit pertimbangan hukum, AM-01 dst. untuk angka amar, anchor `#ph-001` / `#am-01`; kode mengikuti identitas pertimbangan, bukan tingkat prioritas. Nomor definitif ditentukan setelah pemetaan; pertahankan anchor lama. Satu pertimbangan yang melintasi halaman tetap satu unit. Anotasi diberi keterangan eksplisit bukan teks resmi; tidak mengubah kata, angka, tanggal, nama, typo, tanda baca atau ketidakkonsistenan sumber.

Prioritas di indeks: **Wajib** (harus disinggung), **Pendukung**, **Internal**, **Tidak digunakan**. Status penandaan/seleksi harus membedakan keputusan pengguna dari usulan GPT Banding dan belum tervalidasi; kekuatan hukum tidak identik dengan prioritas naskah. Wajib disinggung bukan kewajiban membuat ARG tersendiri.

Arahan konkret pengguna: frasa tentang bantahan Terlawan dalam Kesimpulan halaman 6 pada [08 hlm. 48, PL/T-2](08-Putusan-Verzet.md#pertimbangan-plt-2) wajib disinggung. Hubungkan [AUD-001](Audit-Putusan-Verzet.md#aud-001)/[AUD-002](Audit-Putusan-Verzet.md#aud-002), [KF-004](Klarifikasi-Fakta.md#kf-004), [bukti e-Court](File-Bukti.md#ecourt-kesimpulan-2026-11-23), HK-005/018 dan ARG-04. Bedakan ketidaksesuaian tertulis yang dapat diargumentasikan dari keberadaan/penerimaan/penerusan resmi Kesimpulan yang belum terverifikasi. Penempatan akhir dan formulasi tetap GPT Banding; jangan menuduh dokumen fiktif. Ini bukan persetujuan seluruh kerangka.

## 2. Tahapan dan progres

Status: **Selesai** = hasil telah diterapkan/terverifikasi; **Belum** = belum dilaksanakan; **Diskusi** = perlu keputusan sebelum perubahan substantif. Perbarui satu baris setelah satu kesatuan pekerjaan; tautkan commit bila ada. Jangan membuat register tambahan.

| Tahap | Pekerjaan dan hasil yang dituju | Status |
|---|---|---|
| 0a | Ringkas AGENTS menjadi 494 kata / empat bagian; selaraskan referensi ([bf0af67](https://github.com/cirebonweb/4135/commit/bf0af676f211bbb13ed94bf795a9fdb1fe39c024)). | Selesai |
| 0b | Ringkas README menjadi 231 kata; hilangkan navigasi administratif rutin ([4ad6ae3](https://github.com/cirebonweb/4135/commit/4ad6ae3fbee3b4b6ec8fd3a5cb1e9a0ded7fea51)). | Selesai |
| 0c | Buat satu catatan transisi sementara untuk hasil diskusi dan progres. | Selesai dengan publikasi dokumen ini |
| 1 | Pemetaan dan penetapan kode/anchor [PH-001–063 dan AM-01–06](Indeks-Putusan-Verzet.md#peta-pertimbangan-hukum-dan-amar); 65 halaman dan seluruh anchor lama dipertahankan. Kode pada baris pembuka agar rentang baris lama tetap berlaku; blob indeks disinkronkan. Uji penghapusan anotasi identik dengan versi sebelumnya. | Selesai dengan commit tahap 1 |
| 2 | Petakan PH/AM terhadap AUD, HK, ARG serta PV/KF terkait pada [peta pertimbangan](Indeks-Putusan-Verzet.md#peta-pertimbangan-hukum-dan-amar); 69 unit, 21 AUD, 25 HK pada tabel dan HK-016 lintas unit, lima ARG terhubung. Kaitan navigasi bukan seleksi. | Selesai dengan commit tahap 2 |
| 3 | Kolom Seleksi pada 69 PH/AM: 19 Wajib, 27 Pendukung, 15 Internal, 8 Tidak digunakan. [Batas seleksi](Indeks-Putusan-Verzet.md#batas-seleksi) mencatat PH-010 sesuai arahan pengguna, kontrol kondisional dan sikap seluruh amar. Usulan strategi tetap menunggu validasi. | Selesai dengan commit tahap 3 |
| 4 | Bold selektif pada 46 unit Wajib/Pendukung (81 rentang frasa); [08](08-Putusan-Verzet.md) tetap identik setelah markup tambahan dilepas. Seluruh 1.870 baris dan 209 anchor tetap, blob indeks sinkron. Tidak mengubah seleksi. | Selesai dengan commit tahap 4 |
| 5 | [09](09-Kerangka.md#inti-hasil) dikonsolidasikan dari 11516 menjadi 5217 kata (hitungan whitespace); lima ARG, bobot, batas, permohonan primer, hasil EI-01–09 dan anchor lama dipertahankan. Seleksi per PH/AM merujuk indeks, log evaluator/keputusan lama dirujuk melalui snapshot. PH-010 terintegrasi, validasi kerangka/AM-05 tetap terbuka. | Selesai dengan commit tahap 5 |
| 6 | Evaluasi kebutuhan, duplikasi dan penyederhanaan dokumen lainnya sesuai tabel bagian 3. Tidak ada penghapusan otomatis. | 6A AUD, 6B HK/Validasi, 6C indeks, 6D KF/IS/File Bukti diterapkan; berikutnya verifikasi tahap 7 |
| 7 | Verifikasi akhir: teks 08, kode/anchor, blob/rentang, cakupan AUD/HK/PV/KF/ARG, hasil evaluator, keputusan pengguna, status validasi, tautan dan pemeriksaan otomatis yang tersedia. Selaraskan README/AGENTS hanya bila perubahan material memerlukan. | Selesai operasional; hasil §10, CI commit akhir diperiksa setelah publikasi |
| 8 | Tutup transisi; hapus dokumen sementara dari versi aktif setelah persetujuan penyelesaian. | Belum |

Urutan disesuaikan atas diskusi pengguna: pemetaan rujukan → seleksi → bold, agar penandaan didasarkan pada penelitian dan hasil seleksi. Urutan dapat digabung dalam satu commit utuh bila perubahan sumber dan indeks saling bergantung; jangan membiarkan rentang aktif tidak cocok dengan blob. Fokus pada hasil, bukan pelaksanaan tahapan secara birokratis. Jangan menunda pekerjaan banding hanya karena optimasi dokumentasi belum selesai.

## 3. Agenda diskusi berikutnya (belum diputuskan)

| Dokumen/kelompok | Yang perlu dievaluasi |
|---|---|
| AUD | Konsolidasi pengulangan dan hasil lama; pertahankan semua analisis material, ID, sumber dan batas. Detail audit tidak dipindahkan seluruhnya ke indeks. |
| HK dan Hukum/Validasi | Bedakan kaidah operasional dari riwayat penelitian; hilangkan pengulangan aktif bila aman, tanpa mengurangi validasi dan sumber resmi. |
| Indeks Pembacaan Parsial | Uji apakah tetap dibutuhkan untuk akses AUD/HK/PV/KF atau sebagian fungsi dapat digabung; jangan menghapus sebelum ada navigasi pengganti yang efektif. |
| Indeks Duplikasi / arsip | Tidak diperlukan untuk bacaan rutin; tetap berguna untuk verifikasi kutipan 02/08. Evaluasi fungsi dan rujukan sebelum perubahan; jangan menghapus arsip sumber. |
| KF, Info-Sidang, File-Bukti | Uji tumpang tindih informasi dan kemungkinan pemusatan sumber, dengan menjaga pembedaan keterangan pengguna, bukti dan fakta terverifikasi. |
| CONTRIBUTING, script dan workflow | Evaluasi kesesuaian dengan struktur baru; bukan sasaran utama. Pertahankan fungsi yang masih diperlukan. |
| 01–07 dan sumber asli | Lindungi substansi rekaman; bukan sasaran penghapusan. |

Penghapusan/penggabungan dokumen aktif hanya setelah fungsi penggantinya jelas, isi material terjaga, rujukan diselaraskan dan pengguna menyetujui. Riwayat Git membantu keterlacakan, bukan pengganti akses sumber penting yang masih dipakai. Tidak membuat dokumen permanen baru tanpa kebutuhan nyata.

## 4. Batas pelaksanaan saat ini

Persetujuan awal adalah membuat catatan sementara; pengguna kemudian mengarahkan pelaksanaan tahap 1–5 sesuai urutan baru. Ini bukan izin mengubah seluruh repository sekaligus. Lanjutkan diskusi dan persetujuan perubahan material secara bertahap. GPT Global menjaga arsitektur informasi; GPT Banding tetap pemilik konstruksi dan usulan penempatan strategis. Jangan membuka ulang audit/riset/evaluasi selesai tanpa perkembangan material, jangan mengubah sasaran primer atau menulis 10 sebelum validasi kerangka. Tidak ada keputusan penghapusan dokumen substantif pada saat pencatatan ini.

<a id="konsep-tahap-6"></a>

## 5. Serah terima konsep tahap 6 — 17 Desember 2026 WIB

**Arahan pengguna:** seluruh dokumentasi kerja dioptimalkan untuk kebutuhan GPT; produk utama yang dibaca dan digunakan pengguna adalah `10-Banding.md`. Pengguna mendelegasikan pilihan teknis struktur, anchor, tautan, pembacaan parsial/bertahap dan pengelolaan konteks kepada GPT Global. Ukuran dokumen bukan masalah dengan sendirinya. Tidak ada target pengurangan kata/file. Fokus pada kualitas argumentasi dan efektivitas pembacaan, bukan kenyamanan membaca dokumen internal oleh manusia. Keputusan substantif dan validasi kerangka tetap melalui pengguna; tidak perlu meminta pengguna membaca seluruh dokumen internal.

**Konsep teknis pilihan GPT Global:** AI First — Argument Oriented — Selective Context — Source Integrity — Output Focused. Adaptasi cara pengguna menandai pertimbangan PDF, memetakan isu dan menyusun kerangka seperti [07-Kesimpulan.md](07-Kesimpulan.md), dengan penelusuran bukti dan hukum yang lebih eksplisit. Gunakan 07 sebagai contoh pengelompokan dan alur advokasi, bukan mengadopsi otomatis semua klaim atau urutan lamanya.

Alur GPT Banding pada tahap aktif:
1. Baca README dan AGENTS; pahami inti hasil, sasaran, sistematika dan status validasi 09.
2. Kerjakan berdasarkan ARG, bukan membaca seluruh repository berurutan. Gunakan rincian ARG di 09, peta PH/AM dan seleksi pada Indeks Putusan Verzet, lalu redaksi asli pertimbangan/amar pada 08.
3. Ambil AUD, HK, PV, KF, dokumen 01–07 dan sumber lain secara parsial sesuai kebutuhan ARG; perluas konteks jika ada hubungan lintas isu, kontra material, koreksi atau batas sumber. Anchor adalah identitas navigasi; pembacaan parsial aktual memakai rentang yang cocok dengan blob atau snapshot. Jangan menjadikan bold atau seleksi sebagai pengganti pembacaan konteks pertimbangan.
4. Integrasikan semua ARG dan periksa cakupan seluruh PH/AM yang material, termasuk kontra dan posisi yang dipertahankan, konsistensi fakta/hukum serta hubungan dengan permohonan. Gunakan hasil penelitian yang sudah teruji, bukan membuka kembali seluruh audit. Susun 10 hanya setelah validasi kerangka.

Contoh jalur: [PH-010](08-Putusan-Verzet.md#ph-010) (hlm. 48, highlight pengguna; pembacaan parsial baris 1085–1092 telah diuji pada blob `f267b2a41267eef63291869df89ec113f886c613`) → AUD-001/002 → HK-005/018, PV-2, KF-004 dan bukti e-Court → ARG-04 → 10. PH-010 wajib disinggung sesuai arahan sebelumnya; batas AUD-002 tetap berlaku.

### Konsep konsolidasi AUD (basis sebelum pelaksanaan)

Basis pemeriksaan: [AUD](Audit-Putusan-Verzet.md) blob `3cf5d8bfc2f9d59c43a5ace79200af4e314ce596`, 30.249 kata (whitespace), 982 baris menurut hasil pembacaan. Struktur: navigasi/register awal 2.456 kata; detail 21 temuan 17.330; peta konsistensi, penyelesaian dan proses 2.919; Lapis 1 7.544. Ini ukuran struktur, bukan ukuran redundansi yang telah terbukti.

- Pilih pendekatan integrasi dengan analisis lintas temuan: tetap satu file AUD dan seluruh ID AUD-001–021. Konsolidasikan pengujian tambahan, penilaian Formil/Materiil/Hukum dan hasil Lapis 1 individual ke temuan terkait. Pertahankan analisis gabungan yang unik pada kelompok A–E beserta hubungan lintas kelompok, sumber, atribusi penilai, perbedaan penilaian, kontra, kekuatan substantif, dampak potensial, batas dan status verifikasi.
- Gunakan struktur fleksibel per AUD: inti temuan; fakta/bukti dan rujukan PH/AM/PV/KF; analisis dan hasil pengujian dengan HK; kontra/batas; kesimpulan dan dampak. Satu lokasi utama per temuan, tanpa menduplikasi keputusan seleksi PH/AM atau strategi ARG dari indeks/09. Jangan melebur temuan berbeda hanya karena berhubungan.
- Ringkas navigasi/register dan catatan penyelesaian; pindahkan hasil substantif unik ke lokasi aktif yang tepat. Riwayat proses yang sudah tidak aktif cukup dirujuk ke snapshot Git tetap setelah dipastikan seluruh materi yang masih diperlukan tersedia aktif. Pertahankan anchor lama atau sediakan rujukan pengganti terverifikasi; khusus anchor Lapis 1 yang masih dirujuk, jaga akses ke hasil terkait. Jangan menghapus substansi penelitian, koreksi integritas atau sumber asli.
- Pertahankan Indeks Pembacaan Parsial selama berguna. Blob AUD aktif di atas berbeda dari blob AUD snapshot `fe753a9f5c335f21d14885270635a2723949aefe` pada indeks saat pemeriksaan. Rentang snapshot sah hanya untuk snapshot-nya; sinkronkan rentang/blob saat konsolidasi dan uji pembacaan parsial terhadap hasil terbaru.
- Keberhasilan: satu ARG memperoleh konteks material dengan penelusuran sesingkat mungkin tanpa kehilangan analisis, kontra dan batas. Tidak ada target kata tetap; perkiraan pengurangan sebelumnya hanya ilustrasi. Uji dengan jalur PH-010/ARG-04 serta isu lintas AUD seperti ARG-02/03.

**Titik lanjut jika percakapan terputus:** GPT Global melanjutkan tahap 6 dari konsep AUD ini, tanpa mengulang diskusi teknis yang sudah didelegasikan. Susun konsolidasi dan periksa preservasi substansi, rujukan/anchor dan indeks sebelum pelaksanaan; diskusikan keputusan material yang masih diperlukan. Setelah AUD, evaluasi dokumen lain sesuai §3. Pada saat pencatatan awal belum ada izin pelaksanaan; otorisasi tahap 6A diberikan kemudian (lihat §6). Tidak mengizinkan penghapusan/penggabungan dokumen substantif, perubahan strategi atau penulisan 10. Jangan menunda pekerjaan banding karena restrukturisasi.

## 6. Pelaksanaan tahap 6A — AUD

**Otorisasi pengguna:** “Laksanakan tahap 6 untuk AUD”. Metode GPT bebas ditentukan; ilustrasi cara kerja pengguna bukan metode wajib. Basis [commit cb3bf57](https://github.com/cirebonweb/4135/tree/cb3bf5730e8ce3f6f25f1b1bda68b4dbfb7981d5). Konsolidasi konservatif: 30.249 → 30.076 kata (whitespace), 1209 baris (termasuk baris akhir kosong). Semua 21 ID dan 35 anchor eksplisit dipertahankan. 63 sel register yang identik dengan detail tidak diulang; 21 sel tidak identik diperiksa: 20 dipertahankan dalam entri, satu parafrasa AUD-001 tidak diulang karena observasi induk sudah memuat substansi yang sama. 18 blok Lapis 1 individual dipindahkan utuh dengan atribusi sumber; analisis lintas temuan A–E, kontra dan batas tetap aktif. Tidak ada target pemendekan; redundansi analitis yang belum dapat dihapus secara aman dipertahankan. Snapshot awal tetap tersedia. Tidak ada perubahan penilaian hukum, seleksi PH/AM, 09, atau rekaman perkara.

Metadata penilai yang diulang dalam hasil pindahan dirujuk langsung ke anchor spesialis asal. Validator diperluas untuk rentang anchor spesialis Lapis 1; indeks parsial diregenerasi terhadap commit sumber sebelum publikasi satu kesatuan. Uji preservasi teks entri dan blok pindahan, keunikan anchor, rentang dan blob; status CI diperiksa setelah publikasi. Berikutnya evaluasi HK dan Hukum/Validasi; diskusikan perubahan material sebelum mengubahnya. Tidak menunda pendaftaran/penyelesaian banding.

## 7. Pelaksanaan tahap 6B — Bank Hukum dan Validasi

**Otorisasi pengguna:** laksanakan tahap 6B untuk Bank-Hukum.md dan Hukum/Validasi.md, verifikasi dan commit. Basis [commit 3ba5684](https://github.com/cirebonweb/4135/tree/3ba568493b89158d12fa6cc7714921346c5df913); CI tahap 6A selesai sukses. Bank Hukum tetap sumber operasional 26 HK (16 Siap pakai, 10 Terbatas); Validasi tetap bukti penelitian. Tidak ada penilaian/riset hukum baru, perubahan status/revisi HK, sasaran atau seleksi ARG. Seluruh ID HK dan anchor lama dipertahankan. Riwayat revisi pembuka diringkas, HK-026 r2/r3 dipindah utuh ke entri, peta kombinasi norma dipusatkan di Bank Hukum dengan rujukan balik dari Validasi. Anchor HK-019 pada Validasi diperbaiki agar HK-018 r4 tetap dalam rentang HK-018; setiap entri Validasi menunjuk revisi operasional dan lokasi kontrol tambahan, metadata pemeriksaan lama tetap sebagai riwayat. Arahan sasaran alternatif historis diselaraskan dengan mandat primer tunggal AGENTS/09; tidak meniadakan uji dasar hukum alternatif atau kontra. Log koordinasi lama yang redundan dirujuk ke snapshot, dengan catatan sumber unik, batas mandat dan pertanyaan material dipertahankan.

Ukuran (whitespace): Bank Hukum 14.733 → 14.988 kata; Validasi 27.929 → 26.763 kata. Efisiensi utama: pembacaan HK lengkap dan akses bukti per HK, bukan target pemendekan. Indeks parsial ditambah bagian VAL beserta rentang kontrol bersama/handoff; validator diperluas termasuk kontrol kesesuaian revisi Bank, indeks status dan rujukan VAL. Verifikasi struktur, preservasi entri Bank dan bukti Validasi, status, snapshot/blob, pembacaan aktual, serta publikasi tanpa force push. Tahap berikutnya evaluasi indeks dan dokumen pendukung sesuai §3; tidak menghambat banding.

## 8. Pelaksanaan tahap 6C — tiga indeks

**Otorisasi pengguna:** laksanakan tahap 6C untuk ketiga indeks, verifikasi dan commit. Basis [commit c0a27d8](https://github.com/cirebonweb/4135/tree/c0a27d86e2f78a0b3856dba4b6f9a7787800f864); CI tahap 6B sukses. Pertahankan tiga file dengan fungsi terpisah: Indeks Putusan Verzet untuk peta substantif PH/AM dan seleksi; Indeks Pembacaan Parsial untuk rentang teknis AUD/HK/VAL/PV/KF; Indeks Duplikasi untuk verifikasi historis, bukan bacaan rutin. Tambah navigasi balik lima ARG yang diturunkan dari tabel PH/AM, dengan anchor baris peta dan rentang baris indeks sendiri. Seluruh 69 baris PH/AM tetap identik setelah markup anchor dilepas; tidak mengubah seleksi, termasuk PH-010 dan sikap seluruh AM. Hapus duplikasi rentang/halaman 06 pada peta 37 PV/PL-T; gunakan bagian PV indeks parsial yang mencakup lembar lanjutan. Lokasi daftar/pertimbangan 08 tetap. Tambahkan snapshot dan enam identitas blob sumber/tujuan pada Indeks Duplikasi; seluruh 39 pemetaan dan arsip tetap. Perluas validator untuk unit, navigasi balik, pemetaan PV, serta keterlacakan baris deduplikasi; tidak memeriksa kembali substansi PDF. Dokumen perkara, 09, AUD, HK dan status validasi tidak diubah. Tahap berikutnya evaluasi KF, Info Sidang, File Bukti; tetap tidak menunda penyelesaian Memori Banding.

## 9. Pelaksanaan tahap 6D — dokumen pendukung

**Otorisasi pengguna:** laksanakan tahap 6D, integrasikan WA terbaru ke KF-009 verbatim, verifikasi dan commit. Tanggal pendaftaran belum diputuskan. Basis [commit 3135e3a](https://github.com/cirebonweb/4135/tree/3135e3a66bc15284b461f9eaba25f77a0930f821); CI tahap 6C sukses. Pertahankan tiga file sesuai atribusi: KF untuk klarifikasi pengguna, IS untuk kejadian, File Bukti untuk dokumentasi sumber; 06 untuk PV, AUD untuk analisis. KF-009 diawali status aktif dan WA verbatim (termasuk catatan tambahan pengguna); pengalaman Verzet 08.00–11.00 sebelum pukul 12 bukan batas resmi banding. Preferensi kondisional 23 jika siap/28 jika belum, bukan keputusan pendaftaran. Peringatan layanan mengenai pembayaran/registrasi dicatat; jam resmi/prosedur gangguan belum dijelaskan. Pemeriksaan visual tangkapan layar tenggat dipindah utuh ke File Bukti. KF-007 mendapat sub-anchor keterangan/audio/visual dan KF-011 status awal; jawaban verbatim dan batas tetap. IS-07 merujuk AUD-002 dan snapshot analisis; IS-08 merujuk KF-009 dan snapshot riwayat. IS-06 tidak berubah. File Bukti merapikan navigasi dan menambah anchor semantik sumber administratif. Seluruh ID/anchor lama tetap; tidak ada perubahan status pembuktian, sumber hukum, strategi atau dokumen 01–09. Ukuran (whitespace) KF 5530→6004, IS 2906→2754, File Bukti 2660→2865. Indeks parsial diperluas ke IS/File Bukti dan subbagian KF; validator dan snapshot disinkronkan. Berikutnya tahap 7, bukan penutupan tahap 8; tidak menunda banding.

## 10. Pelaksanaan tahap 7 — verifikasi akhir arsitektur

**Otorisasi pengguna:** verifikasi secara parsial/bertahap, perbaiki kendala teknis, commit; catatan simulasi sementara tidak perlu dipertahankan. Tahap 8 hanya dengan persetujuan pengguna. Basis [fe8459e8](https://github.com/cirebonweb/4135/tree/fe8459e8cc2f0f9884f68850cac8b3b3f8341a52). CI tahap 6D [run 50054540133](https://github.com/cirebonweb/4135/actions/runs/50054540133) sukses: 23 Markdown, 3.536 rujukan lokal, 140 entri/230 rentang indeks, 0 error/0 peringatan.

**Integritas:** dibandingkan dengan basis 4ad6ae3, seluruh 7 blob 01–07 tetap sama; 08 tetap 1.870 baris, 140 anchor awal dipertahankan dan 69 anchor PH/AM ditambah (209 total). Setelah penanda PH/AM dan bold dinormalisasi, seluruh baris sama kecuali tambahan catatan anotasi internal pada baris 5; bukan perubahan redaksi putusan. Seluruh 69 baris peta, 19 Wajib/27 Pendukung/15 Internal/8 Tidak digunakan dipertahankan. 21 AUD terpetakan, 25 HK pada peta dan HK-016 lintas isu pada 09/Bank, 26 HK/VAL tetap (16 siap pakai/10 terbatas), 37 PV, 11 KF, 8 IS; 39 pemetaan arsip dan 65 halaman teruji validator. Anchor eksplisit AUD, Bank, VAL, 09 lama tetap tersedia. Perbandingan perubahan 6A/6B membedakan register/peta, metadata dan riwayat yang direlokasi; tidak menyatakan validasi ulang independen seluruh penelitian atau autentikasi PDF/berkas resmi.

**Simulasi bertahap** (GPT Global meniru jalur kerja Banding pada snapshot; bukan sesi evaluator independen baru atau penyusunan 10). Akses parsial seluruh 21 entri AUD dan contoh PH, HK, VAL, PV, KF, File Bukti; penelusuran poros dan kontra:

| ARG | Hasil uji jalur dan batas integrasi |
|---|---|
| 01 | PH-033/038/049/052 → AUD-017 → HK-007/005/009 dan Verstek; b diuji dari fakta hakim sendiri, tidak cukup mandiri tanpa f; KF-011 tidak membuka pembuktian usaha. |
| 02 | PH-046–052 → AUD-013/018/017 → HK-001/003/008/026; beban awal terpisah dari bukti afirmatif, uji kesaksian/persangkaan dan kontra pisah lama/gagal damai; tidak mengulang seluruh audit atau menganggap ketiadaan saksi sebagai pengakuan. |
| 03 | PH-041/043–045/047/061 → AUD-007–012 → HK-019/009, sampel PV-15/34 dan KF-007/011; nilai fungsi 12 bukti nonnafkah, bukan klaim seluruh nafkah terbukti atau pertemuan Beti di Batang. Hasil terintegrasi ke ARG-02. |
| 04 | PH-010/020/023/024 → AUD-001–006 → HK-005/010–012/015/018, VAL-018, PV-2/10, KF-004/010 dan sumber e-Court; PH-010 wajib, perbedaan tertulis bukan bukti dokumen fiktif; pengetahuan jadwal berbeda dari kepatutan, akibat formil tidak mandiri untuk menolak cerai. |
| 05 | PH-054/057/060, AM-05 → AUD-015/019 → HK-022/023/016, KF-008; pertahankan hak anak dan kontrol identitas/dokumen, risiko hilangnya instrumen akses khusus tetap perlu validasi. |

Integrasi kontrol AUD-014/016/020/021, seluruh AM (termasuk 01/06 tanpa ARG), HK-016/017 dan KF-009 status terkini: tidak mengubah data sumber, membuka riset biaya, menunggu seluruh BAS atau menyatakan banding telah terdaftar. EI-01–09 dan keputusan primer tunggal tetap pada 09. Kerangka/AM-05 belum disetujui; 10 belum diizinkan. Sumber administratif tidak mengubah hukum atau strategi. Simulasi menunjukkan jalur tersedia dengan batas sumber, bukan ukuran empiris kemampuan GPT dalam sesi baru atau jaminan hasil banding.

**Perbaikan teknis:** navigasi README langsung ke ARG dan status terkini KF-009; AGENTS menjelaskan poros 09 → peta → sumber material; instruksi indeks menegaskan rujukan amar bersama bukan bacaan wajib per ARG dan PH-027/028/039 serta AM-01/06 tanpa ARG tetap tercakup sesuai seleksi. Peta 69 baris, rentang, blob, seleksi dan strategi tidak berubah; tidak membuat dokumen simulasi permanen atau mengubah 01–09/AUD/HK/KF. CONTRIBUTING dan workflow masih sesuai fungsi, tidak perlu perubahan. Setelah verifikasi dan publikasi, lanjut validasi kerangka oleh pengguna; penutupan tahap 8 terpisah dan hanya atas persetujuan. Jangan menunda pekerjaan Banding demi transisi.
