# Requirements Document

## Introduction

Aplikasi Expense & Budget Visualizer adalah sebuah dashboard keuangan pribadi yang membantu pengguna mencatat, mengelola, dan memvisualisasikan pengeluaran harian mereka. Aplikasi ini dirancang untuk pemula dengan antarmuka yang sederhana namun modern, menggunakan HTML, CSS, dan JavaScript vanilla tanpa library kompleks.

Pengguna dapat menambahkan transaksi pengeluaran dengan kategori, melihat total pengeluaran, menganalisis pengeluaran berdasarkan kategori melalui pie chart, dan membandingkan pengeluaran antar bulan. Data semua transaksi tersimpan di local storage sehingga tidak hilang meskipun browser ditutup.

## Glossary

- **Transaksi**: Catatan satu pengeluaran yang terdiri dari nama barang, nominal, kategori, dan tanggal
- **Kategori**: Jenis pengeluaran (Makanan, Transportasi, Hiburan)
- **Nominal**: Jumlah uang yang dikeluarkan dalam Rupiah
- **Total_Pengeluaran**: Penjumlahan semua nominal transaksi aktif
- **Pie_Chart**: Visualisasi pengeluaran per kategori dalam bentuk diagram lingkaran
- **Local_Storage**: Penyimpanan data di browser agar tidak hilang saat refresh atau menutup browser
- **Monthly_Summary**: Ringkasan pengeluaran untuk bulan tertentu
- **Dark_Mode**: Tema gelap untuk tampilan aplikasi
- **Light_Mode**: Tema terang untuk tampilan aplikasi (tema default)
- **Form_Input**: Formulir untuk memasukkan data pengeluaran baru
- **Daftar_Transaksi**: Tampilan daftar semua transaksi yang telah dimasukkan
- **Dashboard**: Halaman utama aplikasi yang menampilkan semua fitur

## Requirements

### Requirement 1: Form Input Pengeluaran

**User Story:** Sebagai pengguna, saya ingin memasukkan data pengeluaran saya, sehingga saya dapat mencatat setiap transaksi yang saya lakukan.

#### Acceptance Criteria

1. WHEN pengguna membuka aplikasi, THE Form_Input SHALL menampilkan tiga field input: Nama Pengeluaran, Nominal Pengeluaran, dan Kategori
2. WHEN pengguna mengisi semua field dan mengklik tombol "Tambahkan Transaksi", THE Form_Input SHALL menambahkan transaksi ke daftar
3. IF pengguna mengklik tombol "Tambahkan Transaksi" tanpa mengisi salah satu field, THEN THE Form_Input SHALL menampilkan pesan kesalahan untuk field yang kosong
4. IF pengguna memasukkan nominal yang bukan angka atau angka negatif, THEN THE Form_Input SHALL menampilkan pesan kesalahan "Nominal harus angka positif"
5. WHEN transaksi berhasil ditambahkan, THE Form_Input SHALL mengosungkan semua field input dan siap untuk transaksi baru
6. WHERE kategori dipilih, THE Form_Input SHALL menyediakan opsi: Makanan, Transportasi, Hiburan
7. WHILE pengguna mengisi form, THE Form_Input SHALL memberikan visual feedback untuk field yang sedang diisi

---

### Requirement 2: Daftar Transaksi

**User Story:** Sebagai pengguna, saya ingin melihat semua transaksi yang telah saya masukkan, sehingga saya dapat melacak pengeluaran saya dengan detail.

#### Acceptance Criteria

1. WHEN transaksi ditambahkan, THE Daftar_Transaksi SHALL menampilkan transaksi baru dengan informasi: Nama Pengeluaran, Kategori, Nominal (format Rupiah), dan Tanggal Transaksi
2. IF daftar transaksi kosong, THEN THE Daftar_Transaksi SHALL menampilkan pesan "Belum ada transaksi"
3. WHEN pengguna mengklik tombol hapus pada transaksi, THE Daftar_Transaksi SHALL menghapus transaksi dan memperbarui tampilan daftar
4. WHILE transaksi ditampilkan, THE Daftar_Transaksi SHALL menampilkan kategori dengan warna berbeda untuk kemudahan identifikasi
5. WHERE pengguna memilih urutan transaksi, THE Daftar_Transaksi SHALL mengurutkan berdasarkan pilihan: Terbaru, Terlama, Nominal Terbesar, Nominal Terkecil

