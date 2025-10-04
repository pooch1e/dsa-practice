// DSA practice

/* Part 1: Arrays & Strings (30 mins)
Frequency Counting Pattern ⭐
When to use: Count occurrences of elements */

const countFreq = (array) => {
  let frequencyCount = {};

  for (const item of array) {
    frequencyCount[item] = (frequencyCount[item] || 0) + 1;
  }
  return frequencyCount;
};

//eg [1,2,2,3,3,3]

console.log(countFreq([1, 2, 2, 3, 3, 3])); 