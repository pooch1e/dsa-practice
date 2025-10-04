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

/* Two Pointer Technique ⭐
When to use: Compare elements from both ends, find pairs, reverse
Pattern 1: Opposite Ends */

// one point starts from left, the other pointer starts from right (or the end)
//eg

const reverseString = (str) => {
  let stringArray = str.split('');
  let left = 0;
  let right = str.length - 1;

  while (left < right) {
    [stringArray[left], stringArray[right]] = [
      stringArray[right],
      stringArray[left],
    ]; // swapping strings
    left++; // increase left index
    right--; // count back on right index
  }

  return stringArray.join('');
};

const checkPalindrome = (str) => {
  let strArray = [...str.split('')];
  let left = 0;
  let right = strArray.length - 1;

  while (left < right) {
    [strArray[left], strArray[right]] = [strArray[right], strArray[left]];
    left++;
    right--;
  }
  // can be done quicker by returning false if strleft !== strRight

  if (strArray.join('') == str) {
    return true;
  }
  return false;
};

const findDuplicates = (arr) => {
  // note NOT unique
  let frequencyCount = {};
  let result = [];

  for (let freq of arr) {
    if (frequencyCount[freq]) {
      result.push(freq);
    } else {
      frequencyCount[freq] = true;
    }
  }

  return result;
};

module.exports = { countFreq, reverseString, checkPalindrome, findDuplicates };
