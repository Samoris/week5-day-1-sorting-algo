const fs = require('fs');
const path = require('path');

class SortingAlgorithms {
  constructor(array) {
    this.array = array;
    this.comparisons = 0;
  }

  reset() {
    this.comparisons = 0;
  }

  bubbleSort() {
    this.reset();
    const arr = [...this.array];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      for (let j = 0; j < n - i - 1; j++) {
        this.comparisons++;
        if (arr[j] > arr[j + 1]) {
          // Swap
          [arr[j], arr[j + 1]] = [arr[j + 1], arr[j]];
        }
      }
    }

    return arr;
  }

  insertionSort() {
    this.reset();
    const arr = [...this.array];
    const n = arr.length;

    for (let i = 1; i < n; i++) {
      const key = arr[i];
      let j = i - 1;

      while (j >= 0) {
        this.comparisons++;
        if (arr[j] > key) {
          arr[j + 1] = arr[j];
          j--;
        } else {
          break;
        }
      }
      arr[j + 1] = key;
    }

    return arr;
  }

  selectionSort() {
    this.reset();
    const arr = [...this.array];
    const n = arr.length;

    for (let i = 0; i < n - 1; i++) {
      let minIndex = i;

      for (let j = i + 1; j < n; j++) {
        this.comparisons++;
        if (arr[j] < arr[minIndex]) {
          minIndex = j;
        }
      }

      // Swap
      if (minIndex !== i) {
        [arr[i], arr[minIndex]] = [arr[minIndex], arr[i]];
      }
    }

    return arr;
  }

  quickSort() {
    this.reset();
    const arr = [...this.array];
    this._quickSortHelper(arr, 0, arr.length - 1);
    return arr;
  }

  _quickSortHelper(arr, low, high) {
    if (low < high) {
      const partitionIndex = this._partition(arr, low, high);
      this._quickSortHelper(arr, low, partitionIndex - 1);
      this._quickSortHelper(arr, partitionIndex + 1, high);
    }
  }

  _partition(arr, low, high) {
    const pivot = arr[low];
    let i = low + 1;
    let j = high;

    while (i <= j) {
      while (i <= j) {
        this.comparisons++;
        if (arr[i] > pivot) {
          break;
        }
        i++;
      }

      while (i <= j) {
        this.comparisons++;
        if (arr[j] < pivot) {
          break;
        }
        j--;
      }

      if (i < j) {
        [arr[i], arr[j]] = [arr[j], arr[i]];
      }
    }

    [arr[low], arr[j]] = [arr[j], arr[low]];
    return j;
  }
}

// Main program
function main() {
  // Check command line arguments
  if (process.argv.length < 3) {
    console.error('Usage: node sortingAlgorithms.js <filename>');
    process.exit(1);
  }

  const filename = process.argv[2];

  // Check if file exists
  if (!fs.existsSync(filename)) {
    console.error(`Error: File '${filename}' does not exist.`);
    process.exit(1);
  }

  // Read file
  let content;
  try {
    content = fs.readFileSync(filename, 'utf8').trim();
  } catch (err) {
    console.error(`Error reading file: ${err.message}`);
    process.exit(1);
  }

  // Check if file is empty
  if (content === '') {
    console.error('Error: File is empty.');
    process.exit(1);
  }

  // Parse numbers from file
  const numbers = content.split(/\s+/).map(num => {
    const parsed = Number(num);
    if (isNaN(parsed)) {
      console.error(`Error: '${num}' is not a valid number.`);
      process.exit(1);
    }
    return parsed;
  });

  if (numbers.length === 0) {
    console.error('Error: No valid numbers found in file.');
    process.exit(1);
  }

  // Create sorter instance
  const sorter = new SortingAlgorithms(numbers);

  // Run all sorting algorithms
  const bubbleResult = sorter.bubbleSort();
  const bubbleComparisons = sorter.comparisons;

  const insertionResult = sorter.insertionSort();
  const insertionComparisons = sorter.comparisons;

  const selectionResult = sorter.selectionSort();
  const selectionComparisons = sorter.comparisons;

  const quickResult = sorter.quickSort();
  const quickComparisons = sorter.comparisons;

  // Output results
  console.log(
    `Bubble sort: ${bubbleComparisons} comparisons - [${bubbleResult.join(', ')}]`
  );
  console.log(
    `Insertion sort: ${insertionComparisons} comparisons - [${insertionResult.join(', ')}]`
  );
  console.log(
    `Selection sort: ${selectionComparisons} comparisons - [${selectionResult.join(', ')}]`
  );
  console.log(
    `Quick sort: ${quickComparisons} comparisons - [${quickResult.join(', ')}]`
  );
}

main();