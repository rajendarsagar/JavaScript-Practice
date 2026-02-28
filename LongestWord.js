function longestWord(str){
    let str2 = str.split(" ");
    let longest ="";
    for (let i=0; i<str2.length-1; i++){
        if(str2[i].length > str2[i+1].length){
            longest = str2[i];
        }
        else{
            longest = str2[i+1];
        }


    }
    return longest;
}

console.log(longestWord("I love automation testing "));