

// Approach: Binary Search

// 1. Treat the 2D matrix as a 1D array and perform binary search on it.
// 2. Calculate the mid index of row and column.
// 3. If the mid element is equal to the target, return true. False otherwise.

// Time Complexity: O (log(row * col)).
// Space Complex: O(1).


var searchMatrix = function (matrix, target) {
    let horizontal = matrix[0].length;
    let vertical = matrix.length;

    let left = 0;
    let right = horizontal * vertical - 1;

    while (left <= right) {
        let mid = Math.floor((left + right) / 2);

        let col = mid % horizontal
        let row = Math.floor(mid / horizontal);

        if (matrix[row][col] === target) return true;

        if (matrix[row][col] > target) {
            right = mid - 1;
        } else {
            left = mid + 1;
        }
    }
    return false;
};