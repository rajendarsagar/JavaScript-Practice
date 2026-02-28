function rotateArray(arr,k){

    const result = [];
    const n = arr.length-k;
    console.log(n);
    const firstpart = arr.slice(0,n);
    const  newArr= arr.slice(n,arr.length);
    return result.concat(newArr,firstpart);



}

console.log (rotateArray([1,2,3,4,5],2));
