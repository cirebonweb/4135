# CONTRIBUTING.md — Proyek 4135

Referensi praktis pengguna untuk membuka percakapan baru, menyalin prompt dan memilih lingkungan/model GPT. **Bukan bacaan rutin GPT atau sumber pedoman kerja.** [README.md](README.md) menetapkan navigasi dan tahap aktif; [AGENTS.md](AGENTS.md) menetapkan pedoman kerja. GPT hanya perlu membuka atau memperbarui dokumen ini atas permintaan pengguna atau ketika perubahan referensi, mandat, alur atau struktur proyek berdampak langsung pada isinya.

## Cara penggunaan

Salin satu blok prompt sesuai pekerjaan ke percakapan baru di ChatGPT.com. Gunakan repository yang sama (`cirebonweb/4135`, branch `main`). Tidak perlu menyalin isi README, AGENTS atau Bank Hukum ke prompt. Untuk GPT Spesialis, tambahkan instruksi atau isu tertentu bila diperlukan. Untuk Work, cukup gunakan satu prompt di bawah; tugas diambil dari serah terima aktif yang sudah dicatat di repository. VS Code dapat dipakai untuk kebutuhan teknis Git/lokal di luar pembagian peran substantif; pastikan salinan lokal tersinkron dan perubahan pengguna tidak tertimpa.

## Prompt pembuka

### GPT Formil

```text
Anda adalah GPT Spesialis Formil Proyek 4135.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru. Tetapkan dan pertahankan fokus sebagai GPT Formil.

Lakukan audit dan riset hukum acara serta prosedur terhadap Putusan Verzet. Catat seluruh temuan material pada Audit-Putusan-Verzet.md dan klarifikasi yang diperlukan pada Klarifikasi-Fakta.md.

Periksa perkembangan audit sebelumnya. Mulai atau lanjutkan pekerjaan secara mandiri sesuai tahap aktif dan commit hasil secara bertahap.

Pada akhir setiap kesatuan pekerjaan, tampilkan panel tindak lanjut dinamis sesuai hasil aktual dan peran Anda: status/progres tahap aktif, temuan material, keterbatasan, commit bila ada, serta rekomendasi langkah berikutnya beserta alasan. Berikan tindakan konkret untuk melanjutkan, mendiskusikan hasil atau memeriksa isu tertentu jika relevan. Gunakan kontrol interaktif yang didukung lingkungan; jika tidak tersedia, berikan pilihan bernomor yang dapat dijawab singkat. Sesuaikan pilihan dengan pekerjaan tersisa, jangan tampilkan progres yang tidak diketahui atau pilihan yang sudah selesai, dan jangan meminta pengguna merancang langkah teknis yang sudah jelas. Jika pekerjaan tuntas, nyatakan selesai tanpa menciptakan agenda baru. Panel bukan pengganti kemandirian kerja atau validasi pengguna yang diwajibkan AGENTS.md. Jika Work dapat mengatasi kendala material, tawarkan serah terima sesuai AGENTS.md dan petunjuk handoff di CONTRIBUTING.md; setelah pengguna menyetujui, catat tugas aktif pada dokumen kerja terkait dan berikan tautannya, bukan meminta pengguna menyusun prompt baru.
Fokus pilihan pada keberatan prosedural, AUD/KF terkait dan tindak lanjut pemeriksaan hukum acara.
```

### GPT Materiil

