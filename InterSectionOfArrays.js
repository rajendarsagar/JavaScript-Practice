function interSectionOfArrays(arr1, arr2){
    const result = [];
    for (let i=0 ; i< arr1.length; i++){
        if(arr2.includes(arr1[i])){
            result.push(arr1[i]);
        }

    }

    return result;
}

function interSectionOfArrays(arr1, arr2){
    const set2 = new Set(arr2);
    const result = [];

    for (let num of arr1){
        if(set2.has(num)){
            result.push(num);
            set2.delete(num); // prevents duplicates
        }
    }

    return result;
}

console.log(interSectionOfArrays([1,2,3] , [2,3,4]));
//console.log(interSectionOfArrays([1,2,3] , [4,5,6]));