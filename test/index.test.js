import test from "node:test";
import assert from "node:assert/strict";
import { checkDocument, checkDocuments } from "../src/index.js";

const today = "2026-12-24";

test("marks a future document valid", () => {
  const result = checkDocument(
    { type: "insurance", expiryDate: "2027-06-30" },
    { today },
  );
  assert.equal(result.status, "valid");
  assert.ok(result.daysLeft > 30);
});

test("marks a document expiring within 30 days", () => {
  const result = checkDocument(
    { type: "fitness", expiryDate: "2027-01-10" },
    { today },
  );
  assert.equal(result.status, "expiring-soon");
  assert.equal(result.daysLeft, 17);
});

test("marks a past document expired", () => {
  const result = checkDocument(
    { type: "permit", expiryDate: "2026-12-20" },
    { today },
  );
  assert.equal(result.status, "expired");
  assert.equal(result.daysLeft, -4);
});

test("summarises a document set", () => {
  const report = checkDocuments(
    [
      { type: "registration", expiryDate: "2028-01-01" },
      { type: "pollution", expiryDate: "2026-12-01" },
    ],
    { today },
  );
  assert.equal(report.ok, false);
  assert.equal(report.expired.length, 1);
  assert.equal(report.valid.length, 1);
});

test("rejects unknown document types", () => {
  assert.throws(
    () => checkDocument({ type: "passport", expiryDate: "2027-01-01" }, { today }),
    /type must be one of/,
  );
});