---

### Requirement 3: Total Pengeluaran

**User Story:** Sebagai pengguna, saya ingin melihat total pengeluaran saya, sehingga saya tahu berapa banyak uang yang telah saya keluarkan.

#### Acceptance Criteria

1. THE Total_Pengeluaran SHALL menampilkan penjumlahan seluruh nominal transaksi aktif
2. THE Total_Pengeluaran SHALL menampilkan format Rupiah yang benar (contoh: Rp 1.250.000)
3. WHEN transaksi ditambahkan, THE Total_Pengeluaran SHALL bertambah secara otomatis
4. WHEN transaksi dihapus, THE Total_Pengeluaran SHALL berkurang secara otomatis
5. IF daftar transaksi kosong, THEN THE Total_Pengeluaran SHALL menampilkan "Rp 0"

---

### Requirement 4: Visualisasi Pie Chart

**User Story:** Sebagai pengguna, saya ingin melihat visualisasi pengeluaran per kategori dalam bentuk diagram, sehingga saya dapat memahami kategori mana yang paling banyak saya keluarkan uang.

#### Acceptance Criteria

1. WHEN aplikasi dimulai dan ada transaksi, THE Pie_Chart SHALL menampilkan diagram lingkaran dengan 3 kategori: Makanan, Transportasi, Hiburan
2. WHEN transaksi ditambahkan, THE Pie_Chart SHALL memperbarui data otomatis untuk menampilkan total per kategori terbaru
3. WHEN transaksi dihapus, THE Pie_Chart SHALL memperbarui data otomatis dan menghilangkan kategori jika total menjadi nol
4. IF daftar transaksi kosong, THEN THE Pie_Chart SHALL menampilkan pesan "Tidak ada data untuk ditampilkan"
5. WHERE pengguna mengarahkan kursor ke bagian pie chart, THE Pie_Chart SHALL menampilkan tooltip dengan nama kategori dan nominal

---

### Requirement 5: Local Storage (Penyimpanan Data)

**User Story:** Sebagai pengguna, saya ingin data transaksi saya tersimpan bahkan ketika saya menutup aplikasi, sehingga saya tidak perlu memasukkan data ulang.

#### Acceptance Criteria

1. WHEN transaksi ditambahkan, THE Local_Storage SHALL menyimpan transaksi ke penyimpanan lokal browser
2. WHEN pengguna menutup browser dan membukanya kembali, THE Local_Storage SHALL memulihkan semua transaksi yang telah disimpan
3. WHEN pengguna melakukan refresh halaman, THE Local_Storage SHALL mempertahankan semua transaksi dan data lainnya
4. WHEN transaksi dihapus, THE Local_Storage SHALL menghapus transaksi dari penyimpanan lokal
5. IF aplikasi diakses di browser berbeda atau private mode, THEN THE Local_Storage SHALL membuat penyimpanan baru terpisah

---

### Requirement 6: Dark Mode dan Light Mode

**User Story:** Sebagai pengguna, saya ingin memilih tema tampilan (terang atau gelap), sehingga saya dapat menggunakan aplikasi sesuai preferensi dan kondisi cahaya.

#### Acceptance Criteria

1. WHEN aplikasi pertama kali dibuka, THE Theme_Manager SHALL menampilkan Light Mode (tema terang) sebagai default
2. WHERE pengguna mengklik tombol toggle tema, THE Theme_Manager SHALL mengubah aplikasi ke Dark Mode dengan perubahan warna yang nyaman dipandang
3. WHEN pengguna berada di Dark Mode dan mengklik toggle, THE Theme_Manager SHALL kembali ke Light Mode
4. WHILE aplikasi dalam Dark Mode, THE Theme_Manager SHALL mengubah warna semua elemen: navbar, kartu, form, tabel, background
5. WHEN pengguna mengganti tema, THE Theme_Manager SHALL menyimpan pilihan tema ke Local Storage agar tetap konsisten saat aplikasi dibuka kembali

---

### Requirement 7: Monthly Summary (Ringkasan Bulanan)

**User Story:** Sebagai pengguna, saya ingin melihat ringkasan pengeluaran bulanan, sehingga saya dapat membandingkan pengeluaran antar bulan dan merencanakan budget lebih baik.

