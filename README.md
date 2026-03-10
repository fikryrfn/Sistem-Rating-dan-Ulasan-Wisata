Struktur Dasar Halaman HTML

    <!DOCTYPE html>
    <html lang="id">
    head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>WisataRate</title>
    <link rel="stylesheet" href="style.css">
    </head>
    <body>

    <div class="container">
    <h1>WisataRate</h1>
    <p>Temukan dan bagikan pengalaman wisata terbaik Anda</p>
    </div>

    </body>
    </html>

Kode <!DOCTYPE html> digunakan untuk mendeklarasikan bahwa dokumen menggunakan standar HTML5 sehingga browser dapat menampilkan halaman dengan benar. Tag html lang="id" menentukan bahasa utama halaman. Bagian <head> berisi konfigurasi halaman seperti meta charset="UTF-8" untuk memastikan karakter teks dapat ditampilkan dengan benar dan meta name="viewport" untuk menyesuaikan tampilan halaman pada berbagai ukuran layar. Tag <title> menampilkan judul halaman pada tab browser. Elemen link rel="stylesheet" href="style.css" digunakan untuk menghubungkan halaman HTML dengan file CSS. Bagian <body> berisi seluruh konten yang akan ditampilkan pada halaman website. Elemen div class="container" digunakan sebagai wadah utama konten, sedangkan h1 menampilkan judul website dan p menampilkan deskripsi singkat halaman


Struktur Slider Gambar

    <div class="slider">

    <div class="slide active">
    <img src="img/bali.jpg" alt="Bali">
    </div>

    <div class="slide">
    <img src="img/rajaampat.jpg" alt="Raja Ampat">
    </div>

    <div class="slide">
    <img src="img/bromo.jpg" alt="Bromo">
    </div>

    <button class="prev">&#10094;</button>
    <button class="next">&#10095;</button>

    <div class="dots">
    <span class="dot active"></span>
    <span class="dot"></span>
    <span class="dot"></span>
    </div>

    </div>

Elemen div class="slider" digunakan sebagai container utama yang menampung seluruh elemen slider. Setiap gambar ditempatkan di dalam div class="slide" yang berfungsi sebagai satu tampilan gambar pada slider. Class active digunakan untuk menentukan gambar pertama yang akan ditampilkan saat halaman dimuat. Tag img digunakan untuk menampilkan gambar destinasi wisata, di mana atribut src menunjukkan lokasi file gambar dan atribut alt memberikan teks alternatif jika gambar tidak dapat dimuat. Tombol button class="prev" dan button class="next" digunakan untuk berpindah ke gambar sebelumnya atau berikutnya. Simbol &#10094; dan &#10095; digunakan untuk menampilkan ikon panah navigasi. Elemen div class="dots" berfungsi sebagai wadah indikator slide, sedangkan span class="dot" menampilkan titik indikator jumlah slide dan class active menandai slide yang sedang aktif

Tabel Daftar Destinasi Wisata


    <table>
    <thead>
    <tr>
    <th>No</th>
    <th>Destinasi</th>
    <th>Kategori</th>
    <th>Lokasi</th>
    <th>Rating</th>
    <th>Aksi</th>
    </tr>
    </thead>

    <tbody>

    <tr>
    <td>1</td>
    <td>Bali</td>
    <td>Pantai</td>
    <td>Bali</td>
    <td>4.8</td>
    <td><button class="btn-ulasan">+ Ulasan</button></td>
    </tr>

    <tr>
    <td>2</td>
    <td>Raja Ampat</td>
    <td>Laut</td>
    <td>Papua Barat</td>
    <td>4.9</td>
    <td><button class="btn-ulasan">+ Ulasan</button></td>
    </tr>

    <tr>
    <td>3</td>
    <td>Gunung Bromo</td>
    <td>Gunung</td>
    <td>Jawa Timur</td>
    <td>4.7</td>
    <td><button class="btn-ulasan">+ Ulasan</button></td>
    </tr>

    </tbody>
    </table>

Tag table digunakan sebagai wadah utama untuk menampilkan data destinasi wisata dalam bentuk tabel. Bagian <thead> berfungsi untuk menampilkan judul kolom tabel seperti nomor, destinasi, kategori, lokasi, rating, dan aksi. Tag <tr> digunakan untuk membuat baris tabel, sedangkan <th> digunakan untuk membuat judul kolom. Bagian <tbody> digunakan untuk menampilkan isi data tabel. Tag <td> digunakan untuk menampilkan data pada setiap kolom di dalam baris tabel. Tombol button class="btn-ulasan" berfungsi sebagai tombol aksi yang dapat digunakan pengguna untuk memberikan ulasan terhadap destinasi wisata yang dipilih

