import path from "node:path";
import { getDirname, readFile } from "../../../helpers/files.js";
import { parseToNumber } from "../../../helpers/number.js";
import { getFrequentByDirection, multiplyAllElementsArray } from "../../../helpers/array.js";

import { WINDOWS_NEWLINE } from "../../../constants/index.js";

const INPUT_FILE = path.join(getDirname(import.meta.url), "input.txt");

const parseIds = (rawInput: string): number[] =>
  rawInput
    .split(WINDOWS_NEWLINE)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => parseToNumber(line));



export const solveOne = (rawInput: string): number => {
  const ids = parseIds(rawInput);


  const topThree = getFrequentByDirection(ids, 3, "top");

  if (topThree.length < 3) { 
    throw new Error("Expected at least 3 distinct IDs in input.");
  }

  return multiplyAllElementsArray(topThree.map((entry) => entry.value));
};

export const solveTwo = (rawInput: string): number => {
  const ids = parseIds(rawInput);


  const topThree = getFrequentByDirection(ids, 3, "less");

  if (topThree.length < 3) {
    throw new Error("Expected at least 3 distinct IDs in input.");
  }

  return multiplyAllElementsArray(topThree.map((entry) => entry.value));
};

console.log(solveOne(readFile(INPUT_FILE)));
console.log(solveTwo(readFile(INPUT_FILE)));

