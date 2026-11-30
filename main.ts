// Your Fridge's Worst Advice
// One line of terrible advice from a fridge that honestly thinks it helps.
import { mkdir, writeFile } from "node:fs/promises";
import * as path from "node:path";

const entryConfig = {
  // The fridge's confession: skip the plate, eat standing up, blame Big Dishwasher.
  advice: "Eat the leftovers straight from the tub, standing up — plates are a scam invented by Big Dishwasher.",
  minChars: 1,
  maxChars: 280,
  fileName: "entry.txt",
};

function resolveOutputDir(): string {
  const fromEnv = process.env.MAKEFUN_OUTPUT_DIR;
  if (fromEnv && fromEnv.trim().length > 0) return fromEnv;
  return path.join(process.cwd(), "output");
}

function validate(text: string): void {
  // Gate mirror: the sealed scorer accepts 1–280 chars of non-blank UTF-8 text.
  const trimmed = text.trim();
  if (trimmed.length < entryConfig.minChars) {
    throw new Error("entry is empty");
  }
  if (text.length > entryConfig.maxChars) {
    throw new Error(`entry is ${text.length} chars, over the ${entryConfig.maxChars} cap`);
  }
  if (!/[a-z]/i.test(text)) {
    throw new Error("entry has no letters");
  }
}

async function emitEntry(): Promise<string> {
  validate(entryConfig.advice);
  const dir = resolveOutputDir();
  await mkdir(dir, { recursive: true });
  const target = path.join(dir, entryConfig.fileName);
  await writeFile(target, entryConfig.advice, "utf8");
  return target;
}

const writtenTo = await emitEntry();
console.log(`wrote ${entryConfig.advice.length} chars to ${writtenTo}`);