#### Acceptance Criteria

1. WHEN aplikasi menampilkan dashboard, THE Monthly_Summary SHALL menampilkan kartu yang berisi: Total Pengeluaran Bulan Ini, Jumlah Transaksi Bulan Ini
2. WHEN transaksi ditambahkan di bulan tertentu, THE Monthly_Summary SHALL memperbarui ringkasan bulan tersebut secara otomatis
3. IF daftar transaksi bulan ini kosong, THEN THE Monthly_Summary SHALL menampilkan "Belum ada transaksi bulan ini"
4. WHERE pengguna memilih bulan sebelumnya, THE Monthly_Summary SHALL menampilkan data historis pengeluaran bulan-bulan sebelumnya
5. WHILE Monthly_Summary ditampilkan, THE Monthly_Summary SHALL menampilkan kategori dengan pengeluaran terbesar bulan tersebut

---

### Requirement 8: Transaction Sorting (Pengurutan Transaksi)

**User Story:** Sebagai pengguna, saya ingin mengurutkan transaksi dengan berbagai cara, sehingga saya dapat menemukan transaksi yang saya cari dengan lebih mudah.

#### Acceptance Criteria

1. WHEN aplikasi menampilkan daftar transaksi, THE Sorting_Manager SHALL menyediakan opsi pengurutan: Terbaru, Terlama, Nominal Terbesar, Nominal Terkecil
2. WHEN pengguna memilih opsi pengurutan, THE Sorting_Manager SHALL mengurutkan daftar transaksi sesuai pilihan tanpa mengubah data asli
3. WHILE pengurutan diterapkan, THE Sorting_Manager SHALL tetap menampilkan semua transaksi (tidak filter)
4. WHEN pengguna mengganti opsi pengurutan, THE Sorting_Manager SHALL menampilkan hasil pengurutan baru secara real-time
5. WHERE pengguna melakukan refresh, THE Sorting_Manager SHALL mempertahankan opsi pengurutan terakhir yang dipilih

---

## Non-Functional Requirements

### Desain dan User Interface

1. THE Dashboard SHALL menggunakan warna utama #3A506B dengan palet warna yang konsisten
2. THE Dashboard SHALL menampilkan navbar di bagian atas dengan logo/judul aplikasi dan tombol-tombol penting
3. THE Dashboard SHALL memiliki kartu (card) untuk menampilkan Total Pengeluaran dan Monthly Summary
4. THE Dashboard SHALL memiliki form input dengan layout yang rapi dan mudah digunakan
5. THE Dashboard SHALL menampilkan daftar transaksi dalam tabel atau list yang jelas dan terorganisir
6. THE Dashboard SHALL menampilkan pie chart di area yang cukup luas agar visualisasi jelas

### Responsivitas

1. THE Dashboard SHALL dapat diakses dengan baik di perangkat desktop (layar lebar)
2. THE Dashboard SHALL dapat diakses dengan baik di tablet (layar sedang)
3. THE Dashboard SHALL dapat diakses dengan baik di smartphone (layar kecil) tanpa horizontal scrolling
4. WHERE media query digunakan, THE Dashboard SHALL menyesuaikan layout secara otomatis sesuai ukuran layar
5. WHILE pengguna menggunakan smartphone, THE Dashboard SHALL menampilkan elemen-elemen dalam urutan vertikal yang rapi

### Performa dan Browser

1. THE Application SHALL menggunakan HTML, CSS, dan JavaScript vanilla tanpa library berat
2. THE Application SHALL memuat Chart.js dari CDN untuk visualisasi diagram
3. THE Application SHALL tidak memiliki horizontal scrolling di mobile
4. THE Application SHALL kompatibel dengan browser modern (Chrome, Firefox, Safari, Edge)

### Kode dan Dokumentasi

1. THE Code SHALL menggunakan naming convention dalam bahasa Indonesia (daftarPengeluaran, totalPengeluaran, tambahPengeluaran(), dll)
2. THE Code SHALL memiliki komentar dalam bahasa Indonesia untuk memudahkan pemula memahami
3. THE Code SHALL terstruktur dengan baik dan mudah dipelajari pemula
4. THE Code SHALL tidak memiliki code duplication yang signifikan
