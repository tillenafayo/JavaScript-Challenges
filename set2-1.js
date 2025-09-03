//Set2 no.1
//sort array elements

let mixedArray = [3, "A", 8, 15, "z", 22, "M", 7, 10, "B", "n", 5, true];

function sortArray (arr) {
    let evenNums = [];
    let oddNums = [];
    let chars = [];
    let otherType = [];
    let result = {evens: evenNums, odds: oddNums, chars: chars, others: otherType}

    for (let i = 0; i < arr.length; i++) {
        if (typeof arr[i] === 'number') {
            if (arr[i] % 2 === 0) {
                evenNums.push(arr[i])
            }
            else {oddNums.push(arr[i])}
        }
        else if (typeof arr[i] === 'string') {
            chars.push(arr[i])
        }
        else {
            // Handle unexpected types
            otherType.push(arr[i])
        }
    }

    return result;
}


console.log(sortArray(mixedArray))