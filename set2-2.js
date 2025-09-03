//set2-2

let numArray = [3, 8, 15, 22, 5, 10, 5];



function check(arr) {
    for (let i = 0; i < numArray.length - 1; i++) {
        for (let j = i + 1; j < numArray.length; j++) {
            if (numArray[i] === numArray[j]) {
                return "True";
            }
                            
        }
    
    }
    return "False";
}

console.log (check(numArray))