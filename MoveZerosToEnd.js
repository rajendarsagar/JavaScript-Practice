function zerosToEnd(arr) {
    const nonZeros = [];
    const zeros = [];

    for (let num of arr) {
        if (num === 0) {
            zeros.push(num);
        } else {
            nonZeros.push(num);  // ✅ push maintains order
        }
    }

    return nonZeros.concat(zeros);

}


console.log(zerosToEnd([0, 1, 0, 3, 12]));