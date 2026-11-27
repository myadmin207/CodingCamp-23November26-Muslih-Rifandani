# Design Document: Expense & Budget Visualizer

## Overview

Dokumen ini menjelaskan desain teknis untuk aplikasi **Expense & Budget Visualizer** - sebuah dashboard keuangan pribadi yang sederhana dan mudah dipelajari pemula. Aplikasi dibangun dengan HTML, CSS, dan Vanilla JavaScript tanpa framework kompleks, sehingga mudah dipahami dan dimodifikasi.

### Tujuan Aplikasi

Membantu pengguna mencatat, mengelola, dan memvisualisasikan pengeluaran harian dengan antarmuka yang sederhana dan modern. Data tersimpan di local storage sehingga tidak hilang meskipun browser ditutup.

### Teknologi yang Digunakan

- **HTML5**: Struktur halaman
- **CSS3**: Styling dan responsive design (Mobile-first)
- **JavaScript Vanilla**: Logika aplikasi (tanpa framework)
- **Chart.js**: Library untuk visualisasi pie chart (CDN)
- **Local Storage API**: Penyimpanan data di browser

### Prinsip Desain

1. **Kesederhanaan**: Kode mudah dipahami pemula
2. **Modularitas**: Fungsi kecil dan fokus pada satu tugas
3. **Responsivitas**: Bekerja baik di desktop, tablet, dan mobile
4. **Reativitas**: Setiap perubahan data otomatis update UI
5. **Offline-first**: Data tersimpan di local storage

---

## Architecture

### Struktur HTML

Halaman terbagi menjadi beberapa bagian utama yang saling melengkapi:

```
┌─────────────────────────────────────────┐
│          NAVBAR                         │
│    (Logo, Judul, Tombol Dark Mode)     │
└─────────────────────────────────────────┘

┌─────────────────────────────────────────┐
│          MAIN CONTENT                   │
│  ┌─────────────────┬─────────────────┐  │
│  │ TOTAL           │ MONTHLY SUMMARY │  │
│  │ PENGELUARAN     │                 │  │
│  └─────────────────┴─────────────────┘  │
│  ┌────────────────────────────────────┐  │
│  │ FORM INPUT PENGELUARAN            │  │
│  │ (Nama, Nominal, Kategori, Tombol)│  │
│  └────────────────────────────────────┘  │
│  ┌────────────────────────────────────┐  │
│  │ SORTING & DAFTAR TRANSAKSI         │  │
│  │ (Dropdown Sort + Tabel/List)       │  │
│  └────────────────────────────────────┘  │
│  ┌────────────────────────────────────┐  │
│  │ PIE CHART VISUALISASI              │  │
│  │ (Diagram pengeluaran per kategori) │  │
│  └────────────────────────────────────┘  │
└─────────────────────────────────────────┘
```

### Komponen HTML Utama

#### Navbar
- Menampilkan judul aplikasi
- Tombol toggle dark/light mode
- Logo aplikasi (opsional)

#### Cards Section
- **Card Total Pengeluaran**: Menampilkan total semua transaksi
- **Card Monthly Summary**: Menampilkan ringkasan bulan ini (total transaksi, jumlah item)

#### Form Input
- Input teks untuk nama pengeluaran
- Input number untuk nominal
- Select dropdown untuk kategori (Makanan, Transportasi, Hiburan)
- Tombol "Tambahkan" untuk submit
- Area untuk menampilkan pesan validasi/error

#### Daftar Transaksi
- Dropdown untuk sorting (Terbaru, Terlama, Nominal Terbesar, Nominal Terkecil)
- Tabel atau list yang menampilkan: Nama, Kategori, Nominal, Tanggal, Tombol Hapus
- Pesan "Belum ada transaksi" jika list kosong

#### Pie Chart
- Canvas element untuk menampilkan chart
- Tooltip saat di-hover
- Pesan "Tidak ada data" jika kosong

#### Pesan Validasi
- Alert box untuk menampilkan error atau sukses
- Auto-hide setelah beberapa detik

### Organisasi CSS

CSS diorganisir dalam blok-blok logis dengan komentar yang jelas untuk memudahkan pemula memahami:

```
/* ========== CSS VARIABLES ========== */
  - Warna light mode
  - Warna dark mode
  - Font sizing
  - Spacing constants

/* ========== NAVBAR ========== */
  - Styling navbar
  - Logo dan judul
  - Navigation links
  - Tombol dark mode

/* ========== CARDS SECTION ========== */
  - Card styling (total pengeluaran, monthly summary)
  - Typography di dalam card
  - Hover effect

/* ========== FORM INPUT ========== */
  - Form styling
  - Input fields
  - Select dropdown
  - Buttons
  - Validation messages

/* ========== TABEL TRANSAKSI ========== */
  - Table styling
  - Kategori badges/colors
  - Tombol aksi
  - Empty state message

/* ========== PIE CHART ========== */
  - Canvas styling
  - Chart container

/* ========== DARK MODE ========== */
  - CSS untuk tema gelap
  - Toggle animasi

/* ========== RESPONSIVE DESIGN ========== */
  - Media queries untuk tablet
  - Media queries untuk mobile
```

