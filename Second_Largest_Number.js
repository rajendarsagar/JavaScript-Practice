function secondLargestNumber(arr) {
    arr.sort((a, b) => b - a);
    return arr[1];


}

console.log(secondLargestNumber([3, 6, 8, 10, 14, 72, 35]));