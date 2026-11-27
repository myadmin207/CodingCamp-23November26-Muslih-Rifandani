// ============================================
// EXPENSE & BUDGET VISUALIZER - VANILLA JS
// ============================================

// BAGIAN 1: DATA MANAGEMENT
// ============================================

// Array untuk menyimpan semua pengeluaran
let daftarPengeluaran = [];
let urutanTerkini = 'terbaru';

// Load data dari Local Storage saat halaman dibuka
function muatDataDariLocalStorage() {
    const dataTersimpan = localStorage.getItem('daftarPengeluaran');
    if (dataTersimpan) {
        try {
            daftarPengeluaran = JSON.parse(dataTersimpan);
        } catch (e) {
            console.error('Error parsing localStorage:', e);
            daftarPengeluaran = [];
        }
    }
    
    urutanTerkini = localStorage.getItem('urutanTerkini') || 'terbaru';
}

// Simpan data ke Local Storage
function simpanDataKeLocalStorage() {
    localStorage.setItem('daftarPengeluaran', JSON.stringify(daftarPengeluaran));
    localStorage.setItem('urutanTerkini', urutanTerkini);
}

// BAGIAN 2: VALIDASI & FORM
// ============================================

// Validasi input form
function validasiForm(nama, nominal, kategori) {
    let valid = true;
    
    // Hapus pesan error sebelumnya
    document.getElementById('errorNama').textContent = '';
    document.getElementById('errorNominal').textContent = '';
    document.getElementById('errorKategori').textContent = '';
    
    // Validasi nama
    if (nama.trim() === '') {
        document.getElementById('errorNama').textContent = 'Nama pengeluaran harus diisi';
        valid = false;
    }
    
    // Validasi nominal
    const nominalNum = parseFloat(nominal);
    if (nominal === '' || nominalNum <= 0 || isNaN(nominalNum)) {
        document.getElementById('errorNominal').textContent = 'Nominal harus angka positif';
        valid = false;
    }
    
    // Validasi kategori
    if (kategori === '') {
        document.getElementById('errorKategori').textContent = 'Kategori harus dipilih';
        valid = false;
    }
    
    return valid;
}

// Tampilkan pesan validasi/sukses
function tampilkanPesan(pesan, tipe) {
    const pesanDiv = document.getElementById('pesanValidasi');
    pesanDiv.textContent = pesan;
    pesanDiv.className = 'pesan-validasi ' + tipe;
    
    // Hilangkan pesan setelah 3 detik
    setTimeout(function() {
        pesanDiv.textContent = '';
        pesanDiv.className = '';
    }, 3000);
}

// BAGIAN 3: GENERATE ID & TANGGAL
// ============================================

// Generate ID unik untuk transaksi
function buatID() {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
}

// Get tanggal hari ini format DD/MM/YYYY
function ambilTanggalHariIni() {
    const tanggal = new Date();
    const hari = String(tanggal.getDate()).padStart(2, '0');
    const bulan = String(tanggal.getMonth() + 1).padStart(2, '0');
    const tahun = tanggal.getFullYear();
    return hari + '/' + bulan + '/' + tahun;
}

// Get jam saat ini format HH:MM
function ambilJamHariIni() {
    const tanggal = new Date();
    const jam = String(tanggal.getHours()).padStart(2, '0');
    const menit = String(tanggal.getMinutes()).padStart(2, '0');
    return jam + ':' + menit;
}

// BAGIAN 4: FORMAT RUPIAH
// ============================================

// Format angka ke Rupiah
function formatRupiah(nominal) {
    return new Intl.NumberFormat('id-ID', {
        style: 'currency',
        currency: 'IDR',
        minimumFractionDigits: 0
    }).format(nominal);
}

// BAGIAN 5: TAMBAH & HAPUS TRANSAKSI
// ============================================

// Tambahkan transaksi baru
function tambahPengeluaran(nama, nominal, kategori) {
    const transaksiBaru = {
        id: buatID(),
        nama: nama,
        nominal: parseFloat(nominal),
        kategori: kategori,
        tanggal: ambilTanggalHariIni(),
        jam: ambilJamHariIni()
    };
    
    daftarPengeluaran.push(transaksiBaru);
    simpanDataKeLocalStorage();
}

