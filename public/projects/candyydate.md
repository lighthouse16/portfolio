# Candyydate

Event booking and payment workflows for a community platform, keeping reservations, payment settlement and financial records consistent.

- **Context:** Wealthskey project · Backend Engineering · Transactional Systems · 2026
- **Live website:** https://candyydate.com/
- **Case study:** https://haidangtrih.me/projects/candyydate/

## Product
- **Gallery views:** Event discovery, How events work.
- **The problem:** Public and member event registrations share limited capacity across asynchronous external checkout, delayed payment confirmations and existing registration flows.
- **The solution:** Built the event reservation, payment reconciliation and financial reporting workflows while preserving compatibility with legacy registrations and waitlists. Implementation is merged; live database migration and publication are pending.

## Engineering decisions
Built the event reservation, payment reconciliation and financial reporting workflows for Candyydate.

- **Atomic seat reservations:** Treated availability, temporary holds and confirmed bookings as distinct states. Transactional capacity checks protect competing registrations while keeping legacy registrations, duplicate checks and complimentary waitlists coherent across old and new flows.
- **Payment reconciliation and exception recovery:** External payment settlement does not always align with seat availability. When a hold expires and another attendee claims the final seat before a late payment arrives, the system rechecks eligibility and capacity, records the received funds and routes the case for review instead of confirming a second booking.
- **Auditable financial records:** Retained payment and refund records independently of booking status. Supported settlement and refund reconciliation, currency-specific totals, GST-inclusive calculations, partial-refund allocation and operational financial reporting without mixing currencies.

## Transaction flow
Separating payment verification from booking confirmation keeps capacity and financial records consistent under asynchronous settlement.

Reserve seat → External checkout → Verified payment → Recheck eligibility & capacity:
- **Valid:** Confirm booking and retain settlement record.
- **Conflict:** Payment review — record payment, refund if needed.

Both outcomes preserve the financial record; only the valid branch confirms the booking and releases private venue details.

## Tech Stack
TypeScript, React, PostgreSQL, Stripe.
