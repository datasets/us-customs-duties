US customs duties quadrupled to more than $30 billion a month in 2025 as new tariffs took hold; then in June 2026 the government refunded $49 billion, twice what it collected. US federal customs duties by month from March 2015 to October 2026: what US Customs collected (gross receipts), what it paid back (refunds) and the difference (net receipts), for each month and for the fiscal year to date. Amounts are in US dollars to the cent, as served by the Treasury Fiscal Data API. The source is the Customs Duties line of the Monthly Treasury Statement (MTS), Table 4, Receipts of the U.S. Government, published by the US Treasury's Bureau of the Fiscal Service. A second file gives complete fiscal-year totals for FY2014 to FY2026.

This is a frozen snapshot taken on 2026-11-28; the latest statement in it covers October 2026 (the first month of FY2027). Treasury publishes a new statement each month (as of retrieval, the November 2026 statement was scheduled for 10 December 2026), so the live series runs on past this snapshot.

## What stands out

As of the October 2026 statement, May, June and July 2026 are the only months since March 2015 in which the US government refunded more customs duties than it collected. In June 2026 it collected $23.63 billion and refunded $49.18 billion, more than twice as much, so net customs receipts were minus $25.56 billion. Before 2026 the largest monthly refund in the series was $1.74 billion (October 2025).

Over fiscal year 2026 (October 2025 to September 2026) refunds came to $144.59 billion, 45.5% of the $317.80 billion collected, against 3.7% in FY2025. Gross collections rose 57% on FY2025, yet net receipts fell from $194.87 billion to $173.22 billion.

The timing follows the Supreme Court's decision of 20 February 2026 in Learning Resources, Inc. v. Trump, which held that the International Emergency Economic Powers Act (IEEPA) does not authorize the President to impose tariffs ([opinion](https://www.supremecourt.gov/opinions/25pdf/24-1287_4gcj.pdf)). Treasury's table does not say why refunds were paid: it gives one refund total for all customs duties, across all tariff authorities and refund reasons, so this data alone cannot say how much of the refunds came from the ruling.

## Data

### data/customs-duties-monthly.csv

One row per monthly statement, March 2015 to October 2026 (140 rows, no gaps). March 2015 is the earliest month Fiscal Data serves for Table 4 in machine-readable form; earlier statements are not in this dataset.

- `month`: calendar month the statement covers, YYYY-MM.
- `record_date`: last day of that month (Fiscal Data's record date). Each statement is released about eight business days after the month ends.
- `fiscal_year`: US federal fiscal year, 1 October to 30 September, named for the year it ends.
- `fiscal_month`: 1 = October through 12 = September.
- `gross_usd`: customs duties received in the month before refunds.
- `refunds_usd`: customs duties refunded in the month, as a positive number.
- `net_usd`: `gross_usd` minus `refunds_usd`; negative when refunds exceed collections.
- `fytd_gross_usd`, `fytd_refunds_usd`, `fytd_net_usd`: the same three measures for the fiscal year to date.

### data/customs-duties-fiscal-year.csv

One row per complete fiscal year, FY2014 to FY2026 (13 rows): `fiscal_year`, `gross_usd`, `refunds_usd`, `net_usd`, plus `source_statement` and `source_columns`, which say where each total comes from. Each year is the year-to-date total in that year's September statement; FY2014 comes from the "prior fiscal year to date" columns of the September 2015 statement. FY2027 is left out because only October 2026 is in the snapshot.

## Caveats

- **Cash, not liability.** These are cash receipts and refunds in the month Treasury records them. A refund paid in one month may be for duties collected months earlier, so a negative month does not mean imports or tariff rates fell that month.
- **One line for all customs duties.** The figures cover every customs duty and every refund reason together; the table cannot split tariffs by legal authority, country or product.
- **Units.** The API serves dollars and cents. The printed statements, and Fiscal Data's dataset description ("All values are reported in millions of U.S. dollars"), use millions; rounding these values to the nearest million reproduces the printed figures. We checked October 2026 and May to September 2026 against the Table 4 lines of the six printed PDF statements: every figure matched.
- **Revisions.** Each row is the figure as first published in that month's statement. In this snapshot every statement's "prior fiscal year to date" columns equal the year before's published figures, so no restatement shows up. The year-to-date columns add up from the monthly columns to within a dollar (the largest gap is 65 cents, in December 2025).
- **Not seasonally adjusted.**

## How it was made

`scripts/fetch.mjs` downloads the Customs Duties rows of the Fiscal Data endpoint `mts_table_4` into `archive/` unchanged; `scripts/build.mjs` writes both CSVs from that file without changing any published value and fails if gross minus refunds does not equal net to the cent, if a month is missing or duplicated, or if the fiscal-year totals disagree between statements. See `archive/PROVENANCE.md`.

## Source and licence

Source: US Department of the Treasury, Bureau of the Fiscal Service, [Monthly Treasury Statement (MTS)](https://fiscaldata.treasury.gov/datasets/monthly-treasury-statement/receipts-of-the-u-s-government), Table 4, Receipts of the U.S. Government, via the [Fiscal Data API](https://fiscaldata.treasury.gov/api-documentation/) endpoint `v1/accounting/mts/mts_table_4`, retrieved 2026-11-28.

Licence: public domain (US-PD), as a work of the US federal government. Fiscal Data's API documentation (https://fiscaldata.treasury.gov/api-documentation/) says: "The data is offered free, without restriction, and available to copy, adapt, redistribute, or otherwise use for non-commercial or commercial purposes." The tables here are derived from Treasury data and are not official Treasury products.
