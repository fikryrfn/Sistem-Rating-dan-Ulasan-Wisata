// ===== DATA =====
var namaDestinasi = {
    1: 'Pantai Kuta',
    2: 'Candi Borobudur',
    3: 'Raja Ampat',
    4: 'Kawah Ijen',
    5: 'Danau Toba',
    6: 'Prambanan',
    7: 'Labuan Bajo',
    8: 'Taman Nasional Bromo',
    9: 'Keraton Yogyakarta',
    10: 'Pantai Pink',
    11: 'Tana Toraja',
    12: 'Gili Trawangan'
};

var labelRating = ['', 'Sangat Buruk 😞', 'Kurang Memuaskan 😐', 'Cukup Baik 🙂', 'Bagus! 😊', 'Luar Biasa! 🤩'];

var ulasanData = {};
var ratingTerpilih = 0;
var allUlasan = [];

// ===== INIT =====
window.onload = function () {
    var today = new Date().toISOString().split('T')[0];
    document.getElementById('tanggal_input').value = today;

    // hover bintang
    var stars = document.querySelectorAll('#star-rating .star');
    stars.forEach(function(s, i) {
        s.addEventListener('mouseover', function() {
            stars.forEach(function(x, j) { x.classList.toggle('active', j <= i); });
        });
        s.addEventListener('mouseout', function() {
            stars.forEach(function(x, j) { x.classList.toggle('active', j < ratingTerpilih); });
        });
    });

    updateStats();
};

// ===== PILIH DESTINASI DARI TABEL =====
function pilihDestinasi(id, nama) {
    document.getElementById('destinasi_select').value = id;
    document.getElementById('form-ulasan').scrollIntoView({ behavior: 'smooth', block: 'start' });
}

// ===== SET RATING BINTANG =====
function setRating(val) {
    ratingTerpilih = val;
    document.getElementById('rating_value').value = val;
    document.getElementById('rating-label').textContent = labelRating[val];

    var stars = document.querySelectorAll('#star-rating .star');
    stars.forEach(function(s, i) {
        s.classList.toggle('active', i < val);
    });
}

// ===== SUBMIT ULASAN =====
function submitUlasan(event) {
    // Mencegah halaman web melakukan refresh otomatis saat form disubmit
    event.preventDefault();

    // Mengambil nilai dari form
    var nama     = document.getElementById('nama_input').value.trim();
    var destId   = parseInt(document.getElementById('destinasi_select').value);
    var rating   = ratingTerpilih;
    var komentar = document.getElementById('komentar_input').value.trim();
    var tanggal  = document.getElementById('tanggal_input').value;

    if (!destId) {
        alert('Silakan pilih destinasi wisata terlebih dahulu!');
        return;
    }
    if (rating === 0) {
        alert('Silakan berikan rating bintang terlebih dahulu!');
        return;
    }

    // Menampilkan pop-up alert konfirmasi
    alert('Halo ' + nama + ', ulasanmu untuk ' + namaDestinasi[destId] + ' berhasil dikirim! Terima kasih 😊');

    // Simpan ulasan
    if (!ulasanData[destId]) ulasanData[destId] = [];
    var ulasan = { nama: nama, destId: destId, rating: rating, komentar: komentar, tanggal: tanggal };
    ulasanData[destId].push(ulasan);
    allUlasan.push(ulasan);

    // Update tampilan
    updateRatingTabel(destId);
    renderUlasanList();
    updateStats();

    // Mengosongkan form setelah disubmit
    resetForm();

    // Scroll ke daftar ulasan
    setTimeout(function() {
        document.getElementById('section-ulasan-list').scrollIntoView({ behavior: 'smooth', block: 'start' });
    }, 300);
}

