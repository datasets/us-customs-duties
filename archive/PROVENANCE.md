# Provenance

Retrieved on 2026-11-28 by `scripts/fetch.mjs` with the User-Agent `datahub-commons-refresh/1.0 (+https://github.com/datasets; hello@datahub.io)`. Publisher: US Department of the Treasury, Bureau of the Fiscal Service.

| File | URL | sha256 |
|---|---|---|
| `mts-table-4-customs-duties.json` | https://api.fiscaldata.treasury.gov/services/api/fiscal_service/v1/accounting/mts/mts_table_4?filter=classification_desc:eq:Customs%20Duties&sort=record_date&page%5Bsize%5D=1000 | `63efaf68654587c7fd552c4755ae5d43f92eb1ee56b969cf416b9a5e5c00c80c` |

`sources.json` records the same (written by the fetch script). Two fetches on 2026-11-28 returned byte-identical files.

- Endpoint: Monthly Treasury Statement (MTS) Table 4, "Receipts of the U.S. Government" (`mts_table_4`), dataset page https://fiscaldata.treasury.gov/datasets/monthly-treasury-statement/receipts-of-the-u-s-government. On the retrieval date the dataset page showed "Last Updated 11/27/2026" and "New Data Expected 12/10/2026"; Fiscal Data's metadata gave the table's earliest date as 2015-03-31 and latest as 2026-10-31.
- The response holds 140 rows (`total-count` 140), one per statement, all with `classification_desc` "Customs Duties", `table_nbr` 4, `line_code_nbr` 405, `data_type_cd` D (detail) and `record_type_cd` RSG (receipt source group).
- Field definitions, from Fiscal Data's metadata (https://api.fiscaldata.treasury.gov/services/dtg/metadata/): `record_date` "The date that data was published." (in practice the last day of the month covered); gross receipts "The total amount received by the United States Government without regard to refunds or other offsets, for the month."; refunds "The return of excess payments to or by the Government for the month."; net receipts "The total amount received by the United States Government after refunds or other offsets, for the month."; `classification_id` "This ID changes each time the MTS is published", so it is not carried into the CSVs.
- Units: amounts are served as dollars with two decimals (type CURRENCY), although the dataset description says "All values are reported in millions of U.S. dollars" (true of the printed statements).

## Cross-check against the printed statements

The Customs Duties line of Table 4 (page 9) was checked against six original MTS PDFs (statements for May to October 2026, retrieved 2026-11-25; table below). For every month, the API's gross, refunds, net and fiscal-year-to-date net, rounded to the nearest million dollars, equal the printed figures. The PDFs are not archived here.

| Statement | URL | sha256 |
|---|---|---|
| 2026-05 | `https://fiscaldata.treasury.gov/static-data/published-reports/mts/MonthlyTreasuryStatement_202605.pdf` | `8ffa9e6f8d1ab0fc53efb484e43254190fcb91fee65c94982d7f484cfd2c4450` |
| 2026-06 | `https://fiscaldata.treasury.gov/static-data/published-reports/mts/MonthlyTreasuryStatement_202606.pdf` | `6889ee8daa187101dcea66828a89686727b6e77a5342ca8c0a3274839bbc7510` |
| 2026-07 | `https://fiscaldata.treasury.gov/static-data/published-reports/mts/MonthlyTreasuryStatement_202607.pdf` | `c6a45e101f271e9b186b7d3b7ecead9edfa30cbdd882ce8fa292803b1f14b7ee` |
| 2026-08 | `https://fiscaldata.treasury.gov/static-data/published-reports/mts/MonthlyTreasuryStatement_202608.pdf` | `99c1aeb069f1338101fb0b775b438937bc0cc1dac5f2739517d01efa508c849b` |
| 2026-09 | `https://fiscaldata.treasury.gov/static-data/published-reports/mts/MonthlyTreasuryStatement_202609.pdf` | `fcabeccdc7052960ffe8ec2c8a539aed9c1f49d47aedc2cbee39d50f0585e7db` |
| 2026-10 | `https://fiscaldata.treasury.gov/static-data/published-reports/mts/MonthlyTreasuryStatement_202610.pdf` | `956fca41af770139de490eff3f6d524367d28e7904761053cd8759ba075cb725` |

## Revisions

Each record is the figure as published in that month's statement; Fiscal Data adds a new set of rows each month and does not restate earlier statements. Checks run on this file: for every statement the "prior fiscal year to date" columns equal the previous year's published "current fiscal year to date" figures for the same month (no differences), and each month's year-to-date figure equals the previous month's plus the current month to within one dollar (largest gap 65 cents, December 2025).

## Licence

From Fiscal Data's API documentation, https://fiscaldata.treasury.gov/api-documentation/, section "License and Authorization", quoted verbatim:

> The U.S. Department of the Treasury, Bureau of the Fiscal Service is committed to providing open data as part of its mission to promote the financial integrity and operational efficiency of the federal government. The data is offered free, without restriction, and available to copy, adapt, redistribute, or otherwise use for non-commercial or commercial purposes.

Fiscal Data's About Us page, https://fiscaldata.treasury.gov/about-us/, section "Licensing", says the same:

> The U.S. Department of the Treasury’s Bureau of the Fiscal Service is committed to providing open data. The data on this site is available to copy, adapt, redistribute, or otherwise use for non-commercial and commercial purposes.

The data is also a work of the US federal government (17 U.S.C. 105), recorded as US-PD.
