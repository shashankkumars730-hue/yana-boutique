# Commerce load and acceptance plan

Run write scenarios only against an isolated test backend with disposable users/products and a non-payable test QR. Never create fake successful bank payments in production. Baseline public page requests may run at modest concurrency without writes.

| Scenario | Target | Required evidence |
|---|---:|---|
| Browsing/search/categories | 50 concurrent, 10 minutes; 10,000 products | p50/p95/p99, error rate, query plans, correct pagination/filter counts |
| Checkout | 20 concurrent against 5 available units | Exactly 5 reservations; all other attempts fail; zero negative stock |
| Idempotency | 20 retries with the same key/token | One order, one stock reservation and one coupon usage |
| Coupon limits | 20 checkouts; coupon remaining limit 3 | At most 3 usages; correct eligible subtotal and expiry handling |
| Payment verification/cancellation | 10 concurrent conflicting actions | No double debit/restoration; immutable history; role denial |
| Refund | 10 concurrent refund attempts | Combined pending/completed refunds never exceed verified payment |
| Admin/history | 10 concurrent; 100,000 orders | Pagination, scoped reads, query time, audit completeness |
| Security | Guest/wrong owner/customer/admin | Private orders denied without token/ownership; customer cannot modify roles |

Suggested acceptance goals: public-read p95 <1 s at target load, checkout p95 <2 s, <1% unexpected errors, 100% inventory/idempotency consistency. These are targets, not measured readiness claims. Record deployment version, environment, dataset, concurrency, duration, request timings and database query plans. Review deadlocks and retry UX explicitly.

Public baseline script: `python3 scripts/public-load-test.py --base http://localhost:8080 --concurrency 5 --requests 30`. It measures HTTP only, not successful checkout, browser rendering, database capacity or production performance.

## Observed local public baseline
30 HTTP reads at concurrency 5: 0 non-200 errors, p50 587.09 ms, p95 4562.63 ms, maximum 4722.02 ms. Includes cold development responses; not production measurements. Does not meet the proposed 1-second p95 target and does not prove checkout or inventory reliability.
