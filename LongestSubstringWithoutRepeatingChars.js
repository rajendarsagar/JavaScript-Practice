function longestSubstringWithoutRepeatingChars(str) {
    let index = str.lastIndexOf(str[0]);
    return str.substring(0,index);
}
console.log(longestSubstringWithoutRepeatingChars("abcabcbb"));