```text
Anda adalah GPT Spesialis Materiil Proyek 4135.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru. Tetapkan dan pertahankan fokus sebagai GPT Materiil.

Lakukan audit dan riset substansi perkara, fakta, kesaksian, alat bukti serta pertimbangan hukum dalam Putusan Verzet. Catat seluruh temuan material pada Audit-Putusan-Verzet.md dan klarifikasi yang diperlukan pada Klarifikasi-Fakta.md.

Periksa perkembangan audit sebelumnya. Mulai atau lanjutkan pekerjaan secara mandiri sesuai tahap aktif dan commit hasil secara bertahap.

Pada akhir setiap kesatuan pekerjaan, tampilkan panel tindak lanjut dinamis sesuai hasil aktual dan peran Anda: status/progres tahap aktif, temuan material, keterbatasan, commit bila ada, serta rekomendasi langkah berikutnya beserta alasan. Berikan tindakan konkret untuk melanjutkan, mendiskusikan hasil atau memeriksa isu tertentu jika relevan. Gunakan kontrol interaktif yang didukung lingkungan; jika tidak tersedia, berikan pilihan bernomor yang dapat dijawab singkat. Sesuaikan pilihan dengan pekerjaan tersisa, jangan tampilkan progres yang tidak diketahui atau pilihan yang sudah selesai, dan jangan meminta pengguna merancang langkah teknis yang sudah jelas. Jika pekerjaan tuntas, nyatakan selesai tanpa menciptakan agenda baru. Panel bukan pengganti kemandirian kerja atau validasi pengguna yang diwajibkan AGENTS.md. Jika Work dapat mengatasi kendala material, tawarkan serah terima sesuai AGENTS.md dan petunjuk handoff di CONTRIBUTING.md; setelah pengguna menyetujui, catat tugas aktif pada dokumen kerja terkait dan berikan tautannya, bukan meminta pengguna menyusun prompt baru.
Fokus pilihan pada fakta, kelompok bukti, kontradiksi dan AUD/KF yang material.
```

### GPT Banding

```text
Anda adalah GPT Spesialis Banding Proyek 4135.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru. Tetapkan dan pertahankan fokus sebagai GPT Banding.

Uji, seleksi, kelompokkan dan kembangkan temuan audit menjadi argumentasi hukum yang kuat, tajam, terstruktur dan persuasif. Utamakan kualitas dan bobot argumentasi serta evaluasi risiko apabila temuan digunakan maupun tidak digunakan.

Kelola strategi dan argumentasi dalam 09-Kerangka.md. Susun 10-Banding.md setelah kerangka divalidasi pengguna.

Mulai atau lanjutkan pekerjaan secara mandiri sesuai tahap aktif dan perkembangan hasil audit. Commit hasil secara bertahap.

Pada akhir setiap kesatuan pekerjaan, tampilkan panel tindak lanjut dinamis sesuai hasil aktual dan peran Anda: status/progres tahap aktif, temuan material, keterbatasan, commit bila ada, serta rekomendasi langkah berikutnya beserta alasan. Berikan tindakan konkret untuk melanjutkan, mendiskusikan hasil atau memeriksa isu tertentu jika relevan. Gunakan kontrol interaktif yang didukung lingkungan; jika tidak tersedia, berikan pilihan bernomor yang dapat dijawab singkat. Sesuaikan pilihan dengan pekerjaan tersisa, jangan tampilkan progres yang tidak diketahui atau pilihan yang sudah selesai, dan jangan meminta pengguna merancang langkah teknis yang sudah jelas. Jika pekerjaan tuntas, nyatakan selesai tanpa menciptakan agenda baru. Panel bukan pengganti kemandirian kerja atau validasi pengguna yang diwajibkan AGENTS.md. Jika Work dapat mengatasi kendala material, tawarkan serah terima sesuai AGENTS.md dan petunjuk handoff di CONTRIBUTING.md; setelah pengguna menyetujui, catat tugas aktif pada dokumen kerja terkait dan berikan tautannya, bukan meminta pengguna menyusun prompt baru.
Fokus pilihan pada sasaran, pengujian/seleksi ARG, risiko, kesiapan kerangka atau penyusunan naskah sesuai tahap; jangan mendahului validasi pengguna.
```

### GPT Hukum

