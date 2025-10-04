const { countFrequencies } = require('../objectsAndHashes');
describe('objects and hash maps', () => {
  describe('frequency counting', () => {
    it('returns an object with key of value and property of count', () => {
      const test = 'hello world';
      const actual = countFrequencies(test);
      const expected = { h: 1, e: 1, l: 3, o: 2, w: 1, r: 1, d: 1 };
      expected(actual).toEqual(expected);
    });
  });
});
