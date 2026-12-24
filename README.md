# India Truck Document Checker

A small open-source JavaScript library and CLI that checks Indian truck document expiry dates and warns before they lapse.

Built for drivers, owner-operators, small fleets and logistics builders who want document alerts without a heavy platform.

## Supported documents

- Registration
- Insurance
- Fitness certificate
- Permit
- Pollution certificate (PUC)
- Driving licence
- E-way bill

## Use as a library

```js
import { checkDocuments } from "india-truck-doc-checker";

const report = checkDocuments([
  { type: "insurance", expiryDate: "2027-01-15" },
  { type: "fitness", expiryDate: "2026-12-01" },
]);

console.log(report.expired);
console.log(report.expiringSoon);
```

## Use as a CLI

Create `documents.json`:

```json
[
  { "type": "insurance", "expiryDate": "2027-01-15" },
  { "type": "permit", "expiryDate": "2027-08-31" }
]
```

Run:

```bash
node src/cli.js documents.json
```

The CLI exits with code `1` if any document is expired, so it can be used in scripts and reminders.

## Develop

```bash
npm test
npm run demo
```

Requires Node.js 18 or newer. No runtime dependencies.

## Roadmap

- Hindi and Assamese alert messages
- WhatsApp/SMS reminder examples
- CSV import for small fleets
- Document checklist by vehicle class and permit type
- Examples for integrating with fleet dashboards

## Contributing

Issues and pull requests are welcome. Please keep changes small, add tests, and explain the real driver/fleet problem your change solves.

## Licence

MIT
