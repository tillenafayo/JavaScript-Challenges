//set2-4

let numArray = [3, 3, 22, 5, 5,1];

function cDupes(arr) {
    let checked = new Set()

    for (let val of arr) {
        if (checked.has(val)) {
            checked.delete(val);
        } else {
            checked.add(val);
        }
    }
    return Array.from(checked);
}

console.log(cDupes(numArray));
