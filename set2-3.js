//set2-3
let numArray = [5, 22, 5, 5, 1];

function majorityElement(nums) {
  const counts = {};

  for (let num of nums) {
    counts[num] = (counts[num] || 0) + 1;
    if (counts[num] > nums.length / 2) {
      return num;
    }
  }
  return null;
}

console.log(majorityElement(numArray));