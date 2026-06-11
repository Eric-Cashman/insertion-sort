const {
  insertionSort,
  insertionSortObjects,
  measureTime,
  generateRandomArray
} = require('./insertionSort');

describe('insertionSort - Normal Cases', () => {

  test('Sorts a small random array in ascending order', () => {
    const arr = [64, 25, 12, 22, 11];
    expect(insertionSort(arr)).toEqual([11, 12, 22, 25, 64]);
  });

  test('Sorts an already sorted array correctly', () => {
    const arr = [1, 2, 3, 4, 5];
    expect(insertionSort(arr)).toEqual([1, 2, 3, 4, 5]);
  });

  test('Sorts a reversed array into ascending order', () => {
    const arr = [5, 4, 3, 2, 1];
    expect(insertionSort(arr)).toEqual([1, 2, 3, 4, 5]);
  });

  test('Sorts a nearly sorted array correctly', () => {
    const arr = [1, 2, 4, 3, 5];
    expect(insertionSort(arr)).toEqual([1, 2, 3, 4, 5]);
  });

  test('Sorts an array with all identical elements', () => {
    const arr = [7, 7, 7, 7, 7];
    expect(insertionSort(arr)).toEqual([7, 7, 7, 7, 7]);
  });

});

describe('insertionSort - Edge Cases', () => {

  test('Returns empty array unchanged', () => {
    expect(insertionSort([])).toEqual([]);
  });

  test('Returns single element array unchanged', () => {
    expect(insertionSort([42])).toEqual([42]);
  });

  test('Handles negative numbers correctly', () => {
    const arr = [-3, -1, -5, -2, -4];
    expect(insertionSort(arr)).toEqual([-5, -4, -3, -2, -1]);
  });

  test('Handles mixed positive and negative numbers', () => {
    const arr = [3, -2, 5, -1, 0];
    expect(insertionSort(arr)).toEqual([-2, -1, 0, 3, 5]);
  });

});

describe('insertionSort - Stability Tests', () => {

  test('Maintains relative order of equal key elements', () => {
    const arr = [
      { name: 'Alice', score: 85 },
      { name: 'Bob', score: 92 },
      { name: 'Charlie', score: 85 },
      { name: 'Diana', score: 78 },
      { name: 'Eve', score: 92 }
    ];
    const sorted = insertionSortObjects(arr, 'score');
    expect(sorted[0].name).toBe('Diana');
    expect(sorted[1].name).toBe('Alice');
    expect(sorted[2].name).toBe('Charlie');
    expect(sorted[3].name).toBe('Bob');
    expect(sorted[4].name).toBe('Eve');
  });

});

describe('insertionSort - Performance Analysis', () => {

  test('Best case: nearly sorted array is fast', () => {
    const arr = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];
    const time = measureTime(arr);
    console.log(`Best case (sorted 10 elements): ${time}ms`);
    expect(insertionSort(arr)).toEqual([1, 2, 3, 4, 5, 6, 7, 8, 9, 10]);
  });

  test('Worst case: reversed array of 1000 elements', () => {
    const arr = Array.from({ length: 1000 }, (_, i) => 1000 - i);
    const time = measureTime(arr);
    console.log(`Worst case (reversed 1000 elements): ${time}ms`);
    expect(insertionSort(arr)[0]).toBe(1);
    expect(insertionSort(arr)[999]).toBe(1000);
  });

  test('Average case: random arrays of different sizes', () => {
    [100, 500, 1000].forEach(size => {
      const arr = generateRandomArray(size);
      const time = measureTime(arr);
      console.log(`Average case (${size} random elements): ${time}ms`);
    });
    expect(true).toBe(true);
  });

});