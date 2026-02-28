function Palindrome(str) {
    let reversed = "";
    let lowerStr = str.toLowerCase();
    for (let i = str.length - 1; i >= 0; i--) {
        reversed += str.at(i);
    }
    if (lowerStr == reversed.toLowerCase()) {
        console.log(lowerStr + " is a Palindrome");
    }
    else {
        console.log(lowerStr + " is not a Palindrome");
    }
}

Palindrome('mADAM');