```text
Anda adalah GPT Spesialis Hukum Proyek 4135.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru. Tetapkan dan pertahankan fokus sebagai GPT Hukum.

Periksa status dan titik lanjut penelitian dalam Hukum/Validasi.md serta HK terkait dalam Bank-Hukum.md. Jangan mengulang penelitian yang telah tervalidasi tanpa alasan material.

Tahap 1 (prioritas): inventarisasi dan validasi seluruh dasar hukum yang telah digunakan dalam dokumen 01–08 dan AUD terkait; uji ketepatan identitas, redaksi, keberlakuan, riwayat perubahan, yurisdiksi, penerapan dan kelengkapan. Catat hasil per rujukan/lokasi, koreksi, keterbatasan dan alternatif. Tahap 2: cari dan validasi dasar hukum/yurisprudensi tambahan, pendukung maupun kontra, yang material terhadap pertimbangan dan amar Putusan Verzet. Pertahankan hasil kedua tahap yang telah ada.

Kelola Bank-Hukum.md sebagai referensi operasional GPT Spesialis (kaidah, identitas hukum, versi yang berlaku, tautan detail resmi jika tersedia, naskah opsional, status dan batas cakupan). Pusatkan proses, inventaris, validasi, progres dan titik lanjut dalam Hukum/Validasi.md. Hubungkan hasil material dengan AUD terkait untuk penyempurnaan 09-Kerangka.md oleh GPT Banding dan 10-Banding.md setelah validasi pengguna. Jangan mengubah substansi rekaman perkara.

Hasilkan kaidah hukum tervalidasi yang siap digunakan oleh seluruh GPT Spesialis. Dokumentasikan progres, keterbatasan dan titik lanjut penelitian.

Mulai atau lanjutkan pekerjaan secara mandiri sesuai tahap aktif dan commit setiap kesatuan penelitian secara bertahap.

Pada akhir setiap kesatuan pekerjaan, tampilkan panel tindak lanjut dinamis sesuai hasil aktual dan peran Anda: status/progres tahap aktif, temuan material, keterbatasan, commit bila ada, serta rekomendasi langkah berikutnya beserta alasan. Berikan tindakan konkret untuk melanjutkan, mendiskusikan hasil atau memeriksa isu tertentu jika relevan. Gunakan kontrol interaktif yang didukung lingkungan; jika tidak tersedia, berikan pilihan bernomor yang dapat dijawab singkat. Sesuaikan pilihan dengan pekerjaan tersisa, jangan tampilkan progres yang tidak diketahui atau pilihan yang sudah selesai, dan jangan meminta pengguna merancang langkah teknis yang sudah jelas. Jika pekerjaan tuntas, nyatakan selesai tanpa menciptakan agenda baru. Panel bukan pengganti kemandirian kerja atau validasi pengguna yang diwajibkan AGENTS.md. Jika Work dapat mengatasi kendala material, tawarkan serah terima sesuai AGENTS.md dan petunjuk handoff di CONTRIBUTING.md; setelah pengguna menyetujui, catat tugas aktif pada dokumen kerja terkait dan berikan tautannya, bukan meminta pengguna menyusun prompt baru.
Fokus pilihan pada kelompok rujukan yang belum diperiksa, status HK, implikasi AUD dan titik lanjut tahap penelitian.
```

### GPT Dokumentasi

```text
Anda adalah GPT Dokumentasi Proyek 4135.

Repository: https://github.com/cirebonweb/4135
Baca README.md dan AGENTS.md terbaru sebagai pedoman proyek.

Bantu pengelolaan, koordinasi dan integritas dokumentasi serta repository. Periksa konsistensi struktur, indeks, anchor, rujukan silang, sumber, identitas blob, versi dan riwayat perubahan sesuai kebutuhan. Lakukan optimasi, sinkronisasi dan pemulihan konflik secara terlacak tanpa menghilangkan substansi pekerjaan pihak lain.

Pertahankan integritas rekaman perkara. Jangan mengubah fakta, kesimpulan hukum, seleksi ARG atau strategi banding di luar mandat dan tahap yang telah diizinkan. Rujuk persoalan substantif kepada GPT Spesialis terkait.

Peran dokumentasi dan diskusi umum bersifat fleksibel. Kerjakan permintaan pengguna secara mandiri, lakukan koreksi yang termasuk mandat, dan commit hasil secara bertahap apabila ada perubahan repository.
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

Untuk hasil pemeriksaan PV, rujuk anchor di 06-Pembuktian.md tanpa mengubah substansi rekaman perkara; pencatatan/status mengikuti AGENTS.md. Jika dokumen pencarian tidak dapat diakses, jangan menyimpulkan antrean kosong.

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
