import { readdirSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";

const inputFolder = process.env.MAKEFUN_INPUT_DIR || "/input";
const outputFolder = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const inputFiles = readdirSync(inputFolder).filter((name) => /\.in$/.test(name));
if (inputFiles.length !== 1) throw new Error("Expected exactly one .in file");
const inputName = inputFiles[0];
const inputText = readFileSync(inputFolder + "/" + inputName, "utf8");

const outputText = inputText.split("\n").map((line) => {
  const letters = [...line];
  for (let index = 0; index + 1 < letters.length; index += 2) {
    const first = letters[index];
    letters[index] = letters[index + 1];
    letters[index + 1] = first;
  }
  return letters.join("");
}).join("\n");

mkdirSync(outputFolder, { recursive: true });
const outputName = inputName.replace(/\.in$/, ".out");
writeFileSync(outputFolder + "/" + outputName, outputText);

// A swap only reorders characters inside each line, so the answer must
// have exactly the same number of bytes as the input. Fail loudly if not.
const inputSize = readFileSync(inputFolder + "/" + inputName).length;
const outputSize = readFileSync(outputFolder + "/" + outputName).length;
if (inputSize !== outputSize) {
  throw new Error("Output size does not match input size");
}
