function turncateString(str, num){

    let str1 = str.slice(0, num);
    return str1+"...";

}

console.log (turncateString("Hello World", 5));