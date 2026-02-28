function stringCompression(str){
    const charCount = {};
    let result = "";
    for (let i=0 ; i< str.length; i++){
        charCount[str[i]] = (charCount[str[i]] || 0) + 1;
    }
        
    for (const char in charCount){
        result = result + char + charCount[char];
    }


    return result;
}

console.log(stringCompression("aaabbc"));