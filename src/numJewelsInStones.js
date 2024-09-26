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
  if (jewels === '' || stones === '') {
    return 0;
  }

  let jewelsNoneSumb = '';

  for (let i = 0; i < jewels.length; i++) {
    if (jewels[i].toLowerCase() >= 'a' && jewels[i].toLowerCase() <= 'z') {
      jewelsNoneSumb += jewels[i];
    }
  }

  let sortJewels = '';

  for (let i = 0; i < jewelsNoneSumb.length; i++) {
    if (sortJewels.indexOf(jewelsNoneSumb[i]) === -1) {
      sortJewels += jewelsNoneSumb[i];
    }
  }

  let countStones = 0;

  for (let i = 0; i < sortJewels.length; i++) {
    for (let j = 0; j < stones.length; j++) {
      if (sortJewels[i] === stones[j]) {
        countStones++;
      }
    }
  }

  return countStones;
}

module.exports = numJewelsInStones;
