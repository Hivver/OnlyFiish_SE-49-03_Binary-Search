let dataProduk = [];
let dataPratinjau = [];
let halamanSekarang = 1;
const barisPerHalaman = 20;
let grafikBenchmark = null;
let arahUrut = "asc";
let cacheUrut = { key: null, arah: null, data: null };

function bacaCSV() {
  return new Promise((resolve, reject) => {
    if (typeof Papa === "undefined") {
      reject(new Error("Library PapaParse belum termuat. Cek koneksi internet/CDN."));
      return;
    }

    Papa.parse("data/amazon_products.csv", {
      download: true,
      skipEmptyLines: true,
      complete: (res) => {
        const produk = [];
        for (let i = 0; i < res.data.length; i++) {
          const kolom = res.data[i];
          if (i === 0 && String(kolom[1] || "").trim().toLowerCase() === "title") {
            continue;
          }
          produk.push({
            asin: String(kolom[0] || "").trim(),
            title: String(kolom[1] || "").trim(),
            imgUrl: String(kolom[2] || "").trim(),
            stars: Number(kolom[4]) || 0,
            reviews: Number(kolom[5]) || 0,
            price: Number(kolom[6]) || 0,
            listPrice: Number(kolom[7]) || 0
          });
        }
        resolve(produk);
      },
      error: (err) => {
        reject(new Error("Gagal membaca CSV: " + (err?.message || "404 / file tidak ditemukan")));
      }
    });
  });
}

function tampilkanStatus(teks, warna) {
  if (warna === "danger") {
    console.error(teks);
  } else if (warna === "warning") {
    console.warn(teks);
  } else {
    console.log(teks);
  }
}

function salinDataManual(sumber) {
  const hasil = new Array(sumber.length);
  for (let i = 0; i < sumber.length; i++) {
    hasil[i] = sumber[i];
  }
  return hasil;
}

function ambilDataTerurut(key, arah) {
  if (cacheUrut.data && cacheUrut.key === key && cacheUrut.arah === arah) {
    return cacheUrut.data;
  }
  const data = salinDataManual(dataProduk);
  selectionSort(data, key, arah);
  cacheUrut = { key: key, arah: arah, data: data };
  return data;
}

function perbaruiTombolUrut() {
  const btnAsc = document.getElementById("btnAsc");
  const btnDesc = document.getElementById("btnDesc");
  if (!btnAsc || !btnDesc) return;

  btnAsc.classList.toggle("btn-primary", arahUrut === "asc");
  btnAsc.classList.toggle("btn-outline-primary", arahUrut !== "asc");
  btnAsc.classList.toggle("active", arahUrut === "asc");

  btnDesc.classList.toggle("btn-primary", arahUrut === "desc");
  btnDesc.classList.toggle("btn-outline-primary", arahUrut !== "desc");
  btnDesc.classList.toggle("active", arahUrut === "desc");
}

function ubahArahUrut(arah) {
  arahUrut = arah;
  perbaruiTombolUrut();
  perbaruiPratinjauTerurut();
}

function tampilkanPratinjau(produk) {
  dataPratinjau = produk;
  const tb = document.getElementById("tabelPratinjau");
  const totalHalaman = Math.max(1, Math.ceil(dataPratinjau.length / barisPerHalaman));

  if (halamanSekarang < 1) halamanSekarang = 1;
  if (halamanSekarang > totalHalaman) halamanSekarang = totalHalaman;

  const mulai = (halamanSekarang - 1) * barisPerHalaman;
  const akhir = Math.min(mulai + barisPerHalaman, dataPratinjau.length);

  let rows = "";
  for (let i = mulai; i < akhir; i++) {
    const p = dataPratinjau[i];
    rows += `<tr><td>${i + 1}</td><td>${p.title}</td><td>${p.price}</td><td>${p.stars}</td><td>${p.reviews}</td></tr>`;
  }
  tb.innerHTML = rows;

  document.getElementById("infoTotalData").textContent = dataPratinjau.length.toLocaleString("id-ID");
  document.getElementById("infoHalaman").textContent = `Halaman ${halamanSekarang} / ${totalHalaman.toLocaleString("id-ID")}`;
  document.getElementById("btnPrev").disabled = halamanSekarang === 1;
  document.getElementById("btnNext").disabled = halamanSekarang === totalHalaman;
}

