//Palindrome function
let wordArray = ["kanzu", "hello", "level", "world", "radar"];

function firstPalindrome (words) {
    for (i=0; i < words.length; i++) {
        let reversedWord = words[i].split('').reverse().join('');
        if (words[i] === reversedWord) {
            return words[i];
        }
        
    }
    return "";
}
console.log(firstPalindrome(wordArray));