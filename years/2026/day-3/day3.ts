import path from "path";
import { NEWLINE_RGX } from "../../../constants";
import { getDirname, readFile } from "../../../helpers/files";

const INPUT_FILE = path.join(getDirname(import.meta.url), "input.txt");
const lines = readFile(INPUT_FILE).split(NEWLINE_RGX);

const matrix = lines.map((row) => row.split(""));

const TREE = "#";


const countTreeSquares = (grid: readonly string[][]): number => {
  const rows = grid.length;
  const cols = grid[0]?.length ?? 0;
  let squaresCount = 0;

  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      if (grid[r]?.[c] !== TREE) continue;

      for (let size = 1; r + size < rows && c + size < cols; size++) {
        const hasTopRight = grid[r]?.[c + size] === TREE;
        const hasBottomLeft = grid[r + size]?.[c] === TREE;
        const hasBottomRight = grid[r + size]?.[c + size] === TREE;

        if (hasTopRight && hasBottomLeft && hasBottomRight) {
          squaresCount++;
        }
      }
    }
  }

  return squaresCount;
};


console.log(countTreeSquares(matrix));