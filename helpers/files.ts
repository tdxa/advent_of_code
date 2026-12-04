import { readFileSync } from "fs";
import { fileURLToPath } from "url";
import path from "path";

export const readFile = (path: string) => readFileSync(path, "utf-8")

/** Resolves the directory of the calling module from its `import.meta.url`. */
export const getDirname = (importMetaUrl: string) =>
  path.dirname(fileURLToPath(importMetaUrl));

