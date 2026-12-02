import { execFileSync } from "node:child_process";
import fs from "node:fs";

const [, , year, day] = process.argv;

const isValidInput = (yearValue: string, dayValue: string): boolean => {
  const isValidYear = /^\d{4}$/.test(yearValue);
  const isValidDay = /^\d{1,2}$/.test(dayValue);
  return isValidYear && isValidDay;
};

const getTestPath = (yearValue: string, dayValue: string): string => {
  if (!isValidInput(yearValue, dayValue)) {
    throw new Error(
      "Invalid year or day format. Please provide a valid year (e.g., 2026) and day (e.g., 1).",
    );
  }

  return `./years/${yearValue}/day-${dayValue}/day${dayValue}.test.ts`;
};

try {
  if (!year || !day) {
    console.error("Usage: npm run advent-test -- <year> <day>");
    process.exit(1);
  }

  const testPath = getTestPath(year, day);

  if (!fs.existsSync(testPath)) {
    throw new Error(`File '${testPath}' does not exist.`);
  }

  execFileSync("jest", [testPath], {
    stdio: "inherit",
    env: {
      ...process.env,
      NODE_OPTIONS: process.env.NODE_OPTIONS
        ? `${process.env.NODE_OPTIONS} --experimental-vm-modules`
        : "--experimental-vm-modules",
    },
  });
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  process.exit(1);
}