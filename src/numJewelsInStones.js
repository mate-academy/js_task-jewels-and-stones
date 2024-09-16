'use strict';

/**
 * You're given 2 strings:
 *  - jewels - representing the types of stones that are jewels,
 *  - stones - representing all the stones you have.
 *
 * You want to know how many of the stones you have are also jewels.
 *
 * Example 1:
 * Input: jewels = "aA", stones = "aAAbbbb"
 * Output: 3
 *
 * Example 2:
 * Input: jewels = "z", stones = "ZZ"
 * Output: 0
 *
 * Notes:
 *  - stones and jewels will contain only letters and have length at most 50.
 *  - The characters in jewels are unique.
 *  - "a" is considered a different type of stone from "A"
 *
 * @param {string} jewels
 * @param {string} stones
 *
 * @return {number}
 */
function numJewelsInStones(jewels, stones) {
  const filteredJewels = jewels.match(/[^A-Za-z]/g);
  if (filteredJewels !== null) {
    return 0;
  };
  const regexp = new RegExp(`[${jewels}]`, 'g');
  const result = stones.match(regexp);
  if (result === null) {
    return 0;
  };
  return result.length > 0 ? result.length : 0;
}

module.exports = numJewelsInStones;
