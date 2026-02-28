function removeDuplicates(arr) {
    const result = [];
    const sort = new Set(arr);
    for (let num of sort){
        result.push(num);
    }
    return result;
}

console.log(removeDuplicates([1, 2, 2, 3, 4, 4, 5]));
