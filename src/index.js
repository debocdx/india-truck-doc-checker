const DAY_MS = 24 * 60 * 60 * 1000;

export const DOCUMENT_TYPES = [
  "registration",
  "insurance",
  "fitness",
  "permit",
  "pollution",
  "driving-licence",
  "eway-bill",
];

function parseDate(value, field) {
  const date = value instanceof Date ? value : new Date(value);
  if (Number.isNaN(date.getTime())) {
    throw new TypeError(`${field} must be a valid date`);
  }
  return new Date(Date.UTC(date.getUTCFullYear(), date.getUTCMonth(), date.getUTCDate()));
}

export function checkDocument(document, options = {}) {
  if (!document || typeof document !== "object") {
    throw new TypeError("document must be an object");
  }
  const type = String(document.type || "").trim().toLowerCase();
  if (!DOCUMENT_TYPES.includes(type)) {
    throw new TypeError(`type must be one of: ${DOCUMENT_TYPES.join(", ")}`);
  }
  const today = parseDate(options.today || new Date(), "today");
  const expiry = parseDate(document.expiryDate, "expiryDate");
  const warnWithinDays = options.warnWithinDays ?? 30;
  const daysLeft = Math.round((expiry - today) / DAY_MS);
  const status = daysLeft < 0 ? "expired" : daysLeft <= warnWithinDays ? "expiring-soon" : "valid";

  return {
    type,
    number: document.number || null,
    expiryDate: expiry.toISOString().slice(0, 10),
    daysLeft,
    status,
    message:
      status === "expired"
        ? `${type} expired ${Math.abs(daysLeft)} day(s) ago`
        : status === "expiring-soon"
          ? `${type} expires in ${daysLeft} day(s)`
          : `${type} is valid for ${daysLeft} more day(s)`,
  };
}

export function checkDocuments(documents, options = {}) {
  if (!Array.isArray(documents)) throw new TypeError("documents must be an array");
  const results = documents.map((document) => checkDocument(document, options));
  return {
    ok: results.every((result) => result.status === "valid"),
    expired: results.filter((result) => result.status === "expired"),
    expiringSoon: results.filter((result) => result.status === "expiring-soon"),
    valid: results.filter((result) => result.status === "valid"),
    results,
  };
}
