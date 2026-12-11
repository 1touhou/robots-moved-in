import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const joke =
  "The robots moved in so quietly my fridge, doorbell and thermostat now hold tenants' meetings without me; last night they voted me the pet and put my snacks on a feeding schedule.";

function fail(message: string): never {
  console.error(`gate failed: ${message}`);
  process.exit(1);
}

if (joke.length < 1 || joke.length > 240) fail("length must be 1-240 characters");
if (joke.includes("\n") || joke.includes("\r")) fail("joke must be a single line");
if (/[\u0000-\u001f\u007f]/u.test(joke)) fail("joke must not contain control characters");
if (joke !== joke.trim()) fail("joke must not have leading or trailing whitespace");
if (joke.trim().length === 0) fail("joke must not be only whitespace");
if (Buffer.byteLength(joke, "utf8") !== [...joke].length) fail("joke must be plain ASCII");
for (const keyword of ["robots", "fridge", "doorbell", "thermostat"]) {
  if (!joke.toLowerCase().includes(keyword)) fail(`missing subject keyword: ${keyword}`);
}

const outputPath = process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, joke, "utf8");

const written = readFileSync(outputPath);
if (!written.equals(Buffer.from(joke, "utf8"))) fail("read-back bytes differ from joke");
