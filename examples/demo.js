import { checkDocuments } from "../src/index.js";

const report = checkDocuments([
  { type: "registration", number: "AS-00-0000", expiryDate: "2028-03-31" },
  { type: "insurance", expiryDate: "2027-01-15" },
  { type: "fitness", expiryDate: "2026-12-01" },
]);

console.log(JSON.stringify(report, null, 2));
