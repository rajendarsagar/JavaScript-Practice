function mergeSortedArrays(arr1, arr2) {
    const result = [...arr1, ...arr2];
    result.sort((a, b) => a - b);
    return result;
}

console.log(mergeSortedArrays([1, 3, 5], [2, 4]));