// Build data/*.csv from archive/mts-table-4-customs-duties.json (deterministic,
// no network, no dependencies; Node 18+).
//   node scripts/build.mjs
//
// Amounts are copied as the API serves them (US dollars, two decimals); no
// arithmetic is applied to any published value. The build checks that the
// series is internally consistent before writing.

import { readFileSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const rows = JSON.parse(readFileSync(join(ROOT, "archive/mts-table-4-customs-duties.json"), "utf8")).data;

const cents = (s) => {
  if (!/^-?\d+\.\d{2}$/.test(s)) throw new Error(`unexpected amount ${s}`);
  return BigInt(s.replace(".", ""));
};
const fail = (msg) => { throw new Error(msg); };

// One row per statement, consecutive months, all the same MTS line.
const seen = new Set();
let prev = null;
for (const r of rows) {
  if (r.classification_desc !== "Customs Duties" || r.table_nbr !== "4" || r.data_type_cd !== "D" || r.record_type_cd !== "RSG") fail(`unexpected row ${r.record_date}`);
  const month = r.record_date.slice(0, 7);
  if (seen.has(month)) fail(`duplicate ${month}`);
  seen.add(month);
  if (prev) {
    const d = new Date(prev.record_date.slice(0, 7) + "-01T00:00:00Z");
    d.setUTCMonth(d.getUTCMonth() + 1);
    if (d.toISOString().slice(0, 7) !== month) fail(`gap before ${month}`);
  }
  // gross - refunds = net, to the cent
  for (const p of ["current_month", "current_fytd", "prior_fytd"]) {
    if (cents(r[`${p}_gross_rcpt_amt`]) - cents(r[`${p}_refund_amt`]) !== cents(r[`${p}_net_rcpt_amt`])) fail(`${month} ${p}: gross - refunds != net`);
  }
  // year to date = previous year to date + this month (within 1 dollar), or = this month in October
  for (const m of ["gross_rcpt", "refund", "net_rcpt"]) {
    const ytd = cents(r[`current_fytd_${m}_amt`]), cur = cents(r[`current_month_${m}_amt`]);
    const base = r.record_calendar_month === "10" ? 0n : prev && prev.record_fiscal_year === r.record_fiscal_year ? cents(prev[`current_fytd_${m}_amt`]) : null;
    if (base !== null) {
      const diff = ytd - base - cur;
      if (diff > 100n || diff < -100n) fail(`${month} ${m}: year-to-date chain off by ${diff} cents`);
    }
  }
  prev = r;
}

// Monthly file
const fiscalMonth = (m) => ((Number(m) + 2) % 12) + 1; // October = 1
const monthly = ["month,record_date,fiscal_year,fiscal_month,gross_usd,refunds_usd,net_usd,fytd_gross_usd,fytd_refunds_usd,fytd_net_usd"];
for (const r of rows) {
  monthly.push([
    r.record_date.slice(0, 7), r.record_date, r.record_fiscal_year, fiscalMonth(r.record_calendar_month),
    r.current_month_gross_rcpt_amt, r.current_month_refund_amt, r.current_month_net_rcpt_amt,
    r.current_fytd_gross_rcpt_amt, r.current_fytd_refund_amt, r.current_fytd_net_rcpt_amt,
  ].join(","));
}
writeFileSync(join(ROOT, "data/customs-duties-monthly.csv"), monthly.join("\n") + "\n");

// Fiscal-year file: complete years only, from each September statement's year-to-date
// columns; the first September statement's prior-year columns give the year before.
const septs = rows.filter((r) => r.record_calendar_month === "09");
const annual = ["fiscal_year,gross_usd,refunds_usd,net_usd,source_statement,source_columns"];
const first = septs[0];
annual.push([Number(first.record_fiscal_year) - 1, first.prior_fytd_gross_rcpt_amt, first.prior_fytd_refund_amt, first.prior_fytd_net_rcpt_amt, first.record_date, "prior_fytd"].join(","));
for (const r of septs) {
  annual.push([r.record_fiscal_year, r.current_fytd_gross_rcpt_amt, r.current_fytd_refund_amt, r.current_fytd_net_rcpt_amt, r.record_date, "current_fytd"].join(","));
}
// The prior-year columns of every later September statement must equal the year before.
for (let i = 1; i < septs.length; i++) {
  for (const m of ["gross_rcpt", "refund", "net_rcpt"]) {
    if (septs[i][`prior_fytd_${m}_amt`] !== septs[i - 1][`current_fytd_${m}_amt`]) fail(`FY${septs[i - 1].record_fiscal_year} ${m} differs in the next September statement`);
  }
}
writeFileSync(join(ROOT, "data/customs-duties-fiscal-year.csv"), annual.join("\n") + "\n");
console.log(`monthly: ${rows.length} rows (${rows[0].record_date.slice(0, 7)} to ${rows.at(-1).record_date.slice(0, 7)}); fiscal-year: ${annual.length - 1} rows`);
