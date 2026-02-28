function removeDuplicates(arr) {
    const result = [];
    for (let i = 0; i <= arr.length - 1; i++) {
        if (result.includes(arr[i])) {
            continue;

        }
        else {
            result.push(arr[i]);
        }

    }
    return result;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5, 5, 6]));