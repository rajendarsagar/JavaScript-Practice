function uniqueElements(arr1,arr2){
    const result = [...new Set ([...arr1,...arr2])];
    return result;

}

console.log(uniqueElements([1,2],[2,3]));