// Hapus transaksi berdasarkan ID
function hapusPengeluaran(id) {
    daftarPengeluaran = daftarPengeluaran.filter(function(item) {
        return item.id !== id;
    });
    simpanDataKeLocalStorage();
}

// BAGIAN 6: SORTING TRANSAKSI
// ============================================

// Urutkan pengeluaran berdasarkan pilihan
function urutkanPengeluaran(tipe) {
    urutanTerkini = tipe;
    simpanDataKeLocalStorage();
    
    let daftarTerurut = daftarPengeluaran.slice();
    
    if (tipe === 'terbaru') {
        // Terbaru = urutan terbawah dulu (reverse)
        daftarTerurut.reverse();
    } else if (tipe === 'terlama') {
        // Terlama = urutan normal
    } else if (tipe === 'terbesar') {
        daftarTerurut.sort(function(a, b) {
            return b.nominal - a.nominal;
        });
    } else if (tipe === 'terkecil') {
        daftarTerurut.sort(function(a, b) {
            return a.nominal - b.nominal;
        });
    }
    
    return daftarTerurut;
}

// BAGIAN 7: RENDER DAFTAR TRANSAKSI
// ============================================

// Tampilkan daftar transaksi di UI
function tampilkanDaftarPengeluaran() {
    const container = document.getElementById('daftarTransaksiContainer');
    
    // Jika tidak ada transaksi
    if (daftarPengeluaran.length === 0) {
        container.innerHTML = '<p class=\"pesan-kosong\">Belum ada transaksi. Mulai dengan menambahkan transaksi baru!</p>';
        return;
    }
    
    // Ambil daftar yang sudah terurut
    const daftarTerurut = urutkanPengeluaran(urutanTerkini);
    
    // Buat HTML untuk setiap transaksi
    let html = '';
    for (let i = 0; i < daftarTerurut.length; i++) {
        const item = daftarTerurut[i];
        const kelasKategori = item.kategori.toLowerCase();
        const namaEscaped = item.nama.replace(/'/g, '\\x27');
        
        html += '<div class=\"item-transaksi ' + kelasKategori + '\">';
        html += '<div class=\"info-transaksi\">';
        html += '<div class=\"nama-transaksi\">' + item.nama + '</div>';
        html += '<div class=\"detail-transaksi\">';
        html += '<span class=\"badge-kategori ' + kelasKategori + '\">' + item.kategori + '</span>';
        html += '<span>' + item.tanggal + ' ' + item.jam + '</span>';
        html += '</div>';
        html += '<div class=\"nominal-transaksi\">' + formatRupiah(item.nominal) + '</div>';
        html += '</div>';
        html += '<button class=\"tombol-hapus\" onclick=\"hapusDanRender(\'' + item.id + '\');\">Hapus</button>';
        html += '</div>';
    }
    
    container.innerHTML = html;
}

// Hapus transaksi dan render ulang
function hapusDanRender(id) {
    hapusPengeluaran(id);
    tampilkanDaftarPengeluaran();
    hitungDanTampilkanTotal();
    hitungDanTampilkanBulanan();
    updateChart();
    tampilkanPesan('Transaksi berhasil dihapus', 'sukses');
}

// BAGIAN 8: HITUNG TOTAL PENGELUARAN
// ============================================

// Hitung total pengeluaran
function hitungTotal() {
    let total = 0;
    for (let i = 0; i < daftarPengeluaran.length; i++) {
        total += daftarPengeluaran[i].nominal;
    }
    return total;
}

// Tampilkan total pengeluaran di UI
function hitungDanTampilkanTotal() {
    const total = hitungTotal();
    document.getElementById('totalPengeluaran').textContent = formatRupiah(total);
}

// BAGIAN 9: HITUNG PER KATEGORI
// ============================================

// Hitung total pengeluaran per kategori
function hitungPerKategori() {
    const result = {
        'Makanan': 0,
        'Transportasi': 0,
        'Hiburan': 0
    };
    
    for (let i = 0; i < daftarPengeluaran.length; i++) {
        const item = daftarPengeluaran[i];
        if (result.hasOwnProperty(item.kategori)) {
            result[item.kategori] += item.nominal;
        }
    }
    
    return result;
}

// BAGIAN 10: MONTHLY SUMMARY
// ============================================

// Get bulan sekarang (MM/YYYY)
function ambilBulanSekarang() {
    const tanggal = new Date();
    const bulan = String(tanggal.getMonth() + 1).padStart(2, '0');
    const tahun = tanggal.getFullYear();
    return bulan + '/' + tahun;
}

// Filter transaksi bulan ini
function filterTransaksiBulanIni() {
    const bulanSekarang = ambilBulanSekarang();
    const result = [];
    for (let i = 0; i < daftarPengeluaran.length; i++) {
        const item = daftarPengeluaran[i];
        const bulanTransaksi = item.tanggal.substring(3);
        if (bulanTransaksi === bulanSekarang) {
            result.push(item);
        }
    }
    return result;
}

// Hitung per kategori untuk bulan ini
function hitungPerKategoriBulanIni() {
    const transaksibulanIni = filterTransaksiBulanIni();
    const result = {
        'Makanan': 0,
        'Transportasi': 0,
        'Hiburan': 0
    };
    
    for (let i = 0; i < transaksibulanIni.length; i++) {
        const item = transaksibulanIni[i];
        if (result.hasOwnProperty(item.kategori)) {
            result[item.kategori] += item.nominal;
        }
    }
    
    return result;
}

// Cari kategori dengan pengeluaran terbesar bulan ini
function cariKategoriTerbesarBulanIni() {
    const perKategori = hitungPerKategoriBulanIni();
    let kategoriTerbesar = '-';
    let nominalTerbesar = 0;
    
    for (let kategori in perKategori) {
        if (perKategori[kategori] > nominalTerbesar) {
            nominalTerbesar = perKategori[kategori];
            kategoriTerbesar = kategori;
        }
    }
    
    return kategoriTerbesar;
}

// Tampilkan monthly summary
function hitungDanTampilkanBulanan() {
    const transaksibulanIni = filterTransaksiBulanIni();
    let totalBulanan = 0;
    for (let i = 0; i < transaksibulanIni.length; i++) {
        totalBulanan += transaksibulanIni[i].nominal;
    }
    const jumlahTransaksi = transaksibulanIni.length;
    const kategoriTerbesar = cariKategoriTerbesarBulanIni();
    
    document.getElementById('totalBulanan').textContent = formatRupiah(totalBulanan);
    document.getElementById('jumlahTransaksiBulanan').textContent = jumlahTransaksi + ' transaksi';
    document.getElementById('kategoriTerbesar').textContent = kategoriTerbesar !== '-' ? 'Terbesar: ' + kategoriTerbesar : '-';
}

// BAGIAN 11: PIE CHART
// ============================================

let chartInstance = null;

// Inisialisasi Chart.js
function inisialisasiChart() {
    const ctx = document.getElementById('pieChart').getContext('2d');
    const perKategori = hitungPerKategori();
    
    // Hanya ambil kategori yang memiliki data > 0
    const labels = [];
    const data = [];
    const bgColors = [];
    
    if (perKategori['Makanan'] > 0) {
        labels.push('Makanan');
        data.push(perKategori['Makanan']);
        bgColors.push('#FF6B6B');
    }
    if (perKategori['Transportasi'] > 0) {
        labels.push('Transportasi');
        data.push(perKategori['Transportasi']);
        bgColors.push('#4ECDC4');
    }
    if (perKategori['Hiburan'] > 0) {
        labels.push('Hiburan');
        data.push(perKategori['Hiburan']);
        bgColors.push('#FFE66D');
    }
    
    // Jika tidak ada data
    if (data.length === 0) {
        const container = document.querySelector('.chart-container');
        container.innerHTML = '<div class=\"chart-kosong\">Belum ada data transaksi untuk ditampilkan</div>';
        return;
    }
    
    // Jika chart sudah ada, destroy terlebih dahulu
    if (chartInstance) {
        chartInstance.destroy();
    }
    
    chartInstance = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: labels,
            datasets: [{
                data: data,
                backgroundColor: bgColors,
                borderColor: '#fff',
                borderWidth: 2
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: false,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        font: {
                            size: 12
                        },
                        padding: 15,
                        boxWidth: 15
                    }
                },
                tooltip: {
                    callbacks: {
                        label: function(context) {
                            const label = context.label || '';
                            const value = formatRupiah(context.parsed);
                            return label + ': ' + value;
                        }
                    }
                }
            }
        }
    });
}

