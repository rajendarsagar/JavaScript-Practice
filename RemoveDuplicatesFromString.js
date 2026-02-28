function RemoveDuplicatesFromString(str){
    let result = "";
    for(let i=0; i<str.length; i++){
        if (result.includes(str[i])){
            continue;
        }
        else{
            result = result + str[i];
        }
    }
    return result;
}

console.log(RemoveDuplicatesFromString("Programming"));