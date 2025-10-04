// DSA practice

/* Part 1: Arrays & Strings (30 mins)
Frequency Counting Pattern ⭐
When to use: Count occurrences of elements */

module.exports =countFreq = (array) => {
  let frequencyCount = {};

  for (const item of array) {
    frequencyCount[item] = (frequencyCount[item] || 0) + 1;
  }
  return frequencyCount;
};

/* Two Pointer Technique ⭐
When to use: Compare elements from both ends, find pairs, reverse
Pattern 1: Opposite Ends */




