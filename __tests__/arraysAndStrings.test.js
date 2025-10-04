const countFreq = require('../main')
describe('testing arrays and strings DSA', () => {
  it('should return an object with keys of array elements and values of frequency occured', () => {
    const test = [1, 2, 2, 3, 3, 3];
    const actual = countFreq(test)
    const result = {'1' : 1, '2' : 2, '3' : 3}
    expect(actual).toEqual(result)
  })
})