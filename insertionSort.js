function insertionSort(arr) {
  const result = [...arr];
  const n = result.length;

  for (let i = 1; i < n; i++) {
    const current = result[i];
    let j = i - 1;

    while (j >= 0 && result[j] > current) {
      result[j + 1] = result[j];
      j--;
    }

    result[j + 1] = current;
  }

  return result;
}

function insertionSortObjects(arr, key) {
  const result = [...arr];
  const n = result.length;

  for (let i = 1; i < n; i++) {
    const current = result[i];
    let j = i - 1;

    while (j >= 0 && result[j][key] > current[key]) {
      result[j + 1] = result[j];
      j--;
    }

    result[j + 1] = current;
  }

  return result;
}

function measureTime(arr) {
  const start = performance.now();
  insertionSort(arr);
  const end = performance.now();
  return (end - start).toFixed(4);
}

function generateRandomArray(size) {
  return Array.from({ length: size }, () =>
    Math.floor(Math.random() * 1000)
  );
}

module.exports = {
  insertionSort,
  insertionSortObjects,
  measureTime,
  generateRandomArray
};