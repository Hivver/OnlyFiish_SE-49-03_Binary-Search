# Perbandingan penggunaan Algoritma rekursif dan interatif dalam binary search
 
**Kelompok:** OnlyFish

**Kelas:** SE-49-03
 
**Anggota:**
 
| No | Nama | NIM |
|----|------|-----|
| 1 | Muhammad Kaysan Ahyan | 103022500004 |
| 2 | Hafidz Muhammad Husna Arrosyid | 103022530011 |
| 3 | Fasha Azhi Putra | 103022530020 |

## Deskripsi Studi Kasus

Dalam system pemrosesan data transaksi setiap hari, data transaksi sering kali masuk secara tidak teratur atau berantakan. Sebelum data dianalisis, data tersebut perlu dirapihkan secara terurut baik secara naik maupun menurun.

Permasalahan utama adalah Ketika volume data meningkat dari skala kecil ke skala yang lebih besar. Pemilihan algoritma pengurutan yang kurang tepat dapat menyebabkan lonjakan running time, respons yang lambat, dan pemakaian serta memembani pemakaian CPU. Oleh sebab itu, kelompok kami membuat algoritma pengurutan untuk membandingkan algoritma berbeda, melihat efisien dan karakteristik kompleksitas waktu yang berbeda.

## Deskripsi Pemilihan Algoritma

Kelompok kami menggunakan algoritma binary search dalam tugas kami. Binary Search (pencarian biner) adalah algoritma pencarian pada data yang sudah terurut (sorted) dengan cara membagi ruang pencarian menjadi dua bagian secara berulang pada setiap langkah. Pada studi kasus dataset e-commerce dan ritel Amazon yang berjumlah lebih dari 100.000 data, Binary Search memungkinkan pencarian suatu record atau nilai kunci tertentu (seperti ID produk, kode item, atau harga yang sudah diurutkan) hanya dalam sekitar 2(100.000)17 langkah maksimum karena ruang pencarian selalu dibagi dua di setiap tahap. Dibandingkan memeriksa data satu per satu yang bisa mencapai ratusan ribu langkah, pendekatan berorde O(n) ini menjaga waktu pencarian tetap sangat cepat dan landai meskipun ukuran data Amazon terus bertambah besar. Selain itu, membandingkan versi iteratif dan rekursif dari Binary Search pada dataset berukuran besar ini membantu melihat perbedaan nyata antara efisiensi waktu O(n) dengan biaya tambahan pemakaian memori call stack pada rekursi serta kebutuhan pengurutan data terlebih dahulu sebelum pencarian dilakukan


## Cara Instalasi dan Menjalankan Aplikasi
 
Aplikasi ini hanya bisa dijalankan lewat **Live Server** atau lewat **link Vercel**.
 
### Opsi 1: Lewat Link Vercel (tanpa instalasi)
 
Buka aplikasi langsung di browser:
 
[https://onlyfiishse-49-03binary-search-src.vercel.app/](https://onlyfiishse-49-03binary-search-src.vercel.app/)
 
### Opsi 2: Lewat Live Server (lokal)
 
1. Clone repository ini:
 
   ```bash
   git clone https://github.com/fashaap/OnlyFiish_SE-49-03_Binary-Search.git
   ```
 
2. Masuk ke folder project:
 
   ```bash
   cd OnlyFiish_SE-49-03_Binary-Search
   ```
 
3. Buka folder project di **Visual Studio Code**.
4. Install ekstensi **Live Server** (oleh Ritwick Dey) dari tab Extensions.
5. Buka folder `src`, klik kanan pada file `index.html`, lalu pilih **Open with Live Server**.
6. Aplikasi akan terbuka otomatis di browser, biasanya di `http://127.0.0.1:5500`.
 
> **Catatan:** Aplikasi tidak bisa dijalankan dengan membuka file `index.html` langsung (klik dua kali). Gunakan Live Server atau link Vercel di atas.

## Grafik Perbandingan Running Time
<p align="center">
 <img src="screenshot/GRAFIK.png" alt="Grafik Perbandingan Running Time" width="600">
</p>

## Hasil Analisis Kelas Algoritma

### 1. Pembacaan Data pada Grafik & Tabel

**Best Case (Iteratif vs. Rekursif):**

- Nilainya sangat kecil dan berada di kisaran 0,000010ms hingga 0,000120ms di seluruh ukuran n (100 sampai 100.000).
- Ini sesuai teori karena pada kondisi terbaik (target langsung ditemukan di tengah pada percobaan pertama), kedua algoritma berhenti dalam O(1) langkah.

**Worst Case Rekursif:**

- Cenderung naik secara bertahap dari 0,000390ms (n=100) hingga mencapai 0,001440ms (n=100.000).
- Kenaikannya relatif landai meski ukuran data naik 1.000 lipat (100100.000), mencerminkan pertumbuhan logaritmik O(n), dengan tambahan waktu konstan/kecil akibat pemanggilan fungsi rekursif (call stack).

**Worst Case Iteratif:**

- Berada di kisaran 0,000090ms hingga 0,000930ms (di n=100.000 tercatat 0,000300ms).
- Secara umum lebih rendah dibanding Worst Case Rekursif karena tidak ada overhead pemanggilan fungsi berulang, meskipun pada ukuran waktu yang sangat kecil (sub-mikrodetik/ratusan nanodetik) masih terlihat fluktuasi kecil (noise pengukuran) antar titik n seperti pada n=10.000 dan n=100.000.

### 2. Kesesuaian Hasil Empiris dengan Teori Kompleksitas

**Laju pertumbuhan logaritmik (O(n)):**

Ketika ukuran data meningkat dari 100 menjadi 100.000, waktu eksekusi tidak melonjak ratusan atau ribuan kali lipat seperti algoritma O(n) atau O(n2), melainkan tetap berada pada orde ribuan milidetik yang sangat kecil (0,0003–0,0014ms).

**Iteratif vs. Rekursif:**

- Keduanya memiliki kompleksitas waktu yang sama pada average dan worst case, yaitu (n) (atau O(n)), dan best case (1).
- Perbedaan praktisnya terletak pada memori dan overhead eksekusi: versi iteratif menggunakan ruang tambahan O(1) tanpa call stack, sedangkan versi rekursif menggunakan ruang call stack O(n) dan sedikit overhead pemanggilan fungsi yang tampak pada tren garis Worst Case Rekursif yang lebih tinggi.

### 3. Cara Menempatkannya di Kerangka Laporan (README.md)

- **Poin 6 (Screenshot aplikasi berjalan):** Tampilkan tampilan aplikasi saat benchmark berjalan (100 - 100.000 Data) dan jelaskan bahwa pengujian mengukur rata-rata waktu eksekusi (ms) untuk best case dan worst case kedua versi Binary Search.
- **Poin 7 (Grafik running time):** Gunakan gambar grafik + tabel hasil uji ini sebagai bukti visual perbandingan antara Best Case dan Worst Case (Iteratif vs. Rekursif) pada rentang n=100 hingga 100.000.
- **Poin 9 (Analisis perbandingan):** Hubungkan langsung angka pada tabel (misalnya 0,000300ms vs. 0,001440ms di n=100.000) dengan teori O(n), overhead rekursi, serta fluktuasi pengukuran pada skala waktu yang sangat kecil.

## Referensi

1. Amazon Products Dataset 2023 (Kaggle) — [kaggle.com/datasets/asaniczka/amazon-products-dataset-2023-1-4m-products](https://kaggle.com/datasets/asaniczka/amazon-products-dataset-2023-1-4m-products)
