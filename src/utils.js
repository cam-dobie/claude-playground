/**
 * Capitalise the first letter of a string.
 */
const capitalise = (str) => {
  if (typeof str !== 'string' || str.length === 0) return '';
  return str.charAt(0).toUpperCase() + str.slice(1);
};

/**
 * Clamp a number between a minimum and maximum value.
 */
const clamp = (num, min, max) => Math.min(Math.max(num, min), max);

/**
 * Return a new array with duplicate values removed.
 */
const unique = (arr) => [...new Set(arr)];

module.exports = { capitalise, clamp, unique };
