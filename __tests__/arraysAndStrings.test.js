const {
  countFreq,
  reverseString,
  checkPalindrome,
  findDuplicates,
} = require('../arraysAndStrings');

describe('testing arrays and strings DSA', () => {
  describe('frequency counter', () => {
    it('should return an object with keys of array elements and values of frequency occured', () => {
      const test = [1, 2, 2, 3, 3, 3];
      const actual = countFreq(test);
      const result = { 1: 1, 2: 2, 3: 3 };
      expect(actual).toEqual(result);
    });
  });
  describe('string reverse pointer method', () => {
    it('should return a reversed string', () => {
      const test = 'learning';
      const actual = reverseString(test);
      const expected = 'gninrael';
      expect(actual).toBe(expected);
    });
  });
  describe('check palindrome', () => {
    it('should return true if palindrome', () => {
      const test = 'racecar';
      const actual = checkPalindrome(test);
      expect(actual).toBe(true);
    });
    it('should return false if not a palindrome', () => {
      const test = 'notapalindrome';
      const actual = checkPalindrome(test);
      expect(actual).toBe(false);
    });
  });
  describe('find duplicates', () => {
    it('should return an array of duplicate values', () => {
      const test = [1, 2, 2, 3, 4, 5, 5, 6, 7, 8, 8, 1];
      const actual = findDuplicates(test);
      const expected = [2, 5, 8, 1];
      expect(actual).toEqual(expected);
    });
  });
});