### CSS Variables

Menggunakan CSS Variables untuk mendukung dark/light mode dengan mudah:

```css
:root {
  /* Light Mode Colors */
  --primary-color: #3A506B;
  --secondary-color: #FFD166;
  --bg-color: #F5F5F5;
  --card-bg: #FFFFFF;
  --text-color: #333333;
  --border-color: #DDDDDD;
  
  /* Dark Mode Colors */
  --dark-bg: #1a1a1a;
  --dark-card-bg: #2d2d2d;
  --dark-text: #FFFFFF;
  
  /* Category Colors */
  --category-makanan: #FF6B6B;
  --category-transportasi: #4ECDC4;
  --category-hiburan: #FFE66D;
}

body.dark-mode {
  --bg-color: var(--dark-bg);
  --card-bg: var(--dark-card-bg);
  --text-color: var(--dark-text);
}
```

### Layout Strategy

- **Mobile-first**: Desain untuk mobile dulu, lalu scale up
- **Flexbox/Grid**: Gunakan untuk layout responsif yang sederhana
- **Card-based**: Setiap section dalam card/container terpisah
- **Spacing konsisten**: Gunakan variable untuk margin/padding

---

## Components and Interfaces

### Struktur File dan Data

Semua JavaScript dalam satu file `script.js` dengan struktur logis yang mudah diikuti pemula.

### Data Structure Transaksi

**Array Pengeluaran** di Memory:
```javascript
daftarPengeluaran = [
  {
    id: "1234567890",
    nama: "Nasi goreng",
    nominal: 15000,
    kategori: "makanan",
    tanggal: "2024-01-15",
    jam: "12:30"
  },
  // ... lebih banyak transaksi
]
```

### Struktur dan Organisasi Fungsi

Semua fungsi diorganisir dalam 8 kelompok logis:

```
1. DATA MANAGEMENT
   └─ daftarPengeluaran = []
   └─ muatDataDariStorage()
   └─ simpanDataKeStorage()

2. FORM INPUT
   └─ validasiForm()
   └─ tambahPengeluaran()
   └─ resetForm()
   └─ tampilkanPesan()

3. DAFTAR TRANSAKSI
   └─ tampilkanDaftarPengeluaran()
   └─ hapusPengeluaran()
   └─ urutkanPengeluaran()

4. TOTAL & STATISTIK
   └─ hitungTotal()
   └─ hitungPerKategori()
   └─ hitungBulanan()
   └─ tampilkanTotal()
   └─ tampilkanBulanan()

5. PIE CHART
   └─ inisialisasiChart()
   └─ updateChart()

6. DARK MODE
   └─ toggleDarkMode()
   └─ simpanTema()
   └─ muatTema()

7. UTILITY
   └─ formatRupiah()
   └─ buatID()
   └─ hariIni()

8. INITIALIZATION
   └─ init()
```

### Alur Data (Data Flow)

```
User Input (Form)
       ↓
   Validasi
       ↓
   Tambah ke Array
       ↓
   Simpan ke LocalStorage
       ↓
   Update UI
       ├─ Tampilkan daftar
       ├─ Update total
       ├─ Update chart
       └─ Update monthly summary
```

### Event-Driven Architecture

Setiap interaksi user dipicu melalui event listeners:

```
Form Submit → validasiForm() → tambahPengeluaran() → update UI

Tombol Hapus → hapusPengeluaran() → update UI

Dropdown Sort → urutkanPengeluaran() → update UI

Tombol Dark Mode → toggleDarkMode() → update CSS variables

Page Load → init() → muatDataDariStorage() → muatTema() → render semua
```

---

## Data Models

### Transaksi Object

```javascript
{
  id: String,          // ID unik (timestamp + random)
  nama: String,        // Nama pengeluaran (misal: "Nasi goreng")
  nominal: Number,     // Jumlah uang (misal: 15000)
  kategori: String,    // Kategori (makanan|transportasi|hiburan)
  tanggal: String,     // Format: YYYY-MM-DD (misal: "2024-01-15")
  jam: String          // Format: HH:MM (misal: "12:30")
}
```

### LocalStorage Schema

