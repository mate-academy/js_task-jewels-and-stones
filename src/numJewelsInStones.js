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
  let result = 0;
  let stonesWithoutDigits = '';
  const alpabet = jewels.replace(/\s|[0-9_]|\W|[#$%^&*()]/g);

  for (let i = 0; i < alpabet.length; i++) {
    if (stonesWithoutDigits.indexOf(alpabet[i]) === -1) {
      stonesWithoutDigits += alpabet[i];
    }
  }

  for (let i = 0; i < stonesWithoutDigits.length; i++) {
    for (let j = 0; j < stones.length; j++) {
      if (stonesWithoutDigits[i] === stones[j]) {
        result++;
      }
    }
  }

  return result;
}

module.exports = numJewelsInStones;
