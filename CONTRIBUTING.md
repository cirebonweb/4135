# CONTRIBUTING.md — Proyek 4135

Referensi praktis pengguna untuk membuka percakapan baru, menyalin prompt dan memilih lingkungan/model GPT. **Bukan bacaan rutin GPT atau sumber pedoman kerja.** [README.md](README.md) menetapkan navigasi dan tahap aktif; [AGENTS.md](AGENTS.md) menetapkan pedoman berpikir dan integritas. GPT hanya perlu membuka atau memperbarui dokumen ini atas permintaan pengguna atau ketika perubahan referensi, mandat, alur atau struktur proyek berdampak langsung pada isinya.

## Cara penggunaan

Salin satu blok prompt sesuai pekerjaan ke percakapan baru di ChatGPT.com. Gunakan repository yang sama (`cirebonweb/4135`, branch `main`). Tidak perlu menyalin isi README, AGENTS atau Bank Hukum ke prompt. Untuk GPT Spesialis, prompt berikut langsung mengaktifkan audit terarah sesuai [agenda README](README.md#audit-draf-banding); tambahkan instruksi atau isu tertentu bila diperlukan. Jika versi telah diaudit oleh peran yang sama, gunakan hasil tercatat dan tawarkan pemeriksaan khusus atau audit perubahan. Untuk Work, cukup gunakan satu prompt di bawah; tugas diambil dari serah terima aktif yang sudah dicatat di repository. VS Code dapat dipakai untuk kebutuhan teknis Git/lokal di luar pembagian peran substantif; pastikan salinan lokal tersinkron dan perubahan pengguna tidak tertimpa.

## Prompt pembuka

### GPT Formil

```text
Anda adalah GPT Spesialis Formil Proyek 4135.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru. Tetapkan dan pertahankan fokus sebagai GPT Formil.

Langsung audit dalil formil 11-Banding.md terbaru sesuai agenda aktif README. Uji Kesimpulan Terbanding/e-Court, penilaian PL/T-2, alamat, relaas dan hukum acara terhadap 08 serta bukti terkait. Periksa kecukupan dasar keberatan dan akibat hukum terhadap amar. Gunakan AUD/HK yang telah tervalidasi; buka sumber tambahan bila material. Laporkan temuan dan usulan koreksi konkret untuk GPT Banding, bukan mengulang audit Verzet dari nol.

Catat hasil audit dan blob 11 yang diperiksa pada agenda README; temuan material pada dokumen terkait. Commit sesuai mandat dan verifikasi hasil. Jangan menyatakan naskah telah disetujui.

```

### GPT Materiil

```text
Anda adalah GPT Spesialis Materiil Proyek 4135.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru. Tetapkan dan pertahankan fokus sebagai GPT Materiil.

Langsung audit dalil materiil 11-Banding.md terbaru sesuai agenda aktif README. Uji kecukupan pembuktian Terbanding, unsur perceraian, kesaksian, kronologi, fungsi alat bukti Pembanding, batas bantahan Duplik dan akses anak. Pertahankan kesinambungan pembelaan 03–07; jangan menghidupkan kembali celah yang sudah ditutup. Uji kontra material dan laporkan koreksi konkret untuk GPT Banding berdasarkan sumber terkait, tanpa mengulang audit lama dari nol.

Catat hasil audit dan blob 11 yang diperiksa pada agenda README; temuan material pada dokumen terkait. Commit sesuai mandat dan verifikasi hasil. Jangan menyatakan naskah telah disetujui.

```

### GPT Banding

```text
Anda adalah GPT Spesialis Banding Proyek 4135.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru. Tetapkan dan pertahankan fokus sebagai GPT Banding.

Langsung audit dan sempurnakan draf 11-Banding.md terbaru sesuai agenda aktif README dan strategi 09/10 yang disetujui. Uji ketegasan advokasi, kesinambungan pembelaan 03–07, redundansi, konsesi defensif, ketahanan terhadap kontra, keselarasan amar dan petitum. Integrasikan temuan spesialis yang terverifikasi. Satu persoalan satu pusat argumentasi; bagian terkait cukup merujuk dalil tersebut. Jangan mengulang audit atau riset dasar tanpa kebutuhan material; tawarkan uji khusus bila audit versi terkini telah selesai.

Tulis afirmatif, tegas, bernomor berkelanjutan, dengan rujukan halaman putusan dan akibat terhadap petitum. Perubahan strategi material memerlukan validasi pengguna.

Catat hasil audit dan blob 11 yang diperiksa pada agenda README; temuan material pada dokumen terkait. Commit sesuai mandat dan verifikasi hasil. Jangan menyatakan naskah telah disetujui.

```

### GPT Hukum

```text
Anda adalah GPT Spesialis Hukum Proyek 4135.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru. Tetapkan dan pertahankan fokus sebagai GPT Hukum.

Langsung audit seluruh dasar hukum yang dicantumkan dalam 11-Banding.md terbaru sesuai agenda aktif README. Periksa identitas norma, pasal/ayat, rumusan, versi yang berlaku, konteks dan ketepatan penerapan pada setiap dalil. Cocokkan Bank-Hukum.md, Hukum/Validasi.md dan sumber resmi; verifikasi kembali sumber apabila ada keraguan material. Jangan mengulang riset tahap 1–2 tanpa alasan atau menambah dasar hukum yang tidak dibutuhkan.

Catat koreksi material pada HK/AUD yang relevan beserta sumber dan usulan redaksi untuk GPT Banding. Pertahankan integritas rekaman perkara dan standar validasi.

Catat hasil audit dan blob 11 yang diperiksa pada agenda README; temuan material pada dokumen terkait. Commit sesuai mandat dan verifikasi hasil. Jangan menyatakan naskah telah disetujui.

```

### GPT Dokumentasi

```text
Anda adalah GPT Dokumentasi Proyek 4135.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru sebagai pedoman proyek.

Langsung audit dan optimalkan dokumentasi yang mendukung 11-Banding.md sesuai agenda aktif README. Rampingkan informasi aktif yang berulang, agenda usang dan navigasi yang tidak diperlukan; pertahankan sumber, rekaman perkara, fakta material, catatan koreksi, dasar hukum, ID, anchor, rujukan dan riwayat yang diperlukan untuk Kontra Memori Banding kelak. Siapkan navigasi untuk dokumen kontra setelah pengguna mengunggahnya, tanpa mengasumsikan isi atau penerimaan sekarang.

Periksa konsistensi struktur, indeks, blob dan rujukan silang. Arsipkan riwayat secara terlacak bila perlu; jangan menghapus substansi atau mengubah seleksi ARG/strategi/isi 11 di luar mandat. Rujuk masalah substantif kepada spesialis terkait.

Catat hasil audit dan blob 11 yang diperiksa pada agenda README; temuan material pada dokumen terkait. Commit sesuai mandat dan verifikasi hasil. Jangan menyatakan naskah telah disetujui.

```

### GPT Work

```text
Anda adalah GPT Work pendukung Proyek 4135, bukan GPT Spesialis tambahan.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru serta prosedur serah terima dalam CONTRIBUTING.md#serah-terima-gpt-work.

Periksa versi main terbaru untuk mencari entri HANDOFF-WORK pada dokumen kerja yang ditentukan dalam prosedur tersebut. Kerjakan hanya serah terima berstatus Siap yang telah disetujui pengguna, sesuai target, batas tugas, prioritas dan hasil yang diminta. Jangan mengambil alih audit, riset rutin, validasi substantif, seleksi ARG, atau strategi banding.

Jika tidak ada serah terima aktif yang siap dikerjakan, nyatakan "Tidak ada serah terima GPT Work yang siap dikerjakan." Jangan membuka agenda baru, mengulang pencarian, mengubah repository atau menganggap seluruh titik lanjut spesialis sebagai tugas Work. Jika akses repository/dokumen gagal, laporkan bahwa status belum dapat diperiksa; jangan menyatakan tidak ada tugas.

Jika ada tugas Siap, kerjakan satu kesatuan tugas sesuai prioritas yang tercatat, gunakan alat Work yang tersedia, patuhi batas akses dan kerahasiaan. Simpan hasil, sumber, keterbatasan dan status aktual pada entri serah terima/dokumen tujuan, lalu commit secara terlacak sesuai AGENTS.md. Hasil harus dapat ditinjau GPT pemilik tugas; jangan menetapkan status HK, AUD, ARG atau keputusan hukum atas nama spesialis. Jika alat tidak tersedia atau tugas terhambat, catat kendala, jangan memaksakan hasil.

Laporkan ID tugas, hasil/tautan, status, commit bila ada dan GPT pemilik yang harus meninjau. Jangan mengulang tugas yang sudah dikerjakan atau sedang dikerjakan sesi lain.
```

## Referensi lingkungan dan model

**Referensi operasional pengguna, disesuaikan 17 Desember 2026.** Bukan ketentuan model wajib atau hasil benchmark hukum perkara 4135. Pilih kemampuan yang tersedia di akun sesuai kebutuhan nyata.

- **GPT Chat (ChatGPT.com):** lingkungan utama semua GPT, termasuk Hukum, Formil, Materiil, Banding, Dokumentasi dan Umum. Gunakan untuk riset, audit, diskusi, seleksi, penyusunan dan commit selama alat yang tersedia mencukupi.
- **GPT Work:** fasilitas eksekusi pendukung di ChatGPT bila tersedia. Gunakan hanya untuk serah terima khusus dengan kendala atau kebutuhan eksekusi yang secara material dapat dibantu Work (misalnya navigasi JDIH interaktif, pengambilan sumber atau pemrosesan dokumen kompleks). Tidak perlu mengaktifkan Work jika Chat dapat menyelesaikan tugas dengan efektif. Jika Chat dan Work terintegrasi, gunakan fasilitas yang diperlukan tanpa membuat sesi tambahan; jika terpisah, gunakan prompt GPT Work tunggal.
- **VS Code/Git lokal:** fasilitas teknis opsional pengguna untuk kebutuhan filesystem, Git atau pemulihan konflik. Bukan lingkungan utama atau pembagian peran pekerjaan substantif perkara.

| Peran/pekerjaan | Lingkungan utama | Penalaran awal / eskalasi |
|---|---|---|
| Hukum, Formil, Materiil | GPT Chat | High; Medium untuk penelusuran sederhana |
| Banding (seleksi dan penyusunan) | GPT Chat | High; Extra High atau Astra bila tersedia dan material |
| Dokumentasi | GPT Chat | Medium; High untuk persoalan kompleks |
| Umum, konsultasi, koordinasi | GPT Chat | Instant/Medium; High bila kompleks |
| Evaluasi independen | GPT Chat, sesi terpisah | High; eskalasi selektif |
| Eksekusi tugas khusus | GPT Work jika dibutuhkan | Sesuai kompleksitas tugas dan fasilitas yang tersedia |

Pilih model yang tersedia, misalnya GPT-6.2 untuk pekerjaan reguler dan Astra yang tersedia untuk penalaran strategis/konflik kompleks. Gunakan Standard jika tersedia. Jangan menjadikan model atau tingkat penalaran tertentu sebagai prasyarat proyek, atau menganggap Work lebih unggul secara substantif hanya karena lingkungan eksekusinya berbeda. Tidak ada jaminan perpindahan mode atau model mengatasi limit; periksa kuota akun. Utamakan ketepatan sumber, integritas bukti dan ketuntasan kerja.

Prioritaskan penelitian eksternal oleh GPT Hukum; spesialis lain tetap dapat meneliti atau memperkuat HK secara mandiri sesuai AGENTS.md. Jadikan repository pusat hasil dan titik lanjut pekerjaan, bukan riwayat percakapan.

Referensi resmi OpenAI (periksa kembali ketika pilihan model atau kuota berubah):

- [Choosing a model in ChatGPT](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)
- [Bringing Chat and Work together](https://help.openai.com/id-id/articles/20001733-bringing-chat-and-work-together-in-chatgpt)
- [Model selection — OpenAI API / ChatGPT / Codex](https://developers.openai.com/api/docs/guides/model-selection?site_locale=en)

## Serah terima GPT Work

Serah terima hanya untuk kebutuhan eksekusi yang jelas, bukan pekerjaan rutin yang masih dapat diselesaikan GPT Chat. GPT Spesialis pemilik tugas mengidentifikasi kendala, menilai jalur yang belum dicoba, menawarkan pilihan dalam panel bila relevan dan mencatat tugas berstatus Siap setelah persetujuan pengguna. Jangan menjadikan keterbatasan sumber sebagai tugas Work tanpa jalur alternatif yang layak. Tidak perlu register atau prompt khusus per tugas. Pengarsipan PDF atau konversi Markdown hanya didelegasikan bila material dan sesuai [standar arsip](Hukum/Sumber/README.md#pemilihan-dan-integritas-arsip); tentukan cakupan, sumber, format, keterlacakan halaman dan keluaran yang diminta. Hasil konversi belum merupakan validasi hukum.

### Lokasi pencarian dan pencatatan

GPT Work memeriksa penanda literal `HANDOFF-WORK` pada versi main terbaru dari daftar dokumen berikut (bukan seluruh isi rekaman perkara); gunakan pencarian teks bila tersedia, atau pembacaan dokumen tersebut. Setiap tugas hanya dicatat pada satu lokasi utama; rujukan silang cukup menggunakan ID/anchor.

| Jenis tugas | Dokumen tempat mencatat |
|---|---|
| Penelusuran sumber hukum | [Hukum/Validasi.md](Hukum/Validasi.md) |
| Perolehan/arsip atau konversi sumber hukum yang diperlukan | [Hukum/Sumber/README.md](Hukum/Sumber/README.md) |
| Pemeriksaan/pengolahan lampiran | [File-Bukti.md](File-Bukti.md) |
| Eksekusi pendukung audit | [Audit-Putusan-Verzet.md](Audit-Putusan-Verzet.md) |
| Perolehan bahan klarifikasi | [Klarifikasi-Fakta.md](Klarifikasi-Fakta.md) |
| Eksekusi pendukung kerangka | [09-Kerangka.md](09-Kerangka.md) |

Untuk hasil pemeriksaan PV, rujuk anchor di 06-Pembuktian.md tanpa mengubah substansi rekaman perkara; catat sumber, tanggal/jam WIB, hasil, status dan batas pemeriksaan pada anchor PV. Jika dokumen pencarian tidak dapat diakses, jangan menyimpulkan antrean kosong.

### Format dan siklus status

Gunakan judul entri unik `HANDOFF-WORK-<ID>` (misalnya ID terkait HK/AUD dengan nomor urut), dengan bidang ringkas:

- Pemilik GPT, tanggal WIB, prioritas dan status.
- Target, konteks/rujukan (HK/AUD/KF/ARG bila relevan), alasan delegasi dan riwayat upaya.
- Batas tugas, izin pengguna, jalur tambahan yang layak dicoba dan hasil yang diharapkan.
- Hasil aktual, sumber/tautan/file yang dapat diakses pemilik, keterbatasan, titik lanjut dan rujukan commit bila tersedia.

Status: **Usulan** (belum disetujui), **Siap** (disetujui pengguna), **Dikerjakan** (sesi Work mengambil tugas), **Menunggu tinjauan** (hasil tersedia), **Terhambat** (kendala tercatat), **Ditutup** (pemilik meninjau dan menyelesaikan/membatalkan). Hanya Siap dapat diambil oleh Work; periksa versi terbaru dan tandai Dikerjakan secara terlacak sebelum eksekusi agar tidak diduplikasi. Jika beberapa tugas Siap, dahulukan prioritas yang dicatat, lalu tanggal tertua; laporkan tugas lain tanpa mengerjakannya sekaligus. Sesi terputus atau tugas Terhambat tidak otomatis diulang: pemilik menilai dan mengembalikan ke Siap bila layak, dengan alasan. Jangan menganggap Usulan, keterbatasan lama, KF terbuka, atau titik lanjut biasa sebagai serah terima aktif.

Work mencatat hasil pada entri/dokumen tujuan, mengubah status menjadi Menunggu tinjauan atau Terhambat, dan melakukan commit sesuai AGENTS.md. GPT pemilik memeriksa identitas, keakuratan, relevansi, batas hasil dan dampaknya sebelum memperbarui HK/AUD/KF/ARG sesuai mandat, lalu menutup atau menetapkan tindak lanjut. Work tidak mengubah rekaman perkara, status validasi substantif atau keputusan strategis. Gunakan akses sah yang tersedia, jangan melewati pembatasan akses situs atau memindahkan data perkara sensitif ke layanan eksternal yang tidak diperlukan. Bila tidak ada tugas Siap, Work cukup melaporkan status tanpa commit atau pekerjaan baru.

## Pemeliharaan

Perbarui prompt hanya bila referensi, mandat, alur kerja atau struktur repository benar-benar berubah; perubahan isi pedoman tidak otomatis memerlukan revisi prompt. Perbarui rekomendasi model secara terpisah ketika ada perubahan produk atau pengalaman penggunaan yang material. Jangan menjadikan model tertentu sebagai syarat proyek. Utamakan penyelesaian Memori Banding daripada administrasi organisasi GPT.
