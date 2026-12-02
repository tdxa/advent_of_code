import { execFileSync } from "child_process";
import fs from "fs";

const [, , year, day] = process.argv;

const isValidInput = (yearValue: string, dayValue: string): boolean => {
  const isValidYear = /^\d{4}$/.test(yearValue);
  const isValidDay = /^\d{1,2}$/.test(dayValue);
  return isValidYear && isValidDay;
};

const getScriptPath = (yearValue: string, dayValue: string): string => {
  if (!isValidInput(yearValue, dayValue)) {
    throw new Error(
      "Invalid year or day format. Please provide a valid year (e.g., 2026) and day (e.g., 1).",
    );
  }

  return `./years/${yearValue}/day-${dayValue}/day${dayValue}.ts`;
};

try {
  if (!year || !day) {
    console.error("Usage: npm run advent -- <year> <day>");
    process.exit(1);
  }

  const scriptPath = getScriptPath(year, day);

  if (!fs.existsSync(scriptPath)) {
    throw new Error(`File '${scriptPath}' does not exist.`);
  }

  execFileSync("tsx", [scriptPath], { stdio: "inherit" });
} catch (error) {
  const message = error instanceof Error ? error.message : String(error);
  console.error(message);
  process.exit(1);
}