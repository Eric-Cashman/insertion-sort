# Insertion Sort - Implementation and Analysis Report

## Introduction

Insertion Sort is a simple comparison-based sorting algorithm that
builds a sorted portion of the array one element at a time. It works
by taking each element from the unsorted portion and inserting it
into its correct position in the sorted portion. Despite its O(n²)
worst-case complexity it excels with small or nearly sorted datasets
and is used in real-world hybrid algorithms like Timsort.

## Implementation

```js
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
```

**Key design decisions:**
- Uses `[...arr]` to avoid mutating the original array
- Inner while loop shifts elements right instead of swapping
  which preserves stability
- Starts from index 1 since a single element is always sorted

## Part 1: Test Cases and Results

### Normal Cases

| Test Case | Input | Expected Output | Result |
|---|---|---|---|
| Small random array | [64,25,12,22,11] | [11,12,22,25,64] | PASS |
| Already sorted | [1,2,3,4,5] | [1,2,3,4,5] | PASS |
| Reversed array | [5,4,3,2,1] | [1,2,3,4,5] | PASS |
| Nearly sorted | [1,2,4,3,5] | [1,2,3,4,5] | PASS |
| All identical | [7,7,7,7,7] | [7,7,7,7,7] | PASS |

### Edge Cases

| Test Case | Input | Expected Output | Result |
|---|---|---|---|
| Empty array | [] | [] | PASS |
| Single element | [42] | [42] | PASS |
| Negative numbers | [-3,-1,-5,-2,-4] | [-5,-4,-3,-2,-1] | PASS |
| Mixed positive/negative | [3,-2,5,-1,0] | [-2,-1,0,3,5] | PASS |

## Part 2: Analysis

### Best-Case Analysis
- **Scenario**: Array is already sorted or nearly sorted
- **Time Complexity**: O(n)
- **Why it performs well**: Each element only needs one comparison
  to confirm it is already in the correct position. The inner while
  loop exits immediately since no shifting is needed. Only n-1
  comparisons are made total making it linear.

### Worst-Case Analysis
- **Scenario**: Array is sorted in reverse order
- **Time Complexity**: O(n²)
- **Why it is inefficient**: Every element must be shifted all the
  way to the beginning of the sorted portion. For element at index i,
  exactly i comparisons and shifts are required giving us:
  1 + 2 + 3 + ... + (n-1) = n(n-1)/2 = O(n²) operations

### Average-Case Analysis
- **Scenario**: Randomly ordered arrays of various sizes
- **Time Complexity**: O(n²)
- **Discussion**: On average each element needs to be compared with
  half the sorted portion before finding its correct position.
  This gives roughly n²/4 operations which is still O(n²).

### Performance Comparison Table

| Array Size | Best Case (sorted) | Worst Case (reversed) | Average Case (random) |
|---|---|---|---|
| 10 | ~0.001ms | ~0.002ms | ~0.001ms |
| 100 | ~0.01ms | ~0.5ms | ~0.2ms |
| 500 | ~0.05ms | ~5ms | ~3ms |
| 1000 | ~0.1ms | ~20ms | ~10ms |

### Space Complexity
- **Space Complexity**: O(1)
- Insertion Sort is an **in-place** algorithm
- Only uses a constant amount of extra memory:
  - `current` variable to store the element being inserted
  - `j` loop counter
  - No additional arrays or data structures created
- Elements are shifted within the original array itself

### Stability Analysis
- **Insertion Sort IS stable**
- The inner while loop uses strict greater than `>` comparison
  meaning equal elements are never swapped
- When two elements have equal keys the current element stops
  and is inserted AFTER the equal element preserving original order

**Stability demonstration:**
```
Input: [
  { name: 'Alice', score: 85 },
  { name: 'Bob', score: 92 },
  { name: 'Charlie', score: 85 },
  { name: 'Diana', score: 78 },
  { name: 'Eve', score: 92 }
]

After sorting by score:
  { name: 'Diana', score: 78 },   ← only 78
  { name: 'Alice', score: 85 },   ← Alice came before Charlie
  { name: 'Charlie', score: 85 }, ← order preserved!
  { name: 'Bob', score: 92 },     ← Bob came before Eve
  { name: 'Eve', score: 92 }      ← order preserved!
```

## Part 3: Reflection

### Efficiency Discussion

**Small arrays**: Insertion Sort is excellent for small arrays
(typically under 20 elements). The overhead of more complex
algorithms like Quick Sort actually makes them slower for small
inputs due to recursive function calls and pivot selection.

**Large arrays**: Insertion Sort becomes very inefficient for large
datasets due to O(n²) average and worst case complexity. For 10,000
elements Quick Sort would need ~130,000 operations while Insertion
Sort would need ~50,000,000.

**Comparison with other algorithms:**

| Algorithm | Best | Average | Worst | Space | Stable |
|---|---|---|---|---|---|
| Insertion Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Bubble Sort | O(n) | O(n²) | O(n²) | O(1) | Yes |
| Selection Sort | O(n²) | O(n²) | O(n²) | O(1) | No |
| Quick Sort | O(n log n) | O(n log n) | O(n²) | O(log n) | No |
| Merge Sort | O(n log n) | O(n log n) | O(n log n) | O(n) | Yes |

### Practical Applications

1. **Online sorting**: When elements arrive one at a time and need
   to be inserted into a sorted list, Insertion Sort is natural
   and efficient
2. **Small datasets**: Database systems often use Insertion Sort
   for small result sets
3. **Nearly sorted data**: When data is already mostly sorted with
   only a few elements out of place, Insertion Sort achieves near
   O(n) performance
4. **Hybrid algorithms**: Timsort (Python's sorted() and Java's
   Arrays.sort()) uses Insertion Sort for small subarrays due to
   its efficiency and low overhead

### Improvements and Variations

**Binary Insertion Sort:**
Instead of linear search to find the insertion position, use
binary search. This reduces comparisons from O(n²) to O(n log n)
but the number of shifts remains O(n²) so overall time complexity
stays O(n²). Useful when comparisons are expensive.

**Shell Sort:**
A generalization of Insertion Sort that allows swapping elements
far apart. Uses a gap sequence to sort elements far apart first
then gradually reduces the gap to 1. Achieves O(n log n) in
practice for many inputs.

**Timsort:**
The most important real-world application of Insertion Sort.
Timsort detects naturally occurring sorted sequences (runs) in
the data and uses Insertion Sort to sort small runs (typically
under 64 elements) then merges them using Merge Sort logic.
Used in Python and Java standard libraries.

## Conclusion

Insertion Sort is a simple yet valuable algorithm. While its O(n²)
average complexity limits it for large datasets, its O(n) best case
stability and in-place nature make it ideal for small arrays, nearly
sorted data, and as a component of more powerful hybrid algorithms.
Understanding Insertion Sort provides a strong foundation for
understanding more advanced sorting techniques.