function mergeSort(A, key, low = 0, high = A.length - 1, arah = "asc") {
  if (low >= high) {
    return;
  }

  let mid = Math.floor((low + high) / 2);

  mergeSort(A, key, low, mid, arah);
  mergeSort(A, key, mid + 1, high, arah);

  merge(A, key, low, mid, high, arah);
}

function merge(A, key, low, mid, high, arah = "asc") {
  let temp = new Array(high - low + 1);
  let i = low;
  let j = mid + 1;
  let k = 0;

  while (i <= mid || j <= high) {
    if (j > high) {
      temp[k] = A[i];
      i = i + 1;
    } else if (i > mid) {
      temp[k] = A[j];
      j = j + 1;
    } else if (arah === "desc") {
      if (A[i][key] >= A[j][key]) {
        temp[k] = A[i];
        i = i + 1;
      } else {
        temp[k] = A[j];
        j = j + 1;
      }
    } else {
      if (A[i][key] <= A[j][key]) {
        temp[k] = A[i];
        i = i + 1;
      } else {
        temp[k] = A[j];
        j = j + 1;
      }
    }

    k = k + 1;
  }

  for (let m = 0; m < temp.length; m++) {
    A[low + m] = temp[m];
  }
}

function binarySearchIteratif(A, x, key, arah = "asc") {
  let low = 0;
  let high = A.length - 1;
  let mid = 0;
  let position = -1;

  while (low <= high && position === -1) {
    mid = Math.floor((low + high) / 2);

    if (x === A[mid][key]) {
      position = mid;
    } else if (arah === "desc") {
      if (x > A[mid][key]) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    } else {
      if (x < A[mid][key]) {
        high = mid - 1;
      } else {
        low = mid + 1;
      }
    }
  }

  return position;
}

function binarySearchRekursif(A, x, key, low = 0, high = A.length - 1, arah = "asc") {
  if (low > high) {
    return -1;
  }

  let mid = Math.floor((low + high) / 2);

  if (x === A[mid][key]) {
    return mid;
  }

  if (arah === "desc") {
    if (x > A[mid][key]) {
      return binarySearchRekursif(A, x, key, low, mid - 1, arah);
    }
    return binarySearchRekursif(A, x, key, mid + 1, high, arah);
  }

  if (x < A[mid][key]) {
    return binarySearchRekursif(A, x, key, low, mid - 1, arah);
  }
  return binarySearchRekursif(A, x, key, mid + 1, high, arah);
}

function ukurPencarian(A, x, key, arah = "asc") {
  let mulai = performance.now();
  let indeksIteratif = binarySearchIteratif(A, x, key, arah);
  let waktuIteratif = performance.now() - mulai;

  mulai = performance.now();
  let indeksRekursif = binarySearchRekursif(A, x, key, 0, A.length - 1, arah);
  let waktuRekursif = performance.now() - mulai;

  return {
    indeksIteratif: indeksIteratif,
    indeksRekursif: indeksRekursif,
    waktuIteratif: waktuIteratif,
    waktuRekursif: waktuRekursif
  };
}

function hitungBenchmark(A, key, arah = "asc") {
  let ukuran = [100, 1000, 5000, 10000, 50000, 100000];
  let hasil = new Array(ukuran.length);
  let pengulangan = 10000;

  for (let u = 0; u < ukuran.length; u++) {
    let n = ukuran[u];
    let dataUji = new Array(n);

    for (let i = 0; i < n; i++) {
      let indeksAsli = 0;
      if (n <= A.length) {
        indeksAsli = Math.floor((i * A.length) / n);
      } else {
        indeksAsli = i % A.length;
      }
      dataUji[i] = A[indeksAsli];
    }

    mergeSort(dataUji, key, 0, dataUji.length - 1, arah);

    let targetAda = dataUji[Math.floor(n / 2)][key];
    let targetTidakAda = dataUji[n - 1][key] + 1;
    if (arah === "desc") {
      targetTidakAda = dataUji[n - 1][key] - 1;
    }

    let mulai = performance.now();
    for (let i = 0; i < pengulangan; i++) {
      binarySearchIteratif(dataUji, targetAda, key, arah);
    }
    let iteratifAda = (performance.now() - mulai) / pengulangan;

    mulai = performance.now();
    for (let i = 0; i < pengulangan; i++) {
      binarySearchRekursif(dataUji, targetAda, key, 0, dataUji.length - 1, arah);
    }
    let rekursifAda = (performance.now() - mulai) / pengulangan;

    mulai = performance.now();
    for (let i = 0; i < pengulangan; i++) {
      binarySearchIteratif(dataUji, targetTidakAda, key, arah);
    }
    let iteratifTidakAda = (performance.now() - mulai) / pengulangan;

    mulai = performance.now();
    for (let i = 0; i < pengulangan; i++) {
      binarySearchRekursif(dataUji, targetTidakAda, key, 0, dataUji.length - 1, arah);
    }
    let rekursifTidakAda = (performance.now() - mulai) / pengulangan;

    hasil[u] = {
      jumlah: n,
      iteratifAda: iteratifAda,
      rekursifAda: rekursifAda,
      iteratifTidakAda: iteratifTidakAda,
      rekursifTidakAda: rekursifTidakAda,
      targetAda: targetAda,
      targetTidakAda: targetTidakAda
    };
  }

  return hasil;
}