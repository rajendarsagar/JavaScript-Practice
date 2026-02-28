function secondLargestDigit(str){
    let numbers = [];
    for (let char of str){
        if (!isNaN(char) && char !== ' '){
            numbers.push(Number(char));
        }
    }
    numbers.sort((a,b) => a-b);
    return numbers.at(-2);

}

console.log(secondLargestDigit("str1025rts"));