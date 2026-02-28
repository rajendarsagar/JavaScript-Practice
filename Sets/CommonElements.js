
function commonElements(arr1, arr2) {
    const set1 = new Set(arr1);
    for (let num of arr2) {
        if (set1.has(num)) {
            return true;
        }
    }
    return false;
}

console.log(commonElements([1, 2, 3], [3, 4, 5]));