// Update chart saat ada perubahan data
function updateChart() {
    const container = document.querySelector('.chart-container');
    const perKategori = hitungPerKategori();
    const totalData = perKategori['Makanan'] + perKategori['Transportasi'] + perKategori['Hiburan'];
    
    if (totalData === 0) {
        container.innerHTML = '<div class=\"chart-kosong\">Belum ada data transaksi untuk ditampilkan</div>';
        if (chartInstance) {
            chartInstance.destroy();
            chartInstance = null;
        }
        return;
    }
    
    // Jika sebelumnya kosong tapi sekarang ada data
    if (chartInstance === null) {
        const canvas = document.createElement('canvas');
        canvas.id = 'pieChart';
        container.innerHTML = '';
        container.appendChild(canvas);
        inisialisasiChart();
        return;
    }
    
    // Update data chart yang sudah ada
    const labels = [];
    const data = [];
    const bgColors = [];
    
    if (perKategori['Makanan'] > 0) {
        labels.push('Makanan');
        data.push(perKategori['Makanan']);
        bgColors.push('#FF6B6B');
    }
    if (perKategori['Transportasi'] > 0) {
        labels.push('Transportasi');
        data.push(perKategori['Transportasi']);
        bgColors.push('#4ECDC4');
    }
    if (perKategori['Hiburan'] > 0) {
        labels.push('Hiburan');
        data.push(perKategori['Hiburan']);
        bgColors.push('#FFE66D');
    }
    
    chartInstance.data.labels = labels;
    chartInstance.data.datasets[0].data = data;
    chartInstance.data.datasets[0].backgroundColor = bgColors;
    chartInstance.update();
}

