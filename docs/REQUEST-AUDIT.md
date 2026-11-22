# Request-wide verification

## Observed
- Opened all 49 sitemap entries and additional auth/account/cart/checkout/wishlist/private-order-access pages at 1280×1800 and 392×711: 124 page/viewport checks. No broken rendered images or browser page errors were reported.
- Opened all 20 signed-in administration sections at both widths, plus each existing product/category editor and settings/content editors.
- Found mobile administrator navigation expanding the page. Added the missing minimum-width constraint and repeated all 40 section/viewport checks: no horizontal page overflow.
- Product/category selection previously omitted categories beyond the first 25. The authenticated selector now paginates all rows. Verified 29 options (28 categories plus the prompt) at both widths.
- Saved a real existing product through the UI at both widths and confirmed the dialog closed and the product list returned. Stock was left at zero.
- Coupon and shipping forms preserve empty nullable numeric limits instead of turning them into zero. Add buttons and record titles identify coupons, PIN codes and shipments.
- Private order access now has a visible heading; incorrect order access remains denied.
- Eleven pricing/routing/commerce validation tests pass; preview compilation reports build OK.
- The app exposes one ivory/espresso theme, not a separate user-selectable dark theme.

## Not verified or not complete
No real QR or available stock was provided, so successful checkout, bank payment verification, fulfilment, downloaded invoices, delivered-purchase reviews, returns/refunds and cancellation races were not exercised with real customer orders. Empty administration sections establish rendering only, not successful business workflows. No fake payment confirmation or invented QR was introduced.

Full Part 2 acceptance remains incomplete: generic variation editing/attribute selection, global catalogue facet/stock-filter accuracy, comprehensive notification delivery, guest returns and representative concurrency/security tests require further work. Permanent administrator account, owner-approved catalogue/shipping/tax details, payment QR and target deployment configuration are pending. No publishing was requested in this verification message and no deployment was performed.

## Follow-up checkout and payment checks
- Repeated live browser checks at 1280×1800 and 392×711, both as a guest and as a real signed-in customer (four combinations). No application page errors or horizontal overflow observed in the checked checkout/order-access states.
- Empty checkout rendered correctly; the current product's Add to Bag and Buy Now controls were disabled for zero stock.
- Used a stale browser-cached bag containing existing product p6, size S, colour Ivory, quantity 1; no catalogue, stock, QR or payment data was changed. Empty form submission marked all seven required delivery fields invalid.
- Submitted valid-format delivery inputs through the real checkout UI. Every combination returned “Store payment QR is not configured. Ordering is temporarily unavailable.” and stayed on checkout. The bag survived a reload.
- Coupon validation denied guests and rejected a nonexistent code for signed-in customers. Guest feedback currently exposes a technical authorization message; this is a presentation limitation, not an ordering bypass.
- A nonexistent private order with an invalid access code remained denied and exposed no payment submission control. Calls through the generated payment function rejected a malformed reference and a valid-format reference against that nonexistent order. These are denial-path checks, not proof of successful payment submission or administrator verification.
- Existing pricing/routing/commerce suites passed: 11 tests. Current preview compilation reported build OK.
- Live data after checks: zero orders, zero payments, zero reserved units, zero available inventory rows (12 inventory rows with total quantity zero), and zero assigned administrators. Official QR and UPI ID remain unset; shipping remains provisional ₹99/free at ₹1,999 and tax is not configured.

### What still blocks ordering
1. The official UPI QR must be supplied and saved; checkout actively refuses orders without it.
2. Owner-confirmed stock and prices must be supplied; all inventory is currently zero and storefront purchase buttons are disabled.
3. A permanent shop administrator must be assigned to verify actual received UPI payments; no administrator currently exists.
4. Shipping/serviceability and applicable tax details need owner confirmation before accepting customers; current shipping defaults are not approved business terms.
5. Successful order creation, exact totals, real bank receipt, reference submission, administrator approval and order read-back still need acceptance on both devices after the above inputs. These were not and cannot be completed against the present closed store without inventing commerce data or bypassing guards. No fake order or payment was introduced.

Periodic reservation cleanup and email/SMS delivery also remain unconfigured; concurrency/refund acceptance is outstanding. These are launch-readiness gaps, distinct from the present QR and stock guards.
