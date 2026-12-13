// One deterministic line, written exactly as reviewed by the wallet itself.
import * as fs from "node:fs";
import * as path from "node:path";

const review: string = [
  "★★☆☆☆ I'm your tired wallet: I funded a 2:13am $87 air fryer,",
  "$12/mo for a meditation app unopened since March, and round-ups",
  "I never agreed to. Great owner, terrible seating.",
].join(" ");

const destinations: string[] = [
  "/output/entry.txt",
  path.join(".", "output", "entry.txt"),
];

let written = false;
for (const destination of destinations) {
  if (written) break;
  try {
    fs.mkdirSync(path.dirname(destination), { recursive: true });
    fs.writeFileSync(destination, `${review}\n`, { encoding: "utf8" });
    written = true;
  } catch {
    // Fall through to the local output directory.
  }
}

if (!written) {
  throw new Error("Unable to write entry.txt to any destination.");
}
