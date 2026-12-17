function mergeSort(A, key, low = 0, high = A.length - 1) {
  if (low >= high) {
    return;
  }

  let mid = 0;
  mid = Math.floor((low + high) / 2);

  mergeSort(A, key, low, mid);
  mergeSort(A, key, mid + 1, high);

  merge(A, key, low, mid, high);
}

function merge(A, key, low, mid, high) {
  let panjangTemp = high - low + 1;
  let temp = new Array(panjangTemp);
  let i = low;
  let j = mid + 1;
  let k = 0;
  let m = 0;

  while (i <= mid && j <= high) {
    if (A[i][key] <= A[j][key]) {
      temp[k] = A[i];
      i = i + 1;
    } else {
      temp[k] = A[j];
      j = j + 1;
    }
    k = k + 1;
  }

  while (i <= mid) {
    temp[k] = A[i];
    i = i + 1;
    k = k + 1;
  }

  while (j <= high) {
    temp[k] = A[j];
    j = j + 1;
    k = k + 1;
  }

  for (m = 0; m < k; m = m + 1) {
    A[low + m] = temp[m];
  }
}

function binarySearchIteratif(A, x, key) {
  let low = 0;
  let high = A.length - 1;
  let mid = 0;
  let position = -1;

  while (low <= high && position === -1) {
    mid = Math.floor((low + high) / 2);

    if (x === A[mid][key]) {
      position = mid;
    } else if (x < A[mid][key]) {
      high = mid - 1;
    } else {
      low = mid + 1;
    }
  }

  return position;
}

function binarySearchRekursif(A, x, key, low = 0, high = A.length - 1) {
  let mid = 0;

  if (low > high) {
    return -1;
  }

  mid = Math.floor((low + high) / 2);

  if (x === A[mid][key]) {
    return mid;
  } else if (x < A[mid][key]) {
    return binarySearchRekursif(A, x, key, low, mid - 1);
  } else {
    return binarySearchRekursif(A, x, key, mid + 1, high);
  }
}

function ukurPencarian(A, x, key) {
  let mulai = 0;
  let indeksIteratif = -1;
  let waktuIteratif = 0;
  let indeksRekursif = -1;
  let waktuRekursif = 0;

  mulai = performance.now();
  indeksIteratif = binarySearchIteratif(A, x, key);
  waktuIteratif = performance.now() - mulai;

  mulai = performance.now();
  indeksRekursif = binarySearchRekursif(A, x, key);
  waktuRekursif = performance.now() - mulai;

  return {
    indeksIteratif: indeksIteratif,
    indeksRekursif: indeksRekursif,
    waktuIteratif: waktuIteratif,
    waktuRekursif: waktuRekursif
  };
}

function hitungBenchmark(A, key) {
  let ukuran = [100, 1000, 5000, 10000, 50000, 100000];
  let hasil = new Array(ukuran.length);
  let pengulangan = 10000;

  let u = 0;
  let n = 0;
  let dataUji = [];
  let i = 0;
  let indeksAsli = 0;
  let targetAda = 0;
  let targetTidakAda = 0;
  let mulai = 0;
  let iteratifAda = 0;
  let rekursifAda = 0;
  let iteratifTidakAda = 0;
  let rekursifTidakAda = 0;

  for (u = 0; u < ukuran.length; u = u + 1) {
    n = ukuran[u];
    dataUji = new Array(n);

    for (i = 0; i < n; i = i + 1) {
      if (n <= A.length) {
        indeksAsli = Math.floor((i * A.length) / n);
      } else {
        indeksAsli = i % A.length;
      }
      dataUji[i] = A[indeksAsli];
    }

    mergeSort(dataUji, key);

    targetAda = dataUji[Math.floor(n / 2)][key];
    targetTidakAda = dataUji[n - 1][key] + 1;

    mulai = performance.now();
    for (i = 0; i < pengulangan; i = i + 1) {
      binarySearchIteratif(dataUji, targetAda, key);
    }
    iteratifAda = (performance.now() - mulai) / pengulangan;

    mulai = performance.now();
    for (i = 0; i < pengulangan; i = i + 1) {
      binarySearchRekursif(dataUji, targetAda, key);
    }
    rekursifAda = (performance.now() - mulai) / pengulangan;

    mulai = performance.now();
    for (i = 0; i < pengulangan; i = i + 1) {
      binarySearchIteratif(dataUji, targetTidakAda, key);
    }
    iteratifTidakAda = (performance.now() - mulai) / pengulangan;

    mulai = performance.now();
    for (i = 0; i < pengulangan; i = i + 1) {
      binarySearchRekursif(dataUji, targetTidakAda, key);
    }
    rekursifTidakAda = (performance.now() - mulai) / pengulangan;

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