Form Pengiriman Ulasan

    <form id="reviewForm">
    
    <label for="nama">Nama</label>
    <input type="text" id="nama" name="nama" placeholder="Masukkan nama Anda" required>
    
    <label for="destinasi">Pilih Destinasi</label>
    <select id="destinasi" name="destinasi" required>
    <option value="">Pilih destinasi</option>
    <option value="Bali">Bali</option>
    <option value="Raja Ampat">Raja Ampat</option>
    <option value="Gunung Bromo">Gunung Bromo</option>
    </select>
    
    <label for="rating">Rating</label>
    <select id="rating" name="rating">
    <option value="5">5 Bintang</option>
    <option value="4">4 Bintang</option>
    <option value="3">3 Bintang</option>
    <option value="2">2 Bintang</option>
    <option value="1">1 Bintang</option>
    </select>
    
    <label for="komentar">Komentar</label>
    <textarea id="komentar" name="komentar" placeholder="Tulis pengalaman Anda"></textarea>
    
    <label for="tanggal">Tanggal Kunjungan</label>
    <input type="date" id="tanggal" name="tanggal">
    
    <button type="submit">Kirim Ulasan</button>
    
    </form>

Tag form digunakan sebagai wadah untuk mengumpulkan data ulasan dari pengguna. Elemen label> digunakan untuk memberikan keterangan pada setiap input form. Input <input type="text" digunakan untuk memasukkan nama pengguna, di mana atribut placeholder menampilkan teks petunjuk dan atribut required memastikan kolom harus diisi sebelum form dikirim. Elemen select> digunakan untuk menampilkan daftar pilihan destinasi wisata serta rating yang dapat dipilih pengguna. Setiap pilihan ditampilkan menggunakan tag option>. Elemen <textarea> digunakan untuk menuliskan komentar atau pengalaman pengunjung. Input <input type="date" digunakan untuk memilih tanggal kunjungan. Tombol button type="submit" digunakan untuk mengirimkan data ulasan yang telah diisi oleh pengguna

contoh pengaturan CSS

    body {
    font-family: Arial, sans-serif;
    background-color: #f4f4f4;
    margin: 0;
    padding: 0;
    }
    
    .container {
    max-width: 1000px;
    margin: auto;
    padding: 20px;
    }
    
    .slider {
    position: relative;
    max-width: 100%;
    overflow: hidden;
    }
    
    .slide {
    display: none;
    }
    
    .slide.active {
    display: block;
    }
    
    button {
    background-color: #007bff;
    color: white;
    padding: 10px 15px;
    border: none;
    border-radius: 5px;
    cursor: pointer;
    }
    
    button:hover {
    background-color: #0056b3;
    }

Selector body digunakan untuk mengatur gaya dasar halaman seperti jenis font, warna latar belakang, serta menghilangkan margin dan padding bawaan browser. Class .container digunakan untuk mengatur lebar maksimum konten dan memposisikan konten di tengah halaman menggunakan margin: auto. Class .slider digunakan untuk mengatur posisi dan area tampilan slider. Class .slide mengatur agar setiap gambar slide tidak ditampilkan secara bersamaan dengan display: none. Class .slide.active digunakan untuk menampilkan slide yang sedang aktif dengan display: block. Selector button digunakan untuk mengatur tampilan tombol seperti warna latar belakang, warna teks, jarak dalam tombol, serta bentuk sudut tombol. Selector button:hover digunakan untuk mengubah warna tombol ketika kursor diarahkan ke tombol

Fungsi JavaScript

    document.getElementById("reviewForm").addEventListener("submit", function(e){
    
    e.preventDefault();
    
    let nama = document.getElementById("nama").value;
    let destinasi = document.getElementById("destinasi").value;
    let rating = document.getElementById("rating").value;
    let komentar = document.getElementById("komentar").value;
    let tanggal = document.getElementById("tanggal").value;
    
    alert(
    "Terima kasih " + nama +
    " telah memberikan rating " + rating +
    " untuk destinasi " + destinasi
    );
    
    });

Perintah document.getElementById("reviewForm") digunakan untuk mengambil elemen form berdasarkan id yang dimiliki. Fungsi addEventListener("submit") digunakan untuk mendeteksi ketika form dikirim oleh pengguna. Perintah e.preventDefault() digunakan untuk mencegah halaman melakukan refresh ketika form dikirim. Variabel nama, destinasi, rating, komentar, dan tanggal digunakan untuk mengambil nilai dari setiap input form yang telah diisi pengguna. Fungsi alert() digunakan untuk menampilkan pesan konfirmasi yang berisi nama pengguna, rating yang diberikan, serta destinasi wisata yang dipilih.
