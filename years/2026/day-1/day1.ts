import { readFile } from "../../../helpers/files";
import { WINDOWS_NEWLINE } from "../../../constants/index";
import path from "path";

const INPUT_FILE = path.join(import.meta.dirname, "input.txt");

const lines = readFile(INPUT_FILE).split(WINDOWS_NEWLINE);


console.log(lines);
