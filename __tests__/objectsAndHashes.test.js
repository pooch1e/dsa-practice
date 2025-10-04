const { countFrequencies, groupAnagrams } = require('../objectsAndHashes');
describe('objects and hash maps', () => {
  describe('frequency counting', () => {
    it('returns an object with key of value and property of count', () => {
      const test = 'hello';
      const actual = countFrequencies(test);
      const expected = { h: 1, e: 1, l: 2, o: 1 };
      expect(actual).toEqual(expected);
    });
    it('ignores spaces', () => {
      const test = 'hello world';
      const actual = countFrequencies(test);
      const expected = { h: 1, e: 1, l: 3, o: 2, w: 1, r: 1, d: 1 };
      expect(actual).toEqual(expected);
    });
  });
  describe('group words of anagrams', () => {
    it('returns empty array if passed array with no words', () => {
      const test = [];
      const expected = [];
      const actual = groupAnagrams(test);
      expect(actual).toEqual(expected);
    });
    it('returns arrays of grouped anagrams', () => {
      const test = ['eat', 'tea', 'tan', 'ate', 'nat', 'bat'];
      const expected = [['eat', 'tea', 'ate'], ['tan', 'nat'], ['bat']];
      const actual = groupAnagrams(test);
      expect(actual).toEqual(expected);
    });
  });
});