```javascript
// Key: "daftarPengeluaran"
// Value: JSON string dari array transaksi

// Key: "tema"
// Value: "light" atau "dark"

// Key: "urutanTerkini"
// Value: "terbaru" | "terlama" | "nominal-besar" | "nominal-kecil"
```

---

## Fitur-Fitur Utama & Implementasinya

### Form Input Pengeluaran

**Alur:**
1. User mengisi form (nama, nominal, kategori)
2. User klik tombol "Tambahkan"
3. `tambahPengeluaran()` dipanggil
4. `validasiForm()` cek semua field terisi dan valid
5. Jika valid:
   - Buat object transaksi baru dengan ID unik
   - Tambahkan ke `daftarPengeluaran` array
   - Simpan ke LocalStorage
   - Reset form
   - Tampilkan pesan sukses
   - Update semua UI
6. Jika invalid: tampilkan pesan error untuk field yang bermasalah

**Validasi yang Dilakukan:**
- Nama tidak kosong
- Nominal > 0 dan format angka
- Kategori dipilih
- Nominal bukan angka negatif

**UI Feedback:**
- Input field mendapat border merah jika error
- Pesan error ditampilkan di bawah field
- Pesan sukses muncul di top (dismiss auto)

### Daftar Transaksi

**Alur Render:**
1. `tampilkanDaftarPengeluaran()` dipanggil
2. Loop melalui array `daftarPengeluaran`
3. Untuk setiap transaksi, buat row HTML dengan:
   - Nama pengeluaran
   - Badge kategori (warna berbeda per kategori)
   - Nominal format Rupiah
   - Tanggal dan jam
   - Tombol hapus
4. Insert HTML ke DOM

**Fitur Sorting:**
- Dropdown dengan 4 opsi:
  - Terbaru (default) - urutkan by tanggal desc
  - Terlama - urutkan by tanggal asc
  - Nominal Terbesar - urutkan by nominal desc
  - Nominal Terkecil - urutkan by nominal asc
- Saat user pilih opsi, `urutkanPengeluaran()` dipanggil
- Sorting tidak mengubah data asli, hanya order tampilan
- Simpan urutan ke LocalStorage agar persist saat refresh

**Fitur Hapus:**
- Tombol hapus di setiap row
- Saat diklik, `hapusPengeluaran(id)` dipanggil
- Hapus transaksi dari array berdasarkan ID
- Update LocalStorage
- Re-render daftar
- Update total, chart, dan monthly summary

**Empty State:**
- Jika `daftarPengeluaran` kosong, tampilkan pesan "Belum ada transaksi"

### Total Pengeluaran

**Alur:**
1. `hitungTotal()` loop melalui semua transaksi dan sum nominal
2. `tampilkanTotal()` format dengan `formatRupiah()` dan tampilkan di card
3. Dipanggil setiap kali ada perubahan data (tambah/hapus)

**Format:**
- Gunakan format Rupiah: "Rp 1.250.000"
- Tambahkan separator ribuan (titik)

### Monthly Summary

**Alur:**
1. Filter transaksi dengan bulan/tahun sesuai filter user
2. `hitungBulanan()` hitung:
   - Total pengeluaran bulan ini
   - Jumlah transaksi bulan ini
   - Kategori dengan pengeluaran terbesar
3. `tampilkanBulanan()` render card dengan info di atas

**Default:**
- Tampilkan data bulan sekarang saat load
- Jika kosong, tampilkan "Belum ada transaksi bulan ini"

### Pie Chart Visualisasi

**Alur:**
1. `hitungPerKategori()` hitung total per kategori
2. `inisialisasiChart()` buat chart pertama kali dengan Chart.js
3. `updateChart()` update chart saat ada perubahan data

**Chart Details:**
- Tipe: Pie Chart
- 3 kategori: Makanan, Transportasi, Hiburan
- Warna per kategori berbeda
- Tooltip menampilkan: "Kategori: Rp X.XXX"
- Legend di bawah/samping chart

**Empty State:**
- Jika tidak ada data kategori, tampilkan pesan "Tidak ada data untuk ditampilkan"

### Dark Mode & Light Mode

**Alur Toggle:**
1. User klik tombol toggle di navbar
2. `toggleDarkMode()` dipanggil
3. Toggle class `dark-mode` pada `<body>`
4. CSS variables berubah secara otomatis
5. `simpanTema()` simpan pilihan ke LocalStorage

**Saat Page Load:**
1. `muatTema()` cek LocalStorage untuk tema terakhir
2. Jika ada, apply class `dark-mode` ke `<body>`
3. Jika tidak ada, gunakan light mode (default)

**Visual Differences:**
- Background: Terang vs Gelap
- Text color: Gelap vs Terang
- Card background: Terang vs Gelap
- Tombol: Styling disesuaikan untuk visibility

