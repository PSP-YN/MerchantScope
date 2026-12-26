# Model and Evaluation Audit — TRACE

## Current method

- Merchant-specific historical baseline window: first 60 days.
- Evaluation window: latest 30 days.
- Features include daily volume, average ticket, refund rate, failed-payment rate, night activity and customer concentration.
- Rule signals quantify deviation from baseline.
- Isolation Forest is fit on cross-merchant historical baseline feature vectors and scores current-window features.
- NetworkX identifies shared pseudonymous device/customer/settlement relationships.
- Context events are unverified by default and do not erase independent graph/payment signals.
- Weighted components: behavior 25%, category consistency 25%, graph 25%, payment anomalies 15%, unresolved context 10%, renormalized when dimensions are unavailable.
- Output is a 0–100 review-priority score; confidence is separate.

## Committed synthetic benchmark

The report dated 11 November 2026 uses 100 synthetic merchants (20 each in five categories), 40 generated positive drift scenarios and 60 normal/legitimate-change merchants. It reports TRACE precision 1.00, recall 1.00 and F1 1.00 versus static-threshold F1 0.7097, with 1.65-day mean generated-scenario detection delay.

## Interpretation

These results are limited to this deterministic synthetic generator and its intentionally structured scenario patterns. They do not establish real-world fraud detection accuracy, payment-provider performance, false-positive burden at real prevalence, generalisation to unseen providers or economic benefit. The scenario labels are generated alongside transaction behavior; although not passed as feature inputs, the patterns are authored to match the expected detector signals. A perfect result therefore demonstrates pipeline behavior on designed scenarios, not independent fraud capability.

The chronological split uses earlier 60-day history and later 30-day windows for the same generated merchants. It does not provide merchant/provider-independent external holdout or independent real-world labels.

## Required model-validation programme

- Authorized, representative, privacy-preserving provider data with adjudicated outcomes.
- Separate development, validation and untouched temporal/provider holdout.
- Real base-rate and precision-recall reporting; confidence intervals.
- False-positive volume and review hours per 1,000 merchants.
- Merchant/category/region/size fairness and stability analysis.
- Drift and data-quality monitoring, cold-start abstention and human correction.
- Calibration only if probability estimates are intended; otherwise keep score semantics strictly ordinal.
- Independent review of graph signals to avoid guilt by association.
- Full feature/model/weights/version snapshots on each assessment.

**No claim of real-world fraud accuracy is supported by this audit.**