function insertionSort(arr) {
    for (let i = 1; i < arr.length; i++) {
        // Pick the current element to be inserted
        let current = arr[i];
        let j = i - 1;

        // Move elements of arr[0..i-1] that are greater than current
        // to one position ahead of their current position
        while (j >= 0 && arr[j] > current) {
            arr[j + 1] = arr[j];
            j--;
        }
        // Insert the current element in its correct position
        arr[j + 1] = current;
    }
    return arr;
}

// Example usage:
const array = [12, 11, 13, 5, 6, 1, 20 ];
console.log(insertionSort(array)); // Output: [1, 5, 6, 11, 12, 13, 20]