### Penyimpanan Data (LocalStorage)

**Alur Simpan:**
- Setiap kali ada perubahan (tambah/hapus), `simpanDataKeStorage()` dipanggil
- Convert array ke JSON string dan simpan di key "daftarPengeluaran"

**Alur Load:**
- Saat page load, `muatDataDariStorage()` dipanggil
- Ambil data dari key "daftarPengeluaran"
- Parse JSON ke array
- Jika kosong, inisialisasi array kosong

**Data Persistence:**
- Data tetap ada meskipun browser ditutup
- Data tetap ada meskipun halaman di-refresh
- Data terpisah per browser/incognito mode

---

## Error Handling

### Validasi Input

```
Nama Pengeluaran:
  ✓ Tidak boleh kosong
  ✓ Tidak boleh hanya whitespace
  
Nominal:
  ✓ Harus angka
  ✓ Tidak boleh negatif
  ✓ Tidak boleh nol
  
Kategori:
  ✓ Harus dipilih (bukan "Pilih kategori")
```

### Edge Cases

```
1. Daftar Kosong
   → Tampilkan pesan "Belum ada transaksi"
   → Total tampilkan "Rp 0"
   → Chart tampilkan "Tidak ada data"

2. Data Corrupted di LocalStorage
   → Try-catch saat load
   → Reset ke array kosong jika error

3. Browser Private Mode
   → LocalStorage tidak bekerja
   → Catch error dan tampilkan warning
   → App tetap berfungsi tapi data tidak persist

4. Nominal Very Large
   → Format dengan proper separator
   → Jangan ada overflow di UI

5. Transaksi Sama Tanggal
   → Urutkan by jam (terbaru dulu)
```

### User Feedback

- **Success**: Pesan hijau "Transaksi berhasil ditambahkan"
- **Error**: Pesan merah dengan detail error
- **Info**: Pesan kuning untuk informasi
- Pesan auto-dismiss setelah 3-5 detik

---

## Testing Strategy

Aplikasi akan ditest menggunakan kombinasi manual testing dan contoh-contoh spesifik untuk memastikan setiap fitur bekerja dengan baik.

### Manual Testing Focus

Berdasarkan requirements, testing akan mencakup:

1. **Form Input Validation** (Requirement 1)
   - Test: Input kosong, invalid nominal, kategori tidak dipilih
   - Verifikasi: Error message muncul, data tidak tersimpan

2. **Transaction List Display** (Requirement 2)
   - Test: Tambah transaksi, hapus transaksi, sorting
   - Verifikasi: List update dengan benar, kategori punya warna berbeda

3. **Total Calculation** (Requirement 3)
   - Test: Tambah/hapus transaksi
   - Verifikasi: Total update otomatis, format Rupiah benar

4. **Pie Chart Visualization** (Requirement 4)
   - Test: Tambah transaksi, hapus transaksi, perubahan kategori
   - Verifikasi: Chart update otomatis, tooltip muncul saat hover

5. **LocalStorage Persistence** (Requirement 5)
   - Test: Tambah data, close browser, buka kembali
   - Verifikasi: Data tetap ada, refresh halaman data persisten

6. **Dark Mode Toggle** (Requirement 6)
   - Test: Toggle dark mode, refresh halaman
   - Verifikasi: Tema berubah, pilihan tersimpan

7. **Monthly Summary** (Requirement 7)
   - Test: Transaksi bulan ini vs bulan lalu
   - Verifikasi: Summary update dengan benar, kategori terbesar terdeteksi

8. **Transaction Sorting** (Requirement 8)
   - Test: Semua 4 opsi sorting
   - Verifikasi: Urutan benar, semua transaksi tampil

### Edge Case Testing

- Empty state: Tampilkan pesan kosong
- Large numbers: Format Rupiah bekerja benar
- Duplicate entries: Setiap transaksi punya ID unik
- Same-day transactions: Sorted by time
- Private mode: Handle LocalStorage error

### Responsive Testing

- Test di mobile (375px), tablet (768px), desktop (1200px)
- Verifikasi: Layout responsive, no horizontal scroll
- Touch-friendly buttons dan inputs

---

## Kesimpulan

Desain aplikasi Expense & Budget Visualizer dirancang dengan prinsip:
- **Sederhana**: Mudah dipahami pemula
- **Modular**: Fungsi kecil dan fokus
- **Responsif**: Bekerja di semua device
- **Reaktif**: UI update real-time dengan data
- **Persisten**: Data tersimpan di LocalStorage

Arsitektur ini memungkinkan pengguna pemula untuk belajar JavaScript sambil membangun aplikasi yang fungsional dan berguna.

