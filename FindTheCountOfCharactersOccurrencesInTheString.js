function countOfCharactersOccurrencesInString(str) {
    //const result = new Map();

    /*for (let char of str) {
        if (result.has(char)){
            result.set(char, result.get(char)+1);


        }
        else{
            result.set(char,1);
        }
    }
        */
    const result1 = {};
    for (let char of str) {
        if (result1[char] === undefined) {
            result1[char] = 1;

        }
        else {
            result1[char] = result1[char] + 1;
        }

    }
    return result1;

}

console.log(countOfCharactersOccurrencesInString("Geeks"));