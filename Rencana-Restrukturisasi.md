# Rencana Restrukturisasi Dokumentasi — Sementara

**Status: pelaksanaan bertahap, tahap 5 konsolidasi kerangka selesai, 17 Desember 2026 WIB.** Dokumen sementara GPT Global untuk mencatat kesepakatan, urutan perubahan dan progres. Bukan bacaan rutin GPT, bukan keputusan strategi banding, dan bukan prasyarat penyusunan Memori Banding. Hapus dari versi aktif setelah transisi selesai dan hasilnya diverifikasi; riwayat tetap di Git.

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
| 6 | Evaluasi kebutuhan, duplikasi dan penyederhanaan dokumen lainnya sesuai tabel bagian 3. Tidak ada penghapusan otomatis. | Diskusi |
| 7 | Verifikasi akhir: teks 08, kode/anchor, blob/rentang, cakupan AUD/HK/PV/KF/ARG, hasil evaluator, keputusan pengguna, status validasi, tautan dan pemeriksaan otomatis yang tersedia. Selaraskan README/AGENTS hanya bila perubahan material memerlukan. | Belum |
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
