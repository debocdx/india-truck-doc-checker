#!/usr/bin/env node
import { readFile } from "node:fs/promises";
import { checkDocuments } from "./index.js";

const file = process.argv[2];
if (!file) {
  console.error("Usage: india-truck-doc-checker <documents.json>");
  process.exit(2);
}

const documents = JSON.parse(await readFile(file, "utf8"));
const report = checkDocuments(documents);
for (const result of report.results) {
  console.log(`${result.status.toUpperCase()}: ${result.message} (${result.expiryDate})`);
}
process.exit(report.expired.length ? 1 : 0);
