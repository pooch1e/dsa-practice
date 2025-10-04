/* Hash Map Patterns ⭐
Pattern 1: Counting */

// edge cases - what about spaces?
const countFrequencies = (str) => {
  const counts = {};

  for (let freq of str) {
    if (freq !== ' ') {
      counts[freq] = (counts[freq] || 0) + 1;
    }
  }

  return counts;
};

//Pattern 2: Grouping

const groupAnagrams = (arr) => {
  if (arr.length === 0) {
    return [];
  }
  let arrCopy = [...arr];

  const groups = {};

  for (let word of arrCopy) {
    const key = word.split('').sort().join('');

    if (!groups[key]) {
      groups[key] = [];
    }
    groups[key].push(word);
    
  }
  return Object.values(groups); // returns AS array
};

//Pattern 3 Caching/LUT


module.exports = { countFrequencies, groupAnagrams };