// BAGIAN 12: DARK MODE
// ============================================

// Load tema dari localStorage
function muatTema() {
    const tema = localStorage.getItem('tema') || 'light';
    if (tema === 'dark') {
        document.body.classList.add('dark-mode');
        document.getElementById('tombolDarkMode').textContent = '☀️ Light Mode';
    }
}

// Simpan pilihan tema
function simpanTema(tema) {
    localStorage.setItem('tema', tema);
}

// Toggle dark mode
function toggleDarkMode() {
    document.body.classList.toggle('dark-mode');
    
    if (document.body.classList.contains('dark-mode')) {
        simpanTema('dark');
        document.getElementById('tombolDarkMode').textContent = '☀️ Light Mode';
    } else {
        simpanTema('light');
        document.getElementById('tombolDarkMode').textContent = '🌙 Dark Mode';
    }
    
    // Update chart dengan tema baru (jika perlu)
    if (chartInstance) {
        updateChart();
    }
}

// BAGIAN 13: EVENT LISTENERS & INITIALIZATION
// ============================================

document.addEventListener('DOMContentLoaded', function() {
    // Load data dan tema saat halaman dibuka
    muatDataDariLocalStorage();
    muatTema();
    
    // Render semua UI
    tampilkanDaftarPengeluaran();
    hitungDanTampilkanTotal();
    hitungDanTampilkanBulanan();
    inisialisasiChart();
    
    // Form submission
    document.getElementById('formPengeluaran').addEventListener('submit', function(e) {
        e.preventDefault();
        
        const nama = document.getElementById('namaBarang').value;
        const nominal = document.getElementById('nominalBarang').value;
        const kategori = document.getElementById('kategoriBarang').value;
        
        if (validasiForm(nama, nominal, kategori)) {
            tambahPengeluaran(nama, nominal, kategori);
            
            // Reset form
            this.reset();
            
            // Update UI
            tampilkanDaftarPengeluaran();
            hitungDanTampilkanTotal();
            hitungDanTampilkanBulanan();
            updateChart();
            
            tampilkanPesan('Transaksi berhasil ditambahkan!', 'sukses');
        } else {
            tampilkanPesan('Mohon periksa kembali input Anda', 'error');
        }
    });
    
    // Sorting transaksi
    document.getElementById('urutanTransaksi').addEventListener('change', function(e) {
        urutanTerkini = e.target.value;
        simpanDataKeLocalStorage();
        tampilkanDaftarPengeluaran();
    });
    
    // Dark mode toggle
    document.getElementById('tombolDarkMode').addEventListener('click', toggleDarkMode);
});
