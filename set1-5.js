//Recursive function
//let num = 38
//let strNumArray = num.toString().split('')

function rAdd(num) {
    
    let strNumArray = num.toString().split('')
    
    if (strNumArray.length === 1) { return parseInt(strNumArray.join('')); }

    let sum = 0;

    for (let val of strNumArray) {sum += parseInt(val);}

    return rAdd(sum);
}
