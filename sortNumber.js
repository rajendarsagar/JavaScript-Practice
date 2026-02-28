function sortNumber(arr){
    const result = [
        ...arr.filter(n => n===7),...arr.filter(n => n===5),...arr.filter(n => n===8)
    ];

    return result;
}

console.log(sortNumber([5,7,8,7,8,5,8,5,7]));