function countWordsFrequency(str) {

    const result = new Map();
    const words = str.split(" ");
    for (let word of words) {

        let count = 0;
        for (let i = 0; i < words.length; i++) {
            if (word === words[i]) {
                count++;
            }
        }
        result.set(word, count);
    }
    return result;
}

console.log(countWordsFrequency("my name is Rohan Rohan"));