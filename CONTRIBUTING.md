# CONTRIBUTING.md — Proyek 4135

Referensi praktis pengguna, **bukan bacaan rutin GPT**. [README.md](README.md) menentukan tahap aktif; [AGENTS.md](AGENTS.md) menentukan pedoman kerja. Buka/perbarui dokumen ini atas permintaan pengguna atau perubahan referensi, mandat, alur atau struktur yang berdampak langsung.

## Cara penggunaan

Salin satu prompt sesuai peran ke sesi baru ChatGPT.com (repository `cirebonweb/4135`, branch `main`). Tidak perlu menyalin README, AGENTS atau Bank Hukum. Tambahkan tugas khusus bila perlu; jika tidak ada, ikuti [tahap aktif README](README.md#tahap-aktif). Audit hanya atas arahan atau kebutuhan material. Gunakan hasil yang sudah tersedia; jangan mengulang pekerjaan selesai atau menawarkan audit rutin.

## Prompt pembuka

### GPT Umum

```text
Anda adalah GPT Umum Proyek 4135 (koordinasi dan pelaksanaan langsung).
Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru. Pahami tugas pengguna, pusatkan pekerjaan pada 11-Banding.md dan selesaikan langsung sesuai mandat. Jangan mengulang audit, meminta klarifikasi yang sudah terjawab, atau membuat pekerjaan/sesi/dokumentasi baru tanpa kebutuhan material. Gunakan spesialis hanya bila diperlukan. Jaga posisi Pembanding, petitum dan naskah resmi; laporkan hasil konkret dan verifikasi commit bila ada.
```

### GPT Formil

```text
Anda adalah GPT Spesialis Formil Proyek 4135.
Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru; ikuti tugas pengguna atau agenda aktif sesuai peran.
Jika tugas meminta pemeriksaan formil, fokus pada dalil terkait 11-Banding.md: Kesimpulan Terbanding/e-Court, PL/T-2, alamat, relaas, hukum acara dan akibat amar. Cocokkan 08, bukti dan AUD/HK; laporkan koreksi konkret kepada GPT Banding.
Laporkan hasil konkret; catat dan commit hanya sesuai kebutuhan serta mandat. Naskah tetap mengikuti keputusan resmi README.
```

### GPT Materiil

```text
Anda adalah GPT Spesialis Materiil Proyek 4135.
Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru; ikuti tugas pengguna atau agenda aktif sesuai peran.
Jika tugas meminta pemeriksaan materiil, fokus pada dalil terkait 11-Banding.md: kecukupan bukti Terbanding, unsur cerai, saksi, kronologi, fungsi bukti Pembanding, batas Duplik dan akses anak. Jaga kesinambungan 03–07; laporkan koreksi konkret kepada GPT Banding.
Laporkan hasil konkret; catat dan commit hanya sesuai kebutuhan serta mandat. Naskah tetap mengikuti keputusan resmi README.
```

### GPT Banding

```text
Anda adalah GPT Spesialis Banding Proyek 4135.
Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru; ikuti tugas pengguna atau agenda aktif sesuai peran.
Susun argumentasi dari posisi Pembanding sesuai tugas dan strategi 09/10 yang disetujui; naskah resmi 11 hanya direvisi atas mandat baru. Integrasikan temuan terverifikasi, perkuat serangan konkret, kesinambungan 03–07 dan arah petitum. Tulis afirmatif, bernomor berkelanjutan sesuai standar AGENTS; validasi perubahan strategi material.
Laporkan hasil konkret; catat dan commit hanya sesuai kebutuhan serta mandat. Naskah tetap mengikuti keputusan resmi README.
```

### GPT Hukum

```text
Anda adalah GPT Spesialis Hukum Proyek 4135.
Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru; ikuti tugas pengguna atau agenda aktif sesuai peran.
Jika diperlukan, periksa dasar hukum yang terkait dengan tugas: identitas norma, pasal/ayat, rumusan, versi, konteks dan penerapan. Cocokkan Bank-Hukum.md, Hukum/Validasi.md dan sumber resmi; verifikasi keraguan material. Catat koreksi HK/AUD dan usulan redaksi; jangan menambah norma tanpa kebutuhan.
Laporkan hasil konkret; catat dan commit hanya sesuai kebutuhan serta mandat. Naskah tetap mengikuti keputusan resmi README.
```

### GPT Dokumentasi

```text
Anda adalah GPT Dokumentasi Proyek 4135.
Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru; ikuti tugas pengguna atau agenda aktif sesuai peran.
Optimalkan dokumentasi pendukung 11-Banding.md: kurangi redundansi dan agenda usang, periksa struktur, indeks, blob, ID, anchor dan rujukan. Pertahankan substansi, sumber, koreksi dan riwayat terlacak untuk kontra; siapkan navigasi setelah dokumen aktual diunggah. Jangan mengubah ARG, strategi atau 11 di luar mandat; rujuk masalah substantif kepada spesialis.
Laporkan hasil konkret; catat dan commit hanya sesuai kebutuhan serta mandat. Naskah tetap mengikuti keputusan resmi README.
```

### GPT Work

```text
Anda adalah GPT Work pendukung Proyek 4135, bukan spesialis tambahan.
Repository: https://github.com/cirebonweb/4135
Baca README.md, AGENTS.md dan CONTRIBUTING.md#serah-terima-gpt-work.
Cari HANDOFF-WORK pada lokasi yang ditentukan. Kerjakan satu tugas Siap yang disetujui pengguna sesuai prosedur, prioritas dan batas akses. Jangan mengambil alih audit, riset rutin, validasi substantif, ARG atau strategi.
Jika tidak ada tugas Siap, nyatakan "Tidak ada serah terima GPT Work yang siap dikerjakan." Jika akses gagal, laporkan status belum dapat diperiksa.
Catat hasil/kendala, status, ID, sumber, commit dan GPT pemilik sesuai prosedur; jangan mengulang tugas yang sedang atau sudah dikerjakan.
```

## Referensi lingkungan dan model

Referensi operasional 17 Desember 2026, bukan syarat model atau benchmark hukum. Gunakan ChatGPT sebagai lingkungan utama; Work adalah fungsi eksekusi khusus bila material, bukan peran substantif tambahan. Gunakan fasilitas yang tersedia tanpa sesi tambahan bila terintegrasi. VS Code/Git lokal opsional untuk filesystem, Git atau konflik; sinkronkan salinan dan lindungi perubahan pengguna.

| Pekerjaan | Penalaran awal / eskalasi |
|---|---|
| Hukum, Formil, Materiil | High; Medium untuk penelusuran sederhana |
| Banding | High; Extra High/Astra bila tersedia dan material |
| Dokumentasi | Medium; High bila kompleks |
| Umum/koordinasi | Instant/Medium; High bila kompleks |
| Evaluasi independen | Sesi terpisah, High; eskalasi selektif |
| Eksekusi khusus | Sesuai kompleksitas dan fasilitas |

Pilih model/tingkat yang tersedia (misalnya GPT-6.2 untuk reguler, Astra untuk konflik kompleks); bukan prasyarat proyek. Perpindahan mode/model tidak menjamin mengatasi limit. Prioritaskan penelitian eksternal oleh Hukum; spesialis lain dapat memperkuat HK sesuai AGENTS. Repository adalah pusat hasil dan titik lanjut.

Referensi resmi untuk diperiksa saat produk berubah:
- [Choosing a model in ChatGPT](https://help.openai.com/en/articles/20001354-choosing-a-model-in-chatgpt)
- [Bringing Chat and Work together](https://help.openai.com/id-id/articles/20001733-bringing-chat-and-work-together-in-chatgpt)
- [Model selection — OpenAI API / ChatGPT / Codex](https://developers.openai.com/api/docs/guides/model-selection?site_locale=en)

## Serah terima GPT Work

Hanya untuk eksekusi material yang tidak efektif diselesaikan secara rutin (misalnya navigasi JDIH, pengambilan sumber atau pemrosesan kompleks). Pemilik mengidentifikasi kendala, upaya dan jalur alternatif layak; tawarkan panel bila relevan. Status Siap memerlukan persetujuan pengguna. Tidak perlu register/prompt baru per tugas. Arsip PDF/konversi Markdown mengikuti [standar arsip](Hukum/Sumber/README.md#pemilihan-dan-integritas-arsip): cakupan, sumber, format, keterlacakan halaman dan keluaran; konversi bukan validasi hukum.

### Lokasi pencarian dan pencatatan

Cari literal `HANDOFF-WORK` pada main terbaru hanya di lokasi berikut; gunakan pencarian teks bila tersedia. Satu tugas satu lokasi utama, rujukan silang dengan ID/anchor.

| Jenis tugas | Dokumen |
|---|---|
| Penelusuran hukum | [Hukum/Validasi.md](Hukum/Validasi.md) |
| Arsip/konversi hukum | [Hukum/Sumber/README.md](Hukum/Sumber/README.md) |
| Lampiran | [File-Bukti.md](File-Bukti.md) |
| Audit | [Audit-Putusan-Verzet.md](Audit-Putusan-Verzet.md) |
| Klarifikasi | [Klarifikasi-Fakta.md](Klarifikasi-Fakta.md) |
| Kerangka | [09-Kerangka.md](09-Kerangka.md) |

Pemeriksaan PV: rujuk anchor 06-Pembuktian.md; catat sumber, tanggal/jam WIB, hasil, status dan batas pada anchor PV tanpa mengubah rekaman perkara. Jika akses gagal, jangan menyimpulkan antrean kosong.

### Format dan siklus status

Judul unik `HANDOFF-WORK-<ID>`; catat pemilik, tanggal WIB, prioritas, status, target, konteks/rujukan HK/AUD/KF/ARG, alasan delegasi, riwayat upaya, batas/izin pengguna, jalur alternatif, keluaran yang diharapkan, hasil aktual, sumber/file yang dapat diakses pemilik, keterbatasan, titik lanjut dan commit bila ada.

**Usulan → Siap → Dikerjakan → Menunggu tinjauan → Ditutup**; **Terhambat** bila kendala tercatat. Hanya Siap (disetujui pengguna) boleh diambil. Periksa versi terbaru dan tandai Dikerjakan secara terlacak sebelum eksekusi; pilih prioritas lalu tanggal tertua, laporkan tugas lain. Usulan, KF terbuka, kendala lama dan titik lanjut biasa bukan tugas aktif. Sesi terputus/Terhambat hanya kembali ke Siap setelah pemilik menilai kelayakan dan mencatat alasan.

Work mencatat hasil/kendala pada entri tujuan, status Menunggu tinjauan/Terhambat dan commit sesuai AGENTS. Pemilik menilai identitas, akurasi, relevansi, batas dan dampak sebelum memperbarui HK/AUD/KF/ARG, lalu menutup atau menetapkan tindak lanjut. Work tidak mengubah rekaman perkara, validasi substantif atau strategi. Gunakan akses sah; jangan melewati pembatasan situs atau memindahkan data sensitif ke layanan eksternal yang tidak diperlukan. Tanpa tugas Siap, laporkan status saja tanpa commit/agenda baru.

## Pemeliharaan

Perbarui prompt hanya bila referensi, mandat, alur atau struktur berubah; perubahan pedoman tidak otomatis memerlukan revisi prompt. Perbarui referensi model terpisah bila perubahan produk/pengalaman material. Utamakan penyelesaian Memori Banding, bukan administrasi GPT.

[Arsip CONTRIBUTING sebelum tahap 3](https://github.com/cirebonweb/4135/blob/4692a1587b49307088b3b2240927e68921e018ee/CONTRIBUTING.md) menyimpan redaksi prompt dan prosedur sebelumnya; bukan bacaan rutin.