// ===== UPDATE RATING DI TABEL =====
function updateRatingTabel(destId) {
    var daftarUlasan = ulasanData[destId];
    if (!daftarUlasan || daftarUlasan.length === 0) return;

    var avg = daftarUlasan.reduce(function(s, u) { return s + u.rating; }, 0) / daftarUlasan.length;
    var rounded = Math.round(avg);
    var starsStr = '★'.repeat(rounded) + '☆'.repeat(5 - rounded);

    var cell = document.getElementById('rating-' + destId);
    if (cell) {
        cell.innerHTML = '<span class="stars">' + starsStr + '</span> <strong style="color:#004a87">' + avg.toFixed(1) + '</strong> <em>(' + daftarUlasan.length + ' ulasan)</em>';
    }
}

// ===== RENDER DAFTAR ULASAN =====
function renderUlasanList() {
    var container = document.getElementById('ulasan-list');

    if (allUlasan.length === 0) {
        container.innerHTML = '<div class="empty-state"><span>🗺️</span><p>Belum ada ulasan. Jadilah yang pertama!</p></div>';
        return;
    }

    var sorted = allUlasan.slice().reverse();
    var html = '';
    sorted.forEach(function(u) {
        var starsHtml = '★'.repeat(u.rating) + '☆'.repeat(5 - u.rating);
        var inisial = u.nama.charAt(0).toUpperCase();
        var tgl = u.tanggal ? formatTanggal(u.tanggal) : '';
        html += '<div class="ulasan-card">'
            + '<div class="ulasan-avatar">' + inisial + '</div>'
            + '<div class="ulasan-body">'
            + '<div class="ulasan-header">'
            + '<span class="ulasan-nama">' + escapeHtml(u.nama) + '</span>'
            + '<span class="ulasan-destinasi">' + namaDestinasi[u.destId] + '</span>'
            + '<span class="ulasan-stars">' + starsHtml + '</span>'
            + '</div>'
            + '<p class="ulasan-teks">' + escapeHtml(u.komentar) + '</p>'
            + '<span class="ulasan-tanggal">📅 Berkunjung: ' + tgl + '</span>'
            + '</div></div>';
    });
    container.innerHTML = html;
}

// ===== UPDATE STATISTIK =====
function updateStats() {
    document.getElementById('stat-ulasan').textContent = allUlasan.length;
    if (allUlasan.length > 0) {
        var avg = allUlasan.reduce(function(s, u) { return s + u.rating; }, 0) / allUlasan.length;
        document.getElementById('stat-rating').textContent = avg.toFixed(1) + ' ★';
    } else {
        document.getElementById('stat-rating').textContent = '—';
    }
}

// ===== RESET FORM =====
function resetForm() {
    document.getElementById('nama_input').value = '';
    document.getElementById('destinasi_select').value = '';
    document.getElementById('komentar_input').value = '';
    ratingTerpilih = 0;
    document.getElementById('rating_value').value = 0;
    document.getElementById('rating-label').textContent = 'Belum dipilih';
    document.querySelectorAll('#star-rating .star').forEach(function(s) { s.classList.remove('active'); });
}

// ===== HELPER =====
function escapeHtml(str) {
    return str.replace(/&/g,'&amp;').replace(/</g,'&lt;').replace(/>/g,'&gt;').replace(/"/g,'&quot;');
}

function formatTanggal(str) {
    var d = new Date(str + 'T00:00:00');
    return d.toLocaleDateString('id-ID', { day: 'numeric', month: 'long', year: 'numeric' });
}

// ===== SLIDER =====
var currentSlide = 0;
var slides = document.querySelectorAll('.slide');
var dots   = document.querySelectorAll('.dot');
var autoplayTimer;

function showSlide(index) {
    slides[currentSlide].classList.remove('active');
    dots[currentSlide].classList.remove('active');
    currentSlide = (index + slides.length) % slides.length;
    slides[currentSlide].classList.add('active');
    dots[currentSlide].classList.add('active');
}

function moveSlide(dir) {
    showSlide(currentSlide + dir);
    resetAutoplay();
}

function goToSlide(index) {
    showSlide(index);
    resetAutoplay();
}

function startAutoplay() {
    autoplayTimer = setInterval(function() { showSlide(currentSlide + 1); }, 4500);
}

function resetAutoplay() {
    clearInterval(autoplayTimer);
    startAutoplay();
}

startAutoplay();
