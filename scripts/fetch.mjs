// Download the Customs Duties rows of Monthly Treasury Statement (MTS) Table 4,
// "Receipts of the U.S. Government", from the Treasury Fiscal Data API into
// archive/, unchanged.
//   node scripts/fetch.mjs        (no dependencies; Node 18+)
//
// API docs: https://fiscaldata.treasury.gov/api-documentation/
// Dataset:  https://fiscaldata.treasury.gov/datasets/monthly-treasury-statement/receipts-of-the-u-s-government
// Endpoint: /v1/accounting/mts/mts_table_4 (earliest record 2015-03-31)
//
// This is a frozen snapshot. Running it again later returns the same rows plus
// any newer monthly statements; rebuild and update the README if you do.

import { createHash } from "node:crypto";
import { writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ARCHIVE = join(dirname(fileURLToPath(import.meta.url)), "..", "archive");
const HEADERS = { "User-Agent": "datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)" };
const API = "https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/mts/mts_table_4";
const NAME = "mts-table-4-customs-duties.json";
const URL_ = `${API}?filter=classification_desc:eq:Customs%20Duties&sort=record_date&page%5Bsize%5D=1000`;

const res = await fetch(URL_, { headers: HEADERS });
if (!res.ok) throw new Error(`${NAME}: HTTP ${res.status}`);
const buf = Buffer.from(await res.arrayBuffer());
const json = JSON.parse(buf.toString("utf8"));
if (!Array.isArray(json.data) || json.data.length === 0) throw new Error("no data rows");
if (json.meta["total-count"] !== json.data.length) throw new Error(`paging: got ${json.data.length} of ${json.meta["total-count"]}`);
writeFileSync(join(ARCHIVE, NAME), buf);
const sha256 = createHash("sha256").update(buf).digest("hex");
const out = { retrieved: new Date().toISOString().slice(0, 10), files: [{ name: NAME, url: URL_, bytes: buf.length, rows: json.data.length, sha256 }] };
writeFileSync(join(ARCHIVE, "sources.json"), JSON.stringify(out, null, 2) + "\n");
console.log(`${NAME}  ${json.data.length} rows  ${buf.length} bytes  sha256 ${sha256}`);
