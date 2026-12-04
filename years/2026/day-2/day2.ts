import path from "path";
import { NEWLINE_RGX } from "../../../constants/index.js";
import { getDirname, readFile } from "../../../helpers/files.js";

const INPUT_FILE = path.join(getDirname(import.meta.url), "input.txt");

const program = readFile(INPUT_FILE).split(NEWLINE_RGX)[0] ?? "";

const WAYPOINT_PATTERN = "roygbv";

const calculateDistance = (program: string): number => {
  let pos = 0;
  let totalDistance = 0;

  for (const targetColor of program) {
    let nextPos = pos + 1;

    while (WAYPOINT_PATTERN[nextPos % WAYPOINT_PATTERN.length] !== targetColor) {
      nextPos++;
    }

    const stepDistance = nextPos - pos;
    totalDistance += stepDistance;
    pos = nextPos;
  }

  return totalDistance;
};

console.log(calculateDistance(program));
