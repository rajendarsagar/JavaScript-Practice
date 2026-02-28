function firstNonRepeatingCharacter(str) {
    let char = '';
    for(let i= 0; i<str.length; i++){
        if (str.lastIndexOf(str[i]) === str.indexOf(str[i])){
            char =  str.charAt(i);
            break;
        }
    }
    return char;
}

console.log(firstNonRepeatingCharacter("aabbcdde"));