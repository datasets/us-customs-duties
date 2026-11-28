# Fact-check sheet: us-customs-duties

Snapshot: Fiscal Data API, MTS Table 4 Customs Duties rows, retrieved 2026-11-28 (statements March 2015 to October 2026). Frozen.

## Claim (README "What stands out")

As of the October 2026 statement, May, June and July 2026 are the only months since March 2015 with negative net customs receipts (refunds above gross collections). June 2026: gross $23.63 billion, refunds $49.18 billion (2.08 times gross), net minus $25.56 billion. Largest monthly refund before 2026: $1.74 billion (October 2025). FY2026: refunds $144.59 billion, 45.5% of gross $317.80 billion (FY2025: 3.7%); gross up 57% on FY2025 ($202.36 billion); net down from $194.87 billion to $173.22 billion.

Exact values: June 2026 gross_usd 23627651033.05, refunds_usd 49183319473.88, net_usd -25555668440.83. FY2026 gross 317804367753.49, refunds 144585753110.09, net 173218614643.40. FY2025 gross 202357474701.61, refunds 7491734828.79, net 194865739872.82.

Context in README not from the CSVs: Supreme Court, Learning Resources, Inc. v. Trump, No. 24-1287, decided 20 February 2026 (https://www.supremecourt.gov/opinions/25pdf/24-1287_4gcj.pdf); held IEEPA does not authorize tariffs. The README does not attribute the refunds to the ruling.

## Recompute (run in the dataset root)

```sh
node -e 'const fs=require("fs");const rd=f=>{const[h,...l]=fs.readFileSync(f,"utf8").trim().split("\n");const k=h.split(",");return l.map(x=>Object.fromEntries(x.split(",").map((v,i)=>[k[i],v])))};const m=rd("data/customs-duties-monthly.csv"),y=rd("data/customs-duties-fiscal-year.csv");const b=v=>(+v/1e9).toFixed(2);const jun=m.find(r=>r.month=="2026-06");const pre=m.filter(r=>r.month<"2026-01").reduce((a,r)=>+r.refunds_usd>+a.refunds_usd?r:a);const f=n=>y.find(r=>r.fiscal_year==n);const f26=f(2026),f25=f(2025);console.log({rows:m.length,first:m[0].month,last:m.at(-1).month,negative:m.filter(r=>+r.net_usd<0).map(r=>r.month+" "+b(r.net_usd)),jun_gross:b(jun.gross_usd),jun_refunds:b(jun.refunds_usd),jun_net:b(jun.net_usd),jun_ratio:(jun.refunds_usd/jun.gross_usd).toFixed(3),max_refund_pre2026:pre.month+" "+b(pre.refunds_usd),fy26:[b(f26.gross_usd),b(f26.refunds_usd),b(f26.net_usd),(100*f26.refunds_usd/f26.gross_usd).toFixed(1)+"%"],fy25:[b(f25.gross_usd),b(f25.refunds_usd),b(f25.net_usd),(100*f25.refunds_usd/f25.gross_usd).toFixed(1)+"%"],gross_growth:(100*(f26.gross_usd/f25.gross_usd-1)).toFixed(1)+"%",refund_multiple:(f26.refunds_usd/f25.refunds_usd).toFixed(1)})'
```

Output (2026-11-28):

```
{
  rows: 140,
  first: '2015-03',
  last: '2026-10',
  negative: [ '2026-05 -0.04', '2026-06 -25.56', '2026-07 -8.55' ],
  jun_gross: '23.63',
  jun_refunds: '49.18',
  jun_net: '-25.56',
  jun_ratio: '2.082',
  max_refund_pre2026: '2025-10 1.74',
  fy26: [ '317.80', '144.59', '173.22', '45.5%' ],
  fy25: [ '202.36', '7.49', '194.87', '3.7%' ],
  gross_growth: '57.1%',
  refund_multiple: '19.3'
}
```

Things to check: the June 2026 row against Table 4, page 9 of https://fiscaldata.treasury.gov/static-data/published-reports/mts/MonthlyTreasuryStatement_202606.pdf (printed in millions: 23,628 / 49,183 / -25,556); the licence quote against https://fiscaldata.treasury.gov/api-documentation/ ("License and Authorization").
