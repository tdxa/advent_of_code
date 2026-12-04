import path from "node:path";
import { NEWLINE_RGX } from "../../../constants/index.js";
import { getDirname, readFile } from "../../../helpers/files.js";
import { countFrequencies } from "../../../helpers/array.js";

const INPUT_FILE = path.join(getDirname(import.meta.url), "input.txt");
const WAYPOINT_PATTERN = "roygbv";

const getStepDistance = (currentPos: number, targetColor: string): number => {
  const currentIndex = currentPos % WAYPOINT_PATTERN.length;
  const targetIndex = WAYPOINT_PATTERN.indexOf(targetColor);

  if (targetIndex === -1) {
    throw new Error(`Unknown waypoint color: "${targetColor}"`);
  }

  const diff = targetIndex - currentIndex;
  return diff > 0 ? diff : diff + WAYPOINT_PATTERN.length;
};

const pickFurthestInstruction = (
  currentPos: number,
  remaining: Map<string, number>,
): { color: string; distance: number } => {
  let bestColor: string | undefined;
  let maxDistance = -1;

  for (const [color, count] of remaining) {
    if (count <= 0) continue;

    const distance = getStepDistance(currentPos, color);
    if (distance > maxDistance) {
      maxDistance = distance;
      bestColor = color;
    }
  }

  if (bestColor === undefined) {
    throw new Error("No remaining instructions to pick.");
  }

  remaining.set(bestColor, (remaining.get(bestColor) ?? 1) - 1);
  return { color: bestColor, distance: maxDistance };
};

const calculateDistance = (
  program: string,
  rearrange = false,
): number => {
  const remaining = rearrange ? countFrequencies([...program]) : null;
  let pos = 0;
  let totalDistance = 0;

  for (let step = 0; step < program.length; step++) {
    let distance: number;

    if (remaining) {
      ({ distance } = pickFurthestInstruction(pos, remaining));
    } else {
      const color = program[step];
      if (!color) {
        throw new Error(`Missing instruction at step ${step}.`);
      }
      distance = getStepDistance(pos, color);
    }

    totalDistance += distance;
    pos += distance;
  }

  return totalDistance;
};

const program = readFile(INPUT_FILE).split(NEWLINE_RGX)[0]?.trim() ?? "";

if (program.length > 0) {
  console.log("Part 1:", calculateDistance(program, false));
  console.log("Part 2:", calculateDistance(program, true));
}