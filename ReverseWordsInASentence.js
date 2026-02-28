function ReverseWordsInAString(str) {

    let result = "";
    let words = str.split(" ");
    for (let num of words) {
        let singleword = "";
        for (let i = (num.length)-1; i >= 0; i--) {
            singleword = singleword + num.at(i);
        }
        result = result + singleword + " ";


    }
    return result.trim();

}

console.log(ReverseWordsInAString("Hello World from JavaScript"));