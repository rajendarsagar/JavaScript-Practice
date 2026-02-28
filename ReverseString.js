function ReverseString(str) {
    let a = " ";
    for (let i = str.length-1; i >= 0; i--) {
        a += str.at(i);


    }
    return a;
}

console.log(ReverseString("hello"));