function specificCharacterCount(str, char) {
    let count =0;
    for (let i=0; i<str.length;i++) {

        if (str.at(i)=== char){
            count++;
        }
    }
    return count;


}




console.log(specificCharacterCount("Banana", "a"));
