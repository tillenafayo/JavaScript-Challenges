function fizzBuzz(string1, string2) {
    // get user input
    let string1 = prompt("Enter the first string:");
    let string2 = prompt("Enter the second string:");
    // the combined length of the strings
    let combinedLength = string1.length + string2.length;

    // if divisible by 3
    if ((combinedLength % 3 === 0)) { return "fizz"; }
    //if divisible by 5
    else if ((combinedLength % 5 === 0)) { return "Buzz"; }
    //if divisible by both 3 and 5
    else if ((combinedLength % 3 === 0) && (combinedLength % 5 === 0)) {return "fizzBuzz";}
    //if not divisible by either 3 or 5
    else {return combinedLength;}

}