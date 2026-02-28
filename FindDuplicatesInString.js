function findDuplicatesInString(str) {
    const a = str.split("");
    const b = [];
    const result = [];
    for (let c of a) {

        if (!b.includes(c)) {

            b.push(c);
        }
        else {
            result.push(c);

        }
    }

    return result;
}

console.log(findDuplicatesInString("automation"));