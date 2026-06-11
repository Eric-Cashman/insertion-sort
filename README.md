# Insertion Sort - Implementation and Analysis

A JavaScript implementation of the Insertion Sort algorithm with
comprehensive test cases, performance analysis, stability
demonstration, and a detailed report covering all aspects of
the algorithm.

## Author
- Eric Cashman
- AD312

## Built With
- JavaScript (ES6+)
- Jest (Unit Testing)
- Node.js

## How to Run

1. Clone the repository:
   git clone https://github.com/Eric-Cashman/insertion-sort.git

2. Navigate into the project folder:
   cd insertion-sort

3. Install dependencies:
   npm install

4. Run the tests:
   npm test

## Features

- **insertionSort()**: Sorts array in ascending order stably
- **insertionSortObjects()**: Sorts array of objects by key
- **measureTime()**: Measures sort performance in milliseconds
- **generateRandomArray()**: Creates random arrays for testing

## Test Cases

### Normal Cases
1. Small random array [64,25,12,22,11] → [11,12,22,25,64]
2. Already sorted [1,2,3,4,5] → [1,2,3,4,5]
3. Reversed array [5,4,3,2,1] → [1,2,3,4,5]
4. Nearly sorted [1,2,4,3,5] → [1,2,3,4,5]
5. All identical [7,7,7,7,7] → [7,7,7,7,7]

### Edge Cases
6. Empty array [] → []
7. Single element [42] → [42]
8. Negative numbers [-3,-1,-5] → [-5,-4,-3,-2,-1]
9. Mixed positive/negative [3,-2,5] → [-2,-1,0,3,5]

### Stability Test
10. Objects with equal scores maintain original relative order

## Complexity

- Best case: O(n) — already sorted array
- Average case: O(n²) — random array
- Worst case: O(n²) — reversed array
- Space: O(1) — in-place sorting

## Report
See REPORT.md for full analysis including best/worst/average
case analysis, stability demonstration, and practical
applications discussion.