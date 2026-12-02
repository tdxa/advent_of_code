import { parseToNumber } from "./number";

export const sumArray = (array: Array<string | number>): number =>
  array.reduce((acc: number, curr) => acc + parseToNumber(curr), 0);

export const multiplyAllElementsArray = (array: Array<number>): number =>
  array.reduce((a, b) => a * b);

/**
 * Counts the occurrences of a specified number value in an array.
 *
 * @param {Array<number>} arr - The array of numbers to search.
 * @param {number} value - The value to count occurrences of.
 * @returns {number} The number of times `value` appears in `arr`.
 *
 * @example
 * const arr = [1, 2, 3, 2, 4, 2];
 * const value = 2;
 *
 * const occurrences = count(arr, value);
 * Output: 3
 */
export const getValueFrequency = (arr: Array<number>, value: number) =>
  arr.filter((val) => val === value).length;


/**
 * Counts how many times each element appears in an array.
 *
 * @template T - The type of elements in the input array.
 * @param {readonly T[]} items - The array of elements to count.
 * @returns {Map<T, number>} A map from each unique element to its occurrence count.
 *
 * @example
 * const counts = countFrequencies(["a", "b", "a"]);
 * // Map(2) { "a" => 2, "b" => 1 }
 */
export const countFrequencies = <T>(items: readonly T[]): Map<T, number> => {
  const counts = new Map<T, number>();

  for (const item of items) {
    counts.set(item, (counts.get(item) ?? 0) + 1);
  }

  return counts;
};


export type FrequencyDirection = "top" | "less";

/**
 * Returns the most or least frequent elements from an array.
 */
export const getFrequentByDirection = <T>(
  items: readonly T[],
  limit: number,
  direction: FrequencyDirection = "top",
): Array<{ value: T; count: number }> => {
  const safeLimit = Math.max(0, limit);

  if (safeLimit === 0) return [];

  const multiplier = direction === "top" ? -1 : 1;

  return Array.from(countFrequencies(items), ([value, count]) => ({
    value,
    count,
  }))
    .sort((a, b) => (a.count - b.count) * multiplier)
    .slice(0, safeLimit);
};