function gantiHalaman(arah) {
  halamanSekarang += arah;
  tampilkanPratinjau(dataPratinjau);
}

function perbaruiPratinjauTerurut() {
  if (dataProduk.length === 0) return;
  const key = document.getElementById("sortBy").value;
  const dataTerurut = ambilDataTerurut(key, arahUrut);
  halamanSekarang = 1;
  tampilkanPratinjau(dataTerurut);
}

function inisialisasiGrafik() {
  if (typeof Chart === "undefined") {
    throw new Error("Library Chart.js belum termuat. Cek koneksi internet/CDN.");
  }
  const canvas = document.getElementById("benchmarkChart");
  if (!canvas) return;
  const ctx = canvas.getContext("2d");
  if (grafikBenchmark) {
    grafikBenchmark.destroy();
  }
  grafikBenchmark = new Chart(ctx, {
    type: "line",
    data: {
      labels: ["100", "1.000", "5.000", "10.000", "50.000", "100.000"],
      datasets: [
        {
          label: "Best Case Iteratif",
          data: [],
          borderColor: "#198754",
          backgroundColor: "#198754",
          borderWidth: 2,
          pointRadius: 3,
          tension: 0.2
        },
        {
          label: "Best Case Rekursif",
          data: [],
          borderColor: "#0d6efd",
          backgroundColor: "#0d6efd",
          borderWidth: 2,
          pointRadius: 3,
          tension: 0.2
        },
        {
          label: "Worst Case Iteratif",
          data: [],
          borderColor: "#fd7e14",
          backgroundColor: "#fd7e14",
          borderWidth: 2,
          borderDash: [5, 5],
          pointRadius: 3,
          tension: 0.2
        },
        {
          label: "Worst Case Rekursif",
          data: [],
          borderColor: "#dc3545",
          backgroundColor: "#dc3545",
          borderWidth: 2,
          borderDash: [5, 5],
          pointRadius: 3,
          tension: 0.2
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      interaction: {
        mode: "index",
        intersect: false
      },
      plugins: {
        title: {
          display: true,
          text: "Perbandingan Running Time Binary Search (Iteratif vs Rekursif)"
        },
        legend: {
          position: "top"
        },
        tooltip: {
          callbacks: {
            label: (context) => `${context.dataset.label}: ${Number(context.raw).toFixed(6)} ms`
          }
        }
      },
      scales: {
        x: { title: { display: true, text: "Ukuran Data (n)" } },
        y: { title: { display: true, text: "Rata-rata Waktu (ms)" }, beginAtZero: true }
      }
    }
  });
}

function renderDetailProduk(dataTerurut, indeks, target, key, labelAlgoritma) {
  if (indeks < 0) {
    return `Produk dengan nilai <strong>${target}</strong> pada kolom <code>${key}</code> <span class="text-danger">tidak ditemukan</span> (${labelAlgoritma}).`;
  }

  const p = dataTerurut[indeks];
  const gambarHtml = p.imgUrl
    ? `<img src="${p.imgUrl}" alt="${p.title}" class="img-thumbnail flex-shrink-0" style="width: 52px; height: 52px; object-fit: contain;" onerror="this.style.display='none'">`
    : "";

  return `
    <div class="d-flex gap-2 align-items-start">
      ${gambarHtml}
      <div class="small text-muted" style="min-width: 0;">
        <div class="fw-semibold text-dark text-truncate" title="${p.title}">${p.title}</div>
        <div>Harga: <strong>${p.price}</strong> | Rating: <strong>${p.stars}</strong></div>
        <div>Ulasan: <strong>${p.reviews}</strong> | Indeks: <strong>${indeks}</strong></div>
      </div>
    </div>`;
}

function jalankanPencarian() {
  if (dataProduk.length === 0) return alert("Data produk belum dimuat.");
  const key = document.getElementById("sortBy").value;
  const rawTarget = document.getElementById("inputTarget").value.trim();
  const target = Number(rawTarget);
  if (rawTarget === "" || !Number.isFinite(target)) return alert("Masukkan target yang valid");

  const dataTerurut = ambilDataTerurut(key, arahUrut);

  const hasilUkur = ukurPencarian(dataTerurut, target, key, arahUrut);
  const indeksIter = hasilUkur.indeksIteratif;
  const indeksRek = hasilUkur.indeksRekursif;

  document.getElementById("statusIter").textContent = indeksIter < 0 ? "Tidak ditemukan" : "Ditemukan";
  document.getElementById("statusRek").textContent = indeksRek < 0 ? "Tidak ditemukan" : "Ditemukan";
  document.getElementById("indeksIter").textContent = indeksIter;
  document.getElementById("indeksRek").textContent = indeksRek;
  document.getElementById("waktuIter").textContent = hasilUkur.waktuIteratif.toFixed(6);
  document.getElementById("waktuRek").textContent = hasilUkur.waktuRekursif.toFixed(6);

  document.getElementById("detailProdukIter").innerHTML = renderDetailProduk(
    dataTerurut,
    indeksIter,
    target,
    key,
    "Iteratif"
  );
  document.getElementById("detailProdukRek").innerHTML = renderDetailProduk(
    dataTerurut,
    indeksRek,
    target,
    key,
    "Rekursif"
  );

  document.getElementById("belumData").classList.add("d-none");
  document.getElementById("hasilContainer").classList.remove("d-none");
}
function jalankanBenchmark() {
  if (dataProduk.length === 0) return;
  const key = document.getElementById("sortBy").value;
  const hasil = hitungBenchmark(ambilDataTerurut(key, arahUrut), key, arahUrut);

  document.getElementById("tabelBenchmark").innerHTML = hasil.map(item => `
    <tr>
      <td>${item.jumlah.toLocaleString("id-ID")}</td>
      <td>${item.iteratifAda.toFixed(6)}</td>
      <td>${item.rekursifAda.toFixed(6)}</td>
      <td>${item.iteratifTidakAda.toFixed(6)}</td>
      <td>${item.rekursifTidakAda.toFixed(6)}</td>
    </tr>`).join("");

  if (grafikBenchmark) {
    grafikBenchmark.data.datasets[0].data = hasil.map(i => i.iteratifAda);
    grafikBenchmark.data.datasets[1].data = hasil.map(i => i.rekursifAda);
    grafikBenchmark.data.datasets[2].data = hasil.map(i => i.iteratifTidakAda);
    grafikBenchmark.data.datasets[3].data = hasil.map(i => i.rekursifTidakAda);
    grafikBenchmark.update();
  }
}

document.addEventListener("DOMContentLoaded", async () => {
  try {
    perbaruiTombolUrut();
    inisialisasiGrafik();
    dataProduk = await bacaCSV();
    if (dataProduk.length === 0) {
      tampilkanStatus("File CSV terbaca tapi kosong.", "warning");
      return;
    }
    tampilkanStatus(`${dataProduk.length.toLocaleString("id-ID")} produk berhasil dimuat`, "success");
    perbaruiPratinjauTerurut();
    document.getElementById("sortBy").addEventListener("change", perbaruiPratinjauTerurut);
    document.getElementById("btnBenchmark").disabled = false;
  } catch (err) {
    tampilkanStatus(err.message, "danger");
    const tb = document.getElementById("tabelPratinjau");
    if (tb) {
      tb.innerHTML = `<tr><td colspan="5" class="text-center text-danger">${err.message}</td></tr>`;
    }
  }
});