import path from "node:path";
import { readFile } from "../../../helpers/files.js";
import { parseToNumber } from "../../../helpers/number.js";
import { getTopFrequent, multiplyAllElementsArray } from "../../../helpers/array.js";

import { WINDOWS_NEWLINE } from "../../../constants/index.js";

const INPUT_FILE = path.join(import.meta.dirname, "input.txt");

const parseIds = (rawInput: string): number[] =>
  rawInput
    .split(WINDOWS_NEWLINE)
    .map((line) => line.trim())
    .filter((line) => line.length > 0)
    .map((line) => parseToNumber(line));



const solve = (rawInput: string): number => {
  const ids = parseIds(rawInput);


  const topThree = getTopFrequent(ids, 3);

  if (topThree.length < 3) {
    throw new Error("Expected at least 3 distinct IDs in input.");
  }

  return multiplyAllElementsArray(topThree.map((entry) => entry.value));
};

console.log(solve(readFile(INPUT_FILE)));

